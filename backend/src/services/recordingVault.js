const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile, spawn } = require('child_process');
const env = require('../config/env');

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_FRAME_BYTES = 450 * 1024;
const MIN_FRAME_BYTES = 64;
const MAX_FRAMES_PER_CHUNK = 32;
const MAX_FRAMES_PER_SESSION = 28800; // ate 1h continua a 8 FPS (ou 3h+ tipico adaptativo)
const MAX_WINDOW_EVENTS_PER_SESSION = 500;
const FFMPEG_TIMEOUT_MS = 10 * 60 * 1000; // 10 min teto seguro para sessoes longas na VPS

let cachedFfmpegDiag = null;
const sessionLocks = new Map();
const lastTranscodeErrors = new Map();

function withSessionRecordingLock(sessionUuid, fn) {
  const key = assertValidSessionUuid(sessionUuid);
  const prev = sessionLocks.get(key) || Promise.resolve();
  const next = prev.then(fn, fn);
  const cleanup = next.catch(() => {}).finally(() => {
    if (sessionLocks.get(key) === cleanup) {
      sessionLocks.delete(key);
    }
  });
  sessionLocks.set(key, cleanup);
  return next;
}

function createRecordingError(message, statusCode = 400) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function assertValidSessionUuid(sessionUuid) {
  const clean = String(sessionUuid || '').trim().toLowerCase();
  if (!UUID_REGEX.test(clean)) {
    throw createRecordingError('session_uuid inválido para gravação.', 400);
  }
  return clean;
}

function resolveRecordingsDir() {
  const configured = String(process.env.RECORDINGS_DIR || env.recordingsDir || '').trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === 'test' || process.env.DB_MODE === 'memory') {
    return path.join(os.tmpdir(), 'pulso-rmm-recordings-dev');
  }
  return path.join(__dirname, '../../data/recordings');
}

function ensureRecordingsDir() {
  const dir = resolveRecordingsDir();
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  return dir;
}

function getRecordingKey() {
  const baseSecret =
    String(process.env.RECORDING_ENCRYPTION_KEY || env.recordingEncryptionKey || '').trim() ||
    env.taskSigningSecret;
  return crypto
    .createHash('sha256')
    .update(`${baseSecret}|${env.jwtSecret}|pulso-rmm-recording-vault-v1`)
    .digest();
}

function getSessionPaths(sessionUuid) {
  const cleanUuid = assertValidSessionUuid(sessionUuid);
  const dir = ensureRecordingsDir();
  return {
    cleanUuid,
    dir,
    packPath: path.join(dir, `${cleanUuid}.prmm.enc`),
    mp4Path: path.join(dir, `${cleanUuid}.mp4.enc`),
    manifestPath: path.join(dir, `${cleanUuid}.manifest.enc`),
  };
}

function encryptBufferGcm(plainBuf, aadText = '') {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getRecordingKey(), iv);
  if (aadText) cipher.setAAD(Buffer.from(aadText, 'utf8'));
  const encrypted = Buffer.concat([cipher.update(plainBuf), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    ivHex: iv.toString('hex'),
    tagHex: tag.toString('hex'),
    ciphertext: encrypted,
  };
}

function decryptBufferGcm(cipherBuf, ivHex, tagHex, aadText = '') {
  const iv = Buffer.from(String(ivHex || ''), 'hex');
  const tag = Buffer.from(String(tagHex || ''), 'hex');
  if (iv.length !== 12 || tag.length !== 16) {
    throw createRecordingError('Metadados criptográficos da gravação inválidos.', 422);
  }
  const decipher = crypto.createDecipheriv('aes-256-gcm', getRecordingKey(), iv);
  if (aadText) decipher.setAAD(Buffer.from(aadText, 'utf8'));
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(cipherBuf), decipher.final()]);
}

function saveEncryptedManifest(manifestPath, cleanUuid, manifestObj) {
  const payload = Buffer.from(JSON.stringify(manifestObj), 'utf8');
  const enc = encryptBufferGcm(payload, `manifest:${cleanUuid}`);
  const envelope = Buffer.from(
    JSON.stringify({
      v: 1,
      alg: 'AES-256-GCM',
      iv: enc.ivHex,
      tag: enc.tagHex,
      data: enc.ciphertext.toString('base64'),
    }),
    'utf8'
  );
  const tmpPath = `${manifestPath}.tmp.${process.pid}.${Date.now()}`;
  fs.writeFileSync(tmpPath, envelope, { mode: 0o600 });
  fs.renameSync(tmpPath, manifestPath);
  return envelope.length;
}

function loadEncryptedManifest(sessionUuid) {
  const { cleanUuid, manifestPath } = getSessionPaths(sessionUuid);
  if (!fs.existsSync(manifestPath)) return null;
  const raw = fs.readFileSync(manifestPath, 'utf8');
  let envObj;
  try {
    envObj = JSON.parse(raw);
  } catch {
    throw createRecordingError('Manifesto criptografado corrompido.', 422);
  }
  const cipherBuf = Buffer.from(String(envObj.data || ''), 'base64');
  const plain = decryptBufferGcm(cipherBuf, envObj.iv, envObj.tag, `manifest:${cleanUuid}`);
  return JSON.parse(plain.toString('utf8'));
}

function isValidJpegBuffer(buf) {
  return (
    Buffer.isBuffer(buf) &&
    buf.length >= MIN_FRAME_BYTES &&
    buf.length <= MAX_FRAME_BYTES &&
    buf[0] === 0xff &&
    buf[1] === 0xd8 &&
    buf[2] === 0xff
  );
}

