const crypto = require('crypto');
const env = require('../config/env');

const HOST_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9.-]{0,118}[a-zA-Z0-9])?$/;
const PUBLIC_KEY_REGEX = /^[A-Za-z0-9+/=_-]{16,180}$/;
const RUSTDESK_ID_REGEX = /^[0-9A-Za-z_-]{5,24}$/;
const SHA256_HEX_REGEX = /^[a-f0-9]{64}$/i;

function createRemoteError(message, statusCode = 400) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function getVaultKey() {
  return crypto
    .createHash('sha256')
    .update(`${env.taskSigningSecret}|${env.jwtSecret}|pulso-rmm-remote-vault-v1`)
    .digest();
}

/**
 * Criptografa senha individual da estação com AES-256-GCM antes de persistir (@security).
 */
function encryptRemotePassword(plain) {
  const secret = String(plain || '').trim();
  if (!secret) return null;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getVaultKey(), iv);
  const encrypted = Buffer.concat([cipher.update(secret, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `aes256gcm:${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

function decryptRemotePassword(ciphertext) {
  const raw = String(ciphertext || '').trim();
  if (!raw || !raw.startsWith('aes256gcm:')) return null;
  const parts = raw.split(':');
  if (parts.length !== 4) return null;
  try {
    const iv = Buffer.from(parts[1], 'hex');
    const tag = Buffer.from(parts[2], 'hex');
    const data = Buffer.from(parts[3], 'hex');
    const decipher = crypto.createDecipheriv('aes-256-gcm', getVaultKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
  } catch {
    return null;
  }
}

function getDefaultRemoteConfig() {
  return {
    id: 1,
    is_enabled: 0,
    provider: 'RUSTDESK',
    server_host: '',
    relay_host: '',
    public_key: '',
    client_download_url: '',
    client_sha256: '',
    auto_install_client: 0,
    default_access_mode: 'UNATTENDED',
    rotate_password_after_session: 1,
    recording_enabled: 1,
    recording_fps: 8,
    recording_quality: 55,
    recording_max_width: 1280,
    recording_retention_days: 30,
    recording_max_storage_mb: 5120,
    recording_show_banner: 1,
    require_session_reason: 1,
    updated_by_user_id: null,
    updated_at: null,
  };
}

function normalizeStoredRemoteConfig(row) {
  if (!row) return getDefaultRemoteConfig();
  const fpsRaw = Number(row.recording_fps ?? 8);
  const validFps = [1, 2, 5, 8].includes(fpsRaw) ? fpsRaw : 8;
  const qualityRaw = Number(row.recording_quality ?? 55);
  const widthRaw = Number(row.recording_max_width ?? 1280);
  const retRaw = Number(row.recording_retention_days ?? 30);
  const maxMbRaw = Number(row.recording_max_storage_mb ?? 5120);
  return {
    id: 1,
    is_enabled: Number(row.is_enabled ?? 0) ? 1 : 0,
    provider: 'RUSTDESK',
    server_host: String(row.server_host || '').trim(),
    relay_host: String(row.relay_host || row.server_host || '').trim(),
    public_key: String(row.public_key || '').trim(),
    client_download_url: String(row.client_download_url || '').trim(),
    client_sha256: String(row.client_sha256 || '').trim().toLowerCase(),
    auto_install_client: Number(row.auto_install_client ?? 0) ? 1 : 0,
    default_access_mode:
      String(row.default_access_mode || 'UNATTENDED').toUpperCase() === 'DISABLED'
        ? 'DISABLED'
        : 'UNATTENDED',
    rotate_password_after_session: Number(row.rotate_password_after_session ?? 1) ? 1 : 0,
    recording_enabled: Number(row.recording_enabled ?? 1) ? 1 : 0,
    recording_fps: validFps,
    recording_quality: Math.min(80, Math.max(35, Math.round(Number.isFinite(qualityRaw) ? qualityRaw : 55))),
    recording_max_width: [960, 1280, 1920].includes(widthRaw) ? widthRaw : 1280,
    recording_retention_days: Math.min(365, Math.max(7, Math.round(Number.isFinite(retRaw) ? retRaw : 30))),
    recording_max_storage_mb: Math.min(102400, Math.max(512, Math.round(Number.isFinite(maxMbRaw) ? maxMbRaw : 5120))),
    recording_show_banner: Number(row.recording_show_banner ?? 1) ? 1 : 0,
    require_session_reason: Number(row.require_session_reason ?? 1) ? 1 : 0,
    updated_by_user_id: row.updated_by_user_id ? Number(row.updated_by_user_id) : null,
    updated_at: row.updated_at || null,
  };
}

function validateRemoteConfigPayload(body = {}, existing = null) {
  const base = normalizeStoredRemoteConfig(existing);
  const isEnabled =
    body.is_enabled !== undefined ? (body.is_enabled === true || Number(body.is_enabled) === 1 ? 1 : 0) : base.is_enabled;
  const serverHost =
    body.server_host !== undefined
      ? String(body.server_host || '').trim().replace(/^https?:\/\//i, '').split('/')[0].split(':')[0]
      : base.server_host;
  const relayHostRaw =
    body.relay_host !== undefined
      ? String(body.relay_host || '').trim().replace(/^https?:\/\//i, '').split('/')[0].split(':')[0]
      : base.relay_host;
  const relayHost = relayHostRaw || serverHost;
  const publicKey =
    body.public_key !== undefined ? String(body.public_key || '').trim() : base.public_key;
  const clientDownloadUrl =
    body.client_download_url !== undefined
      ? String(body.client_download_url || '').trim().slice(0, 500)
      : base.client_download_url;
  const clientSha256 =
    body.client_sha256 !== undefined
      ? String(body.client_sha256 || '').trim().toLowerCase()
      : base.client_sha256;
  const autoInstallClient =
    body.auto_install_client !== undefined
      ? body.auto_install_client === true || Number(body.auto_install_client) === 1
        ? 1
        : 0
      : base.auto_install_client;
  const defaultAccessMode =
    body.default_access_mode !== undefined
      ? String(body.default_access_mode || 'UNATTENDED').trim().toUpperCase()
      : base.default_access_mode;
  const rotatePasswordAfterSession =
    body.rotate_password_after_session !== undefined
      ? body.rotate_password_after_session === true || Number(body.rotate_password_after_session) === 1
        ? 1
        : 0
      : base.rotate_password_after_session;

  const recordingEnabled =
    body.recording_enabled !== undefined
      ? body.recording_enabled === true || Number(body.recording_enabled) === 1
        ? 1
        : 0
      : base.recording_enabled;
  const recordingFpsRaw =
    body.recording_fps !== undefined ? Number(body.recording_fps) : base.recording_fps;
  if (![1, 2, 5, 8].includes(recordingFpsRaw)) {
    throw createRemoteError('FPS de gravação inválido. Utilize 2, 5 ou 8 FPS.');
  }
  const recordingQualityRaw =
    body.recording_quality !== undefined ? Number(body.recording_quality) : base.recording_quality;
  if (!Number.isFinite(recordingQualityRaw) || recordingQualityRaw < 35 || recordingQualityRaw > 80) {
    throw createRemoteError('Qualidade JPEG de gravação deve estar entre 35 e 80.');
  }
  const recordingMaxWidthRaw =
    body.recording_max_width !== undefined ? Number(body.recording_max_width) : base.recording_max_width;
  if (![960, 1280, 1920].includes(recordingMaxWidthRaw)) {
    throw createRemoteError('Resolução máxima de gravação inválida (use 960, 1280 ou 1920).');
  }
  const recordingRetentionDaysRaw =
    body.recording_retention_days !== undefined
      ? Number(body.recording_retention_days)
      : base.recording_retention_days;
  if (
    !Number.isFinite(recordingRetentionDaysRaw) ||
    recordingRetentionDaysRaw < 7 ||
    recordingRetentionDaysRaw > 365
  ) {
    throw createRemoteError('Retenção de gravações deve estar entre 7 e 365 dias.');
  }
  const recordingMaxStorageMbRaw =
    body.recording_max_storage_mb !== undefined
      ? Number(body.recording_max_storage_mb)
      : base.recording_max_storage_mb;
  if (
    !Number.isFinite(recordingMaxStorageMbRaw) ||
    recordingMaxStorageMbRaw < 512 ||
    recordingMaxStorageMbRaw > 102400
  ) {
    throw createRemoteError('Limite de armazenamento deve estar entre 512 MB (0,5 GB) e 102400 MB (100 GB).');
  }
  const recordingShowBanner =
    body.recording_show_banner !== undefined
      ? body.recording_show_banner === true || Number(body.recording_show_banner) === 1
        ? 1
        : 0
      : base.recording_show_banner;
  const requireSessionReason =
    body.require_session_reason !== undefined
      ? body.require_session_reason === true || Number(body.require_session_reason) === 1
        ? 1
        : 0
      : base.require_session_reason;

  if (!['UNATTENDED', 'DISABLED'].includes(defaultAccessMode)) {
    throw createRemoteError('Modo de acesso inválido. Use UNATTENDED ou DISABLED.');
  }

  if (serverHost && !HOST_REGEX.test(serverHost)) {
    throw createRemoteError('Host do servidor RustDesk inválido (use IP ou domínio sem espaços).');
  }
  if (relayHost && !HOST_REGEX.test(relayHost)) {
    throw createRemoteError('Host de Relay RustDesk inválido (use IP ou domínio sem espaços).');
  }
  if (publicKey && !PUBLIC_KEY_REGEX.test(publicKey)) {
    throw createRemoteError('Chave pública Ed25519 inválida. Cole exatamente o conteúdo de id_ed25519.pub.');
  }
  if (clientDownloadUrl && !/^https?:\/\/[^\s"'<>`]+$/i.test(clientDownloadUrl)) {
    throw createRemoteError('URL do instalador RustDesk inválida (use http:// ou https://).');
  }
  if (clientSha256 && !SHA256_HEX_REGEX.test(clientSha256)) {
    throw createRemoteError('SHA-256 do instalador RustDesk inválido (esperados 64 caracteres hexadecimais).');
  }

  if (isEnabled === 1) {
    if (!serverHost) {
      throw createRemoteError('Informe o Servidor ID / Relay (IP ou domínio da VPS) para ativar o acesso remoto.');
    }
    if (!publicKey) {
      throw createRemoteError('Informe a Chave Pública Ed25519 gerada na VPS (-k _) para ativar o acesso remoto.');
    }
  }

  return {
    is_enabled: isEnabled,
    provider: 'RUSTDESK',
    server_host: serverHost,
    relay_host: relayHost,
    public_key: publicKey,
    client_download_url: clientDownloadUrl,
    client_sha256: clientSha256,
    auto_install_client: autoInstallClient,
    default_access_mode: defaultAccessMode,
    rotate_password_after_session: rotatePasswordAfterSession,
    recording_enabled: recordingEnabled,
    recording_fps: Math.trunc(recordingFpsRaw),
    recording_quality: Math.round(recordingQualityRaw),
    recording_max_width: Math.trunc(recordingMaxWidthRaw),
    recording_retention_days: Math.round(recordingRetentionDaysRaw),
    recording_max_storage_mb: Math.round(recordingMaxStorageMbRaw),
    recording_show_banner: recordingShowBanner,
    require_session_reason: requireSessionReason,
  };
}

