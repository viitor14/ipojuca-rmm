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
    updated_by_user_id: null,
    updated_at: null,
  };
}

function normalizeStoredRemoteConfig(row) {
  if (!row) return getDefaultRemoteConfig();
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
  };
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

function buildSessionLaunchPayloads({ rustdeskId, password, serverHost, publicKey }) {
  const cleanId = String(rustdeskId || '').replace(/\s+/g, '');
  const encodedPass = Buffer.from(String(password || ''), 'utf8').toString('base64url');
  return {
    rustdesk_id: cleanId,
    server_host: serverHost,
    public_key: publicKey,
    session_password: password,
    launch_uri: `pulso-remote://connect?id=${encodeURIComponent(cleanId)}&p=${encodeURIComponent(encodedPass)}`,
    fallback_uri: `rustdesk://${encodeURIComponent(cleanId)}`,
  };
}

function psSingleQuoteEscape(val) {
  return String(val || '').replace(/'/g, "''");
}

/**
 * Gera script PowerShell seguro para configurar o PC do técnico em 1 clique:
 * - Grava o servidor ID/Relay e a chave pública da Prefeitura no RustDesk do técnico
 * - Registra o handler de protocolo HKCU\Software\Classes\pulso-remote (sem precisar UAC)
 *   validando estritamente o ID antes de chamar rustdesk.exe --connect <id> --password <pass>
 */
function buildTechnicianSetupScript(cfg) {
  const norm = normalizeStoredRemoteConfig(cfg);
  if (!norm.server_host || !norm.public_key) {
    throw createRemoteError('Configure primeiro o Servidor ID/Relay e a Chave Pública em Configurações → Acesso Remoto.', 400);
  }
  const safeHost = psSingleQuoteEscape(norm.server_host);
  const safeRelay = psSingleQuoteEscape(norm.relay_host || norm.server_host);
  const safeKey = psSingleQuoteEscape(norm.public_key);

  return [
    '# =============================================================================',
    '# PULSO RMM IPOJUCA - CONFIGURADOR 1-CLIQUE DO PC DO TECNICO (RustDesk)',
    '# - Configura Servidor/Relay e Chave Publica da Prefeitura no RustDesk local',
    '# - Registra o protocolo pulso-remote:// no perfil do usuario (sem UAC)',
    '# =============================================================================',
    "$ErrorActionPreference = 'Stop'",
    `$ServerHost = '${safeHost}'`,
    `$RelayHost = '${safeRelay}'`,
    `$PublicKey = '${safeKey}'`,
    '',
    'Write-Host "[1/3] Configurando servidor institucional no RustDesk do tecnico..." -ForegroundColor Cyan',
    '$rdConfigDir = Join-Path $env:APPDATA "RustDesk\\config"',
    'if (-not (Test-Path $rdConfigDir)) { New-Item -ItemType Directory -Path $rdConfigDir -Force | Out-Null }',
    '$tomlPath = Join-Path $rdConfigDir "RustDesk2.toml"',
    '$existing = ""',
    'if (Test-Path $tomlPath) { $existing = Get-Content $tomlPath -Raw -ErrorAction SilentlyContinue }',
    '$existing = [regex]::Replace($existing, "(?m)^\\s*(custom-rendezvous-server|relay-server|key)\\s*=.*\\r?\\n?", "")',
    '$header = @(',
    '  "custom-rendezvous-server = \'$ServerHost\'",',
    '  "relay-server = \'$RelayHost\'",',
    '  "key = \'$PublicKey\'"',
    ') -join "`r`n"',
    'if ([string]::IsNullOrWhiteSpace($existing)) {',
    '  Set-Content -Path $tomlPath -Value ($header + "`r`n") -Encoding UTF8',
    '} else {',
    '  Set-Content -Path $tomlPath -Value ($header + "`r`n" + $existing.TrimStart()) -Encoding UTF8',
    '}',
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
    'if ($pass) {',
    '  Start-Process -FilePath $exe -ArgumentList @("--connect", $id, "--password", $pass)',
    '} else {',
    '  Start-Process -FilePath $exe -ArgumentList @("--connect", $id)',
    '}',
    "'@",
    'Set-Content -Path $launcherPath -Value $launcherCode -Encoding UTF8',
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
    'Write-Host "PRONTO! Seu PC de tecnico esta configurado para acesso remoto em 1 clique no Pulso RMM." -ForegroundColor Green',
    'Write-Host "Servidor: $ServerHost | Relay: $RelayHost" -ForegroundColor Gray',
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
};