function sanitizeWindowEvents(rawEvents = [], existing = []) {
  const out = Array.isArray(existing) ? existing.slice(0, MAX_WINDOW_EVENTS_PER_SESSION) : [];
  if (!Array.isArray(rawEvents)) return out;

  for (const item of rawEvents) {
    if (out.length >= MAX_WINDOW_EVENTS_PER_SESSION) break;
    if (!item || typeof item !== 'object') continue;
    const offsetMs = Math.max(0, Math.min(86400000, Math.trunc(Number(item.offset_ms || 0))));
    const processName = String(item.process_name || '')
      .replace(/[\u0000-\u001f\u007f<>]/g, '')
      .trim()
      .slice(0, 64);
    const windowTitle = String(item.window_title || '')
      .replace(/[\u0000-\u001f\u007f<>]/g, '')
      .trim()
      .slice(0, 140);
    if (!processName && !windowTitle) continue;
    const prev = out[out.length - 1];
    if (prev && prev.process_name === processName && prev.window_title === windowTitle) {
      continue;
    }
    out.push({
      offset_ms: offsetMs,
      process_name: processName || 'sistema',
      window_title: windowTitle || processName || 'Janela ativa',
    });
  }
  return out;
}

function computeCanonicalManifestHash(packPath, frames = []) {
  const hasher = crypto.createHash('sha256');
  hasher.update('pulso-rmm-recording-sha256-v1|');
  if (fs.existsSync(packPath)) {
    const packBuf = fs.readFileSync(packPath);
    hasher.update(packBuf);
  }
  hasher.update('|frames:');
  for (const f of frames) {
    hasher.update(
      `${f.seq}:${f.offset_ms}:${f.byte_offset}:${f.byte_length}:${f.iv_hex}:${f.tag_hex}:${f.plain_sha256};`
    );
  }
  return hasher.digest('hex');
}

function computeCanonicalMp4Hash(mp4Path, mp4Meta) {
  const hasher = crypto.createHash('sha256');
  hasher.update('pulso-rmm-recording-mp4-sha256-v1|');
  if (fs.existsSync(mp4Path)) {
    hasher.update(fs.readFileSync(mp4Path));
  }
  hasher.update(
    `|${mp4Meta.byte_length}:${mp4Meta.iv_hex}:${mp4Meta.tag_hex}:${mp4Meta.plain_sha256}:${mp4Meta.frame_count}:${mp4Meta.duration_seconds}`
  );
  return hasher.digest('hex');
}

function getSessionDiskUsageBytes(sessionUuid) {
  const { packPath, mp4Path, manifestPath } = getSessionPaths(sessionUuid);
  let total = 0;
  for (const p of [packPath, mp4Path, manifestPath]) {
    try {
      if (fs.existsSync(p)) total += fs.statSync(p).size;
    } catch {
      // ignore
    }
  }
  return total;
}

function parseFfmpegVersionLine(stdoutText) {
  const firstLine = String(stdoutText || '').split(/\r?\n/)[0] || '';
  const match = /ffmpeg\s+version\s+([^\s]+)/i.exec(firstLine);
  const version = match ? match[1] : null;
  const numMatch = version ? /^(\d+)(?:\.(\d+))?/.exec(version) : null;
  const major = numMatch ? Number(numMatch[1]) : null;
  const minor = numMatch && numMatch[2] !== undefined ? Number(numMatch[2]) : 0;
  const supportsFpsMode = major === null ? true : major > 5 || (major === 5 && minor >= 1);
  return { version, major, minor, supportsFpsMode };
}

function getFfmpegDiagnostics({ forceRefresh = false } = {}) {
  if (cachedFfmpegDiag && !forceRefresh) return Promise.resolve(cachedFfmpegDiag);
  return new Promise((resolve) => {
    execFile('ffmpeg', ['-version'], { timeout: 5000, maxBuffer: 256 * 1024 }, (err, stdout) => {
      if (err) {
        cachedFfmpegDiag = {
          available: false,
          version: null,
          major: null,
          minor: null,
          supportsFpsMode: true,
        };
      } else {
        const parsed = parseFfmpegVersionLine(stdout);
        cachedFfmpegDiag = {
          available: true,
          ...parsed,
        };
      }
      resolve(cachedFfmpegDiag);
    });
  });
}

function getFfmpegDiagnosticsSync() {
  return (
    cachedFfmpegDiag || {
      available: null,
      version: null,
      major: null,
      minor: null,
      supportsFpsMode: true,
    }
  );
}

async function checkFfmpegAvailable() {
  const diag = await getFfmpegDiagnostics();
  return Boolean(diag.available);
}

function normalizeEvenDimension(val, fallback) {
  const n = Math.trunc(Number(val || fallback));
  const clamped = Math.max(160, Math.min(3840, Number.isFinite(n) ? n : fallback));
  return Math.max(160, Math.floor(clamped / 2) * 2);
}

function buildFfmpegScaleFilter(width = 1280, height = 720) {
  const w = normalizeEvenDimension(width, 1280);
  const h = normalizeEvenDimension(height, 720);
  return `scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,format=yuv420p`;
}

function buildFfmpegConcatArgs({
  concatFilePath,
  outputMp4Path,
  width = 1280,
  height = 720,
  supportsFpsMode = true,
}) {
  return [
    '-nostdin',
    '-hide_banner',
    '-loglevel',
    'error',
    '-nostats',
    '-y',
    '-f',
    'concat',
    '-safe',
    '0',
    '-i',
    concatFilePath,
    '-vf',
    buildFfmpegScaleFilter(width, height),
    ...(supportsFpsMode ? ['-fps_mode', 'vfr'] : ['-vsync', 'vfr']),
    '-video_track_timescale',
    '1000',
    '-c:v',
    'libx264',
    '-preset',
    'superfast',
    '-tune',
    'stillimage',
    '-crf',
    '30',
    '-g',
    '60',
    '-threads',
    '2',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    outputMp4Path,
  ];
}