/**
 * Detecta enfraquecimento de controles de seguranca/auditoria em remote_access_config
 * (anti-sabotagem administrativa — Ciclo #81).
 */
function detectRemotePolicyWeakening(beforeCfg, afterCfg) {
  const prev = normalizeStoredRemoteConfig(beforeCfg);
  const next = normalizeStoredRemoteConfig(afterCfg);
  const changes = [];

  if (prev.recording_enabled === 1 && next.recording_enabled === 0) {
    changes.push({
      field: 'recording_enabled',
      label: 'Gravação automática de tela',
      before: 'Ativa',
      after: 'Desativada',
    });
  }
  if (prev.recording_show_banner === 1 && next.recording_show_banner === 0) {
    changes.push({
      field: 'recording_show_banner',
      label: 'Banner de transparência LGPD',
      before: 'Ativo',
      after: 'Desativado',
    });
  }
  if (prev.rotate_password_after_session === 1 && next.rotate_password_after_session === 0) {
    changes.push({
      field: 'rotate_password_after_session',
      label: 'Rotação de senha pós-sessão',
      before: 'Ativa',
      after: 'Desativada',
    });
  }
  if (prev.require_session_reason === 1 && next.require_session_reason === 0) {
    changes.push({
      field: 'require_session_reason',
      label: 'Motivo/chamado obrigatório',
      before: 'Obrigatório',
      after: 'Opcional',
    });
  }
  if (next.recording_retention_days < prev.recording_retention_days) {
    changes.push({
      field: 'recording_retention_days',
      label: 'Retenção de gravações',
      before: `${prev.recording_retention_days} dias`,
      after: `${next.recording_retention_days} dias`,
    });
  }
  if (next.recording_max_storage_mb < prev.recording_max_storage_mb) {
    changes.push({
      field: 'recording_max_storage_mb',
      label: 'Limite de armazenamento',
      before: `${prev.recording_max_storage_mb} MB`,
      after: `${next.recording_max_storage_mb} MB`,
    });
  }

  return changes;
}

