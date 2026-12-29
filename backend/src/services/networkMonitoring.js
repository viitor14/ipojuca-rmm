const crypto = require('crypto');
const env = require('../config/env');

const DEVICE_TYPES = ['PRINTER', 'SWITCH', 'ROUTER', 'ACCESS_POINT', 'UPS', 'OTHER'];
const CHECK_MODES = ['AUTO', 'PING_SNMP', 'PING_TCP', 'PING_ONLY'];
const SNMP_VERSIONS = ['2c', '1'];
const PROBE_MODES = ['AUTO', 'PINNED'];
const MAC_REGEX = /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/;
const HOSTNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/;
const MIN_PROBE_AGENT_VERSION = [2, 10, 0];

const DEFAULT_PORTS_BY_TYPE = {
  PRINTER: [9100, 631, 515, 80],
  SWITCH: [80, 443, 22, 23],
  ROUTER: [80, 443, 22, 8291],
  ACCESS_POINT: [80, 443, 22],
  UPS: [80, 443],
  OTHER: [80, 443],
};

function createNetworkError(message, statusCode = 400) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function getSnmpVaultKey() {
  return crypto
    .createHash('sha256')
    .update(`${env.taskSigningSecret}|${env.jwtSecret}|pulso-rmm-snmp-vault-v1`)
    .digest();
}

/**
 * Criptografa community string SNMP em repouso com AES-256-GCM (@security).
 */
