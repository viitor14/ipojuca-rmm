const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const env = require('../config/env');

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_FRAME_BYTES = 450 * 1024;
const MIN_FRAME_BYTES = 64;
const MAX_FRAMES_PER_CHUNK = 25;
const MAX_FRAMES_PER_SESSION = 7200; // ate 2h a 1 FPS ou 1h a 2 FPS
const MAX_WINDOW_EVENTS_PER_SESSION = 500;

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

function getSessionDiskUsageBytes(sessionUuid) {
  const { packPath, manifestPath } = getSessionPaths(sessionUuid);
  let total = 0;
  try {
    if (fs.existsSync(packPath)) total += fs.statSync(packPath).size;
  } catch {
    // ignore
  }
  try {
    if (fs.existsSync(manifestPath)) total += fs.statSync(manifestPath).size;
  } catch {
    // ignore
  }
  return total;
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
      version: 1,
      session_uuid: cleanUuid,
      encryption_algo: 'AES-256-GCM',
      frames: [],
      window_events: [],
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

  manifest.window_events = sanitizeWindowEvents(windowEvents, manifest.window_events);
  const manifestSize = saveEncryptedManifest(manifestPath, cleanUuid, manifest);
  const totalBytes = currentOffset + manifestSize;
  const maxOffsetMs = manifest.frames.reduce((mx, f) => Math.max(mx, Number(f.offset_ms || 0)), 0);

  return {
    session_uuid: cleanUuid,
    added_frames: addedFrames,
    frame_count: manifest.frames.length,
    duration_seconds: Math.max(0, Math.ceil(maxOffsetMs / 1000)),
    file_size_bytes: totalBytes,
    window_events: manifest.window_events,
    storage_key: `${cleanUuid}.prmm.enc`,
  };
}

/**
 * Finaliza a gravação e gera o selo criptográfico SHA-256 definitivo (Chain of Custody).
 */
function finalizeRecordingVault(sessionUuid) {
  const { cleanUuid, packPath, manifestPath } = getSessionPaths(sessionUuid);
  if (!fs.existsSync(manifestPath)) {
    return {
      has_frames: false,
      frame_count: 0,
      duration_seconds: 0,
      file_size_bytes: 0,
      sha256_hash: null,
      window_events: [],
      storage_key: null,
    };
  }
  const manifest = loadEncryptedManifest(cleanUuid);
  const frames = Array.isArray(manifest?.frames) ? manifest.frames : [];
  if (frames.length === 0) {
    deleteSessionRecordingFiles(cleanUuid);
    return {
      has_frames: false,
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
    frame_count: frames.length,
    duration_seconds: Math.max(1, Math.ceil(maxOffsetMs / 1000)),
    file_size_bytes: totalBytes,
    sha256_hash: sha256Hash,
    window_events: manifest.window_events || [],
    storage_key: `${cleanUuid}.prmm.enc`,
  };
}

function readRecordingPlaybackIndex(sessionUuid) {
  const { cleanUuid, manifestPath } = getSessionPaths(sessionUuid);
  if (!fs.existsSync(manifestPath)) return null;
  const manifest = loadEncryptedManifest(cleanUuid);
  return {
    session_uuid: cleanUuid,
    encryption_algo: manifest.encryption_algo || 'AES-256-GCM',
    frames: (manifest.frames || []).map((f) => ({
      seq: f.seq,
      offset_ms: f.offset_ms,
      width: f.width,
      height: f.height,
    })),
    window_events: manifest.window_events || [],
  };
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
  const { cleanUuid, packPath, manifestPath } = getSessionPaths(sessionUuid);
  const verifiedAt = new Date().toISOString();
  if (!fs.existsSync(manifestPath) || !fs.existsSync(packPath)) {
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

  const frames = Array.isArray(manifest?.frames) ? manifest.frames : [];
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

  // Valida criptograficamente cada quadro (tag AES-256-GCM + AAD + SHA-256 do JPEG)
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
    const { packPath, manifestPath } = getSessionPaths(sessionUuid);
    for (const p of [packPath, manifestPath]) {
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
  appendRecordingChunk,
  finalizeRecordingVault,
  readRecordingPlaybackIndex,
  readDecryptedFrame,
  verifyRecordingIntegrity,
  deleteSessionRecordingFiles,
  getSessionDiskUsageBytes,
  sanitizeWindowEvents,
};