function computeRemoteConfigHash(cfg) {
  const norm = normalizeStoredRemoteConfig(cfg);
  const canonical = {
    is_enabled: norm.is_enabled,
    server_host: norm.server_host,
    relay_host: norm.relay_host,
    public_key: norm.public_key,
    client_download_url: norm.client_download_url,
    client_sha256: norm.client_sha256,
    auto_install_client: norm.auto_install_client,
    default_access_mode: norm.default_access_mode,
  };
  return crypto.createHash('sha256').update(JSON.stringify(canonical)).digest('hex');
}

function validateAgentRemoteStatusPayload(body = {}) {
  const rawId = body.rustdesk_id !== undefined && body.rustdesk_id !== null
    ? String(body.rustdesk_id).replace(/\s+/g, '').trim()
    : '';
  if (rawId && !RUSTDESK_ID_REGEX.test(rawId)) {
    throw createRemoteError('rustdesk_id em formato inválido.');
  }

  const rustdeskInstalled = body.rustdesk_installed === true || Number(body.rustdesk_installed) === 1 ? 1 : 0;
  const rustdeskVersion = body.rustdesk_version
    ? String(body.rustdesk_version).trim().slice(0, 32)
    : null;
  const unattendedReady = body.unattended_ready === true || Number(body.unattended_ready) === 1 ? 1 : 0;
  const lastError = body.last_error ? String(body.last_error).trim().slice(0, 255) : null;

  let passwordCiphertext = undefined;
  if (body.password !== undefined && body.password !== null && String(body.password).trim() !== '') {
    const plain = String(body.password).trim();
    if (plain.length < 10 || plain.length > 96) {
      throw createRemoteError('Senha individual da estação fora do padrão de segurança (10-96 chars).');
    }
    passwordCiphertext = encryptRemotePassword(plain);
  }

  return {
    rustdesk_id: rawId || null,
    rustdesk_installed: rustdeskInstalled,
    rustdesk_version: rustdeskVersion,
    unattended_ready: unattendedReady,
    password_ciphertext: passwordCiphertext,
    last_error: lastError,
  };
}