function spawnFfmpegWithTimeout(args, { timeoutMs = FFMPEG_TIMEOUT_MS, stdinFeed = null } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn('ffmpeg', args, {
      stdio: [stdinFeed ? 'pipe' : 'ignore', 'ignore', 'pipe'],
      windowsHide: true,
    });

    let stderrTail = '';
    let settled = false;
    let killTimer = null;

    const finish = (err, res) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (killTimer) clearTimeout(killTimer);
      if (err) reject(err);
      else resolve(res);
    };

    const timer = setTimeout(() => {
      try {
        child.kill('SIGTERM');
      } catch {
        // ignore
      }
      killTimer = setTimeout(() => {
        try {
          child.kill('SIGKILL');
        } catch {
          // ignore
        }
      }, 5000);
      if (killTimer.unref) killTimer.unref();
      finish(new Error(`FFmpeg excedeu timeout de ${Math.round(timeoutMs / 1000)}s. ${stderrTail.trim()}`.trim()));
    }, timeoutMs);
    if (timer.unref) timer.unref();

    child.stderr.on('data', (chunk) => {
      stderrTail += chunk.toString('utf8');
      if (stderrTail.length > 8192) {
        stderrTail = stderrTail.slice(-8192);
      }
    });

    child.on('error', (err) => {
      finish(new Error(`Falha ao iniciar FFmpeg: ${err.message}`));
    });

    child.on('close', (code, signal) => {
      if (code === 0) {
        finish(null, true);
      } else {
        const detail = stderrTail.trim();
        finish(
          new Error(
            `FFmpeg encerrou com código ${code ?? 'null'}${signal ? ` (${signal})` : ''}${detail ? `: ${detail}` : ''}`
          )
        );
      }
    });

    if (typeof stdinFeed === 'function') {
      Promise.resolve()
        .then(() => stdinFeed(child.stdin))
        .catch((err) => {
          try {
            child.stdin.destroy();
          } catch {
            // ignore
          }
          try {
            child.kill('SIGTERM');
          } catch {
            // ignore
          }
          finish(err);
        });
    }
  });
}

async function runFfmpegConcatToMp4(concatFilePath, outputMp4Path, { width = 1280, height = 720 } = {}) {
  const diag = await getFfmpegDiagnostics();
  const primaryArgs = buildFfmpegConcatArgs({
    concatFilePath,
    outputMp4Path,
    width,
    height,
    supportsFpsMode: diag.supportsFpsMode !== false,
  });
  try {
    await spawnFfmpegWithTimeout(primaryArgs);
    return outputMp4Path;
  } catch (err) {
    // Fallback automatico caso build antigo de FFmpeg rejeite -fps_mode
    if (diag.supportsFpsMode !== false && /fps_mode|Unrecognized option/i.test(String(err?.message || ''))) {
      const legacyArgs = buildFfmpegConcatArgs({
        concatFilePath,
        outputMp4Path,
        width,
        height,
        supportsFpsMode: false,
      });
      await spawnFfmpegWithTimeout(legacyArgs);
      return outputMp4Path;
    }
    throw err;
  }
}

async function runFfmpegImage2PipeFallback(jpegFiles, outputMp4Path, { width = 1280, height = 720, avgFps = 2 } = {}) {
  const safeAvgFps = Math.max(0.5, Math.min(8, Number(avgFps) || 2)).toFixed(2);
  const args = [
    '-nostdin',
    '-hide_banner',
    '-loglevel',
    'error',
    '-nostats',
    '-y',
    '-f',
    'image2pipe',
    '-vcodec',
    'mjpeg',
    '-framerate',
    safeAvgFps,
    '-i',
    'pipe:0',
    '-vf',
    buildFfmpegScaleFilter(width, height),
    '-c:v',
    'libx264',
    '-preset',
    'superfast',
    '-tune',
    'stillimage',
    '-crf',
    '30',
    '-g',
    '60',
    '-threads',
    '2',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    outputMp4Path,
  ];
  await spawnFfmpegWithTimeout(args, {
    stdinFeed: async (stdin) => {
      stdin.on('error', () => {});
      for (const filePath of jpegFiles) {
        if (stdin.destroyed) break;
        const buf = fs.readFileSync(filePath);
        if (!stdin.write(buf)) {
          await new Promise((res) => stdin.once('drain', res));
        }
      }
      if (!stdin.destroyed) stdin.end();
    },
  });
  return outputMp4Path;
}

function getLastTranscodeError(sessionUuid) {
  return lastTranscodeErrors.get(String(sessionUuid || '').trim().toLowerCase()) || null;
}

/**
 * Recebe um lote de quadros JPEG + eventos de janela do agente, valida,
 * cifra individualmente em AES-256-GCM e acrescenta no arquivo .prmm.enc.
 */