function encryptSnmpCommunity(plain) {
  const secret = String(plain || '').trim();
  if (!secret) return null;
  if (secret.length > 64) {
    throw createNetworkError('Community SNMP deve ter no máximo 64 caracteres.', 400);
  }
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getSnmpVaultKey(), iv);
  const encrypted = Buffer.concat([cipher.update(secret, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `aes256gcm:${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

function decryptSnmpCommunity(ciphertext) {
  const raw = String(ciphertext || '').trim();
  if (!raw) return '';
  if (!raw.startsWith('aes256gcm:')) return '';
  const parts = raw.split(':');
  if (parts.length !== 4) return '';
  try {
    const iv = Buffer.from(parts[1], 'hex');
    const tag = Buffer.from(parts[2], 'hex');
    const data = Buffer.from(parts[3], 'hex');
    const decipher = crypto.createDecipheriv('aes-256-gcm', getSnmpVaultKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
  } catch {
    return '';
  }
}

/**
 * Validação estrita RFC 1918 anti-SSRF (@security):
 * Permite SOMENTE 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16.
 * Bloqueia loopback (127.x), APIPA/metadata (169.254.x), 0.x, multicast e IPs públicos.
 */
function isPrivateIpv4Strict(value) {
  const ip = String(value || '').trim();
  const match = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!match) return false;
  const octets = match.slice(1).map((n) => Number(n));
  if (octets.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b, c, d] = octets;
  if (d === 0 || d === 255) return false;
  if (a === 10) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  return false;
}

function validatePrivateSubnetCidr(value) {
  const raw = String(value || '').trim();
  if (!raw) return null;
  const match = raw.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if (!match) {
    throw createNetworkError('Sub-rede inválida. Use o formato CIDR privado /24 (ex.: 10.200.33.0/24).', 400);
  }
  const [a, b, c, d, prefix] = match.slice(1).map((n) => Number(n));
  if ([a, b, c, d].some((n) => n < 0 || n > 255) || prefix !== 24) {
    throw createNetworkError('Somente sub-redes privadas /24 são permitidas na descoberta assistida.', 400);
  }
  const isPrivate =
    a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  if (!isPrivate) {
    throw createNetworkError('Sub-rede fora das faixas privadas RFC 1918 (10.x, 172.16-31.x, 192.168.x).', 400);
  }
  return `${a}.${b}.${c}.0/24`;
}

function normalizeDeviceType(value) {
  const upper = String(value || 'PRINTER').trim().toUpperCase();
  if (!DEVICE_TYPES.includes(upper)) {
    throw createNetworkError(`Tipo de ativo inválido. Use: ${DEVICE_TYPES.join(', ')}.`, 400);
  }
  return upper;
}

function normalizeCheckMode(value) {
  const upper = String(value || 'AUTO').trim().toUpperCase();
  if (!CHECK_MODES.includes(upper)) {
    throw createNetworkError(`Modo de checagem inválido. Use: ${CHECK_MODES.join(', ')}.`, 400);
  }
  return upper;
}

function normalizeTcpPorts(value, deviceType = 'PRINTER') {
  if (value === undefined || value === null || value === '') {
    return [...(DEFAULT_PORTS_BY_TYPE[deviceType] || DEFAULT_PORTS_BY_TYPE.OTHER)];
  }
  const arr = Array.isArray(value)
    ? value
    : String(value)
        .split(/[\s,;]+/)
        .filter(Boolean);
  const clean = [];
  for (const item of arr) {
    const port = Number(item);
    if (Number.isInteger(port) && port >= 1 && port <= 65535 && !clean.includes(port)) {
      clean.push(port);
    }
  }
  return clean.slice(0, 8);
}

function normalizeManagementUrl(value, ipAddress) {
  const raw = String(value || '').trim();
  if (!raw) return ipAddress ? `http://${ipAddress}` : '';
  if (!/^https?:\/\/[a-zA-Z0-9.:/_-]+$/i.test(raw)) {
    throw createNetworkError('URL de gerenciamento inválida (permitido apenas http:// ou https://).', 400);
  }
  return raw.slice(0, 255);
}

function normalizeMacAddress(value) {
  const raw = String(value || '').trim();
  if (!raw) return null;
  if (!MAC_REGEX.test(raw)) return null;
  return raw.replace(/-/g, ':').toUpperCase();
}

function normalizeDeviceHostname(value, { strict = false } = {}) {
  const raw = String(value || '')
    .trim()
    .replace(/^\\\\+/, '')
    .replace(/^https?:\/\//i, '')
    .replace(/\/.*$/, '')
    .trim();
  if (!raw) return null;
  if (!HOSTNAME_REGEX.test(raw) || /^\d+\.\d+\.\d+\.\d+$/.test(raw)) {
    if (strict) {
      throw createNetworkError(
        'Hostname inválido. Use apenas letras, números, hífen ou ponto (ex.: NPI112250 ou impressora.local).',
        400
      );
    }
    return null;
  }
  const low = raw.toLowerCase();
  if (low === 'localhost' || low.endsWith('.localhost') || low === 'ip6-localhost') {
    if (strict) {
      throw createNetworkError('Hostname localhost não é permitido.', 400);
    }
    return null;
  }
  return raw.slice(0, 120);
}

function hostnameMatches(a, b) {
  if (!a || !b) return false;
  const la = String(a).trim().toLowerCase();
  const lb = String(b).trim().toLowerCase();
  if (la === lb) return true;
  const sa = la.split('.')[0];
  const sb = lb.split('.')[0];
  return sa.length >= 3 && sa === sb;
}

function parseJsonSafe(value, fallback = null) {
  if (value === null || value === undefined || value === '') return fallback;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function validateDevicePayload(input = {}, { partial = false, existing = null } = {}) {
  const out = {};

  if (!partial || input.unit_id !== undefined) {
    const unitId = Number(input.unit_id);
    if (!Number.isInteger(unitId) || unitId <= 0) {
      throw createNetworkError('Informe uma unidade de saúde válida (unit_id).', 400);
    }
    out.unit_id = unitId;
  }

  if (!partial || input.sector_id !== undefined) {
    if (input.sector_id === null || input.sector_id === '' || input.sector_id === 0) {
      out.sector_id = null;
    } else {
      const sectorId = Number(input.sector_id);
      if (!Number.isInteger(sectorId) || sectorId <= 0) {
        throw createNetworkError('Setor inválido.', 400);
      }
      out.sector_id = sectorId;
    }
  }

  if (!partial || input.name !== undefined) {
    const name = String(input.name || '').trim().slice(0, 80);
    if (name.length < 2) {
      throw createNetworkError('Informe o nome do equipamento (mínimo 2 caracteres).', 400);
    }
    out.name = name;
  }

  const effectiveType =
    input.device_type !== undefined
      ? normalizeDeviceType(input.device_type)
      : existing?.device_type || 'PRINTER';
  if (!partial || input.device_type !== undefined) {
    out.device_type = effectiveType;
  }

  const effectiveIp =
    input.ip_address !== undefined
      ? String(input.ip_address || '').trim()
      : existing?.ip_address || '';
  const effectiveHostname =
    input.hostname !== undefined
      ? normalizeDeviceHostname(input.hostname, { strict: Boolean(String(input.hostname || '').trim()) })
      : existing?.hostname || null;

  if (!partial || input.ip_address !== undefined) {
    if (effectiveIp) {
      if (!isPrivateIpv4Strict(effectiveIp)) {
        throw createNetworkError(
          'IP inválido ou fora da rede privada RFC 1918 (somente 10.x.x.x, 172.16-31.x.x ou 192.168.x.x).',
          400
        );
      }
      out.ip_address = effectiveIp;
    } else {
      out.ip_address = null;
    }
  }
  if (!partial || input.hostname !== undefined) {
    out.hostname = effectiveHostname;
  }

  if (!effectiveIp && !effectiveHostname) {
    throw createNetworkError(
      'Informe o endereço IP privado ou o Hostname (hostport) do equipamento.',
      400
    );
  }

  if (input.mac_address !== undefined) {
    out.mac_address = normalizeMacAddress(input.mac_address);
  }
  if (input.vendor !== undefined) {
    out.vendor = String(input.vendor || '').trim().slice(0, 64) || null;
  }
  if (input.model !== undefined) {
    out.model = String(input.model || '').trim().slice(0, 100) || null;
  }
  if (input.serial_number !== undefined) {
    out.serial_number = String(input.serial_number || '').trim().slice(0, 80) || null;
  }
  if (!partial || input.management_url !== undefined) {
    out.management_url = normalizeManagementUrl(input.management_url, effectiveIp || effectiveHostname);
  }
  if (input.notes !== undefined) {
    out.notes = String(input.notes || '').trim().slice(0, 255) || null;
  }

  if (!partial || input.check_mode !== undefined) {
    out.check_mode = normalizeCheckMode(input.check_mode || 'AUTO');
  }
  if (!partial || input.tcp_ports !== undefined || input.tcp_ports_json !== undefined) {
    const rawPorts = input.tcp_ports !== undefined ? input.tcp_ports : input.tcp_ports_json;
    out.tcp_ports_json = normalizeTcpPorts(rawPorts, effectiveType);
  }

  if (!partial || input.snmp_enabled !== undefined) {
    out.snmp_enabled = input.snmp_enabled === undefined ? 1 : Number(Boolean(input.snmp_enabled));
  }
  if (!partial || input.snmp_version !== undefined) {
    const v = String(input.snmp_version || '2c').trim().toLowerCase();
    out.snmp_version = SNMP_VERSIONS.includes(v) ? v : '2c';
  }
  if (!partial || input.snmp_port !== undefined) {
    const p = Number(input.snmp_port ?? 161);
    if (!Number.isInteger(p) || p < 1 || p > 65535) {
      throw createNetworkError('Porta SNMP inválida (1-65535).', 400);
    }
    out.snmp_port = p;
  }

  // Community SNMP: se enviada em claro, criptografa com AES-256-GCM;
  // em edição parcial, omitir mantém a anterior intacta.
  if (input.snmp_community !== undefined) {
    const comm = String(input.snmp_community || '').trim();
    if (comm === '__CLEAR__') {
      out.snmp_community_enc = null;
    } else if (comm.length > 0) {
      out.snmp_community_enc = encryptSnmpCommunity(comm);
    } else if (!partial) {
      out.snmp_community_enc = encryptSnmpCommunity('public');
    }
  } else if (!partial) {
    out.snmp_community_enc = encryptSnmpCommunity('public');
  }

  if (!partial || input.poll_interval_sec !== undefined) {
    const defaultPoll = (out.device_type || existing?.device_type) === 'PRINTER' ? 300 : 60;
    const sec = Number(input.poll_interval_sec ?? defaultPoll);
    if (!Number.isInteger(sec) || sec < 30 || sec > 3600) {
      throw createNetworkError('Intervalo de sondagem deve ficar entre 30 e 3600 segundos.', 400);
    }
    out.poll_interval_sec = sec;
  }

  const warnPct =
    input.toner_warn_pct !== undefined
      ? Number(input.toner_warn_pct)
      : Number(existing?.toner_warn_pct ?? 15);
  const critPct =
    input.toner_crit_pct !== undefined
      ? Number(input.toner_crit_pct)
      : Number(existing?.toner_crit_pct ?? 5);
  if (!partial || input.toner_warn_pct !== undefined || input.toner_crit_pct !== undefined) {
    if (!Number.isInteger(warnPct) || warnPct < 2 || warnPct > 90) {
      throw createNetworkError('Alerta de toner baixo deve ficar entre 2% e 90%.', 400);
    }
    if (!Number.isInteger(critPct) || critPct < 1 || critPct >= warnPct) {
      throw createNetworkError('Alerta de toner crítico deve ser menor que o alerta de toner baixo.', 400);
    }
    out.toner_warn_pct = warnPct;
    out.toner_crit_pct = critPct;
  }

  if (!partial || input.maintenance_mode !== undefined) {
    out.maintenance_mode = input.maintenance_mode ? 1 : 0;
  }
  if (!partial || input.is_enabled !== undefined) {
    out.is_enabled = input.is_enabled === undefined ? 1 : Number(Boolean(input.is_enabled));
  }
  if (!partial || input.sync_approved_printer !== undefined) {
    out.sync_approved_printer = input.sync_approved_printer ? 1 : 0;
  }

  // Ciclo #106: opções de impressora colorida, custos (R$) e franquia mensal
  if (!partial || input.is_color_printer !== undefined) {
    const raw = input.is_color_printer;
    if (raw === undefined || raw === null || raw === '' || String(raw).trim().toUpperCase() === 'AUTO') {
      out.is_color_printer = null;
    } else if (raw === true || raw === 1 || raw === '1' || String(raw).trim().toUpperCase() === 'COLOR') {
      out.is_color_printer = 1;
    } else if (raw === false || raw === 0 || raw === '0' || String(raw).trim().toUpperCase() === 'MONO') {
      out.is_color_printer = 0;
    } else {
      throw createNetworkError('Modo de cor da impressora inválido (use AUTO, MONO ou COLOR).', 400);
    }
  }

  if (!partial || input.cost_per_page_mono !== undefined) {
    const raw = input.cost_per_page_mono;
    if (raw === undefined || raw === null || raw === '') {
      out.cost_per_page_mono = null;
    } else {
      const n = Number(String(raw).replace(',', '.'));
      if (!Number.isFinite(n) || n < 0 || n > 50) {
        throw createNetworkError('Custo por página P&B deve ficar entre R$ 0,00 e R$ 50,00.', 400);
      }
      out.cost_per_page_mono = Math.round(n * 10000) / 10000;
    }
  }

  if (!partial || input.cost_per_page_color !== undefined) {
    const raw = input.cost_per_page_color;
    if (raw === undefined || raw === null || raw === '') {
      out.cost_per_page_color = null;
    } else {
      const n = Number(String(raw).replace(',', '.'));
      if (!Number.isFinite(n) || n < 0 || n > 100) {
        throw createNetworkError('Custo por página colorida deve ficar entre R$ 0,00 e R$ 100,00.', 400);
      }
      out.cost_per_page_color = Math.round(n * 10000) / 10000;
    }
  }

  if (!partial || input.monthly_franchise_pages !== undefined) {
    const raw = input.monthly_franchise_pages;
    if (raw === undefined || raw === null || raw === '') {
      out.monthly_franchise_pages = null;
    } else {
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 0 || n > 10000000) {
        throw createNetworkError('Franquia mensal deve ser um número inteiro entre 0 e 10.000.000 páginas.', 400);
      }
      out.monthly_franchise_pages = n;
    }
  }

  if (!partial || input.monthly_fixed_cost !== undefined) {
    const raw = input.monthly_fixed_cost;
    if (raw === undefined || raw === null || raw === '') {
      out.monthly_fixed_cost = null;
    } else {
      const n = Number(String(raw).replace(',', '.'));
      if (!Number.isFinite(n) || n < 0 || n > 100000) {
        throw createNetworkError('Custo fixo mensal deve ficar entre R$ 0,00 e R$ 100.000,00.', 400);
      }
      out.monthly_fixed_cost = Math.round(n * 100) / 100;
    }
  }

  return out;
}

function validateUnitProbeSettings(input = {}) {
  const mode = String(input.probe_mode || 'AUTO').trim().toUpperCase();
  if (!PROBE_MODES.includes(mode)) {
    throw createNetworkError('Modo de sonda inválido (use AUTO ou PINNED).', 400);
  }
  let preferredMachineId = null;
  if (input.preferred_machine_id !== undefined && input.preferred_machine_id !== null && input.preferred_machine_id !== '') {
    preferredMachineId = Number(input.preferred_machine_id);
    if (!Number.isInteger(preferredMachineId) || preferredMachineId <= 0) {
      throw createNetworkError('Estação sonda preferencial inválida.', 400);
    }
  }
  const subnetCidr = validatePrivateSubnetCidr(input.subnet_cidr);
  const result = {
    probe_mode: mode,
    preferred_machine_id: mode === 'PINNED' ? preferredMachineId : preferredMachineId,
    subnet_cidr: subnetCidr,
  };
  if (input.default_snmp_community !== undefined) {
    const comm = String(input.default_snmp_community || '').trim();
    result.default_snmp_community_enc = comm ? encryptSnmpCommunity(comm) : null;
  }
  return result;
}

function parseSemverTuple(version) {
  const match = String(version || '').match(/(\d+)\.(\d+)\.(\d+)/);
  if (!match) return [0, 0, 0];
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function compareSemverDesc(a, b) {
  const ta = parseSemverTuple(a);
  const tb = parseSemverTuple(b);
  for (let i = 0; i < 3; i += 1) {
    if (tb[i] !== ta[i]) return tb[i] - ta[i];
  }
  return 0;
}

function isProbeCapableVersion(version) {
  const [maj, min, pat] = parseSemverTuple(version);
  const [tMaj, tMin, tPat] = MIN_PROBE_AGENT_VERSION;
  if (maj !== tMaj) return maj > tMaj;
  if (min !== tMin) return min > tMin;
  return pat >= tPat;
}

function getIpv4Subnet24(ip) {
  if (!isPrivateIpv4Strict(ip)) return null;
  const parts = String(ip).trim().split('.');
  if (parts.length !== 4) return null;
  return `${parts[0]}.${parts[1]}.${parts[2]}`;
}

/**
 * Eleição determinística da Sonda Local de uma unidade (@lead):
 * 1. Se modo PINNED e preferred_machine_id está ONLINE (e não revogada), elege ela.
 * 2. Caso contrário (AUTO ou failover automático), escolhe entre máquinas ONLINE da unidade:
 *    - Prioriza versão capaz de sondagem (>= 2.10.0)
 *    - Prioriza IPv4 privado válido
 *    - Desempata pelo menor ID determinístico (estável entre chamadas)
 */
function resolveUnitProbeMachine(unitMachines = [], probeSetting = null) {
  const onlineCandidates = (unitMachines || []).filter(
    (m) =>
      m &&
      !m.is_revoked &&
      String(m.health_status || '').toUpperCase() !== 'OFFLINE'
  );
  if (onlineCandidates.length === 0) {
    return {
      machine: null,
      mode: probeSetting?.probe_mode || 'AUTO',
      failover_active: Boolean(probeSetting?.probe_mode === 'PINNED' && probeSetting?.preferred_machine_id),
      capable: false,
      online_candidates: 0,
    };
  }

  const pinnedId =
    probeSetting?.probe_mode === 'PINNED' && probeSetting?.preferred_machine_id
      ? Number(probeSetting.preferred_machine_id)
      : null;

  if (pinnedId) {
    const pinned = onlineCandidates.find((m) => Number(m.id) === pinnedId);
    if (pinned) {
      return {
        machine: pinned,
        mode: 'PINNED',
        failover_active: false,
        capable: isProbeCapableVersion(pinned.agent_version),
        online_candidates: onlineCandidates.length,
      };
    }
  }

  const sorted = [...onlineCandidates].sort((a, b) => {
    const capDiff = Number(isProbeCapableVersion(b.agent_version)) - Number(isProbeCapableVersion(a.agent_version));
    if (capDiff !== 0) return capDiff;
    const verDiff = compareSemverDesc(a.agent_version, b.agent_version);
    if (verDiff !== 0) return verDiff;
    const ipDiff = Number(isPrivateIpv4Strict(b.ip_address)) - Number(isPrivateIpv4Strict(a.ip_address));
    if (ipDiff !== 0) return ipDiff;
    return Number(a.id) - Number(b.id);
  });

  const elected = sorted[0];
  return {
    machine: elected,
    mode: probeSetting?.probe_mode || 'AUTO',
    failover_active: Boolean(pinnedId && Number(elected.id) !== pinnedId),
    capable: isProbeCapableVersion(elected.agent_version),
    online_candidates: onlineCandidates.length,
  };
}

/**
 * Roteamento multi-sub-rede (@lead):
 * Quando uma unidade possui estações em sub-redes diferentes (ex.: 10.200.x vs 192.168.x),
 * prioriza automaticamente uma estação ONLINE que esteja na mesma sub-rede /24 do ativo
 * monitorado, evitando falsos OFFLINE em impressoras isoladas em outra rede interna.
 */
function resolveProbeMachineForDevice(unitMachines = [], probeSetting = null, device = null) {
  const onlineCandidates = (unitMachines || []).filter(
    (m) =>
      m &&
      !m.is_revoked &&
      String(m.health_status || '').toUpperCase() !== 'OFFLINE'
  );
  if (onlineCandidates.length === 0) {
    return resolveUnitProbeMachine(unitMachines, probeSetting);
  }
  const devSubnet = getIpv4Subnet24(device?.ip_address);
  if (devSubnet) {
    const sameSubnet = onlineCandidates.filter(
      (m) => getIpv4Subnet24(m.ip_address) === devSubnet
    );
    if (sameSubnet.length > 0) {
      return resolveUnitProbeMachine(sameSubnet, probeSetting);
    }
  }
  return resolveUnitProbeMachine(unitMachines, probeSetting);
}

function sanitizeProbeMetrics(rawMetrics = {}) {
  const m = rawMetrics && typeof rawMetrics === 'object' ? rawMetrics : {};
  const openPorts = Array.isArray(m.open_ports)
    ? m.open_ports
        .map((p) => Number(p))
        .filter((p) => Number.isInteger(p) && p >= 1 && p <= 65535)
        .slice(0, 16)
    : [];

  const toners = Array.isArray(m.toners)
    ? m.toners
        .slice(0, 12)
        .map((t) => {
          const level = t?.level_pct !== undefined && t?.level_pct !== null ? Number(t.level_pct) : null;
          return {
            name: String(t?.name || 'Suprimento').trim().slice(0, 64),
            color: normalizeTonerColor(t?.color, t?.name),
            level_pct: level !== null && Number.isFinite(level) ? Math.max(0, Math.min(100, Math.round(level))) : null,
            supply_status: t?.supply_status ? String(t.supply_status).trim().slice(0, 24) : null,
          };
        })
        .filter((t) => t.name)
    : [];

  const printerErrors = Array.isArray(m.printer_errors)
    ? m.printer_errors.map((e) => String(e || '').trim().slice(0, 64)).filter(Boolean).slice(0, 8)
    : [];

  const ports = Array.isArray(m.ports)
    ? m.ports.slice(0, 64).map((p, idx) => ({
        index: Number.isInteger(Number(p?.index)) ? Number(p.index) : idx + 1,
        name: String(p?.name || `Porta ${idx + 1}`).trim().slice(0, 48),
        status: String(p?.status || 'DOWN').toUpperCase() === 'UP' ? 'UP' : 'DOWN',
        speed_mbps: Number.isFinite(Number(p?.speed_mbps)) ? Math.max(0, Math.round(Number(p.speed_mbps))) : null,
      }))
    : [];

  const portsTotal =
    Number.isInteger(Number(m.ports_total)) && Number(m.ports_total) >= 0
      ? Number(m.ports_total)
      : ports.length || null;
  const portsUp =
    Number.isInteger(Number(m.ports_up)) && Number(m.ports_up) >= 0
      ? Number(m.ports_up)
      : ports.length > 0
      ? ports.filter((p) => p.status === 'UP').length
      : null;
  const portsDown =
    portsTotal !== null && portsUp !== null ? Math.max(0, portsTotal - portsUp) : null;

  const pageCount =
    m.page_count !== undefined && m.page_count !== null && Number.isFinite(Number(m.page_count))
      ? Math.max(0, Math.round(Number(m.page_count)))
      : null;
  const pageCountMono =
    m.page_count_mono !== undefined && m.page_count_mono !== null && Number.isFinite(Number(m.page_count_mono))
      ? Math.max(0, Math.round(Number(m.page_count_mono)))
      : null;
  const pageCountColor =
    m.page_count_color !== undefined && m.page_count_color !== null && Number.isFinite(Number(m.page_count_color))
      ? Math.max(0, Math.round(Number(m.page_count_color)))
      : null;
  const detectedColorPrinter =
    toners.some((t) => ['cyan', 'magenta', 'yellow'].includes(t.color)) ||
    (pageCountColor !== null && pageCountColor > 0);

  const batteryPct =
    m.battery_pct !== undefined && m.battery_pct !== null && Number.isFinite(Number(m.battery_pct))
      ? Math.max(0, Math.min(100, Math.round(Number(m.battery_pct))))
      : null;
  const onBattery = m.on_battery === true || Number(m.seconds_on_battery || 0) > 0;
  const secondsOnBattery =
    m.seconds_on_battery !== undefined && m.seconds_on_battery !== null && Number.isFinite(Number(m.seconds_on_battery))
      ? Math.max(0, Math.round(Number(m.seconds_on_battery)))
      : null;
  const inputVoltage =
    m.input_voltage !== undefined && m.input_voltage !== null && Number.isFinite(Number(m.input_voltage))
      ? Math.max(0, Math.round(Number(m.input_voltage)))
      : null;
  const outputLoadPct =
    m.output_load_pct !== undefined && m.output_load_pct !== null && Number.isFinite(Number(m.output_load_pct))
      ? Math.max(0, Math.min(100, Math.round(Number(m.output_load_pct))))
      : null;

  const knownTonerLevels = toners.filter((t) => t.level_pct !== null).map((t) => t.level_pct);
  const minTonerPct = knownTonerLevels.length > 0 ? Math.min(...knownTonerLevels) : null;

  const queuedJobsCount =
    m.queued_jobs_count !== undefined && m.queued_jobs_count !== null && Number.isFinite(Number(m.queued_jobs_count))
      ? Math.max(0, Math.round(Number(m.queued_jobs_count)))
      : null;

  return {
    snmp_ok: Boolean(m.snmp_ok),
    ipp_ok: Boolean(m.ipp_ok),
    open_ports: openPorts,
    toners,
    min_toner_pct: minTonerPct,
    page_count: pageCount,
    page_count_mono: pageCountMono,
    page_count_color: pageCountColor,
    detected_color_printer: detectedColorPrinter,
    queued_jobs_count: queuedJobsCount,
    printer_status: m.printer_status ? String(m.printer_status).trim().slice(0, 48) : null,
    printer_errors: printerErrors,
    ports_total: portsTotal,
    ports_up: portsUp,
    ports_down: portsDown,
    ports,
    battery_pct: batteryPct,
    on_battery: onBattery,
    seconds_on_battery: secondsOnBattery,
    input_voltage: inputVoltage,
    output_load_pct: outputLoadPct,
  };
}

function normalizeTonerColor(rawColor, name) {
  const c = String(rawColor || '').trim().toLowerCase();
  const inferred = inferTonerColor(name);
  if (c === '#00ffff' || c === 'cyan' || c === 'ciano' || c === 'c') return 'cyan';
  if (c === '#ff00ff' || c === 'magenta' || c === 'm' || c === 'cmy' || c === 'tri-color' || c === 'tricolor' || c === 'color') return 'magenta';
  if (c === '#ffff00' || c === 'yellow' || c === 'amarelo' || c === 'y') return 'yellow';
  if (c === '#000000' || c === 'black' || c === 'preto' || c === 'k') {
    return inferred !== 'black' ? inferred : 'black';
  }
  if (c === 'drum') return 'drum';
  if (/^#[0-9a-f]{6}$/i.test(c)) return c;
  return inferred;
}

function inferTonerColor(name) {
  const s = String(name || '').toLowerCase();
  if (/cyan|ciano|\b(toner|tinta|ink|cartridge|cartucho)\s+c\b|\bclt[-\s]?c\d|\d{2,}c\b/.test(s)) return 'cyan';
  if (/magenta|\b(toner|tinta|ink|cartridge|cartucho)\s+m\b|\bcmy\b|tri[-\s]?col|\bclt[-\s]?m\d|\d{2,}m\b/.test(s)) return 'magenta';
  if (/yellow|amarel|\b(toner|tinta|ink|cartridge|cartucho)\s+y\b|\bclt[-\s]?y\d|\d{2,}y\b/.test(s)) return 'yellow';
  if (/drum|cilindro|imagem|imaging|fuser|fusor|waste|residuo|maintenance|manuten[cç]|collector|absorber|transfer|belt/.test(s)) return 'drum';
  return 'black';
}

/**
 * Sanitiza um trabalho de impressão concluído/com erro (LGPD: nunca aceita/persiste nome de documento).
 */
function sanitizePrintJobEntry(raw) {
  if (!raw) return null;
  const ip = isPrivateIpv4Strict(raw.printer_ip) ? String(raw.printer_ip).trim() : null;
  const host = normalizeDeviceHostname(raw.printer_hostname, { strict: false });
  const mac = normalizeMacAddress(raw.printer_mac);
  const prnName = raw.printer_name ? String(raw.printer_name).trim().slice(0, 100) : null;
  if (!ip && !host && !mac && !prnName) return null;
  const userName = String(raw.user_name || 'Usuário').trim().slice(0, 80) || 'Usuário';
  const pages = Math.max(1, Math.min(50000, Math.round(Number(raw.pages || 1))));
  const copies = Math.max(1, Math.min(1000, Math.round(Number(raw.copies || 1))));
  const recId = Math.max(0, Math.round(Number(raw.event_record_id || 0)));
  const sizeBytes =
    raw.size_bytes !== undefined && raw.size_bytes !== null && Number.isFinite(Number(raw.size_bytes))
      ? Math.max(0, Math.round(Number(raw.size_bytes)))
      : null;
  const status = String(raw.status || 'COMPLETED').toUpperCase() === 'ERROR' ? 'ERROR' : 'COMPLETED';
  const printedAt = raw.printed_at && !Number.isNaN(new Date(raw.printed_at).getTime())
    ? new Date(raw.printed_at).toISOString()
    : new Date().toISOString();
  return {
    printer_ip: ip,
    printer_hostname: host,
    printer_mac: mac,
    printer_name: prnName,
    user_name: userName,
    event_record_id: recId,
    pages,
    copies,
    size_bytes: sizeBytes,
    status,
    error_message: raw.error_message ? String(raw.error_message).trim().slice(0, 255) : null,
    printed_at: printedAt,
  };
}

/**
 * Sanitiza um item da fila de impressão ao vivo (LGPD: sem nome do arquivo/prontuário).
 */
function sanitizePrintQueueEntry(raw) {
  if (!raw) return null;
  const ip = isPrivateIpv4Strict(raw.printer_ip) ? String(raw.printer_ip).trim() : null;
  const host = normalizeDeviceHostname(raw.printer_hostname, { strict: false });
  const mac = normalizeMacAddress(raw.printer_mac);
  const prnName = raw.printer_name ? String(raw.printer_name).trim().slice(0, 100) : null;
  if (!ip && !host && !mac && !prnName) return null;
  return {
    printer_ip: ip,
    printer_hostname: host,
    printer_mac: mac,
    printer_name: prnName,
    spooler_job_id: Math.max(0, Math.round(Number(raw.spooler_job_id || 0))),
    user_name: String(raw.user_name || 'Usuário').trim().slice(0, 80) || 'Usuário',
    pages_total: Math.max(0, Math.min(50000, Math.round(Number(raw.pages_total || 0)))),
    pages_printed: Math.max(0, Math.min(50000, Math.round(Number(raw.pages_printed || 0)))),
    job_status: String(raw.job_status || 'Na fila').trim().slice(0, 80) || 'Na fila',
    is_error: raw.is_error ? 1 : 0,
    submitted_at: raw.submitted_at && !Number.isNaN(new Date(raw.submitted_at).getTime())
      ? new Date(raw.submitted_at).toISOString()
      : new Date().toISOString(),
  };
}

/**
 * Avalia o estado de saúde e alertas de um ativo de rede com histerese anti-falso-positivo:
 * - Só entra em OFFLINE após 2 sondagens consecutivas sem resposta (ICMP + TCP + SNMP).
 * - Se maintenance_mode = 1, preserva métricas mas não abre incidentes nem dispara WhatsApp.
 */
function evaluateNetworkDeviceProbe(device, report = {}, options = {}) {
  const reachable = Boolean(report.reachable);
  const latencyMs =
    reachable && report.latency_ms !== undefined && report.latency_ms !== null && Number.isFinite(Number(report.latency_ms))
      ? Math.max(0, Math.min(30000, Math.round(Number(report.latency_ms))))
      : null;
  const packetLossPct =
    report.packet_loss_pct !== undefined && report.packet_loss_pct !== null && Number.isFinite(Number(report.packet_loss_pct))
      ? Math.max(0, Math.min(100, Math.round(Number(report.packet_loss_pct))))
      : reachable
      ? 0
      : 100;

  const prevFailures = Number(device.consecutive_failures || 0);
  const probeSubnet = getIpv4Subnet24(options?.probeIp);
  const devSubnet = getIpv4Subnet24(device?.ip_address);
  const subnetMismatch = Boolean(
    !reachable && probeSubnet && devSubnet && probeSubnet !== devSubnet
  );
  const nextFailures = reachable ? 0 : subnetMismatch ? 0 : prevFailures + 1;
  const metrics = sanitizeProbeMetrics(report.metrics || {});
  const warnPct = Number(device.toner_warn_pct ?? 15);
  const critPct = Number(device.toner_crit_pct ?? 5);
  const inMaintenance = Boolean(Number(device.maintenance_mode || 0));

  const prevMetrics = parseJsonSafe(device.metrics_json, {});
  const prevToners = Array.isArray(prevMetrics?.toners) ? prevMetrics.toners : [];

  if (device.device_type === 'PRINTER') {
    const hasNewNumeric = metrics.toners.some(
      (t) => t.level_pct !== null && t.level_pct !== undefined
    );
    const hasPrevNumeric = prevToners.some(
      (t) => t.level_pct !== null && t.level_pct !== undefined
    );
    if (
      !reachable ||
      (metrics.toners.length === 0 && prevToners.length > 0) ||
      (!hasNewNumeric && hasPrevNumeric)
    ) {
      if (prevToners.length > 0) {
        const normalizedPrev = prevToners.map((t) => ({
          ...t,
          color: normalizeTonerColor(t?.color, t?.name),
        }));
        const prevNumericLevels = normalizedPrev
          .filter((t) => t.level_pct !== null && t.level_pct !== undefined && Number.isFinite(Number(t.level_pct)))
          .map((t) => Number(t.level_pct));
        metrics.toners = normalizedPrev;
        metrics.min_toner_pct =
          prevNumericLevels.length > 0 ? Math.min(...prevNumericLevels) : null;
        metrics.toners_stale = true;
        metrics.toners_cached_at =
          prevMetrics?.toners_cached_at ||
          device.last_online_at ||
          device.last_checked_at ||
          null;
      }
    } else if (metrics.toners.length > 0) {
      metrics.toners_stale = false;
      metrics.toners_cached_at = new Date().toISOString();
    }

    if (metrics.page_count === null && prevMetrics?.page_count != null) {
      metrics.page_count = Number(prevMetrics.page_count);
    }
    if (metrics.page_count_mono === null && prevMetrics?.page_count_mono != null) {
      metrics.page_count_mono = Number(prevMetrics.page_count_mono);
    }
    if (metrics.page_count_color === null && prevMetrics?.page_count_color != null) {
      metrics.page_count_color = Number(prevMetrics.page_count_color);
    }
    metrics.detected_color_printer = Boolean(
      metrics.detected_color_printer ||
        prevMetrics?.detected_color_printer ||
        metrics.toners.some((t) =>
          ['cyan', 'magenta', 'yellow'].includes(normalizeTonerColor(t?.color, t?.name))
        )
    );
  }

  const alertsToOpen = [];
  let healthStatus = 'ONLINE';
  const reasons = [];

  if (!reachable) {
    if (subnetMismatch) {
      healthStatus = 'UNKNOWN';
      reasons.push(
        `Sem sonda online na rede ${devSubnet}.0/24 (PC sonda está em ${options.probeIp})`
      );
    } else if (nextFailures >= 2) {
      healthStatus = 'OFFLINE';
      reasons.push(`Sem resposta há ${nextFailures} sondagens consecutivas`);
      if (!inMaintenance) {
        alertsToOpen.push({
          alert_type: 'OFFLINE',
          severity: 'OFFLINE',
          message: `${device.name} (${device.ip_address}) está OFFLINE na unidade (${nextFailures} falhas seguidas).`,
        });
      }
    } else {
      healthStatus = 'WARNING';
      reasons.push('1ª falha de resposta detectada — aguardando confirmação');
    }
  } else {
    // 1. Impressora: toner e erros físicos
    if (device.device_type === 'PRINTER') {
      const critToners = metrics.toners.filter((t) => t.level_pct !== null && t.level_pct <= critPct);
      const warnToners = metrics.toners.filter(
        (t) => t.level_pct !== null && t.level_pct > critPct && t.level_pct <= warnPct
      );
      if (critToners.length > 0) {
        healthStatus = 'CRITICAL';
        const desc = critToners.map((t) => `${t.name} (${t.level_pct}%)`).join(', ');
        reasons.push(`Toner crítico: ${desc}`);
        if (!inMaintenance) {
          alertsToOpen.push({
            alert_type: 'TONER_CRITICAL',
            severity: 'CRITICAL',
            message: `Toner crítico em ${device.name}: ${desc}.`,
          });
        }
      } else if (warnToners.length > 0) {
        healthStatus = 'WARNING';
        const desc = warnToners.map((t) => `${t.name} (${t.level_pct}%)`).join(', ');
        reasons.push(`Toner baixo: ${desc}`);
        if (!inMaintenance) {
          alertsToOpen.push({
            alert_type: 'TONER_LOW',
            severity: 'WARNING',
            message: `Toner baixo em ${device.name}: ${desc}.`,
          });
        }
      }

      if (metrics.printer_errors.length > 0) {
        if (healthStatus === 'ONLINE') healthStatus = 'WARNING';
        const errText = metrics.printer_errors.join(', ');
        reasons.push(`Alerta impressora: ${errText}`);
        if (!inMaintenance) {
          alertsToOpen.push({
            alert_type: 'PRINTER_ERROR',
            severity: 'WARNING',
            message: `${device.name} reportou erro físico: ${errText}.`,
          });
        }
      }

      // Ciclo #106: detecção automática de possível troca prematura de toner (subiu >= +35 p.p. partindo de >= 25%)
      if (!inMaintenance && !metrics.toners_stale && metrics.toners.length > 0 && prevToners.length > 0) {
        for (const t of metrics.toners) {
          if (t.level_pct === null || t.level_pct === undefined) continue;
          const tNameLow = String(t.name || '').trim().toLowerCase();
          let prev = prevToners.find(
            (p) => String(p?.name || '').trim().toLowerCase() === tNameLow
          );
          if (!prev && t.color) {
            const sameColorPrev = prevToners.filter((p) => p?.color === t.color);
            if (sameColorPrev.length === 1) prev = sameColorPrev[0];
          }
          const prevPct =
            prev && prev.level_pct !== null && prev.level_pct !== undefined
              ? Number(prev.level_pct)
              : null;
          if (prevPct !== null && Number.isFinite(prevPct) && prevPct >= 25 && t.level_pct - prevPct >= 35) {
            if (healthStatus === 'ONLINE') healthStatus = 'WARNING';
            alertsToOpen.push({
              alert_type: 'TONER_PREMATURE_SWAP',
              severity: 'WARNING',
              message: `Possível troca prematura de toner em ${device.name}: ${t.name} subiu de ${prevPct}% para ${t.level_pct}% (restavam ${prevPct}%).`,
            });
          }
        }
      }
    }

    // 2. Nobreak (UPS): queda de energia ou bateria baixa
    if (device.device_type === 'UPS') {
      if (metrics.on_battery) {
        healthStatus = 'CRITICAL';
        reasons.push(
          `Em bateria (${metrics.battery_pct !== null ? `${metrics.battery_pct}%` : 'queda de energia'})`
        );
        if (!inMaintenance) {
          alertsToOpen.push({
            alert_type: 'UPS_ON_BATTERY',
            severity: 'CRITICAL',
            message: `Nobreak ${device.name} operando EM BATERIA${metrics.battery_pct !== null ? ` (${metrics.battery_pct}%)` : ''}.`,
          });
        }
      }
      if (metrics.battery_pct !== null && metrics.battery_pct <= 25) {
        healthStatus = 'CRITICAL';
        reasons.push(`Bateria crítica: ${metrics.battery_pct}%`);
        if (!inMaintenance) {
          alertsToOpen.push({
            alert_type: 'UPS_BATTERY_LOW',
            severity: 'CRITICAL',
            message: `Bateria do nobreak ${device.name} em ${metrics.battery_pct}%.`,
          });
        }
      }
    }

    // 3. Latência elevada
    if (latencyMs !== null && latencyMs >= 150) {
      if (healthStatus === 'ONLINE') healthStatus = 'WARNING';
      reasons.push(`Latência elevada (${latencyMs} ms)`);
      if (!inMaintenance) {
        alertsToOpen.push({
          alert_type: 'HIGH_LATENCY',
          severity: 'WARNING',
          message: `Latência elevada em ${device.name} (${device.ip_address}): ${latencyMs} ms.`,
        });
      }
    }
  }

  return {
    reachable,
    resolved_ip: isPrivateIpv4Strict(report.resolved_ip) ? String(report.resolved_ip).trim() : null,
    ip_relocated_via: report.ip_relocated_via ? String(report.ip_relocated_via).trim().slice(0, 32) : null,
    health_status: healthStatus,
    status_reason: reasons.length > 0 ? reasons.join(' · ').slice(0, 255) : 'Operacional',
    latency_ms: latencyMs,
    packet_loss_pct: packetLossPct,
    consecutive_failures: nextFailures,
    uptime_seconds:
      report.uptime_seconds !== undefined && report.uptime_seconds !== null && Number.isFinite(Number(report.uptime_seconds))
        ? Math.max(0, Math.round(Number(report.uptime_seconds)))
        : null,
    sys_name: report.sys_name ? String(report.sys_name).trim().slice(0, 120) : null,
    sys_descr: report.sys_descr ? String(report.sys_descr).trim().slice(0, 255) : null,
    mac_address: normalizeMacAddress(report.mac_address),
    vendor: report.vendor ? String(report.vendor).trim().slice(0, 64) : null,
    model: report.model ? String(report.model).trim().slice(0, 100) : null,
    metrics,
    alertsToOpen,
  };
}

function sanitizeNetworkDevice(row) {
  if (!row) return null;
  const { snmp_community_enc, ...safe } = row;
  const parsedMetrics = parseJsonSafe(safe.metrics_json, {});
  const normalizedToners = Array.isArray(parsedMetrics?.toners)
    ? parsedMetrics.toners.map((t) => ({
        ...t,
        color: normalizeTonerColor(t?.color, t?.name),
      }))
    : [];
  const enrichedMetrics =
    parsedMetrics && typeof parsedMetrics === 'object'
      ? {
          ...parsedMetrics,
          ...(Array.isArray(parsedMetrics?.toners) ? { toners: normalizedToners } : {}),
        }
      : {};
  const hasColorToner = normalizedToners.some((t) =>
    ['cyan', 'magenta', 'yellow'].includes(t.color)
  );
  const rawColorFlag = safe.is_color_printer;
  const isColorMode =
    rawColorFlag === null || rawColorFlag === undefined
      ? 'AUTO'
      : Number(rawColorFlag)
      ? 'COLOR'
      : 'MONO';
  const isColorResolved =
    isColorMode === 'AUTO'
      ? Boolean(enrichedMetrics?.detected_color_printer || hasColorToner)
      : isColorMode === 'COLOR';
  const toOptNum = (v) =>
    v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : null;
  return {
    ...safe,
    id: Number(safe.id),
    unit_id: Number(safe.unit_id),
    sector_id: safe.sector_id ? Number(safe.sector_id) : null,
    snmp_enabled: Number(safe.snmp_enabled ?? 1) ? 1 : 0,
    snmp_port: Number(safe.snmp_port ?? 161),
    poll_interval_sec: Number(
      safe.poll_interval_sec ?? (safe.device_type === 'PRINTER' ? 300 : 60)
    ),
    toner_warn_pct: Number(safe.toner_warn_pct ?? 15),
    toner_crit_pct: Number(safe.toner_crit_pct ?? 5),
    is_color_printer_mode: isColorMode,
    is_color_printer: isColorResolved,
    cost_per_page_mono: toOptNum(safe.cost_per_page_mono),
    cost_per_page_color: toOptNum(safe.cost_per_page_color),
    monthly_franchise_pages:
      safe.monthly_franchise_pages !== null && safe.monthly_franchise_pages !== undefined && safe.monthly_franchise_pages !== ''
        ? Math.max(0, Math.round(Number(safe.monthly_franchise_pages)))
        : null,
    monthly_fixed_cost: toOptNum(safe.monthly_fixed_cost),
    maintenance_mode: Number(safe.maintenance_mode ?? 0) ? 1 : 0,
    is_enabled: Number(safe.is_enabled ?? 1) ? 1 : 0,
    sync_approved_printer: Number(safe.sync_approved_printer ?? 0) ? 1 : 0,
    consecutive_failures: Number(safe.consecutive_failures ?? 0),
    latency_ms: safe.latency_ms !== null && safe.latency_ms !== undefined ? Number(safe.latency_ms) : null,
    packet_loss_pct:
      safe.packet_loss_pct !== null && safe.packet_loss_pct !== undefined
        ? Number(safe.packet_loss_pct)
        : null,
    uptime_seconds:
      safe.uptime_seconds !== null && safe.uptime_seconds !== undefined
        ? Number(safe.uptime_seconds)
        : null,
    last_probe_machine_id: safe.last_probe_machine_id ? Number(safe.last_probe_machine_id) : null,
    tcp_ports: parseJsonSafe(safe.tcp_ports_json, DEFAULT_PORTS_BY_TYPE[safe.device_type] || []),
    metrics: enrichedMetrics,
    has_snmp_community: Boolean(snmp_community_enc),
  };
}

function sanitizeUnitProbeSetting(row, unitId) {
  if (!row) {
    return {
      unit_id: Number(unitId),
      probe_mode: 'AUTO',
      preferred_machine_id: null,
      subnet_cidr: null,
      has_default_snmp_community: false,
      updated_at: null,
    };
  }
  const { default_snmp_community_enc, ...safe } = row;
  return {
    ...safe,
    unit_id: Number(safe.unit_id || unitId),
    preferred_machine_id: safe.preferred_machine_id ? Number(safe.preferred_machine_id) : null,
    has_default_snmp_community: Boolean(default_snmp_community_enc),
  };
}

function sanitizeDiscoveredDevice(entry) {
  if (!entry || !isPrivateIpv4Strict(entry.ip_address)) return null;
  const rawType = String(entry.suggested_type || 'OTHER').trim().toUpperCase();
  const suggestedType = DEVICE_TYPES.includes(rawType) ? rawType : 'OTHER';
  const openPorts = Array.isArray(entry.open_ports)
    ? entry.open_ports
        .map((p) => Number(p))
        .filter((p) => Number.isInteger(p) && p >= 1 && p <= 65535)
        .slice(0, 12)
    : [];
  return {
    ip_address: String(entry.ip_address).trim(),
    mac_address: normalizeMacAddress(entry.mac_address),
    suggested_type: suggestedType,
    hostname_hint: entry.hostname_hint ? String(entry.hostname_hint).trim().slice(0, 120) : null,
    vendor: entry.vendor ? String(entry.vendor).trim().slice(0, 64) : null,
    model: entry.model ? String(entry.model).trim().slice(0, 100) : null,
    open_ports: openPorts,
    snmp_responsive: entry.snmp_responsive ? 1 : 0,
  };
}

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

/**
 * Ciclo #106 (Módulo A): estima dias restantes por suprimento com base na taxa média de queda diária.
 * @param {Array<{at: string|Date, min_toner_pct?: number|null, toners?: Array}>} samples em ordem cronológica
 * @param {Array<{name: string, color?: string, level_pct: number|null}>} currentToners
 */
function computeTonerForecast(samples = [], currentToners = []) {
  const safeCurrent = Array.isArray(currentToners) ? currentToners : [];
  const safeSamples = Array.isArray(samples) ? samples : [];
  if (safeSamples.length < 2 || safeCurrent.length === 0) {
    return { min_days_remaining: null, by_toner: [] };
  }

  const singleNumericCurrent =
    safeCurrent.filter((t) => t?.level_pct !== null && t?.level_pct !== undefined).length === 1;
  const byToner = [];

  for (const t of safeCurrent) {
    const curPct =
      t?.level_pct !== null && t?.level_pct !== undefined && Number.isFinite(Number(t.level_pct))
        ? Number(t.level_pct)
        : null;
    if (curPct === null || curPct <= 0) continue;

    const tNameLow = String(t.name || '').trim().toLowerCase();
    const series = [];

    for (const s of safeSamples) {
      const tsMs = new Date(s?.at || 0).getTime();
      if (!Number.isFinite(tsMs) || tsMs <= 0) continue;
      let val = null;
      const sToners = Array.isArray(s?.toners) ? s.toners : null;
      if (sToners && sToners.length > 0) {
        let match = sToners.find(
          (x) => String(x?.name || '').trim().toLowerCase() === tNameLow
        );
        if (!match && t.color) {
          const sameColor = sToners.filter((x) => x?.color === t.color);
          if (sameColor.length === 1) match = sameColor[0];
        }
        if (match && match.level_pct !== null && match.level_pct !== undefined) {
          val = Number(match.level_pct);
        }
      } else if (
        singleNumericCurrent &&
        s?.min_toner_pct !== null &&
        s?.min_toner_pct !== undefined
      ) {
        val = Number(s.min_toner_pct);
      }
      if (val !== null && Number.isFinite(val) && val >= 0 && val <= 100) {
        series.push({ tsMs, pct: val });
      }
    }

    if (series.length < 2) continue;
    series.sort((a, b) => a.tsMs - b.tsMs);

    // Isola janela após a última recarga/troca (salto >= +20 p.p.)
    let startIdx = 0;
    for (let i = 1; i < series.length; i += 1) {
      if (series[i].pct - series[i - 1].pct >= 20) {
        startIdx = i;
      }
    }
    const window = series.slice(startIdx);
    if (window.length < 2) continue;

    const first = window[0];
    const last = window[window.length - 1];
    const spanDays = (last.tsMs - first.tsMs) / 86400000;
    const dropPct = first.pct - last.pct;
    if (spanDays < 1 || dropPct < 2) continue;

    const rawDailyDrop = dropPct / spanDays;
    if (rawDailyDrop <= 0.01) continue;

    const daysRemaining = Math.max(1, Math.min(365, Math.round(curPct / rawDailyDrop)));
    byToner.push({
      name: String(t.name || 'Toner'),
      color: t.color || 'black',
      level_pct: curPct,
      daily_drop_pct: Math.round(rawDailyDrop * 100) / 100,
      days_remaining: daysRemaining,
      sample_days: Math.round(spanDays * 10) / 10,
    });
  }

  const minDays =
    byToner.length > 0 ? Math.min(...byToner.map((x) => x.days_remaining)) : null;

  return {
    min_days_remaining: minDays,
    by_toner: byToner,
  };
}

/**
 * Ciclo #106 (Módulo B): calcula custo estimado de impressão e conferência de franquia em R$.
 */
function computePrintingCostEstimate({
  device = null,
  pagesPeriod = 0,
  pagesMono = null,
  pagesColor = null,
  periodDays = 30,
} = {}) {
  const toOpt = (v) =>
    v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : null;
  const costMono = toOpt(device?.cost_per_page_mono);
  const costColor = toOpt(device?.cost_per_page_color);
  const franchise =
    device?.monthly_franchise_pages !== null &&
    device?.monthly_franchise_pages !== undefined &&
    device?.monthly_franchise_pages !== '' &&
    Number.isFinite(Number(device.monthly_franchise_pages))
      ? Math.max(0, Math.round(Number(device.monthly_franchise_pages)))
      : null;
  const fixed = toOpt(device?.monthly_fixed_cost);

  if (costMono === null && costColor === null && franchise === null && fixed === null) {
    return { configured: false, total_cost_brl: null };
  }

  const totalInput = Math.max(0, Number(pagesPeriod || 0));
  const rawMono = Math.max(0, Number(pagesMono || 0));
  const rawColor = Math.max(0, Number(pagesColor || 0));
  let monoPages = 0;
  let colorPages = 0;
  if (rawMono + rawColor > 0) {
    colorPages = rawColor;
    monoPages = rawMono + Math.max(0, totalInput - (rawMono + rawColor));
  } else {
    monoPages = totalInput;
    colorPages = 0;
  }
  const totalPages = monoPages + colorPages;
  const safeDays = Math.max(1, Number(periodDays || 30));
  const isFullMonth = safeDays >= 28 && safeDays <= 31;

  const effectiveFranchise =
    franchise && franchise > 0
      ? isFullMonth
        ? franchise
        : Math.max(0, Math.round((franchise * safeDays) / 30))
      : 0;
  const effectiveFixed =
    fixed && fixed > 0
      ? isFullMonth
        ? round2(fixed)
        : round2((fixed * safeDays) / 30)
      : 0;

  let excessPages = 0;
  let variableCost = 0;
  const unitMono = costMono ?? 0;
  const unitColor = costColor ?? costMono ?? 0;

  if (effectiveFranchise > 0) {
    const excessMono = Math.max(0, monoPages - effectiveFranchise);
    const remFranchise = Math.max(0, effectiveFranchise - monoPages);
    const excessColor = Math.max(0, colorPages - remFranchise);
    excessPages = excessMono + excessColor;
    variableCost = excessMono * unitMono + excessColor * unitColor;
  } else {
    variableCost = monoPages * unitMono + colorPages * unitColor;
  }

  const fixedRounded = round2(effectiveFixed);
  const variableRounded = round2(variableCost);

  return {
    configured: true,
    mono_pages: monoPages,
    color_pages: colorPages,
    total_pages: totalPages,
    period_franchise_pages: effectiveFranchise,
    excess_pages: excessPages,
    fixed_cost_brl: fixedRounded,
    variable_cost_brl: variableRounded,
    total_cost_brl: round2(fixedRounded + variableRounded),
    cost_per_page_mono: costMono,
    cost_per_page_color: costColor,
    monthly_franchise_pages: franchise,
    monthly_fixed_cost: fixed,
  };
}

module.exports = {
  DEVICE_TYPES,
  CHECK_MODES,
  DEFAULT_PORTS_BY_TYPE,
  createNetworkError,
  encryptSnmpCommunity,
  decryptSnmpCommunity,
  isPrivateIpv4Strict,
  normalizeDeviceHostname,
  hostnameMatches,
  validatePrivateSubnetCidr,
  validateDevicePayload,
  validateUnitProbeSettings,
  isProbeCapableVersion,
  getIpv4Subnet24,
  resolveUnitProbeMachine,
  resolveProbeMachineForDevice,
  sanitizeProbeMetrics,
  evaluateNetworkDeviceProbe,
  sanitizeNetworkDevice,
  sanitizeUnitProbeSetting,
  sanitizeDiscoveredDevice,
  sanitizePrintJobEntry,
  sanitizePrintQueueEntry,
  parseJsonSafe,
  computeTonerForecast,
  computePrintingCostEstimate,
};