function sanitizeMachineRemoteRecord(row) {
  if (!row) {
    return {
      rustdesk_id: null,
      rustdesk_installed: 0,
      rustdesk_version: null,
      unattended_ready: 0,
      has_vault_password: false,
      password_rotated_at: null,
      rotate_requested: 0,
      last_error: null,
      updated_at: null,
    };
  }
  // NUNCA expor password_ciphertext nem senha em texto puro nas consultas de status (@security)
  return {
    rustdesk_id: row.rustdesk_id || null,
    rustdesk_installed: Number(row.rustdesk_installed || 0) ? 1 : 0,
    rustdesk_version: row.rustdesk_version || null,
    unattended_ready: Number(row.unattended_ready || 0) ? 1 : 0,
    has_vault_password: Boolean(row.password_ciphertext),
    password_rotated_at: row.password_rotated_at || null,
    rotate_requested: Number(row.rotate_requested || 0) ? 1 : 0,
    last_error: row.last_error || null,
    updated_at: row.updated_at || null,
  };
}

function signRemoteSessionCallback(sessionUuid) {
  const uuid = String(sessionUuid || '').trim();
  if (!uuid) return '';
  return crypto
    .createHmac('sha256', `${env.taskSigningSecret}|pulso-remote-auto-end-v1`)
    .update(uuid)
    .digest('hex');
}