function appendRecordingChunk(sessionUuid, { frames = [], windowEvents = [] } = {}) {
  const { cleanUuid, packPath, manifestPath } = getSessionPaths(sessionUuid);
  if (!Array.isArray(frames)) {
    throw createRecordingError('frames deve ser um array.', 400);
  }
  if (frames.length > MAX_FRAMES_PER_CHUNK) {
    throw createRecordingError(`Máximo de ${MAX_FRAMES_PER_CHUNK} quadros por lote.`, 400);
  }

  let manifest = null;
  if (fs.existsSync(manifestPath)) {
    manifest = loadEncryptedManifest(cleanUuid);
  }
  if (!manifest) {
    manifest = {
      version: 2,
      session_uuid: cleanUuid,
      media_format: 'FRAMES',
      encryption_algo: 'AES-256-GCM',
      frames: [],
      window_events: [],
    };
  }

  // Se ja foi transcodificada para MP4 e nao ha pack de frames ativo, apenas atualiza eventos de janela
  if (manifest.media_format === 'MP4' && !fs.existsSync(packPath)) {
    manifest.window_events = sanitizeWindowEvents(windowEvents, manifest.window_events);
    saveEncryptedManifest(manifestPath, cleanUuid, manifest);
    return {
      session_uuid: cleanUuid,
      added_frames: 0,
      media_format: 'MP4',
      frame_count: Number(manifest.mp4_meta?.frame_count || 0),
      duration_seconds: Number(manifest.mp4_meta?.duration_seconds || 0),
      file_size_bytes: getSessionDiskUsageBytes(cleanUuid),
      window_events: manifest.window_events,
      storage_key: `${cleanUuid}.mp4.enc`,
    };
  }

  let currentOffset = fs.existsSync(packPath) ? fs.statSync(packPath).size : 0;
  const buffersToAppend = [];
  let addedFrames = 0;

  for (const frame of frames) {
    if (manifest.frames.length >= MAX_FRAMES_PER_SESSION) break;
    if (!frame || typeof frame !== 'object') continue;
    const rawB64 = String(frame.jpeg_base64 || frame.data_base64 || '').trim();
    if (!rawB64) continue;
    const cleanB64 = rawB64.replace(/^data:image\/jpe?g;base64,/i, '');
    const jpegBuf = Buffer.from(cleanB64, 'base64');
    if (!isValidJpegBuffer(jpegBuf)) {
      throw createRecordingError(
        'Quadro rejeitado: apenas imagens JPEG válidas (até 450 KB) são aceitas.',
        400
      );
    }

    const seq = manifest.frames.length + 1;
    const offsetMs = Math.max(0, Math.min(86400000, Math.trunc(Number(frame.offset_ms || 0))));
    const width = Math.max(160, Math.min(3840, Math.trunc(Number(frame.width || 1280))));
    const height = Math.max(120, Math.min(2160, Math.trunc(Number(frame.height || 720))));
    const plainSha256 = crypto.createHash('sha256').update(jpegBuf).digest('hex');

    const enc = encryptBufferGcm(jpegBuf, `frame:${cleanUuid}:${seq}`);
    buffersToAppend.push(enc.ciphertext);

    manifest.frames.push({
      seq,
      offset_ms: offsetMs,
      width,
      height,
      byte_offset: currentOffset,
      byte_length: enc.ciphertext.length,
      iv_hex: enc.ivHex,
      tag_hex: enc.tagHex,
      plain_sha256: plainSha256,
    });
    currentOffset += enc.ciphertext.length;
    addedFrames += 1;
  }

  if (buffersToAppend.length > 0) {
    const fd = fs.openSync(packPath, 'a', 0o600);
    try {
      for (const b of buffersToAppend) {
        fs.writeSync(fd, b);
      }
    } finally {
      fs.closeSync(fd);
    }
  }

  manifest.media_format = 'FRAMES';
  manifest.window_events = sanitizeWindowEvents(windowEvents, manifest.window_events);
  const manifestSize = saveEncryptedManifest(manifestPath, cleanUuid, manifest);
  const totalBytes = currentOffset + manifestSize;
  const maxOffsetMs = manifest.frames.reduce((mx, f) => Math.max(mx, Number(f.offset_ms || 0)), 0);

  return {
    session_uuid: cleanUuid,
    added_frames: addedFrames,
    media_format: 'FRAMES',
    frame_count: manifest.frames.length,
    duration_seconds: Math.max(0, Math.ceil(maxOffsetMs / 1000)),
    file_size_bytes: totalBytes,
    window_events: manifest.window_events,
    storage_key: `${cleanUuid}.prmm.enc`,
  };
}

/**
 * Finalizacao sincrona em modo FRAMES (fallback imediato caso FFmpeg nao esteja disponivel).
 */
function finalizeRecordingVault(sessionUuid) {
  const { cleanUuid, packPath, mp4Path, manifestPath } = getSessionPaths(sessionUuid);
  if (!fs.existsSync(manifestPath)) {
    return {
      has_frames: false,
      media_format: 'FRAMES',
      frame_count: 0,
      duration_seconds: 0,
      file_size_bytes: 0,
      sha256_hash: null,
      window_events: [],
      storage_key: null,
    };
  }
  const manifest = loadEncryptedManifest(cleanUuid);
  if (manifest.media_format === 'MP4' && manifest.mp4_meta && fs.existsSync(mp4Path)) {
    const sha256Hash = computeCanonicalMp4Hash(mp4Path, manifest.mp4_meta);
    return {
      has_frames: true,
      media_format: 'MP4',
      frame_count: Number(manifest.mp4_meta.frame_count || 0),
      duration_seconds: Math.max(1, Number(manifest.mp4_meta.duration_seconds || 1)),
      file_size_bytes: getSessionDiskUsageBytes(cleanUuid),
      sha256_hash: sha256Hash,
      window_events: manifest.window_events || [],
      storage_key: `${cleanUuid}.mp4.enc`,
    };
  }

  const frames = Array.isArray(manifest?.frames)
    ? [...manifest.frames].sort((a, b) => Number(a.offset_ms || 0) - Number(b.offset_ms || 0) || Number(a.seq || 0) - Number(b.seq || 0))
    : [];
  if (frames.length === 0) {
    deleteSessionRecordingFiles(cleanUuid);
    return {
      has_frames: false,
      media_format: 'FRAMES',
      frame_count: 0,
      duration_seconds: 0,
      file_size_bytes: 0,
      sha256_hash: null,
      window_events: manifest?.window_events || [],
      storage_key: null,
    };
  }
  const sha256Hash = computeCanonicalManifestHash(packPath, frames);
  const maxOffsetMs = frames.reduce((mx, f) => Math.max(mx, Number(f.offset_ms || 0)), 0);
  const totalBytes = getSessionDiskUsageBytes(cleanUuid);

  return {
    has_frames: true,
    media_format: 'FRAMES',
    frame_count: frames.length,
    duration_seconds: Math.max(1, Math.ceil(maxOffsetMs / 1000)),
    file_size_bytes: totalBytes,
    sha256_hash: sha256Hash,
    window_events: manifest.window_events || [],
    storage_key: `${cleanUuid}.prmm.enc`,
  };
}