function verifyRemoteSessionCallback(sessionUuid, signature) {
  const expected = signRemoteSessionCallback(sessionUuid);
  const provided = String(signature || '').trim().toLowerCase();
  if (!expected || expected.length !== provided.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(provided, 'utf8'));
  } catch {
    return false;
  }
}

function buildSessionLaunchPayloads({
  rustdeskId,
  password,
  serverHost,
  publicKey,
  sessionUuid = '',
  autoEndUrl = '',
}) {
  const cleanId = String(rustdeskId || '').replace(/\s+/g, '');
  const encodedPass = Buffer.from(String(password || ''), 'utf8').toString('base64url');
  const params = new URLSearchParams();
  params.set('id', cleanId);
  params.set('p', encodedPass);
  if (serverHost) params.set('s', String(serverHost).trim());
  if (publicKey) params.set('k', String(publicKey).trim());
  if (sessionUuid && autoEndUrl) {
    params.set('sid', String(sessionUuid).trim());
    params.set('cb', String(autoEndUrl).trim());
    params.set('sig', signRemoteSessionCallback(sessionUuid));
  }
  return {
    rustdesk_id: cleanId,
    server_host: serverHost,
    public_key: publicKey,
    session_password: password,
    launch_uri: `pulso-remote://connect?${params.toString()}`,
    fallback_uri: `rustdesk://${encodeURIComponent(cleanId)}`,
  };
}

function psSingleQuoteEscape(val) {
  return String(val || '').replace(/'/g, "''");
}

/**
 * Gera configurador .cmd de 2 cliques (sem erro de ExecutionPolicy nem UAC) para o PC do tecnico:
 * - Fecha processos RustDesk do usuario para evitar sobrescrita de config
 * - Grava rendezvous_server na raiz e custom-rendezvous-server/relay-server/key DENTRO de [options]
 * - Registra o handler de protocolo HKCU\Software\Classes\pulso-remote com validacao estrita de ID
 */
function buildTechnicianSetupScript(cfg) {
  const norm = normalizeStoredRemoteConfig(cfg);
  if (!norm.server_host || !norm.public_key) {
    throw createRemoteError('Configure primeiro o Servidor ID/Relay e a Chave Pública em Configurações → Acesso Remoto.', 400);
  }
  const safeHost = psSingleQuoteEscape(norm.server_host);
  const safeRelay = psSingleQuoteEscape(norm.relay_host || norm.server_host);
  const safeKey = psSingleQuoteEscape(norm.public_key);

  const psScript = [
    "$ErrorActionPreference = 'Stop'",
    `$ServerHost = '${safeHost}'`,
    `$RelayHost = '${safeRelay}'`,
    `$PublicKey = '${safeKey}'`,
    '',
    'Write-Host "==================================================================" -ForegroundColor DarkGreen',
    'Write-Host " PULSO RMM IPOJUCA - CONFIGURADOR 1-CLIQUE DO PC DO TECNICO" -ForegroundColor Green',
    'Write-Host "==================================================================" -ForegroundColor DarkGreen',
    '',
    'Write-Host "[1/3] Configurando servidor institucional no RustDesk2.toml ([options])..." -ForegroundColor Cyan',
    'Get-Process -Name rustdesk -ErrorAction SilentlyContinue | Where-Object { $_.SessionId -ne 0 } | Stop-Process -Force -ErrorAction SilentlyContinue',
    'Start-Sleep -Milliseconds 600',
    '$rdConfigDir = Join-Path $env:APPDATA "RustDesk\\config"',
    'if (-not (Test-Path $rdConfigDir)) { New-Item -ItemType Directory -Path $rdConfigDir -Force | Out-Null }',
    '$tomlPath = Join-Path $rdConfigDir "RustDesk2.toml"',
    '$raw = if (Test-Path $tomlPath) { Get-Content $tomlPath -Raw -ErrorAction SilentlyContinue } else { "" }',
    '$lines = @($raw -split "`r?`n")',
    '$rootLines = New-Object System.Collections.Generic.List[string]',
    '$optLines = New-Object System.Collections.Generic.List[string]',
    '$otherSections = New-Object System.Collections.Generic.List[string]',
    '$sec = ""',
    '$managed = "^\\s*(rendezvous_server|custom-rendezvous-server|relay-server|key)\\s*="',
    'foreach ($ln in $lines) {',
    '  $t = $ln.Trim()',
    '  if ($t -match "^\\[(.+)\\]$") { $sec = $matches[1].Trim().ToLowerInvariant(); if ($sec -ne "options") { $otherSections.Add($ln) }; continue }',
    '  if ($t -match $managed) { continue }',
    '  if ($sec -eq "") { if ($t -ne "") { $rootLines.Add($ln) } }',
    '  elseif ($sec -eq "options") { if ($t -ne "") { $optLines.Add($ln) } }',
    '  else { $otherSections.Add($ln) }',
    '}',
    '$out = New-Object System.Collections.Generic.List[string]',
    '$out.Add("rendezvous_server = \'$ServerHost:21116\'")',
    'foreach ($l in $rootLines) { $out.Add($l) }',
    '$out.Add("")',
    '$out.Add("[options]")',
    '$out.Add("custom-rendezvous-server = \'$ServerHost\'")',
    '$out.Add("relay-server = \'$RelayHost\'")',
    '$out.Add("key = \'$PublicKey\'")',
    'foreach ($l in $optLines) { $out.Add($l) }',
    'if ($otherSections.Count -gt 0) { $out.Add(""); foreach ($l in $otherSections) { $out.Add($l) } }',
    '[System.IO.File]::WriteAllText($tomlPath, ($out -join "`r`n") + "`r`n", (New-Object System.Text.UTF8Encoding($false)))',
    '',
    'Write-Host "[2/3] Instalando launcher seguro do protocolo pulso-remote:// ..." -ForegroundColor Cyan',
    '$helperDir = Join-Path $env:LOCALAPPDATA "PulsoRMM"',
    'if (-not (Test-Path $helperDir)) { New-Item -ItemType Directory -Path $helperDir -Force | Out-Null }',
    '$launcherPath = Join-Path $helperDir "pulso-remote-launcher.ps1"',
    "$launcherCode = @'",
    'param([string]$Uri)',
    'if (-not $Uri -or -not $Uri.StartsWith("pulso-remote://")) { exit 1 }',
    'try { $u = [System.Uri]$Uri } catch { exit 1 }',
    '$qs = @{}; foreach ($part in $u.Query.TrimStart("?").Split("&")) {',
    '  if (-not $part) { continue }',
    '  $kv = $part.Split("=", 2)',
    '  $qs[$kv[0]] = [System.Uri]::UnescapeDataString($(if ($kv.Length -gt 1) { $kv[1] } else { "" }))',
    '}',
    '$id = [string]$qs["id"]',
    'if ($id -notmatch "^[0-9A-Za-z_-]{5,24}$") { exit 2 }',
    '$pRaw = [string]$qs["p"]',
    '$pass = ""',
    'if ($pRaw) {',
    '  $b64 = $pRaw.Replace("-", "+").Replace("_", "/")',
    '  while (($b64.Length % 4) -ne 0) { $b64 += "=" }',
    '  $pass = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String($b64))',
    '}',
    '$candidates = @(',
    '  (Join-Path $env:ProgramFiles "RustDesk\\rustdesk.exe"),',
    '  (Join-Path ${env:ProgramFiles(x86)} "RustDesk\\rustdesk.exe"),',
    '  (Join-Path $env:LOCALAPPDATA "Programs\\RustDesk\\rustdesk.exe")',
    ')',
    '$exe = $candidates | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1',
    'if (-not $exe) {',
    '  Add-Type -AssemblyName System.Windows.Forms',
    '  [System.Windows.Forms.MessageBox]::Show("Instale o aplicativo RustDesk neste PC para conectar em 1 clique.", "Pulso RMM - Acesso Remoto")',
    '  exit 3',
    '}',
    '$started = Get-Date',
    'if ($pass) {',
    '  Start-Process -FilePath $exe -ArgumentList @("--connect", $id, "--password", $pass)',
    '} else {',
    '  Start-Process -FilePath $exe -ArgumentList @("--connect", $id)',
    '}',
    '$cb = [string]$qs["cb"]',
    '$sig = [string]$qs["sig"]',
    'if ($cb -and $sig -and ($cb -match "^https?://.+/api/remote/sessions/.+/auto-end$")) {',
    '  $logDir = Join-Path $env:APPDATA "RustDesk\\log\\flutter_ffi"',
    '  $deadline = (Get-Date).AddHours(8)',
    '  Start-Sleep -Seconds 3',
    '  while ((Get-Date) -lt $deadline) {',
    '    $closed = $false',
    '    if (Test-Path $logDir) {',
    '      Get-ChildItem $logDir -Filter "rustdesk_r*.log" -ErrorAction SilentlyContinue | Where-Object { $_.LastWriteTime -ge $started.AddSeconds(-3) } | ForEach-Object {',
    '        try {',
    '          $fs = [System.IO.File]::Open($_.FullName, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)',
    '          $sr = New-Object System.IO.StreamReader($fs)',
    '          $txt = $sr.ReadToEnd(); $sr.Close(); $fs.Close()',
    '          if ($txt -match ("Exit io_loop of id=" + [regex]::Escape($id))) { $closed = $true }',
    '        } catch {}',
    '      }',
    '    }',
    '    if ($closed) {',
    '      try { Invoke-RestMethod -Method Post -Uri $cb -ContentType "application/json" -Body (@{ sig = $sig; reason = "RUSTDESK_CLOSED" } | ConvertTo-Json) -TimeoutSec 8 | Out-Null } catch {}',
    '      break',
    '    }',
    '    Start-Sleep -Seconds 1',
    '  }',
    '}',
    "'@",
    '[System.IO.File]::WriteAllText($launcherPath, $launcherCode, (New-Object System.Text.UTF8Encoding($false)))',
    '',
    'Write-Host "[3/3] Registrando protocolo pulso-remote:// em HKCU..." -ForegroundColor Cyan',
    '$regBase = "HKCU:\\Software\\Classes\\pulso-remote"',
    'New-Item -Path $regBase -Force | Out-Null',
    'Set-ItemProperty -Path $regBase -Name "(Default)" -Value "URL:Pulso RMM Acesso Remoto"',
    'Set-ItemProperty -Path $regBase -Name "URL Protocol" -Value ""',
    '$cmdKey = "$regBase\\shell\\open\\command"',
    'New-Item -Path $cmdKey -Force | Out-Null',
    '$cmdVal = "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$launcherPath`" `"%1`""',
    'Set-ItemProperty -Path $cmdKey -Name "(Default)" -Value $cmdVal',
    '',
    'Write-Host ""',
    'Write-Host "PRONTO! Seu PC de tecnico esta configurado para acesso remoto em 1 clique." -ForegroundColor Green',
    'Write-Host "Servidor: $ServerHost | Relay: $RelayHost" -ForegroundColor Gray',
    'Write-Host "Protocolo: pulso-remote:// registrado com sucesso." -ForegroundColor Gray',
  ].join('\r\n');

  const encodedPs = Buffer.from(psScript, 'utf16le').toString('base64');

  return [
    '@echo off',
    'title Pulso RMM Ipojuca - Configurador Acesso Remoto (1 clique)',
    'REM Configurador 2-cliques (bypassa ExecutionPolicy sem exigir UAC)',
    `REM Servidor: ${norm.server_host} | Chave Publica: ${norm.public_key} | Protocolo: pulso-remote://`,
    `powershell.exe -NoProfile -ExecutionPolicy Bypass -EncodedCommand ${encodedPs}`,
    'echo.',
    'pause',
  ].join('\r\n');
}

module.exports = {
  encryptRemotePassword,
  decryptRemotePassword,
  getDefaultRemoteConfig,
  normalizeStoredRemoteConfig,
  validateRemoteConfigPayload,
  computeRemoteConfigHash,
  validateAgentRemoteStatusPayload,
  sanitizeMachineRemoteRecord,
  buildSessionLaunchPayloads,
  buildTechnicianSetupScript,
  signRemoteSessionCallback,
  verifyRemoteSessionCallback,
  detectRemotePolicyWeakening,
};