/**
 * Finalizacao assincrona (Ciclos #79 e #83): compila os frames capturados em video real MP4 H.264 VFR
 * (codificando apenas os quadros reais com -fps_mode vfr e -video_track_timescale 1000 — 3x-6x mais rapido
 * e ~94% menor que o pack bruto .prmm.enc), cifra em AES-256-GCM (<uuid>.mp4.enc), descarta o .prmm.enc
 * e sela com SHA-256. Protegido por lock exclusivo por sessao.
 */
async function finalizeRecordingVaultAsync(sessionUuid, { fps = 8, customTranscoder = null } = {}) {
  const cleanUuid = assertValidSessionUuid(sessionUuid);
  return withSessionRecordingLock(cleanUuid, async () => {
    const { dir, packPath, mp4Path, manifestPath } = getSessionPaths(cleanUuid);
    if (!fs.existsSync(manifestPath)) {
      return finalizeRecordingVault(cleanUuid);
    }
    const manifest = loadEncryptedManifest(cleanUuid);

    // Ja compilado em MP4 e sem novos quadros brutos pendentes
    if (manifest.media_format === 'MP4' && manifest.mp4_meta && fs.existsSync(mp4Path) && !fs.existsSync(packPath)) {
      return finalizeRecordingVault(cleanUuid);
    }

    const frames = Array.isArray(manifest?.frames)
      ? [...manifest.frames].sort((a, b) => Number(a.offset_ms || 0) - Number(b.offset_ms || 0) || Number(a.seq || 0) - Number(b.seq || 0))
      : [];
    if (frames.length === 0 || !fs.existsSync(packPath)) {
      return finalizeRecordingVault(cleanUuid);
    }

    const canTranscode = typeof customTranscoder === 'function' ? true : await checkFfmpegAvailable();
    if (!canTranscode) {
      return finalizeRecordingVault(cleanUuid);
    }

    const firstFrame = frames[0] || {};
    const targetW = normalizeEvenDimension(firstFrame.width || 1280, 1280);
    const targetH = normalizeEvenDimension(firstFrame.height || 720, 720);
    const maxOffsetMs = frames.reduce((mx, f) => Math.max(mx, Number(f.offset_ms || 0)), 0);
    const durationSec = Math.max(1, Math.ceil((maxOffsetMs + 500) / 1000));

    const workDir = path.join(dir, `.tmp-mp4-${cleanUuid}-${process.pid}-${Date.now()}`);
    try {
      fs.mkdirSync(workDir, { recursive: true, mode: 0o700 });
      const concatLines = [];
      const extractedFiles = [];
      const fd = fs.openSync(packPath, 'r');
      try {
        for (let i = 0; i < frames.length; i += 1) {
          const meta = frames[i];
          const cipherBuf = Buffer.alloc(meta.byte_length);
          const bytesRead = fs.readSync(fd, cipherBuf, 0, meta.byte_length, meta.byte_offset);
          if (bytesRead !== meta.byte_length) {
            throw new Error(`Quadro #${meta.seq} truncado durante transcodificação.`);
          }
          const plainJpeg = decryptBufferGcm(cipherBuf, meta.iv_hex, meta.tag_hex, `frame:${cleanUuid}:${meta.seq}`);
          const fileName = `f${String(i + 1).padStart(6, '0')}.jpg`;
          const fullFilePath = path.join(workDir, fileName);
          fs.writeFileSync(fullFilePath, plainJpeg, { mode: 0o600 });
          extractedFiles.push(fullFilePath);

          const nextMeta = frames[i + 1];
          const durSec = nextMeta
            ? Math.max(0.08, Math.min(30.0, (Number(nextMeta.offset_ms || 0) - Number(meta.offset_ms || 0)) / 1000))
            : 0.5;
          concatLines.push(`file '${fileName}'`);
          concatLines.push(`duration ${durSec.toFixed(3)}`);
        }
        // Regra oficial do demuxer concat do FFmpeg: repetir o ultimo arquivo sem duration
        const lastFile = `f${String(frames.length).padStart(6, '0')}.jpg`;
        concatLines.push(`file '${lastFile}'`);
      } finally {
        fs.closeSync(fd);
      }

      const concatPath = path.join(workDir, 'concat.txt');
      const outMp4Path = path.join(workDir, 'output.mp4');
      fs.writeFileSync(concatPath, concatLines.join('\n') + '\n', { mode: 0o600 });

      if (typeof customTranscoder === 'function') {
        await customTranscoder({ workDir, concatPath, outMp4Path, frames, fps, width: targetW, height: targetH });
      } else {
        try {
          await runFfmpegConcatToMp4(concatPath, outMp4Path, { width: targetW, height: targetH });
        } catch (concatErr) {
          console.error(
            `[RMM-Recording] Concat VFR falhou para sessão ${cleanUuid} (${frames.length} quadros), tentando fallback image2pipe: ${concatErr?.message || concatErr}`
          );
          try {
            if (fs.existsSync(outMp4Path)) fs.unlinkSync(outMp4Path);
          } catch {
            // ignore
          }
          const avgFps = frames.length / Math.max(1, durationSec);
          await runFfmpegImage2PipeFallback(extractedFiles, outMp4Path, {
            width: targetW,
            height: targetH,
            avgFps,
          });
        }
      }

      if (!fs.existsSync(outMp4Path)) {
        throw new Error('Transcodificação não gerou arquivo MP4 de saída.');
      }
      const mp4Buf = fs.readFileSync(outMp4Path);
      if (!mp4Buf || mp4Buf.length < 64) {
        throw new Error('Arquivo MP4 gerado está vazio ou inválido.');
      }

      const plainSha256 = crypto.createHash('sha256').update(mp4Buf).digest('hex');
      const enc = encryptBufferGcm(mp4Buf, `mp4:${cleanUuid}`);
      const tmpEncPath = `${mp4Path}.tmp.${process.pid}.${Date.now()}`;
      fs.writeFileSync(tmpEncPath, enc.ciphertext, { mode: 0o600 });
      fs.renameSync(tmpEncPath, mp4Path);

      const mp4Meta = {
        byte_length: enc.ciphertext.length,
        plain_size_bytes: mp4Buf.length,
        iv_hex: enc.ivHex,
        tag_hex: enc.tagHex,
        plain_sha256: plainSha256,
        fps: Math.min(12, Math.max(2, Math.round(Number(fps) || 8))),
        width: targetW,
        height: targetH,
        frame_count: frames.length,
        duration_seconds: durationSec,
        duration_ms: Math.max(500, maxOffsetMs + 500),
      };

      const nextManifest = {
        version: 2,
        session_uuid: cleanUuid,
        media_format: 'MP4',
        encryption_algo: 'AES-256-GCM',
        mp4_meta: mp4Meta,
        frames: [],
        window_events: manifest.window_events || [],
      };
      saveEncryptedManifest(manifestPath, cleanUuid, nextManifest);

      // Remove o pack bruto de frames JPEG para liberar ~94% de disco na VPS imediatamente
      try {
        if (fs.existsSync(packPath)) fs.unlinkSync(packPath);
      } catch {
        // ignore
      }

      lastTranscodeErrors.delete(cleanUuid);
      const sha256Hash = computeCanonicalMp4Hash(mp4Path, mp4Meta);
      const totalBytes = getSessionDiskUsageBytes(cleanUuid);
      return {
        has_frames: true,
        media_format: 'MP4',
        frame_count: frames.length,
        duration_seconds: durationSec,
        file_size_bytes: totalBytes,
        sha256_hash: sha256Hash,
        window_events: nextManifest.window_events,
        storage_key: `${cleanUuid}.mp4.enc`,
      };
    } catch (err) {
      const errMsg = String(err?.message || err || 'Erro desconhecido na compactação MP4').slice(0, 500);
      lastTranscodeErrors.set(cleanUuid, { error: errMsg, at: new Date().toISOString() });
      console.error(`[RMM-Recording] Falha na compactação MP4 da sessão ${cleanUuid} (mantendo FRAMES íntegro): ${errMsg}`);
      // Fallback seguro: nunca perde evidencia caso ffmpeg falhe — mantem modo FRAMES integro!
      return {
        ...finalizeRecordingVault(cleanUuid),
        transcode_error: errMsg,
      };
    } finally {
      try {
        fs.rmSync(workDir, { recursive: true, force: true });
      } catch {
        // ignore
      }
    }
  });
}

function readRecordingPlaybackIndex(sessionUuid) {
  const { cleanUuid, manifestPath, mp4Path } = getSessionPaths(sessionUuid);
  if (!fs.existsSync(manifestPath)) return null;
  const manifest = loadEncryptedManifest(cleanUuid);
  const isMp4 = manifest.media_format === 'MP4' && Boolean(manifest.mp4_meta) && fs.existsSync(mp4Path);
  return {
    session_uuid: cleanUuid,
    media_format: isMp4 ? 'MP4' : 'FRAMES',
    encryption_algo: manifest.encryption_algo || 'AES-256-GCM',
    mp4_meta: isMp4
      ? {
          width: manifest.mp4_meta.width,
          height: manifest.mp4_meta.height,
          fps: manifest.mp4_meta.fps,
          duration_seconds: manifest.mp4_meta.duration_seconds,
          frame_count: manifest.mp4_meta.frame_count,
          plain_size_bytes: manifest.mp4_meta.plain_size_bytes,
        }
      : null,
    frames: isMp4
      ? []
      : (manifest.frames || []).map((f) => ({
          seq: f.seq,
          offset_ms: f.offset_ms,
          width: f.width,
          height: f.height,
        })),
    window_events: manifest.window_events || [],
  };
}

function readDecryptedMp4(sessionUuid) {
  const { cleanUuid, mp4Path, manifestPath } = getSessionPaths(sessionUuid);
  if (!fs.existsSync(manifestPath) || !fs.existsSync(mp4Path)) {
    throw createRecordingError('Vídeo MP4 não encontrado ou já expurgado.', 404);
  }
  const manifest = loadEncryptedManifest(cleanUuid);
  if (manifest.media_format !== 'MP4' || !manifest.mp4_meta) {
    throw createRecordingError('Esta gravação está armazenada em modo quadros (FRAMES), sem vídeo MP4.', 404);
  }
  const cipherBuf = fs.readFileSync(mp4Path);
  if (cipherBuf.length !== manifest.mp4_meta.byte_length) {
    throw createRecordingError('Arquivo MP4 criptografado truncado ou adulterado.', 422);
  }
  try {
    const plainMp4 = decryptBufferGcm(
      cipherBuf,
      manifest.mp4_meta.iv_hex,
      manifest.mp4_meta.tag_hex,
      `mp4:${cleanUuid}`
    );
    return {
      buffer: plainMp4,
      meta: manifest.mp4_meta,
    };
  } catch {
    throw createRecordingError('Falha na verificação criptográfica AES-256-GCM do vídeo MP4 (possível adulteração).', 422);
  }
}

function readDecryptedFrame(sessionUuid, seqNumber) {
  const { cleanUuid, packPath, manifestPath } = getSessionPaths(sessionUuid);
  const seq = Math.trunc(Number(seqNumber || 0));
  if (!Number.isInteger(seq) || seq <= 0) {
    throw createRecordingError('Número de quadro inválido.', 400);
  }
  if (!fs.existsSync(manifestPath) || !fs.existsSync(packPath)) {
    throw createRecordingError('Arquivo de gravação não encontrado ou já expurgado.', 404);
  }
  const manifest = loadEncryptedManifest(cleanUuid);
  const meta = (manifest.frames || []).find((f) => Number(f.seq) === seq);
  if (!meta) {
    throw createRecordingError(`Quadro #${seq} não encontrado nesta gravação.`, 404);
  }

  const cipherBuf = Buffer.alloc(meta.byte_length);
  const fd = fs.openSync(packPath, 'r');
  try {
    const bytesRead = fs.readSync(fd, cipherBuf, 0, meta.byte_length, meta.byte_offset);
    if (bytesRead !== meta.byte_length) {
      throw createRecordingError('Arquivo de gravação truncado ou adulterado.', 422);
    }
  } finally {
    fs.closeSync(fd);
  }

  try {
    const plainJpeg = decryptBufferGcm(cipherBuf, meta.iv_hex, meta.tag_hex, `frame:${cleanUuid}:${seq}`);
    return {
      buffer: plainJpeg,
      meta: { seq: meta.seq, offset_ms: meta.offset_ms, width: meta.width, height: meta.height },
    };
  } catch {
    throw createRecordingError('Falha na verificação criptográfica GCM do quadro (possível adulteração).', 422);
  }
}

function verifyRecordingIntegrity(sessionUuid, expectedSha256 = null) {
  const { cleanUuid, packPath, mp4Path, manifestPath } = getSessionPaths(sessionUuid);
  const verifiedAt = new Date().toISOString();
  if (!fs.existsSync(manifestPath)) {
    return {
      valid: false,
      reason: 'Arquivos de gravação ausentes no volume de armazenamento (expurgados ou removidos).',
      expected_sha256: expectedSha256 || null,
      computed_sha256: null,
      verified_frames: 0,
      total_frames: 0,
      verified_at: verifiedAt,
    };
  }

  let manifest;
  try {
    manifest = loadEncryptedManifest(cleanUuid);
  } catch (err) {
    return {
      valid: false,
      reason: `Manifesto criptografado inválido ou adulterado: ${err.message}`,
      expected_sha256: expectedSha256 || null,
      computed_sha256: null,
      verified_frames: 0,
      total_frames: 0,
      verified_at: verifiedAt,
    };
  }

  // Modo MP4 H.264 criptografado (Ciclo #79)
  if (manifest.media_format === 'MP4' && manifest.mp4_meta) {
    const totalFrames = Number(manifest.mp4_meta.frame_count || 0);
    if (!fs.existsSync(mp4Path)) {
      return {
        valid: false,
        reason: 'Arquivo de vídeo MP4 criptografado ausente no volume.',
        expected_sha256: expectedSha256 || null,
        computed_sha256: null,
        verified_frames: 0,
        total_frames: totalFrames,
        verified_at: verifiedAt,
      };
    }
    const computedSha256 = computeCanonicalMp4Hash(mp4Path, manifest.mp4_meta);
    if (expectedSha256) {
      const expBuf = Buffer.from(String(expectedSha256).toLowerCase(), 'utf8');
      const cmpBuf = Buffer.from(computedSha256.toLowerCase(), 'utf8');
      if (expBuf.length !== cmpBuf.length || !crypto.timingSafeEqual(expBuf, cmpBuf)) {
        return {
          valid: false,
          reason: 'Divergência no selo SHA-256: o vídeo MP4 criptografado foi modificado após o encerramento da sessão.',
          expected_sha256: String(expectedSha256).toLowerCase(),
          computed_sha256: computedSha256,
          verified_frames: 0,
          total_frames: totalFrames,
          verified_at: verifiedAt,
        };
      }
    }
    try {
      const cipherBuf = fs.readFileSync(mp4Path);
      const plainMp4 = decryptBufferGcm(
        cipherBuf,
        manifest.mp4_meta.iv_hex,
        manifest.mp4_meta.tag_hex,
        `mp4:${cleanUuid}`
      );
      const plainHash = crypto.createHash('sha256').update(plainMp4).digest('hex');
      if (manifest.mp4_meta.plain_sha256 && plainHash !== manifest.mp4_meta.plain_sha256) {
        return {
          valid: false,
          media_format: 'MP4',
          reason: 'Hash interno do vídeo MP4 decifrado não confere.',
          expected_sha256: expectedSha256 || computedSha256,
          computed_sha256: computedSha256,
          verified_frames: 0,
          total_frames: totalFrames,
          verified_at: verifiedAt,
        };
      }
      return {
        valid: true,
        media_format: 'MP4',
        reason: 'Integridade criptográfica do vídeo MP4 H.264 (AES-256-GCM + selo SHA-256) verificada com sucesso (zero adulterações).',
        expected_sha256: expectedSha256 ? String(expectedSha256).toLowerCase() : computedSha256,
        computed_sha256: computedSha256,
        verified_frames: totalFrames,
        total_frames: totalFrames,
        verified_at: verifiedAt,
      };
    } catch {
      return {
        valid: false,
        media_format: 'MP4',
        reason: 'Tag AES-256-GCM inválida no vídeo MP4 (adulteração detectada).',
        expected_sha256: expectedSha256 || computedSha256,
        computed_sha256: computedSha256,
        verified_frames: 0,
        total_frames: totalFrames,
        verified_at: verifiedAt,
      };
    }
  }

  // Modo FRAMES (legado Ciclo #78 ou ambiente sem FFmpeg)
  if (!fs.existsSync(packPath)) {
    return {
      valid: false,
      reason: 'Arquivo de quadros ausente no volume de armazenamento.',
      expected_sha256: expectedSha256 || null,
      computed_sha256: null,
      verified_frames: 0,
      total_frames: 0,
      verified_at: verifiedAt,
    };
  }

  const frames = Array.isArray(manifest?.frames)
    ? [...manifest.frames].sort((a, b) => Number(a.offset_ms || 0) - Number(b.offset_ms || 0) || Number(a.seq || 0) - Number(b.seq || 0))
    : [];
  const computedSha256 = computeCanonicalManifestHash(packPath, frames);

  if (expectedSha256) {
    const expBuf = Buffer.from(String(expectedSha256).toLowerCase(), 'utf8');
    const cmpBuf = Buffer.from(computedSha256.toLowerCase(), 'utf8');
    if (expBuf.length !== cmpBuf.length || !crypto.timingSafeEqual(expBuf, cmpBuf)) {
      return {
        valid: false,
        reason: 'Divergência no selo SHA-256: o arquivo criptografado foi modificado após a finalização da sessão.',
        expected_sha256: String(expectedSha256).toLowerCase(),
        computed_sha256: computedSha256,
        verified_frames: 0,
        total_frames: frames.length,
        verified_at: verifiedAt,
      };
    }
  }

  let verifiedFrames = 0;
  const fd = fs.openSync(packPath, 'r');
  try {
    for (const meta of frames) {
      const cipherBuf = Buffer.alloc(meta.byte_length);
      const bytesRead = fs.readSync(fd, cipherBuf, 0, meta.byte_length, meta.byte_offset);
      if (bytesRead !== meta.byte_length) {
        return {
          valid: false,
          reason: `Quadro #${meta.seq} truncado no arquivo de gravação.`,
          expected_sha256: expectedSha256 || computedSha256,
          computed_sha256: computedSha256,
          verified_frames: verifiedFrames,
          total_frames: frames.length,
          verified_at: verifiedAt,
        };
      }
      try {
        const plain = decryptBufferGcm(cipherBuf, meta.iv_hex, meta.tag_hex, `frame:${cleanUuid}:${meta.seq}`);
        const frameHash = crypto.createHash('sha256').update(plain).digest('hex');
        if (meta.plain_sha256 && frameHash !== meta.plain_sha256) {
          return {
            valid: false,
            reason: `Hash SHA-256 do quadro #${meta.seq} não confere.`,
            expected_sha256: expectedSha256 || computedSha256,
            computed_sha256: computedSha256,
            verified_frames: verifiedFrames,
            total_frames: frames.length,
            verified_at: verifiedAt,
          };
        }
        verifiedFrames += 1;
      } catch {
        return {
          valid: false,
          reason: `Tag AES-256-GCM inválida no quadro #${meta.seq} (adulteração detectada).`,
          expected_sha256: expectedSha256 || computedSha256,
          computed_sha256: computedSha256,
          verified_frames: verifiedFrames,
          total_frames: frames.length,
          verified_at: verifiedAt,
        };
      }
    }
  } finally {
    fs.closeSync(fd);
  }

  return {
    valid: true,
    reason: 'Integridade criptográfica AES-256-GCM e selo SHA-256 verificados com sucesso (zero adulterações).',
    expected_sha256: expectedSha256 ? String(expectedSha256).toLowerCase() : computedSha256,
    computed_sha256: computedSha256,
    verified_frames: verifiedFrames,
    total_frames: frames.length,
    verified_at: verifiedAt,
  };
}

function deleteSessionRecordingFiles(sessionUuid) {
  let freedBytes = 0;
  try {
    const { packPath, mp4Path, manifestPath } = getSessionPaths(sessionUuid);
    for (const p of [packPath, mp4Path, manifestPath]) {
      if (fs.existsSync(p)) {
        try {
          freedBytes += fs.statSync(p).size;
        } catch {
          // ignore
        }
        try {
          fs.unlinkSync(p);
        } catch {
          // ignore
        }
      }
    }
  } catch {
    // ignore
  }
  return freedBytes;
}

module.exports = {
  createRecordingError,
  assertValidSessionUuid,
  resolveRecordingsDir,
  getSessionPaths,
  withSessionRecordingLock,
  checkFfmpegAvailable,
  getFfmpegDiagnostics,
  getFfmpegDiagnosticsSync,
  buildFfmpegConcatArgs,
  buildFfmpegScaleFilter,
  getLastTranscodeError,
  appendRecordingChunk,
  finalizeRecordingVault,
  finalizeRecordingVaultAsync,
  readRecordingPlaybackIndex,
  readDecryptedMp4,
  readDecryptedFrame,
  verifyRecordingIntegrity,
  deleteSessionRecordingFiles,
  getSessionDiskUsageBytes,
  sanitizeWindowEvents,
};
