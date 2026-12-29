const env = require('../config/env');
const { hashPassword, hashAgentToken } = require('../middlewares/auth');
const {
  computeHardwareIdentity,
  normalizeSerial,
  normalizeMac,
  normalizeSmbiosUuid,
  diffInventory,
} = require('../services/hardwareIdentity');
const {
  DEFAULT_HEALTH_THRESHOLDS,
  normalizeHealthThresholds,
  evaluateMachineHealth,
} = require('../services/healthEvaluator');
const {
  POLICY_CATEGORY_MAP,
  getDefaultPolicyCategories,
  normalizeStoredCategoryRow,
  validateCategoryPayload,
  validatePolicyPayload,
  normalizeStoredPolicyRow,
  resolveEffectivePolicyForMachine,
  getPolicyCatalog,
} = require('../services/endpointPolicies');
const {
  getDefaultRemoteConfig,
  normalizeStoredRemoteConfig,
  validateRemoteConfigPayload,
  computeRemoteConfigHash,
  validateAgentRemoteStatusPayload,
  sanitizeMachineRemoteRecord,
} = require('../services/remoteAccess');
const recordingVault = require('../services/recordingVault');
const {
  GENESIS_HASH,
  computeAuditEntryHash,
  verifyAuditChainRows,
} = require('../services/auditChain');
const {
  createNetworkError,
  decryptSnmpCommunity,
  hostnameMatches,
  validateDevicePayload,
  validateUnitProbeSettings,
  resolveUnitProbeMachine,
  resolveProbeMachineForDevice,
  evaluateNetworkDeviceProbe,
  sanitizeNetworkDevice,
  sanitizeUnitProbeSetting,
  sanitizeDiscoveredDevice,
  sanitizePrintJobEntry,
  sanitizePrintQueueEntry,
  parseJsonSafe,
  computeTonerForecast,
  computePrintingCostEstimate,
} = require('../services/networkMonitoring');
const {
  DEFAULT_ENERGY_SETTINGS,
  normalizeChassisType,
  inferChassisType,
  normalizePowerPlan,
  estimateMachinePower,
  estimateNetworkDevicePower,
  isNetworkDeviceAlwaysOn24h,
  computeEffectiveTariffBrl,
  getUnitSchedule,
  isAfterHours,
  computeInstalledAssetProjection,
  truncateToUtcHour,
  validateEnergySettingsPayload,
  validateUnitEnergySettingsPayload,
  validateMachineCalibrationPayload,
  validateNetworkDeviceCalibrationPayload,
} = require('../services/energyEstimator');
const {
  computeScheduleHash,
  validateShutdownSchedulePayload,
  normalizeStoredSchedule,
  resolveEffectiveShutdownScheduleForMachine,
  validateAgentPowerEvent,
} = require('../services/powerSchedules');
const { resolveReportPeriod } = require('../services/executiveReports');
const {
  classifyInventoryChange,
  matchesInventoryCategory,
} = require('../services/hardwareChanges');
const crypto = require('crypto');

const ALLOWED_UNIT_TYPES = new Set([
  'USF',
  'POLICLINICA',
  'CAPS',
  'UPA',
  'HOSPITAL',
  'CEO',
  'SEDE',
]);

const ALLOWED_ROOM_THEMES = new Set([
  'REC',
  'CONS',
  'FARM',
  'ADM',
  'TI',
  'LOBBY',
  'OPEN',
  'EXEC',
  'MEET',
]);

const CORPORATE_2FLOOR_TEMPLATE = [
  // 1º Andar (Térreo — Atendimento, Operação e Infraestrutura)
  { code: 'HALL-REC', name: 'Recepção & Protocolo', roomTheme: 'LOBBY', floorLevel: 1, boundsX: -5.25, boundsZ: -3.7, width3d: 10.5, depth3d: 5.2 },
  { code: 'REG-SUS', name: 'Regulação & Ouvidoria', roomTheme: 'OPEN', floorLevel: 1, boundsX: 5.25, boundsZ: -3.7, width3d: 10.5, depth3d: 5.2 },
  { code: 'VIG-SAUDE', name: 'Vigilância em Saúde', roomTheme: 'OPEN', floorLevel: 1, boundsX: -5.25, boundsZ: 3.7, width3d: 10.5, depth3d: 5.2 },
  { code: 'TI-CPD', name: 'Central de TI & Infraestrutura', roomTheme: 'TI', floorLevel: 1, boundsX: 5.25, boundsZ: 3.7, width3d: 10.5, depth3d: 5.2 },
  // 2º Andar (Gestão, Finanças e Diretoria Executiva)
  { code: 'GAB-SEC', name: 'Gabinete da Secretaria', roomTheme: 'EXEC', floorLevel: 2, boundsX: -5.25, boundsZ: -3.7, width3d: 10.5, depth3d: 5.2 },
  { code: 'SALA-REUN', name: 'Sala de Reuniões & Gestão', roomTheme: 'MEET', floorLevel: 2, boundsX: 5.25, boundsZ: -3.7, width3d: 10.5, depth3d: 5.2 },
  { code: 'FIN-LICIT', name: 'Financeiro & Licitações', roomTheme: 'OPEN', floorLevel: 2, boundsX: -5.25, boundsZ: 3.7, width3d: 10.5, depth3d: 5.2 },
  { code: 'RH-PLAN', name: 'RH & Planejamento Estratégico', roomTheme: 'OPEN', floorLevel: 2, boundsX: 5.25, boundsZ: 3.7, width3d: 10.5, depth3d: 5.2 },
];

function normalizeFloorLevel(raw) {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(5, n);
}

function toSmallInt(value, max) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n) || n < 1 || n > max) return null;
  return n;
}

function toMysqlDatetime(value) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 19).replace('T', ' ');
}

// Ciclo #105: formatadores hoisted para fuso America/Recife (zero overhead por chamada)
const PRINTER_TZ_DATE_FMT = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Recife',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const PRINTER_TZ_HOUR_FMT = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Recife',
  hour: '2-digit',
  hour12: false,
});
const PRINTER_TZ_DAY_LBL_FMT = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Recife',
  day: '2-digit',
  month: '2-digit',
});
const MAX_SNMP_COUNTER_DELTA = 50000;

function toBrazilDateKey(value = Date.now()) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return PRINTER_TZ_DATE_FMT.format(d);
}

function toBrazilHourKey(value = Date.now()) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '00';
  const raw = PRINTER_TZ_HOUR_FMT.format(d).replace(/\D/g, '').slice(0, 2);
  return raw === '24' ? '00' : raw.padStart(2, '0');
}

function toBrazilDayLabel(value = Date.now()) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return PRINTER_TZ_DAY_LBL_FMT.format(d);
}

function getBrazilTodayStartDate(now = new Date()) {
  const key = toBrazilDateKey(now);
  return key ? new Date(`${key}T00:00:00-03:00`) : new Date(now);
}

function createDomainError(message, statusCode = 400) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function normalizeCode(rawCode, fallbackName = '', defaultPrefix = 'ITEM') {
  const source = String(rawCode || fallbackName || defaultPrefix)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 28);
  return source || defaultPrefix;
}

function normalizeRoomTheme(roomTheme, code = '', name = '', unitType = '') {
  const upperTheme = String(roomTheme || '').trim().toUpperCase();
  if (ALLOWED_ROOM_THEMES.has(upperTheme)) {
    return upperTheme;
  }
  const combined = `${code} ${name}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
  const isSede = String(unitType || '').trim().toUpperCase() === 'SEDE';

  if (combined.includes('GABINET') || combined.includes('DIRET') || combined.includes('SECRET')) {
    return 'EXEC';
  }
  if (combined.includes('REUNI') || combined.includes('CONFER') || combined.includes('AUDIT')) {
    return 'MEET';
  }
  if (combined.includes('LOBBY') || combined.includes('HALL') || combined.includes('PROTOCOL')) {
    return 'LOBBY';
  }
  if (combined.includes('TI') || combined.includes('CPD') || combined.includes('SERV') || combined.includes('INFOR')) {
    return 'TI';
  }
  if (
    combined.includes('FINANC') ||
    combined.includes('LICIT') ||
    combined.includes('COMPRA') ||
    combined.includes('JURID') ||
    combined.includes('PLANEJ') ||
    combined.includes('OUVID') ||
    combined.includes('VIGIL') ||
    combined.includes('ESCRIT') ||
    /\bRH\b/.test(combined)
  ) {
    return 'OPEN';
  }
  if (combined.includes('REC') || combined.includes('TRIAG') || combined.includes('ACOLH')) {
    return isSede ? 'LOBBY' : 'REC';
  }
  if (combined.includes('CONS') || combined.includes('MED') || combined.includes('PSI') || combined.includes('ODONT')) {
    return 'CONS';
  }
  if (combined.includes('FAR') || combined.includes('VAC') || combined.includes('LAB') || combined.includes('MEDIC')) {
    return 'FARM';
  }
  return isSede ? 'OPEN' : 'ADM';
}

const KNOWN_IPOJUCA_NEIGHBORHOODS = [
  { label: 'Nossa Senhora do Ó', tokens: ['nossa senhora do', 'ns do o', 'n.s. do o', 'nso'] },
  { label: 'Porto de Galinhas', tokens: ['porto de galinhas'] },
  { label: 'Camela', tokens: ['camela'] },
  { label: 'Serrambi', tokens: ['serrambi'] },
  { label: 'Maracaípe', tokens: ['maracaipe'] },
  { label: 'Rurópolis', tokens: ['ruropolis'] },
  { label: 'Muro Alto', tokens: ['muro alto'] },
  { label: 'Cupe', tokens: ['cupe'] },
  { label: 'Engenho Maranhão', tokens: ['maranhao'] },
  { label: 'Suape', tokens: ['suape'] },
  { label: 'Ipojuca Centro', tokens: ['ipojuca centro', 'centro'] },
];

function sanitizeNeighborhood(raw) {
  return String(raw || '')
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

function inferUnitNeighborhood(name = '', address = '') {
  const hay = `${name} ${address}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  for (const item of KNOWN_IPOJUCA_NEIGHBORHOODS) {
    if (item.tokens.some((t) => hay.includes(t))) {
      return item.label;
    }
  }
  return '';
}

// =========================================================================
// CICLO #77: CLASSIFICAÇÃO, ANTI-FLOOD E ENRIQUECIMENTO DE AUDITORIA
// =========================================================================
const VALID_AUDIT_CATEGORIES = new Set(['ALL', 'REMOTE', 'TASKS', 'SECURITY', 'USERS', 'INFRA']);

const AUDIT_ANTIFLOOD_COOLDOWN_MS = Object.freeze({
  AGENT_AUTH_FAILED: 10 * 60 * 1000,
  HARDWARE_KEY_CONFLICT: 10 * 60 * 1000,
  SECURITY_BLOCKED_ACTIVE_AGENT_REBIND: 10 * 60 * 1000,
  ENDPOINT_POLICY_ENFORCED: 5 * 60 * 1000,
  NETWORK_DISCOVERY_COMPLETED: 10 * 60 * 1000,
});

const AUDIT_CATEGORY_SQL_CASE = `CASE
  WHEN l.action_type LIKE 'REMOTE_SESSION%'
    OR l.action_type LIKE 'REMOTE_RECORDING%'
    OR l.action_type IN ('REMOTE_PASSWORD_ROTATED', 'REMOTE_CONFIG_UPDATED') THEN 'REMOTE'
  WHEN l.action_type LIKE 'SECURITY_%'
    OR l.action_type LIKE 'AUDIT_%'
    OR l.action_type LIKE 'ENDPOINT_POLICY%'
    OR l.action_type LIKE 'ENDPOINT_CATEGORY%'
    OR l.action_type LIKE '%FAILED%'
    OR l.action_type LIKE '%REVOKED%'
    OR l.action_type LIKE '%CONFLICT%'
    OR l.action_type LIKE '%ERROR%' THEN 'SECURITY'
  WHEN l.action_type LIKE 'REMOTE_TASK%'
    OR l.action_type LIKE 'AGENT_OTA%'
    OR l.action_type LIKE 'AGENT_POWER%'
    OR l.action_type = 'MANUAL_TELEMETRY_REFRESH'
    OR l.action_type LIKE 'AGENT_MESSAGE%' THEN 'TASKS'
  WHEN l.action_type LIKE 'USER_%'
    OR l.action_type LIKE 'AUTH_%' THEN 'USERS'
  ELSE 'INFRA'
END`;

const AUDIT_PTBR_LABEL_MAP = Object.freeze({
  AUTH_LOGIN_SUCCESS: 'login realizado',
  AUTH_LOGIN_FAILED: 'tentativa de login negada',
  AUTH_LOGOUT: 'logout realizado',
  AUTH_PASSWORD_CHANGED: 'senha propria alterada',
  AUTH_PASSWORD_CHANGE_FAILED: 'falha na troca de senha',
  USER_CREATED: 'usuario criado',
  USER_UPDATED: 'usuario editado',
  USER_PASSWORD_RESET: 'senha redefinida admin',
  USER_DELETED: 'usuario excluido',
  REMOTE_SESSION_STARTED: 'acesso remoto iniciado',
  REMOTE_SESSION_ENDED: 'acesso remoto encerrado',
  REMOTE_PASSWORD_ROTATED: 'senha remota rotacionada',
  REMOTE_CONFIG_UPDATED: 'configuracao de acesso remoto atualizada',
  REMOTE_RECORDING_VIEWED: 'gravacao remota visualizada assistida',
  REMOTE_RECORDING_EXPORTED: 'gravacao remota exportada video',
  REMOTE_RECORDING_VERIFIED: 'integridade sha256 gravacao verificada',
  REMOTE_RECORDING_PURGED: 'gravacao expurgada retencao',
  SECURITY_BLOCKED_RECORDING_SPOOF: 'spoof gravacao remota bloqueado',
  SECURITY_RECORDING_POLICY_WEAKENED: 'politica de gravacao seguranca enfraquecida sabotagem',
  AUDIT_CHAIN_VERIFIED: 'integridade cadeia auditoria verificada hmac sha256',
  AUDIT_LOG_EXPORTED: 'trilha de auditoria exportada csv pdf relatorio',
  REMOTE_TASK_DISPATCHED: 'acao remota enviada tarefa',
  REMOTE_TASK_RESULT: 'retorno de acao remota tarefa',
  REMOTE_TASK_DISPATCH_ERROR: 'erro ao despachar acao',
  MANUAL_TELEMETRY_REFRESH: 'coleta manual de telemetria',
  AGENT_OTA_UPDATE_REQUESTED: 'atualizacao ota enviada',
  AGENT_OTA_UPDATE_ALL_REQUESTED: 'atualizacao ota global',
  AGENT_INSTALLER_DOWNLOADED: 'instalador baixado',
  AGENT_AUTO_ENROLLED: 'estacao cadastrada',
  AGENT_REBOUND: 'reassociacao de hardware',
  AGENT_REVOKED: 'agente revogado',
  AGENT_UNREVOKED: 'agente reativado',
  AGENT_DISCONNECTED: 'agente desconectado',
  AGENT_AUTH_FAILED: 'auth de agente recusada',
  AGENT_MESSAGE_SENT: 'mensagem enviada ti chat',
  AGENT_MESSAGE_RECEIVED: 'mensagem recebida pc chat',
  AGENT_MESSAGES_ACKNOWLEDGED: 'conversa visualizada atendida',
  ENDPOINT_POLICY_CREATED: 'politica de bloqueio criada',
  ENDPOINT_POLICY_UPDATED: 'politica de bloqueio atualizada',
  ENDPOINT_POLICY_DELETED: 'politica de bloqueio removida',
  ENDPOINT_POLICY_ENFORCED: 'bloqueio aplicado na estacao',
  NETWORK_DEVICE_CREATED: 'ativo de rede cadastrado',
  NETWORK_DEVICE_UPDATED: 'ativo de rede atualizado',
  NETWORK_DEVICE_DELETED: 'ativo de rede removido',
  NETWORK_DEVICE_IP_CHANGED: 'ip dhcp atualizado automaticamente',
  NETWORK_DISCOVERY_COMPLETED: 'varredura de rede concluida',
  MACHINE_RELOCATED: 'estacao movida',
  MACHINE_DELETED: 'estacao removida',
  HARDWARE_KEY_CONFLICT: 'conflito de hardware',
  SECURITY_BLOCKED_ACTIVE_AGENT_REBIND: 'rebind ativo bloqueado',
  POWER_SCHEDULE_CREATED: 'agenda de desligamento criada',
  POWER_SCHEDULE_UPDATED: 'agenda de desligamento atualizada',
  POWER_SCHEDULE_DELETED: 'agenda de desligamento removida',
  AGENT_POWER_SCHEDULED_SHUTDOWN: 'desligamento automatico executado',
  AGENT_POWER_USER_DEFERRED: 'desligamento adiado pelo usuario',
});

function normalizeAuditIp(rawIp, fallback = '127.0.0.1') {
  const cleaned = String(rawIp || '')
    .split(',')[0]
    .trim()
    .replace(/^::ffff:/i, '');
  if (!cleaned) return fallback;
  return (cleaned === '::1' ? '127.0.0.1' : cleaned).slice(0, 45);
}

function normalizeMachineLanIp(rawIp) {
  const cleaned = normalizeAuditIp(rawIp, '');
  if (!cleaned || cleaned === '0.0.0.0' || cleaned === '127.0.0.1') return null;
  return cleaned;
}

function classifyAuditCategory(actionType = '') {
  const act = String(actionType || '').toUpperCase();
  if (
    act.startsWith('REMOTE_SESSION') ||
    act.startsWith('REMOTE_RECORDING') ||
    act === 'REMOTE_PASSWORD_ROTATED' ||
    act === 'REMOTE_CONFIG_UPDATED'
  ) {
    return 'REMOTE';
  }
  if (
    act.startsWith('SECURITY_') ||
    act.startsWith('AUDIT_') ||
    act.startsWith('ENDPOINT_POLICY') ||
    act.startsWith('ENDPOINT_CATEGORY') ||
    act.includes('FAILED') ||
    act.includes('REVOKED') ||
    act.includes('CONFLICT') ||
    act.includes('ERROR')
  ) {
    return 'SECURITY';
  }
  if (
    act.startsWith('REMOTE_TASK') ||
    act.startsWith('AGENT_OTA') ||
    act.startsWith('AGENT_POWER') ||
    act === 'MANUAL_TELEMETRY_REFRESH' ||
    act.startsWith('AGENT_MESSAGE')
  ) {
    return 'TASKS';
  }
  if (act.startsWith('USER_') || act.startsWith('AUTH_')) {
    return 'USERS';
  }
  return 'INFRA';
}

function matchesAuditCategoryFilter(actionType, categoryFilter = 'ALL') {
  const safeCat = VALID_AUDIT_CATEGORIES.has(categoryFilter) ? categoryFilter : 'ALL';
  if (safeCat === 'ALL') return true;
  const cat = classifyAuditCategory(actionType);
  if (safeCat === 'TASKS') return cat === 'TASKS' || cat === 'REMOTE';
  return cat === safeCat;
}

function buildAuditAntiFloodKey({ actionType, machineId, ipAddress, details = {} }) {
  const mid = machineId ? String(machineId) : 'none';
  if (actionType === 'AGENT_AUTH_FAILED') {
    return `${actionType}:${mid}:${ipAddress}:${String(details?.agentUuid || '').slice(0, 64)}`;
  }
  if (actionType === 'HARDWARE_KEY_CONFLICT') {
    return `${actionType}:${mid}:${String(details?.conflictingMachineId || details?.reason || '').slice(0, 64)}`;
  }
  if (actionType === 'SECURITY_BLOCKED_ACTIVE_AGENT_REBIND') {
    return `${actionType}:${mid}:${String(details?.attemptedAgentUuid || '').slice(0, 64)}`;
  }
  if (actionType === 'ENDPOINT_POLICY_ENFORCED') {
    const rawEvents = Array.isArray(details?.events) ? details.events : [];
    const sig = rawEvents
      .map((ev) => {
        if (typeof ev === 'string') return ev.trim().toLowerCase();
        if (ev && typeof ev === 'object') {
          return String(ev.target || ev.domain || ev.process || ev.app || ev.rule || JSON.stringify(ev))
            .trim()
            .toLowerCase();
        }
        return '';
      })
      .filter(Boolean)
      .sort()
      .join('|')
      .slice(0, 160);
    return `${actionType}:${mid}:${sig}`;
  }
  if (actionType === 'NETWORK_DISCOVERY_COMPLETED') {
    return `${actionType}:${details?.unit_id || mid}:${Number(details?.discovered_count || 0)}`;
  }
  return `${actionType}:${mid}`;
}

function escapeSqlLike(raw) {
  return String(raw || '').replace(/[!%_]/g, (m) => `!${m}`);
}

function findMatchingAuditActionTypesForQuery(rawQuery) {
  const norm = String(rawQuery || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
  if (!norm) return [];
  return Object.entries(AUDIT_PTBR_LABEL_MAP)
    .filter(([code, label]) => label.includes(norm) || code.toLowerCase().includes(norm))
    .map(([code]) => code);
}

function enrichAuditRow(row) {
  if (!row) return row;
  const detailsObj =
    typeof row.details_json === 'string'
      ? parseJsonSafe(row.details_json, {})
      : row.details_json && typeof row.details_json === 'object'
        ? row.details_json
        : {};
  const snapshotLanIp = normalizeMachineLanIp(detailsObj?.machine_ip);
  const currentLanIp = normalizeMachineLanIp(row.machine_ip);
  const resolvedActorName = row.actor_name || row.user_name || detailsObj?.actor_name || detailsObj?.operator_name || null;
  const resolvedActorEmail = row.actor_email || row.user_email || detailsObj?.actor_email || null;
  const resolvedActorRole = row.actor_role || row.user_role || detailsObj?.actor_role || null;
  return {
    ...row,
    user_name: resolvedActorName,
    user_email: resolvedActorEmail,
    user_role: resolvedActorRole,
    actor_name: resolvedActorName,
    actor_email: resolvedActorEmail,
    actor_role: resolvedActorRole,
    ip_address: normalizeAuditIp(row.ip_address, row.ip_address || '127.0.0.1'),
    machine_hostname: row.machine_hostname || detailsObj?.hostname || null,
    machine_ip: snapshotLanIp || currentLanIp || null,
  };
}

/**
 * Repositório Unificado (MySQL 8.0 + Store Relacional em Memória).
 * Contém apenas as Unidades de Saúde, Setores e Operadores reais;
 * todas as máquinas são registradas exclusivamente por Agentes Windows reais.
 */
class RmmRepository {
  constructor() {
    this.pool = null;
    this.mode = 'memory';
    this._recordingTranscodeListener = null;
    this._transcodeTimers = new Map();
    this._transcodeQueued = new Set();
    this._transcodeActiveUuid = null;
    this._transcodeChain = Promise.resolve();
    this._lastStaleSweepAt = 0;
    this._energyOverviewCache = new Map();
    this.resetHotCaches();
    this.resetMemoryStore();
  }

  resetHotCaches() {
    this._hotCache = new Map();
    this._machineByUuidCache = new Map();
    this._unitProbeBundleCache = new Map();
    this._energyOverviewInflight = new Map();
    this._pendingServerMsgAgents = new Set();
    this._pendingServerMsgSeeded = false;
    this._activeRemoteSessionMachines = new Set();
    this._activeRemoteSessionsSeeded = false;
    this._rotateRequestedMachines = new Set();
    this._rotateRequestedSeeded = false;
    this._activeInactivityAlertMachines = new Set();
    this._activeInactivityAlertsSeeded = false;
    this._printerLastCounterCache = new Map();
  }

  _getHotCache(key) {
    const entry = this._hotCache?.get(key);
    if (!entry) return { hit: false, value: undefined };
    if (Date.now() >= entry.expiresAt) {
      this._hotCache.delete(key);
      return { hit: false, value: undefined };
    }
    return { hit: true, value: entry.value };
  }

  _setHotCache(key, value, ttlMs = 60000) {
    if (!this._hotCache) this._hotCache = new Map();
    this._hotCache.set(key, { value, expiresAt: Date.now() + ttlMs });
    return value;
  }

  _invalidateHotCache(keyOrPrefix) {
    if (!this._hotCache) return;
    if (this._hotCache.has(keyOrPrefix)) {
      this._hotCache.delete(keyOrPrefix);
      return;
    }
    for (const k of this._hotCache.keys()) {
      if (k.startsWith(keyOrPrefix)) this._hotCache.delete(k);
    }
  }

  _invalidateMachineUuidCache(agentUuid = null) {
    if (!this._machineByUuidCache) return;
    if (agentUuid) {
      this._machineByUuidCache.delete(String(agentUuid));
    } else {
      this._machineByUuidCache.clear();
    }
  }

  _invalidateUnitProbeBundleCache(unitId = null) {
    if (!this._unitProbeBundleCache) return;
    if (unitId !== null && unitId !== undefined) {
      this._unitProbeBundleCache.delete(Number(unitId));
    } else {
      this._unitProbeBundleCache.clear();
    }
  }

  async _ensurePendingServerMsgSeeded() {
    if (this.mode !== 'mysql' || this._pendingServerMsgSeeded) return;
    this._pendingServerMsgSeeded = true;
    try {
      const [rows] = await this.pool.query(
        `SELECT DISTINCT agent_uuid FROM machine_messages WHERE direction = 'SERVER_TO_CLIENT' AND delivered_to_agent = 0`
      );
      for (const r of rows) {
        if (r.agent_uuid) this._pendingServerMsgAgents.add(String(r.agent_uuid).trim());
      }
    } catch {
      this._pendingServerMsgSeeded = false;
    }
  }

  async _ensureActiveRemoteSessionsSeeded() {
    if (this.mode !== 'mysql' || this._activeRemoteSessionsSeeded) return;
    this._activeRemoteSessionsSeeded = true;
    try {
      const [rows] = await this.pool.query(
        `SELECT DISTINCT machine_id FROM remote_sessions WHERE status = 'ACTIVE'`
      );
      for (const r of rows) {
        if (r.machine_id) this._activeRemoteSessionMachines.add(Number(r.machine_id));
      }
    } catch {
      this._activeRemoteSessionsSeeded = false;
    }
  }

  async _ensureRotateRequestedSeeded() {
    if (this.mode !== 'mysql' || this._rotateRequestedSeeded) return;
    this._rotateRequestedSeeded = true;
    try {
      const [rows] = await this.pool.query(
        `SELECT machine_id FROM machine_remote_access WHERE rotate_requested = 1`
      );
      for (const r of rows) {
        if (r.machine_id) this._rotateRequestedMachines.add(Number(r.machine_id));
      }
    } catch {
      this._rotateRequestedSeeded = false;
    }
  }

  async _ensureActiveInactivityAlertsSeeded() {
    if (this.mode !== 'mysql' || this._activeInactivityAlertsSeeded) return;
    this._activeInactivityAlertsSeeded = true;
    try {
      const [rows] = await this.pool.query(
        `SELECT DISTINCT machine_id FROM alerts WHERE metric_name = 'INACTIVITY_24H' AND status IN ('OPEN', 'ACKNOWLEDGED')`
      );
      for (const r of rows) {
        if (r.machine_id) this._activeInactivityAlertMachines.add(Number(r.machine_id));
      }
    } catch {
      this._activeInactivityAlertsSeeded = false;
    }
  }

  resetMemoryStore() {
    this.resetHotCaches();
    if (this._transcodeTimers) {
      for (const timer of this._transcodeTimers.values()) {
        clearTimeout(timer);
      }
      this._transcodeTimers.clear();
    }
    if (this._transcodeQueued) {
      this._transcodeQueued.clear();
    }
    this._transcodeActiveUuid = null;
    this.units = [
      {
        id: 1,
        code: 'USF-NSO',
        name: 'USF Nossa Senhora do Ó',
        unit_type: 'USF',
        neighborhood: 'Nossa Senhora do Ó',
        address: 'Av. Principal, Nossa Senhora do Ó, Ipojuca - PE',
        is_active: 1,
      },
      {
        id: 2,
        code: 'POLI-CEN',
        name: 'Policlínica Municipal de Ipojuca',
        unit_type: 'POLICLINICA',
        neighborhood: 'Ipojuca Centro',
        address: 'Centro, Ipojuca - PE',
        is_active: 1,
      },
      {
        id: 3,
        code: 'CAPS-IPO',
        name: 'CAPS Porto de Galinhas / Ipojuca',
        unit_type: 'CAPS',
        neighborhood: 'Porto de Galinhas',
        address: 'Porto de Galinhas, Ipojuca - PE',
        is_active: 1,
      },
    ];

    this.sectors = [
      { id: 1, unit_id: 1, code: 'REC', name: 'Recepção e Triagem', room_theme: 'REC', floor_level: 1, bounds_x: -4.5, bounds_z: -5.5, width_3d: 9.0, depth_3d: 5.0 },
      { id: 2, unit_id: 1, code: 'CONS-01', name: 'Consultório Médico 01', room_theme: 'CONS', floor_level: 1, bounds_x: 4.5, bounds_z: -5.5, width_3d: 9.0, depth_3d: 5.0 },
      { id: 3, unit_id: 1, code: 'FARM', name: 'Farmácia e Vacinação', room_theme: 'FARM', floor_level: 1, bounds_x: -4.5, bounds_z: 1.5, width_3d: 9.0, depth_3d: 5.0 },
      { id: 4, unit_id: 1, code: 'ADM', name: 'Coordenação / Enfermagem', room_theme: 'ADM', floor_level: 1, bounds_x: 4.5, bounds_z: 1.5, width_3d: 9.0, depth_3d: 5.0 },
      { id: 5, unit_id: 2, code: 'REC-POLI', name: 'Recepção Central Policlínica', room_theme: 'REC', floor_level: 1, bounds_x: -4.5, bounds_z: -5.5, width_3d: 9.0, depth_3d: 5.0 },
      { id: 6, unit_id: 2, code: 'LAB-POLI', name: 'Laboratório e Exames', room_theme: 'ADM', floor_level: 1, bounds_x: 4.5, bounds_z: -5.5, width_3d: 9.0, depth_3d: 5.0 },
      { id: 7, unit_id: 2, code: 'REG-POLI', name: 'Regulação Médica', room_theme: 'ADM', floor_level: 1, bounds_x: 0.0, bounds_z: 1.5, width_3d: 18.0, depth_3d: 5.0 },
      { id: 8, unit_id: 3, code: 'ACOLH', name: 'Acolhimento e Prontuário CAPS', room_theme: 'TI', floor_level: 1, bounds_x: -4.5, bounds_z: 0.0, width_3d: 9.0, depth_3d: 10.0 },
      { id: 9, unit_id: 3, code: 'PSI-01', name: 'Consultório Multiprofissional', room_theme: 'CONS', floor_level: 1, bounds_x: 4.5, bounds_z: 0.0, width_3d: 9.0, depth_3d: 10.0 },
    ];

    // Zero máquinas virtuais/simuladas: apenas computadores reais registrados pelo Agente Windows
    this.machines = [];
    this.alerts = [];
    this.telemetryHistory = [];
    this.remoteTasks = [];
    this.auditLogs = [];
    this.nextAuditLogId = 1;
    this.auditAntiFloodCache = new Map();
    this.inventoryChanges = [];
    this.discoveredPrinters = [];
    this.approvedPrinters = [];
    this.machineMessages = [];
    this.endpointPolicies = [];
    this.nextEndpointPolicyId = 1;
    this.policyCategories = getDefaultPolicyCategories();
    this.machinePolicyStatuses = new Map();
    this.remoteAccessConfig = getDefaultRemoteConfig();
    this.machineRemoteAccess = new Map();
    this.remoteSessions = [];
    this.nextRemoteSessionId = 1;
    this.remoteSessionRecordings = new Map();
    this.nextRemoteRecordingId = 1;
    // Ciclo #72: Monitoramento de Ativos de Rede via Sonda Local
    this.unitProbeSettings = new Map();
    this.networkDevices = [];
    this.nextNetworkDeviceId = 1;
    this.networkDeviceSnapshots = [];
    this.nextNetworkSnapshotId = 1;
    this.networkPrinterDailyCounters = new Map();
    this._printerLastCounterCache = new Map();
    this.networkDeviceAlerts = [];
    this.nextNetworkAlertId = 1;
    this.networkDiscoveredDevices = [];
    this.nextNetworkDiscoveredId = 1;
    this.networkPrintJobs = [];
    this.nextPrintJobId = 1;
    this.networkPrintQueue = [];
    this.nextPrintQueueId = 1;
    this.dismissedPrintQueueKeys = new Map();
    this.dismissedPrintQueueLoaded = false;
    this.pendingImmediateProbeByDevice = new Map();
    this.probeDispatchLeaseByDevice = new Map();
    this.pendingDiscoveryByUnit = new Map();
    this.lastDiscoveryRequestByUnit = new Map();
    this.lastBroadcastedIdleByMachine = new Map();
    this.lastPresenceWriteByMachine = new Map();
    this.lastInventoryChangesByMachine = new Map();
    // Ciclo #73: Monitoramento e Gestão de Consumo de Energia Elétrica
    this.energySettings = { ...DEFAULT_ENERGY_SETTINGS };
    this.unitEnergySettings = new Map();
    this.energyHourlyRollups = new Map();
    this.lastEnergyPruneMs = 0;
    // Ciclo #75: Desligamento Automático Fora do Expediente
    this.powerShutdownSchedules = [];
    this.nextPowerScheduleId = 1;
    this.powerShutdownEvents = [];
    this.nextPowerEventId = 1;
    // Ciclo #86: Inventário de Softwares Instalados por Estação
    this.machineInstalledSoftware = new Map();
    // Ciclo #89: Limites Configuráveis de Atenção e Criticidade
    this.healthThresholds = { ...DEFAULT_HEALTH_THRESHOLDS };

    const seedUsers = [];
    if (env.seedPasswords?.admin) {
      seedUsers.push({
        id: 1,
        name: 'Vitor França (Admin N2)',
        email: 'admin@ipojuca.pe.gov.br',
        password_hash: hashPassword(env.seedPasswords.admin),
        role: 'ADMIN_N2',
        is_active: 1,
      });
    }
    if (env.seedPasswords?.tech) {
      seedUsers.push({
        id: 2,
        name: 'Carlos Mendes (Suporte N1)',
        email: 'suporte@ipojuca.pe.gov.br',
        password_hash: hashPassword(env.seedPasswords.tech),
        role: 'TECH_N1',
        is_active: 1,
      });
    }
    if (env.seedPasswords?.viewer) {
      seedUsers.push({
        id: 3,
        name: 'Dra. Helena Costa (Gestão Saúde)',
        email: 'gestao@ipojuca.pe.gov.br',
        password_hash: hashPassword(env.seedPasswords.viewer),
        role: 'VIEWER',
        is_active: 1,
      });
    }
    this.users = seedUsers;
  }

  async initialize() {
    if (env.dbMode === 'memory') {
      this.mode = 'memory';
      return { mode: 'memory' };
    }

    try {
      const mysql = require('mysql2/promise');
      const pool = mysql.createPool({
        host: env.db.host,
        port: env.db.port,
        user: env.db.user,
        password: env.db.password,
        database: env.db.database,
        charset: 'utf8mb4',
        waitForConnections: true,
        connectionLimit: 35,
        queueLimit: 0,
        enableKeepAlive: true,
        idleTimeout: 60000,
        connectTimeout: 2500,
      });
      await pool.query('SELECT 1');
      this.pool = pool;
      this.mode = 'mysql';
      await this.ensureMysqlSeedData();
      return { mode: 'mysql' };
    } catch (err) {
      if (env.dbMode === 'mysql') {
        throw err;
      }
      this.mode = 'memory';
      return { mode: 'memory', fallbackReason: err.message };
    }
  }

  async ensureMysqlSeedData() {
    if (this.mode !== 'mysql' || !this.pool) return;
    await this.pool.query('SET NAMES utf8mb4');

    // Auto-migrations seguras para compatibilizar bancos já existentes na VPS
    try {
      await this.pool.query(
        'ALTER TABLE machines ADD COLUMN idle_seconds BIGINT NOT NULL DEFAULT 0 AFTER uptime_seconds'
      );
    } catch {
      // Coluna já existe
    }
    try {
      await this.pool.query(
        "ALTER TABLE health_units MODIFY COLUMN unit_type VARCHAR(32) NOT NULL DEFAULT 'USF'"
      );
    } catch {
      // Coluna já ajustada
    }
    // Ciclo #98: garante perfil DEMO no ENUM(role) da tabela users
    try {
      const [roleCols] = await this.pool.query(
        `SELECT COLUMN_TYPE FROM INFORMATION_SCHEMA.COLUMNS
          WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND COLUMN_NAME = 'role' LIMIT 1`
      );
      const colType = String(roleCols?.[0]?.COLUMN_TYPE || '');
      if (colType && !colType.includes("'DEMO'")) {
        await this.pool.query(
          "ALTER TABLE users MODIFY COLUMN role ENUM('DEMO', 'VIEWER', 'TECH_N1', 'ADMIN_N2') NOT NULL DEFAULT 'VIEWER'"
        );
      }
    } catch {
      // ENUM já atualizado
    }
    try {
      await this.pool.query(
        'ALTER TABLE sectors ADD COLUMN room_theme VARCHAR(16) DEFAULT NULL AFTER name'
      );
    } catch {
      // Coluna já existe
    }
    try {
      await this.pool.query(
        'ALTER TABLE sectors ADD COLUMN floor_level TINYINT UNSIGNED NOT NULL DEFAULT 1 AFTER room_theme'
      );
    } catch {
      // Coluna já existe
    }
    try {
      await this.pool.query(
        'ALTER TABLE sectors ADD INDEX idx_sectors_unit_floor (unit_id, floor_level)'
      );
    } catch {
      // Índice já existe
    }
    try {
      await this.pool.query(
        "ALTER TABLE health_units ADD COLUMN neighborhood VARCHAR(80) NOT NULL DEFAULT '' AFTER unit_type"
      );
    } catch {
      // Coluna já existe
    }
    try {
      await this.pool.query(
        'ALTER TABLE health_units ADD INDEX idx_health_units_neighborhood (neighborhood)'
      );
    } catch {
      // Índice já existe
    }
    try {
      const [blankUnits] = await this.pool.query(
        "SELECT id, name, address FROM health_units WHERE TRIM(COALESCE(neighborhood, '')) = ''"
      );
      for (const bu of blankUnits) {
        const inferred = inferUnitNeighborhood(bu.name, bu.address);
        if (inferred) {
          await this.pool.execute('UPDATE health_units SET neighborhood = ? WHERE id = ?', [
            inferred,
            bu.id,
          ]);
        }
      }
    } catch {
      // Backfill opcional de bairro
    }

    // Ciclo #27: identidade de hardware (espelha infrastructure/mysql/02_hardware_identity_upsert.sql)
    const identityMigrations = [
      'ALTER TABLE machines MODIFY COLUMN serial_number VARCHAR(100) NULL DEFAULT NULL',
      'ALTER TABLE machines MODIFY COLUMN mac_address VARCHAR(32) NULL DEFAULT NULL',
      'ALTER TABLE machines ADD COLUMN smbios_uuid CHAR(36) NULL DEFAULT NULL',
      'ALTER TABLE machines ADD COLUMN cpu_cores TINYINT UNSIGNED NULL DEFAULT NULL',
      'ALTER TABLE machines ADD COLUMN cpu_threads SMALLINT UNSIGNED NULL DEFAULT NULL',
      'ALTER TABLE machines ADD COLUMN hardware_key CHAR(64) NULL DEFAULT NULL',
      "ALTER TABLE machines ADD COLUMN identity_confidence ENUM('HIGH','MEDIUM','LOW') NOT NULL DEFAULT 'LOW'",
      'ALTER TABLE machines ADD COLUMN inventory_collected_at DATETIME NULL DEFAULT NULL',
      'ALTER TABLE machines ADD UNIQUE KEY uk_machines_hardware_key (hardware_key)',
      'ALTER TABLE machines ADD INDEX idx_machines_serial (serial_number)',
      'ALTER TABLE machines ADD INDEX idx_machines_mac (mac_address)',
      `CREATE TABLE IF NOT EXISTS machine_inventory_changes (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        machine_id INT NOT NULL,
        field_name VARCHAR(32) NOT NULL,
        old_value VARCHAR(255) DEFAULT NULL,
        new_value VARCHAR(255) DEFAULT NULL,
        changed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_inv_changes_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
        INDEX idx_inv_changes_machine_time (machine_id, changed_at)
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS approved_printers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        unit_id INT NULL DEFAULT NULL,
        name VARCHAR(64) NOT NULL,
        ip_address VARCHAR(45) NOT NULL,
        model VARCHAR(80) DEFAULT NULL,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_approved_printers_unit FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
        UNIQUE KEY uk_approved_printer_unit_ip (unit_id, ip_address),
        INDEX idx_approved_printers_unit (unit_id, is_active)
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS discovered_printers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        machine_id INT NOT NULL,
        unit_id INT NULL DEFAULT NULL,
        ip_address VARCHAR(45) NOT NULL,
        name VARCHAR(64) NOT NULL,
        model VARCHAR(80) DEFAULT NULL,
        port SMALLINT UNSIGNED DEFAULT NULL,
        source ENUM('NETWORK','INSTALLED') NOT NULL DEFAULT 'NETWORK',
        last_seen_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_discovered_printers_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
        UNIQUE KEY uk_discovered_printer_machine_ip (machine_id, ip_address),
        INDEX idx_discovered_printers_unit (unit_id, last_seen_at)
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS machine_messages (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        machine_id INT NOT NULL,
        agent_uuid VARCHAR(64) NOT NULL,
        direction ENUM('CLIENT_TO_SERVER', 'SERVER_TO_CLIENT') NOT NULL,
        sender VARCHAR(100) NOT NULL,
        message VARCHAR(500) NOT NULL,
        delivered_to_agent TINYINT(1) NOT NULL DEFAULT 0,
        read_at DATETIME NULL DEFAULT NULL,
        read_by_user_id INT NULL DEFAULT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_machine_messages_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
        INDEX idx_machine_messages_machine_time (machine_id, created_at DESC),
        INDEX idx_machine_messages_pending (agent_uuid, direction, delivered_to_agent),
        INDEX idx_machine_messages_inbox (machine_id, direction, id),
        INDEX idx_machine_messages_unread (direction, read_at, machine_id)
      ) ENGINE=InnoDB`,
      `ALTER TABLE machine_messages ADD COLUMN read_at DATETIME NULL DEFAULT NULL AFTER delivered_to_agent`,
      `ALTER TABLE machine_messages ADD COLUMN read_by_user_id INT NULL DEFAULT NULL AFTER read_at`,
      `ALTER TABLE machine_messages ADD INDEX idx_machine_messages_inbox (machine_id, direction, id)`,
      `ALTER TABLE machine_messages ADD INDEX idx_machine_messages_unread (direction, read_at, machine_id)`,
      `CREATE TABLE IF NOT EXISTS schema_migrations (
        version VARCHAR(64) PRIMARY KEY,
        applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS endpoint_policies (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        description VARCHAR(255) DEFAULT NULL,
        scope_type ENUM('GLOBAL', 'UNIT', 'SECTOR', 'MACHINE') NOT NULL DEFAULT 'GLOBAL',
        scope_id INT DEFAULT NULL,
        is_enabled TINYINT(1) NOT NULL DEFAULT 1,
        block_categories JSON NOT NULL,
        blocked_domains JSON NOT NULL,
        allowed_domains JSON NOT NULL,
        blocked_apps JSON NOT NULL,
        allowed_apps JSON NOT NULL,
        enforce_browser_policies TINYINT(1) NOT NULL DEFAULT 1,
        enforce_hosts_file TINYINT(1) NOT NULL DEFAULT 1,
        enforce_process_guard TINYINT(1) NOT NULL DEFAULT 1,
        created_by_user_id INT DEFAULT NULL,
        updated_by_user_id INT DEFAULT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_endpoint_policies_scope (scope_type, scope_id, is_enabled),
        INDEX idx_endpoint_policies_enabled (is_enabled, updated_at)
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS machine_policy_status (
        machine_id INT PRIMARY KEY,
        applied_policy_hash VARCHAR(64) DEFAULT NULL,
        applied_at DATETIME DEFAULT NULL,
        sync_status ENUM('PENDING', 'APPLIED', 'ERROR') NOT NULL DEFAULT 'PENDING',
        last_error VARCHAR(255) DEFAULT NULL,
        blocked_sites_count INT NOT NULL DEFAULT 0,
        blocked_apps_count INT NOT NULL DEFAULT 0,
        blocked_events_total INT NOT NULL DEFAULT 0,
        last_blocked_event VARCHAR(255) DEFAULT NULL,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT fk_machine_policy_status_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
        INDEX idx_machine_policy_sync (sync_status, updated_at)
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS endpoint_policy_categories (
        category_key VARCHAR(32) PRIMARY KEY,
        label VARCHAR(80) NOT NULL,
        description VARCHAR(255) DEFAULT NULL,
        domains JSON NOT NULL,
        is_system TINYINT(1) NOT NULL DEFAULT 0,
        updated_by_user_id INT DEFAULT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_policy_categories_system (is_system, label)
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS remote_access_config (
        id TINYINT UNSIGNED PRIMARY KEY,
        is_enabled TINYINT(1) NOT NULL DEFAULT 0,
        provider VARCHAR(24) NOT NULL DEFAULT 'RUSTDESK',
        server_host VARCHAR(120) NOT NULL DEFAULT '',
        relay_host VARCHAR(120) NOT NULL DEFAULT '',
        public_key VARCHAR(255) NOT NULL DEFAULT '',
        client_download_url VARCHAR(500) NOT NULL DEFAULT '',
        client_sha256 VARCHAR(64) NOT NULL DEFAULT '',
        auto_install_client TINYINT(1) NOT NULL DEFAULT 0,
        default_access_mode ENUM('UNATTENDED', 'DISABLED') NOT NULL DEFAULT 'UNATTENDED',
        rotate_password_after_session TINYINT(1) NOT NULL DEFAULT 1,
        updated_by_user_id INT DEFAULT NULL,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS machine_remote_access (
        machine_id INT PRIMARY KEY,
        rustdesk_id VARCHAR(32) DEFAULT NULL,
        rustdesk_installed TINYINT(1) NOT NULL DEFAULT 0,
        rustdesk_version VARCHAR(32) DEFAULT NULL,
        unattended_ready TINYINT(1) NOT NULL DEFAULT 0,
        password_ciphertext TEXT DEFAULT NULL,
        password_rotated_at DATETIME DEFAULT NULL,
        rotate_requested TINYINT(1) NOT NULL DEFAULT 0,
        last_error VARCHAR(255) DEFAULT NULL,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT fk_machine_remote_access_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
        INDEX idx_machine_remote_ready (unattended_ready, rustdesk_installed)
      ) ENGINE=InnoDB`,
      `CREATE TABLE IF NOT EXISTS remote_sessions (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        session_uuid CHAR(36) NOT NULL,
        machine_id INT NOT NULL,
        user_id INT DEFAULT NULL,
        user_name VARCHAR(120) NOT NULL,
        reason VARCHAR(255) DEFAULT NULL,
        status ENUM('ACTIVE', 'ENDED', 'EXPIRED') NOT NULL DEFAULT 'ACTIVE',
        started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        ended_at DATETIME DEFAULT NULL,
        duration_seconds INT DEFAULT NULL,
        ip_address VARCHAR(45) DEFAULT NULL,
        UNIQUE KEY uk_remote_sessions_uuid (session_uuid),
        CONSTRAINT fk_remote_sessions_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
        INDEX idx_remote_sessions_machine_time (machine_id, started_at DESC),
        INDEX idx_remote_sessions_status (status, started_at DESC)
      ) ENGINE=InnoDB`,
      `INSERT IGNORE INTO remote_access_config (id, is_enabled, provider) VALUES (1, 0, 'RUSTDESK')`,
      // Ciclo #77: indices de performance da trilha de auditoria
      `ALTER TABLE audit_logs ADD INDEX idx_audit_action_created (action_type, created_at DESC, id DESC)`,
      `ALTER TABLE audit_logs ADD INDEX idx_audit_machine_created (machine_id, created_at DESC, id DESC)`,
      // Ciclo #78: gravacao auditavel de sessoes remotas (espelha 21_remote_session_recordings.sql)
      `ALTER TABLE remote_access_config ADD COLUMN recording_enabled TINYINT(1) NOT NULL DEFAULT 1 AFTER rotate_password_after_session`,
      `ALTER TABLE remote_access_config ADD COLUMN recording_fps TINYINT UNSIGNED NOT NULL DEFAULT 1 AFTER recording_enabled`,
      `ALTER TABLE remote_access_config ADD COLUMN recording_quality TINYINT UNSIGNED NOT NULL DEFAULT 55 AFTER recording_fps`,
      `ALTER TABLE remote_access_config ADD COLUMN recording_max_width SMALLINT UNSIGNED NOT NULL DEFAULT 1280 AFTER recording_quality`,
      `ALTER TABLE remote_access_config ADD COLUMN recording_retention_days SMALLINT UNSIGNED NOT NULL DEFAULT 30 AFTER recording_max_width`,
      `ALTER TABLE remote_access_config ADD COLUMN recording_max_storage_mb INT UNSIGNED NOT NULL DEFAULT 5120 AFTER recording_retention_days`,
      `ALTER TABLE remote_access_config ADD COLUMN recording_show_banner TINYINT(1) NOT NULL DEFAULT 1 AFTER recording_max_storage_mb`,
      `CREATE TABLE IF NOT EXISTS remote_session_recordings (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        session_uuid CHAR(36) NOT NULL,
        machine_id INT NOT NULL,
        user_id INT DEFAULT NULL,
        operator_name VARCHAR(120) NOT NULL,
        hostname VARCHAR(120) DEFAULT NULL,
        machine_ip VARCHAR(45) DEFAULT NULL,
        status ENUM('RECORDING', 'READY', 'EMPTY', 'EXPIRED_PURGED', 'ERROR') NOT NULL DEFAULT 'RECORDING',
        fps TINYINT UNSIGNED NOT NULL DEFAULT 1,
        frame_count INT UNSIGNED NOT NULL DEFAULT 0,
        duration_seconds INT UNSIGNED NOT NULL DEFAULT 0,
        file_size_bytes BIGINT UNSIGNED NOT NULL DEFAULT 0,
        encryption_algo VARCHAR(24) NOT NULL DEFAULT 'AES-256-GCM',
        sha256_hash CHAR(64) DEFAULT NULL,
        storage_driver VARCHAR(24) NOT NULL DEFAULT 'LOCAL_ENC',
        storage_key VARCHAR(255) DEFAULT NULL,
        window_events_json JSON DEFAULT NULL,
        started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        finalized_at DATETIME DEFAULT NULL,
        retention_until DATETIME DEFAULT NULL,
        purged_at DATETIME DEFAULT NULL,
        UNIQUE KEY uk_rec_session_uuid (session_uuid),
        CONSTRAINT fk_rec_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
        INDEX idx_rec_machine_time (machine_id, started_at DESC),
        INDEX idx_rec_status_retention (status, retention_until)
      ) ENGINE=InnoDB`,
      // Ciclo #79: formato de midia MP4 H.264 fluido + padrao 8 FPS adaptativo
      `ALTER TABLE remote_session_recordings ADD COLUMN media_format VARCHAR(16) NOT NULL DEFAULT 'FRAMES' AFTER encryption_algo`,
      `ALTER TABLE remote_access_config MODIFY COLUMN recording_fps TINYINT UNSIGNED NOT NULL DEFAULT 8`,
      // Ciclo #81: auditoria forense blindada (congelamento operador + hash chain HMAC-SHA-256 + motivo obrigatorio)
      `ALTER TABLE audit_logs ADD COLUMN actor_name VARCHAR(120) DEFAULT NULL AFTER user_id`,
      `ALTER TABLE audit_logs ADD COLUMN actor_email VARCHAR(160) DEFAULT NULL AFTER actor_name`,
      `ALTER TABLE audit_logs ADD COLUMN actor_role VARCHAR(32) DEFAULT NULL AFTER actor_email`,
      `ALTER TABLE audit_logs ADD COLUMN chain_seq BIGINT DEFAULT NULL AFTER details_json`,
      `ALTER TABLE audit_logs ADD COLUMN chain_ts BIGINT DEFAULT NULL AFTER chain_seq`,
      `ALTER TABLE audit_logs ADD COLUMN prev_hash CHAR(64) DEFAULT NULL AFTER chain_ts`,
      `ALTER TABLE audit_logs ADD COLUMN entry_hash CHAR(64) DEFAULT NULL AFTER prev_hash`,
      `ALTER TABLE audit_logs ADD INDEX idx_audit_user_created (user_id, created_at DESC, id DESC)`,
      `ALTER TABLE audit_logs ADD INDEX idx_audit_chain_seq (chain_seq)`,
      `ALTER TABLE remote_access_config ADD COLUMN require_session_reason TINYINT(1) NOT NULL DEFAULT 1 AFTER recording_show_banner`,
      // Ciclo #86: inventário de softwares instalados nas estações
      `ALTER TABLE machines ADD COLUMN software_count INT UNSIGNED NOT NULL DEFAULT 0 AFTER spooler_running`,
      `ALTER TABLE machines ADD COLUMN software_hash VARCHAR(64) NULL DEFAULT NULL AFTER software_count`,
      `ALTER TABLE machines ADD COLUMN software_updated_at DATETIME NULL DEFAULT NULL AFTER software_hash`,
      // Ciclo #91: usuário Windows/AD logado na estação
      `ALTER TABLE machines ADD COLUMN logged_user VARCHAR(120) NULL DEFAULT NULL AFTER idle_seconds`,
      `ALTER TABLE machines ADD COLUMN logged_user_display VARCHAR(180) NULL DEFAULT NULL AFTER logged_user`,
      `CREATE TABLE IF NOT EXISTS machine_installed_software (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        machine_id INT NOT NULL,
        software_name VARCHAR(220) NOT NULL,
        version VARCHAR(100) NULL DEFAULT NULL,
        publisher VARCHAR(180) NULL DEFAULT NULL,
        install_date VARCHAR(32) NULL DEFAULT NULL,
        size_kb INT UNSIGNED NULL DEFAULT NULL,
        install_scope ENUM('MACHINE', 'USER') NOT NULL DEFAULT 'MACHINE',
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT fk_mis_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
        INDEX idx_mis_machine (machine_id, software_name),
        INDEX idx_mis_name_pub (software_name, publisher)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
      // Ciclo #89: limites configuráveis de criticidade e alertas de saúde
      `CREATE TABLE IF NOT EXISTS health_alert_thresholds (
        id TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
        cpu_warning_pct TINYINT UNSIGNED NOT NULL DEFAULT 80,
        cpu_critical_pct TINYINT UNSIGNED NOT NULL DEFAULT 95,
        ram_warning_pct TINYINT UNSIGNED NOT NULL DEFAULT 85,
        ram_critical_pct TINYINT UNSIGNED NOT NULL DEFAULT 95,
        disk_warning_pct TINYINT UNSIGNED NOT NULL DEFAULT 85,
        disk_critical_pct TINYINT UNSIGNED NOT NULL DEFAULT 95,
        temp_warning_c TINYINT UNSIGNED NOT NULL DEFAULT 75,
        temp_critical_c TINYINT UNSIGNED NOT NULL DEFAULT 85,
        alert_on_spooler_stopped TINYINT(1) NOT NULL DEFAULT 1,
        updated_by_user_id INT NULL DEFAULT NULL,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
      `INSERT IGNORE INTO health_alert_thresholds (id) VALUES (1)`,
      // Ciclo #92: data pontual unica nas agendas de desligamento
      `ALTER TABLE power_shutdown_schedules ADD COLUMN one_time_date DATE NULL DEFAULT NULL AFTER days_of_week`,
      // Ciclo #96: contador SNMP de paginas em network_device_snapshots
      `ALTER TABLE network_device_snapshots ADD COLUMN page_count BIGINT UNSIGNED NULL DEFAULT NULL AFTER battery_pct`,
      // Ciclo #105: historico diario persistente de contadores SNMP de impressoras (retencao 365 dias)
      `CREATE TABLE IF NOT EXISTS network_printer_daily_counters (
        device_id INT NOT NULL,
        unit_id INT NOT NULL,
        count_date DATE NOT NULL,
        first_page_count BIGINT UNSIGNED NOT NULL,
        last_page_count BIGINT UNSIGNED NOT NULL,
        pages_delta INT UNSIGNED NOT NULL DEFAULT 0,
        samples_count INT UNSIGNED NOT NULL DEFAULT 1,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (device_id, count_date),
        INDEX idx_npdc_unit_date (unit_id, count_date),
        INDEX idx_npdc_date (count_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
      // Ciclo #106: inteligencia de toner, custos/franquia (R$) e suporte a impressoras coloridas (P&B vs. Cor)
      `ALTER TABLE network_devices ADD COLUMN is_color_printer TINYINT(1) NULL DEFAULT NULL AFTER toner_crit_pct`,
      `ALTER TABLE network_devices ADD COLUMN cost_per_page_mono DECIMAL(10,4) NULL DEFAULT NULL AFTER is_color_printer`,
      `ALTER TABLE network_devices ADD COLUMN cost_per_page_color DECIMAL(10,4) NULL DEFAULT NULL AFTER cost_per_page_mono`,
      `ALTER TABLE network_devices ADD COLUMN monthly_franchise_pages INT UNSIGNED NULL DEFAULT NULL AFTER cost_per_page_color`,
      `ALTER TABLE network_devices ADD COLUMN monthly_fixed_cost DECIMAL(12,2) NULL DEFAULT NULL AFTER monthly_franchise_pages`,
      `ALTER TABLE network_device_snapshots ADD COLUMN page_count_mono BIGINT UNSIGNED NULL DEFAULT NULL AFTER page_count`,
      `ALTER TABLE network_device_snapshots ADD COLUMN page_count_color BIGINT UNSIGNED NULL DEFAULT NULL AFTER page_count_mono`,
      `ALTER TABLE network_device_snapshots ADD COLUMN toners_json TEXT NULL DEFAULT NULL AFTER page_count_color`,
      `ALTER TABLE network_printer_daily_counters ADD COLUMN first_mono_count BIGINT UNSIGNED NULL DEFAULT NULL AFTER pages_delta`,
      `ALTER TABLE network_printer_daily_counters ADD COLUMN last_mono_count BIGINT UNSIGNED NULL DEFAULT NULL AFTER first_mono_count`,
      `ALTER TABLE network_printer_daily_counters ADD COLUMN pages_mono_delta INT UNSIGNED NOT NULL DEFAULT 0 AFTER last_mono_count`,
      `ALTER TABLE network_printer_daily_counters ADD COLUMN first_color_count BIGINT UNSIGNED NULL DEFAULT NULL AFTER pages_mono_delta`,
      `ALTER TABLE network_printer_daily_counters ADD COLUMN last_color_count BIGINT UNSIGNED NULL DEFAULT NULL AFTER first_color_count`,
      `ALTER TABLE network_printer_daily_counters ADD COLUMN pages_color_delta INT UNSIGNED NOT NULL DEFAULT 0 AFTER last_color_count`,
      `ALTER TABLE network_printer_daily_counters ADD COLUMN last_min_toner_pct TINYINT UNSIGNED NULL DEFAULT NULL AFTER pages_color_delta`,
      `ALTER TABLE network_printer_daily_counters ADD COLUMN last_toners_json TEXT NULL DEFAULT NULL AFTER last_min_toner_pct`,
      // Supressao persistente de erros/itens da fila excluidos pela lixeira (auto-limpa quando somem do Spooler)
      `CREATE TABLE IF NOT EXISTS network_print_queue_dismissals (
        machine_id INT NOT NULL,
        spooler_job_id INT UNSIGNED NOT NULL DEFAULT 0,
        printer_key VARCHAR(120) NOT NULL,
        dismissed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (machine_id, spooler_job_id, printer_key),
        INDEX idx_npqd_dismissed (dismissed_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
      // Auto-cura de contadores SNMP diarios afetados pelo bug de VALUES(last_page_count)=0 zerando first_page_count
      `UPDATE network_printer_daily_counters SET first_page_count = last_page_count, pages_delta = 0 WHERE first_page_count = 0 AND last_page_count > 0`,
      `UPDATE network_printer_daily_counters SET pages_delta = CASE WHEN last_page_count >= first_page_count AND (last_page_count - first_page_count) <= 10000 THEN (last_page_count - first_page_count) ELSE 0 END WHERE first_page_count > 0 AND pages_delta <> (last_page_count - first_page_count)`,
    ];
    let migratedPrinterPollDefault = false;
    for (const ddl of identityMigrations) {
      try {
        await this.pool.query(ddl);
        if (ddl.includes('ADD COLUMN is_color_printer')) {
          migratedPrinterPollDefault = true;
        }
      } catch {
        // Coluna/indice ja existe
      }
    }
    // Ciclo #106: ajusta uma única vez impressoras existentes de 60s para 300s (5 min) sem sobrescrever edições futuras
    if (migratedPrinterPollDefault) {
      try {
        await this.pool.query(
          "UPDATE network_devices SET poll_interval_sec = 300 WHERE device_type = 'PRINTER' AND poll_interval_sec = 60"
        );
      } catch {
        // Ignora caso tabela ainda não exista
      }
    }
    // Ciclo #106.3: desvincula jobs antigos cujo printer_ip explícito contradiz o ip_address da impressora vinculada
    try {
      await this.pool.query(
        `UPDATE network_print_jobs j
         JOIN network_devices d ON d.id = j.device_id
            SET j.device_id = NULL
          WHERE j.printer_ip IS NOT NULL AND j.printer_ip <> ''
            AND d.ip_address IS NOT NULL AND d.ip_address <> ''
            AND j.printer_ip <> d.ip_address`
      );
    } catch {
      // Ignora caso tabela ainda não exista
    }
    // Auto-seed nao destrutivo das 6 categorias padrao de sites (Ciclo #70.2)
    try {
      for (const cat of getDefaultPolicyCategories()) {
        await this.pool.execute(
          `INSERT IGNORE INTO endpoint_policy_categories (category_key, label, description, domains, is_system)
           VALUES (?, ?, ?, ?, 1)`,
          [cat.key, cat.label, cat.description, JSON.stringify(cat.domains)]
        );
      }
    } catch {
      // Ignora caso tabela ainda nao esteja disponivel
    }
    try {
      await this.pool.query(
        "UPDATE machines SET serial_number = NULL WHERE serial_number IN ('N/A', 'SN-AUTO') OR serial_number LIKE 'SN-%'"
      );
      await this.pool.query(
        "UPDATE machines SET mac_address = NULL WHERE mac_address = '00:00:00:00:00:00'"
      );
    } catch {
      // Segue sem limpeza de placeholders
    }

    // Ciclo #30: remove o catalogo ficticio semeado no Ciclo #29 (IPs inventados)
    try {
      await this.pool.query(
        "DELETE FROM approved_printers WHERE ip_address IN ('10.200.33.201','10.200.33.202','10.200.33.203','10.200.33.204')"
      );
    } catch {
      // Tabela ainda nao existe
    }

    // Semeia unidades/setores iniciais somente se o banco ainda estiver vazio
    try {
      const [[countRow]] = await this.pool.query('SELECT COUNT(*) AS cnt FROM health_units');
      if (Number(countRow?.cnt || 0) === 0) {
        for (const unit of this.units) {
          await this.pool.execute(
            `INSERT IGNORE INTO health_units (id, code, name, unit_type, address, is_active)
             VALUES (?, ?, ?, ?, ?, 1)`,
            [unit.id, unit.code, unit.name, unit.unit_type, unit.address]
          );
        }
        for (const sec of this.sectors) {
          await this.pool.execute(
            `INSERT IGNORE INTO sectors (id, unit_id, code, name, room_theme, bounds_x, bounds_z, width_3d, depth_3d)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [sec.id, sec.unit_id, sec.code, sec.name, sec.room_theme, sec.bounds_x, sec.bounds_z, sec.width_3d, sec.depth_3d]
          );
        }
      }
    } catch {
      // Ignora caso tabelas já estejam povoadas
    }

    // Ciclo #85: removida rotina legada "WHERE name LIKE '%Ã%'" pois em collation utf8mb4_0900_ai_ci
    // '%Ã%' casa com qualquer letra 'a'/'A', o que revertia nomes editados pelo operador a cada boot.

    for (const u of this.users) {
      await this.pool.execute(
        `INSERT IGNORE INTO users (id, name, email, password_hash, role, is_active)
         VALUES (?, ?, ?, ?, ?, 1)`,
        [u.id, u.name, u.email, u.password_hash, u.role]
      );
    }

    // Restaura métricas reais do histórico caso alguma estação ativa tenha sido zerada por timeout curto anterior
    try {
      const [machines] = await this.pool.query('SELECT * FROM machines');
      for (const m of machines) {
        if (Number(m.cpu_usage_pct) === 0 && Number(m.ram_usage_pct) === 0) {
          const [lastTel] = await this.pool.execute(
            `SELECT * FROM telemetry_history WHERE machine_id = ? AND (cpu_usage_pct > 0 OR ram_usage_pct > 0) ORDER BY recorded_at DESC LIMIT 1`,
            [m.id]
          );
          if (lastTel.length > 0) {
            await this.pool.execute(
              `UPDATE machines SET cpu_usage_pct = ?, ram_usage_pct = ?, disk_usage_pct = ?, temperature_c = ?, health_status = ? WHERE id = ?`,
              [
                lastTel[0].cpu_usage_pct,
                lastTel[0].ram_usage_pct,
                lastTel[0].disk_usage_pct,
                lastTel[0].temperature_c,
                lastTel[0].health_status === 'OFFLINE' ? 'NORMAL' : lastTel[0].health_status,
                m.id,
              ]
            );
          } else {
            await this.pool.execute(
              `UPDATE machines SET health_status = 'NORMAL' WHERE id = ? AND TIMESTAMPDIFF(SECOND, last_seen_at, NOW()) < ?`,
              [m.id, env.offlineThresholdSeconds]
            );
          }
        }
      }
    } catch {
      // Ignora caso não haja histórico prévio
    }
  }

  async enrollNewAgentMachine({
    agentUuid,
    agentToken,
    unitId = 1,
    sectorId = 1,
    inventory = {},
    ipAddress = '0.0.0.0',
  }) {
    const tokenHash = hashAgentToken(agentToken);
    const nowIso = new Date().toISOString();
    const identity = computeHardwareIdentity(inventory);

    if (identity.hardware_key) {
      const existing = await this.findMachineByHardwareKey(identity.hardware_key);
      if (existing) {
        return this.rebindAgentToMachine(existing, {
          agentUuid,
          tokenHash,
          inventory,
          identity,
          ipAddress,
        });
      }
    }

    let resolvedUnitId = Number(unitId);
    let sector = null;
    if (this.mode === 'mysql') {
      const [secRows] = await this.pool.execute(
        'SELECT * FROM sectors WHERE id = ? LIMIT 1',
        [Number(sectorId)]
      );
      if (secRows.length > 0) {
        sector = secRows[0];
        resolvedUnitId = Number(sector.unit_id);
      } else {
        const [unitSecRows] = await this.pool.execute(
          'SELECT * FROM sectors WHERE unit_id = ? ORDER BY id ASC LIMIT 1',
          [resolvedUnitId]
        );
        if (unitSecRows.length > 0) {
          sector = unitSecRows[0];
        } else {
          const [anySecRows] = await this.pool.query(
            'SELECT * FROM sectors ORDER BY id ASC LIMIT 1'
          );
          sector = anySecRows[0] || this.sectors[0];
          resolvedUnitId = Number(sector?.unit_id || resolvedUnitId);
        }
      }
    } else {
      sector =
        this.sectors.find((s) => s.id === Number(sectorId)) ||
        this.sectors.find((s) => s.unit_id === resolvedUnitId) ||
        this.sectors[0];
      if (sector) {
        resolvedUnitId = Number(sector.unit_id);
      }
    }

    const resolvedSectorId = Number(sector?.id || sectorId);
    const existingInUnit = await this.listMachines({ unitId: resolvedUnitId });
    const baseSectorX = Number(sector?.bounds_x || -4.5);
    const baseSectorZ = Number(sector?.bounds_z || -3.5);
    const offsetIdx = existingInUnit.filter((m) => m.sector_id === resolvedSectorId).length;
    const posX = Number((baseSectorX - 1.5 + (offsetIdx % 3) * 1.8).toFixed(2));
    const posZ = Number((baseSectorZ - 0.5 + Math.floor(offsetIdx / 3) * 1.6).toFixed(2));

    const resolvedCpuModel = inventory.cpu_model || inventory.processor || 'x64 CPU';
    const resolvedRamMb = Number(
      inventory.ram_total_mb ||
        (inventory.ram_total_gb ? Math.round(Number(inventory.ram_total_gb) * 1024) : 8192)
    );
    const resolvedDiskGb = Math.max(1, Math.round(Number(inventory.disk_total_gb || 256)));
    const resolvedOsVersion = inventory.os_version || inventory.os_name || 'Windows';

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO machines
          (agent_uuid, agent_token_hash, is_revoked, unit_id, sector_id, hostname,
           manufacturer, model, serial_number, mac_address, ip_address, cpu_model,
           ram_total_mb, disk_type, disk_total_gb, os_version, agent_version,
           health_status, pos_x, pos_y, pos_z, last_seen_at,
           smbios_uuid, cpu_cores, cpu_threads, hardware_key, identity_confidence, inventory_collected_at)
         VALUES (?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '1.0.0', 'NORMAL', ?, 0.65, ?, NOW(),
                 ?, ?, ?, ?, ?, ?)`,
        [
          agentUuid,
          tokenHash,
          resolvedUnitId,
          resolvedSectorId,
          inventory.hostname || agentUuid,
          inventory.manufacturer || 'Windows PC',
          inventory.model || 'Workstation',
          identity.serial_number,
          identity.mac_address,
          inventory.ip_address || '0.0.0.0',
          resolvedCpuModel,
          resolvedRamMb,
          inventory.disk_type || 'SSD',
          resolvedDiskGb,
          resolvedOsVersion,
          posX,
          posZ,
          identity.smbios_uuid,
          toSmallInt(inventory.cpu_cores, 255),
          toSmallInt(inventory.cpu_threads, 65535),
          identity.hardware_key,
          identity.identity_confidence,
          toMysqlDatetime(inventory.inventory_collected_at),
        ]
      );
      return this.findMachineByAgentUuid(agentUuid);
    }

    const nextMachineId =
      this.machines.reduce((maxId, m) => Math.max(maxId, Number(m.id || 0)), 0) + 1;
    const newMachine = {
      id: nextMachineId,
      agent_uuid: agentUuid,
      agent_token_hash: tokenHash,
      is_revoked: 0,
      unit_id: resolvedUnitId,
      sector_id: resolvedSectorId,
      hostname: inventory.hostname || agentUuid,
      manufacturer: inventory.manufacturer || 'Windows PC',
      model: inventory.model || 'Workstation',
      serial_number: identity.serial_number,
      mac_address: identity.mac_address,
      smbios_uuid: identity.smbios_uuid,
      hardware_key: identity.hardware_key,
      identity_confidence: identity.identity_confidence,
      cpu_cores: toSmallInt(inventory.cpu_cores, 255),
      cpu_threads: toSmallInt(inventory.cpu_threads, 65535),
      inventory_collected_at: toMysqlDatetime(inventory.inventory_collected_at),
      ip_address: inventory.ip_address || '0.0.0.0',
      cpu_model: resolvedCpuModel,
      ram_total_mb: resolvedRamMb,
      disk_type: inventory.disk_type || 'SSD',
      disk_total_gb: resolvedDiskGb,
      os_version: resolvedOsVersion,
      agent_version: '1.0.0',
      health_status: 'NORMAL',
      cpu_usage_pct: 0,
      ram_usage_pct: 0,
      disk_usage_pct: 0,
      temperature_c: 45,
      uptime_seconds: 0,
      spooler_running: 1,
      logged_user: null,
      logged_user_display: null,
      pos_x: posX,
      pos_y: 0.65,
      pos_z: posZ,
      last_seen_at: nowIso,
      updated_at: nowIso,
    };
    this.machines.push(newMachine);
    return newMachine;
  }

  async findMachineByHardwareKey(hardwareKey) {
    if (!hardwareKey) return null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM machines WHERE hardware_key = ? LIMIT 1',
        [hardwareKey]
      );
      return rows[0] || null;
    }
    return this.machines.find((m) => m.hardware_key === hardwareKey) || null;
  }

  async rebindAgentToMachine(existing, { agentUuid, tokenHash, inventory, identity, ipAddress }) {
    if (existing.is_revoked) {
      throw createDomainError('Equipamento com credencial revogada não pode ser reassociado.', 403);
    }

    // Protecao contra sequestro em tempo real de estacao ativa (@security S-04):
    // so permite rebind automatico se a maquina ja estiver OFFLINE ou sem contato ha > 5 min.
    const lastSeenMs = existing.last_seen_at ? new Date(existing.last_seen_at).getTime() : 0;
    const isRecentlyActive =
      existing.health_status !== 'OFFLINE' &&
      lastSeenMs > 0 &&
      Date.now() - lastSeenMs < 5 * 60 * 1000;
    if (isRecentlyActive && existing.agent_uuid !== agentUuid) {
      await this.recordAuditLog({
        machineId: existing.id,
        actionType: 'SECURITY_BLOCKED_ACTIVE_AGENT_REBIND',
        ipAddress,
        details: {
          attemptedAgentUuid: agentUuid,
          currentAgentUuid: existing.agent_uuid,
          reason: 'Rebind bloqueado enquanto estação está ativa ONLINE.',
        },
      });
      throw createDomainError(
        'Reassociação bloqueada: equipamento encontra-se ativo online. Desconecte ou revogue a estação antes de reinstalar.',
        409
      );
    }

    if (
      existing.smbios_uuid &&
      identity.smbios_uuid &&
      existing.smbios_uuid !== identity.smbios_uuid
    ) {
      await this.recordAuditLog({
        machineId: existing.id,
        actionType: 'HARDWARE_KEY_CONFLICT',
        ipAddress,
        details: { agentUuid, reason: 'smbios_uuid divergente para o mesmo serial/MAC' },
      });
      throw createDomainError('Conflito de identidade de hardware.', 409);
    }

    const previousAgentUuid = existing.agent_uuid;
    const ramMb = Number(inventory.ram_total_mb || 0) || existing.ram_total_mb;
    const diskGb = Math.round(Number(inventory.disk_total_gb || 0)) || existing.disk_total_gb;
    const fields = {
      hostname: inventory.hostname || existing.hostname,
      manufacturer: inventory.manufacturer || existing.manufacturer,
      model: inventory.model || existing.model,
      serial_number: identity.serial_number || existing.serial_number,
      mac_address: identity.mac_address || existing.mac_address,
      ip_address: inventory.ip_address || existing.ip_address,
      cpu_model: inventory.cpu_model || existing.cpu_model,
      ram_total_mb: ramMb,
      disk_type: inventory.disk_type || existing.disk_type,
      disk_total_gb: diskGb,
      os_version: inventory.os_version || existing.os_version,
    };

    const inventoryDiff = diffInventory(existing, fields);

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE machines SET agent_uuid=?, agent_token_hash=?, hostname=?, manufacturer=?, model=?,
          serial_number=?, mac_address=?, ip_address=?, cpu_model=?, ram_total_mb=?, disk_type=?,
          disk_total_gb=?, os_version=?, last_seen_at=NOW()
         WHERE id=?`,
        [
          agentUuid,
          tokenHash,
          fields.hostname,
          fields.manufacturer,
          fields.model,
          fields.serial_number,
          fields.mac_address,
          fields.ip_address,
          fields.cpu_model,
          fields.ram_total_mb,
          fields.disk_type,
          fields.disk_total_gb,
          fields.os_version,
          existing.id,
        ]
      );
    } else {
      Object.assign(existing, fields, {
        agent_uuid: agentUuid,
        agent_token_hash: tokenHash,
        last_seen_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    }

    await this.recordInventoryChanges(existing.id, inventoryDiff);
    await this.recordAuditLog({
      machineId: existing.id,
      actionType: 'AGENT_REBOUND',
      ipAddress,
      details: { previousAgentUuid, newAgentUuid: agentUuid, identity: identity.identity_confidence },
    });
    return this.findMachineById(existing.id);
  }

  async recordInventoryChanges(machineId, changes = []) {
    if (!changes.length) return;
    if (this.mode === 'mysql') {
      for (const c of changes) {
        await this.pool.execute(
          `INSERT INTO machine_inventory_changes (machine_id, field_name, old_value, new_value)
           VALUES (?, ?, ?, ?)`,
          [machineId, c.field_name, c.old_value, c.new_value]
        );
      }
      return;
    }
    for (const c of changes) {
      this.inventoryChanges.push({
        id: this.inventoryChanges.length + 1,
        machine_id: Number(machineId),
        ...c,
        changed_at: new Date().toISOString(),
      });
    }
  }

  consumeLastInventoryChanges(machineId) {
    const id = Number(machineId);
    const items = this.lastInventoryChangesByMachine.get(id) || [];
    this.lastInventoryChangesByMachine.delete(id);
    return items;
  }

  async listInventoryChanges(machineId, limit = 50) {
    const safeLimit = Math.min(200, Math.max(1, Number(limit) || 50));
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query(
        'SELECT * FROM machine_inventory_changes WHERE machine_id = ? ORDER BY changed_at DESC, id DESC LIMIT ?',
        [Number(machineId), safeLimit]
      );
      return rows;
    }
    return this.inventoryChanges
      .filter((c) => c.machine_id === Number(machineId))
      .slice(-safeLimit)
      .reverse();
  }

  async listAllInventoryChanges({ machineId = null, category = 'ALL', limit = 150, returnMeta = false } = {}) {
    const safeLimit = Math.min(300, Math.max(1, Number(limit) || 150));
    const fetchWindow = 500;
    let baseRows = [];
    if (this.mode === 'mysql') {
      const hasMachine = Number(machineId) > 0;
      const sql = hasMachine
        ? `SELECT c.*, m.hostname, m.ip_address, m.unit_id, m.sector_id,
                  u.name AS unit_name, s.name AS sector_name
             FROM machine_inventory_changes c
             JOIN machines m ON m.id = c.machine_id
             JOIN health_units u ON u.id = m.unit_id
             JOIN sectors s ON s.id = m.sector_id
            WHERE c.machine_id = ?
            ORDER BY c.changed_at DESC, c.id DESC
            LIMIT ?`
        : `SELECT c.*, m.hostname, m.ip_address, m.unit_id, m.sector_id,
                  u.name AS unit_name, s.name AS sector_name
             FROM machine_inventory_changes c
             JOIN machines m ON m.id = c.machine_id
             JOIN health_units u ON u.id = m.unit_id
             JOIN sectors s ON s.id = m.sector_id
            ORDER BY c.changed_at DESC, c.id DESC
            LIMIT ?`;
      const params = hasMachine ? [Number(machineId), fetchWindow] : [fetchWindow];
      const [rows] = await this.pool.query(sql, params);
      baseRows = rows;
    } else {
      baseRows = this.inventoryChanges
        .filter((c) => !machineId || c.machine_id === Number(machineId))
        .slice(-fetchWindow)
        .reverse()
        .map((c) => {
          const m = this.machines.find((x) => x.id === c.machine_id);
          const u = this.units.find((x) => x.id === m?.unit_id);
          const s = this.sectors.find((x) => x.id === m?.sector_id);
          return {
            ...c,
            hostname: m?.hostname || `PC #${c.machine_id}`,
            ip_address: m?.ip_address || '0.0.0.0',
            unit_id: m?.unit_id || null,
            sector_id: m?.sector_id || null,
            unit_name: u?.name || 'Unidade',
            sector_name: s?.name || 'Setor',
          };
        });
    }

    const enriched = baseRows.map(classifyInventoryChange);
    const counts = {
      ALL: enriched.length,
      HARDWARE: 0,
      MEMORY: 0,
      STORAGE: 0,
      CPU: 0,
      IDENTITY: 0,
      NETWORK: 0,
      SYSTEM: 0,
      DOWNGRADE: 0,
    };
    let latestChangeId = 0;
    let latestHardwareChangeId = 0;
    for (const item of enriched) {
      const cid = Number(item.id || 0);
      if (cid > latestChangeId) latestChangeId = cid;
      if (item.is_hardware_physical) {
        counts.HARDWARE += 1;
        if (cid > latestHardwareChangeId) latestHardwareChangeId = cid;
      }
      if (item.change_category && counts[item.change_category] !== undefined) {
        counts[item.change_category] += 1;
      }
      if (item.direction === 'DOWNGRADE') {
        counts.DOWNGRADE += 1;
      }
    }

    const filtered = enriched
      .filter((item) => matchesInventoryCategory(item, category))
      .slice(0, safeLimit);

    if (returnMeta) {
      return {
        changes: filtered,
        counts,
        latest_change_id: latestChangeId,
        latest_hardware_change_id: latestHardwareChangeId,
      };
    }
    return filtered;
  }

  async listApprovedPrinters({ unitId = null } = {}) {
    const numericUnitId = Number(unitId) || null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        `SELECT id, unit_id, name, ip_address, model, is_active
           FROM approved_printers
          WHERE is_active = 1 AND (unit_id IS NULL OR unit_id = ?)
          ORDER BY (unit_id IS NULL) DESC, name ASC`,
        [numericUnitId]
      );
      return rows;
    }
    return this.approvedPrinters
      .filter((p) => p.is_active === 1 && (p.unit_id === null || p.unit_id === numericUnitId))
      .slice()
      .sort((a, b) => (a.unit_id === null ? -1 : 1) - (b.unit_id === null ? -1 : 1) || a.name.localeCompare(b.name));
  }

  async upsertDiscoveredPrinters(machineId, unitId, printers = []) {
    const list = (Array.isArray(printers) ? printers : [])
      .map((p) => ({
        ip_address: String(p?.ip_address || '').trim(),
        name: String(p?.name || '').trim().slice(0, 64),
        model: p?.model ? String(p.model).trim().slice(0, 80) : null,
        port: Number(p?.port) || null,
        source: p?.source === 'INSTALLED' ? 'INSTALLED' : 'NETWORK',
      }))
      .filter((p) => /^\d{1,3}(\.\d{1,3}){3}$/.test(p.ip_address) && p.name);

    if (!list.length) return [];

    if (this.mode === 'mysql') {
      for (const p of list) {
        await this.pool.execute(
          `INSERT INTO discovered_printers (machine_id, unit_id, ip_address, name, model, port, source, last_seen_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
           ON DUPLICATE KEY UPDATE unit_id=VALUES(unit_id), name=VALUES(name), model=VALUES(model),
             port=VALUES(port), source=VALUES(source), last_seen_at=NOW()`,
          [machineId, unitId ?? null, p.ip_address, p.name, p.model, p.port, p.source]
        );
      }
      const keep = list.map((p) => p.ip_address);
      await this.pool.query(
        `DELETE FROM discovered_printers WHERE machine_id = ? AND ip_address NOT IN (${keep.map(() => '?').join(',')})`,
        [machineId, ...keep]
      );
      return this.listDiscoveredPrinters({ machineId });
    }

    const nowIso = new Date().toISOString();
    this.discoveredPrinters = this.discoveredPrinters.filter(
      (row) => row.machine_id !== Number(machineId) || list.some((p) => p.ip_address === row.ip_address)
    );
    for (const p of list) {
      const existing = this.discoveredPrinters.find(
        (row) => row.machine_id === Number(machineId) && row.ip_address === p.ip_address
      );
      if (existing) {
        Object.assign(existing, p, { unit_id: unitId ?? null, last_seen_at: nowIso });
      } else {
        this.discoveredPrinters.push({
          id: this.discoveredPrinters.length + 1,
          machine_id: Number(machineId),
          unit_id: unitId ?? null,
          ...p,
          last_seen_at: nowIso,
        });
      }
    }
    return this.listDiscoveredPrinters({ machineId });
  }

  async listDiscoveredPrinters({ machineId = null, unitId = null } = {}) {
    if (this.mode === 'mysql') {
      const clauses = [];
      const params = [];
      if (machineId) {
        clauses.push('machine_id = ?');
        params.push(Number(machineId));
      }
      if (unitId) {
        clauses.push('unit_id = ?');
        params.push(Number(unitId));
      }
      const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
      const [rows] = await this.pool.execute(
        `SELECT id, machine_id, unit_id, ip_address, name, model, port, source, last_seen_at
           FROM discovered_printers ${where} ORDER BY name ASC`,
        params
      );
      return rows;
    }
    return this.discoveredPrinters
      .filter(
        (row) =>
          (!machineId || row.machine_id === Number(machineId)) &&
          (!unitId || row.unit_id === Number(unitId))
      )
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  async findUserByEmail(email) {
    const normalized = String(email || '').trim().toLowerCase();
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM users WHERE LOWER(email) = ? AND is_active = 1 LIMIT 1',
        [normalized]
      );
      return rows[0] || null;
    }
    return (
      this.users.find((u) => u.email.toLowerCase() === normalized && u.is_active === 1) ||
      null
    );
  }

  async updateUserPasswordHash(userId, newHash) {
    const id = Number(userId);
    if (!id || !newHash) return;
    if (this.mode === 'mysql') {
      await this.pool.execute('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, id]);
      return;
    }
    const user = this.users.find((u) => u.id === id);
    if (user) user.password_hash = newHash;
  }

  async findUserById(userId) {
    const id = Number(userId);
    if (!id) return null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute('SELECT * FROM users WHERE id = ? LIMIT 1', [id]);
      return rows[0] || null;
    }
    return this.users.find((u) => u.id === id) || null;
  }

  sanitizeUser(u) {
    if (!u) return null;
    return {
      id: Number(u.id),
      name: u.name,
      email: u.email,
      role: u.role,
      is_active: Number(u.is_active) ? 1 : 0,
      created_at: u.created_at || new Date().toISOString(),
    };
  }

  async listUsers() {
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query(
        'SELECT id, name, email, role, is_active, created_at FROM users ORDER BY id ASC'
      );
      return rows.map((u) => this.sanitizeUser(u));
    }
    return this.users
      .slice()
      .sort((a, b) => a.id - b.id)
      .map((u) => this.sanitizeUser(u));
  }

  async countActiveAdmins(excludeUserId = null) {
    if (this.mode === 'mysql') {
      const sql = excludeUserId
        ? "SELECT COUNT(*) AS cnt FROM users WHERE role = 'ADMIN_N2' AND is_active = 1 AND id != ?"
        : "SELECT COUNT(*) AS cnt FROM users WHERE role = 'ADMIN_N2' AND is_active = 1";
      const params = excludeUserId ? [Number(excludeUserId)] : [];
      const [[row]] = await this.pool.execute(sql, params);
      return Number(row?.cnt || 0);
    }
    return this.users.filter(
      (u) =>
        u.role === 'ADMIN_N2' &&
        Number(u.is_active) === 1 &&
        (!excludeUserId || u.id !== Number(excludeUserId))
    ).length;
  }

  async createUser({ name, email, passwordHash, role = 'VIEWER' }) {
    const cleanName = String(name || '').trim().slice(0, 120);
    const cleanEmail = String(email || '').trim().toLowerCase().slice(0, 160);
    const allowedRoles = new Set(['DEMO', 'VIEWER', 'TECH_N1', 'ADMIN_N2']);
    if (cleanName.length < 2) {
      throw createDomainError('Informe um nome válido (mínimo 2 caracteres).', 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw createDomainError('Informe um endereço de e-mail válido.', 400);
    }
    if (!allowedRoles.has(role)) {
      throw createDomainError('Perfil inválido. Use DEMO, VIEWER, TECH_N1 ou ADMIN_N2.', 400);
    }

    if (this.mode === 'mysql') {
      const [dup] = await this.pool.execute(
        'SELECT id FROM users WHERE LOWER(email) = ? LIMIT 1',
        [cleanEmail]
      );
      if (dup.length > 0) {
        throw createDomainError('Já existe um usuário cadastrado com este e-mail.', 409);
      }
      const [result] = await this.pool.execute(
        'INSERT INTO users (name, email, password_hash, role, is_active) VALUES (?, ?, ?, ?, 1)',
        [cleanName, cleanEmail, passwordHash, role]
      );
      const created = await this.findUserById(result.insertId);
      return this.sanitizeUser(created);
    }

    if (this.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      throw createDomainError('Já existe um usuário cadastrado com este e-mail.', 409);
    }
    const nextId = this.users.reduce((m, u) => Math.max(m, Number(u.id || 0)), 0) + 1;
    const record = {
      id: nextId,
      name: cleanName,
      email: cleanEmail,
      password_hash: passwordHash,
      role,
      is_active: 1,
      created_at: new Date().toISOString(),
    };
    this.users.push(record);
    return this.sanitizeUser(record);
  }

  async updateUser(userId, { name, role, isActive, passwordHash, actorUserId } = {}) {
    const id = Number(userId);
    const existing = await this.findUserById(id);
    if (!existing) {
      throw createDomainError('Usuário não encontrado.', 404);
    }

    const allowedRoles = new Set(['DEMO', 'VIEWER', 'TECH_N1', 'ADMIN_N2']);
    const nextName = name !== undefined ? String(name || '').trim().slice(0, 120) : existing.name;
    const nextRole = role !== undefined ? String(role).trim() : existing.role;
    const nextActive =
      isActive !== undefined ? (isActive ? 1 : 0) : Number(existing.is_active) ? 1 : 0;

    if (nextName.length < 2) {
      throw createDomainError('Informe um nome válido (mínimo 2 caracteres).', 400);
    }
    if (!allowedRoles.has(nextRole)) {
      throw createDomainError('Perfil inválido. Use DEMO, VIEWER, TECH_N1 ou ADMIN_N2.', 400);
    }

    // Salvaguarda anti-lockout (@security): impede auto-desativacao/rebaixamento ou ficar sem ADMIN_N2 ativo
    const isSelf = Number(actorUserId) === id;
    if (isSelf && nextActive === 0) {
      throw createDomainError('Você não pode desativar a própria conta em uso.', 409);
    }
    if (isSelf && existing.role === 'ADMIN_N2' && nextRole !== 'ADMIN_N2') {
      throw createDomainError('Você não pode rebaixar o perfil da própria conta administrativa.', 409);
    }
    const losesAdmin = existing.role === 'ADMIN_N2' && (nextRole !== 'ADMIN_N2' || nextActive === 0);
    if (losesAdmin) {
      const remainingAdmins = await this.countActiveAdmins(id);
      if (remainingAdmins < 1) {
        throw createDomainError(
          'Operação bloqueada: é obrigatório manter ao menos um Admin N2 ativo no sistema.',
          409
        );
      }
    }

    if (this.mode === 'mysql') {
      if (passwordHash) {
        await this.pool.execute(
          'UPDATE users SET name = ?, role = ?, is_active = ?, password_hash = ? WHERE id = ?',
          [nextName, nextRole, nextActive, passwordHash, id]
        );
      } else {
        await this.pool.execute(
          'UPDATE users SET name = ?, role = ?, is_active = ? WHERE id = ?',
          [nextName, nextRole, nextActive, id]
        );
      }
      return this.sanitizeUser(await this.findUserById(id));
    }

    existing.name = nextName;
    existing.role = nextRole;
    existing.is_active = nextActive;
    if (passwordHash) existing.password_hash = passwordHash;
    return this.sanitizeUser(existing);
  }

  async deleteUser(userId, { actorUserId } = {}) {
    const id = Number(userId);
    const existing = await this.findUserById(id);
    if (!existing) {
      throw createDomainError('Usuário não encontrado.', 404);
    }
    if (Number(actorUserId) === id) {
      throw createDomainError('Você não pode excluir a própria conta em uso.', 409);
    }
    if (existing.role === 'ADMIN_N2' && Number(existing.is_active) === 1) {
      const remainingAdmins = await this.countActiveAdmins(id);
      if (remainingAdmins < 1) {
        throw createDomainError(
          'Operação bloqueada: é obrigatório manter ao menos um Admin N2 ativo no sistema.',
          409
        );
      }
    }

    if (this.mode === 'mysql') {
      try {
        await this.pool.execute('DELETE FROM users WHERE id = ?', [id]);
      } catch (err) {
        if (err && (err.code === 'ER_ROW_IS_REFERENCED_2' || err.errno === 1451)) {
          throw createDomainError(
            'Este operador possui histórico de tarefas remotas na auditoria e não pode ser excluído permanentemente. Use "Editar" e desative a conta para revogar o acesso.',
            409
          );
        }
        throw err;
      }
    } else {
      const idx = this.users.findIndex((u) => u.id === id);
      if (idx >= 0) this.users.splice(idx, 1);
    }

    return {
      deletedId: id,
      deletedEmail: existing.email,
      deletedName: existing.name,
    };
  }

  async findMachineByAgentUuid(agentUuid) {
    const key = String(agentUuid || '').trim();
    if (!key) return null;
    if (this.mode === 'mysql') {
      const cached = this._machineByUuidCache?.get(key);
      if (cached && Date.now() < cached.expiresAt) {
        return cached.value;
      }
      const [rows] = await this.pool.execute(
        'SELECT * FROM machines WHERE agent_uuid = ? LIMIT 1',
        [key]
      );
      const found = rows[0] || null;
      this._machineByUuidCache?.set(key, { value: found, expiresAt: Date.now() + 10000 });
      return found;
    }
    return this.machines.find((m) => m.agent_uuid === key) || null;
  }

  async getPendingMessageStatsMap(machineId = null) {
    const stats = new Map();
    if (this.mode === 'mysql') {
      try {
        const hasFilter = Number(machineId) > 0;
        const sql = hasFilter
          ? `SELECT
               mm.machine_id,
               COUNT(*) AS pending_messages_count,
               MIN(mm.created_at) AS oldest_pending_at,
               MAX(mm.created_at) AS last_client_message_at,
               MAX(mm.id) AS last_client_message_id
             FROM machine_messages mm
             LEFT JOIN (
               SELECT machine_id, MAX(id) AS last_reply_id
               FROM machine_messages
               WHERE direction = 'SERVER_TO_CLIENT' AND machine_id = ?
               GROUP BY machine_id
             ) srv ON srv.machine_id = mm.machine_id
             WHERE mm.machine_id = ?
               AND mm.direction = 'CLIENT_TO_SERVER'
               AND mm.read_at IS NULL
               AND mm.id > COALESCE(srv.last_reply_id, 0)
             GROUP BY mm.machine_id`
          : `SELECT
               mm.machine_id,
               COUNT(*) AS pending_messages_count,
               MIN(mm.created_at) AS oldest_pending_at,
               MAX(mm.created_at) AS last_client_message_at,
               MAX(mm.id) AS last_client_message_id
             FROM machine_messages mm
             LEFT JOIN (
               SELECT machine_id, MAX(id) AS last_reply_id
               FROM machine_messages
               WHERE direction = 'SERVER_TO_CLIENT'
               GROUP BY machine_id
             ) srv ON srv.machine_id = mm.machine_id
             WHERE mm.direction = 'CLIENT_TO_SERVER'
               AND mm.read_at IS NULL
               AND mm.id > COALESCE(srv.last_reply_id, 0)
             GROUP BY mm.machine_id`;
        const params = hasFilter ? [Number(machineId), Number(machineId)] : [];
        const [rows] = await this.pool.execute(sql, params);
        for (const r of rows) {
          stats.set(Number(r.machine_id), {
            pending_messages_count: Number(r.pending_messages_count || 0),
            oldest_pending_at: r.oldest_pending_at || null,
            last_client_message_at: r.last_client_message_at || null,
            last_client_message_id: r.last_client_message_id ? Number(r.last_client_message_id) : null,
          });
        }
      } catch {
        // Fallback seguro caso a tabela ainda esteja sendo inicializada
      }
      return stats;
    }

    const lastReplyByMachine = new Map();
    for (const msg of this.machineMessages) {
      if (machineId && Number(msg.machine_id) !== Number(machineId)) continue;
      if (msg.direction === 'SERVER_TO_CLIENT') {
        const mid = Number(msg.machine_id);
        const prev = lastReplyByMachine.get(mid) || 0;
        if (Number(msg.id) > prev) lastReplyByMachine.set(mid, Number(msg.id));
      }
    }

    for (const msg of this.machineMessages) {
      if (machineId && Number(msg.machine_id) !== Number(machineId)) continue;
      if (msg.direction !== 'CLIENT_TO_SERVER') continue;
      if (msg.read_at) continue;
      const mid = Number(msg.machine_id);
      const lastReplyId = lastReplyByMachine.get(mid) || 0;
      if (Number(msg.id) <= lastReplyId) continue;
      const cur = stats.get(mid) || {
        pending_messages_count: 0,
        oldest_pending_at: null,
        last_client_message_at: null,
        last_client_message_id: null,
      };
      cur.pending_messages_count += 1;
      if (
        !cur.oldest_pending_at ||
        (msg.created_at && Date.parse(msg.created_at) < Date.parse(cur.oldest_pending_at))
      ) {
        cur.oldest_pending_at = msg.created_at || cur.oldest_pending_at;
      }
      if (!cur.last_client_message_id || Number(msg.id) > cur.last_client_message_id) {
        cur.last_client_message_id = Number(msg.id);
        cur.last_client_message_at = msg.created_at || null;
      }
      stats.set(mid, cur);
    }
    return stats;
  }

  async findMachineById(machineId) {
    const id = Number(machineId);
    const pendingMap = await this.getPendingMessageStatsMap(id);
    const pendingMeta = pendingMap.get(id) || {
      pending_messages_count: 0,
      last_client_message_at: null,
      last_client_message_id: null,
    };
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        `SELECT m.*, u.name AS unit_name, u.code AS unit_code, u.unit_type,
                s.name AS sector_name, s.code AS sector_code
         FROM machines m
         JOIN health_units u ON u.id = m.unit_id
         JOIN sectors s ON s.id = m.sector_id
         WHERE m.id = ? LIMIT 1`,
        [id]
      );
      return rows[0]
        ? { ...rows[0], ...pendingMeta, inferred_chassis: inferChassisType(rows[0]) }
        : null;
    }
    const machine = this.machines.find((m) => m.id === id);
    if (!machine) return null;
    const unit = this.units.find((u) => u.id === machine.unit_id);
    const sector = this.sectors.find((s) => s.id === machine.sector_id);
    return {
      ...machine,
      ...pendingMeta,
      inferred_chassis: inferChassisType(machine),
      unit_name: unit?.name || 'Unidade',
      unit_code: unit?.code || 'UNI',
      unit_type: unit?.unit_type || 'USF',
      sector_name: sector?.name || 'Setor',
      sector_code: sector?.code || 'SET',
    };
  }

  async listUnitsWithSummary() {
    await this.markStaleMachinesOffline(env.offlineThresholdSeconds);
    const pendingMap = await this.getPendingMessageStatsMap();
    const nowMs = Date.now();
    const buildSummary = (unitMachines) => {
      let offline24h = 0;
      let pendingMessages = 0;
      for (const m of unitMachines) {
        if (m.health_status === 'OFFLINE' && m.last_seen_at) {
          const seenMs = Date.parse(m.last_seen_at);
          if (Number.isFinite(seenMs) && (nowMs - seenMs) / 1000 >= 86400) {
            offline24h += 1;
          }
        }
        const pMeta = pendingMap.get(Number(m.id));
        if (pMeta && pMeta.pending_messages_count > 0) {
          pendingMessages += pMeta.pending_messages_count;
        }
      }
      return {
        total: unitMachines.length,
        NORMAL: unitMachines.filter((m) => m.health_status === 'NORMAL').length,
        WARNING: unitMachines.filter((m) => m.health_status === 'WARNING').length,
        CRITICAL: unitMachines.filter((m) => m.health_status === 'CRITICAL').length,
        OFFLINE: unitMachines.filter((m) => m.health_status === 'OFFLINE').length,
        OFFLINE_24H: offline24h,
        pending_messages: pendingMessages,
      };
    };

    const normalizeSectorList = (list) =>
      list
        .map((s) => ({ ...s, floor_level: normalizeFloorLevel(s.floor_level) }))
        .sort((a, b) => a.floor_level - b.floor_level || Number(a.id) - Number(b.id));

    if (this.mode === 'mysql') {
      const [units] = await this.pool.query(
        'SELECT * FROM health_units WHERE is_active = 1 ORDER BY id ASC'
      );
      const [sectors] = await this.pool.query('SELECT * FROM sectors ORDER BY id ASC');
      const [machines] = await this.pool.query(
        'SELECT id, unit_id, health_status, last_seen_at FROM machines WHERE COALESCE(is_revoked, 0) = 0'
      );

      return units.map((u) => {
        const unitMachines = machines.filter((m) => m.unit_id === u.id);
        return {
          ...u,
          neighborhood: sanitizeNeighborhood(u.neighborhood),
          sectors: normalizeSectorList(sectors.filter((s) => s.unit_id === u.id)),
          summary: buildSummary(unitMachines),
        };
      });
    }

    return this.units.map((u) => {
      const unitMachines = this.machines.filter((m) => m.unit_id === u.id && !Number(m.is_revoked));
      return {
        ...u,
        neighborhood: sanitizeNeighborhood(u.neighborhood),
        sectors: normalizeSectorList(this.sectors.filter((s) => s.unit_id === u.id)),
        summary: buildSummary(unitMachines),
      };
    });
  }

  async listMachines({ unitId, sectorId, status } = {}) {
    await this.markStaleMachinesOffline(env.offlineThresholdSeconds);
    const pendingMap = await this.getPendingMessageStatsMap();
    const attachPending = (row) => {
      const meta = pendingMap.get(Number(row.id)) || {
        pending_messages_count: 0,
        last_client_message_at: null,
        last_client_message_id: null,
      };
      return { ...row, ...meta, inferred_chassis: inferChassisType(row) };
    };
    if (this.mode === 'mysql') {
      let sql = `
        SELECT m.*, u.name AS unit_name, u.code AS unit_code, u.unit_type,
               COALESCE(u.neighborhood, '') AS unit_neighborhood,
               s.name AS sector_name, s.code AS sector_code
        FROM machines m
        JOIN health_units u ON u.id = m.unit_id
        JOIN sectors s ON s.id = m.sector_id
        WHERE 1=1
      `;
      const params = [];
      if (unitId) {
        sql += ' AND m.unit_id = ?';
        params.push(Number(unitId));
      }
      if (sectorId) {
        sql += ' AND m.sector_id = ?';
        params.push(Number(sectorId));
      }
      if (status) {
        sql += ' AND m.health_status = ?';
        params.push(String(status));
      }
      sql += ' ORDER BY m.id ASC';
      const [rows] = await this.pool.execute(sql, params);
      return rows.map(({ agent_token_hash, ...safe }) => attachPending(safe));
    }

    return this.machines
      .filter((m) => {
        if (unitId && m.unit_id !== Number(unitId)) return false;
        if (sectorId && m.sector_id !== Number(sectorId)) return false;
        if (status && m.health_status !== String(status)) return false;
        return true;
      })
      .map((m) => {
        const unit = this.units.find((u) => u.id === m.unit_id);
        const sector = this.sectors.find((s) => s.id === m.sector_id);
        const { agent_token_hash, ...safe } = m;
        return attachPending({
          ...safe,
          unit_name: unit?.name || 'Unidade',
          unit_code: unit?.code || 'UNI',
          unit_type: unit?.unit_type || 'USF',
          unit_neighborhood: sanitizeNeighborhood(unit?.neighborhood),
          sector_name: sector?.name || 'Setor',
          sector_code: sector?.code || 'SET',
        });
      });
  }

  async upsertHeartbeat({
    agentUuid,
    agentVersion,
    inventory = {},
    metrics = {},
    healthStatus,
    loggedUser,
    loggedUserDisplay,
  }) {
    const nowIso = new Date().toISOString();
    let machine = await this.findMachineByAgentUuid(agentUuid);

    if (!machine) {
      throw new Error(`Agente '${agentUuid}' não provisionado.`);
    }

    const incomingRamMb =
      inventory.ram_total_mb ||
      (inventory.ram_total_gb ? Math.round(Number(inventory.ram_total_gb) * 1024) : 0);

    const incomingIdentity = computeHardwareIdentity(inventory);
    let identity = computeHardwareIdentity({
      serial_number: incomingIdentity.serial_number || normalizeSerial(machine.serial_number),
      mac_address: incomingIdentity.mac_address || normalizeMac(machine.mac_address),
      smbios_uuid: incomingIdentity.smbios_uuid || normalizeSmbiosUuid(machine.smbios_uuid),
    });
    if (identity.hardware_key && identity.hardware_key !== machine.hardware_key) {
      const holder = await this.findMachineByHardwareKey(identity.hardware_key);
      if (holder && Number(holder.id) !== Number(machine.id)) {
        await this.recordAuditLog({
          machineId: machine.id,
          actionType: 'HARDWARE_KEY_CONFLICT',
          ipAddress: '0.0.0.0',
          details: { agentUuid, conflictingMachineId: holder.id },
        });
        identity = {
          serial_number: normalizeSerial(machine.serial_number),
          mac_address: normalizeMac(machine.mac_address),
          smbios_uuid: normalizeSmbiosUuid(machine.smbios_uuid),
          hardware_key: machine.hardware_key || null,
          identity_confidence: machine.identity_confidence || 'LOW',
        };
      }
    }

    const updatedFields = {
      hostname: inventory.hostname || machine.hostname,
      manufacturer: inventory.manufacturer || machine.manufacturer,
      model: inventory.model || machine.model,
      serial_number: identity.serial_number,
      mac_address: identity.mac_address,
      smbios_uuid: identity.smbios_uuid,
      hardware_key: identity.hardware_key,
      identity_confidence: identity.identity_confidence,
      cpu_cores: toSmallInt(inventory.cpu_cores, 255) ?? machine.cpu_cores ?? null,
      cpu_threads: toSmallInt(inventory.cpu_threads, 65535) ?? machine.cpu_threads ?? null,
      chassis_type:
        (normalizeChassisType(inventory.chassis_type) &&
        normalizeChassisType(inventory.chassis_type) !== 'UNKNOWN'
          ? normalizeChassisType(inventory.chassis_type)
          : null) ??
        machine.chassis_type ??
        null,
      gpu_model: inventory.gpu_model
        ? String(inventory.gpu_model).trim().slice(0, 120)
        : machine.gpu_model ?? null,
      monitor_count:
        inventory.monitor_count !== undefined && inventory.monitor_count !== null && !Number.isNaN(Number(inventory.monitor_count))
          ? Math.max(0, Math.min(8, Math.round(Number(inventory.monitor_count))))
          : machine.monitor_count ?? null,
      power_plan:
        normalizePowerPlan(inventory.power_plan || metrics.power_plan) ?? machine.power_plan ?? null,
      battery_present:
        inventory.battery_present !== undefined
          ? inventory.battery_present
            ? 1
            : 0
          : metrics.battery_present !== undefined
            ? metrics.battery_present
              ? 1
              : 0
            : Number(machine.battery_present || 0),
      battery_on_ac:
        metrics.battery_on_ac !== undefined
          ? metrics.battery_on_ac
            ? 1
            : 0
          : machine.battery_on_ac !== undefined && machine.battery_on_ac !== null
            ? Number(machine.battery_on_ac)
            : 1,
      battery_discharge_mw:
        metrics.battery_discharge_mw !== undefined &&
        metrics.battery_discharge_mw !== null &&
        !Number.isNaN(Number(metrics.battery_discharge_mw))
          ? Math.max(0, Math.min(500000, Math.round(Number(metrics.battery_discharge_mw))))
          : machine.battery_discharge_mw ?? null,
      inventory_collected_at:
        toMysqlDatetime(inventory.inventory_collected_at) ?? machine.inventory_collected_at ?? null,
      ip_address: inventory.ip_address || machine.ip_address,
      cpu_model: inventory.cpu_model || inventory.processor || machine.cpu_model,
      ram_total_mb: Number(incomingRamMb || machine.ram_total_mb),
      disk_type: inventory.disk_type || machine.disk_type,
      disk_total_gb: Math.round(Number(inventory.disk_total_gb || machine.disk_total_gb)),
      os_version: inventory.os_version || inventory.os_name || machine.os_version,
      agent_version: agentVersion || machine.agent_version,
      health_status: healthStatus,
      cpu_usage_pct: Number(metrics.cpu_usage_pct ?? machine.cpu_usage_pct),
      ram_usage_pct: Number(metrics.ram_usage_pct ?? machine.ram_usage_pct),
      disk_usage_pct: Number(metrics.disk_usage_pct ?? machine.disk_usage_pct),
      temperature_c: Number(metrics.temperature_c ?? machine.temperature_c),
      uptime_seconds: Number(metrics.uptime_seconds ?? machine.uptime_seconds),
      idle_seconds: Math.max(
        0,
        Number(metrics.idle_seconds ?? machine.idle_seconds ?? 0)
      ),
      logged_user:
        loggedUser !== undefined ? loggedUser : machine.logged_user ?? null,
      logged_user_display:
        loggedUser === null
          ? null
          : loggedUserDisplay !== undefined
            ? loggedUserDisplay
            : loggedUser !== undefined && loggedUser !== (machine.logged_user ?? null)
              ? null
              : machine.logged_user_display ?? null,
      spooler_running:
        metrics.spooler_running === undefined
          ? machine.spooler_running
          : metrics.spooler_running
            ? 1
            : 0,
      last_seen_at: nowIso,
      updated_at: nowIso,
    };

    const inventoryDiff = diffInventory(machine, updatedFields);

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE machines SET
          smbios_uuid=?, hardware_key=?, identity_confidence=?, cpu_cores=?, cpu_threads=?,
          chassis_type=?, gpu_model=?, monitor_count=?, power_plan=?, battery_present=?, battery_on_ac=?, battery_discharge_mw=?,
          inventory_collected_at=?,
          hostname=?, manufacturer=?, model=?, serial_number=?, mac_address=?, ip_address=?,
          cpu_model=?, ram_total_mb=?, disk_type=?, disk_total_gb=?, os_version=?, agent_version=?,
          health_status=?, cpu_usage_pct=?, ram_usage_pct=?, disk_usage_pct=?, temperature_c=?,
          uptime_seconds=?, idle_seconds=?, logged_user=?, logged_user_display=?, spooler_running=?, last_seen_at=NOW()
        WHERE id=?`,
        [
          updatedFields.smbios_uuid,
          updatedFields.hardware_key,
          updatedFields.identity_confidence,
          updatedFields.cpu_cores,
          updatedFields.cpu_threads,
          updatedFields.chassis_type,
          updatedFields.gpu_model,
          updatedFields.monitor_count,
          updatedFields.power_plan,
          updatedFields.battery_present,
          updatedFields.battery_on_ac,
          updatedFields.battery_discharge_mw,
          updatedFields.inventory_collected_at,
          updatedFields.hostname,
          updatedFields.manufacturer,
          updatedFields.model,
          updatedFields.serial_number,
          updatedFields.mac_address,
          updatedFields.ip_address,
          updatedFields.cpu_model,
          updatedFields.ram_total_mb,
          updatedFields.disk_type,
          updatedFields.disk_total_gb,
          updatedFields.os_version,
          updatedFields.agent_version,
          updatedFields.health_status,
          updatedFields.cpu_usage_pct,
          updatedFields.ram_usage_pct,
          updatedFields.disk_usage_pct,
          updatedFields.temperature_c,
          updatedFields.uptime_seconds,
          updatedFields.idle_seconds,
          updatedFields.logged_user,
          updatedFields.logged_user_display,
          updatedFields.spooler_running,
          machine.id,
        ]
      );
      await this.pool.execute(
        `INSERT INTO telemetry_history
          (machine_id, cpu_usage_pct, ram_usage_pct, disk_usage_pct, temperature_c, uptime_seconds, spooler_running, health_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          machine.id,
          updatedFields.cpu_usage_pct,
          updatedFields.ram_usage_pct,
          updatedFields.disk_usage_pct,
          updatedFields.temperature_c,
          updatedFields.uptime_seconds,
          updatedFields.spooler_running,
          updatedFields.health_status,
        ]
      );
    } else {
      Object.assign(machine, updatedFields);
      this.telemetryHistory.push({
        id: this.telemetryHistory.length + 1,
        machine_id: machine.id,
        cpu_usage_pct: updatedFields.cpu_usage_pct,
        ram_usage_pct: updatedFields.ram_usage_pct,
        disk_usage_pct: updatedFields.disk_usage_pct,
        temperature_c: updatedFields.temperature_c,
        uptime_seconds: updatedFields.uptime_seconds,
        spooler_running: updatedFields.spooler_running,
        health_status: updatedFields.health_status,
        recorded_at: nowIso,
      });
      if (this.telemetryHistory.length > 1000) {
        this.telemetryHistory.shift();
      }
    }

    await this.recordInventoryChanges(machine.id, inventoryDiff);
    if (inventoryDiff.length > 0) {
      this.lastInventoryChangesByMachine.set(Number(machine.id), inventoryDiff);
    } else {
      this.lastInventoryChangesByMachine.delete(Number(machine.id));
    }
    this._invalidateMachineUuidCache(machine.agent_uuid);
    this._invalidateUnitProbeBundleCache(machine.unit_id);
    if (updatedFields.unit_id && Number(updatedFields.unit_id) !== Number(machine.unit_id)) {
      this._invalidateUnitProbeBundleCache(updatedFields.unit_id);
    }
    return this.findMachineById(machine.id);
  }

  async findOrCreateActiveAlert({ machineId, severity, metricName, message }) {
    const incidentKey = `inc_${machineId}_${metricName}_${severity}`;

    if (this.mode === 'mysql') {
      const [existing] = await this.pool.execute(
        `SELECT * FROM alerts WHERE machine_id = ? AND metric_name = ? AND status IN ('OPEN', 'ACKNOWLEDGED') LIMIT 1`,
        [machineId, metricName]
      );
      if (existing.length > 0) {
        if (metricName === 'INACTIVITY_24H') {
          this._activeInactivityAlertMachines?.add(Number(machineId));
        }
        return { alert: existing[0], isNew: false };
      }
      const uniqueKey = `${incidentKey}_${Date.now()}`;
      const [result] = await this.pool.execute(
        `INSERT INTO alerts (incident_key, machine_id, severity, metric_name, message, status, n8n_notified)
         VALUES (?, ?, ?, ?, ?, 'OPEN', 0)`,
        [uniqueKey, machineId, severity, metricName, message]
      );
      const [created] = await this.pool.execute('SELECT * FROM alerts WHERE id = ?', [
        result.insertId,
      ]);
      if (metricName === 'INACTIVITY_24H') {
        this._activeInactivityAlertMachines?.add(Number(machineId));
      }
      return { alert: created[0], isNew: true };
    }

    const existing = this.alerts.find(
      (a) =>
        a.machine_id === Number(machineId) &&
        a.metric_name === metricName &&
        (a.status === 'OPEN' || a.status === 'ACKNOWLEDGED')
    );
    if (existing) {
      return { alert: existing, isNew: false };
    }

    const alert = {
      id: this.alerts.length + 1,
      incident_key: `${incidentKey}_${Date.now()}`,
      machine_id: Number(machineId),
      severity,
      metric_name: metricName,
      message,
      status: 'OPEN',
      n8n_notified: 0,
      external_ticket_id: null,
      triggered_at: new Date().toISOString(),
      resolved_at: null,
    };
    this.alerts.unshift(alert);
    return { alert, isNew: true };
  }

  async markAlertNotified(alertId, externalTicketId) {
    if (this.mode === 'mysql') {
      await this.pool.execute(
        'UPDATE alerts SET n8n_notified = 1, external_ticket_id = ? WHERE id = ?',
        [externalTicketId, alertId]
      );
      return;
    }
    const alert = this.alerts.find((a) => a.id === Number(alertId));
    if (alert) {
      alert.n8n_notified = 1;
      alert.external_ticket_id = externalTicketId;
    }
  }

  async resolveMachineAlertsIfHealthy(machineId) {
    const nowIso = new Date().toISOString();
    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE alerts SET status = 'RESOLVED', resolved_at = NOW()
          WHERE machine_id = ?
            AND metric_name NOT IN ('INACTIVITY_24H', 'HARDWARE_CHANGE')
            AND status IN ('OPEN', 'ACKNOWLEDGED')`,
        [machineId]
      );
      return;
    }
    for (const a of this.alerts) {
      if (
        a.machine_id === Number(machineId) &&
        a.metric_name !== 'INACTIVITY_24H' &&
        a.metric_name !== 'HARDWARE_CHANGE' &&
        a.status !== 'RESOLVED'
      ) {
        a.status = 'RESOLVED';
        a.resolved_at = nowIso;
      }
    }
  }

  async resolveMachineAlertByMetric(machineId, metricName) {
    const nowIso = new Date().toISOString();
    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE alerts SET status = 'RESOLVED', resolved_at = NOW()
          WHERE machine_id = ? AND metric_name = ? AND status IN ('OPEN', 'ACKNOWLEDGED')`,
        [Number(machineId), String(metricName)]
      );
      if (metricName === 'INACTIVITY_24H') {
        this._activeInactivityAlertMachines?.delete(Number(machineId));
      }
      return;
    }
    for (const a of this.alerts) {
      if (
        a.machine_id === Number(machineId) &&
        a.metric_name === String(metricName) &&
        a.status !== 'RESOLVED'
      ) {
        a.status = 'RESOLVED';
        a.resolved_at = nowIso;
      }
    }
  }

  async evaluateMachineInactivityAlert(
    machine,
    thresholdSeconds = env.inactivityAlertSeconds
  ) {
    if (!machine || !machine.id) return { alert: null, isNew: false };
    const limitSec = Math.max(60, Number(thresholdSeconds || 86400));
    const isOffline = machine.health_status === 'OFFLINE';
    const lastSeenMs = machine.last_seen_at ? new Date(machine.last_seen_at).getTime() : 0;
    const offlineSec =
      lastSeenMs > 0 ? Math.max(0, Math.floor((Date.now() - lastSeenMs) / 1000)) : 0;
    const idleSec = Math.max(0, Math.floor(Number(machine.idle_seconds || 0)));

    const inactiveOffline = isOffline && offlineSec >= limitSec;
    const inactiveIdle = !isOffline && idleSec >= limitSec;

    if (!inactiveOffline && !inactiveIdle) {
      // Alertas só são resolvidos mediante confirmação explícita do operador.
      return { alert: null, isNew: false, resolved: false };
    }

    // Não reabre alerta INACTIVITY_24H que o operador resolveu manualmente nas últimas 24h.
    if (this.mode === 'mysql') {
      const [recentResolved] = await this.pool.execute(
        `SELECT id FROM alerts
          WHERE machine_id = ?
            AND metric_name = 'INACTIVITY_24H'
            AND status = 'RESOLVED'
            AND resolved_at >= DATE_SUB(NOW(), INTERVAL 24 HOUR)
          LIMIT 1`,
        [Number(machine.id)]
      );
      if (recentResolved.length > 0) {
        return { alert: null, isNew: false, resolved: false };
      }
    } else {
      const cutoffMs = Date.now() - 24 * 3600 * 1000;
      const recentlyResolved = this.alerts.some(
        (a) =>
          Number(a.machine_id) === Number(machine.id) &&
          a.metric_name === 'INACTIVITY_24H' &&
          a.status === 'RESOLVED' &&
          a.resolved_at &&
          Date.parse(a.resolved_at) >= cutoffMs
      );
      if (recentlyResolved) {
        return { alert: null, isNew: false, resolved: false };
      }
    }

    const totalSec = inactiveOffline ? offlineSec : idleSec;
    const totalHours = Math.floor(totalSec / 3600);
    const days = Math.floor(totalHours / 24);
    const remHours = totalHours % 24;
    const durationText =
      days > 0 ? (remHours > 0 ? `${days}d ${remHours}h` : `${days}d`) : `${totalHours}h`;

    const hostname = machine.hostname || `PC #${machine.id}`;
    const message = inactiveOffline
      ? `Estação ${hostname} inativa (desligada/sem comunicação) há ${durationText} (limite: 24h).`
      : `Estação ${hostname} inativa (sem interação de teclado/mouse) há ${durationText} (limite: 24h).`;

    const { alert, isNew } = await this.findOrCreateActiveAlert({
      machineId: machine.id,
      severity: 'WARNING',
      metricName: 'INACTIVITY_24H',
      message,
    });
    return { alert, isNew, machine };
  }

  async resolveAlertById(alertId, resolvedBy = null) {
    const id = Number(alertId);
    if (!Number.isInteger(id) || id <= 0) return null;

    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute('SELECT * FROM alerts WHERE id = ? LIMIT 1', [id]);
      if (!rows[0]) return null;
      if (rows[0].status !== 'RESOLVED') {
        await this.pool.execute(
          `UPDATE alerts SET status = 'RESOLVED', resolved_at = NOW() WHERE id = ?`,
          [id]
        );
      }
      if (rows[0].metric_name === 'INACTIVITY_24H') {
        this._activeInactivityAlertMachines?.delete(Number(rows[0].machine_id));
      }
      const [updated] = await this.pool.execute(
        `SELECT a.*, m.hostname, m.ip_address, m.unit_id, m.sector_id, u.name AS unit_name, s.name AS sector_name
           FROM alerts a
           JOIN machines m ON m.id = a.machine_id
           JOIN health_units u ON u.id = m.unit_id
           JOIN sectors s ON s.id = m.sector_id
          WHERE a.id = ? LIMIT 1`,
        [id]
      );
      return updated[0] || null;
    }

    const found = this.alerts.find((a) => Number(a.id) === id);
    if (!found) return null;
    if (found.status !== 'RESOLVED') {
      found.status = 'RESOLVED';
      found.resolved_at = new Date().toISOString();
      if (resolvedBy) found.resolved_by = String(resolvedBy).slice(0, 120);
    }
    const m = this.machines.find((x) => Number(x.id) === Number(found.machine_id));
    const u = this.units.find((x) => Number(x.id) === Number(m?.unit_id));
    const s = this.sectors.find((x) => Number(x.id) === Number(m?.sector_id));
    return {
      ...found,
      unit_id: m?.unit_id || null,
      sector_id: m?.sector_id || null,
      hostname: m?.hostname || 'N/A',
      ip_address: m?.ip_address || '0.0.0.0',
      unit_name: u?.name || 'Unidade',
      sector_name: s?.name || 'Setor',
    };
  }

  async resolveAlertsForMachine(machineId, { resolvedBy = null, recordInactivityAck = false } = {}) {
    const mid = Number(machineId);
    if (!Number.isInteger(mid) || mid <= 0) return { resolvedIds: [], alerts: [] };

    if (this.mode === 'mysql') {
      const [openRows] = await this.pool.execute(
        `SELECT id, metric_name FROM alerts WHERE machine_id = ? AND status IN ('OPEN', 'ACKNOWLEDGED')`,
        [mid]
      );
      const resolvedIds = openRows.map((r) => Number(r.id));
      const hadInactivity = openRows.some((r) => r.metric_name === 'INACTIVITY_24H');

      if (resolvedIds.length > 0) {
        await this.pool.execute(
          `UPDATE alerts SET status = 'RESOLVED', resolved_at = NOW()
            WHERE machine_id = ? AND status IN ('OPEN', 'ACKNOWLEDGED')`,
          [mid]
        );
      }

      if (recordInactivityAck && !hadInactivity) {
        const machine = await this.findMachineById(mid);
        if (machine) {
          const uniqueKey = `inc_${mid}_INACTIVITY_24H_ACK_${Date.now()}`;
          const hostname = machine.hostname || `PC #${mid}`;
          const [ins] = await this.pool.execute(
            `INSERT INTO alerts (incident_key, machine_id, severity, metric_name, message, status, n8n_notified, resolved_at)
             VALUES (?, ?, 'WARNING', 'INACTIVITY_24H', ?, 'RESOLVED', 1, NOW())`,
            [
              uniqueKey,
              mid,
              `Estação ${hostname} inativa (>24h) — confirmado como resolvido.`,
            ]
          );
          resolvedIds.push(Number(ins.insertId));
        }
      }

      this._activeInactivityAlertMachines?.delete(mid);
      if (resolvedIds.length === 0) return { resolvedIds: [], alerts: [] };

      const placeholders = resolvedIds.map(() => '?').join(',');
      const [updated] = await this.pool.execute(
        `SELECT a.*, m.hostname, m.ip_address, m.unit_id, m.sector_id, u.name AS unit_name, s.name AS sector_name
           FROM alerts a
           JOIN machines m ON m.id = a.machine_id
           JOIN health_units u ON u.id = m.unit_id
           JOIN sectors s ON s.id = m.sector_id
          WHERE a.id IN (${placeholders})`,
        resolvedIds
      );
      return { resolvedIds, alerts: updated };
    }

    const nowIso = new Date().toISOString();
    const resolvedIds = [];
    let hadInactivity = false;
    for (const a of this.alerts) {
      if (Number(a.machine_id) === mid && a.status !== 'RESOLVED') {
        a.status = 'RESOLVED';
        a.resolved_at = nowIso;
        if (resolvedBy) a.resolved_by = String(resolvedBy).slice(0, 120);
        resolvedIds.push(Number(a.id));
        if (a.metric_name === 'INACTIVITY_24H') hadInactivity = true;
      }
    }
    const m = this.machines.find((x) => Number(x.id) === mid);
    const u = this.units.find((x) => Number(x.id) === Number(m?.unit_id));
    const s = this.sectors.find((x) => Number(x.id) === Number(m?.sector_id));

    if (recordInactivityAck && !hadInactivity && m) {
      const ackAlert = {
        id: this.alerts.length + 1,
        incident_key: `inc_${mid}_INACTIVITY_24H_ACK_${Date.now()}`,
        machine_id: mid,
        severity: 'WARNING',
        metric_name: 'INACTIVITY_24H',
        message: `Estação ${m.hostname || `PC #${mid}`} inativa (>24h) — confirmado como resolvido.`,
        status: 'RESOLVED',
        n8n_notified: 1,
        external_ticket_id: null,
        triggered_at: nowIso,
        resolved_at: nowIso,
      };
      this.alerts.unshift(ackAlert);
      resolvedIds.push(Number(ackAlert.id));
    }

    const enriched = this.alerts
      .filter((a) => resolvedIds.includes(Number(a.id)))
      .map((a) => ({
        ...a,
        unit_id: m?.unit_id || null,
        sector_id: m?.sector_id || null,
        hostname: m?.hostname || 'N/A',
        ip_address: m?.ip_address || '0.0.0.0',
        unit_name: u?.name || 'Unidade',
        sector_name: s?.name || 'Setor',
      }));
    return { resolvedIds, alerts: enriched };
  }

  async checkInactiveMachinesAndAlert(thresholdSeconds = env.inactivityAlertSeconds) {
    const allMachines = await this.listMachines();
    const newlyTriggered = [];
    for (const m of allMachines) {
      const outcome = await this.evaluateMachineInactivityAlert(m, thresholdSeconds);
      if (outcome.isNew && outcome.alert) {
        newlyTriggered.push({ alert: outcome.alert, machine: m });
      }
    }
    return newlyTriggered;
  }

  async getMachineDiagnostics(machineId) {
    const machine = await this.findMachineById(machineId);
    if (!machine) return null;
    const { agent_token_hash, ...safeMachine } = machine;

    if (this.mode === 'mysql') {
      const [[telemetry], [alerts], [tasks]] = await Promise.all([
        this.pool.execute(
          'SELECT * FROM telemetry_history WHERE machine_id = ? ORDER BY recorded_at DESC LIMIT 25',
          [machine.id]
        ),
        this.pool.execute(
          'SELECT * FROM alerts WHERE machine_id = ? ORDER BY triggered_at DESC LIMIT 20',
          [machine.id]
        ),
        this.pool.execute(
          'SELECT * FROM remote_tasks WHERE machine_id = ? ORDER BY issued_at DESC LIMIT 20',
          [machine.id]
        ),
      ]);
      return { machine: safeMachine, telemetry, alerts, tasks };
    }

    const telemetry = this.telemetryHistory
      .filter((t) => t.machine_id === machine.id)
      .slice(-25)
      .reverse();
    const alerts = this.alerts.filter((a) => a.machine_id === machine.id).slice(0, 20);
    const tasks = this.remoteTasks.filter((t) => t.machine_id === machine.id).slice(0, 20);
    return { machine: safeMachine, telemetry, alerts, tasks };
  }

  async createRemoteTask({
    taskId,
    machineId,
    requestedByUserId,
    taskCode,
    parameters,
    reason,
    status = 'DISPATCHED',
    expiresAt,
  }) {
    const nowIso = new Date().toISOString();
    const record = {
      task_id: taskId,
      machine_id: Number(machineId),
      requested_by_user_id: Number(requestedByUserId),
      task_code: taskCode,
      parameters_json: parameters,
      reason,
      status,
      exit_code: null,
      output_summary: null,
      issued_at: nowIso,
      expires_at: expiresAt,
      completed_at: null,
    };

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO remote_tasks
          (task_id, machine_id, requested_by_user_id, task_code, parameters_json, reason, status, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          record.task_id,
          record.machine_id,
          record.requested_by_user_id,
          record.task_code,
          JSON.stringify(record.parameters_json || {}),
          record.reason,
          record.status,
          new Date(expiresAt),
        ]
      );
      return record;
    }

    this.remoteTasks.unshift(record);
    return record;
  }

  async findRemoteTaskById(taskId) {
    if (!taskId) return null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM remote_tasks WHERE task_id = ? LIMIT 1',
        [String(taskId)]
      );
      return rows[0] || null;
    }
    return this.remoteTasks.find((t) => t.task_id === String(taskId)) || null;
  }

  async expireStaleRemoteTasks() {
    const nowMs = Date.now();
    const expired = [];

    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        `SELECT task_id FROM remote_tasks
          WHERE status IN ('PENDING', 'DISPATCHED') AND expires_at < NOW()`
      );
      for (const row of rows) {
        const updated = await this.completeRemoteTask({
          taskId: row.task_id,
          status: 'EXPIRED',
          exitCode: 408,
          outputSummary: 'Tarefa expirada sem confirmação do Agente Windows dentro do TTL.',
        });
        if (updated) expired.push(updated);
      }
      return expired;
    }

    for (const t of this.remoteTasks) {
      if (
        (t.status === 'PENDING' || t.status === 'DISPATCHED') &&
        t.expires_at &&
        new Date(t.expires_at).getTime() < nowMs
      ) {
        t.status = 'EXPIRED';
        t.exit_code = 408;
        t.output_summary = 'Tarefa expirada sem confirmação do Agente Windows dentro do TTL.';
        t.completed_at = new Date().toISOString();
        expired.push(t);
      }
    }
    return expired;
  }

  async createMachineMessage({
    machineId,
    agentUuid,
    direction,
    sender,
    message,
    deliveredToAgent = false,
    readByUserId = null,
  }) {
    const cleanDir = direction === 'SERVER_TO_CLIENT' ? 'SERVER_TO_CLIENT' : 'CLIENT_TO_SERVER';
    const cleanSender = String(sender || 'Sistema').trim().slice(0, 100);
    const cleanMessage = String(message || '').trim().slice(0, 500);
    const deliveredFlag = deliveredToAgent ? 1 : 0;
    const numericMachineId = Number(machineId);
    const numericReaderId = readByUserId ? Number(readByUserId) : null;

    if (this.mode === 'mysql') {
      const [result] = await this.pool.execute(
        `INSERT INTO machine_messages
          (machine_id, agent_uuid, direction, sender, message, delivered_to_agent)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [numericMachineId, String(agentUuid), cleanDir, cleanSender, cleanMessage, deliveredFlag]
      );
      if (cleanDir === 'SERVER_TO_CLIENT') {
        if (!deliveredFlag && agentUuid) {
          this._pendingServerMsgAgents?.add(String(agentUuid).trim());
        }
        try {
          await this.pool.execute(
            `UPDATE machine_messages
                SET read_at = NOW(), read_by_user_id = ?
              WHERE machine_id = ?
                AND direction = 'CLIENT_TO_SERVER'
                AND read_at IS NULL`,
            [numericReaderId, numericMachineId]
          );
        } catch {
          // Coluna read_at pode estar em migracao
        }
      }
      const [rows] = await this.pool.execute(
        'SELECT * FROM machine_messages WHERE id = ? LIMIT 1',
        [result.insertId]
      );
      return rows[0];
    }

    const nowIso = new Date().toISOString();
    const nextId =
      this.machineMessages.length > 0
        ? Math.max(...this.machineMessages.map((m) => Number(m.id) || 0)) + 1
        : 1;
    const entry = {
      id: nextId,
      machine_id: numericMachineId,
      agent_uuid: String(agentUuid),
      direction: cleanDir,
      sender: cleanSender,
      message: cleanMessage,
      delivered_to_agent: deliveredFlag,
      read_at: null,
      read_by_user_id: null,
      created_at: nowIso,
    };
    if (cleanDir === 'SERVER_TO_CLIENT') {
      for (const m of this.machineMessages) {
        if (
          Number(m.machine_id) === numericMachineId &&
          m.direction === 'CLIENT_TO_SERVER' &&
          !m.read_at
        ) {
          m.read_at = nowIso;
          m.read_by_user_id = numericReaderId;
        }
      }
    }
    this.machineMessages.push(entry);
    if (this.machineMessages.length > 2000) {
      this.machineMessages.shift();
    }
    return entry;
  }

  async acknowledgeMachineMessages(machineId, userId = null) {
    const id = Number(machineId);
    const readerId = userId ? Number(userId) : null;
    const nowIso = new Date().toISOString();

    if (this.mode === 'mysql') {
      const [[meta]] = await this.pool.execute(
        `SELECT MAX(id) AS last_message_id
           FROM machine_messages
          WHERE machine_id = ?
            AND direction = 'CLIENT_TO_SERVER'
            AND read_at IS NULL`,
        [id]
      );
      const [result] = await this.pool.execute(
        `UPDATE machine_messages
            SET read_at = NOW(), read_by_user_id = ?
          WHERE machine_id = ?
            AND direction = 'CLIENT_TO_SERVER'
            AND read_at IS NULL`,
        [readerId, id]
      );
      return {
        machine_id: id,
        acknowledged_count: Number(result.affectedRows || 0),
        last_message_id: meta?.last_message_id ? Number(meta.last_message_id) : null,
        read_at: nowIso,
        read_by_user_id: readerId,
      };
    }

    let acknowledgedCount = 0;
    let lastMessageId = null;
    for (const m of this.machineMessages) {
      if (Number(m.machine_id) === id && m.direction === 'CLIENT_TO_SERVER' && !m.read_at) {
        m.read_at = nowIso;
        m.read_by_user_id = readerId;
        acknowledgedCount += 1;
        if (!lastMessageId || Number(m.id) > lastMessageId) {
          lastMessageId = Number(m.id);
        }
      }
    }
    return {
      machine_id: id,
      acknowledged_count: acknowledgedCount,
      last_message_id: lastMessageId,
      read_at: nowIso,
      read_by_user_id: readerId,
    };
  }

  async listMessageConversations({
    filter = 'ALL',
    unitId = null,
    neighborhood = '',
    q = '',
    sort = 'RECENT',
    limit = 100,
  } = {}) {
    await this.markStaleMachinesOffline(env.offlineThresholdSeconds);
    const pendingMap = await this.getPendingMessageStatsMap();
    const safeLimit = Math.min(200, Math.max(1, Number(limit) || 100));
    const normFilter = String(filter || 'ALL').toUpperCase();
    const normSort = String(sort || 'RECENT').toUpperCase();
    const normUnitId = unitId ? Number(unitId) : null;
    const normNeighborhood = String(neighborhood || '').trim();
    const normQ = String(q || '')
      .trim()
      .slice(0, 80)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

    let rawConversations = [];
    const matchedMsgMachineIds = new Set();

    if (this.mode === 'mysql') {
      if (normQ) {
        const likePattern = `%${String(q || '').trim().slice(0, 80).toLowerCase()}%`;
        const [hitRows] = await this.pool.execute(
          `SELECT DISTINCT machine_id
             FROM machine_messages
            WHERE LOWER(message) LIKE ? OR LOWER(sender) LIKE ?`,
          [likePattern, likePattern]
        );
        for (const hr of hitRows) {
          matchedMsgMachineIds.add(Number(hr.machine_id));
        }
      }

      const [aggRows] = await this.pool.query(
        `SELECT
           mm.machine_id,
           COUNT(*) AS total_messages_count,
           MAX(mm.id) AS last_message_id,
           MAX(CASE WHEN mm.direction = 'CLIENT_TO_SERVER' THEN mm.id ELSE 0 END) AS last_client_message_id,
           m.hostname,
           m.ip_address,
           m.health_status,
           m.is_revoked,
           m.last_seen_at,
           m.idle_seconds,
           m.agent_version,
           m.cpu_usage_pct,
           m.ram_usage_pct,
           m.disk_usage_pct,
           m.temperature_c,
           m.spooler_running,
           m.unit_id,
           u.name AS unit_name,
           u.code AS unit_code,
           u.unit_type,
           COALESCE(u.neighborhood, '') AS unit_neighborhood,
           m.sector_id,
           s.name AS sector_name,
           s.code AS sector_code
         FROM machine_messages mm
         JOIN machines m ON m.id = mm.machine_id
         JOIN health_units u ON u.id = m.unit_id
         JOIN sectors s ON s.id = m.sector_id
         GROUP BY
           mm.machine_id,
           m.hostname, m.ip_address, m.health_status, m.is_revoked, m.last_seen_at,
           m.idle_seconds, m.agent_version, m.cpu_usage_pct, m.ram_usage_pct,
           m.disk_usage_pct, m.temperature_c, m.spooler_running,
           m.unit_id, u.name, u.code, u.unit_type, u.neighborhood,
           m.sector_id, s.name, s.code`
      );

      const lookupIds = new Set();
      for (const r of aggRows) {
        if (Number(r.last_message_id) > 0) lookupIds.add(Number(r.last_message_id));
        if (Number(r.last_client_message_id) > 0) lookupIds.add(Number(r.last_client_message_id));
      }

      const msgById = new Map();
      if (lookupIds.size > 0) {
        const idList = Array.from(lookupIds);
        const placeholders = idList.map(() => '?').join(',');
        const [msgRows] = await this.pool.query(
          `SELECT id, machine_id, direction, sender, message, delivered_to_agent, read_at, read_by_user_id, created_at
             FROM machine_messages
            WHERE id IN (${placeholders})`,
          idList
        );
        for (const row of msgRows) {
          msgById.set(Number(row.id), row);
        }
      }

      rawConversations = aggRows.map((r) => {
        const mid = Number(r.machine_id);
        const pendingMeta = pendingMap.get(mid) || {
          pending_messages_count: 0,
          oldest_pending_at: null,
          last_client_message_at: null,
          last_client_message_id: null,
        };
        const lastMsg = msgById.get(Number(r.last_message_id)) || null;
        const lastClientMsg = msgById.get(Number(r.last_client_message_id)) || null;
        return {
          machine_id: mid,
          hostname: r.hostname,
          ip_address: r.ip_address,
          health_status: r.health_status,
          is_revoked: Number(r.is_revoked || 0),
          last_seen_at: r.last_seen_at || null,
          idle_seconds: Number(r.idle_seconds || 0),
          agent_version: r.agent_version || null,
          cpu_usage_pct: Number(r.cpu_usage_pct || 0),
          ram_usage_pct: Number(r.ram_usage_pct || 0),
          disk_usage_pct: Number(r.disk_usage_pct || 0),
          temperature_c: r.temperature_c !== null && r.temperature_c !== undefined ? Number(r.temperature_c) : null,
          spooler_running: Number(r.spooler_running || 0),
          unit_id: Number(r.unit_id),
          unit_name: r.unit_name,
          unit_code: r.unit_code,
          unit_type: r.unit_type,
          unit_neighborhood: sanitizeNeighborhood(r.unit_neighborhood),
          sector_id: Number(r.sector_id),
          sector_name: r.sector_name,
          sector_code: r.sector_code,
          pending_messages_count: pendingMeta.pending_messages_count,
          oldest_pending_at: pendingMeta.oldest_pending_at,
          total_messages_count: Number(r.total_messages_count || 0),
          last_client_sender: lastClientMsg?.sender || null,
          last_message: lastMsg
            ? {
                id: Number(lastMsg.id),
                direction: lastMsg.direction,
                sender: lastMsg.sender,
                message: lastMsg.message,
                delivered_to_agent: Number(lastMsg.delivered_to_agent || 0),
                read_at: lastMsg.read_at || null,
                read_by_user_id: lastMsg.read_by_user_id ? Number(lastMsg.read_by_user_id) : null,
                created_at: lastMsg.created_at || null,
              }
            : null,
          last_activity_at: lastMsg?.created_at || null,
        };
      });
    } else {
      const grouped = new Map();
      const normalizeForHistory = (val) =>
        String(val || '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();
      for (const msg of this.machineMessages) {
        const mid = Number(msg.machine_id);
        let bucket = grouped.get(mid);
        if (!bucket) {
          bucket = { total: 0, lastMsg: null, lastClientMsg: null };
          grouped.set(mid, bucket);
        }
        bucket.total += 1;
        if (
          normQ &&
          (normalizeForHistory(msg.message).includes(normQ) ||
            normalizeForHistory(msg.sender).includes(normQ))
        ) {
          matchedMsgMachineIds.add(mid);
        }
        if (!bucket.lastMsg || Number(msg.id) > Number(bucket.lastMsg.id)) {
          bucket.lastMsg = msg;
        }
        if (
          msg.direction === 'CLIENT_TO_SERVER' &&
          (!bucket.lastClientMsg || Number(msg.id) > Number(bucket.lastClientMsg.id))
        ) {
          bucket.lastClientMsg = msg;
        }
      }

      for (const [mid, bucket] of grouped.entries()) {
        const machine = this.machines.find((m) => Number(m.id) === mid);
        if (!machine) continue;
        const unit = this.units.find((u) => Number(u.id) === Number(machine.unit_id));
        const sector = this.sectors.find((s) => Number(s.id) === Number(machine.sector_id));
        const pendingMeta = pendingMap.get(mid) || {
          pending_messages_count: 0,
          oldest_pending_at: null,
          last_client_message_at: null,
          last_client_message_id: null,
        };
        const lastMsg = bucket.lastMsg;
        rawConversations.push({
          machine_id: mid,
          hostname: machine.hostname,
          ip_address: machine.ip_address,
          health_status: machine.health_status,
          is_revoked: Number(machine.is_revoked || 0),
          last_seen_at: machine.last_seen_at || null,
          idle_seconds: Number(machine.idle_seconds || 0),
          agent_version: machine.agent_version || null,
          cpu_usage_pct: Number(machine.cpu_usage_pct || 0),
          ram_usage_pct: Number(machine.ram_usage_pct || 0),
          disk_usage_pct: Number(machine.disk_usage_pct || 0),
          temperature_c:
            machine.temperature_c !== null && machine.temperature_c !== undefined
              ? Number(machine.temperature_c)
              : null,
          spooler_running: Number(machine.spooler_running || 0),
          unit_id: Number(machine.unit_id),
          unit_name: unit?.name || 'Unidade',
          unit_code: unit?.code || 'UNI',
          unit_type: unit?.unit_type || 'USF',
          unit_neighborhood: sanitizeNeighborhood(unit?.neighborhood || ''),
          sector_id: Number(machine.sector_id),
          sector_name: sector?.name || 'Setor',
          sector_code: sector?.code || 'SET',
          pending_messages_count: pendingMeta.pending_messages_count,
          oldest_pending_at: pendingMeta.oldest_pending_at,
          total_messages_count: bucket.total,
          last_client_sender: bucket.lastClientMsg?.sender || null,
          last_message: lastMsg
            ? {
                id: Number(lastMsg.id),
                direction: lastMsg.direction,
                sender: lastMsg.sender,
                message: lastMsg.message,
                delivered_to_agent: Number(lastMsg.delivered_to_agent || 0),
                read_at: lastMsg.read_at || null,
                read_by_user_id: lastMsg.read_by_user_id ? Number(lastMsg.read_by_user_id) : null,
                created_at: lastMsg.created_at || null,
              }
            : null,
          last_activity_at: lastMsg?.created_at || null,
        });
      }
    }

    const summary = {
      total_conversations: rawConversations.length,
      pending_conversations: rawConversations.filter((c) => c.pending_messages_count > 0).length,
      pending_messages: rawConversations.reduce((acc, c) => acc + c.pending_messages_count, 0),
      answered_conversations: rawConversations.filter((c) => c.pending_messages_count === 0).length,
    };

    const normalizeSearch = (val) =>
      String(val || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    const filtered = rawConversations.filter((c) => {
      if (normFilter === 'PENDING' && c.pending_messages_count <= 0) return false;
      if (normFilter === 'ANSWERED' && c.pending_messages_count > 0) return false;
      if (normUnitId && Number(c.unit_id) !== normUnitId) return false;
      if (normNeighborhood) {
        if (normNeighborhood === '__NONE__') {
          if (c.unit_neighborhood) return false;
        } else if (normalizeSearch(c.unit_neighborhood) !== normalizeSearch(normNeighborhood)) {
          return false;
        }
      }
      if (normQ) {
        const haystack = normalizeSearch(
          [
            c.hostname,
            c.ip_address,
            c.unit_name,
            c.unit_code,
            c.unit_neighborhood,
            c.sector_name,
            c.sector_code,
            c.last_client_sender,
            c.last_message?.sender,
            c.last_message?.message,
          ].join(' ')
        );
        if (!haystack.includes(normQ) && !matchedMsgMachineIds.has(Number(c.machine_id))) {
          return false;
        }
      }
      return true;
    });

    const toMs = (val) => {
      const ms = Date.parse(val || '');
      return Number.isFinite(ms) ? ms : 0;
    };

    filtered.sort((a, b) => {
      const aPending = a.pending_messages_count > 0 ? 1 : 0;
      const bPending = b.pending_messages_count > 0 ? 1 : 0;
      if (aPending !== bPending) return bPending - aPending;
      if (aPending && normSort === 'OLDEST_PENDING') {
        const diff = toMs(a.oldest_pending_at || a.last_activity_at) - toMs(b.oldest_pending_at || b.last_activity_at);
        if (diff !== 0) return diff;
      }
      const timeDiff = toMs(b.last_activity_at) - toMs(a.last_activity_at);
      if (timeDiff !== 0) return timeDiff;
      return Number(b.last_message?.id || 0) - Number(a.last_message?.id || 0);
    });

    return {
      summary,
      conversations: filtered.slice(0, safeLimit),
    };
  }

  async listMachineMessages(machineId, limit = 100) {
    const safeLimit = Math.min(200, Math.max(1, Number(limit) || 100));
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query(
        `SELECT * FROM (
           SELECT * FROM machine_messages
            WHERE machine_id = ?
            ORDER BY created_at DESC, id DESC
            LIMIT ?
         ) sub ORDER BY created_at ASC, id ASC`,
        [Number(machineId), safeLimit]
      );
      return rows;
    }
    return this.machineMessages
      .filter((m) => m.machine_id === Number(machineId))
      .slice(-safeLimit);
  }

  async consumePendingAgentMessages(agentUuid) {
    const uuid = String(agentUuid || '').trim();
    if (!uuid) return [];
    if (this.mode === 'mysql') {
      await this._ensurePendingServerMsgSeeded();
      if (this._pendingServerMsgSeeded && !this._pendingServerMsgAgents.has(uuid)) {
        return [];
      }
      const [rows] = await this.pool.execute(
        `SELECT * FROM machine_messages
          WHERE agent_uuid = ? AND direction = 'SERVER_TO_CLIENT' AND delivered_to_agent = 0
          ORDER BY created_at ASC, id ASC`,
        [uuid]
      );
      if (rows.length > 0) {
        const ids = rows.map((r) => r.id);
        await this.pool.query(
          `UPDATE machine_messages SET delivered_to_agent = 1 WHERE id IN (${ids.map(() => '?').join(',')})`,
          ids
        );
      }
      this._pendingServerMsgAgents.delete(uuid);
      return rows;
    }

    const pending = this.machineMessages.filter(
      (m) =>
        m.agent_uuid === uuid &&
        m.direction === 'SERVER_TO_CLIENT' &&
        !m.delivered_to_agent
    );
    for (const m of pending) {
      m.delivered_to_agent = 1;
    }
    return pending;
  }

  async completeRemoteTask({ taskId, status, exitCode, outputSummary }) {
    const completedAt = new Date().toISOString();
    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE remote_tasks SET status = ?, exit_code = ?, output_summary = ?, completed_at = NOW() WHERE task_id = ?`,
        [status, exitCode, outputSummary, taskId]
      );
      const [rows] = await this.pool.execute(
        'SELECT * FROM remote_tasks WHERE task_id = ? LIMIT 1',
        [taskId]
      );
      return rows[0] || null;
    }

    const task = this.remoteTasks.find((t) => t.task_id === taskId);
    if (!task) return null;
    task.status = status;
    task.exit_code = exitCode;
    task.output_summary = outputSummary;
    task.completed_at = completedAt;
    return task;
  }

  setAuditListener(fn) {
    this.auditListener = typeof fn === 'function' ? fn : null;
  }

  async recordAuditLog(args = {}) {
    // Serializa gravacoes na cadeia HMAC-SHA-256 para evitar condicao de corrida em prev_hash/chain_seq
    const prev = this._auditWriteQueue || Promise.resolve();
    const task = prev.catch(() => {}).then(() => this._recordAuditLogSerialized(args));
    this._auditWriteQueue = task.catch(() => {});
    return task;
  }

  async _recordAuditLogSerialized({
    userId = null,
    actorName = null,
    actorEmail = null,
    actorRole = null,
    machineId = null,
    actionType,
    ipAddress,
    details = {},
  }) {
    const cleanAction = String(actionType || 'SYSTEM_EVENT').trim().slice(0, 64);
    const cleanIp = normalizeAuditIp(ipAddress, '127.0.0.1');
    const cleanUserId = userId ? Number(userId) : null;
    const cleanMachineId = machineId ? Number(machineId) : null;
    const safeDetails =
      details && typeof details === 'object' && !Array.isArray(details) ? { ...details } : {};

    // Anti-flood seletivo (@security Ciclo #77): nunca suprime acoes humanas (userId != null)
    // nem acessos/tarefas remotas; atua somente em eventos repetitivos automaticos de agentes.
    const cooldownMs = cleanUserId === null ? AUDIT_ANTIFLOOD_COOLDOWN_MS[cleanAction] || 0 : 0;
    if (cooldownMs > 0) {
      if (!this.auditAntiFloodCache) {
        this.auditAntiFloodCache = new Map();
      }
      const dedupKey = buildAuditAntiFloodKey({
        actionType: cleanAction,
        machineId: cleanMachineId,
        ipAddress: cleanIp,
        details: safeDetails,
      });
      const nowMs = Date.now();
      const lastRecordedAt = this.auditAntiFloodCache.get(dedupKey);
      if (lastRecordedAt && nowMs - lastRecordedAt < cooldownMs) {
        return {
          throttled: true,
          action_type: cleanAction,
          machine_id: cleanMachineId,
          ip_address: cleanIp,
        };
      }
      this.auditAntiFloodCache.set(dedupKey, nowMs);
      if (this.auditAntiFloodCache.size > 2000) {
        const expireCutoff = nowMs - 15 * 60 * 1000;
        for (const [k, ts] of this.auditAntiFloodCache.entries()) {
          if (ts < expireCutoff || this.auditAntiFloodCache.size > 1500) {
            this.auditAntiFloodCache.delete(k);
          }
        }
      }
    }

    // Congela identidade do operador (actor_name/email/role) no instante do evento (Ciclo #81)
    let resolvedActorName = actorName ? String(actorName).trim().slice(0, 120) : null;
    let resolvedActorEmail = actorEmail ? String(actorEmail).trim().slice(0, 160) : null;
    let resolvedActorRole = actorRole ? String(actorRole).trim().slice(0, 32) : null;
    if (cleanUserId && (!resolvedActorName || !resolvedActorEmail || !resolvedActorRole)) {
      try {
        if (this.mode === 'mysql') {
          const [uRows] = await this.pool.execute(
            'SELECT name, email, role FROM users WHERE id = ? LIMIT 1',
            [cleanUserId]
          );
          if (uRows[0]) {
            if (!resolvedActorName && uRows[0].name) resolvedActorName = String(uRows[0].name).slice(0, 120);
            if (!resolvedActorEmail && uRows[0].email) resolvedActorEmail = String(uRows[0].email).slice(0, 160);
            if (!resolvedActorRole && uRows[0].role) resolvedActorRole = String(uRows[0].role).slice(0, 32);
          }
        } else {
          const u = this.users.find((x) => Number(x.id) === cleanUserId);
          if (u) {
            if (!resolvedActorName && u.name) resolvedActorName = String(u.name).slice(0, 120);
            if (!resolvedActorEmail && u.email) resolvedActorEmail = String(u.email).slice(0, 160);
            if (!resolvedActorRole && u.role) resolvedActorRole = String(u.role).slice(0, 32);
          }
        }
      } catch {
        // Nunca falha gravacao de auditoria
      }
    }

    // Congela o IP local (LAN) e o hostname da estacao no instante exato do evento (prova forense imutavel)
    let resolvedMachineIp = normalizeMachineLanIp(safeDetails.machine_ip);
    let resolvedMachineHostname = safeDetails.hostname || null;
    if (cleanMachineId && (!resolvedMachineIp || !resolvedMachineHostname)) {
      try {
        if (this.mode === 'mysql') {
          const [mRows] = await this.pool.execute(
            'SELECT hostname, ip_address FROM machines WHERE id = ? LIMIT 1',
            [cleanMachineId]
          );
          if (mRows[0]) {
            if (!resolvedMachineIp) {
              resolvedMachineIp = normalizeMachineLanIp(mRows[0].ip_address);
            }
            if (!resolvedMachineHostname && mRows[0].hostname) {
              resolvedMachineHostname = mRows[0].hostname;
            }
          }
        } else {
          const m = this.machines.find((x) => Number(x.id) === cleanMachineId);
          if (m) {
            if (!resolvedMachineIp) {
              resolvedMachineIp = normalizeMachineLanIp(m.ip_address);
            }
            if (!resolvedMachineHostname && m.hostname) {
              resolvedMachineHostname = m.hostname;
            }
          }
        }
      } catch {
        // Nunca falha a gravacao de auditoria se consulta auxiliar de estacao falhar
      }
    }
    if (resolvedMachineIp && !safeDetails.machine_ip) {
      safeDetails.machine_ip = resolvedMachineIp;
    }
    if (resolvedMachineHostname && !safeDetails.hostname) {
      safeDetails.hostname = resolvedMachineHostname;
    }

    // Calcula proximo elo da cadeia criptografica HMAC-SHA-256 (Ciclo #81)
    let prevHash = GENESIS_HASH;
    let nextSeq = 1;
    if (this.mode === 'mysql') {
      try {
        const [tailRows] = await this.pool.query(
          `SELECT chain_seq, entry_hash
             FROM audit_logs
            WHERE entry_hash IS NOT NULL AND chain_seq IS NOT NULL
            ORDER BY chain_seq DESC, id DESC
            LIMIT 1`
        );
        if (tailRows && tailRows[0] && tailRows[0].entry_hash) {
          prevHash = String(tailRows[0].entry_hash).trim().toLowerCase();
          nextSeq = Number(tailRows[0].chain_seq || 0) + 1;
        }
      } catch {
        // Fallback seguro se migration 23 ainda estiver em transicao
      }
    } else {
      const latestSealed = this.auditLogs.find(
        (x) => x.entry_hash && x.chain_seq !== null && x.chain_seq !== undefined
      );
      if (latestSealed) {
        prevHash = String(latestSealed.entry_hash).trim().toLowerCase();
        nextSeq = Number(latestSealed.chain_seq || 0) + 1;
      }
    }

    const chainTs = Math.floor(Date.now() / 1000);
    const entryHash = computeAuditEntryHash({
      prevHash,
      chainSeq: nextSeq,
      chainTs,
      userId: cleanUserId,
      actorName: resolvedActorName,
      actorEmail: resolvedActorEmail,
      actorRole: resolvedActorRole,
      machineId: cleanMachineId,
      actionType: cleanAction,
      ipAddress: cleanIp,
      details: safeDetails,
    });

    const entry = {
      id: this.mode === 'mysql' ? 0 : (this.nextAuditLogId++),
      user_id: cleanUserId,
      actor_name: resolvedActorName,
      actor_email: resolvedActorEmail,
      actor_role: resolvedActorRole,
      machine_id: cleanMachineId,
      action_type: cleanAction,
      ip_address: cleanIp,
      details_json: safeDetails,
      chain_seq: nextSeq,
      chain_ts: chainTs,
      prev_hash: prevHash,
      entry_hash: entryHash,
      created_at: new Date(chainTs * 1000).toISOString(),
    };

    if (this.mode === 'mysql') {
      const [result] = await this.pool.execute(
        `INSERT INTO audit_logs (
           user_id, actor_name, actor_email, actor_role,
           machine_id, action_type, ip_address, details_json,
           chain_seq, chain_ts, prev_hash, entry_hash
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          cleanUserId,
          resolvedActorName,
          resolvedActorEmail,
          resolvedActorRole,
          cleanMachineId,
          cleanAction,
          cleanIp,
          JSON.stringify(safeDetails),
          nextSeq,
          chainTs,
          prevHash,
          entryHash,
        ]
      );
      if (result?.insertId) {
        entry.id = Number(result.insertId);
      }
      if (this.auditListener) {
        try {
          const [rows] = await this.pool.execute(
            `SELECT l.*,
                    COALESCE(l.actor_name, u.name) AS user_name,
                    COALESCE(l.actor_email, u.email) AS user_email,
                    COALESCE(l.actor_role, u.role) AS user_role,
                    m.hostname AS machine_hostname,
                    m.ip_address AS machine_ip
               FROM audit_logs l
               LEFT JOIN users u ON u.id = l.user_id
               LEFT JOIN machines m ON m.id = l.machine_id
              WHERE l.id = ? LIMIT 1`,
            [entry.id]
          );
          if (rows[0]) {
            this.auditListener(enrichAuditRow(rows[0]));
          }
        } catch {
          // Nao falha a operacao principal se broadcast de auditoria falhar
        }
      }
      return entry;
    }

    this.auditLogs.unshift(entry);
    if (this.auditListener) {
      try {
        const u = cleanUserId ? this.users.find((x) => Number(x.id) === cleanUserId) : null;
        const m = cleanMachineId ? this.machines.find((x) => Number(x.id) === cleanMachineId) : null;
        this.auditListener(
          enrichAuditRow({
            ...entry,
            user_name: resolvedActorName || u?.name || null,
            user_email: resolvedActorEmail || u?.email || null,
            user_role: resolvedActorRole || u?.role || null,
            machine_hostname: m?.hostname || resolvedMachineHostname || null,
            machine_ip: resolvedMachineIp || m?.ip_address || null,
          })
        );
      } catch {
        // Ignora erro de listener em memoria
      }
    }
    return entry;
  }

  async listAlerts(limit = 100) {
    const safeLimit = Math.min(200, Math.max(1, Number(limit) || 100));
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query(
        `SELECT a.*, m.hostname, m.ip_address, m.unit_id, m.sector_id, u.name AS unit_name, s.name AS sector_name
         FROM alerts a
         JOIN machines m ON m.id = a.machine_id
         JOIN health_units u ON u.id = m.unit_id
         JOIN sectors s ON s.id = m.sector_id
         ORDER BY a.triggered_at DESC LIMIT ?`,
        [safeLimit]
      );
      return rows;
    }

    return this.alerts.slice(0, safeLimit).map((a) => {
      const m = this.machines.find((x) => x.id === a.machine_id);
      const u = this.units.find((x) => x.id === m?.unit_id);
      const s = this.sectors.find((x) => x.id === m?.sector_id);
      return {
        ...a,
        unit_id: m?.unit_id || null,
        sector_id: m?.sector_id || null,
        hostname: m?.hostname || 'N/A',
        ip_address: m?.ip_address || '0.0.0.0',
        unit_name: u?.name || 'Unidade',
        sector_name: s?.name || 'Setor',
      };
    });
  }

  async queryAuditLogs({
    category = 'ALL',
    q = '',
    machineId = null,
    userId = null,
    actorEmail = '',
    dateFrom = '',
    dateTo = '',
    limit = 100,
    offset = 0,
    forExport = false,
  } = {}) {
    const safeCategory = VALID_AUDIT_CATEGORIES.has(String(category || 'ALL').toUpperCase())
      ? String(category || 'ALL').toUpperCase()
      : 'ALL';
    const safeQ = String(q || '').trim().slice(0, 120);
    const safeMachineId =
      machineId !== null && machineId !== undefined && Number(machineId) > 0
        ? Math.trunc(Number(machineId))
        : null;
    const safeUserId =
      userId !== null && userId !== undefined && Number(userId) > 0
        ? Math.trunc(Number(userId))
        : null;
    const safeActorEmail = String(actorEmail || '').trim().toLowerCase().slice(0, 160);
    const ymdRegex = /^\d{4}-\d{2}-\d{2}$/;
    const safeDateFrom = ymdRegex.test(String(dateFrom || '').trim()) ? String(dateFrom).trim() : '';
    const safeDateTo = ymdRegex.test(String(dateTo || '').trim()) ? String(dateTo).trim() : '';
    const maxCap = forExport ? 10000 : 250;
    const safeLimit = Math.min(maxCap, Math.max(1, Math.trunc(Number(limit) || 100)));
    const safeOffset = Math.max(0, Math.trunc(Number(offset) || 0));

    if (this.mode === 'mysql') {
      const scopeClauses = [];
      const scopeParams = [];

      if (safeMachineId) {
        scopeClauses.push('l.machine_id = ?');
        scopeParams.push(safeMachineId);
      }
      if (safeUserId) {
        scopeClauses.push('l.user_id = ?');
        scopeParams.push(safeUserId);
      } else if (safeActorEmail) {
        scopeClauses.push('LOWER(COALESCE(l.actor_email, u.email, "")) = ?');
        scopeParams.push(safeActorEmail);
      }
      if (safeDateFrom) {
        scopeClauses.push('l.created_at >= ?');
        scopeParams.push(`${safeDateFrom} 00:00:00`);
      }
      if (safeDateTo) {
        scopeClauses.push('l.created_at <= ?');
        scopeParams.push(`${safeDateTo} 23:59:59`);
      }

      const whereClauses = [...scopeClauses];
      const params = [...scopeParams];

      if (safeCategory === 'REMOTE') {
        whereClauses.push(
          `(l.action_type LIKE 'REMOTE_SESSION%' OR l.action_type LIKE 'REMOTE_RECORDING%' OR l.action_type IN ('REMOTE_PASSWORD_ROTATED', 'REMOTE_CONFIG_UPDATED'))`
        );
      } else if (safeCategory === 'TASKS') {
        whereClauses.push(`(${AUDIT_CATEGORY_SQL_CASE}) IN ('TASKS', 'REMOTE')`);
      } else if (safeCategory !== 'ALL') {
        whereClauses.push(`(${AUDIT_CATEGORY_SQL_CASE}) = ?`);
        params.push(safeCategory);
      }

      if (safeQ) {
        const likePattern = `%${escapeSqlLike(safeQ.toLowerCase())}%`;
        const matchedActionTypes = findMatchingAuditActionTypesForQuery(safeQ);
        const searchParts = [
          `LOWER(l.action_type) LIKE ? ESCAPE '!'`,
          `LOWER(COALESCE(l.actor_name, u.name, '')) LIKE ? ESCAPE '!'`,
          `LOWER(COALESCE(l.actor_email, u.email, '')) LIKE ? ESCAPE '!'`,
          `LOWER(COALESCE(m.hostname, '')) LIKE ? ESCAPE '!'`,
          `LOWER(COALESCE(m.ip_address, '')) LIKE ? ESCAPE '!'`,
          `LOWER(COALESCE(l.ip_address, '')) LIKE ? ESCAPE '!'`,
          `LOWER(COALESCE(CAST(l.details_json AS CHAR), '')) LIKE ? ESCAPE '!'`,
        ];
        params.push(
          likePattern,
          likePattern,
          likePattern,
          likePattern,
          likePattern,
          likePattern,
          likePattern
        );
        if (matchedActionTypes.length > 0) {
          const placeholders = matchedActionTypes.map(() => '?').join(', ');
          searchParts.push(`l.action_type IN (${placeholders})`);
          params.push(...matchedActionTypes);
        }
        whereClauses.push(`(${searchParts.join(' OR ')})`);
      }

      const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';
      const scopeWhereSql = scopeClauses.length > 0 ? `WHERE ${scopeClauses.join(' AND ')}` : '';
      const fromJoinSql = `
        FROM audit_logs l
        LEFT JOIN users u ON u.id = l.user_id
        LEFT JOIN machines m ON m.id = l.machine_id
      `;

      const [[rows], [countRows], [globalMetaRows], [actionCountsRows]] = await Promise.all([
        this.pool.query(
          `SELECT l.*,
                  COALESCE(l.actor_name, u.name) AS user_name,
                  COALESCE(l.actor_email, u.email) AS user_email,
                  COALESCE(l.actor_role, u.role) AS user_role,
                  m.hostname AS machine_hostname,
                  m.ip_address AS machine_ip
           ${fromJoinSql}
           ${whereSql}
           ORDER BY l.created_at DESC, l.id DESC
           LIMIT ? OFFSET ?`,
          [...params, safeLimit, safeOffset]
        ),
        this.pool.query(
          `SELECT COUNT(*) AS total ${fromJoinSql} ${whereSql}`,
          params
        ),
        this.pool.query(
          `SELECT COALESCE(MAX(id), 0) AS latest_global_id FROM audit_logs`
        ),
        this.pool.query(
          `SELECT l.action_type, COUNT(*) AS cnt
           FROM audit_logs l
           LEFT JOIN users u ON u.id = l.user_id
           ${scopeWhereSql}
           GROUP BY l.action_type`,
          scopeParams
        ),
      ]);

      const categoryCounts = { ALL: 0, REMOTE: 0, TASKS: 0, SECURITY: 0, USERS: 0, INFRA: 0 };
      for (const r of actionCountsRows || []) {
        const cnt = Number(r.cnt || 0);
        const cat = classifyAuditCategory(r.action_type);
        categoryCounts.ALL += cnt;
        if (cat === 'REMOTE') {
          categoryCounts.REMOTE += cnt;
          categoryCounts.TASKS += cnt;
        } else if (categoryCounts[cat] !== undefined) {
          categoryCounts[cat] += cnt;
        } else {
          categoryCounts.INFRA += cnt;
        }
      }

      const total = Number(countRows?.[0]?.total || 0);
      const enriched = await this.attachRecordingMetaToAuditRows((rows || []).map(enrichAuditRow));
      return {
        logs: enriched,
        total,
        limit: safeLimit,
        offset: safeOffset,
        has_more: safeOffset + enriched.length < total,
        latest_global_id: Number(globalMetaRows?.[0]?.latest_global_id || 0),
        category_counts: categoryCounts,
      };
    }

    // Modo Memoria (usado em testes automatizados e dev local sem MySQL)
    const categoryCounts = { ALL: 0, REMOTE: 0, TASKS: 0, SECURITY: 0, USERS: 0, INFRA: 0 };
    let latestGlobalId = 0;

    const toLocalYmd = (iso) => {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return '';
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };

    const allEnriched = this.auditLogs.map((l) => {
      const idNum = Number(l.id || 0);
      if (idNum > latestGlobalId) latestGlobalId = idNum;
      const u = l.user_id ? this.users.find((x) => Number(x.id) === Number(l.user_id)) : null;
      const m = l.machine_id ? this.machines.find((x) => Number(x.id) === Number(l.machine_id)) : null;
      const enrichedRow = enrichAuditRow({
        ...l,
        user_name: l.actor_name || u?.name || null,
        user_email: l.actor_email || u?.email || null,
        user_role: l.actor_role || u?.role || null,
        machine_hostname: m?.hostname || null,
        machine_ip: m?.ip_address || null,
      });

      const rowYmd = toLocalYmd(enrichedRow.created_at);
      const inScope =
        (!safeMachineId || Number(enrichedRow.machine_id) === safeMachineId) &&
        (!safeUserId || Number(enrichedRow.user_id) === safeUserId) &&
        (!safeActorEmail || String(enrichedRow.user_email || '').toLowerCase() === safeActorEmail) &&
        (!safeDateFrom || (rowYmd && rowYmd >= safeDateFrom)) &&
        (!safeDateTo || (rowYmd && rowYmd <= safeDateTo));

      if (inScope) {
        const cat = classifyAuditCategory(enrichedRow.action_type);
        categoryCounts.ALL += 1;
        if (cat === 'REMOTE') {
          categoryCounts.REMOTE += 1;
          categoryCounts.TASKS += 1;
        } else if (categoryCounts[cat] !== undefined) {
          categoryCounts[cat] += 1;
        } else {
          categoryCounts.INFRA += 1;
        }
      }
      return { row: enrichedRow, inScope };
    });

    const normQ = safeQ
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
    const matchedActionTypes = new Set(findMatchingAuditActionTypesForQuery(safeQ));

    const filtered = allEnriched
      .filter(({ row, inScope }) => {
        if (!inScope) return false;
        if (!matchesAuditCategoryFilter(row.action_type, safeCategory)) return false;
        if (normQ) {
          if (matchedActionTypes.has(row.action_type)) return true;
          const detailsText =
            typeof row.details_json === 'string'
              ? row.details_json
              : JSON.stringify(row.details_json || {});
          const hay = [
            row.action_type,
            row.user_name,
            row.user_email,
            row.machine_hostname,
            row.machine_ip,
            row.ip_address,
            detailsText,
          ]
            .filter(Boolean)
            .join(' ')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
          if (!hay.includes(normQ)) return false;
        }
        return true;
      })
      .map((x) => x.row);

    const page = await this.attachRecordingMetaToAuditRows(
      filtered.slice(safeOffset, safeOffset + safeLimit)
    );
    return {
      logs: page,
      total: filtered.length,
      limit: safeLimit,
      offset: safeOffset,
      has_more: safeOffset + page.length < filtered.length,
      latest_global_id: latestGlobalId,
      category_counts: categoryCounts,
    };
  }

  async listAuditLogs(limit = 200) {
    const res = await this.queryAuditLogs({ limit });
    return res.logs;
  }

  async listAuditActors() {
    const actorMap = new Map();
    const registerActor = ({ userId, name, email, role, isDeleted }) => {
      const cleanId = userId ? Number(userId) : null;
      const cleanEmail = String(email || '').trim().toLowerCase();
      const key = cleanId ? `id:${cleanId}` : cleanEmail ? `email:${cleanEmail}` : null;
      if (!key) return;
      if (!actorMap.has(key)) {
        actorMap.set(key, {
          key,
          user_id: cleanId,
          name: name || email || `Usuário #${cleanId}`,
          email: email || '',
          role: role || '',
          is_deleted: Boolean(isDeleted),
        });
      }
    };

    if (this.mode === 'mysql') {
      const [[activeUsers], [histActors]] = await Promise.all([
        this.pool.query('SELECT id, name, email, role FROM users ORDER BY name ASC'),
        this.pool.query(
          `SELECT DISTINCT l.user_id, l.actor_name, l.actor_email, l.actor_role
             FROM audit_logs l
            WHERE l.user_id IS NOT NULL OR l.actor_email IS NOT NULL`
        ),
      ]);
      const activeIds = new Set((activeUsers || []).map((u) => Number(u.id)));
      for (const u of activeUsers || []) {
        registerActor({
          userId: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          isDeleted: false,
        });
      }
      for (const h of histActors || []) {
        const uid = h.user_id ? Number(h.user_id) : null;
        if (uid && activeIds.has(uid)) continue;
        registerActor({
          userId: uid,
          name: h.actor_name || h.actor_email || (uid ? `Ex-operador #${uid}` : null),
          email: h.actor_email || '',
          role: h.actor_role || '',
          isDeleted: true,
        });
      }
    } else {
      const activeIds = new Set((this.users || []).map((u) => Number(u.id)));
      for (const u of this.users || []) {
        registerActor({
          userId: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          isDeleted: false,
        });
      }
      for (const l of this.auditLogs || []) {
        const uid = l.user_id ? Number(l.user_id) : null;
        if (uid && activeIds.has(uid)) continue;
        if (!uid && !l.actor_email) continue;
        registerActor({
          userId: uid,
          name: l.actor_name || l.actor_email || (uid ? `Ex-operador #${uid}` : null),
          email: l.actor_email || '',
          role: l.actor_role || '',
          isDeleted: true,
        });
      }
    }

    return Array.from(actorMap.values()).sort((a, b) =>
      String(a.name || '').localeCompare(String(b.name || ''), 'pt-BR')
    );
  }

  async verifyAuditChain() {
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query(
        `SELECT id, user_id, actor_name, actor_email, actor_role,
                machine_id, action_type, ip_address, details_json,
                chain_seq, chain_ts, prev_hash, entry_hash, created_at
           FROM audit_logs
          ORDER BY id ASC`
      );
      return verifyAuditChainRows(rows || []);
    }
    return verifyAuditChainRows(this.auditLogs || []);
  }

  async markStaleMachinesOffline(thresholdSeconds = env.offlineThresholdSeconds) {
    const cutoffMs = Date.now() - thresholdSeconds * 1000;
    const transitioned = [];

    if (this.mode === 'mysql') {
      if (thresholdSeconds === env.offlineThresholdSeconds) {
        const nowMs = Date.now();
        if (nowMs - (this._lastStaleSweepAt || 0) < 5000) {
          return [];
        }
        this._lastStaleSweepAt = nowMs;
      }
      const [staleRows] = await this.pool.execute(
        `SELECT * FROM machines WHERE health_status != 'OFFLINE' AND TIMESTAMPDIFF(SECOND, last_seen_at, NOW()) > ?`,
        [thresholdSeconds]
      );
      for (const m of staleRows) {
        await this.pool.execute(
          `UPDATE machines SET health_status = 'OFFLINE' WHERE id = ?`,
          [m.id]
        );
        this._invalidateMachineUuidCache(m.agent_uuid);
        this._invalidateUnitProbeBundleCache(m.unit_id);
        transitioned.push(await this.findMachineById(m.id));
      }
      return transitioned;
    }

    for (const m of this.machines) {
      const lastSeenMs = new Date(m.last_seen_at).getTime();
      if (m.health_status !== 'OFFLINE' && lastSeenMs < cutoffMs) {
        m.health_status = 'OFFLINE';
        m.updated_at = new Date().toISOString();
        transitioned.push(await this.findMachineById(m.id));
      }
    }
    return transitioned;
  }

  isValidRoutableIpv4(rawIp) {
    const ip = String(rawIp || '').trim();
    if (!/^\d{1,3}(?:\.\d{1,3}){3}$/.test(ip)) return false;
    const parts = ip.split('.').map(Number);
    if (parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) return false;
    if (parts[0] === 0 || parts[0] === 127) return false;
    if (parts[0] === 169 && parts[1] === 254) return false; // APIPA sem DHCP
    return true;
  }

  async touchAgentPresence(
    agentUuid,
    currentAgentVersion = '',
    idleSeconds = null,
    currentIpAddress = '',
    cpuUsagePct = null,
    loggedUser = undefined,
    loggedUserDisplay = undefined,
    knownMachine = null
  ) {
    const machine =
      knownMachine && knownMachine.agent_uuid === agentUuid
        ? knownMachine
        : await this.findMachineByAgentUuid(agentUuid);
    if (!machine) return null;
    const nowIso = new Date().toISOString();
    const wasOffline = machine.health_status === 'OFFLINE';
    const nextVersion = String(currentAgentVersion || '').trim();
    const versionChanged = Boolean(nextVersion) && nextVersion !== machine.agent_version;
    const nextIp = this.isValidRoutableIpv4(currentIpAddress) ? String(currentIpAddress).trim() : '';
    const ipChanged = Boolean(nextIp) && nextIp !== String(machine.ip_address || '').trim();
    const currentLoggedUser = machine.logged_user ?? null;
    const currentLoggedUserDisplay = machine.logged_user_display ?? null;
    const nextLoggedUser = loggedUser !== undefined ? loggedUser : currentLoggedUser;
    const nextLoggedUserDisplay =
      nextLoggedUser === null
        ? null
        : loggedUserDisplay !== undefined
          ? loggedUserDisplay
          : nextLoggedUser !== currentLoggedUser
            ? null
            : currentLoggedUserDisplay;
    const loggedUserChanged =
      loggedUser !== undefined &&
      (nextLoggedUser !== currentLoggedUser || nextLoggedUserDisplay !== currentLoggedUserDisplay);
    const hasIdle = idleSeconds !== null && idleSeconds !== '' && !Number.isNaN(Number(idleSeconds));
    const parsedIdle = hasIdle ? Math.max(0, Math.round(Number(idleSeconds))) : Number(machine.idle_seconds || 0);
    const hasCpu = cpuUsagePct !== null && cpuUsagePct !== '' && !Number.isNaN(Number(cpuUsagePct));
    const parsedCpu = hasCpu
      ? Math.max(0, Math.min(100, Math.round(Number(cpuUsagePct) * 10) / 10))
      : Number(machine.cpu_usage_pct || 0);
    const prevIdle = Number(machine.idle_seconds || 0);
    const lastBroadcastIdle = this.lastBroadcastedIdleByMachine.get(machine.id);
    const idleChangedSignificantly =
      hasIdle &&
      (lastBroadcastIdle === undefined ||
        Math.abs(parsedIdle - lastBroadcastIdle) >= 60 ||
        (parsedIdle < 15 && prevIdle >= 15) ||
        (parsedIdle >= 180 && prevIdle < 180) ||
        (parsedIdle >= 1800 && prevIdle < 1800) ||
        (parsedIdle >= 86400 && prevIdle < 86400));

    const nowMs = Date.now();
    const lastWriteMs = this.lastPresenceWriteByMachine.get(machine.id) || 0;
    const needsDbWrite =
      wasOffline ||
      versionChanged ||
      ipChanged ||
      loggedUserChanged ||
      idleChangedSignificantly ||
      nowMs - lastWriteMs >= 25000;

    if (idleChangedSignificantly) {
      this.lastBroadcastedIdleByMachine.set(machine.id, parsedIdle);
    }

    if (this.mode === 'mysql') {
      if (needsDbWrite) {
        const nextStatus = wasOffline ? 'NORMAL' : machine.health_status;
        const resolvedVer = versionChanged ? nextVersion : machine.agent_version;
        const resolvedIp = ipChanged ? nextIp : machine.ip_address;
        await this.pool.execute(
          `UPDATE machines SET health_status = ?, agent_version = ?, ip_address = ?, idle_seconds = ?, cpu_usage_pct = ?, logged_user = ?, logged_user_display = ?, last_seen_at = NOW() WHERE id = ?`,
          [
            nextStatus,
            resolvedVer,
            resolvedIp,
            parsedIdle,
            parsedCpu,
            nextLoggedUser,
            nextLoggedUserDisplay,
            machine.id,
          ]
        );
        this.lastPresenceWriteByMachine.set(machine.id, nowMs);
        this._machineByUuidCache?.set(String(machine.agent_uuid), {
          value: {
            ...machine,
            health_status: nextStatus,
            agent_version: resolvedVer,
            ip_address: resolvedIp,
            idle_seconds: parsedIdle,
            cpu_usage_pct: parsedCpu,
            logged_user: nextLoggedUser,
            logged_user_display: nextLoggedUserDisplay,
            last_seen_at: nowIso,
          },
          expiresAt: nowMs + 10000,
        });
        if (wasOffline || versionChanged || ipChanged) {
          this._invalidateUnitProbeBundleCache(machine.unit_id);
        }
        if (ipChanged) {
          await this.recordInventoryChanges(machine.id, [
            {
              field_name: 'ip_address',
              old_value: String(machine.ip_address || ''),
              new_value: resolvedIp,
            },
          ]).catch(() => {});
        }
      }
      return wasOffline || versionChanged || ipChanged || loggedUserChanged || idleChangedSignificantly
        ? this.findMachineById(machine.id)
        : null;
    }

    const memMachine = this.machines.find((m) => m.id === machine.id);
    if (!memMachine) return null;
    memMachine.last_seen_at = nowIso;
    memMachine.updated_at = nowIso;
    if (hasIdle) {
      memMachine.idle_seconds = parsedIdle;
    }
    if (hasCpu) {
      memMachine.cpu_usage_pct = parsedCpu;
    }
    if (versionChanged) {
      memMachine.agent_version = nextVersion;
    }
    if (loggedUserChanged) {
      memMachine.logged_user = nextLoggedUser;
      memMachine.logged_user_display = nextLoggedUserDisplay;
    }
    if (ipChanged) {
      const oldIp = String(memMachine.ip_address || '');
      memMachine.ip_address = nextIp;
      await this.recordInventoryChanges(memMachine.id, [
        { field_name: 'ip_address', old_value: oldIp, new_value: nextIp },
      ]).catch(() => {});
    }
    if (wasOffline) {
      memMachine.health_status = 'NORMAL';
    }
    if (wasOffline || versionChanged || ipChanged || loggedUserChanged || idleChangedSignificantly) {
      return this.findMachineById(memMachine.id);
    }
    return null;
  }

  async markMachineOfflineById(machineId) {
    const id = Number(machineId);
    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE machines SET health_status = 'OFFLINE' WHERE id = ?`,
        [id]
      );
      return this.findMachineById(id);
    }
    const m = this.machines.find((x) => x.id === id);
    if (!m) return null;
    m.health_status = 'OFFLINE';
    m.updated_at = new Date().toISOString();
    return this.findMachineById(id);
  }

  async markMachineOfflineByAgentUuid(agentUuid) {
    const machine = await this.findMachineByAgentUuid(agentUuid);
    if (!machine) return null;
    return this.markMachineOfflineById(machine.id);
  }

  async deleteMachineById(machineId) {
    const id = Number(machineId);
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute('SELECT agent_uuid, unit_id FROM machines WHERE id = ? LIMIT 1', [id]);
      const [result] = await this.pool.execute('DELETE FROM machines WHERE id = ?', [id]);
      if (rows[0]) {
        this._invalidateMachineUuidCache(rows[0].agent_uuid);
        this._invalidateUnitProbeBundleCache(rows[0].unit_id);
      }
      return Number(result?.affectedRows || 0) > 0;
    }
    const idx = this.machines.findIndex((m) => m.id === id);
    if (idx === -1) return false;
    this.machines.splice(idx, 1);
    return true;
  }

  async setMachineRevoked(machineId, revoked = true) {
    const id = Number(machineId);
    const flag = revoked ? 1 : 0;
    if (this.mode === 'mysql') {
      const [result] = await this.pool.execute(
        `UPDATE machines
            SET is_revoked = ?,
                health_status = CASE WHEN ? = 1 THEN 'OFFLINE' ELSE health_status END,
                updated_at = NOW()
          WHERE id = ?`,
        [flag, flag, id]
      );
      if (Number(result?.affectedRows || 0) === 0) return null;
      const updated = await this.findMachineById(id);
      if (updated) {
        this._invalidateMachineUuidCache(updated.agent_uuid);
        this._invalidateUnitProbeBundleCache(updated.unit_id);
      }
      return updated;
    }

    const machine = this.machines.find((m) => m.id === id);
    if (!machine) return null;
    machine.is_revoked = flag;
    if (flag === 1) {
      machine.health_status = 'OFFLINE';
    }
    machine.updated_at = new Date().toISOString();
    return this.findMachineById(id);
  }

  async updateMachineLocation(machineId, { unitId, sectorId }) {
    const id = Number(machineId);
    const nextUnitId = Number(unitId);
    const nextSectorId = Number(sectorId);

    if (this.mode === 'mysql') {
      const [secRows] = await this.pool.execute(
        'SELECT * FROM sectors WHERE id = ? AND unit_id = ? LIMIT 1',
        [nextSectorId, nextUnitId]
      );
      if (secRows.length === 0) return null;
      const sector = secRows[0];
      const [existingInSector] = await this.pool.execute(
        'SELECT COUNT(*) AS cnt FROM machines WHERE sector_id = ? AND id != ?',
        [nextSectorId, id]
      );
      const countInSector = Number(existingInSector[0]?.cnt || 0);
      const posX = Number(sector.bounds_x || 0) + (countInSector % 2 === 0 ? -1.4 : 1.4);
      const posZ = Number(sector.bounds_z || 0) + (countInSector > 1 ? 1.2 : -0.7);

      await this.pool.execute(
        'UPDATE machines SET unit_id = ?, sector_id = ?, pos_x = ?, pos_z = ?, updated_at = NOW() WHERE id = ?',
        [nextUnitId, nextSectorId, posX, posZ, id]
      );
      this._invalidateMachineUuidCache();
      this._invalidateUnitProbeBundleCache();
      return this.findMachineById(id);
    }

    const machine = this.machines.find((m) => m.id === id);
    if (!machine) return null;
    const sector = this.sectors.find(
      (s) => s.id === nextSectorId && s.unit_id === nextUnitId
    );
    if (!sector) return null;

    const countInSector = this.machines.filter(
      (m) => m.sector_id === nextSectorId && m.id !== id
    ).length;
    machine.unit_id = nextUnitId;
    machine.sector_id = nextSectorId;
    machine.pos_x = Number(sector.bounds_x || 0) + (countInSector % 2 === 0 ? -1.4 : 1.4);
    machine.pos_z = Number(sector.bounds_z || 0) + (countInSector > 1 ? 1.2 : -0.7);
    machine.updated_at = new Date().toISOString();
    return this.findMachineById(id);
  }

  computeNextFreeSectorSlot(existingSectors = [], width3d = 9.0, depth3d = 5.0, referenceSectors = null) {
    const w = Number(width3d || 9.0);
    const d = Number(depth3d || 5.0);
    const halfW = w / 2;
    const halfD = d / 2;
    const round2 = (v) => Number(Number(v).toFixed(2));
    const MAX_COLS_PER_WING = 3;

    const collides = (cx, cz) =>
      existingSectors.some((s) => {
        const sx = Number(s.bounds_x || 0);
        const sz = Number(s.bounds_z || 0);
        const sHalfW = Number(s.width_3d || 9.0) / 2;
        const sHalfD = Number(s.depth_3d || 5.0) / 2;
        return (
          Math.abs(cx - sx) < halfW + sHalfW - 0.15 &&
          Math.abs(cz - sz) < halfD + sHalfD - 0.15
        );
      });

    // Agrupa setores de uma lista em fileiras horizontais (eixo Z) ordenadas de Norte para Sul
    const groupRows = (list) => {
      const sorted = [...list].sort((a, b) => Number(a.bounds_z || 0) - Number(b.bounds_z || 0));
      const grouped = [];
      for (const s of sorted) {
        const sz = Number(s.bounds_z || 0);
        const sd = Number(s.depth_3d || 5.0);
        const sx = Number(s.bounds_x || 0);
        const sw = Number(s.width_3d || 9.0);
        let row = grouped.find((r) => Math.abs(r.z - sz) < 0.45);
        if (!row) {
          row = {
            z: round2(sz),
            z0: sz - sd / 2,
            z1: sz + sd / 2,
            depth: sd,
            x0: sx - sw / 2,
            x1: sx + sw / 2,
            totalWidth: 0,
            sectors: [],
          };
          grouped.push(row);
        }
        row.sectors.push(s);
        row.z0 = Math.min(row.z0, sz - sd / 2);
        row.z1 = Math.max(row.z1, sz + sd / 2);
        row.depth = Math.max(row.depth, sd);
        row.x0 = Math.min(row.x0, sx - sw / 2);
        row.x1 = Math.max(row.x1, sx + sw / 2);
        row.totalWidth += sw;
      }
      return grouped.sort((a, b) => a.z - b.z);
    };

    const detectCorridorGap = (rows, fallbackRows = []) => {
      for (const src of [rows, fallbackRows]) {
        for (let i = 0; i < src.length - 1; i += 1) {
          const gap = src[i + 1].z0 - src[i].z1;
          if (gap >= 1.2 && gap <= 4.5) {
            return round2(gap);
          }
        }
      }
      return w >= 10.0 ? 2.2 : 2.0;
    };

    const refList = Array.isArray(referenceSectors) && referenceSectors.length > 0 ? referenceSectors : [];
    const floorRows = groupRows(existingSectors);
    const refRows = groupRows(refList);
    const corridorGap = detectCorridorGap(floorRows, refRows);

    // 0. Pavimento ainda vazio: alinha com a origem (ala Norte, Col 0) do pavimento de referência ou origem padrão
    if (existingSectors.length === 0) {
      if (refRows.length > 0) {
        const minRefX = refRows.reduce((m, r) => Math.min(m, r.x0), Infinity);
        return {
          bounds_x: round2(minRefX + halfW),
          bounds_z: refRows[0].z,
        };
      }
      return {
        bounds_x: round2(-halfW),
        bounds_z: round2(-(corridorGap / 2 + halfD)),
      };
    }

    // Grade canônica de colunas (alinhada à borda Oeste do pavimento, passo = largura da nova sala)
    const minFloorX = existingSectors.reduce(
      (minVal, s) => Math.min(minVal, Number(s.bounds_x || 0) - Number(s.width_3d || 9.0) / 2),
      Infinity
    );
    const maxFloorX = existingSectors.reduce(
      (maxVal, s) => Math.max(maxVal, Number(s.bounds_x || 0) + Number(s.width_3d || 9.0) / 2),
      -Infinity
    );
    const currentSpanCols = Math.max(1, Math.round((maxFloorX - minFloorX) / Math.max(4, w)));
    const targetCols = Math.max(MAX_COLS_PER_WING, currentSpanCols);
    const canonicalCols = [];
    for (let c = 0; c < targetCols; c += 1) {
      canonicalCols.push(round2(minFloorX + halfW + c * w));
    }

    // Pareia fileiras em blocos de corredor: (Ala Norte) + [Corredor] + (Ala Sul)
    const blocks = [];
    let idx = 0;
    while (idx < floorRows.length) {
      const cur = floorRows[idx];
      const next = floorRows[idx + 1];
      if (next) {
        const gap = next.z0 - cur.z1;
        if (gap >= 1.0 && gap <= 5.0) {
          blocks.push({
            northRow: cur,
            southRow: next,
            northZ: cur.z,
            southZ: next.z,
            northLoad: cur.totalWidth / Math.max(4, w),
            southLoad: next.totalWidth / Math.max(4, w),
            southEdgeZ: next.z1,
            corridorGap: round2(gap),
          });
          idx += 2;
          continue;
        }
      }

      // Fileira ainda sem par do outro lado do corredor: reserva a ala Sul separada por corridorGap
      const pairedSouthZ = round2(cur.z1 + corridorGap + halfD);
      blocks.push({
        northRow: cur,
        southRow: null,
        northZ: cur.z,
        southZ: pairedSouthZ,
        northLoad: cur.totalWidth / Math.max(4, w),
        southLoad: 0,
        southEdgeZ: round2(pairedSouthZ + halfD),
        corridorGap,
      });
      idx += 1;
    }

    // 1. Preenche blocos de corredor existentes de forma balanceada (sempre o lado com menos salas primeiro),
    //    expandindo até MAX_COLS_PER_WING colunas antes de abrir um novo corredor.
    for (const block of blocks) {
      const trySides =
        block.southLoad < block.northLoad - 0.1
          ? [block.southZ, block.northZ]
          : [block.northZ, block.southZ];

      for (const cz of trySides) {
        for (const cx of canonicalCols) {
          if (!collides(cx, cz)) {
            return { bounds_x: cx, bounds_z: cz };
          }
        }
      }
    }

    // 2. Todos os corredores atuais atingiram o limite de colunas: abre um NOVO bloco de corredor
    //    (Ala Norte encostada de costas na Ala Sul anterior; o próximo setor abrirá a Ala Sul com vão de corredor)
    const lastBlock = blocks[blocks.length - 1];
    const maxBottomZ = floorRows.reduce((m, r) => Math.max(m, r.z1), lastBlock.southEdgeZ);
    const newBlockNorthZ = round2(maxBottomZ + halfD);
    for (const cx of canonicalCols) {
      if (!collides(cx, newBlockNorthZ)) {
        return { bounds_x: cx, bounds_z: newBlockNorthZ };
      }
    }

    // 3. Fallback garantido sem colisão: novo corredor completo abaixo de tudo
    const fallbackZ = round2(maxBottomZ + corridorGap + halfD);
    return {
      bounds_x: canonicalCols[0],
      bounds_z: fallbackZ,
    };
  }

  /**
   * Reorganiza todos os setores existentes de cada pavimento (ou de um pavimento específico)
   * em uma planta multi-corredores balanceada (máx. 3 colunas por ala = 6 salas por corredor,
   * com corredores de 2,0m/2,2m), preservando 100% dos setores, temas, andares e máquinas.
   */
  async reorganizeUnitLayout(unitId, { floorLevel = null } = {}) {
    const uid = Number(unitId);
    const unit = await this.findUnitById(uid);
    if (!unit) {
      throw createDomainError('Unidade de saúde não encontrada.', 404);
    }

    const allSectors = await this.listSectorsByUnit(uid);
    if (allSectors.length === 0) {
      const units = await this.listUnitsWithSummary();
      return {
        unit: units.find((u) => u.id === uid) || null,
        reorganizedCount: 0,
        floorsReorganized: [],
        relocatedMachines: [],
        units,
      };
    }

    const targetFloor =
      floorLevel !== null && floorLevel !== undefined && floorLevel !== ''
        ? normalizeFloorLevel(floorLevel)
        : null;

    const round2 = (v) => Number(Number(v).toFixed(2));
    const byFloor = new Map();
    for (const s of allSectors) {
      const fl = normalizeFloorLevel(s.floor_level);
      if (targetFloor !== null && fl !== targetFloor) continue;
      if (!byFloor.has(fl)) byFloor.set(fl, []);
      byFloor.get(fl).push(s);
    }

    const corporateThemes = new Set(['LOBBY', 'OPEN', 'EXEC', 'MEET']);
    const isCorporateUnit =
      String(unit.unit_type || '').toUpperCase() === 'SEDE' ||
      allSectors.some((s) => corporateThemes.has(String(s.room_theme || '').toUpperCase()));

    const relocatedMachines = [];
    const floorsReorganized = [];
    let reorganizedCount = 0;

    for (const [fl, list] of [...byFloor.entries()].sort((a, b) => a[0] - b[0])) {
      if (!list.length) continue;

      const autoSize = this.computeAutoSectorSize(list);
      const roomW = round2(
        isCorporateUnit
          ? Math.min(11.5, Math.max(9.0, autoSize.width || 10.5))
          : Math.min(10.5, Math.max(8.0, autoSize.width || 9.0))
      );
      const roomD = round2(
        isCorporateUnit
          ? Math.min(6.0, Math.max(4.8, autoSize.depth || 5.2))
          : Math.min(5.8, Math.max(4.5, autoSize.depth || 5.0))
      );
      const corridorGap = isCorporateUnit ? 2.2 : 2.0;

      // Prioriza Recepção/Lobby/Gabinete no início da ala frontal, mantendo ordem estável dos demais
      const themePriority = (sec) => {
        const t = String(sec.room_theme || '').toUpperCase();
        if (t === 'LOBBY' || t === 'REC') return 0;
        if (t === 'EXEC') return 1;
        if (t === 'MEET') return 2;
        if (t === 'TI') return 8;
        return 4;
      };
      const ordered = [...list].sort(
        (a, b) =>
          themePriority(a) - themePriority(b) ||
          Number(a.id) - Number(b.id)
      );

      const n = ordered.length;
      const numCorridors = n <= 6 ? 1 : Math.ceil(n / 6);
      const colsPerCorridor =
        n <= 2 ? 1 : Math.max(2, Math.min(3, Math.ceil(n / (numCorridors * 2))));
      const blockCapacity = colsPerCorridor * 2;
      const blockStrideZ = 2 * roomD + corridorGap;

      // Gera slots equilibrados bloco por bloco, alternando Norte e Sul em cada coluna
      const slots = [];
      for (let b = 0; b < numCorridors; b += 1) {
        const corridorCenterZ = b * blockStrideZ;
        const northZ = round2(corridorCenterZ - (corridorGap / 2 + roomD / 2));
        const southZ = round2(corridorCenterZ + (corridorGap / 2 + roomD / 2));
        for (let c = 0; c < colsPerCorridor; c += 1) {
          const cx = round2((c - (colsPerCorridor - 1) / 2) * roomW);
          slots.push({ bounds_x: cx, bounds_z: northZ });
          slots.push({ bounds_x: cx, bounds_z: southZ });
        }
      }

      // Garante slots extras caso blockCapacity < n (segurança)
      while (slots.length < n) {
        const b = Math.floor(slots.length / blockCapacity);
        const localIdx = slots.length % blockCapacity;
        const col = Math.floor(localIdx / 2);
        const isSouth = localIdx % 2 === 1;
        const corridorCenterZ = b * blockStrideZ;
        slots.push({
          bounds_x: round2((col - (colsPerCorridor - 1) / 2) * roomW),
          bounds_z: round2(
            corridorCenterZ + (isSouth ? 1 : -1) * (corridorGap / 2 + roomD / 2)
          ),
        });
      }

      for (let i = 0; i < ordered.length; i += 1) {
        const sec = ordered[i];
        const target = slots[i];
        if (this.mode === 'mysql') {
          await this.pool.execute(
            `UPDATE sectors SET bounds_x = ?, bounds_z = ?, width_3d = ?, depth_3d = ? WHERE id = ?`,
            [target.bounds_x, target.bounds_z, roomW, roomD, sec.id]
          );
        } else {
          sec.bounds_x = target.bounds_x;
          sec.bounds_z = target.bounds_z;
          sec.width_3d = roomW;
          sec.depth_3d = roomD;
        }
        reorganizedCount += 1;

        const sectorMachines = await this.listMachines({ sectorId: sec.id });
        for (const m of sectorMachines) {
          const updatedMachine = await this.updateMachineLocation(m.id, {
            unitId: uid,
            sectorId: sec.id,
          });
          if (updatedMachine) relocatedMachines.push(updatedMachine);
        }
      }

      floorsReorganized.push({
        floor_level: fl,
        sectors_count: ordered.length,
        corridors_count: numCorridors,
        columns_per_wing: colsPerCorridor,
      });
    }

    const units = await this.listUnitsWithSummary();
    return {
      unit: units.find((u) => u.id === uid) || null,
      reorganizedCount,
      floorsReorganized,
      relocatedMachines,
      units,
    };
  }

  /**
   * Tamanho automático do novo setor: usa a medida predominante da unidade,
   * para que a sala nova encaixe na malha existente em vez de criar um bloco
   * de dimensão arbitrária. Sem setores, cai no padrão 9 x 5.
   */
  computeAutoSectorSize(existingSectors = []) {
    const mode = (values, fallback) => {
      if (!values.length) return fallback;
      const counts = new Map();
      for (const v of values) {
        const key = Number(v).toFixed(2);
        counts.set(key, (counts.get(key) || 0) + 1);
      }
      let best = null;
      let bestCount = -1;
      for (const [key, count] of counts) {
        if (count > bestCount) {
          best = Number(key);
          bestCount = count;
        }
      }
      return Number.isFinite(best) ? best : fallback;
    };

    const widths = existingSectors.map((s) => Number(s.width_3d)).filter((v) => Number.isFinite(v) && v > 0);
    const depths = existingSectors.map((s) => Number(s.depth_3d)).filter((v) => Number.isFinite(v) && v > 0);

    return {
      width: mode(widths, 9.0),
      depth: mode(depths, 5.0),
    };
  }

  async findUnitById(unitId) {
    const id = Number(unitId);
    if (!Number.isFinite(id) || id <= 0) return null;
    if (this.mode === 'mysql') {
      const cached = this._getHotCache('units_map');
      if (cached.hit) {
        if (cached.value.has(id)) {
          return cached.value.get(id);
        }
        // Defesa contra cache-miss negativo (ex: INSERT recém-concluído ou processo paralelo)
        const [rows] = await this.pool.execute(
          'SELECT * FROM health_units WHERE id = ? AND is_active = 1 LIMIT 1',
          [id]
        );
        if (rows[0]) {
          cached.value.set(id, rows[0]);
          return rows[0];
        }
        return null;
      }
      const [allRows] = await this.pool.query('SELECT * FROM health_units WHERE is_active = 1');
      const map = new Map();
      for (const r of allRows) map.set(Number(r.id), r);
      this._setHotCache('units_map', map, 60000);
      return map.get(id) || null;
    }
    return this.units.find((u) => u.id === id) || null;
  }

  async findSectorById(sectorId) {
    const id = Number(sectorId);
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM sectors WHERE id = ? LIMIT 1',
        [id]
      );
      return rows[0] || null;
    }
    return this.sectors.find((s) => s.id === id) || null;
  }

  async listSectorsByUnit(unitId) {
    const uid = Number(unitId);
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM sectors WHERE unit_id = ? ORDER BY id ASC',
        [uid]
      );
      return rows;
    }
    return this.sectors.filter((s) => s.unit_id === uid);
  }

  async createUnit({
    name,
    code = '',
    unitType = 'USF',
    neighborhood = '',
    address = '',
    createDefaultSectors = true,
    corporateTemplate = null,
  }) {
    const cleanName = String(name || '').trim().slice(0, 120);
    if (!cleanName) {
      throw createDomainError('O nome da unidade de saúde é obrigatório.', 400);
    }

    const cleanType = String(unitType || 'USF').trim().toUpperCase();
    if (!ALLOWED_UNIT_TYPES.has(cleanType)) {
      throw createDomainError(
        `Tipo de unidade inválido (${cleanType}). Use: USF, POLICLINICA, CAPS, UPA, HOSPITAL, CEO ou SEDE.`,
        400
      );
    }

    const cleanAddress = String(address || '').trim().slice(0, 255) || 'Ipojuca - PE';
    const explicitNeighborhood = sanitizeNeighborhood(neighborhood);
    const cleanNeighborhood =
      explicitNeighborhood || inferUnitNeighborhood(cleanName, cleanAddress);
    const allUnits = await this.listUnitsWithSummary();
    const existingCodes = new Set(allUnits.map((u) => String(u.code || '').toUpperCase()));

    let finalCode;
    const rawExplicitCode = String(code || '').trim();
    if (rawExplicitCode) {
      finalCode = normalizeCode(rawExplicitCode, cleanName, 'UNI');
      if (existingCodes.has(finalCode)) {
        throw createDomainError(`Já existe uma unidade com a sigla '${finalCode}'.`, 409);
      }
    } else {
      const baseCode = normalizeCode('', cleanName, 'UNI').slice(0, 20);
      finalCode = baseCode;
      let suffix = 2;
      while (existingCodes.has(finalCode)) {
        finalCode = `${baseCode.slice(0, 16)}-${suffix}`;
        suffix += 1;
      }
    }

    let createdUnitId;
    if (this.mode === 'mysql') {
      const [result] = await this.pool.execute(
        `INSERT INTO health_units (code, name, unit_type, neighborhood, address, is_active)
         VALUES (?, ?, ?, ?, ?, 1)`,
        [finalCode, cleanName, cleanType, cleanNeighborhood, cleanAddress]
      );
      createdUnitId = Number(result.insertId);
      // Invalida hot-cache imediatamente antes de criar setores padrão (evita 404 falso em findUnitById)
      this._invalidateHotCache('units_map');
    } else {
      createdUnitId =
        this.units.reduce((maxId, u) => Math.max(maxId, Number(u.id || 0)), 0) + 1;
      this.units.push({
        id: createdUnitId,
        code: finalCode,
        name: cleanName,
        unit_type: cleanType,
        neighborhood: cleanNeighborhood,
        address: cleanAddress,
        is_active: 1,
      });
    }

    const useCorporate2Floor =
      corporateTemplate === true ||
      (cleanType === 'SEDE' && createDefaultSectors !== false && corporateTemplate !== false);

    const defaultTemplates = useCorporate2Floor
      ? CORPORATE_2FLOOR_TEMPLATE
      : createDefaultSectors !== false
        ? [
            { code: 'REC', name: 'Recepção e Triagem', roomTheme: 'REC', floorLevel: 1, boundsX: -4.5, boundsZ: -5.5, width3d: 9.0, depth3d: 5.0 },
            { code: 'CONS-01', name: 'Consultório Médico 01', roomTheme: 'CONS', floorLevel: 1, boundsX: 4.5, boundsZ: -5.5, width3d: 9.0, depth3d: 5.0 },
            { code: 'FARM', name: 'Farmácia e Vacinação', roomTheme: 'FARM', floorLevel: 1, boundsX: -4.5, boundsZ: 1.5, width3d: 9.0, depth3d: 5.0 },
            { code: 'ADM', name: 'Coordenação / Enfermagem', roomTheme: 'ADM', floorLevel: 1, boundsX: 4.5, boundsZ: 1.5, width3d: 9.0, depth3d: 5.0 },
          ]
        : cleanType === 'SEDE'
          ? [
              { code: 'HALL-REC', name: 'Recepção & Protocolo', roomTheme: 'LOBBY', floorLevel: 1, boundsX: -5.25, boundsZ: -3.7, width3d: 10.5, depth3d: 5.2 },
            ]
          : [
              { code: 'REC', name: 'Recepção e Triagem', roomTheme: 'REC', floorLevel: 1, boundsX: -4.5, boundsZ: -5.5, width3d: 9.0, depth3d: 5.0 },
            ];

    for (const tpl of defaultTemplates) {
      await this.createSector(createdUnitId, {
        name: tpl.name,
        code: tpl.code,
        roomTheme: tpl.roomTheme,
        floorLevel: tpl.floorLevel || 1,
        boundsX: tpl.boundsX,
        boundsZ: tpl.boundsZ,
        width3d: tpl.width3d || 9.0,
        depth3d: tpl.depth3d || 5.0,
      });
    }

    this._invalidateHotCache('units_map');
    const units = await this.listUnitsWithSummary();
    return units.find((u) => u.id === createdUnitId) || null;
  }

  async applyCorporateTemplate(unitId) {
    const uid = Number(unitId);
    const unit = await this.findUnitById(uid);
    if (!unit) {
      throw createDomainError('Unidade de saúde não encontrada.', 404);
    }

    // Garante tipo empresarial SEDE
    if (unit.unit_type !== 'SEDE') {
      await this.updateUnit(uid, { unitType: 'SEDE' });
    }

    const existingSectors = await this.listSectorsByUnit(uid);
    const unitMachines = await this.listMachines({ unitId: uid });
    const occupiedSectorIds = new Set(unitMachines.map((m) => Number(m.sector_id)));

    // Se nenhuma sala possui máquina vinculada, limpa os setores vazios para montar a planta limpa de 2 andares
    let removedEmptyCount = 0;
    if (occupiedSectorIds.size === 0 && existingSectors.length > 0) {
      if (this.mode === 'mysql') {
        await this.pool.execute('DELETE FROM sectors WHERE unit_id = ?', [uid]);
      } else {
        this.sectors = this.sectors.filter((s) => Number(s.unit_id) !== uid);
      }
      removedEmptyCount = existingSectors.length;
    }

    const currentAfterCleanup = await this.listSectorsByUnit(uid);
    const existingCodes = new Set(currentAfterCleanup.map((s) => String(s.code || '').toUpperCase()));
    const createdSectors = [];

    for (const tpl of CORPORATE_2FLOOR_TEMPLATE) {
      if (existingCodes.has(tpl.code.toUpperCase())) continue;
      // Verifica se o slot exato já está ocupado no mesmo pavimento; se sim, usa alocador automático do andar
      const sameFloor = (await this.listSectorsByUnit(uid)).filter(
        (s) => normalizeFloorLevel(s.floor_level) === tpl.floorLevel
      );
      const slotOccupied = sameFloor.some(
        (s) =>
          Math.abs(Number(s.bounds_x || 0) - tpl.boundsX) < (tpl.width3d + Number(s.width_3d || 9)) / 2 - 0.2 &&
          Math.abs(Number(s.bounds_z || 0) - tpl.boundsZ) < (tpl.depth3d + Number(s.depth_3d || 5)) / 2 - 0.2
      );
      const created = await this.createSector(uid, {
        name: tpl.name,
        code: tpl.code,
        roomTheme: tpl.roomTheme,
        floorLevel: tpl.floorLevel,
        boundsX: slotOccupied ? undefined : tpl.boundsX,
        boundsZ: slotOccupied ? undefined : tpl.boundsZ,
        width3d: tpl.width3d,
        depth3d: tpl.depth3d,
      });
      createdSectors.push(created);
      existingCodes.add(created.code.toUpperCase());
    }

    const units = await this.listUnitsWithSummary();
    return {
      unit: units.find((u) => u.id === uid) || null,
      createdCount: createdSectors.length,
      removedEmptyCount,
      preservedOccupiedSectors: occupiedSectorIds.size,
      units,
    };
  }

  async updateUnit(unitId, { name, code, unitType, neighborhood, address } = {}) {
    const id = Number(unitId);
    const existing = await this.findUnitById(id);
    if (!existing) {
      throw createDomainError('Unidade de saúde não encontrada.', 404);
    }

    const cleanName =
      name !== undefined ? String(name || '').trim().slice(0, 120) : existing.name;
    if (!cleanName) {
      throw createDomainError('O nome da unidade de saúde é obrigatório.', 400);
    }

    const cleanType =
      unitType !== undefined
        ? String(unitType || 'USF').trim().toUpperCase()
        : existing.unit_type;
    if (!ALLOWED_UNIT_TYPES.has(cleanType)) {
      throw createDomainError(`Tipo de unidade inválido (${cleanType}).`, 400);
    }

    const cleanAddress =
      address !== undefined
        ? String(address || '').trim().slice(0, 255) || 'Ipojuca - PE'
        : existing.address;

    const cleanNeighborhood =
      neighborhood !== undefined
        ? sanitizeNeighborhood(neighborhood)
        : sanitizeNeighborhood(existing.neighborhood);

    let finalCode = existing.code;
    if (code !== undefined && String(code).trim()) {
      finalCode = normalizeCode(code, cleanName, existing.code);
      const allUnits = await this.listUnitsWithSummary();
      if (allUnits.some((u) => u.id !== id && String(u.code).toUpperCase() === finalCode)) {
        throw createDomainError(`Já existe outra unidade com a sigla '${finalCode}'.`, 409);
      }
    }

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE health_units SET code = ?, name = ?, unit_type = ?, neighborhood = ?, address = ? WHERE id = ?`,
        [finalCode, cleanName, cleanType, cleanNeighborhood, cleanAddress, id]
      );
    } else {
      existing.code = finalCode;
      existing.name = cleanName;
      existing.unit_type = cleanType;
      existing.neighborhood = cleanNeighborhood;
      existing.address = cleanAddress;
    }

    this._invalidateHotCache('units_map');
    const units = await this.listUnitsWithSummary();
    return units.find((u) => u.id === id) || null;
  }

  async deleteUnit(unitId, { targetUnitId, targetSectorId } = {}) {
    const id = Number(unitId);
    const existing = await this.findUnitById(id);
    if (!existing) {
      throw createDomainError('Unidade de saúde não encontrada.', 404);
    }

    const allUnits = await this.listUnitsWithSummary();
    const otherUnits = allUnits.filter((u) => u.id !== id);
    if (otherUnits.length === 0) {
      throw createDomainError(
        'Não é possível excluir a única unidade ativa do sistema. Crie outra unidade antes.',
        400
      );
    }

    const unitMachines = await this.listMachines({ unitId: id });
    let destUnit = null;
    let destSector = null;
    const relocatedMachines = [];

    if (unitMachines.length > 0) {
      destUnit = targetUnitId
        ? otherUnits.find((u) => u.id === Number(targetUnitId))
        : otherUnits[0];
      if (!destUnit) {
        throw createDomainError('Unidade de destino inválida para realocação das máquinas.', 400);
      }

      let destSectors = await this.listSectorsByUnit(destUnit.id);
      if (destSectors.length === 0) {
        const fallbackSector = await this.createSector(destUnit.id, {
          name: 'Recepção Geral',
          code: 'REC',
          roomTheme: 'REC',
        });
        destSectors = [fallbackSector];
      }

      destSector = targetSectorId
        ? destSectors.find((s) => s.id === Number(targetSectorId))
        : destSectors[0];
      if (!destSector) {
        destSector = destSectors[0];
      }

      for (const m of unitMachines) {
        const updated = await this.updateMachineLocation(m.id, {
          unitId: destUnit.id,
          sectorId: destSector.id,
        });
        if (updated) relocatedMachines.push(updated);
      }

      if (this.mode === 'mysql') {
        await this.pool.execute(
          'UPDATE machines SET unit_id = ?, sector_id = ?, updated_at = NOW() WHERE unit_id = ?',
          [destUnit.id, destSector.id, id]
        );
      } else {
        for (const m of this.machines) {
          if (m.unit_id === id) {
            m.unit_id = destUnit.id;
            m.sector_id = destSector.id;
          }
        }
      }
    }

    if (this.mode === 'mysql') {
      await this.pool.execute('DELETE FROM sectors WHERE unit_id = ?', [id]);
      await this.pool.execute('DELETE FROM health_units WHERE id = ?', [id]);
      this._invalidateHotCache('units_map');
      this._invalidateUnitProbeBundleCache(id);
    } else {
      this.sectors = this.sectors.filter((s) => s.unit_id !== id);
      this.units = this.units.filter((u) => u.id !== id);
    }

    return {
      deletedId: id,
      deletedName: existing.name,
      relocatedMachinesCount: relocatedMachines.length,
      relocatedMachines,
      targetUnitId: destUnit?.id || null,
      targetSectorId: destSector?.id || null,
    };
  }

  async createSector(
    unitId,
    { name, code = '', roomTheme, floorLevel = 1, boundsX, boundsZ, width3d, depth3d, autoSize = false } = {}
  ) {
    const uid = Number(unitId);
    const unit = await this.findUnitById(uid);
    if (!unit) {
      throw createDomainError('Unidade de saúde não encontrada.', 404);
    }

    const cleanName = String(name || '').trim().slice(0, 100);
    if (!cleanName) {
      throw createDomainError('O nome do setor é obrigatório.', 400);
    }

    const resolvedFloor = normalizeFloorLevel(floorLevel);
    const resolvedTheme = normalizeRoomTheme(roomTheme, code, cleanName, unit.unit_type);
    const existingSectors = await this.listSectorsByUnit(uid);
    const sameFloorSectors = existingSectors.filter(
      (s) => normalizeFloorLevel(s.floor_level) === resolvedFloor
    );
    const existingCodes = new Set(existingSectors.map((s) => String(s.code || '').toUpperCase()));

    let finalCode;
    const rawExplicitCode = String(code || '').trim();
    if (rawExplicitCode) {
      finalCode = normalizeCode(rawExplicitCode, cleanName, resolvedTheme);
      if (existingCodes.has(finalCode)) {
        throw createDomainError(
          `Já existe um setor com a sigla '${finalCode}' nesta unidade.`,
          409
        );
      }
    } else {
      const baseCode = normalizeCode('', cleanName, resolvedTheme).slice(0, 18);
      finalCode = baseCode;
      let suffix = 2;
      while (existingCodes.has(finalCode)) {
        finalCode = `${baseCode.slice(0, 14)}-${suffix}`;
        suffix += 1;
      }
    }

    const autoSizeValues = this.computeAutoSectorSize(
      sameFloorSectors.length > 0 ? sameFloorSectors : existingSectors
    );
    const wantsAutoSize =
      autoSize === true ||
      width3d === undefined ||
      width3d === null ||
      width3d === '' ||
      depth3d === undefined ||
      depth3d === null ||
      depth3d === '';

    const rawW = wantsAutoSize ? autoSizeValues.width : width3d;
    const rawD = wantsAutoSize ? autoSizeValues.depth : depth3d;
    const resolvedW = Math.min(24, Math.max(4, Number(rawW || 9.0) || 9.0));
    const resolvedD = Math.min(16, Math.max(3.5, Number(rawD || 5.0) || 5.0));

    const hasManualX =
      boundsX !== undefined && boundsX !== null && boundsX !== '' && Number.isFinite(Number(boundsX));
    const hasManualZ =
      boundsZ !== undefined && boundsZ !== null && boundsZ !== '' && Number.isFinite(Number(boundsZ));

    const slot =
      hasManualX && hasManualZ
        ? { bounds_x: Number(boundsX), bounds_z: Number(boundsZ) }
        : this.computeNextFreeSectorSlot(sameFloorSectors, resolvedW, resolvedD, existingSectors);

    if (this.mode === 'mysql') {
      const [result] = await this.pool.execute(
        `INSERT INTO sectors (unit_id, code, name, room_theme, floor_level, bounds_x, bounds_z, width_3d, depth_3d)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [uid, finalCode, cleanName, resolvedTheme, resolvedFloor, slot.bounds_x, slot.bounds_z, resolvedW, resolvedD]
      );
      return this.findSectorById(result.insertId);
    }

    const nextId =
      this.sectors.reduce((maxId, s) => Math.max(maxId, Number(s.id || 0)), 0) + 1;
    const sector = {
      id: nextId,
      unit_id: uid,
      code: finalCode,
      name: cleanName,
      room_theme: resolvedTheme,
      floor_level: resolvedFloor,
      bounds_x: slot.bounds_x,
      bounds_z: slot.bounds_z,
      width_3d: resolvedW,
      depth_3d: resolvedD,
    };
    this.sectors.push(sector);
    return sector;
  }

  async updateSector(
    sectorId,
    { name, code, roomTheme, floorLevel, boundsX, boundsZ, width3d, depth3d } = {}
  ) {
    const id = Number(sectorId);
    const existing = await this.findSectorById(id);
    if (!existing) {
      throw createDomainError('Setor não encontrado.', 404);
    }

    const unit = await this.findUnitById(existing.unit_id);
    const cleanName =
      name !== undefined ? String(name || '').trim().slice(0, 100) : existing.name;
    if (!cleanName) {
      throw createDomainError('O nome do setor é obrigatório.', 400);
    }

    const siblings = await this.listSectorsByUnit(existing.unit_id);
    let finalCode = existing.code;
    if (code !== undefined && String(code).trim()) {
      finalCode = normalizeCode(code, cleanName, existing.code);
      if (siblings.some((s) => s.id !== id && String(s.code).toUpperCase() === finalCode)) {
        throw createDomainError(
          `Já existe outro setor com a sigla '${finalCode}' nesta unidade.`,
          409
        );
      }
    }

    const resolvedTheme =
      roomTheme !== undefined
        ? normalizeRoomTheme(roomTheme, finalCode, cleanName, unit?.unit_type)
        : existing.room_theme || normalizeRoomTheme('', finalCode, cleanName, unit?.unit_type);

    const resolvedFloor =
      floorLevel !== undefined && floorLevel !== '' && Number.isFinite(Number(floorLevel))
        ? normalizeFloorLevel(floorLevel)
        : normalizeFloorLevel(existing.floor_level);

    const resolvedW =
      width3d !== undefined && width3d !== '' && Number.isFinite(Number(width3d))
        ? Math.min(24, Math.max(4, Number(width3d)))
        : Number(existing.width_3d || 9.0);
    const resolvedD =
      depth3d !== undefined && depth3d !== '' && Number.isFinite(Number(depth3d))
        ? Math.min(16, Math.max(3.5, Number(depth3d)))
        : Number(existing.depth_3d || 5.0);
    const resolvedX =
      boundsX !== undefined && boundsX !== '' && Number.isFinite(Number(boundsX))
        ? Number(boundsX)
        : Number(existing.bounds_x || 0);
    const resolvedZ =
      boundsZ !== undefined && boundsZ !== '' && Number.isFinite(Number(boundsZ))
        ? Number(boundsZ)
        : Number(existing.bounds_z || 0);

    const positionChanged =
      resolvedX !== Number(existing.bounds_x) ||
      resolvedZ !== Number(existing.bounds_z) ||
      resolvedFloor !== normalizeFloorLevel(existing.floor_level);

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE sectors
         SET code = ?, name = ?, room_theme = ?, floor_level = ?, bounds_x = ?, bounds_z = ?, width_3d = ?, depth_3d = ?
         WHERE id = ?`,
        [finalCode, cleanName, resolvedTheme, resolvedFloor, resolvedX, resolvedZ, resolvedW, resolvedD, id]
      );
    } else {
      existing.code = finalCode;
      existing.name = cleanName;
      existing.room_theme = resolvedTheme;
      existing.floor_level = resolvedFloor;
      existing.bounds_x = resolvedX;
      existing.bounds_z = resolvedZ;
      existing.width_3d = resolvedW;
      existing.depth_3d = resolvedD;
    }

    if (positionChanged) {
      const machinesInSector = await this.listMachines({ sectorId: id });
      for (const m of machinesInSector) {
        await this.updateMachineLocation(m.id, {
          unitId: existing.unit_id,
          sectorId: id,
        });
      }
    }

    return this.findSectorById(id);
  }

  async deleteSector(sectorId, { targetSectorId } = {}) {
    const id = Number(sectorId);
    const existing = await this.findSectorById(id);
    if (!existing) {
      throw createDomainError('Setor não encontrado.', 404);
    }

    const siblings = (await this.listSectorsByUnit(existing.unit_id)).filter((s) => s.id !== id);
    const sectorMachines = await this.listMachines({ sectorId: id });
    let destSector = null;
    const relocatedMachines = [];

    if (sectorMachines.length > 0) {
      if (targetSectorId) {
        destSector = await this.findSectorById(targetSectorId);
        if (
          !destSector ||
          Number(destSector.id) === id ||
          Number(destSector.unit_id) !== Number(existing.unit_id)
        ) {
          throw createDomainError(
            'Setor de destino inválido: escolha um setor da mesma unidade.',
            400
          );
        }
      } else if (siblings.length > 0) {
        destSector = siblings[0];
      } else {
        throw createDomainError(
          'Este é o único setor da unidade e possui computadores vinculados. Crie outro setor antes de excluí-lo.',
          409
        );
      }

      for (const m of sectorMachines) {
        const updated = await this.updateMachineLocation(m.id, {
          unitId: destSector.unit_id,
          sectorId: destSector.id,
        });
        if (updated) relocatedMachines.push(updated);
      }
    }

    if (this.mode === 'mysql') {
      await this.pool.execute('DELETE FROM sectors WHERE id = ?', [id]);
    } else {
      this.sectors = this.sectors.filter((s) => s.id !== id);
    }

    return {
      deletedId: id,
      unitId: existing.unit_id,
      deletedName: existing.name,
      relocatedMachinesCount: relocatedMachines.length,
      relocatedMachines,
      targetSectorId: destSector?.id || null,
    };
  }

  // =========================================================================
  // CICLO #70 — Políticas de Bloqueio de Sites e Programas (MySQL + Memory)
  // =========================================================================
  async assertPolicyScopeExists(scopeType, scopeId) {
    if (scopeType === 'GLOBAL') return null;
    if (scopeType === 'UNIT') {
      const u = await this.findUnitById(scopeId);
      if (!u) throw createDomainError('Unidade de saúde não encontrada para esta política.', 404);
      return u;
    }
    if (scopeType === 'SECTOR') {
      const s = await this.findSectorById(scopeId);
      if (!s) throw createDomainError('Setor não encontrado para esta política.', 404);
      return s;
    }
    if (scopeType === 'MACHINE') {
      const m = await this.findMachineById(scopeId);
      if (!m) throw createDomainError('Computador não encontrado para esta política.', 404);
      return m;
    }
    throw createDomainError('Escopo de política inválido.', 400);
  }

  async listEndpointPolicies() {
    if (this.mode === 'mysql') {
      const cached = this._getHotCache('endpoint_policies');
      if (cached.hit) return cached.value;
      const [rows] = await this.pool.query(
        `SELECT * FROM endpoint_policies
         ORDER BY FIELD(scope_type, 'GLOBAL', 'UNIT', 'SECTOR', 'MACHINE'), id ASC`
      );
      return this._setHotCache('endpoint_policies', rows.map(normalizeStoredPolicyRow), 60000);
    }
    const order = { GLOBAL: 0, UNIT: 1, SECTOR: 2, MACHINE: 3 };
    return [...this.endpointPolicies]
      .sort((a, b) => (order[a.scope_type] ?? 9) - (order[b.scope_type] ?? 9) || a.id - b.id)
      .map(normalizeStoredPolicyRow);
  }

  async findEndpointPolicyById(policyId) {
    const id = Number(policyId);
    if (!Number.isInteger(id) || id <= 0) return null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM endpoint_policies WHERE id = ? LIMIT 1',
        [id]
      );
      return rows[0] ? normalizeStoredPolicyRow(rows[0]) : null;
    }
    const found = this.endpointPolicies.find((p) => Number(p.id) === id);
    return found ? normalizeStoredPolicyRow(found) : null;
  }

  async listPolicyCategories() {
    if (this.mode === 'mysql') {
      const cached = this._getHotCache('policy_categories');
      if (cached.hit) return cached.value;
      const [rows] = await this.pool.query(
        `SELECT * FROM endpoint_policy_categories ORDER BY is_system DESC, label ASC`
      );
      const result =
        rows.length === 0
          ? getDefaultPolicyCategories().map(normalizeStoredCategoryRow)
          : rows.map(normalizeStoredCategoryRow);
      return this._setHotCache('policy_categories', result, 60000);
    }
    return [...(this.policyCategories || getDefaultPolicyCategories())]
      .sort((a, b) => Number(b.is_system || 0) - Number(a.is_system || 0) || String(a.label).localeCompare(String(b.label)))
      .map(normalizeStoredCategoryRow);
  }

  async findPolicyCategoryByKey(categoryKey) {
    const key = String(categoryKey || '').trim().toUpperCase();
    if (!key) return null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM endpoint_policy_categories WHERE category_key = ? LIMIT 1',
        [key]
      );
      return rows[0] ? normalizeStoredCategoryRow(rows[0]) : null;
    }
    const found = (this.policyCategories || []).find(
      (c) => String(c.key || c.category_key).toUpperCase() === key
    );
    return found ? normalizeStoredCategoryRow(found) : null;
  }

  async createPolicyCategory(rawPayload, userId = null) {
    const data = validateCategoryPayload(rawPayload);
    const existing = await this.findPolicyCategoryByKey(data.key);
    if (existing) {
      throw createDomainError(`Já existe uma categoria com o código "${data.key}".`, 409);
    }
    const cleanUserId = userId ? Number(userId) : null;

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO endpoint_policy_categories (category_key, label, description, domains, is_system, updated_by_user_id)
         VALUES (?, ?, ?, ?, 0, ?)`,
        [data.key, data.label, data.description, JSON.stringify(data.domains), cleanUserId]
      );
      this._invalidateHotCache('policy_categories');
      return this.findPolicyCategoryByKey(data.key);
    }

    const nowIso = new Date().toISOString();
    const record = {
      key: data.key,
      label: data.label,
      description: data.description,
      domains: data.domains,
      is_system: 0,
      updated_by_user_id: cleanUserId,
      created_at: nowIso,
      updated_at: nowIso,
    };
    this.policyCategories.push(record);
    return normalizeStoredCategoryRow(record);
  }

  async updatePolicyCategory(categoryKey, rawPayload, userId = null) {
    const existing = await this.findPolicyCategoryByKey(categoryKey);
    if (!existing) {
      throw createDomainError('Categoria de bloqueio não encontrada.', 404);
    }
    const merged = {
      label: rawPayload.label !== undefined ? rawPayload.label : existing.label,
      description: rawPayload.description !== undefined ? rawPayload.description : existing.description,
      domains: rawPayload.domains !== undefined ? rawPayload.domains : existing.domains,
    };
    const data = validateCategoryPayload(merged, { existingKey: existing.key });
    const cleanUserId = userId ? Number(userId) : null;

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE endpoint_policy_categories
            SET label = ?, description = ?, domains = ?, updated_by_user_id = ?, updated_at = NOW()
          WHERE category_key = ?`,
        [data.label, data.description, JSON.stringify(data.domains), cleanUserId, existing.key]
      );
      this._invalidateHotCache('policy_categories');
      return this.findPolicyCategoryByKey(existing.key);
    }

    const idx = this.policyCategories.findIndex(
      (c) => String(c.key || c.category_key).toUpperCase() === existing.key
    );
    if (idx === -1) throw createDomainError('Categoria de bloqueio não encontrada.', 404);
    this.policyCategories[idx] = {
      ...this.policyCategories[idx],
      label: data.label,
      description: data.description,
      domains: data.domains,
      updated_by_user_id: cleanUserId,
      updated_at: new Date().toISOString(),
    };
    return normalizeStoredCategoryRow(this.policyCategories[idx]);
  }

  async resetPolicyCategory(categoryKey, userId = null) {
    const key = String(categoryKey || '').trim().toUpperCase();
    const factory = POLICY_CATEGORY_MAP.get(key);
    if (!factory) {
      throw createDomainError('Somente categorias padrão de fábrica podem ser restauradas.', 400);
    }
    return this.updatePolicyCategory(
      key,
      {
        label: factory.label,
        description: factory.description,
        domains: [...factory.domains],
      },
      userId
    );
  }

  async deletePolicyCategory(categoryKey) {
    const existing = await this.findPolicyCategoryByKey(categoryKey);
    if (!existing) {
      throw createDomainError('Categoria de bloqueio não encontrada.', 404);
    }
    if (existing.is_system) {
      throw createDomainError(
        'Categorias padrão do sistema não podem ser excluídas (você pode editá-las ou restaurá-las).',
        409
      );
    }
    const allPolicies = await this.listEndpointPolicies();
    const usingCount = allPolicies.filter((p) => (p.block_categories || []).includes(existing.key)).length;
    if (usingCount > 0) {
      throw createDomainError(
        `Esta categoria está em uso por ${usingCount} política(s). Remova-a das políticas antes de excluir.`,
        409
      );
    }

    if (this.mode === 'mysql') {
      await this.pool.execute('DELETE FROM endpoint_policy_categories WHERE category_key = ?', [existing.key]);
      this._invalidateHotCache('policy_categories');
    } else {
      this.policyCategories = this.policyCategories.filter(
        (c) => String(c.key || c.category_key).toUpperCase() !== existing.key
      );
    }
    return existing;
  }

  async getDynamicPolicyCatalog() {
    const [categories, policies] = await Promise.all([
      this.listPolicyCategories(),
      this.listEndpointPolicies(),
    ]);
    const usageCount = new Map();
    for (const p of policies) {
      for (const k of p.block_categories || []) {
        usageCount.set(k, (usageCount.get(k) || 0) + 1);
      }
    }
    const enriched = categories.map((c) => ({
      ...c,
      policies_using_count: usageCount.get(c.key) || 0,
    }));
    return getPolicyCatalog(enriched);
  }

  async createEndpointPolicy(rawPayload, userId = null) {
    const categories = await this.listPolicyCategories();
    const validCatKeys = new Set(categories.map((c) => c.key));
    const data = validatePolicyPayload(rawPayload, validCatKeys);
    await this.assertPolicyScopeExists(data.scope_type, data.scope_id);
    const cleanUserId = userId ? Number(userId) : null;

    if (this.mode === 'mysql') {
      const [result] = await this.pool.execute(
        `INSERT INTO endpoint_policies (
           name, description, scope_type, scope_id, is_enabled,
           block_categories, blocked_domains, allowed_domains,
           blocked_apps, allowed_apps,
           enforce_browser_policies, enforce_hosts_file, enforce_process_guard,
           created_by_user_id, updated_by_user_id
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.name,
          data.description,
          data.scope_type,
          data.scope_id,
          data.is_enabled,
          JSON.stringify(data.block_categories),
          JSON.stringify(data.blocked_domains),
          JSON.stringify(data.allowed_domains),
          JSON.stringify(data.blocked_apps),
          JSON.stringify(data.allowed_apps),
          data.enforce_browser_policies,
          data.enforce_hosts_file,
          data.enforce_process_guard,
          cleanUserId,
          cleanUserId,
        ]
      );
      this._invalidateHotCache('endpoint_policies');
      return this.findEndpointPolicyById(result.insertId);
    }

    const nowIso = new Date().toISOString();
    const record = {
      id: this.nextEndpointPolicyId++,
      ...data,
      created_by_user_id: cleanUserId,
      updated_by_user_id: cleanUserId,
      created_at: nowIso,
      updated_at: nowIso,
    };
    this.endpointPolicies.push(record);
    return normalizeStoredPolicyRow(record);
  }

  async updateEndpointPolicy(policyId, rawPayload, userId = null) {
    const id = Number(policyId);
    const existing = await this.findEndpointPolicyById(id);
    if (!existing) {
      throw createDomainError('Política de bloqueio não encontrada.', 404);
    }

    const mergedRaw = {
      ...existing,
      ...rawPayload,
    };
    const categories = await this.listPolicyCategories();
    const validCatKeys = new Set(categories.map((c) => c.key));
    const data = validatePolicyPayload(mergedRaw, validCatKeys);
    await this.assertPolicyScopeExists(data.scope_type, data.scope_id);
    const cleanUserId = userId ? Number(userId) : null;

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE endpoint_policies
            SET name = ?, description = ?, scope_type = ?, scope_id = ?, is_enabled = ?,
                block_categories = ?, blocked_domains = ?, allowed_domains = ?,
                blocked_apps = ?, allowed_apps = ?,
                enforce_browser_policies = ?, enforce_hosts_file = ?, enforce_process_guard = ?,
                updated_by_user_id = ?, updated_at = NOW()
          WHERE id = ?`,
        [
          data.name,
          data.description,
          data.scope_type,
          data.scope_id,
          data.is_enabled,
          JSON.stringify(data.block_categories),
          JSON.stringify(data.blocked_domains),
          JSON.stringify(data.allowed_domains),
          JSON.stringify(data.blocked_apps),
          JSON.stringify(data.allowed_apps),
          data.enforce_browser_policies,
          data.enforce_hosts_file,
          data.enforce_process_guard,
          cleanUserId,
          id,
        ]
      );
      this._invalidateHotCache('endpoint_policies');
      return this.findEndpointPolicyById(id);
    }

    const idx = this.endpointPolicies.findIndex((p) => Number(p.id) === id);
    if (idx === -1) throw createDomainError('Política de bloqueio não encontrada.', 404);
    this.endpointPolicies[idx] = {
      ...this.endpointPolicies[idx],
      ...data,
      updated_by_user_id: cleanUserId,
      updated_at: new Date().toISOString(),
    };
    return normalizeStoredPolicyRow(this.endpointPolicies[idx]);
  }

  async deleteEndpointPolicy(policyId) {
    const id = Number(policyId);
    const existing = await this.findEndpointPolicyById(id);
    if (!existing) {
      throw createDomainError('Política de bloqueio não encontrada.', 404);
    }

    if (this.mode === 'mysql') {
      await this.pool.execute('DELETE FROM endpoint_policies WHERE id = ?', [id]);
      this._invalidateHotCache('endpoint_policies');
    } else {
      this.endpointPolicies = this.endpointPolicies.filter((p) => Number(p.id) !== id);
    }
    return existing;
  }

  async getMachinePolicyStatus(machineId) {
    const id = Number(machineId);
    if (!Number.isInteger(id) || id <= 0) return null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM machine_policy_status WHERE machine_id = ? LIMIT 1',
        [id]
      );
      return rows[0] || null;
    }
    return this.machinePolicyStatuses.get(id) || null;
  }

  async listMachinePolicyStatuses() {
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query('SELECT * FROM machine_policy_status');
      const map = new Map();
      for (const r of rows) {
        map.set(Number(r.machine_id), r);
      }
      return map;
    }
    return new Map(this.machinePolicyStatuses.entries());
  }

  async upsertMachinePolicyAck(machineId, ackPayload = {}) {
    const id = Number(machineId);
    const appliedHash = String(ackPayload.applied_policy_hash || '').trim().slice(0, 64) || null;
    const rawStatus = String(ackPayload.status || 'APPLIED').trim().toUpperCase();
    const syncStatus = ['APPLIED', 'ERROR', 'PENDING'].includes(rawStatus) ? rawStatus : 'APPLIED';
    const lastError = ackPayload.error_message
      ? String(ackPayload.error_message).trim().slice(0, 255)
      : null;
    const blockedSitesCount = Math.max(0, Math.round(Number(ackPayload.blocked_sites_count || 0)));
    const blockedAppsCount = Math.max(0, Math.round(Number(ackPayload.blocked_apps_count || 0)));

    const eventsArr = Array.isArray(ackPayload.blocked_events)
      ? ackPayload.blocked_events.filter(Boolean)
      : [];
    const deltaEvents = eventsArr.length > 0
      ? eventsArr.length
      : Math.max(0, Math.round(Number(ackPayload.blocked_events_delta || 0)));
    const newestEventText = eventsArr.length > 0
      ? String(eventsArr[eventsArr.length - 1]).trim().slice(0, 255)
      : ackPayload.last_blocked_event
        ? String(ackPayload.last_blocked_event).trim().slice(0, 255)
        : null;

    const existing = await this.getMachinePolicyStatus(id);
    const nextTotalEvents = Number(existing?.blocked_events_total || 0) + deltaEvents;
    const resolvedLastEvent = newestEventText || existing?.last_blocked_event || null;
    const nowIso = new Date().toISOString();

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO machine_policy_status (
           machine_id, applied_policy_hash, applied_at, sync_status, last_error,
           blocked_sites_count, blocked_apps_count, blocked_events_total, last_blocked_event
         ) VALUES (?, ?, NOW(), ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           applied_policy_hash = VALUES(applied_policy_hash),
           applied_at = NOW(),
           sync_status = VALUES(sync_status),
           last_error = VALUES(last_error),
           blocked_sites_count = VALUES(blocked_sites_count),
           blocked_apps_count = VALUES(blocked_apps_count),
           blocked_events_total = VALUES(blocked_events_total),
           last_blocked_event = COALESCE(VALUES(last_blocked_event), last_blocked_event),
           updated_at = NOW()`,
        [
          id,
          appliedHash,
          syncStatus,
          lastError,
          blockedSitesCount,
          blockedAppsCount,
          nextTotalEvents,
          resolvedLastEvent,
        ]
      );
      return this.getMachinePolicyStatus(id);
    }

    const record = {
      machine_id: id,
      applied_policy_hash: appliedHash,
      applied_at: nowIso,
      sync_status: syncStatus,
      last_error: lastError,
      blocked_sites_count: blockedSitesCount,
      blocked_apps_count: blockedAppsCount,
      blocked_events_total: nextTotalEvents,
      last_blocked_event: resolvedLastEvent,
      updated_at: nowIso,
    };
    this.machinePolicyStatuses.set(id, record);
    return record;
  }

  async getEffectivePolicyHashForMachine(machine) {
    if (!machine) return null;
    const [allPolicies, categories] = await Promise.all([
      this.listEndpointPolicies(),
      this.listPolicyCategories(),
    ]);
    return resolveEffectivePolicyForMachine(machine, allPolicies, categories)?.policy_hash || null;
  }

  async getEffectivePolicyForMachine(machineOrId) {
    const machine =
      typeof machineOrId === 'object' && machineOrId !== null
        ? machineOrId
        : await this.findMachineById(machineOrId);
    if (!machine) return null;

    const [allPolicies, categories, statusRow] = await Promise.all([
      this.listEndpointPolicies(),
      this.listPolicyCategories(),
      this.getMachinePolicyStatus(machine.id),
    ]);

    const effective = resolveEffectivePolicyForMachine(machine, allPolicies, categories);
    const isHashMatch = Boolean(
      statusRow?.applied_policy_hash && statusRow.applied_policy_hash === effective.policy_hash
    );

    let syncState = 'PENDING';
    if (statusRow?.sync_status === 'ERROR' && isHashMatch) {
      syncState = 'ERROR';
    } else if (isHashMatch && statusRow?.sync_status === 'APPLIED') {
      syncState = 'APPLIED';
    } else if (!effective.has_active_restrictions && !statusRow) {
      syncState = 'NONE';
    }

    return {
      machine_id: Number(machine.id),
      hostname: machine.hostname,
      unit_id: Number(machine.unit_id),
      sector_id: Number(machine.sector_id),
      ...effective,
      sync: {
        status: syncState,
        is_synced: syncState === 'APPLIED' || syncState === 'NONE',
        applied_policy_hash: statusRow?.applied_policy_hash || null,
        applied_at: statusRow?.applied_at || null,
        last_error: statusRow?.last_error || null,
        blocked_events_total: Number(statusRow?.blocked_events_total || 0),
        last_blocked_event: statusRow?.last_blocked_event || null,
      },
    };
  }

  async getFleetPoliciesOverview() {
    const [policies, categories, units, allSectors, machines, statusMap] = await Promise.all([
      this.listEndpointPolicies(),
      this.listPolicyCategories(),
      this.listUnitsWithSummary(),
      this.mode === 'mysql'
        ? this.pool.query('SELECT * FROM sectors').then(([rows]) => rows)
        : Promise.resolve(this.sectors),
      this.listMachines({}),
      this.listMachinePolicyStatuses(),
    ]);

    const unitById = new Map(units.map((u) => [Number(u.id), u]));
    const sectorById = new Map(allSectors.map((s) => [Number(s.id), s]));
    const machineById = new Map(machines.map((m) => [Number(m.id), m]));

    let syncedMachines = 0;
    let pendingMachines = 0;
    let errorMachines = 0;
    let protectedMachines = 0;
    let totalBlockedEvents = 0;

    const machineStats = machines.map((m) => {
      const eff = resolveEffectivePolicyForMachine(m, policies, categories);
      const st = statusMap.get(Number(m.id)) || null;
      const isMatch = Boolean(st?.applied_policy_hash && st.applied_policy_hash === eff.policy_hash);
      totalBlockedEvents += Number(st?.blocked_events_total || 0);
      if (eff.has_active_restrictions) {
        protectedMachines += 1;
        if (st?.sync_status === 'ERROR' && isMatch) errorMachines += 1;
        else if (isMatch && st?.sync_status === 'APPLIED') syncedMachines += 1;
        else pendingMachines += 1;
      } else if (isMatch && st?.sync_status === 'APPLIED') {
        syncedMachines += 1;
      }
      return { machine: m, eff, st, isMatch };
    });

    const enrichedPolicies = policies.map((p) => {
      let scopeLabel = 'Toda a Rede (Global)';
      let scopeSublabel = `${machines.length} estações`;
      if (p.scope_type === 'UNIT') {
        const u = unitById.get(Number(p.scope_id));
        scopeLabel = u ? u.name : `Unidade #${p.scope_id}`;
        scopeSublabel = u?.neighborhood || u?.code || 'Unidade';
      } else if (p.scope_type === 'SECTOR') {
        const s = sectorById.get(Number(p.scope_id));
        const u = s ? unitById.get(Number(s.unit_id)) : null;
        scopeLabel = s ? s.name : `Setor #${p.scope_id}`;
        scopeSublabel = u ? u.name : 'Setor';
      } else if (p.scope_type === 'MACHINE') {
        const m = machineById.get(Number(p.scope_id));
        scopeLabel = m ? m.hostname : `Estação #${p.scope_id}`;
        scopeSublabel = m ? `${m.unit_name || ''} · ${m.sector_name || ''}`.replace(/^ · | · $/g, '') : 'Estação';
      }

      const affected = machineStats.filter((entry) =>
        entry.eff.matched_policies.some((mp) => Number(mp.id) === Number(p.id))
      );
      const affectedSynced = affected.filter((e) => e.isMatch && e.st?.sync_status === 'APPLIED').length;

      return {
        ...p,
        scope_label: scopeLabel,
        scope_sublabel: scopeSublabel,
        affected_machines_count: affected.length,
        synced_machines_count: affectedSynced,
      };
    });

    return {
      summary: {
        total_policies: enrichedPolicies.length,
        active_policies: enrichedPolicies.filter((p) => Number(p.is_enabled) === 1).length,
        total_machines: machines.length,
        protected_machines: protectedMachines,
        synced_machines: syncedMachines,
        pending_machines: pendingMachines,
        error_machines: errorMachines,
        total_blocked_events: totalBlockedEvents,
      },
      policies: enrichedPolicies,
    };
  }

  // =========================================================================
  // CICLO #71 — Acesso Remoto Desassistido RustDesk Self-Hosted (MySQL + Memory)
  // =========================================================================
  async getRemoteAccessConfig() {
    if (this.mode === 'mysql') {
      const cached = this._getHotCache('remote_access_config');
      if (cached.hit) return cached.value;
      const [rows] = await this.pool.execute('SELECT * FROM remote_access_config WHERE id = 1 LIMIT 1');
      const norm = normalizeStoredRemoteConfig(rows[0] || null);
      return this._setHotCache(
        'remote_access_config',
        { ...norm, config_hash: computeRemoteConfigHash(norm) },
        60000
      );
    }
    const norm = normalizeStoredRemoteConfig(this.remoteAccessConfig);
    return {
      ...norm,
      config_hash: computeRemoteConfigHash(norm),
    };
  }

  async updateRemoteAccessConfig(rawPayload, userId = null) {
    const existing = await this.getRemoteAccessConfig();
    const data = validateRemoteConfigPayload(rawPayload, existing);
    const cleanUserId = userId ? Number(userId) : null;

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO remote_access_config (
           id, is_enabled, provider, server_host, relay_host, public_key,
           client_download_url, client_sha256, auto_install_client,
           default_access_mode, rotate_password_after_session,
           recording_enabled, recording_fps, recording_quality,
           recording_max_width, recording_retention_days, recording_max_storage_mb,
           recording_show_banner, require_session_reason, updated_by_user_id
         ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           is_enabled = VALUES(is_enabled),
           provider = VALUES(provider),
           server_host = VALUES(server_host),
           relay_host = VALUES(relay_host),
           public_key = VALUES(public_key),
           client_download_url = VALUES(client_download_url),
           client_sha256 = VALUES(client_sha256),
           auto_install_client = VALUES(auto_install_client),
           default_access_mode = VALUES(default_access_mode),
           rotate_password_after_session = VALUES(rotate_password_after_session),
           recording_enabled = VALUES(recording_enabled),
           recording_fps = VALUES(recording_fps),
           recording_quality = VALUES(recording_quality),
           recording_max_width = VALUES(recording_max_width),
           recording_retention_days = VALUES(recording_retention_days),
           recording_max_storage_mb = VALUES(recording_max_storage_mb),
           recording_show_banner = VALUES(recording_show_banner),
           require_session_reason = VALUES(require_session_reason),
           updated_by_user_id = VALUES(updated_by_user_id),
           updated_at = NOW()`,
        [
          data.is_enabled,
          data.provider,
          data.server_host,
          data.relay_host,
          data.public_key,
          data.client_download_url,
          data.client_sha256,
          data.auto_install_client,
          data.default_access_mode,
          data.rotate_password_after_session,
          data.recording_enabled,
          data.recording_fps,
          data.recording_quality,
          data.recording_max_width,
          data.recording_retention_days,
          data.recording_max_storage_mb,
          data.recording_show_banner,
          data.require_session_reason,
          cleanUserId,
        ]
      );
      this._invalidateHotCache('remote_access_config');
      return this.getRemoteAccessConfig();
    }

    this.remoteAccessConfig = {
      id: 1,
      ...data,
      updated_by_user_id: cleanUserId,
      updated_at: new Date().toISOString(),
    };
    return this.getRemoteAccessConfig();
  }

  async getMachineRemoteAccessRaw(machineId) {
    const id = Number(machineId);
    if (!Number.isInteger(id) || id <= 0) return null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM machine_remote_access WHERE machine_id = ? LIMIT 1',
        [id]
      );
      return rows[0] || null;
    }
    return this.machineRemoteAccess.get(id) || null;
  }

  async listMachineRemoteAccessMap() {
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query('SELECT * FROM machine_remote_access');
      const map = new Map();
      for (const r of rows) map.set(Number(r.machine_id), r);
      return map;
    }
    return new Map(this.machineRemoteAccess.entries());
  }

  async upsertMachineRemoteStatus(machineId, rawPayload) {
    const id = Number(machineId);
    const data = validateAgentRemoteStatusPayload(rawPayload);
    const existing = await this.getMachineRemoteAccessRaw(id);
    const hasNewPassword = data.password_ciphertext !== undefined;
    const finalCipher = hasNewPassword ? data.password_ciphertext : existing?.password_ciphertext || null;
    const nextRotateRequested = hasNewPassword ? 0 : Number(existing?.rotate_requested || 0);
    const nowIso = new Date().toISOString();

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO machine_remote_access (
           machine_id, rustdesk_id, rustdesk_installed, rustdesk_version,
           unattended_ready, password_ciphertext, password_rotated_at,
           rotate_requested, last_error
         ) VALUES (?, ?, ?, ?, ?, ?, ${hasNewPassword ? 'NOW()' : 'NULL'}, ?, ?)
         ON DUPLICATE KEY UPDATE
           rustdesk_id = COALESCE(VALUES(rustdesk_id), rustdesk_id),
           rustdesk_installed = VALUES(rustdesk_installed),
           rustdesk_version = COALESCE(VALUES(rustdesk_version), rustdesk_version),
           unattended_ready = VALUES(unattended_ready),
           password_ciphertext = COALESCE(VALUES(password_ciphertext), password_ciphertext),
           password_rotated_at = ${hasNewPassword ? 'NOW()' : 'password_rotated_at'},
           rotate_requested = VALUES(rotate_requested),
           last_error = VALUES(last_error),
           updated_at = NOW()`,
        [
          id,
          data.rustdesk_id || existing?.rustdesk_id || null,
          data.rustdesk_installed,
          data.rustdesk_version || existing?.rustdesk_version || null,
          data.unattended_ready,
          finalCipher,
          nextRotateRequested,
          data.last_error,
        ]
      );
      if (hasNewPassword || nextRotateRequested === 0) {
        this._rotateRequestedMachines?.delete(id);
      } else {
        this._rotateRequestedMachines?.add(id);
      }
      return sanitizeMachineRemoteRecord(await this.getMachineRemoteAccessRaw(id));
    }

    const record = {
      machine_id: id,
      rustdesk_id: data.rustdesk_id || existing?.rustdesk_id || null,
      rustdesk_installed: data.rustdesk_installed,
      rustdesk_version: data.rustdesk_version || existing?.rustdesk_version || null,
      unattended_ready: data.unattended_ready,
      password_ciphertext: finalCipher,
      password_rotated_at: hasNewPassword ? nowIso : existing?.password_rotated_at || null,
      rotate_requested: nextRotateRequested,
      last_error: data.last_error,
      updated_at: nowIso,
    };
    this.machineRemoteAccess.set(id, record);
    return sanitizeMachineRemoteRecord(record);
  }

  async isMachineRemoteRotateRequested(machineId) {
    const id = Number(machineId);
    if (!Number.isInteger(id) || id <= 0) return false;
    if (this.mode === 'mysql') {
      await this._ensureRotateRequestedSeeded();
      return this._rotateRequestedMachines.has(id);
    }
    return Boolean(Number(this.machineRemoteAccess.get(id)?.rotate_requested || 0));
  }

  async markMachineRemoteRotateRequested(machineId) {
    const id = Number(machineId);
    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE machine_remote_access SET rotate_requested = 1, updated_at = NOW() WHERE machine_id = ?`,
        [id]
      );
      this._rotateRequestedMachines?.add(id);
      return;
    }
    const existing = this.machineRemoteAccess.get(id);
    if (existing) {
      existing.rotate_requested = 1;
      existing.updated_at = new Date().toISOString();
    }
  }

  async createRemoteSession({ machineId, userId, userName, reason = null, ipAddress = '127.0.0.1' }) {
    const id = Number(machineId);
    const sessionUuid = crypto.randomUUID();
    const cleanReason = reason ? String(reason).trim().slice(0, 255) : null;
    const cleanUser = String(userName || 'Operador TI').trim().slice(0, 120);
    const cleanIp = String(ipAddress || '127.0.0.1').trim().slice(0, 45);
    const nowIso = new Date().toISOString();

    if (this.mode === 'mysql') {
      // Encerra qualquer sessão ACTIVE anterior desta mesma estação para evitar acúmulo de sessões zumbis
      await this.pool.execute(
        `UPDATE remote_sessions
            SET status = 'ENDED',
                ended_at = NOW(),
                duration_seconds = GREATEST(0, TIMESTAMPDIFF(SECOND, started_at, NOW()))
          WHERE machine_id = ? AND status = 'ACTIVE'`,
        [id]
      );
      await this.pool.execute(
        `INSERT INTO remote_sessions (session_uuid, machine_id, user_id, user_name, reason, status, ip_address)
         VALUES (?, ?, ?, ?, ?, 'ACTIVE', ?)`,
        [sessionUuid, id, userId ? Number(userId) : null, cleanUser, cleanReason, cleanIp]
      );
      const [rows] = await this.pool.execute(
        'SELECT * FROM remote_sessions WHERE session_uuid = ? LIMIT 1',
        [sessionUuid]
      );
      this._activeRemoteSessionMachines?.add(id);
      return rows[0] || null;
    }

    for (const prev of this.remoteSessions) {
      if (Number(prev.machine_id) === id && prev.status === 'ACTIVE') {
        const prevStart = new Date(prev.started_at).getTime();
        prev.status = 'ENDED';
        prev.ended_at = nowIso;
        prev.duration_seconds = Number.isFinite(prevStart)
          ? Math.max(0, Math.round((Date.now() - prevStart) / 1000))
          : 0;
      }
    }

    const session = {
      id: this.nextRemoteSessionId++,
      session_uuid: sessionUuid,
      machine_id: id,
      user_id: userId ? Number(userId) : null,
      user_name: cleanUser,
      reason: cleanReason,
      status: 'ACTIVE',
      started_at: nowIso,
      ended_at: null,
      duration_seconds: null,
      ip_address: cleanIp,
    };
    this.remoteSessions.unshift(session);
    return session;
  }

  async findRemoteSessionByUuid(sessionUuid) {
    const uuid = String(sessionUuid || '').trim();
    if (!uuid) return null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM remote_sessions WHERE session_uuid = ? LIMIT 1',
        [uuid]
      );
      return rows[0] || null;
    }
    return this.remoteSessions.find((s) => s.session_uuid === uuid) || null;
  }

  async endRemoteSession(sessionUuid, { rotatePassword = true } = {}) {
    const existing = await this.findRemoteSessionByUuid(sessionUuid);
    if (!existing) return null;

    const machineId = Number(existing.machine_id);
    const nowIso = new Date().toISOString();
    const startedMs = new Date(existing.started_at).getTime();
    const durationSec = Number.isFinite(startedMs)
      ? Math.max(0, Math.round((Date.now() - startedMs) / 1000))
      : 0;

    let endedAny = false;
    if (this.mode === 'mysql') {
      if (existing.status === 'ACTIVE') {
        await this.pool.execute(
          `UPDATE remote_sessions
              SET status = 'ENDED', ended_at = NOW(), duration_seconds = ?
            WHERE session_uuid = ?`,
          [durationSec, existing.session_uuid]
        );
        endedAny = true;
      }
      // Garante encerramento em 1 clique de quaisquer sessões ACTIVE remanescentes da mesma estação
      const [extraRes] = await this.pool.execute(
        `UPDATE remote_sessions
            SET status = 'ENDED',
                ended_at = NOW(),
                duration_seconds = GREATEST(0, TIMESTAMPDIFF(SECOND, started_at, NOW()))
          WHERE machine_id = ? AND status = 'ACTIVE'`,
        [machineId]
      );
      if (Number(extraRes?.affectedRows || 0) > 0) endedAny = true;
      this._activeRemoteSessionMachines?.delete(machineId);
    } else {
      for (const s of this.remoteSessions) {
        if (
          (s.session_uuid === existing.session_uuid || Number(s.machine_id) === machineId) &&
          s.status === 'ACTIVE'
        ) {
          const sStart = new Date(s.started_at).getTime();
          s.status = 'ENDED';
          s.ended_at = nowIso;
          s.duration_seconds = Number.isFinite(sStart)
            ? Math.max(0, Math.round((Date.now() - sStart) / 1000))
            : durationSec;
          endedAny = true;
        }
      }
    }

    if (rotatePassword && endedAny) {
      await this.markMachineRemoteRotateRequested(machineId);
    }

    return this.findRemoteSessionByUuid(existing.session_uuid);
  }

  async listRemoteSessions({ machineId = null, limit = 30 } = {}) {
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 30));
    if (this.mode === 'mysql') {
      // Consulta base sem JOIN com remote_session_recordings para blindar contra divergencia de collation/migration
      const baseSelect = `
        SELECT rs.*,
               m.hostname,
               m.ip_address AS machine_ip,
               u.name AS unit_name,
               s.name AS sector_name
          FROM remote_sessions rs
          JOIN machines m ON m.id = rs.machine_id
          JOIN health_units u ON u.id = m.unit_id
          JOIN sectors s ON s.id = m.sector_id
      `;
      const [rows] = machineId
        ? await this.pool.query(
            `${baseSelect}
              WHERE rs.machine_id = ?
              ORDER BY rs.started_at DESC, rs.id DESC
              LIMIT ?`,
            [Number(machineId), safeLimit]
          )
        : await this.pool.query(
            `${baseSelect}
              ORDER BY rs.started_at DESC, rs.id DESC
              LIMIT ?`,
            [safeLimit]
          );

      const sessionRows = rows || [];
      const recMap = new Map();
      const uuids = sessionRows.map((r) => String(r.session_uuid || '').trim()).filter(Boolean);
      if (uuids.length > 0) {
        try {
          const placeholders = uuids.map(() => '?').join(', ');
          const [recRows] = await this.pool.query(
            `SELECT session_uuid, status, media_format, frame_count, file_size_bytes, duration_seconds, sha256_hash
               FROM remote_session_recordings
              WHERE session_uuid IN (${placeholders})`,
            uuids
          );
          for (const rec of recRows || []) {
            recMap.set(rec.session_uuid, rec);
          }
        } catch {
          // Nunca bloqueia o Acesso Remoto caso a tabela de gravacoes ainda nao exista ou esteja migrando
        }
      }

      return sessionRows.map((r) => {
        const rec = recMap.get(r.session_uuid) || null;
        const frameCount = Number(rec?.frame_count || 0);
        return {
          ...r,
          recording_status: rec?.status || null,
          recording_media_format: rec?.media_format || 'FRAMES',
          recording_frame_count: frameCount,
          recording_file_size_bytes: Number(rec?.file_size_bytes || 0),
          recording_duration_seconds: Number(rec?.duration_seconds || 0),
          recording_sha256: rec?.sha256_hash || null,
          has_recording: Boolean(
            rec && (rec.status === 'READY' || rec.status === 'RECORDING') && frameCount > 0
          ),
        };
      });
    }

    const list = machineId
      ? this.remoteSessions.filter((s) => Number(s.machine_id) === Number(machineId))
      : this.remoteSessions;
    return list.slice(0, safeLimit).map((rs) => {
      const m = this.machines.find((x) => Number(x.id) === Number(rs.machine_id));
      const u = this.units.find((x) => Number(x.id) === Number(m?.unit_id));
      const s = this.sectors.find((x) => Number(x.id) === Number(m?.sector_id));
      const rec = this.remoteSessionRecordings?.get(rs.session_uuid) || null;
      return {
        ...rs,
        hostname: m?.hostname || 'Estação',
        machine_ip: m?.ip_address || null,
        unit_name: u?.name || 'Unidade',
        sector_name: s?.name || 'Setor',
        recording_status: rec?.status || null,
        recording_media_format: rec?.media_format || 'FRAMES',
        recording_frame_count: Number(rec?.frame_count || 0),
        recording_file_size_bytes: Number(rec?.file_size_bytes || 0),
        recording_duration_seconds: Number(rec?.duration_seconds || 0),
        recording_sha256: rec?.sha256_hash || null,
        has_recording: Boolean(
          rec && (rec.status === 'READY' || rec.status === 'RECORDING') && Number(rec.frame_count || 0) > 0
        ),
      };
    });
  }

  // =========================================================================
  // CICLO #78: GRAVAÇÃO AUDITÁVEL DE SESSÕES REMOTAS (PAM / LGPD)
  // =========================================================================
  async attachRecordingMetaToAuditRows(rows = []) {
    if (!Array.isArray(rows) || rows.length === 0) return rows;
    const sessionUuids = new Set();
    const uuidByRowIdx = new Map();

    rows.forEach((row, idx) => {
      const detailsObj =
        typeof row.details_json === 'string'
          ? parseJsonSafe(row.details_json, {})
          : row.details_json && typeof row.details_json === 'object'
            ? row.details_json
            : {};
      const suuid = String(detailsObj?.session_uuid || '').trim();
      if (suuid) {
        sessionUuids.add(suuid);
        uuidByRowIdx.set(idx, suuid);
      }
    });

    if (sessionUuids.size === 0) return rows;

    const recMap = new Map();
    const uuidList = Array.from(sessionUuids);
    if (this.mode === 'mysql') {
      try {
        const placeholders = uuidList.map(() => '?').join(', ');
        const [recRows] = await this.pool.query(
          `SELECT session_uuid, status, media_format, frame_count, duration_seconds, file_size_bytes, sha256_hash
             FROM remote_session_recordings
            WHERE session_uuid IN (${placeholders})`,
          uuidList
        );
        for (const r of recRows || []) {
          recMap.set(r.session_uuid, r);
        }
      } catch {
        // Caso migration 21/22 ainda nao tenha rodado, nunca falha a trilha de auditoria
      }
    } else if (this.remoteSessionRecordings) {
      for (const suuid of uuidList) {
        const rec = this.remoteSessionRecordings.get(suuid);
        if (rec) recMap.set(suuid, rec);
      }
    }

    return rows.map((row, idx) => {
      const suuid = uuidByRowIdx.get(idx);
      const rec = suuid ? recMap.get(suuid) : null;
      if (!rec) return row;
      const frameCount = Number(rec.frame_count || 0);
      return {
        ...row,
        recording_session_uuid: suuid,
        recording_status: rec.status || null,
        recording_media_format: rec.media_format || 'FRAMES',
        recording_frame_count: frameCount,
        recording_duration_seconds: Number(rec.duration_seconds || 0),
        recording_file_size_bytes: Number(rec.file_size_bytes || 0),
        recording_sha256: rec.sha256_hash || null,
        has_recording: Boolean(
          (rec.status === 'READY' || rec.status === 'RECORDING') && frameCount > 0
        ),
      };
    });
  }

  async getActiveRemoteSessionForMachine(machineId) {
    const id = Number(machineId);
    if (!Number.isInteger(id) || id <= 0) return null;
    if (this.mode === 'mysql') {
      await this._ensureActiveRemoteSessionsSeeded();
      if (this._activeRemoteSessionsSeeded && !this._activeRemoteSessionMachines.has(id)) {
        return null;
      }
      const [rows] = await this.pool.execute(
        `SELECT * FROM remote_sessions
          WHERE machine_id = ? AND status = 'ACTIVE'
          ORDER BY started_at DESC, id DESC LIMIT 1`,
        [id]
      );
      if (!rows[0]) {
        this._activeRemoteSessionMachines.delete(id);
      }
      return rows[0] || null;
    }
    return this.remoteSessions.find((s) => Number(s.machine_id) === id && s.status === 'ACTIVE') || null;
  }

  async ensureSessionRecordingRow(session, { fps = 8, hostname = null, machineIp = null, retentionDays = 30 } = {}) {
    if (!session || !session.session_uuid) return null;
    const existing = await this.getRemoteSessionRecordingByUuid(session.session_uuid);
    if (existing) return existing;

    const nowMs = Date.now();
    const safeRetDays = Math.min(365, Math.max(7, Math.round(Number(retentionDays) || 30)));
    const retentionUntilIso = new Date(nowMs + safeRetDays * 86400 * 1000).toISOString();
    const retentionMysql = retentionUntilIso.slice(0, 19).replace('T', ' ');
    const safeFps = [1, 2, 5, 8].includes(Number(fps)) ? Number(fps) : 8;

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT IGNORE INTO remote_session_recordings (
           session_uuid, machine_id, user_id, operator_name, hostname, machine_ip,
           status, fps, encryption_algo, media_format, storage_driver, retention_until
         ) VALUES (?, ?, ?, ?, ?, ?, 'RECORDING', ?, 'AES-256-GCM', 'FRAMES', 'LOCAL_ENC', ?)`,
        [
          session.session_uuid,
          Number(session.machine_id),
          session.user_id ? Number(session.user_id) : null,
          String(session.user_name || 'Operador TI').slice(0, 120),
          hostname ? String(hostname).slice(0, 120) : null,
          machineIp ? String(machineIp).slice(0, 45) : null,
          safeFps,
          retentionMysql,
        ]
      );
      return this.getRemoteSessionRecordingByUuid(session.session_uuid);
    }

    const row = {
      id: this.nextRemoteRecordingId++,
      session_uuid: session.session_uuid,
      machine_id: Number(session.machine_id),
      user_id: session.user_id ? Number(session.user_id) : null,
      operator_name: String(session.user_name || 'Operador TI').slice(0, 120),
      hostname: hostname ? String(hostname).slice(0, 120) : null,
      machine_ip: machineIp ? String(machineIp).slice(0, 45) : null,
      status: 'RECORDING',
      fps: safeFps,
      frame_count: 0,
      duration_seconds: 0,
      file_size_bytes: 0,
      encryption_algo: 'AES-256-GCM',
      media_format: 'FRAMES',
      sha256_hash: null,
      storage_driver: 'LOCAL_ENC',
      storage_key: null,
      window_events_json: [],
      started_at: new Date(nowMs).toISOString(),
      finalized_at: null,
      retention_until: retentionUntilIso,
      purged_at: null,
    };
    this.remoteSessionRecordings.set(session.session_uuid, row);
    return row;
  }

  async getRemoteSessionRecordingByUuid(sessionUuid) {
    const clean = String(sessionUuid || '').trim();
    if (!clean) return null;
    let row = null;
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        'SELECT * FROM remote_session_recordings WHERE session_uuid = ? LIMIT 1',
        [clean]
      );
      row = rows[0] || null;
    } else {
      row = this.remoteSessionRecordings?.get(clean) || null;
    }
    if (!row) return null;
    const winEvents =
      typeof row.window_events_json === 'string'
        ? parseJsonSafe(row.window_events_json, [])
        : Array.isArray(row.window_events_json)
          ? row.window_events_json
          : [];
    return {
      ...row,
      frame_count: Number(row.frame_count || 0),
      duration_seconds: Number(row.duration_seconds || 0),
      file_size_bytes: Number(row.file_size_bytes || 0),
      fps: Number(row.fps || 1),
      window_events: winEvents,
    };
  }

  setRecordingTranscodeListener(fn) {
    this._recordingTranscodeListener = typeof fn === 'function' ? fn : null;
  }

  getRecordingTranscodeQueueStatus() {
    const scheduledCount = this._transcodeTimers ? this._transcodeTimers.size : 0;
    const queuedCount = this._transcodeQueued ? this._transcodeQueued.size : 0;
    const activeUuid = this._transcodeActiveUuid || null;
    return {
      active_session_uuid: activeUuid,
      queued_count: queuedCount,
      scheduled_count: scheduledCount,
      total_pending: scheduledCount + queuedCount + (activeUuid ? 1 : 0),
    };
  }

  enqueueRecordingMp4Transcode(sessionUuid, { delayMs = 2500, customTranscoder = null } = {}) {
    const clean = String(sessionUuid || '').trim().toLowerCase();
    if (!clean) return false;
    // Em testes sem transcoder customizado, evita timers pendentes caso FFmpeg nao esteja disponivel
    const cachedDiag = recordingVault.getFfmpegDiagnosticsSync();
    if (!customTranscoder && cachedDiag.available === false) {
      return false;
    }

    if (this._transcodeTimers.has(clean)) {
      clearTimeout(this._transcodeTimers.get(clean));
      this._transcodeTimers.delete(clean);
    }

    const scheduleRun = () => {
      this._transcodeTimers.delete(clean);
      if (this._transcodeQueued.has(clean)) return;
      this._transcodeQueued.add(clean);
      this._transcodeChain = this._transcodeChain
        .catch(() => {})
        .then(async () => {
          this._transcodeQueued.delete(clean);
          this._transcodeActiveUuid = clean;
          try {
            const before = await this.getRemoteSessionRecordingByUuid(clean);
            if (!before || before.status === 'EXPIRED_PURGED' || before.media_format === 'MP4') {
              return;
            }
            const updated = await this.finalizeRemoteSessionRecording(clean, { customTranscoder });
            if (updated && updated.media_format === 'MP4' && this._recordingTranscodeListener) {
              try {
                this._recordingTranscodeListener(updated);
              } catch {
                // ignore
              }
            }
          } catch (err) {
            console.error(`[RMM-Recording] Erro na fila MP4 da sessão ${clean}:`, err?.message || err);
          } finally {
            if (this._transcodeActiveUuid === clean) {
              this._transcodeActiveUuid = null;
            }
          }
        });
    };

    const waitMs = Math.max(0, Math.min(30000, Math.trunc(Number(delayMs) || 0)));
    if (waitMs === 0) {
      scheduleRun();
    } else {
      const timer = setTimeout(scheduleRun, waitMs);
      if (timer.unref) timer.unref();
      this._transcodeTimers.set(clean, timer);
    }
    return true;
  }

  async _persistFinalizedRecording(sessionUuid, existing, fin, cfg) {
    const nextStatus = fin.has_frames ? 'READY' : 'EMPTY';
    const nextMediaFormat = fin.media_format === 'MP4' ? 'MP4' : 'FRAMES';
    const nowIso = new Date().toISOString();
    const retentionUntilIso = new Date(
      Date.now() + Math.max(7, Number(cfg.recording_retention_days || 30)) * 86400 * 1000
    ).toISOString();
    const retentionMysql = retentionUntilIso.slice(0, 19).replace('T', ' ');

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE remote_session_recordings
            SET status = ?,
                media_format = ?,
                frame_count = ?,
                duration_seconds = ?,
                file_size_bytes = ?,
                sha256_hash = ?,
                storage_key = ?,
                window_events_json = ?,
                finalized_at = NOW(),
                retention_until = ?
          WHERE session_uuid = ?`,
        [
          nextStatus,
          nextMediaFormat,
          fin.frame_count,
          fin.duration_seconds,
          fin.file_size_bytes,
          fin.sha256_hash,
          fin.storage_key,
          JSON.stringify(fin.window_events || existing.window_events || []),
          retentionMysql,
          sessionUuid,
        ]
      );
      return this.getRemoteSessionRecordingByUuid(sessionUuid);
    }

    const row = this.remoteSessionRecordings.get(sessionUuid);
    if (row) {
      row.status = nextStatus;
      row.media_format = nextMediaFormat;
      row.frame_count = fin.frame_count;
      row.duration_seconds = fin.duration_seconds;
      row.file_size_bytes = fin.file_size_bytes;
      row.sha256_hash = fin.sha256_hash;
      row.storage_key = fin.storage_key;
      row.window_events_json = fin.window_events || existing.window_events || [];
      row.finalized_at = nowIso;
      row.retention_until = retentionUntilIso;
    }
    return this.getRemoteSessionRecordingByUuid(sessionUuid);
  }

  async sealRemoteSessionRecordingFrames(sessionUuid) {
    const existing = await this.getRemoteSessionRecordingByUuid(sessionUuid);
    if (!existing) return null;
    if (existing.status === 'EXPIRED_PURGED') return existing;

    const cfg = await this.getRemoteAccessConfig();
    const fin = await recordingVault.withSessionRecordingLock(sessionUuid, () =>
      recordingVault.finalizeRecordingVault(sessionUuid)
    );
    return this._persistFinalizedRecording(sessionUuid, existing, fin, cfg);
  }

  async recordRemoteSessionChunk(session, { frames = [], windowEvents = [], isFinal = false } = {}) {
    const cfg = await this.getRemoteAccessConfig();
    const machine = await this.findMachineById(session.machine_id).catch(() => null);
    await this.ensureSessionRecordingRow(session, {
      fps: cfg.recording_fps,
      hostname: machine?.hostname || null,
      machineIp: machine?.ip_address || null,
      retentionDays: cfg.recording_retention_days,
    });

    const outcome = await recordingVault.withSessionRecordingLock(session.session_uuid, () =>
      recordingVault.appendRecordingChunk(session.session_uuid, {
        frames,
        windowEvents,
      })
    );

    const shouldFinalize = Boolean(isFinal || session.status !== 'ACTIVE');
    if (shouldFinalize) {
      const sealed = await this.sealRemoteSessionRecordingFrames(session.session_uuid);
      if (sealed && sealed.status === 'READY' && sealed.media_format !== 'MP4') {
        this.enqueueRecordingMp4Transcode(session.session_uuid, {
          delayMs: isFinal ? 400 : 2500,
        });
      }
      return sealed;
    }

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE remote_session_recordings
            SET frame_count = ?,
                duration_seconds = ?,
                file_size_bytes = ?,
                storage_key = ?,
                window_events_json = ?,
                status = 'RECORDING'
          WHERE session_uuid = ?`,
        [
          outcome.frame_count,
          outcome.duration_seconds,
          outcome.file_size_bytes,
          outcome.storage_key,
          JSON.stringify(outcome.window_events || []),
          session.session_uuid,
        ]
      );
      return this.getRemoteSessionRecordingByUuid(session.session_uuid);
    }

    const row = this.remoteSessionRecordings.get(session.session_uuid);
    if (row) {
      row.frame_count = outcome.frame_count;
      row.duration_seconds = outcome.duration_seconds;
      row.file_size_bytes = outcome.file_size_bytes;
      row.storage_key = outcome.storage_key;
      row.window_events_json = outcome.window_events || [];
      row.status = 'RECORDING';
    }
    return this.getRemoteSessionRecordingByUuid(session.session_uuid);
  }

  async finalizeRemoteSessionRecording(sessionUuid, { customTranscoder = null } = {}) {
    const existing = await this.getRemoteSessionRecordingByUuid(sessionUuid);
    if (!existing) return null;
    if (existing.status === 'EXPIRED_PURGED') return existing;

    const beforeBytes = Number(existing.file_size_bytes || 0);
    const beforeFormat = existing.media_format || 'FRAMES';
    const cfg = await this.getRemoteAccessConfig();
    const targetFps = existing.fps || cfg.recording_fps || 8;
    const fin = await recordingVault.finalizeRecordingVaultAsync(sessionUuid, {
      fps: targetFps,
      customTranscoder,
    });
    const updated = await this._persistFinalizedRecording(sessionUuid, existing, fin, cfg);
    if (updated && updated.media_format === 'MP4' && beforeFormat !== 'MP4' && beforeBytes > 0) {
      const savedPct = Math.max(0, ((1 - updated.file_size_bytes / beforeBytes) * 100)).toFixed(1);
      console.log(
        `[RMM-Recording] Sessão ${sessionUuid} compactada para MP4 H.264: ${(beforeBytes / (1024 * 1024)).toFixed(2)} MB -> ${(updated.file_size_bytes / (1024 * 1024)).toFixed(2)} MB (-${savedPct}%)`
      );
    }
    return updated;
  }

  async recompressPendingFrameRecordings({ limit = 10, customTranscoder = null } = {}) {
    const diag = await recordingVault.getFfmpegDiagnostics();
    if (!customTranscoder && !diag.available) {
      return {
        ffmpeg_available: false,
        ffmpeg_version: null,
        checked: 0,
        converted: 0,
        failed: 0,
        bytes_saved: 0,
        items: [],
      };
    }

    const safeLimit = Math.max(1, Math.min(50, Math.trunc(Number(limit) || 10)));
    let candidates = [];
    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.query(
          `SELECT session_uuid, file_size_bytes, frame_count
             FROM remote_session_recordings
            WHERE status = 'READY'
              AND media_format = 'FRAMES'
              AND frame_count > 0
            ORDER BY file_size_bytes DESC, id ASC
            LIMIT ?`,
          [safeLimit]
        );
        candidates = rows || [];
      } catch {
        candidates = [];
      }
    } else {
      candidates = Array.from(this.remoteSessionRecordings?.values() || [])
        .filter((r) => r.status === 'READY' && (r.media_format || 'FRAMES') === 'FRAMES' && Number(r.frame_count || 0) > 0)
        .sort((a, b) => Number(b.file_size_bytes || 0) - Number(a.file_size_bytes || 0) || Number(a.id || 0) - Number(b.id || 0))
        .slice(0, safeLimit);
    }

    let converted = 0;
    let failed = 0;
    let bytesSaved = 0;
    const items = [];

    for (const c of candidates) {
      const uuid = String(c.session_uuid || '').trim();
      if (!uuid) continue;
      const beforeBytes = Number(c.file_size_bytes || 0);
      try {
        const updated = await this.finalizeRemoteSessionRecording(uuid, { customTranscoder });
        if (updated && updated.media_format === 'MP4') {
          converted += 1;
          const saved = Math.max(0, beforeBytes - Number(updated.file_size_bytes || 0));
          bytesSaved += saved;
          items.push({
            session_uuid: uuid,
            status: 'CONVERTED',
            before_bytes: beforeBytes,
            after_bytes: Number(updated.file_size_bytes || 0),
            saved_bytes: saved,
          });
          if (this._recordingTranscodeListener) {
            try {
              this._recordingTranscodeListener(updated);
            } catch {
              // ignore
            }
          }
        } else {
          failed += 1;
          items.push({
            session_uuid: uuid,
            status: 'FAILED',
            before_bytes: beforeBytes,
            error: recordingVault.getLastTranscodeError(uuid)?.error || 'Mantido em FRAMES',
          });
        }
      } catch (err) {
        failed += 1;
        items.push({
          session_uuid: uuid,
          status: 'FAILED',
          before_bytes: beforeBytes,
          error: err?.message || 'Erro ao compactar',
        });
      }
    }

    return {
      ffmpeg_available: Boolean(diag.available || customTranscoder),
      ffmpeg_version: diag.version || null,
      checked: candidates.length,
      converted,
      failed,
      bytes_saved: bytesSaved,
      items,
    };
  }

  async getRemoteRecordingStorageSummary() {
    const cfg = await this.getRemoteAccessConfig();
    const quotaMb = Math.max(512, Number(cfg.recording_max_storage_mb || 5120));
    const quotaBytes = quotaMb * 1024 * 1024;
    const ffmpegDiag = await recordingVault.getFfmpegDiagnostics();
    const queueStatus = this.getRecordingTranscodeQueueStatus();

    let usedBytes = 0;
    let activeCount = 0;
    let totalCount = 0;
    let purgedCount = 0;
    let uncompactedFramesCount = 0;
    let uncompactedFramesBytes = 0;

    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.query(
          `SELECT status, media_format, COUNT(*) AS cnt, COALESCE(SUM(file_size_bytes), 0) AS bytes
             FROM remote_session_recordings
            GROUP BY status, media_format`
        );
        for (const r of rows || []) {
          const cnt = Number(r.cnt || 0);
          const bytes = Number(r.bytes || 0);
          totalCount += cnt;
          if (r.status === 'READY' || r.status === 'RECORDING') {
            activeCount += cnt;
            usedBytes += bytes;
            if (r.status === 'READY' && (r.media_format || 'FRAMES') === 'FRAMES' && bytes > 0) {
              uncompactedFramesCount += cnt;
              uncompactedFramesBytes += bytes;
            }
          } else if (r.status === 'EXPIRED_PURGED') {
            purgedCount += cnt;
          }
        }
      } catch {
        // Retorna zeros com seguranca caso tabela ainda nao exista
      }
    } else {
      for (const rec of this.remoteSessionRecordings?.values() || []) {
        totalCount += 1;
        if (rec.status === 'READY' || rec.status === 'RECORDING') {
          activeCount += 1;
          usedBytes += Number(rec.file_size_bytes || 0);
          if (
            rec.status === 'READY' &&
            (rec.media_format || 'FRAMES') === 'FRAMES' &&
            Number(rec.frame_count || 0) > 0
          ) {
            uncompactedFramesCount += 1;
            uncompactedFramesBytes += Number(rec.file_size_bytes || 0);
          }
        } else if (rec.status === 'EXPIRED_PURGED') {
          purgedCount += 1;
        }
      }
    }

    const usagePct = quotaBytes > 0 ? Math.min(100, Number(((usedBytes / quotaBytes) * 100).toFixed(2))) : 0;
    return {
      recording_enabled: Boolean(cfg.recording_enabled),
      retention_days: Number(cfg.recording_retention_days || 30),
      quota_mb: quotaMb,
      quota_bytes: quotaBytes,
      used_bytes: usedBytes,
      used_mb: Number((usedBytes / (1024 * 1024)).toFixed(2)),
      usage_pct: usagePct,
      active_recordings_count: activeCount,
      total_recordings_count: totalCount,
      purged_count: purgedCount,
      uncompacted_frames_count: uncompactedFramesCount,
      uncompacted_frames_bytes: uncompactedFramesBytes,
      uncompacted_frames_mb: Number((uncompactedFramesBytes / (1024 * 1024)).toFixed(2)),
      ffmpeg_available: Boolean(ffmpegDiag.available),
      ffmpeg_version: ffmpegDiag.version || null,
      transcode_queue_size: queueStatus.total_pending,
      encryption_algo: 'AES-256-GCM',
      storage_driver: 'LOCAL_ENC',
    };
  }

  async runRecordingRetentionJanitor({ nowDate = new Date(), maxStorageBytesOverride = null } = {}) {
    const cfg = await this.getRemoteAccessConfig();
    const nowMs = nowDate instanceof Date ? nowDate.getTime() : Date.now();
    const quotaBytes =
      maxStorageBytesOverride !== null && Number.isFinite(Number(maxStorageBytesOverride))
        ? Math.max(0, Number(maxStorageBytesOverride))
        : Math.max(512, Number(cfg.recording_max_storage_mb || 5120)) * 1024 * 1024;

    const purged = [];
    const purgeRecord = async (rec, reason) => {
      const freed = recordingVault.deleteSessionRecordingFiles(rec.session_uuid);
      const nowIso = new Date(nowMs).toISOString();
      if (this.mode === 'mysql') {
        await this.pool.execute(
          `UPDATE remote_session_recordings
              SET status = 'EXPIRED_PURGED',
                  file_size_bytes = 0,
                  storage_key = NULL,
                  purged_at = NOW()
            WHERE session_uuid = ?`,
          [rec.session_uuid]
        );
      } else {
        const memRow = this.remoteSessionRecordings?.get(rec.session_uuid);
        if (memRow) {
          memRow.status = 'EXPIRED_PURGED';
          memRow.file_size_bytes = 0;
          memRow.storage_key = null;
          memRow.purged_at = nowIso;
        }
      }
      purged.push({
        session_uuid: rec.session_uuid,
        machine_id: rec.machine_id,
        reason,
        freed_bytes: Math.max(freed, Number(rec.file_size_bytes || 0)),
        sha256_preserved: rec.sha256_hash || null,
      });
      await this.recordAuditLog({
        userId: null,
        machineId: rec.machine_id,
        actionType: 'REMOTE_RECORDING_PURGED',
        ipAddress: '127.0.0.1',
        details: {
          session_uuid: rec.session_uuid,
          hostname: rec.hostname || null,
          machine_ip: rec.machine_ip || null,
          reason,
          sha256_hash: rec.sha256_hash || null,
        },
      });
    };

    // 1. Lista gravações READY ordenadas da mais antiga para a mais nova
    let readyList = [];
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query(
        `SELECT * FROM remote_session_recordings
          WHERE status = 'READY'
          ORDER BY started_at ASC, id ASC`
      );
      readyList = rows || [];
    } else {
      readyList = Array.from(this.remoteSessionRecordings?.values() || [])
        .filter((r) => r.status === 'READY')
        .sort((a, b) => Date.parse(a.started_at || 0) - Date.parse(b.started_at || 0));
    }

    // 2. Expurgo por prazo de retenção (retention_until <= now)
    const remaining = [];
    for (const rec of readyList) {
      const retMs = rec.retention_until ? Date.parse(rec.retention_until) : Number.POSITIVE_INFINITY;
      if (Number.isFinite(retMs) && retMs <= nowMs) {
        await purgeRecord(rec, 'RETENTION_EXPIRED');
      } else {
        remaining.push(rec);
      }
    }

    // 3. Expurgo FIFO caso uso total ultrapasse a quota máxima configurada (ex.: 5 GB)
    let totalBytes = remaining.reduce((sum, r) => sum + Number(r.file_size_bytes || 0), 0);
    const targetBytes = Math.floor(quotaBytes * 0.9);
    if (totalBytes > quotaBytes) {
      for (const rec of remaining) {
        if (totalBytes <= targetBytes) break;
        const size = Number(rec.file_size_bytes || 0);
        await purgeRecord(rec, 'STORAGE_QUOTA_FIFO');
        totalBytes = Math.max(0, totalBytes - size);
      }
    }

    return {
      purged_count: purged.length,
      purged,
      remaining_bytes: totalBytes,
      quota_bytes: quotaBytes,
    };
  }

  async getMachineRemoteStatusView(machineOrId) {
    const machine =
      typeof machineOrId === 'object' && machineOrId !== null
        ? machineOrId
        : await this.findMachineById(machineOrId);
    if (!machine) return null;

    const [cfg, rawRec, sessions] = await Promise.all([
      this.getRemoteAccessConfig(),
      this.getMachineRemoteAccessRaw(machine.id),
      this.listRemoteSessions({ machineId: machine.id, limit: 6 }),
    ]);

    const status = sanitizeMachineRemoteRecord(rawRec);
    const activeSession = sessions.find((s) => s.status === 'ACTIVE') || null;
    const canConnect = Boolean(
      cfg.is_enabled &&
        cfg.default_access_mode === 'UNATTENDED' &&
        status.unattended_ready &&
        status.rustdesk_id &&
        status.has_vault_password
    );

    return {
      machine_id: Number(machine.id),
      hostname: machine.hostname,
      config_enabled: Boolean(cfg.is_enabled),
      require_session_reason: Boolean(Number(cfg.require_session_reason ?? 1)),
      server_host: cfg.server_host,
      can_connect: canConnect,
      ...status,
      active_session: activeSession,
      recent_sessions: sessions,
    };
  }

  async getRemoteAccessOverview() {
    const [cfg, machines, remoteMap, recentSessions] = await Promise.all([
      this.getRemoteAccessConfig(),
      this.listMachines({}),
      this.listMachineRemoteAccessMap(),
      this.listRemoteSessions({ limit: 25 }),
    ]);

    let readyMachines = 0;
    let installedMachines = 0;
    let errorMachines = 0;
    let pendingMachines = 0;

    for (const m of machines) {
      const rec = remoteMap.get(Number(m.id));
      if (!rec) {
        if (cfg.is_enabled) pendingMachines += 1;
        continue;
      }
      if (Number(rec.rustdesk_installed)) installedMachines += 1;
      if (rec.last_error) errorMachines += 1;
      if (Number(rec.unattended_ready) && rec.rustdesk_id && rec.password_ciphertext) {
        readyMachines += 1;
      } else if (cfg.is_enabled && !rec.last_error) {
        pendingMachines += 1;
      }
    }

    return {
      config: cfg,
      summary: {
        total_machines: machines.length,
        ready_machines: readyMachines,
        installed_machines: installedMachines,
        pending_machines: pendingMachines,
        error_machines: errorMachines,
        active_sessions: recentSessions.filter((s) => s.status === 'ACTIVE').length,
      },
      recent_sessions: recentSessions,
    };
  }

  // =========================================================================
  // Ciclo #72: Monitoramento e Controle de Ativos de Rede via Sonda Local
  // =========================================================================

  async getUnitProbeSettingRaw(unitId) {
    const uid = Number(unitId);
    if (!uid) return null;
    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.execute(
          'SELECT * FROM unit_probe_settings WHERE unit_id = ? LIMIT 1',
          [uid]
        );
        return rows[0] || null;
      } catch (err) {
        if (err?.code === 'ER_NO_SUCH_TABLE') return null;
        throw err;
      }
    }
    return this.unitProbeSettings.get(uid) || null;
  }

  async getUnitProbeSetting(unitId) {
    const raw = await this.getUnitProbeSettingRaw(unitId);
    return sanitizeUnitProbeSetting(raw, unitId);
  }

  async upsertUnitProbeSetting(unitId, payload, userId = null) {
    const uid = Number(unitId);
    const unit = await this.findUnitById(uid);
    if (!unit) throw createNetworkError('Unidade de saúde não encontrada.', 404);

    const validated = validateUnitProbeSettings(payload || {});
    if (validated.preferred_machine_id) {
      const m = await this.findMachineById(validated.preferred_machine_id);
      if (!m || Number(m.unit_id) !== uid) {
        throw createNetworkError('A estação sonda preferencial deve pertencer à mesma unidade.', 400);
      }
    }

    const existing = await this.getUnitProbeSettingRaw(uid);
    const nextCommEnc =
      validated.default_snmp_community_enc !== undefined
        ? validated.default_snmp_community_enc
        : existing?.default_snmp_community_enc || null;

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO unit_probe_settings
           (unit_id, probe_mode, preferred_machine_id, subnet_cidr, default_snmp_community_enc, updated_by_user_id)
         VALUES (?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           probe_mode = VALUES(probe_mode),
           preferred_machine_id = VALUES(preferred_machine_id),
           subnet_cidr = VALUES(subnet_cidr),
           default_snmp_community_enc = VALUES(default_snmp_community_enc),
           updated_by_user_id = VALUES(updated_by_user_id)`,
        [
          uid,
          validated.probe_mode,
          validated.preferred_machine_id,
          validated.subnet_cidr,
          nextCommEnc,
          userId ? Number(userId) : null,
        ]
      );
      this._invalidateUnitProbeBundleCache(uid);
      return this.resolveUnitProbeInfo(uid);
    }

    this.unitProbeSettings.set(uid, {
      unit_id: uid,
      probe_mode: validated.probe_mode,
      preferred_machine_id: validated.preferred_machine_id,
      subnet_cidr: validated.subnet_cidr,
      default_snmp_community_enc: nextCommEnc,
      updated_by_user_id: userId ? Number(userId) : null,
      updated_at: new Date().toISOString(),
    });
    return this.resolveUnitProbeInfo(uid);
  }

  async resolveUnitProbeInfo(unitId) {
    const uid = Number(unitId);
    const [settingRaw, unitMachines, remoteMap] = await Promise.all([
      this.getUnitProbeSettingRaw(uid),
      this.listMachines({ unitId: uid }),
      this.listMachineRemoteAccessMap(),
    ]);
    const resolved = resolveUnitProbeMachine(unitMachines, settingRaw);
    const elected = resolved.machine;
    const remoteRec = elected ? remoteMap.get(Number(elected.id)) : null;

    return {
      unit_id: uid,
      settings: sanitizeUnitProbeSetting(settingRaw, uid),
      mode: resolved.mode,
      failover_active: resolved.failover_active,
      capable: resolved.capable,
      online_candidates: resolved.online_candidates,
      elected_machine: elected
        ? {
            id: Number(elected.id),
            hostname: elected.hostname,
            ip_address: elected.ip_address,
            agent_version: elected.agent_version,
            health_status: elected.health_status,
            rustdesk_ready: Boolean(
              remoteRec &&
                Number(remoteRec.unattended_ready) &&
                remoteRec.rustdesk_id &&
                remoteRec.password_ciphertext
            ),
          }
        : null,
      candidates: unitMachines
        .filter((m) => !m.is_revoked)
        .map((m) => ({
          id: Number(m.id),
          hostname: m.hostname,
          ip_address: m.ip_address,
          agent_version: m.agent_version,
          health_status: m.health_status,
        })),
    };
  }

  async findNetworkDeviceByIdRaw(id) {
    const devId = Number(id);
    if (!devId) return null;
    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.execute(
          `SELECT nd.*,
                  u.name AS unit_name,
                  u.code AS unit_code,
                  u.neighborhood AS unit_neighborhood,
                  s.name AS sector_name,
                  pm.hostname AS last_probe_hostname
             FROM network_devices nd
             JOIN health_units u ON u.id = nd.unit_id
             LEFT JOIN sectors s ON s.id = nd.sector_id
             LEFT JOIN machines pm ON pm.id = nd.last_probe_machine_id
            WHERE nd.id = ?
            LIMIT 1`,
          [devId]
        );
        return rows[0] || null;
      } catch (err) {
        if (err?.code === 'ER_NO_SUCH_TABLE') return null;
        throw err;
      }
    }
    const found = this.networkDevices.find((d) => Number(d.id) === devId);
    if (!found) return null;
    const u = this.units.find((x) => Number(x.id) === Number(found.unit_id));
    const s = this.sectors.find((x) => Number(x.id) === Number(found.sector_id));
    const pm = this.machines.find((x) => Number(x.id) === Number(found.last_probe_machine_id));
    return {
      ...found,
      unit_name: u?.name || 'Unidade',
      unit_code: u?.code || '',
      unit_neighborhood: u?.neighborhood || null,
      sector_name: s?.name || null,
      last_probe_hostname: pm?.hostname || null,
    };
  }

  async listNetworkDevicesLight({ unitId = null } = {}) {
    if (this.mode === 'mysql') {
      try {
        const where = [];
        const params = [];
        if (unitId) {
          where.push('nd.unit_id = ?');
          params.push(Number(unitId));
        }
        const [rows] = await this.pool.execute(
          `SELECT nd.*,
                  u.name AS unit_name,
                  u.code AS unit_code,
                  u.neighborhood AS unit_neighborhood,
                  s.name AS sector_name
             FROM network_devices nd
             JOIN health_units u ON u.id = nd.unit_id
             LEFT JOIN sectors s ON s.id = nd.sector_id
             ${where.length ? `WHERE ${where.join(' AND ')}` : ''}`,
          params
        );
        return rows.map(sanitizeNetworkDevice);
      } catch (err) {
        if (err?.code === 'ER_NO_SUCH_TABLE') return [];
        throw err;
      }
    }
    return this.networkDevices
      .filter((d) => !unitId || Number(d.unit_id) === Number(unitId))
      .map((d) => {
        const u = this.units.find((x) => Number(x.id) === Number(d.unit_id));
        const s = this.sectors.find((x) => Number(x.id) === Number(d.sector_id));
        return sanitizeNetworkDevice({
          ...d,
          unit_name: u?.name || 'Unidade',
          unit_code: u?.code || '',
          unit_neighborhood: u?.neighborhood || null,
          sector_name: s?.name || null,
        });
      });
  }

  async listNetworkDevices({ unitId = null, type = null, status = null, search = '' } = {}) {
    let rawRows = [];
    if (this.mode === 'mysql') {
      try {
        const where = [];
        const params = [];
        if (unitId) {
          where.push('nd.unit_id = ?');
          params.push(Number(unitId));
        }
        if (type && type !== 'ALL') {
          where.push('nd.device_type = ?');
          params.push(String(type).toUpperCase());
        }
        if (status && status !== 'ALL') {
          where.push('nd.health_status = ?');
          params.push(String(status).toUpperCase());
        }
        const sql = `
          SELECT nd.*,
                 u.name AS unit_name,
                 u.code AS unit_code,
                 u.neighborhood AS unit_neighborhood,
                 s.name AS sector_name,
                 pm.hostname AS last_probe_hostname
            FROM network_devices nd
            JOIN health_units u ON u.id = nd.unit_id
            LEFT JOIN sectors s ON s.id = nd.sector_id
            LEFT JOIN machines pm ON pm.id = nd.last_probe_machine_id
            ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
           ORDER BY
             CASE nd.health_status
               WHEN 'OFFLINE' THEN 0
               WHEN 'CRITICAL' THEN 1
               WHEN 'WARNING' THEN 2
               WHEN 'UNKNOWN' THEN 3
               ELSE 4
             END,
             u.name ASC,
             nd.name ASC
        `;
        const [rows] = await this.pool.execute(sql, params);
        rawRows = rows;
      } catch (err) {
        if (err?.code === 'ER_NO_SUCH_TABLE') rawRows = [];
        else throw err;
      }
    } else {
      rawRows = this.networkDevices
        .filter((d) => {
          if (unitId && Number(d.unit_id) !== Number(unitId)) return false;
          if (type && type !== 'ALL' && d.device_type !== String(type).toUpperCase()) return false;
          if (status && status !== 'ALL' && d.health_status !== String(status).toUpperCase()) return false;
          return true;
        })
        .map((d) => {
          const u = this.units.find((x) => Number(x.id) === Number(d.unit_id));
          const s = this.sectors.find((x) => Number(x.id) === Number(d.sector_id));
          const pm = this.machines.find((x) => Number(x.id) === Number(d.last_probe_machine_id));
          return {
            ...d,
            unit_name: u?.name || 'Unidade',
            unit_code: u?.code || '',
            unit_neighborhood: u?.neighborhood || null,
            sector_name: s?.name || null,
            last_probe_hostname: pm?.hostname || null,
          };
        });
    }

    const q = String(search || '').trim().toLowerCase();
    const devices = rawRows
      .map(sanitizeNetworkDevice)
      .filter((d) => {
        if (!q) return true;
        return (
          String(d.name || '').toLowerCase().includes(q) ||
          String(d.ip_address || '').toLowerCase().includes(q) ||
          String(d.vendor || '').toLowerCase().includes(q) ||
          String(d.model || '').toLowerCase().includes(q) ||
          String(d.unit_name || '').toLowerCase().includes(q) ||
          String(d.sector_name || '').toLowerCase().includes(q)
        );
      });

    const [allAlerts, units] = await Promise.all([
      this.listNetworkDeviceAlerts({ unitId, status: 'OPEN', limit: 200 }),
      this.listUnitsWithSummary(),
    ]);

    const alertCountByDevice = new Map();
    for (const a of allAlerts) {
      const did = Number(a.device_id);
      alertCountByDevice.set(did, (alertCountByDevice.get(did) || 0) + 1);
    }

    const printerDevices = devices.filter((d) => d.device_type === 'PRINTER');
    const printerIds = printerDevices
      .map((d) => Number(d.id))
      .filter((id) => id > 0);
    const [snmpTodayMap, tonerForecastMap] =
      printerIds.length > 0
        ? await Promise.all([
            this.getPrintersSnmpTodayMap(printerIds),
            this.getPrintersTonerForecastMap(printerDevices),
          ])
        : [new Map(), new Map()];

    const enriched = await Promise.all(
      devices.map(async (d) => {
        let queueCount = 0;
        let auditedPagesToday = 0;
        let snmpPagesToday = 0;
        let tonerDaysRemaining = null;
        if (d.device_type === 'PRINTER') {
          try {
            const pSum = await this.getPrinterQuickStats(d);
            queueCount = pSum.queue_count;
            auditedPagesToday = Number(pSum.pages_today || 0);
          } catch {}
          snmpPagesToday = Number(snmpTodayMap.get(Number(d.id)) || 0);
          tonerDaysRemaining = tonerForecastMap.get(Number(d.id))?.min_days_remaining ?? null;
        }
        return {
          ...d,
          open_alerts_count: alertCountByDevice.get(d.id) || 0,
          queue_count: queueCount,
          pages_today: Math.max(auditedPagesToday, snmpPagesToday),
          audited_pages_today: auditedPagesToday,
          snmp_pages_today: snmpPagesToday,
          toner_days_remaining: tonerDaysRemaining,
        };
      })
    );

    const unitProbeMap = {};
    const targetUnits = unitId ? units.filter((u) => Number(u.id) === Number(unitId)) : units;
    let activeProbesCount = 0;
    if (this.mode === 'mysql' && targetUnits.length > 0) {
      const [allProbeSettingsRes, allLightMachinesRes, remoteMap] = await Promise.all([
        this.pool.query('SELECT * FROM unit_probe_settings').catch((err) => {
          if (err?.code === 'ER_NO_SUCH_TABLE') return [[]];
          throw err;
        }),
        this.pool.execute(
          unitId
            ? `SELECT id, unit_id, hostname, ip_address, health_status, agent_version, is_revoked, last_seen_at FROM machines WHERE is_revoked = 0 AND unit_id = ?`
            : `SELECT id, unit_id, hostname, ip_address, health_status, agent_version, is_revoked, last_seen_at FROM machines WHERE is_revoked = 0`,
          unitId ? [Number(unitId)] : []
        ),
        this.listMachineRemoteAccessMap(),
      ]);
      const probeSettingByUnit = new Map();
      for (const ps of allProbeSettingsRes[0] || []) {
        probeSettingByUnit.set(Number(ps.unit_id), ps);
      }
      const machinesByUnit = new Map();
      for (const m of allLightMachinesRes[0] || []) {
        const key = Number(m.unit_id);
        if (!machinesByUnit.has(key)) machinesByUnit.set(key, []);
        machinesByUnit.get(key).push(m);
      }
      for (const u of targetUnits) {
        const uid = Number(u.id);
        const settingRaw = probeSettingByUnit.get(uid) || null;
        const unitMachines = machinesByUnit.get(uid) || [];
        const resolved = resolveUnitProbeMachine(unitMachines, settingRaw);
        const elected = resolved.machine;
        const remoteRec = elected ? remoteMap.get(Number(elected.id)) : null;
        const probeInfo = {
          unit_id: uid,
          settings: sanitizeUnitProbeSetting(settingRaw, uid),
          mode: resolved.mode,
          failover_active: resolved.failover_active,
          capable: resolved.capable,
          online_candidates: resolved.online_candidates,
          elected_machine: elected
            ? {
                id: Number(elected.id),
                hostname: elected.hostname,
                ip_address: elected.ip_address,
                agent_version: elected.agent_version,
                health_status: elected.health_status,
                rustdesk_ready: Boolean(
                  remoteRec &&
                    Number(remoteRec.unattended_ready) &&
                    remoteRec.rustdesk_id &&
                    remoteRec.password_ciphertext
                ),
              }
            : null,
          candidates: unitMachines.map((m) => ({
            id: Number(m.id),
            hostname: m.hostname,
            ip_address: m.ip_address,
            agent_version: m.agent_version,
            health_status: m.health_status,
          })),
        };
        unitProbeMap[u.id] = probeInfo;
        if (probeInfo.elected_machine) activeProbesCount += 1;
      }
    } else {
      for (const u of targetUnits) {
        const probeInfo = await this.resolveUnitProbeInfo(u.id);
        unitProbeMap[u.id] = probeInfo;
        if (probeInfo.elected_machine) activeProbesCount += 1;
      }
    }

    const summary = {
      total: enriched.length,
      online: enriched.filter((d) => d.health_status === 'ONLINE').length,
      warning: enriched.filter((d) => d.health_status === 'WARNING').length,
      critical: enriched.filter((d) => d.health_status === 'CRITICAL').length,
      offline: enriched.filter((d) => d.health_status === 'OFFLINE').length,
      unknown: enriched.filter((d) => d.health_status === 'UNKNOWN').length,
      maintenance: enriched.filter((d) => Boolean(d.maintenance_mode)).length,
      open_alerts: allAlerts.length,
      active_probes: activeProbesCount,
      by_type: {
        PRINTER: enriched.filter((d) => d.device_type === 'PRINTER').length,
        SWITCH: enriched.filter((d) => d.device_type === 'SWITCH').length,
        ROUTER: enriched.filter((d) => d.device_type === 'ROUTER').length,
        ACCESS_POINT: enriched.filter((d) => d.device_type === 'ACCESS_POINT').length,
        UPS: enriched.filter((d) => d.device_type === 'UPS').length,
        OTHER: enriched.filter((d) => d.device_type === 'OTHER').length,
      },
    };

    return {
      devices: enriched,
      summary,
      unit_probes: unitProbeMap,
      open_alerts: allAlerts,
    };
  }

  async getNetworkDeviceDetail(id, { days = 30 } = {}) {
    const raw = await this.findNetworkDeviceByIdRaw(id);
    if (!raw) return null;
    const device = sanitizeNetworkDevice(raw);

    let snapshots = [];
    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.execute(
          `SELECT * FROM network_device_snapshots
            WHERE device_id = ?
            ORDER BY recorded_at DESC
            LIMIT 24`,
          [device.id]
        );
        snapshots = rows.reverse();
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
    } else {
      snapshots = this.networkDeviceSnapshots
        .filter((s) => Number(s.device_id) === device.id)
        .slice(-24);
    }

    const [alerts, probeInfo, printAudit] = await Promise.all([
      this.listNetworkDeviceAlerts({ deviceId: device.id, limit: 20 }),
      this.resolveUnitProbeInfo(device.unit_id),
      device.device_type === 'PRINTER'
        ? this.getPrinterAuditSummary(device, { days })
        : Promise.resolve(null),
    ]);

    return {
      device,
      snapshots,
      alerts,
      unit_probe: probeInfo,
      print_audit: printAudit,
    };
  }

  async upsertApprovedPrinterFromDevice({ unit_id, name, ip_address, model = null }) {
    const uid = unit_id ? Number(unit_id) : null;
    const cleanName = String(name || '').trim().slice(0, 64);
    const cleanIp = String(ip_address || '').trim();
    const cleanModel = model ? String(model).trim().slice(0, 80) : null;
    if (!cleanName || !cleanIp) return;
    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO approved_printers (unit_id, name, ip_address, model, is_active)
         VALUES (?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE name = VALUES(name), model = COALESCE(VALUES(model), model), is_active = 1`,
        [uid, cleanName, cleanIp, cleanModel]
      );
      return;
    }
    const existing = this.approvedPrinters.find(
      (p) => Number(p.unit_id) === Number(uid) && p.ip_address === cleanIp
    );
    if (existing) {
      existing.name = cleanName;
      existing.model = cleanModel || existing.model;
      existing.is_active = 1;
    } else {
      this.approvedPrinters.push({
        id: this.approvedPrinters.length + 1,
        unit_id: uid,
        name: cleanName,
        ip_address: cleanIp,
        model: cleanModel,
        is_active: 1,
        created_at: new Date().toISOString(),
      });
    }
  }

  async createNetworkDevice(payload) {
    const data = validateDevicePayload(payload, { partial: false });
    const unit = await this.findUnitById(data.unit_id);
    if (!unit) throw createNetworkError('Unidade de saúde não encontrada.', 404);

    if (data.sector_id) {
      const sectors = await this.listSectorsByUnit(data.unit_id);
      if (!sectors.some((s) => Number(s.id) === Number(data.sector_id))) {
        throw createNetworkError('O setor selecionado não pertence à unidade informada.', 400);
      }
    }

    // Limite de segurança anti-flood: máx. 60 ativos por unidade
    const existingList = await this.listNetworkDevices({ unitId: data.unit_id });
    if (existingList.devices.length >= 60) {
      throw createNetworkError('Limite de 60 ativos monitorados por unidade atingido.', 400);
    }
    if (data.ip_address && existingList.devices.some((d) => d.ip_address === data.ip_address)) {
      throw createNetworkError(`O IP ${data.ip_address} já está cadastrado nesta unidade.`, 409);
    }
    if (
      data.hostname &&
      existingList.devices.some((d) => hostnameMatches(d.hostname, data.hostname))
    ) {
      throw createNetworkError(`O hostname ${data.hostname} já está cadastrado nesta unidade.`, 409);
    }

    let createdId = null;
    if (this.mode === 'mysql') {
      try {
        const [res] = await this.pool.execute(
          `INSERT INTO network_devices
             (unit_id, sector_id, name, device_type, ip_address, hostname, mac_address, vendor, model, serial_number,
              management_url, notes, check_mode, tcp_ports_json, snmp_enabled, snmp_version, snmp_port,
              snmp_community_enc, poll_interval_sec, toner_warn_pct, toner_crit_pct, is_color_printer,
              cost_per_page_mono, cost_per_page_color, monthly_franchise_pages, monthly_fixed_cost,
              maintenance_mode, is_enabled, sync_approved_printer)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            data.unit_id,
            data.sector_id ?? null,
            data.name,
            data.device_type,
            data.ip_address ?? null,
            data.hostname ?? null,
            data.mac_address ?? null,
            data.vendor ?? null,
            data.model ?? null,
            data.serial_number ?? null,
            data.management_url || null,
            data.notes ?? null,
            data.check_mode,
            JSON.stringify(data.tcp_ports_json || []),
            data.snmp_enabled,
            data.snmp_version,
            data.snmp_port,
            data.snmp_community_enc || null,
            data.poll_interval_sec,
            data.toner_warn_pct,
            data.toner_crit_pct,
            data.is_color_printer ?? null,
            data.cost_per_page_mono ?? null,
            data.cost_per_page_color ?? null,
            data.monthly_franchise_pages ?? null,
            data.monthly_fixed_cost ?? null,
            data.maintenance_mode,
            data.is_enabled,
            data.sync_approved_printer,
          ]
        );
        createdId = Number(res.insertId);
      } catch (err) {
        if (err?.code === 'ER_BAD_FIELD_ERROR') {
          const [res] = await this.pool.execute(
            `INSERT INTO network_devices
               (unit_id, sector_id, name, device_type, ip_address, hostname, mac_address, vendor, model, serial_number,
                management_url, notes, check_mode, tcp_ports_json, snmp_enabled, snmp_version, snmp_port,
                snmp_community_enc, poll_interval_sec, toner_warn_pct, toner_crit_pct, maintenance_mode,
                is_enabled, sync_approved_printer)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              data.unit_id,
              data.sector_id ?? null,
              data.name,
              data.device_type,
              data.ip_address ?? null,
              data.hostname ?? null,
              data.mac_address ?? null,
              data.vendor ?? null,
              data.model ?? null,
              data.serial_number ?? null,
              data.management_url || null,
              data.notes ?? null,
              data.check_mode,
              JSON.stringify(data.tcp_ports_json || []),
              data.snmp_enabled,
              data.snmp_version,
              data.snmp_port,
              data.snmp_community_enc || null,
              data.poll_interval_sec,
              data.toner_warn_pct,
              data.toner_crit_pct,
              data.maintenance_mode,
              data.is_enabled,
              data.sync_approved_printer,
            ]
          );
          createdId = Number(res.insertId);
        } else {
          throw err;
        }
      }
    } else {
      createdId = this.nextNetworkDeviceId++;
      const nowIso = new Date().toISOString();
      this.networkDevices.push({
        id: createdId,
        ...data,
        health_status: 'UNKNOWN',
        status_reason: data.ip_address
          ? 'Aguardando 1ª sondagem da unidade'
          : `Aguardando resolução DHCP de ${data.hostname}`,
        latency_ms: null,
        packet_loss_pct: null,
        consecutive_failures: 0,
        uptime_seconds: null,
        sys_name: null,
        sys_descr: null,
        metrics_json: {},
        last_probe_machine_id: null,
        last_checked_at: null,
        last_online_at: null,
        created_at: nowIso,
        updated_at: nowIso,
      });
    }

    if (data.device_type === 'PRINTER' && data.sync_approved_printer && data.ip_address) {
      try {
        await this.upsertApprovedPrinterFromDevice({
          unit_id: data.unit_id,
          name: data.name.slice(0, 64),
          ip_address: data.ip_address,
          model: data.model ? data.model.slice(0, 80) : null,
        });
      } catch {
        // Ignora caso falhe sincronização opcional
      }
    }

    // Agenda sondagem imediata na próxima janela da sonda local
    this.pendingImmediateProbeByDevice.set(createdId, Date.now());
    this._invalidateUnitProbeBundleCache(data.unit_id);
    const raw = await this.findNetworkDeviceByIdRaw(createdId);
    return sanitizeNetworkDevice(raw);
  }

  async updateNetworkDevice(id, payload) {
    const devId = Number(id);
    const existing = await this.findNetworkDeviceByIdRaw(devId);
    if (!existing) throw createNetworkError('Ativo de rede não encontrado.', 404);

    const data = validateDevicePayload(payload, { partial: true, existing });
    const nextUnitId = data.unit_id ?? Number(existing.unit_id);
    if (data.sector_id !== undefined && data.sector_id !== null) {
      const sectors = await this.listSectorsByUnit(nextUnitId);
      if (!sectors.some((s) => Number(s.id) === Number(data.sector_id))) {
        throw createNetworkError('O setor selecionado não pertence à unidade do ativo.', 400);
      }
    }

    if (this.mode === 'mysql') {
      const fields = [];
      const values = [];
      for (const [k, v] of Object.entries(data)) {
        if (k === 'tcp_ports_json') {
          fields.push('tcp_ports_json = ?');
          values.push(JSON.stringify(v || []));
        } else {
          fields.push(`${k} = ?`);
          values.push(v);
        }
      }
      if (fields.length > 0) {
        values.push(devId);
        await this.pool.execute(
          `UPDATE network_devices SET ${fields.join(', ')}, updated_at = NOW() WHERE id = ?`,
          values
        );
      }
    } else {
      const idx = this.networkDevices.findIndex((d) => Number(d.id) === devId);
      if (idx >= 0) {
        this.networkDevices[idx] = {
          ...this.networkDevices[idx],
          ...data,
          updated_at: new Date().toISOString(),
        };
      }
    }

    if (data.maintenance_mode === 1 || data.is_enabled === 0) {
      await this.resolveOpenNetworkAlertsByDevice(devId);
    }

    const updated = await this.findNetworkDeviceByIdRaw(devId);
    if (updated?.device_type === 'PRINTER' && Number(updated.sync_approved_printer)) {
      try {
        await this.upsertApprovedPrinterFromDevice({
          unit_id: updated.unit_id,
          name: String(updated.name).slice(0, 64),
          ip_address: updated.ip_address,
          model: updated.model ? String(updated.model).slice(0, 80) : null,
        });
      } catch {
        // Já existe em approved_printers
      }
    }
    this._invalidateUnitProbeBundleCache(existing.unit_id);
    if (nextUnitId && Number(nextUnitId) !== Number(existing.unit_id)) {
      this._invalidateUnitProbeBundleCache(nextUnitId);
    }
    return sanitizeNetworkDevice(updated);
  }

  async deleteNetworkDevice(id) {
    const devId = Number(id);
    const existing = await this.findNetworkDeviceByIdRaw(devId);
    if (!existing) throw createNetworkError('Ativo de rede não encontrado.', 404);

    this.pendingImmediateProbeByDevice.delete(devId);
    this.probeDispatchLeaseByDevice.delete(devId);
    this._printerLastCounterCache?.delete(devId);

    if (this.mode === 'mysql') {
      await this.pool.execute('DELETE FROM network_devices WHERE id = ?', [devId]);
      await this.pool
        .execute('DELETE FROM network_printer_daily_counters WHERE device_id = ?', [devId])
        .catch(() => {});
      this._invalidateUnitProbeBundleCache(existing.unit_id);
    } else {
      this.networkDevices = this.networkDevices.filter((d) => Number(d.id) !== devId);
      this.networkDeviceSnapshots = this.networkDeviceSnapshots.filter((s) => Number(s.device_id) !== devId);
      this.networkDeviceAlerts = this.networkDeviceAlerts.filter((a) => Number(a.device_id) !== devId);
      if (this.networkPrinterDailyCounters) {
        const prefix = `${devId}:`;
        for (const k of this.networkPrinterDailyCounters.keys()) {
          if (k.startsWith(prefix)) this.networkPrinterDailyCounters.delete(k);
        }
      }
    }
    return sanitizeNetworkDevice(existing);
  }

  async requestImmediateNetworkProbe(deviceId) {
    const devId = Number(deviceId);
    const existing = await this.findNetworkDeviceByIdRaw(devId);
    if (!existing) throw createNetworkError('Ativo de rede não encontrado.', 404);
    const probeInfo = await this.resolveUnitProbeInfo(existing.unit_id);
    if (!probeInfo.elected_machine) {
      throw createNetworkError(
        'Nenhuma estação ONLINE disponível nesta unidade para atuar como Sonda Local.',
        409
      );
    }
    this.pendingImmediateProbeByDevice.set(devId, Date.now());
    this.probeDispatchLeaseByDevice.delete(devId);
    this._invalidateUnitProbeBundleCache(existing.unit_id);
    return {
      queued: true,
      device_id: devId,
      probe_machine: probeInfo.elected_machine,
    };
  }

  async requestUnitNetworkDiscovery(unitId, { subnetCidr = null, probeMachineId = null } = {}) {
    const uid = Number(unitId);
    const unit = await this.findUnitById(uid);
    if (!unit) throw createNetworkError('Unidade de saúde não encontrada.', 404);

    const lastReq = this.lastDiscoveryRequestByUnit.get(uid) || 0;
    const elapsedSec = Math.floor((Date.now() - lastReq) / 1000);
    if (elapsedSec < 60) {
      throw createNetworkError(
        `Aguarde ${60 - elapsedSec}s antes de iniciar outra varredura de rede nesta unidade.`,
        429
      );
    }

    const probeInfo = await this.resolveUnitProbeInfo(uid);
    let targetProbe = probeInfo.elected_machine;
    if (probeMachineId) {
      const requestedId = Number(probeMachineId);
      const unitMachines = await this.listMachines({ unitId: uid });
      const chosen = unitMachines.find((m) => Number(m.id) === requestedId && !m.is_revoked);
      if (!chosen) {
        throw createNetworkError('Computador selecionado não pertence a esta unidade.', 400);
      }
      if (String(chosen.health_status || '').toUpperCase() === 'OFFLINE') {
        throw createNetworkError(
          `A estação ${chosen.hostname} está OFFLINE no momento. Escolha uma estação ONLINE para fazer a varredura.`,
          409
        );
      }
      targetProbe = {
        id: Number(chosen.id),
        hostname: chosen.hostname,
        ip_address: chosen.ip_address,
        agent_version: chosen.agent_version,
        health_status: chosen.health_status,
      };
    }

    if (!targetProbe) {
      throw createNetworkError(
        'Nenhuma estação ONLINE nesta unidade para executar a descoberta de equipamentos.',
        409
      );
    }

    const settingRaw = await this.getUnitProbeSettingRaw(uid);
    const validatedCidr = subnetCidr
      ? validateUnitProbeSettings({ subnet_cidr: subnetCidr }).subnet_cidr
      : settingRaw?.subnet_cidr || null;
    const snmpCommunity = decryptSnmpCommunity(settingRaw?.default_snmp_community_enc) || 'public';

    this.lastDiscoveryRequestByUnit.set(uid, Date.now());
    const job = {
      unit_id: uid,
      target_probe_machine_id: Number(targetProbe.id),
      subnet_cidr: validatedCidr,
      snmp_community: snmpCommunity,
      requested_at: new Date().toISOString(),
    };
    this.pendingDiscoveryByUnit.set(uid, job);

    return {
      queued: true,
      unit_id: uid,
      subnet_cidr: validatedCidr,
      probe_machine: targetProbe,
      capable: probeInfo.capable,
    };
  }

  async _getUnitProbeBundle(uid) {
    const unitId = Number(uid);
    if (this.mode === 'mysql') {
      const cached = this._unitProbeBundleCache?.get(unitId);
      if (cached && Date.now() < cached.expiresAt) {
        return cached.value;
      }
      const [settingRaw, unitMachinesRes, unitDevicesRes] = await Promise.all([
        this.getUnitProbeSettingRaw(unitId),
        this.pool.execute(
          `SELECT id, unit_id, sector_id, hostname, ip_address, health_status, agent_version, is_revoked, last_seen_at
             FROM machines
            WHERE unit_id = ? AND is_revoked = 0`,
          [unitId]
        ),
        this.pool
          .execute(
            'SELECT * FROM network_devices WHERE unit_id = ? AND is_enabled = 1 ORDER BY last_checked_at ASC',
            [unitId]
          )
          .catch((err) => {
            if (err?.code === 'ER_NO_SUCH_TABLE') return [[]];
            throw err;
          }),
      ]);
      const bundle = {
        settingRaw,
        unitMachines: unitMachinesRes[0] || [],
        unitDevices: unitDevicesRes[0] || [],
      };
      this._unitProbeBundleCache?.set(unitId, { value: bundle, expiresAt: Date.now() + 15000 });
      return bundle;
    }
    const [settingRaw, unitMachines] = await Promise.all([
      this.getUnitProbeSettingRaw(unitId),
      this.listMachines({ unitId }),
    ]);
    const unitDevices = this.networkDevices.filter(
      (d) => Number(d.unit_id) === unitId && Number(d.is_enabled) === 1
    );
    return { settingRaw, unitMachines, unitDevices };
  }

  async getDueNetworkProbeJobsForMachine(machine) {
    if (!machine || !machine.unit_id) {
      return { is_elected_probe: false, due_devices: [], discovery_job: null };
    }
    const uid = Number(machine.unit_id);
    const { settingRaw, unitMachines, unitDevices } = await this._getUnitProbeBundle(uid);
    const resolved = resolveUnitProbeMachine(unitMachines, settingRaw);
    const isUnitDefaultProbe = Boolean(
      resolved.machine && Number(resolved.machine.id) === Number(machine.id)
    );

    const pendingDiscovery = this.pendingDiscoveryByUnit.get(uid) || null;
    const discoveryForThisMachine =
      pendingDiscovery &&
      (pendingDiscovery.target_probe_machine_id
        ? Number(pendingDiscovery.target_probe_machine_id) === Number(machine.id)
        : isUnitDefaultProbe);
    const discoveryJob = discoveryForThisMachine ? pendingDiscovery : null;
    if (discoveryJob) {
      this.pendingDiscoveryByUnit.delete(uid);
    }

    if (!discoveryJob && unitDevices.length === 0) {
      return { is_elected_probe: isUnitDefaultProbe, due_devices: [], discovery_job: null };
    }

    const defaultComm = decryptSnmpCommunity(settingRaw?.default_snmp_community_enc) || 'public';

    const nowMs = Date.now();
    const dueDevices = [];
    for (const dev of unitDevices) {
      if (dueDevices.length >= 15) break;
      const devProbe = resolveProbeMachineForDevice(unitMachines, settingRaw, dev);
      if (!devProbe.machine || Number(devProbe.machine.id) !== Number(machine.id)) {
        continue;
      }
      const devId = Number(dev.id);
      const isImmediate = this.pendingImmediateProbeByDevice.has(devId);
      const leaseUntil = this.probeDispatchLeaseByDevice.get(devId) || 0;
      if (!isImmediate && leaseUntil > nowMs) continue;

      const intervalMs =
        Math.max(
          30,
          Number(dev.poll_interval_sec || (dev.device_type === 'PRINTER' ? 300 : 60))
        ) * 1000;
      const lastCheckedMs = dev.last_checked_at ? new Date(dev.last_checked_at).getTime() : 0;
      const isDue = isImmediate || !lastCheckedMs || nowMs - lastCheckedMs >= intervalMs;
      if (!isDue) continue;

      this.pendingImmediateProbeByDevice.delete(devId);
      this.probeDispatchLeaseByDevice.set(devId, nowMs + 25000);

      const decryptedComm = decryptSnmpCommunity(dev.snmp_community_enc) || defaultComm;
      dueDevices.push({
        device_id: devId,
        name: dev.name,
        device_type: dev.device_type,
        ip_address: dev.ip_address || '',
        hostname: dev.hostname || dev.sys_name || '',
        mac_address: dev.mac_address || '',
        check_mode: dev.check_mode || 'AUTO',
        tcp_ports: parseJsonSafe(dev.tcp_ports_json, []),
        snmp_enabled: Boolean(Number(dev.snmp_enabled ?? 1)),
        snmp_version: dev.snmp_version || '2c',
        snmp_port: Number(dev.snmp_port || 161),
        snmp_community: decryptedComm,
      });
    }

    return {
      is_elected_probe: Boolean(isUnitDefaultProbe || discoveryJob || dueDevices.length > 0),
      due_devices: dueDevices,
      discovery_job: discoveryJob,
    };
  }

  async resolveOpenNetworkAlertsByDevice(deviceId, keepTypesSet = new Set()) {
    const devId = Number(deviceId);
    const resolved = [];
    if (this.mode === 'mysql') {
      try {
        const [openRows] = await this.pool.execute(
          `SELECT * FROM network_device_alerts WHERE device_id = ? AND status IN ('OPEN', 'ACKNOWLEDGED')`,
          [devId]
        );
        for (const row of openRows) {
          if (keepTypesSet.has(row.alert_type)) continue;
          await this.pool.execute(
            `UPDATE network_device_alerts SET status = 'RESOLVED', resolved_at = NOW() WHERE id = ?`,
            [row.id]
          );
          resolved.push({ ...row, status: 'RESOLVED', resolved_at: new Date().toISOString() });
        }
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
      return resolved;
    }

    const nowIso = new Date().toISOString();
    for (const a of this.networkDeviceAlerts) {
      if (
        Number(a.device_id) === devId &&
        (a.status === 'OPEN' || a.status === 'ACKNOWLEDGED') &&
        !keepTypesSet.has(a.alert_type)
      ) {
        a.status = 'RESOLVED';
        a.resolved_at = nowIso;
        resolved.push({ ...a });
      }
    }
    return resolved;
  }

  async upsertOpenNetworkAlert(device, alertDef) {
    const devId = Number(device.id);
    const unitId = Number(device.unit_id);
    const incidentKey = `NETDEV-${devId}-${alertDef.alert_type}-${new Date().toISOString().slice(0, 10)}`;

    if (this.mode === 'mysql') {
      const [existing] = await this.pool.execute(
        `SELECT * FROM network_device_alerts
          WHERE device_id = ? AND alert_type = ? AND status IN ('OPEN', 'ACKNOWLEDGED')
          LIMIT 1`,
        [devId, alertDef.alert_type]
      );
      if (existing.length > 0) {
        await this.pool.execute(
          'UPDATE network_device_alerts SET message = ?, severity = ? WHERE id = ?',
          [alertDef.message.slice(0, 255), alertDef.severity, existing[0].id]
        );
        return { isNew: false, alert: { ...existing[0], message: alertDef.message, severity: alertDef.severity } };
      }

      const [res] = await this.pool.execute(
        `INSERT INTO network_device_alerts
           (device_id, unit_id, incident_key, severity, alert_type, message, status)
         VALUES (?, ?, ?, ?, ?, ?, 'OPEN')`,
        [devId, unitId, incidentKey, alertDef.severity, alertDef.alert_type, alertDef.message.slice(0, 255)]
      );
      const [rows] = await this.pool.execute('SELECT * FROM network_device_alerts WHERE id = ?', [
        res.insertId,
      ]);
      return { isNew: true, alert: rows[0] };
    }

    const found = this.networkDeviceAlerts.find(
      (a) =>
        Number(a.device_id) === devId &&
        a.alert_type === alertDef.alert_type &&
        (a.status === 'OPEN' || a.status === 'ACKNOWLEDGED')
    );
    if (found) {
      found.message = alertDef.message.slice(0, 255);
      found.severity = alertDef.severity;
      return { isNew: false, alert: { ...found } };
    }

    const alert = {
      id: this.nextNetworkAlertId++,
      device_id: devId,
      unit_id: unitId,
      incident_key: incidentKey,
      severity: alertDef.severity,
      alert_type: alertDef.alert_type,
      message: alertDef.message.slice(0, 255),
      status: 'OPEN',
      external_ticket_id: null,
      opened_at: new Date().toISOString(),
      acknowledged_at: null,
      acknowledged_by: null,
      resolved_at: null,
    };
    this.networkDeviceAlerts.unshift(alert);
    return { isNew: true, alert: { ...alert } };
  }

  async markNetworkAlertNotified(alertId, externalTicketId) {
    const id = Number(alertId);
    if (this.mode === 'mysql') {
      await this.pool.execute(
        'UPDATE network_device_alerts SET external_ticket_id = ? WHERE id = ?',
        [externalTicketId || null, id]
      );
      return;
    }
    const found = this.networkDeviceAlerts.find((a) => Number(a.id) === id);
    if (found) found.external_ticket_id = externalTicketId || null;
  }

  async recordNetworkProbeReports(probeMachine, reports = []) {
    const items = Array.isArray(reports) ? reports.slice(0, 30) : [];
    const updatedDevices = [];
    const openedAlerts = [];
    const resolvedAlerts = [];
    const ipChanges = [];

    for (const rep of items) {
      const devId = Number(rep?.device_id);
      if (!devId) continue;
      const rawDev = await this.findNetworkDeviceByIdRaw(devId);
      if (!rawDev) continue;
      // @security: garante que a sonda só atualiza ativos da própria unidade
      if (Number(rawDev.unit_id) !== Number(probeMachine.unit_id)) continue;

      this.probeDispatchLeaseByDevice.delete(devId);
      const evalRes = evaluateNetworkDeviceProbe(rawDev, rep, {
        probeIp: probeMachine?.ip_address || null,
      });
      const nowIso = new Date().toISOString();

      const nextMac = evalRes.mac_address || rawDev.mac_address || null;
      const nextVendor = evalRes.vendor || rawDev.vendor || null;
      const nextModel = evalRes.model || rawDev.model || null;
      const nextSysName = evalRes.sys_name || rawDev.sys_name || null;
      const nextSysDescr = evalRes.sys_descr || rawDev.sys_descr || null;

      // Resiliência DHCP (Ciclo #72.2): atualiza ip_address automaticamente se mudou via DNS ou MAC
      let nextIp = rawDev.ip_address || null;
      let nextMgmtUrl = rawDev.management_url || null;
      if (evalRes.resolved_ip && evalRes.resolved_ip !== rawDev.ip_address) {
        let ipTakenByOther = false;
        if (this.mode === 'mysql') {
          const [clash] = await this.pool.execute(
            'SELECT id FROM network_devices WHERE unit_id = ? AND ip_address = ? AND id != ? LIMIT 1',
            [rawDev.unit_id, evalRes.resolved_ip, devId]
          );
          ipTakenByOther = clash.length > 0;
        } else {
          ipTakenByOther = this.networkDevices.some(
            (d) =>
              Number(d.unit_id) === Number(rawDev.unit_id) &&
              d.ip_address === evalRes.resolved_ip &&
              Number(d.id) !== devId
          );
        }
        if (!ipTakenByOther) {
          const oldIp = rawDev.ip_address || null;
          nextIp = evalRes.resolved_ip;
          if (!nextMgmtUrl || (oldIp && nextMgmtUrl === `http://${oldIp}`) || (rawDev.hostname && nextMgmtUrl === `http://${rawDev.hostname}`)) {
            nextMgmtUrl = `http://${nextIp}`;
          }
          ipChanges.push({
            device_id: devId,
            unit_id: Number(rawDev.unit_id),
            name: rawDev.name,
            old_ip: oldIp,
            new_ip: nextIp,
            via: evalRes.ip_relocated_via || 'DNS_OR_MAC',
          });
        }
      }

      if (this.mode === 'mysql') {
        await this.pool.execute(
          `UPDATE network_devices
              SET ip_address = ?,
                  management_url = ?,
                  health_status = ?,
                  status_reason = ?,
                  latency_ms = ?,
                  packet_loss_pct = ?,
                  consecutive_failures = ?,
                  uptime_seconds = ?,
                  sys_name = ?,
                  sys_descr = ?,
                  mac_address = ?,
                  vendor = ?,
                  model = ?,
                  metrics_json = ?,
                  last_probe_machine_id = ?,
                  last_checked_at = NOW(),
                  last_online_at = CASE WHEN ? = 1 THEN NOW() ELSE last_online_at END,
                  updated_at = NOW()
            WHERE id = ?`,
          [
            nextIp,
            nextMgmtUrl,
            evalRes.health_status,
            evalRes.status_reason,
            evalRes.latency_ms,
            evalRes.packet_loss_pct,
            evalRes.consecutive_failures,
            evalRes.uptime_seconds,
            nextSysName,
            nextSysDescr,
            nextMac,
            nextVendor,
            nextModel,
            JSON.stringify(evalRes.metrics || {}),
            Number(probeMachine.id),
            evalRes.reachable ? 1 : 0,
            devId,
          ]
        );

        const leanToners =
          rawDev.device_type === 'PRINTER' && Array.isArray(evalRes.metrics.toners) && evalRes.metrics.toners.length > 0
            ? JSON.stringify(
                evalRes.metrics.toners
                  .filter((t) => t && t.name)
                  .slice(0, 8)
                  .map((t) => ({ name: t.name, color: t.color || 'black', level_pct: t.level_pct ?? null }))
              )
            : null;
        const pageCountVal =
          evalRes.metrics.page_count !== undefined && evalRes.metrics.page_count !== null
            ? Number(evalRes.metrics.page_count)
            : null;
        const pageCountMonoVal =
          evalRes.metrics.page_count_mono !== undefined && evalRes.metrics.page_count_mono !== null
            ? Number(evalRes.metrics.page_count_mono)
            : null;
        const pageCountColorVal =
          evalRes.metrics.page_count_color !== undefined && evalRes.metrics.page_count_color !== null
            ? Number(evalRes.metrics.page_count_color)
            : null;

        try {
          await this.pool.execute(
            `INSERT INTO network_device_snapshots
               (device_id, health_status, latency_ms, min_toner_pct, ports_up, ports_total, battery_pct, page_count, page_count_mono, page_count_color, toners_json)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              devId,
              evalRes.health_status,
              evalRes.latency_ms,
              evalRes.metrics.min_toner_pct,
              evalRes.metrics.ports_up,
              evalRes.metrics.ports_total,
              evalRes.metrics.battery_pct,
              pageCountVal,
              pageCountMonoVal,
              pageCountColorVal,
              leanToners,
            ]
          );
        } catch (snapErr) {
          if (snapErr?.code === 'ER_BAD_FIELD_ERROR') {
            await this.pool.execute(
              `INSERT INTO network_device_snapshots
                 (device_id, health_status, latency_ms, min_toner_pct, ports_up, ports_total, battery_pct, page_count)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                devId,
                evalRes.health_status,
                evalRes.latency_ms,
                evalRes.metrics.min_toner_pct,
                evalRes.metrics.ports_up,
                evalRes.metrics.ports_total,
                evalRes.metrics.battery_pct,
                pageCountVal,
              ]
            );
          } else {
            throw snapErr;
          }
        }

        // Retenção enxuta (7 dias) executada esporadicamente sem sobrecarregar escrita
        if (Math.random() < 0.05) {
          this.pool
            .execute(
              'DELETE FROM network_device_snapshots WHERE recorded_at < (NOW() - INTERVAL 7 DAY)'
            )
            .catch(() => {});
        }
      } else {
        const idx = this.networkDevices.findIndex((d) => Number(d.id) === devId);
        if (idx >= 0) {
          this.networkDevices[idx] = {
            ...this.networkDevices[idx],
            ip_address: nextIp,
            management_url: nextMgmtUrl,
            health_status: evalRes.health_status,
            status_reason: evalRes.status_reason,
            latency_ms: evalRes.latency_ms,
            packet_loss_pct: evalRes.packet_loss_pct,
            consecutive_failures: evalRes.consecutive_failures,
            uptime_seconds: evalRes.uptime_seconds,
            sys_name: nextSysName,
            sys_descr: nextSysDescr,
            mac_address: nextMac,
            vendor: nextVendor,
            model: nextModel,
            metrics_json: evalRes.metrics,
            last_probe_machine_id: Number(probeMachine.id),
            last_checked_at: nowIso,
            last_online_at: evalRes.reachable ? nowIso : this.networkDevices[idx].last_online_at,
            updated_at: nowIso,
          };
        }

        this.networkDeviceSnapshots.push({
          id: this.nextNetworkSnapshotId++,
          device_id: devId,
          health_status: evalRes.health_status,
          latency_ms: evalRes.latency_ms,
          min_toner_pct: evalRes.metrics.min_toner_pct,
          ports_up: evalRes.metrics.ports_up,
          ports_total: evalRes.metrics.ports_total,
          battery_pct: evalRes.metrics.battery_pct,
          page_count:
            evalRes.metrics.page_count !== undefined && evalRes.metrics.page_count !== null
              ? Number(evalRes.metrics.page_count)
              : null,
          page_count_mono:
            evalRes.metrics.page_count_mono !== undefined && evalRes.metrics.page_count_mono !== null
              ? Number(evalRes.metrics.page_count_mono)
              : null,
          page_count_color:
            evalRes.metrics.page_count_color !== undefined && evalRes.metrics.page_count_color !== null
              ? Number(evalRes.metrics.page_count_color)
              : null,
          toners_json:
            rawDev.device_type === 'PRINTER' && Array.isArray(evalRes.metrics.toners) && evalRes.metrics.toners.length > 0
              ? evalRes.metrics.toners
                  .filter((t) => t && t.name)
                  .slice(0, 8)
                  .map((t) => ({ name: t.name, color: t.color || 'black', level_pct: t.level_pct ?? null }))
              : null,
          recorded_at: nowIso,
        });
        if (this.networkDeviceSnapshots.length > 2000) {
          this.networkDeviceSnapshots.splice(0, this.networkDeviceSnapshots.length - 1500);
        }
      }

      // Ciclo #105/#106: persiste contador diário SNMP (total, P&B, cor) e snapshot de toner para previsão
      if (
        rawDev.device_type === 'PRINTER' &&
        (Number(evalRes.metrics?.page_count || 0) > 0 ||
          Number(evalRes.metrics?.page_count_mono || 0) > 0 ||
          Number(evalRes.metrics?.page_count_color || 0) > 0 ||
          (evalRes.metrics?.min_toner_pct !== null && evalRes.metrics?.min_toner_pct !== undefined))
      ) {
        try {
          await this.upsertPrinterDailyCounter(
            devId,
            Number(rawDev.unit_id),
            {
              pageCount: evalRes.metrics.page_count,
              pageCountMono: evalRes.metrics.page_count_mono,
              pageCountColor: evalRes.metrics.page_count_color,
              minTonerPct: evalRes.metrics.min_toner_pct,
              toners: evalRes.metrics.toners,
            },
            new Date(nowIso)
          );
        } catch {
          // Falha no rollup diário não interrompe a sondagem da impressora
        }
      }

      if (nextIp && nextIp !== rawDev.ip_address && rawDev.device_type === 'PRINTER' && Number(rawDev.sync_approved_printer)) {
        try {
          await this.upsertApprovedPrinterFromDevice({
            unit_id: rawDev.unit_id,
            name: String(rawDev.name).slice(0, 64),
            ip_address: nextIp,
            model: nextModel ? String(nextModel).slice(0, 80) : null,
          });
        } catch {}
      }

      const freshDev = sanitizeNetworkDevice(await this.findNetworkDeviceByIdRaw(devId));
      updatedDevices.push(freshDev);

      const activeTypes = new Set(evalRes.alertsToOpen.map((a) => a.alert_type));
      // Se 1ª falha (histerese), preserva eventual alerta OFFLINE anterior até confirmar
      if (!evalRes.reachable && evalRes.consecutive_failures === 1) {
        activeTypes.add('OFFLINE');
      }
      // Ciclo #106: preserva alertas de troca prematura de toner até revisão/resolução explícita pelo gestor
      activeTypes.add('TONER_PREMATURE_SWAP');

      for (const alertDef of evalRes.alertsToOpen) {
        const upRes = await this.upsertOpenNetworkAlert(freshDev, alertDef);
        if (upRes.isNew && upRes.alert) {
          openedAlerts.push({ alert: upRes.alert, device: freshDev });
        }
      }

      // Alertas de ativos de rede não são auto-resolvidos: permanecem até confirmação do operador.
    }

    if (updatedDevices.length > 0 && probeMachine?.unit_id) {
      this._invalidateUnitProbeBundleCache(probeMachine.unit_id);
    }
    return { updatedDevices, openedAlerts, resolvedAlerts, ipChanges };
  }

  async recordUnitNetworkDiscovery(probeMachine, rawDevices = []) {
    const uid = Number(probeMachine.unit_id);
    const sanitized = (Array.isArray(rawDevices) ? rawDevices : [])
      .slice(0, 128)
      .map(sanitizeDiscoveredDevice)
      .filter(Boolean);

    if (this.mode === 'mysql') {
      for (const d of sanitized) {
        await this.pool.execute(
          `INSERT INTO network_discovered_devices
             (unit_id, ip_address, mac_address, suggested_type, hostname_hint, vendor, model,
              open_ports_json, snmp_responsive, discovered_by_machine_id, last_seen_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
           ON DUPLICATE KEY UPDATE
             mac_address = COALESCE(VALUES(mac_address), mac_address),
             suggested_type = VALUES(suggested_type),
             hostname_hint = COALESCE(VALUES(hostname_hint), hostname_hint),
             vendor = COALESCE(VALUES(vendor), vendor),
             model = COALESCE(VALUES(model), model),
             open_ports_json = VALUES(open_ports_json),
             snmp_responsive = VALUES(snmp_responsive),
             discovered_by_machine_id = VALUES(discovered_by_machine_id),
             last_seen_at = NOW()`,
          [
            uid,
            d.ip_address,
            d.mac_address,
            d.suggested_type,
            d.hostname_hint,
            d.vendor,
            d.model,
            JSON.stringify(d.open_ports || []),
            d.snmp_responsive,
            Number(probeMachine.id),
          ]
        );
      }
    } else {
      const nowIso = new Date().toISOString();
      for (const d of sanitized) {
        const idx = this.networkDiscoveredDevices.findIndex(
          (x) => Number(x.unit_id) === uid && x.ip_address === d.ip_address
        );
        const rec = {
          id: idx >= 0 ? this.networkDiscoveredDevices[idx].id : this.nextNetworkDiscoveredId++,
          unit_id: uid,
          ...d,
          open_ports_json: d.open_ports,
          discovered_by_machine_id: Number(probeMachine.id),
          last_seen_at: nowIso,
        };
        if (idx >= 0) this.networkDiscoveredDevices[idx] = rec;
        else this.networkDiscoveredDevices.push(rec);
      }
    }

    // Sincroniza impressoras descobertas com o catálogo legado discovered_printers
    const printersOnly = sanitized.filter((d) => d.suggested_type === 'PRINTER');
    if (printersOnly.length > 0 && typeof this.upsertDiscoveredPrinters === 'function') {
      try {
        await this.upsertDiscoveredPrinters(
          probeMachine.id,
          uid,
          printersOnly.map((p) => ({
            ip_address: p.ip_address,
            name: (p.hostname_hint || p.model || `Impressora ${p.ip_address}`).slice(0, 64),
            model: p.model || p.vendor || null,
            port: p.open_ports?.[0] || 9100,
            source: 'NETWORK',
          }))
        );
      } catch {
        // Nunca bloqueia discovery se sincronização legada falhar
      }
    }

    // Se algum ativo monitorado mudou de IP no DHCP (mesmo MAC ou hostname), atualiza automaticamente!
    try {
      const existingMon = await this.listNetworkDevices({ unitId: uid });
      for (const d of sanitized) {
        const matched = existingMon.devices.find(
          (m) =>
            (d.mac_address && m.mac_address && m.mac_address.toUpperCase() === d.mac_address.toUpperCase()) ||
            (d.hostname_hint && m.hostname && hostnameMatches(d.hostname_hint, m.hostname))
        );
        if (matched && d.ip_address && matched.ip_address !== d.ip_address) {
          const ipInUse = existingMon.devices.some(
            (other) => other.id !== matched.id && other.ip_address === d.ip_address
          );
          if (!ipInUse) {
            await this.updateNetworkDevice(matched.id, { ip_address: d.ip_address });
            matched.ip_address = d.ip_address;
          }
        }
      }
    } catch {}

    return this.listDiscoveredNetworkDevices(uid);
  }

  async listDiscoveredNetworkDevices(unitId) {
    const uid = Number(unitId);
    const monitored = await this.listNetworkDevices({ unitId: uid });
    const monitoredByIp = new Map(
      monitored.devices.filter((d) => d.ip_address).map((d) => [d.ip_address, d])
    );
    const monitoredByMac = new Map(
      monitored.devices
        .filter((d) => d.mac_address)
        .map((d) => [d.mac_address.toUpperCase(), d])
    );

    let rows = [];
    if (this.mode === 'mysql') {
      try {
        const [r] = await this.pool.execute(
          `SELECT nd.*, m.hostname AS discovered_by_hostname
             FROM network_discovered_devices nd
             LEFT JOIN machines m ON m.id = nd.discovered_by_machine_id
            WHERE nd.unit_id = ?
            ORDER BY nd.last_seen_at DESC, nd.ip_address ASC`,
          [uid]
        );
        rows = r;
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
    } else {
      rows = this.networkDiscoveredDevices
        .filter((x) => Number(x.unit_id) === uid)
        .map((x) => {
          const pm = this.machines.find((m) => Number(m.id) === Number(x.discovered_by_machine_id));
          return {
            ...x,
            discovered_by_hostname: pm?.hostname || null,
          };
        })
        .sort((a, b) => new Date(b.last_seen_at) - new Date(a.last_seen_at));
    }

    return rows.map((row) => {
      const mon =
        monitoredByIp.get(row.ip_address) ||
        (row.mac_address ? monitoredByMac.get(String(row.mac_address).toUpperCase()) : null) ||
        (row.hostname_hint
          ? monitored.devices.find((m) => hostnameMatches(m.hostname, row.hostname_hint))
          : null) ||
        null;
      return {
        id: Number(row.id),
        unit_id: Number(row.unit_id),
        ip_address: row.ip_address,
        mac_address: row.mac_address || null,
        suggested_type: row.suggested_type || 'OTHER',
        hostname_hint: row.hostname_hint || null,
        vendor: row.vendor || null,
        model: row.model || null,
        open_ports: parseJsonSafe(row.open_ports_json, row.open_ports || []),
        snmp_responsive: Boolean(Number(row.snmp_responsive || 0)),
        discovered_by_machine_id: row.discovered_by_machine_id ? Number(row.discovered_by_machine_id) : null,
        discovered_by_hostname: row.discovered_by_hostname || null,
        last_seen_at: row.last_seen_at,
        already_monitored: Boolean(mon),
        monitored_device_id: mon ? mon.id : null,
      };
    });
  }

  async listNetworkDeviceAlerts({ unitId = null, deviceId = null, status = null, limit = 50 } = {}) {
    const safeLimit = Math.min(200, Math.max(1, Number(limit) || 50));
    if (this.mode === 'mysql') {
      try {
        const where = [];
        const params = [];
        if (unitId) {
          where.push('a.unit_id = ?');
          params.push(Number(unitId));
        }
        if (deviceId) {
          where.push('a.device_id = ?');
          params.push(Number(deviceId));
        }
        if (status && status !== 'ALL') {
          if (status === 'ACTIVE') {
            where.push(`a.status IN ('OPEN', 'ACKNOWLEDGED')`);
          } else {
            where.push('a.status = ?');
            params.push(String(status).toUpperCase());
          }
        }
        params.push(safeLimit);
        const [rows] = await this.pool.query(
          `SELECT a.*,
                  nd.name AS device_name,
                  nd.device_type,
                  nd.ip_address AS device_ip,
                  u.name AS unit_name,
                  s.name AS sector_name
             FROM network_device_alerts a
             JOIN network_devices nd ON nd.id = a.device_id
             JOIN health_units u ON u.id = a.unit_id
             LEFT JOIN sectors s ON s.id = nd.sector_id
             ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
            ORDER BY a.opened_at DESC, a.id DESC
            LIMIT ?`,
          params
        );
        return rows;
      } catch (err) {
        if (err?.code === 'ER_NO_SUCH_TABLE') return [];
        throw err;
      }
    }

    return this.networkDeviceAlerts
      .filter((a) => {
        if (unitId && Number(a.unit_id) !== Number(unitId)) return false;
        if (deviceId && Number(a.device_id) !== Number(deviceId)) return false;
        if (status && status !== 'ALL') {
          if (status === 'ACTIVE') {
            if (a.status !== 'OPEN' && a.status !== 'ACKNOWLEDGED') return false;
          } else if (a.status !== String(status).toUpperCase()) {
            return false;
          }
        }
        return true;
      })
      .slice(0, safeLimit)
      .map((a) => {
        const d = this.networkDevices.find((x) => Number(x.id) === Number(a.device_id));
        const u = this.units.find((x) => Number(x.id) === Number(a.unit_id));
        const s = this.sectors.find((x) => Number(x.id) === Number(d?.sector_id));
        return {
          ...a,
          device_name: d?.name || 'Ativo de Rede',
          device_type: d?.device_type || 'OTHER',
          device_ip: d?.ip_address || '',
          unit_name: u?.name || 'Unidade',
          sector_name: s?.name || null,
        };
      });
  }

  async acknowledgeNetworkDeviceAlert(alertId, userName) {
    const id = Number(alertId);
    const ackBy = String(userName || 'Operador').trim().slice(0, 120);
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute('SELECT * FROM network_device_alerts WHERE id = ? LIMIT 1', [
        id,
      ]);
      if (!rows[0]) return null;
      await this.pool.execute(
        `UPDATE network_device_alerts
            SET status = 'ACKNOWLEDGED', acknowledged_at = NOW(), acknowledged_by = ?
          WHERE id = ? AND status = 'OPEN'`,
        [ackBy, id]
      );
      const [updated] = await this.pool.execute('SELECT * FROM network_device_alerts WHERE id = ?', [id]);
      return updated[0];
    }

    const found = this.networkDeviceAlerts.find((a) => Number(a.id) === id);
    if (!found) return null;
    if (found.status === 'OPEN') {
      found.status = 'ACKNOWLEDGED';
      found.acknowledged_at = new Date().toISOString();
      found.acknowledged_by = ackBy;
    }
    return { ...found };
  }

  async resolveNetworkDeviceAlertById(alertId, resolvedBy = null) {
    const id = Number(alertId);
    if (!Number.isInteger(id) || id <= 0) return null;
    const ackBy = String(resolvedBy || 'Operador').trim().slice(0, 120);

    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute('SELECT * FROM network_device_alerts WHERE id = ? LIMIT 1', [
        id,
      ]);
      if (!rows[0]) return null;
      if (rows[0].status !== 'RESOLVED') {
        await this.pool.execute(
          `UPDATE network_device_alerts
              SET status = 'RESOLVED',
                  resolved_at = NOW(),
                  acknowledged_at = COALESCE(acknowledged_at, NOW()),
                  acknowledged_by = COALESCE(acknowledged_by, ?)
            WHERE id = ?`,
          [ackBy, id]
        );
      }
      const [updated] = await this.pool.execute(
        `SELECT a.*,
                nd.name AS device_name,
                nd.device_type,
                nd.ip_address AS device_ip,
                u.name AS unit_name,
                s.name AS sector_name
           FROM network_device_alerts a
           JOIN network_devices nd ON nd.id = a.device_id
           JOIN health_units u ON u.id = a.unit_id
           LEFT JOIN sectors s ON s.id = nd.sector_id
          WHERE a.id = ? LIMIT 1`,
        [id]
      );
      return updated[0] || null;
    }

    const found = this.networkDeviceAlerts.find((a) => Number(a.id) === id);
    if (!found) return null;
    const nowIso = new Date().toISOString();
    if (found.status !== 'RESOLVED') {
      found.status = 'RESOLVED';
      found.resolved_at = nowIso;
      if (!found.acknowledged_at) found.acknowledged_at = nowIso;
      if (!found.acknowledged_by) found.acknowledged_by = ackBy;
    }
    const d = this.networkDevices.find((x) => Number(x.id) === Number(found.device_id));
    const u = this.units.find((x) => Number(x.id) === Number(found.unit_id));
    const s = this.sectors.find((x) => Number(x.id) === Number(d?.sector_id));
    return {
      ...found,
      device_name: d?.name || 'Ativo de Rede',
      device_type: d?.device_type || 'OTHER',
      device_ip: d?.ip_address || '',
      unit_name: u?.name || 'Unidade',
      sector_name: s?.name || null,
    };
  }

  async resolveOpenNetworkAlertsForDeviceManual(deviceId, resolvedBy = null) {
    const devId = Number(deviceId);
    if (!Number.isInteger(devId) || devId <= 0) return [];
    const ackBy = String(resolvedBy || 'Operador').trim().slice(0, 120);

    if (this.mode === 'mysql') {
      const [openRows] = await this.pool.execute(
        `SELECT id FROM network_device_alerts WHERE device_id = ? AND status IN ('OPEN', 'ACKNOWLEDGED')`,
        [devId]
      );
      if (openRows.length === 0) return [];
      const ids = openRows.map((r) => Number(r.id));
      await this.pool.execute(
        `UPDATE network_device_alerts
            SET status = 'RESOLVED',
                resolved_at = NOW(),
                acknowledged_at = COALESCE(acknowledged_at, NOW()),
                acknowledged_by = COALESCE(acknowledged_by, ?)
          WHERE device_id = ? AND status IN ('OPEN', 'ACKNOWLEDGED')`,
        [ackBy, devId]
      );
      const placeholders = ids.map(() => '?').join(',');
      const [updated] = await this.pool.execute(
        `SELECT a.*,
                nd.name AS device_name,
                nd.device_type,
                nd.ip_address AS device_ip,
                u.name AS unit_name,
                s.name AS sector_name
           FROM network_device_alerts a
           JOIN network_devices nd ON nd.id = a.device_id
           JOIN health_units u ON u.id = a.unit_id
           LEFT JOIN sectors s ON s.id = nd.sector_id
          WHERE a.id IN (${placeholders})`,
        ids
      );
      return updated;
    }

    const nowIso = new Date().toISOString();
    const resolved = [];
    for (const a of this.networkDeviceAlerts) {
      if (Number(a.device_id) === devId && (a.status === 'OPEN' || a.status === 'ACKNOWLEDGED')) {
        a.status = 'RESOLVED';
        a.resolved_at = nowIso;
        if (!a.acknowledged_at) a.acknowledged_at = nowIso;
        if (!a.acknowledged_by) a.acknowledged_by = ackBy;
        const d = this.networkDevices.find((x) => Number(x.id) === Number(a.device_id));
        const u = this.units.find((x) => Number(x.id) === Number(a.unit_id));
        const s = this.sectors.find((x) => Number(x.id) === Number(d?.sector_id));
        resolved.push({
          ...a,
          device_name: d?.name || 'Ativo de Rede',
          device_type: d?.device_type || 'OTHER',
          device_ip: d?.ip_address || '',
          unit_name: u?.name || 'Unidade',
          sector_name: s?.name || null,
        });
      }
    }
    return resolved;
  }

  // =========================================================================
  // Ciclo #72.1: Auditoria de Impressões (Por Quem / Páginas) & Fila ao Vivo
  // =========================================================================

  async isHostnameUniqueInUnit(unitId, deviceId, host) {
    const cleanHost = String(host || '').trim();
    if (!cleanHost) return false;
    if (this.mode === 'mysql') {
      try {
        const [[row]] = await this.pool.execute(
          `SELECT COUNT(*) AS cnt
             FROM network_devices
            WHERE unit_id = ?
              AND id <> ?
              AND (LOWER(COALESCE(hostname, '')) = LOWER(?) OR LOWER(COALESCE(sys_name, '')) = LOWER(?))`,
          [Number(unitId), Number(deviceId || 0), cleanHost, cleanHost]
        );
        return Number(row?.cnt || 0) === 0;
      } catch (err) {
        if (err?.code === 'ER_NO_SUCH_TABLE') return true;
        throw err;
      }
    }
    return !this.networkDevices.some(
      (d) =>
        Number(d.unit_id) === Number(unitId) &&
        Number(d.id) !== Number(deviceId || 0) &&
        (hostnameMatches(d.hostname, cleanHost) || hostnameMatches(d.sys_name, cleanHost))
    );
  }

  async getPrinterQuickStats(device) {
    const devId = Number(device?.id || 0);
    const uid = Number(device?.unit_id || 0);
    const ip = String(device?.ip_address || '').trim();
    const host = String(device?.hostname || device?.sys_name || '').trim();
    if (!uid || (!devId && !ip && !host)) return { queue_count: 0, pages_today: 0 };
    const uniqueHost = host && (await this.isHostnameUniqueInUnit(uid, devId, host)) ? host : '';

    if (this.mode === 'mysql') {
      try {
        const [[qRow]] = await this.pool.execute(
          `SELECT COUNT(*) AS cnt
             FROM network_print_queue
            WHERE unit_id = ?
              AND updated_at >= (NOW() - INTERVAL 5 MINUTE)
              AND (
                device_id = ?
                OR (
                  device_id IS NULL
                  AND (
                    (? <> '' AND printer_ip = ?)
                    OR (? <> '' AND LOWER(printer_hostname) = LOWER(?))
                  )
                )
              )`,
          [uid, devId, ip, ip, uniqueHost, uniqueHost]
        );
        const [[pRow]] = await this.pool.execute(
          `SELECT COALESCE(SUM(pages), 0) AS pages
             FROM network_print_jobs
            WHERE unit_id = ?
              AND status = 'COMPLETED'
              AND DATE(printed_at) = CURDATE()
              AND (
                device_id = ?
                OR (
                  device_id IS NULL
                  AND (
                    (? <> '' AND printer_ip = ?)
                    OR (? <> '' AND LOWER(printer_hostname) = LOWER(?))
                  )
                )
              )`,
          [uid, devId, ip, ip, uniqueHost, uniqueHost]
        );
        return {
          queue_count: Number(qRow?.cnt || 0),
          pages_today: Number(pRow?.pages || 0),
        };
      } catch (err) {
        if (err?.code === 'ER_NO_SUCH_TABLE') return { queue_count: 0, pages_today: 0 };
        throw err;
      }
    }

    const matchesDev = (row) => {
      if (Number(row.unit_id) !== uid) return false;
      if (row.device_id != null) return Number(row.device_id) === devId;
      return Boolean(
        (ip && row.printer_ip === ip) ||
        (uniqueHost && hostnameMatches(row.printer_hostname, uniqueHost))
      );
    };

    const cutoffQueueMs = Date.now() - 5 * 60 * 1000;
    const todayStr = new Date().toISOString().slice(0, 10);
    const queueCount = this.networkPrintQueue.filter(
      (q) => matchesDev(q) && new Date(q.updated_at).getTime() >= cutoffQueueMs
    ).length;
    const pagesToday = this.networkPrintJobs
      .filter(
        (j) =>
          matchesDev(j) &&
          j.status === 'COMPLETED' &&
          String(j.printed_at || '').slice(0, 10) === todayStr
      )
      .reduce((acc, j) => acc + Number(j.pages || 0), 0);

    return { queue_count: queueCount, pages_today: pagesToday };
  }

  async recordAgentPrintAuditReport(machine, payload = {}) {
    const uid = Number(machine.unit_id);
    const mid = Number(machine.id);
    const hostname = String(machine.hostname || 'Estação').slice(0, 80);

    const rawJobs = Array.isArray(payload.jobs) ? payload.jobs.slice(0, 100) : [];
    const rawQueue = Array.isArray(payload.queue) ? payload.queue.slice(0, 60) : [];

    const jobs = rawJobs.map(sanitizePrintJobEntry).filter(Boolean);
    const queue = rawQueue.map(sanitizePrintQueueEntry).filter(Boolean);

    await this.ensureDismissedPrintQueueLoaded();
    const reportedKeys = new Set(
      queue.map((q) => this.makePrintQueueDismissKey(mid, q.spooler_job_id, q))
    );
    await this.cleanupClearedPrintQueueDismissals(mid, reportedKeys);
    const activeQueue = queue.filter((q) => !this.isPrintQueueDismissed(mid, q));

    // Mapeia IPs e Hostnames -> device_id na unidade (compatível com DHCP + hostport)
    let unitDevices = [];
    if (this.mode === 'mysql') {
      try {
        const [dRows] = await this.pool.execute(
          'SELECT id, device_type, ip_address, hostname, sys_name, mac_address, name, model FROM network_devices WHERE unit_id = ?',
          [uid]
        );
        unitDevices = dRows;
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
    } else {
      unitDevices = this.networkDevices.filter((d) => Number(d.unit_id) === uid);
    }

    const normMacHex = (v) => String(v || '').replace(/[^a-fA-F0-9]/g, '').toUpperCase();
    const normPrinterTokens = (v) =>
      String(v || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

    const resolveDeviceId = (ipAddr, prnHost, prnMac = null, prnName = null) => {
      if (ipAddr) {
        const byIp = unitDevices.find((d) => d.ip_address === ipAddr);
        if (byIp) return Number(byIp.id);
        // Ciclo #106.3: IP explícito que não bate com nenhuma impressora da unidade não pode cair em match por nome
        return null;
      }
      const targetMacHex = normMacHex(prnMac);
      if (targetMacHex.length === 12) {
        const byMac = unitDevices.find((d) => normMacHex(d.mac_address) === targetMacHex);
        if (byMac) return Number(byMac.id);
        // Ciclo #106.3: MAC explícito divergente nunca deve colidir por nome com outro equipamento
        return null;
      }
      if (prnHost) {
        const hostMatches = unitDevices.filter(
          (d) => hostnameMatches(d.hostname, prnHost) || hostnameMatches(d.sys_name, prnHost)
        );
        if (hostMatches.length === 1) return Number(hostMatches[0].id);
      }
      const targetName = normPrinterTokens(prnName);
      if (targetName.length >= 5) {
        const printersOnly = unitDevices.filter(
          (d) => !d.device_type || String(d.device_type).toUpperCase() === 'PRINTER'
        );
        const exactNameMatches = printersOnly.filter(
          (d) => normPrinterTokens(d.name) === targetName
        );
        const isAmbiguousGenericModelName = (cand) =>
          printersOnly.some((other) => {
            if (Number(other.id) === Number(cand.id)) return false;
            const otherModel = normPrinterTokens(other.model);
            const otherName = normPrinterTokens(other.name);
            return (
              (otherModel.length >= 5 && (otherModel === targetName || otherModel.includes(targetName))) ||
              (otherName.length >= 5 && otherName.startsWith(`${targetName} `))
            );
          });
        const isAmbiguousFuzzyCandidate = (cand) => {
          const candName = normPrinterTokens(cand.name);
          const candModel = normPrinterTokens(cand.model);
          return printersOnly.some((other) => {
            if (Number(other.id) === Number(cand.id)) return false;
            const otherModel = normPrinterTokens(other.model);
            const otherName = normPrinterTokens(other.name);
            return (
              (otherModel.length >= 5 &&
                (otherModel === targetName ||
                  otherModel.includes(targetName) ||
                  targetName.includes(otherModel) ||
                  (candModel.length >= 5 && otherModel === candModel) ||
                  (candName.length >= 5 && otherModel.includes(candName)))) ||
              (otherName.length >= 5 &&
                (otherName.startsWith(`${targetName} `) ||
                  targetName.startsWith(`${otherName} `) ||
                  (candName.length >= 5 && otherName.startsWith(`${candName} `))))
            );
          });
        };
        if (exactNameMatches.length === 1) {
          const cand = exactNameMatches[0];
          // Ciclo #106.3: evita atribuir nome genérico do modelo (ex.: "iR1643i II") quando há outras impressoras do mesmo modelo na unidade
          if (!isAmbiguousGenericModelName(cand)) return Number(cand.id);
          return null;
        }
        const nameMatches = printersOnly.filter((d) => {
          const candName = normPrinterTokens(d.name);
          const candModel = normPrinterTokens(d.model);
          return (
            (candModel.length >= 5 && (targetName.includes(candModel) || candModel.includes(targetName))) ||
            (candName.length >= 5 && (targetName.includes(candName) || candName.includes(targetName)))
          );
        });
        if (nameMatches.length === 1) {
          const cand = nameMatches[0];
          if (!isAmbiguousFuzzyCandidate(cand)) return Number(cand.id);
          return null;
        }
      }
      return null;
    };

    let insertedJobs = 0;
    const touchedDeviceIds = new Set();

    if (this.mode === 'mysql') {
      try {
        for (const j of jobs) {
          const devId = resolveDeviceId(j.printer_ip, j.printer_hostname, j.printer_mac, j.printer_name);
          const matchedDev = devId ? unitDevices.find((d) => Number(d.id) === devId) : null;
          const storedIp = j.printer_ip || matchedDev?.ip_address || null;
          const storedHost = j.printer_hostname || matchedDev?.hostname || matchedDev?.sys_name || null;
          if (devId) touchedDeviceIds.add(devId);
          const [res] = await this.pool.execute(
            `INSERT IGNORE INTO network_print_jobs
               (unit_id, device_id, machine_id, printer_ip, printer_hostname, printer_name, user_name, machine_hostname,
                event_record_id, pages, copies, size_bytes, status, error_message, printed_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              uid,
              devId,
              mid,
              storedIp,
              storedHost,
              j.printer_name,
              j.user_name,
              hostname,
              j.event_record_id,
              j.pages,
              j.copies,
              j.size_bytes,
              j.status,
              j.error_message,
              toMysqlDatetime(j.printed_at),
            ]
          );
          if (Number(res?.affectedRows || 0) > 0) insertedJobs += 1;
        }

        // Atualiza fila ao vivo desta estação (substituição limpa para refletir conclusão/remoção)
        await this.pool.execute('DELETE FROM network_print_queue WHERE machine_id = ?', [mid]);
        for (const q of activeQueue) {
          const devId = resolveDeviceId(q.printer_ip, q.printer_hostname, q.printer_mac, q.printer_name);
          const matchedDev = devId ? unitDevices.find((d) => Number(d.id) === devId) : null;
          const storedIp = q.printer_ip || matchedDev?.ip_address || null;
          const storedHost = q.printer_hostname || matchedDev?.hostname || matchedDev?.sys_name || null;
          if (devId) touchedDeviceIds.add(devId);
          await this.pool.execute(
            `INSERT INTO network_print_queue
               (unit_id, device_id, machine_id, printer_ip, printer_hostname, printer_name, spooler_job_id,
                user_name, machine_hostname, pages_total, pages_printed, job_status, is_error, submitted_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              uid,
              devId,
              mid,
              storedIp,
              storedHost,
              q.printer_name,
              q.spooler_job_id,
              q.user_name,
              hostname,
              q.pages_total,
              q.pages_printed,
              q.job_status,
              q.is_error,
              toMysqlDatetime(q.submitted_at),
            ]
          );
        }
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
    } else {
      for (const j of jobs) {
        const devId = resolveDeviceId(j.printer_ip, j.printer_hostname, j.printer_mac, j.printer_name);
        const matchedDev = devId ? unitDevices.find((d) => Number(d.id) === devId) : null;
        if (devId) touchedDeviceIds.add(devId);
        const dup =
          j.event_record_id > 0 &&
          this.networkPrintJobs.some(
            (x) => Number(x.machine_id) === mid && Number(x.event_record_id) === j.event_record_id
          );
        if (dup) continue;
        this.networkPrintJobs.unshift({
          id: this.nextPrintJobId++,
          unit_id: uid,
          device_id: devId,
          machine_id: mid,
          machine_hostname: hostname,
          ...j,
          printer_ip: j.printer_ip || matchedDev?.ip_address || null,
          printer_hostname: j.printer_hostname || matchedDev?.hostname || matchedDev?.sys_name || null,
          created_at: new Date().toISOString(),
        });
        insertedJobs += 1;
      }
      if (this.networkPrintJobs.length > 5000) {
        this.networkPrintJobs.length = 4000;
      }

      const nowIso = new Date().toISOString();
      this.networkPrintQueue = this.networkPrintQueue.filter((q) => Number(q.machine_id) !== mid);
      for (const q of activeQueue) {
        const devId = resolveDeviceId(q.printer_ip, q.printer_hostname, q.printer_mac, q.printer_name);
        const matchedDev = devId ? unitDevices.find((d) => Number(d.id) === devId) : null;
        if (devId) touchedDeviceIds.add(devId);
        this.networkPrintQueue.push({
          id: this.nextPrintQueueId++,
          unit_id: uid,
          device_id: devId,
          machine_id: mid,
          machine_hostname: hostname,
          ...q,
          printer_ip: q.printer_ip || matchedDev?.ip_address || null,
          printer_hostname: q.printer_hostname || matchedDev?.hostname || matchedDev?.sys_name || null,
          updated_at: nowIso,
        });
      }
    }

    return {
      inserted_jobs: insertedJobs,
      queue_count: activeQueue.length,
      touched_device_ids: [...touchedDeviceIds],
    };
  }

  getPrintQueuePrinterKey(entry) {
    return String(entry?.printer_ip || entry?.printer_hostname || entry?.printer_name || '')
      .trim()
      .toLowerCase()
      .slice(0, 120);
  }

  makePrintQueueDismissKey(machineId, spoolerJobId, entryOrKey) {
    const mid = Number(machineId || 0);
    const jid = Math.max(0, Math.round(Number(spoolerJobId || 0)));
    const pKey =
      typeof entryOrKey === 'string'
        ? entryOrKey.trim().toLowerCase().slice(0, 120)
        : this.getPrintQueuePrinterKey(entryOrKey);
    return `${mid}|${jid}|${pKey}`;
  }

  async ensureDismissedPrintQueueLoaded() {
    if (!(this.dismissedPrintQueueKeys instanceof Map)) {
      this.dismissedPrintQueueKeys = new Map();
    }
    if (this.mode !== 'mysql' || this.dismissedPrintQueueLoaded) return;
    this.dismissedPrintQueueLoaded = true;
    try {
      const [rows] = await this.pool.execute(
        `SELECT machine_id, spooler_job_id, printer_key, dismissed_at
           FROM network_print_queue_dismissals
          WHERE dismissed_at >= (NOW() - INTERVAL 7 DAY)`
      );
      for (const r of rows) {
        const key = this.makePrintQueueDismissKey(r.machine_id, r.spooler_job_id, r.printer_key);
        const ts = r.dismissed_at ? new Date(r.dismissed_at).getTime() : Date.now();
        this.dismissedPrintQueueKeys.set(key, Number.isFinite(ts) ? ts : Date.now());
      }
    } catch (err) {
      if (err?.code !== 'ER_NO_SUCH_TABLE') {
        this.dismissedPrintQueueLoaded = false;
      }
    }
  }

  isPrintQueueDismissed(machineId, entry) {
    if (!(this.dismissedPrintQueueKeys instanceof Map)) return false;
    const key = this.makePrintQueueDismissKey(machineId, entry?.spooler_job_id, entry);
    const ts = this.dismissedPrintQueueKeys.get(key);
    if (!ts) return false;
    const ttlMs = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - ts > ttlMs) {
      this.dismissedPrintQueueKeys.delete(key);
      return false;
    }
    return true;
  }

  async registerPrintQueueDismissal(row) {
    if (!row || !row.machine_id) return;
    await this.ensureDismissedPrintQueueLoaded();
    const mid = Number(row.machine_id);
    const jid = Math.max(0, Math.round(Number(row.spooler_job_id || 0)));
    const pKey = this.getPrintQueuePrinterKey(row);
    const key = this.makePrintQueueDismissKey(mid, jid, pKey);
    this.dismissedPrintQueueKeys.set(key, Date.now());
    if (this.mode === 'mysql') {
      try {
        await this.pool.execute(
          `INSERT INTO network_print_queue_dismissals (machine_id, spooler_job_id, printer_key, dismissed_at)
           VALUES (?, ?, ?, NOW())
           ON DUPLICATE KEY UPDATE dismissed_at = NOW()`,
          [mid, jid, pKey]
        );
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
    }
  }

  async cleanupClearedPrintQueueDismissals(machineId, reportedKeysSet) {
    if (!(this.dismissedPrintQueueKeys instanceof Map) || this.dismissedPrintQueueKeys.size === 0) return;
    const prefix = `${Number(machineId)}|`;
    const toDelete = [];
    for (const key of this.dismissedPrintQueueKeys.keys()) {
      if (!key.startsWith(prefix)) continue;
      if (!reportedKeysSet.has(key)) {
        toDelete.push(key);
      }
    }
    for (const key of toDelete) {
      this.dismissedPrintQueueKeys.delete(key);
      if (this.mode === 'mysql') {
        const [, jidStr, ...rest] = key.split('|');
        const pKey = rest.join('|');
        this.pool
          .execute(
            'DELETE FROM network_print_queue_dismissals WHERE machine_id = ? AND spooler_job_id = ? AND printer_key = ?',
            [Number(machineId), Number(jidStr || 0), pKey]
          )
          .catch(() => {});
      }
    }
  }

  async dismissPrintQueueEntry(entryId) {
    const id = Number(entryId);
    if (!Number.isInteger(id) || id <= 0) return null;
    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.execute(
          'SELECT * FROM network_print_queue WHERE id = ? LIMIT 1',
          [id]
        );
        if (!rows.length) return null;
        await this.pool.execute('DELETE FROM network_print_queue WHERE id = ?', [id]);
        await this.registerPrintQueueDismissal(rows[0]);
        return rows[0];
      } catch (err) {
        if (err?.code === 'ER_NO_SUCH_TABLE') return null;
        throw err;
      }
    }
    const idx = this.networkPrintQueue.findIndex((q) => Number(q.id) === id);
    if (idx < 0) return null;
    const [removed] = this.networkPrintQueue.splice(idx, 1);
    await this.registerPrintQueueDismissal(removed);
    return removed;
  }

  async dismissAllPrintQueueForDevice(deviceId) {
    const dev = await this.findNetworkDeviceByIdRaw(deviceId);
    if (!dev) return null;
    const devId = Number(dev.id);
    const uid = Number(dev.unit_id);
    const ip = String(dev.ip_address || '').trim();
    const host = String(dev.hostname || dev.sys_name || '').trim();
    const uniqueHost = host && (await this.isHostnameUniqueInUnit(uid, devId, host)) ? host : '';

    let entries = [];
    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.execute(
          `SELECT * FROM network_print_queue
            WHERE unit_id = ?
              AND (
                device_id = ?
                OR (
                  device_id IS NULL
                  AND (
                    (? <> '' AND printer_ip = ?)
                    OR (? <> '' AND LOWER(printer_hostname) = LOWER(?))
                  )
                )
              )`,
          [uid, devId, ip, ip, uniqueHost, uniqueHost]
        );
        entries = rows;
        if (entries.length > 0) {
          const ids = entries.map((r) => Number(r.id)).filter((n) => Number.isInteger(n) && n > 0);
          if (ids.length > 0) {
            const ph = ids.map(() => '?').join(',');
            await this.pool.execute(`DELETE FROM network_print_queue WHERE id IN (${ph})`, ids);
          }
          for (const row of entries) {
            await this.registerPrintQueueDismissal(row);
          }
        }
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
    } else {
      const matchesDev = (row) => {
        if (Number(row.unit_id) !== uid) return false;
        if (row.device_id != null) return Number(row.device_id) === devId;
        return Boolean(
          (ip && row.printer_ip === ip) ||
            (uniqueHost && hostnameMatches(row.printer_hostname, uniqueHost))
        );
      };
      const kept = [];
      for (const row of this.networkPrintQueue) {
        if (matchesDev(row)) entries.push(row);
        else kept.push(row);
      }
      this.networkPrintQueue = kept;
      for (const row of entries) {
        await this.registerPrintQueueDismissal(row);
      }
    }

    return {
      unit_id: uid,
      device_id: devId,
      removed_count: entries.length,
      entries,
    };
  }

  async clearPrintJobsForDevice(deviceId) {
    const dev = await this.findNetworkDeviceByIdRaw(deviceId);
    if (!dev) return null;
    const devId = Number(dev.id);
    const uid = Number(dev.unit_id);
    const ip = String(dev.ip_address || '').trim();
    const host = String(dev.hostname || dev.sys_name || '').trim();
    const uniqueHost = host && (await this.isHostnameUniqueInUnit(uid, devId, host)) ? host : '';

    let removedCount = 0;
    if (this.mode === 'mysql') {
      try {
        const [res] = await this.pool.execute(
          `DELETE FROM network_print_jobs
            WHERE unit_id = ?
              AND (
                device_id = ?
                OR (
                  device_id IS NULL
                  AND (
                    (? <> '' AND printer_ip = ?)
                    OR (? <> '' AND LOWER(printer_hostname) = LOWER(?))
                  )
                )
              )`,
          [uid, devId, ip, ip, uniqueHost, uniqueHost]
        );
        removedCount = Number(res?.affectedRows || 0);
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
    } else {
      const matchesDev = (row) => {
        if (Number(row.unit_id) !== uid) return false;
        if (row.device_id != null) return Number(row.device_id) === devId;
        return Boolean(
          (ip && row.printer_ip === ip) ||
            (uniqueHost && hostnameMatches(row.printer_hostname, uniqueHost))
        );
      };
      const before = this.networkPrintJobs.length;
      this.networkPrintJobs = this.networkPrintJobs.filter((j) => !matchesDev(j));
      removedCount = before - this.networkPrintJobs.length;
    }

    return {
      unit_id: uid,
      device_id: devId,
      removed_count: removedCount,
    };
  }

  async getPrinterAuditSummary(device, { days = 30 } = {}) {
    const safeDays = Math.min(365, Math.max(1, Number(days) || 30));
    const devId = Number(device.id);
    const uid = Number(device.unit_id);
    const ip = String(device.ip_address || '').trim();
    const host = String(device.hostname || device.sys_name || '').trim();
    const uniqueHost = host && (await this.isHostnameUniqueInUnit(uid, devId, host)) ? host : '';
    const todayStr = toBrazilDateKey(new Date());
    const cutoffMs =
      safeDays === 1 ? getBrazilTodayStartDate(new Date()).getTime() : Date.now() - safeDays * 86400 * 1000;
    const queueCutoffMs = Date.now() - 5 * 60 * 1000;

    let periodJobs = [];
    let liveQueue = [];

    if (this.mode === 'mysql') {
      try {
        const [jRows] = await this.pool.execute(
          `SELECT id, user_name, machine_id, machine_hostname, printer_name, pages, copies,
                  size_bytes, status, error_message, printed_at
             FROM network_print_jobs
            WHERE unit_id = ?
              AND printed_at >= (NOW() - INTERVAL ? DAY)
              AND (
                device_id = ?
                OR (
                  device_id IS NULL
                  AND (
                    (? <> '' AND printer_ip = ?)
                    OR (? <> '' AND LOWER(printer_hostname) = LOWER(?))
                  )
                )
              )
            ORDER BY printed_at DESC, id DESC
            LIMIT 500`,
          [uid, safeDays, devId, ip, ip, uniqueHost, uniqueHost]
        );
        periodJobs = jRows;

        const [qRows] = await this.pool.execute(
          `SELECT id, machine_id, machine_hostname, printer_name, spooler_job_id, user_name,
                  pages_total, pages_printed, job_status, is_error, submitted_at, updated_at
             FROM network_print_queue
            WHERE unit_id = ?
              AND updated_at >= (NOW() - INTERVAL 5 MINUTE)
              AND (
                device_id = ?
                OR (
                  device_id IS NULL
                  AND (
                    (? <> '' AND printer_ip = ?)
                    OR (? <> '' AND LOWER(printer_hostname) = LOWER(?))
                  )
                )
              )
            ORDER BY is_error DESC, submitted_at ASC`,
          [uid, devId, ip, ip, uniqueHost, uniqueHost]
        );
        liveQueue = qRows;
      } catch (err) {
        if (err?.code !== 'ER_NO_SUCH_TABLE') throw err;
      }
    } else {
      const matchesDev = (row) => {
        if (Number(row.unit_id) !== uid) return false;
        if (row.device_id != null) return Number(row.device_id) === devId;
        return Boolean(
          (ip && row.printer_ip === ip) ||
          (uniqueHost && hostnameMatches(row.printer_hostname, uniqueHost))
        );
      };
      periodJobs = this.networkPrintJobs
        .filter((j) => matchesDev(j) && new Date(j.printed_at).getTime() >= cutoffMs)
        .slice(0, 500);
      liveQueue = this.networkPrintQueue.filter(
        (q) => matchesDev(q) && new Date(q.updated_at).getTime() >= queueCutoffMs
      );
    }

    let jobsToday = 0;
    let pagesToday = 0;
    let jobsPeriod = 0;
    let pagesPeriod = 0;
    let errorsPeriod = 0;
    const userAgg = new Map();

    for (const j of periodJobs) {
      const pCount = Number(j.pages || 0);
      const isErr = String(j.status || '').toUpperCase() === 'ERROR';
      const pDate = toBrazilDateKey(j.printed_at);

      if (isErr) {
        errorsPeriod += 1;
      } else {
        jobsPeriod += 1;
        pagesPeriod += pCount;
        if (pDate === todayStr) {
          jobsToday += 1;
          pagesToday += pCount;
        }
      }

      const uKey = String(j.user_name || 'Usuário');
      if (!userAgg.has(uKey)) {
        userAgg.set(uKey, {
          user_name: uKey,
          jobs_count: 0,
          pages_total: 0,
          errors_count: 0,
          machines: new Set(),
          last_printed_at: j.printed_at,
        });
      }
      const entry = userAgg.get(uKey);
      if (isErr) {
        entry.errors_count += 1;
      } else {
        entry.jobs_count += 1;
        entry.pages_total += pCount;
      }
      if (j.machine_hostname) entry.machines.add(j.machine_hostname);
      if (new Date(j.printed_at) > new Date(entry.last_printed_at)) {
        entry.last_printed_at = j.printed_at;
      }
    }

    const byUser = [...userAgg.values()]
      .map((u) => ({
        user_name: u.user_name,
        jobs_count: u.jobs_count,
        pages_total: u.pages_total,
        errors_count: u.errors_count,
        machines: [...u.machines].slice(0, 5),
        last_printed_at: u.last_printed_at,
      }))
      .sort((a, b) => b.pages_total - a.pages_total || b.jobs_count - a.jobs_count)
      .slice(0, 20);

    const [snmpDetail, forecastMap] = await Promise.all([
      this.getPrinterSnmpActivityDetail({
        deviceId: devId,
        days: safeDays,
      }),
      this.getPrintersTonerForecastMap([device]),
    ]);
    const auditedPagesToday = pagesToday;
    const snmpPagesToday = Number(snmpDetail.snmp_pages_today || 0);
    const snmpPagesPeriod = Number(snmpDetail.snmp_pages_period || 0);
    const snmpMonoPeriod = Number(snmpDetail.snmp_pages_mono_period || 0);
    const snmpColorPeriod = Number(snmpDetail.snmp_pages_color_period || 0);
    const unattributedPagesPeriod = Math.max(0, snmpPagesPeriod - pagesPeriod);
    const tonerForecast = forecastMap.get(devId) || { min_days_remaining: null, by_toner: [] };
    const costEstimate = computePrintingCostEstimate({
      device,
      pagesPeriod: Math.max(snmpPagesPeriod, pagesPeriod),
      pagesMono: snmpMonoPeriod,
      pagesColor: snmpColorPeriod,
      periodDays: safeDays,
    });

    return {
      days: safeDays,
      totals: {
        jobs_today: jobsToday,
        pages_today: Math.max(auditedPagesToday, snmpPagesToday),
        audited_pages_today: auditedPagesToday,
        snmp_pages_today: snmpPagesToday,
        snmp_pages_mono_today: Number(snmpDetail.snmp_pages_mono_today || 0),
        snmp_pages_color_today: Number(snmpDetail.snmp_pages_color_today || 0),
        jobs_period: jobsPeriod,
        pages_period: pagesPeriod,
        snmp_pages_period: snmpPagesPeriod,
        snmp_pages_mono_period: snmpMonoPeriod,
        snmp_pages_color_period: snmpColorPeriod,
        unattributed_pages_period: unattributedPagesPeriod,
        snmp_samples: Number(snmpDetail.samples || 0),
        errors_period: errorsPeriod,
        unique_users: byUser.length,
      },
      toner_forecast: tonerForecast,
      cost_estimate: costEstimate,
      by_user: byUser,
      recent_jobs: periodJobs.slice(0, 25),
      live_queue: liveQueue,
      snmp_series: snmpDetail.snmp_series || [],
      snmp_bursts: snmpDetail.snmp_bursts || [],
      ipp_queued_count:
        device.metrics?.queued_jobs_count !== undefined && device.metrics?.queued_jobs_count !== null
          ? Number(device.metrics.queued_jobs_count)
          : null,
    };
  }

  // =========================================================================
  // CICLO #73 — MONITORAMENTO & GESTAO DE CONSUMO DE ENERGIA ELETRICA
  // =========================================================================

  normalizeEnergySettingsRow(row = null) {
    if (!row) return { ...DEFAULT_ENERGY_SETTINGS };
    return {
      id: 1,
      city_name: String(row.city_name || DEFAULT_ENERGY_SETTINGS.city_name),
      utility_provider: String(row.utility_provider || DEFAULT_ENERGY_SETTINGS.utility_provider),
      kwh_tariff_brl: Number(row.kwh_tariff_brl ?? DEFAULT_ENERGY_SETTINGS.kwh_tariff_brl),
      tariff_flag: String(row.tariff_flag || 'GREEN').toUpperCase(),
      flag_surcharge_brl: Number(row.flag_surcharge_brl ?? 0),
      timezone: String(row.timezone || DEFAULT_ENERGY_SETTINGS.timezone),
      work_start_hour: Number(row.work_start_hour ?? 7),
      work_end_hour: Number(row.work_end_hour ?? 17),
      work_days: String(row.work_days || '1,2,3,4,5'),
      include_network_devices:
        row.include_network_devices === undefined
          ? true
          : Boolean(Number(row.include_network_devices)),
      co2_kg_per_kwh: Number(row.co2_kg_per_kwh ?? DEFAULT_ENERGY_SETTINGS.co2_kg_per_kwh),
      updated_by: row.updated_by || null,
      updated_at: row.updated_at || null,
    };
  }

  async getEnergySettings() {
    if (this.mode === 'mysql') {
      const cached = this._getHotCache('energy_settings');
      if (cached.hit) return cached.value;
    }
    let settings = { ...DEFAULT_ENERGY_SETTINGS };
    const unitOverridesMap = new Map();

    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.execute('SELECT * FROM energy_settings WHERE id = 1 LIMIT 1');
        if (rows[0]) settings = this.normalizeEnergySettingsRow(rows[0]);
      } catch {}
      try {
        const [uRows] = await this.pool.execute('SELECT * FROM unit_energy_settings');
        for (const r of uRows) {
          unitOverridesMap.set(Number(r.unit_id), {
            unit_id: Number(r.unit_id),
            is_24h: Boolean(Number(r.is_24h || 0)),
            work_start_hour: r.work_start_hour !== null ? Number(r.work_start_hour) : null,
            work_end_hour: r.work_end_hour !== null ? Number(r.work_end_hour) : null,
            work_days: r.work_days || null,
            kwh_tariff_override_brl:
              r.kwh_tariff_override_brl !== null ? Number(r.kwh_tariff_override_brl) : null,
            updated_by: r.updated_by || null,
            updated_at: r.updated_at || null,
          });
        }
      } catch {}
    } else {
      settings = this.normalizeEnergySettingsRow(this.energySettings);
      for (const [uid, ov] of this.unitEnergySettings.entries()) {
        unitOverridesMap.set(Number(uid), { ...ov });
      }
    }

    settings.effective_tariff_brl = computeEffectiveTariffBrl(settings, null);
    const result = {
      settings,
      unit_overrides: Object.fromEntries(unitOverridesMap.entries()),
      unit_overrides_map: unitOverridesMap,
    };
    if (this.mode === 'mysql') {
      this._setHotCache('energy_settings', result, 60000);
    }
    return result;
  }

  async updateEnergySettings(payload = {}, actorEmail = 'admin') {
    const check = validateEnergySettingsPayload(payload);
    if (!check.valid) throw createNetworkError(check.error, 400);

    const { settings: current } = await this.getEnergySettings();
    const merged = {
      ...current,
      ...check.data,
      updated_by: String(actorEmail || 'admin').slice(0, 120),
      updated_at: new Date().toISOString(),
    };
    if (merged.work_start_hour === merged.work_end_hour) {
      throw createNetworkError('Horário de início e fim do expediente não podem ser iguais.', 400);
    }

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO energy_settings (
          id, city_name, utility_provider, kwh_tariff_brl, tariff_flag, flag_surcharge_brl,
          timezone, work_start_hour, work_end_hour, work_days, include_network_devices,
          co2_kg_per_kwh, updated_by
        ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          city_name = VALUES(city_name),
          utility_provider = VALUES(utility_provider),
          kwh_tariff_brl = VALUES(kwh_tariff_brl),
          tariff_flag = VALUES(tariff_flag),
          flag_surcharge_brl = VALUES(flag_surcharge_brl),
          timezone = VALUES(timezone),
          work_start_hour = VALUES(work_start_hour),
          work_end_hour = VALUES(work_end_hour),
          work_days = VALUES(work_days),
          include_network_devices = VALUES(include_network_devices),
          co2_kg_per_kwh = VALUES(co2_kg_per_kwh),
          updated_by = VALUES(updated_by),
          updated_at = NOW()`,
        [
          merged.city_name,
          merged.utility_provider,
          merged.kwh_tariff_brl,
          merged.tariff_flag,
          merged.flag_surcharge_brl,
          merged.timezone,
          merged.work_start_hour,
          merged.work_end_hour,
          merged.work_days,
          merged.include_network_devices ? 1 : 0,
          merged.co2_kg_per_kwh,
          merged.updated_by,
        ]
      );
    } else {
      this.energySettings = { ...merged };
    }

    this._energyOverviewCache?.clear();
    this._invalidateHotCache('energy_settings');
    return this.getEnergySettings();
  }

  async updateUnitEnergySettings(unitId, payload = {}, actorEmail = 'admin') {
    const uid = Number(unitId);
    const unit = await this.findUnitById(uid);
    if (!unit) throw createNetworkError('Unidade de saúde não encontrada.', 404);

    const check = validateUnitEnergySettingsPayload(payload);
    if (!check.valid) throw createNetworkError(check.error, 400);

    const { unit_overrides_map: map } = await this.getEnergySettings();
    const prev = map.get(uid) || {
      unit_id: uid,
      is_24h: false,
      work_start_hour: null,
      work_end_hour: null,
      work_days: null,
      kwh_tariff_override_brl: null,
    };
    const next = {
      ...prev,
      ...check.data,
      unit_id: uid,
      updated_by: String(actorEmail || 'admin').slice(0, 120),
      updated_at: new Date().toISOString(),
    };

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO unit_energy_settings (
          unit_id, is_24h, work_start_hour, work_end_hour, work_days, kwh_tariff_override_brl, updated_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          is_24h = VALUES(is_24h),
          work_start_hour = VALUES(work_start_hour),
          work_end_hour = VALUES(work_end_hour),
          work_days = VALUES(work_days),
          kwh_tariff_override_brl = VALUES(kwh_tariff_override_brl),
          updated_by = VALUES(updated_by),
          updated_at = NOW()`,
        [
          uid,
          next.is_24h ? 1 : 0,
          next.work_start_hour,
          next.work_end_hour,
          next.work_days,
          next.kwh_tariff_override_brl,
          next.updated_by,
        ]
      );
    } else {
      this.unitEnergySettings.set(uid, next);
    }

    this._energyOverviewCache?.clear();
    this._invalidateHotCache('energy_settings');
    return next;
  }

  async updateMachineEnergyCalibration(machineId, payload = {}) {
    const mid = Number(machineId);
    const machine = await this.findMachineById(mid);
    if (!machine) throw createNetworkError('Estação não encontrada.', 404);

    const check = validateMachineCalibrationPayload(payload);
    if (!check.valid) throw createNetworkError(check.error, 400);

    const nextIdle =
      check.data.custom_idle_watts !== undefined
        ? check.data.custom_idle_watts
        : machine.custom_idle_watts ?? null;
    const nextActive =
      check.data.custom_active_watts !== undefined
        ? check.data.custom_active_watts
        : machine.custom_active_watts ?? null;

    if (this.mode === 'mysql') {
      await this.pool.execute('UPDATE machines SET custom_idle_watts = ?, custom_active_watts = ? WHERE id = ?', [
        nextIdle,
        nextActive,
        mid,
      ]);
      this._invalidateMachineUuidCache(machine.agent_uuid);
    } else {
      const target = this.machines.find((m) => Number(m.id) === mid);
      if (target) {
        target.custom_idle_watts = nextIdle;
        target.custom_active_watts = nextActive;
      }
    }
    return this.findMachineById(mid);
  }

  async updateMachineChassisType(machineId, rawChassis) {
    const mid = Number(machineId);
    const machine = await this.findMachineById(mid);
    if (!machine) throw createNetworkError('Estação não encontrada.', 404);

    let nextChassis = null;
    if (rawChassis !== null && rawChassis !== undefined && String(rawChassis).trim() !== '' && String(rawChassis).trim().toUpperCase() !== 'AUTO') {
      const norm = normalizeChassisType(rawChassis);
      if (!norm || norm === 'UNKNOWN') {
        throw createNetworkError('Tipo de equipamento inválido (use DESKTOP, LAPTOP, MINI_PC, ALL_IN_ONE, SERVER ou AUTO).', 400);
      }
      nextChassis = norm;
    }

    if (this.mode === 'mysql') {
      await this.pool.execute('UPDATE machines SET chassis_type = ? WHERE id = ?', [nextChassis, mid]);
      this._invalidateMachineUuidCache(machine.agent_uuid);
    } else {
      const target = this.machines.find((m) => Number(m.id) === mid);
      if (target) target.chassis_type = nextChassis;
    }
    return this.findMachineById(mid);
  }

  async updateNetworkDeviceEnergyCalibration(deviceId, payload = {}) {
    const did = Number(deviceId);
    const dev = await this.findNetworkDeviceById(did);
    if (!dev) throw createNetworkError('Ativo de rede não encontrado.', 404);

    const check = validateNetworkDeviceCalibrationPayload(payload);
    if (!check.valid) throw createNetworkError(check.error, 400);

    if (this.mode === 'mysql') {
      await this.pool.execute('UPDATE network_devices SET custom_watts = ? WHERE id = ?', [
        check.data.custom_watts,
        did,
      ]);
    } else {
      const target = this.networkDevices.find((d) => Number(d.id) === did);
      if (target) target.custom_watts = check.data.custom_watts;
    }
    return this.findNetworkDeviceById(did);
  }

  async sampleFleetEnergyTick(nowInput = new Date(), { deltaMinutes = 1 } = {}) {
    const now = nowInput instanceof Date ? nowInput : new Date(nowInput);
    const safeMinutes = Math.max(1, Math.min(60, Math.round(Number(deltaMinutes) || 1)));
    const hourDate = truncateToUtcHour(now);
    const hourIso = hourDate.toISOString();
    const hourMysql = toMysqlDatetime(hourDate);

    const { settings, unit_overrides_map: unitMap } = await this.getEnergySettings();
    const [machines, netDevicesRes] = await Promise.all([
      this.mode === 'mysql'
        ? this.pool
            .query(
              `SELECT id, unit_id, sector_id, health_status, is_revoked, idle_seconds,
                      cpu_usage_pct, cpu_model, model, manufacturer, chassis_type,
                      battery_present, power_plan, custom_idle_watts, custom_active_watts
                 FROM machines
                WHERE is_revoked = 0 AND health_status != 'OFFLINE'`
            )
            .then(([rows]) => rows)
        : this.listMachines({}),
      settings.include_network_devices ? this.listNetworkDevicesLight({}) : Promise.resolve([]),
    ]);
    const networkDevices = Array.isArray(netDevicesRes) ? netDevicesRes : netDevicesRes?.devices || [];

    const rowsToUpsert = [];

    // 1. Computadores ONLINE (0 Wh para OFFLINE — zero inflação)
    for (const m of machines) {
      if (String(m.health_status || '').toUpperCase() === 'OFFLINE') continue;
      if (Number(m.is_revoked || 0) === 1) continue;
      const est = estimateMachinePower(m, { assumeOnline: false });
      if (est.total_watts <= 0) continue;

      const unitOv = unitMap.get(Number(m.unit_id)) || null;
      const tariff = computeEffectiveTariffBrl(settings, unitOv);
      const afterHours = isAfterHours(now, settings, unitOv);
      const isIdle = Number(m.idle_seconds || 0) >= 600;

      const kwh = (est.total_watts * safeMinutes) / 60000;
      const cost = kwh * tariff;
      rowsToUpsert.push({
        asset_type: 'MACHINE',
        asset_id: Number(m.id),
        unit_id: Number(m.unit_id),
        sector_id: m.sector_id ? Number(m.sector_id) : null,
        hour_bucket_utc: hourIso,
        hour_mysql: hourMysql,
        is_after_hours: afterHours ? 1 : 0,
        online_minutes: safeMinutes,
        idle_minutes: isIdle ? safeMinutes : 0,
        watts: est.total_watts,
        kwh,
        cost_brl: cost,
        after_hours_kwh: afterHours ? kwh : 0,
        after_hours_cost_brl: afterHours ? cost : 0,
      });
    }

    // 2. Ativos de rede ONLINE / WARNING / CRITICAL
    for (const d of networkDevices) {
      const st = String(d.health_status || '').toUpperCase();
      if (st === 'OFFLINE' || st === 'UNKNOWN') continue;
      const est = estimateNetworkDevicePower(d, { assumeOnline: false });
      if (est.total_watts <= 0) continue;

      const unitOv = unitMap.get(Number(d.unit_id)) || null;
      const tariff = computeEffectiveTariffBrl(settings, unitOv);
      // Infraestrutura 24h (switches, roteadores, APs, nobreaks) não é classificada como desperdício noturno
      const afterHours = est.always_on_24h ? false : isAfterHours(now, settings, unitOv);

      const kwh = (est.total_watts * safeMinutes) / 60000;
      const cost = kwh * tariff;
      rowsToUpsert.push({
        asset_type: 'NETWORK_DEVICE',
        asset_id: Number(d.id),
        unit_id: Number(d.unit_id),
        sector_id: d.sector_id ? Number(d.sector_id) : null,
        hour_bucket_utc: hourIso,
        hour_mysql: hourMysql,
        is_after_hours: afterHours ? 1 : 0,
        online_minutes: safeMinutes,
        idle_minutes: 0,
        watts: est.total_watts,
        kwh,
        cost_brl: cost,
        after_hours_kwh: afterHours ? kwh : 0,
        after_hours_cost_brl: afterHours ? cost : 0,
      });
    }

    if (this.mode === 'mysql') {
      const chunkSize = 50;
      for (let i = 0; i < rowsToUpsert.length; i += chunkSize) {
        const chunk = rowsToUpsert.slice(i, i + chunkSize);
        const placeholders = chunk.map(() => '(?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)').join(', ');
        const params = [];
        for (const r of chunk) {
          params.push(
            r.asset_type,
            r.asset_id,
            r.unit_id,
            r.sector_id,
            r.hour_mysql,
            r.is_after_hours,
            r.online_minutes,
            r.idle_minutes,
            r.watts,
            r.watts,
            r.kwh,
            r.cost_brl,
            r.after_hours_kwh,
            r.after_hours_cost_brl
          );
        }
        await this.pool.execute(
          `INSERT INTO energy_hourly_rollups (
            asset_type, asset_id, unit_id, sector_id, hour_bucket_utc, is_after_hours,
            samples_count, online_minutes, idle_minutes, watts_sum, watts_peak,
            kwh, cost_brl, after_hours_kwh, after_hours_cost_brl
          ) VALUES ${placeholders}
          ON DUPLICATE KEY UPDATE
            unit_id = VALUES(unit_id),
            sector_id = VALUES(sector_id),
            is_after_hours = GREATEST(is_after_hours, VALUES(is_after_hours)),
            samples_count = samples_count + 1,
            online_minutes = LEAST(60, online_minutes + VALUES(online_minutes)),
            idle_minutes = LEAST(60, idle_minutes + VALUES(idle_minutes)),
            watts_sum = watts_sum + VALUES(watts_sum),
            watts_peak = GREATEST(watts_peak, VALUES(watts_peak)),
            kwh = kwh + VALUES(kwh),
            cost_brl = cost_brl + VALUES(cost_brl),
            after_hours_kwh = after_hours_kwh + VALUES(after_hours_kwh),
            after_hours_cost_brl = after_hours_cost_brl + VALUES(after_hours_cost_brl),
            updated_at = NOW()`,
          params
        );
      }

      // Retenção 180 dias (a cada 6h)
      if (Date.now() - this.lastEnergyPruneMs > 6 * 3600 * 1000) {
        this.lastEnergyPruneMs = Date.now();
        await this.pool
          .execute('DELETE FROM energy_hourly_rollups WHERE hour_bucket_utc < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 180 DAY)')
          .catch(() => {});
      }
    } else {
      for (const r of rowsToUpsert) {
        const key = `${r.asset_type}:${r.asset_id}:${r.hour_bucket_utc}`;
        const existing = this.energyHourlyRollups.get(key);
        if (existing) {
          existing.unit_id = r.unit_id;
          existing.sector_id = r.sector_id;
          existing.is_after_hours = Math.max(existing.is_after_hours, r.is_after_hours);
          existing.samples_count += 1;
          existing.online_minutes = Math.min(60, existing.online_minutes + r.online_minutes);
          existing.idle_minutes = Math.min(60, existing.idle_minutes + r.idle_minutes);
          existing.watts_sum += r.watts;
          existing.watts_peak = Math.max(existing.watts_peak, r.watts);
          existing.kwh += r.kwh;
          existing.cost_brl += r.cost_brl;
          existing.after_hours_kwh += r.after_hours_kwh;
          existing.after_hours_cost_brl += r.after_hours_cost_brl;
        } else {
          this.energyHourlyRollups.set(key, {
            asset_type: r.asset_type,
            asset_id: r.asset_id,
            unit_id: r.unit_id,
            sector_id: r.sector_id,
            hour_bucket_utc: r.hour_bucket_utc,
            is_after_hours: r.is_after_hours,
            samples_count: 1,
            online_minutes: Math.min(60, r.online_minutes),
            idle_minutes: Math.min(60, r.idle_minutes),
            watts_sum: r.watts,
            watts_peak: r.watts,
            kwh: r.kwh,
            cost_brl: r.cost_brl,
            after_hours_kwh: r.after_hours_kwh,
            after_hours_cost_brl: r.after_hours_cost_brl,
          });
        }
      }
    }

    return { sampled_assets: rowsToUpsert.length, hour_bucket_utc: hourIso };
  }

  async listEnergyRollupsSince(sinceDate, { unitId = null, assetType = null, assetId = null } = {}) {
    const sinceIso = sinceDate.toISOString();
    if (this.mode === 'mysql') {
      const clauses = ['hour_bucket_utc >= ?'];
      const params = [toMysqlDatetime(sinceDate)];
      if (unitId) {
        clauses.push('unit_id = ?');
        params.push(Number(unitId));
      }
      if (assetType) {
        clauses.push('asset_type = ?');
        params.push(assetType);
      }
      if (assetId) {
        clauses.push('asset_id = ?');
        params.push(Number(assetId));
      }
      try {
        const [rows] = await this.pool.execute(
          `SELECT * FROM energy_hourly_rollups WHERE ${clauses.join(' AND ')} ORDER BY hour_bucket_utc ASC`,
          params
        );
        return rows.map((r) => ({
          ...r,
          hour_bucket_utc:
            r.hour_bucket_utc instanceof Date
              ? r.hour_bucket_utc.toISOString()
              : new Date(String(r.hour_bucket_utc).replace(' ', 'T') + (String(r.hour_bucket_utc).endsWith('Z') ? '' : 'Z')).toISOString(),
          online_minutes: Number(r.online_minutes || 0),
          idle_minutes: Number(r.idle_minutes || 0),
          samples_count: Number(r.samples_count || 0),
          watts_sum: Number(r.watts_sum || 0),
          watts_peak: Number(r.watts_peak || 0),
          kwh: Number(r.kwh || 0),
          cost_brl: Number(r.cost_brl || 0),
          after_hours_kwh: Number(r.after_hours_kwh || 0),
          after_hours_cost_brl: Number(r.after_hours_cost_brl || 0),
        }));
      } catch {
        return [];
      }
    }

    const sinceMs = new Date(sinceIso).getTime();
    const out = [];
    for (const r of this.energyHourlyRollups.values()) {
      if (new Date(r.hour_bucket_utc).getTime() < sinceMs) continue;
      if (unitId && Number(r.unit_id) !== Number(unitId)) continue;
      if (assetType && r.asset_type !== assetType) continue;
      if (assetId && Number(r.asset_id) !== Number(assetId)) continue;
      out.push({ ...r });
    }
    out.sort((a, b) => new Date(a.hour_bucket_utc) - new Date(b.hour_bucket_utc));
    return out;
  }

  async getEnergyOverviewRollupAggregates(
    sinceDate,
    { unitId = null, assetType = null, includeNetworkDevices = true, scope = 'ALL' } = {}
  ) {
    const toIsoUtc = (val) => {
      if (val instanceof Date) return val.toISOString();
      const s = String(val || '');
      return new Date(s.replace(' ', 'T') + (s.endsWith('Z') ? '' : 'Z')).toISOString();
    };

    if (this.mode === 'mysql') {
      const clauses = ['hour_bucket_utc >= ?'];
      const params = [toMysqlDatetime(sinceDate)];
      if (unitId) {
        clauses.push('unit_id = ?');
        params.push(Number(unitId));
      }
      if (assetType) {
        clauses.push('asset_type = ?');
        params.push(assetType);
      } else if (!includeNetworkDevices && scope === 'ALL') {
        clauses.push("asset_type != 'NETWORK_DEVICE'");
      }
      const whereSql = clauses.join(' AND ');
      try {
        const [[assetRows], [seriesRows]] = await Promise.all([
          this.pool.execute(
            `SELECT asset_type, asset_id,
                    SUM(kwh) AS kwh,
                    SUM(cost_brl) AS cost_brl,
                    SUM(after_hours_kwh) AS after_hours_kwh,
                    SUM(after_hours_cost_brl) AS after_hours_cost_brl,
                    SUM(online_minutes) AS online_minutes,
                    SUM(idle_minutes) AS idle_minutes,
                    SUM(CASE WHEN after_hours_kwh > 0 THEN online_minutes ELSE 0 END) AS after_hours_minutes
               FROM energy_hourly_rollups
              WHERE ${whereSql}
              GROUP BY asset_type, asset_id`,
            params
          ),
          this.pool.execute(
            `SELECT hour_bucket_utc,
                    SUM(kwh) AS kwh,
                    SUM(cost_brl) AS cost_brl,
                    SUM(after_hours_kwh) AS after_hours_kwh
               FROM energy_hourly_rollups
              WHERE ${whereSql}
              GROUP BY hour_bucket_utc
              ORDER BY hour_bucket_utc ASC`,
            params
          ),
        ]);
        return {
          assetRows: (assetRows || []).map((r) => ({
            asset_type: r.asset_type,
            asset_id: Number(r.asset_id),
            kwh: Number(r.kwh || 0),
            cost_brl: Number(r.cost_brl || 0),
            after_hours_kwh: Number(r.after_hours_kwh || 0),
            after_hours_cost_brl: Number(r.after_hours_cost_brl || 0),
            online_minutes: Number(r.online_minutes || 0),
            idle_minutes: Number(r.idle_minutes || 0),
            after_hours_minutes: Number(r.after_hours_minutes || 0),
          })),
          seriesRows: (seriesRows || []).map((r) => ({
            hour_bucket_utc: toIsoUtc(r.hour_bucket_utc),
            kwh: Number(r.kwh || 0),
            cost_brl: Number(r.cost_brl || 0),
            after_hours_kwh: Number(r.after_hours_kwh || 0),
          })),
        };
      } catch {
        return { assetRows: [], seriesRows: [] };
      }
    }

    const rollups = await this.listEnergyRollupsSince(sinceDate, { unitId, assetType });
    const assetMap = new Map();
    const seriesMap = new Map();
    for (const r of rollups) {
      if (r.asset_type === 'NETWORK_DEVICE' && !includeNetworkDevices && scope === 'ALL') continue;
      const aKey = `${r.asset_type}:${r.asset_id}`;
      let a = assetMap.get(aKey);
      if (!a) {
        a = {
          asset_type: r.asset_type,
          asset_id: Number(r.asset_id),
          kwh: 0,
          cost_brl: 0,
          after_hours_kwh: 0,
          after_hours_cost_brl: 0,
          online_minutes: 0,
          idle_minutes: 0,
          after_hours_minutes: 0,
        };
        assetMap.set(aKey, a);
      }
      a.kwh += r.kwh;
      a.cost_brl += r.cost_brl;
      a.after_hours_kwh += r.after_hours_kwh;
      a.after_hours_cost_brl += r.after_hours_cost_brl;
      a.online_minutes += r.online_minutes;
      a.idle_minutes += r.idle_minutes;
      if (r.after_hours_kwh > 0) a.after_hours_minutes += r.online_minutes;

      const sKey = r.hour_bucket_utc;
      let s = seriesMap.get(sKey);
      if (!s) {
        s = { hour_bucket_utc: sKey, kwh: 0, cost_brl: 0, after_hours_kwh: 0 };
        seriesMap.set(sKey, s);
      }
      s.kwh += r.kwh;
      s.cost_brl += r.cost_brl;
      s.after_hours_kwh += r.after_hours_kwh;
    }
    return {
      assetRows: Array.from(assetMap.values()),
      seriesRows: Array.from(seriesMap.values()).sort(
        (x, y) => new Date(x.hour_bucket_utc) - new Date(y.hour_bucket_utc)
      ),
    };
  }

  async getEnergyOverview({ days = 30, unitId = null, assetScope = 'ALL' } = {}) {
    const safeDays = [1, 7, 30].includes(Number(days)) ? Number(days) : 30;
    const scope = ['ALL', 'MACHINES', 'NETWORK'].includes(String(assetScope || 'ALL').toUpperCase())
      ? String(assetScope || 'ALL').toUpperCase()
      : 'ALL';
    const filterUnitId = unitId ? Number(unitId) : null;
    const cacheKey = `${safeDays}|${filterUnitId || 'ALL'}|${scope}`;
    if (this.mode === 'mysql' && this._energyOverviewCache) {
      const hit = this._energyOverviewCache.get(cacheKey);
      if (hit && Date.now() - hit.at < 30000) {
        return hit.data;
      }
      const inflight = this._energyOverviewInflight?.get(cacheKey);
      if (inflight) return inflight;
    }

    const computePromise = this._computeEnergyOverview({
      safeDays,
      scope,
      filterUnitId,
      cacheKey,
    });
    if (this.mode === 'mysql' && this._energyOverviewInflight) {
      this._energyOverviewInflight.set(cacheKey, computePromise);
    }
    try {
      return await computePromise;
    } finally {
      this._energyOverviewInflight?.delete(cacheKey);
    }
  }

  async _computeEnergyOverview({ safeDays, scope, filterUnitId, cacheKey }) {
    const now = new Date();
    const sinceDate = new Date(now.getTime() - safeDays * 24 * 3600 * 1000);

    const { settings, unit_overrides: unitOverridesObj, unit_overrides_map: unitMap } =
      await this.getEnergySettings();
    const [units, machines, networkDevices, rollupAgg] = await Promise.all([
      this.listUnitsWithSummary(),
      this.listMachines(filterUnitId ? { unitId: filterUnitId } : {}),
      this.listNetworkDevicesLight(filterUnitId ? { unitId: filterUnitId } : {}),
      this.getEnergyOverviewRollupAggregates(sinceDate, {
        unitId: filterUnitId,
        assetType: scope === 'MACHINES' ? 'MACHINE' : scope === 'NETWORK' ? 'NETWORK_DEVICE' : null,
        includeNetworkDevices: settings.include_network_devices,
        scope,
      }),
    ]);

    const activeMachines =
      scope === 'NETWORK' ? [] : machines.filter((m) => Number(m.is_revoked || 0) !== 1);
    const activeNetDevices =
      scope === 'MACHINES' || (!settings.include_network_devices && scope === 'ALL')
        ? []
        : networkDevices;

    const unitLookup = new Map(units.map((u) => [Number(u.id), u]));

    // Indexa agregados SQL por ativo e monta série temporal com Intl.DateTimeFormat reutilizado (zero freeze!)
    const rollupByAsset = new Map();
    for (const a of rollupAgg.assetRows) {
      rollupByAsset.set(`${a.asset_type}:${a.asset_id}`, {
        kwh: a.kwh,
        cost_brl: a.cost_brl,
        after_hours_kwh: a.after_hours_kwh,
        after_hours_cost_brl: a.after_hours_cost_brl,
        online_minutes: a.online_minutes,
        idle_minutes: a.idle_minutes,
        after_hours_minutes: a.after_hours_minutes,
      });
    }

    const seriesBuckets = new Map();
    const tz = settings.timezone || 'America/Recife';
    let hourFmt = null;
    let dayKeyFmt = null;
    let dayLblFmt = null;
    try {
      hourFmt = new Intl.DateTimeFormat('pt-BR', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
      });
      dayKeyFmt = new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
      dayLblFmt = new Intl.DateTimeFormat('pt-BR', {
        timeZone: tz,
        day: '2-digit',
        month: '2-digit',
      });
    } catch {
      hourFmt = null;
      dayKeyFmt = null;
      dayLblFmt = null;
    }

    for (const r of rollupAgg.seriesRows) {
      const d = new Date(r.hour_bucket_utc);
      let bucketKey;
      let bucketLabel;
      if (safeDays === 1) {
        bucketKey = r.hour_bucket_utc.slice(0, 13);
        bucketLabel = hourFmt ? hourFmt.format(d) : bucketKey.slice(-2) + ':00';
      } else {
        bucketKey = dayKeyFmt ? dayKeyFmt.format(d) : r.hour_bucket_utc.slice(0, 10);
        bucketLabel = dayLblFmt ? dayLblFmt.format(d) : bucketKey.slice(-5);
      }
      let sb = seriesBuckets.get(bucketKey);
      if (!sb) {
        sb = { key: bucketKey, label: bucketLabel, work_kwh: 0, after_hours_kwh: 0, cost_brl: 0 };
        seriesBuckets.set(bucketKey, sb);
      }
      const workKwh = Math.max(0, r.kwh - r.after_hours_kwh);
      sb.work_kwh += workKwh;
      sb.after_hours_kwh += r.after_hours_kwh;
      sb.cost_brl += r.cost_brl;
    }

    // Agrega por unidade (BOTH: Consumo Real + Capacidade Instalada da Frota!)
    const filteredUnits = filterUnitId
      ? units.filter((u) => Number(u.id) === filterUnitId)
      : units;
    const unitAggMap = new Map();
    for (const u of filteredUnits) {
      const uid = Number(u.id);
      const unitOv = unitMap.get(uid) || null;
      const schedule = getUnitSchedule(settings, unitOv);
      const effTariff = computeEffectiveTariffBrl(settings, unitOv);
      unitAggMap.set(uid, {
        unit_id: uid,
        unit_code: u.code,
        unit_name: u.name,
        neighborhood: u.neighborhood || 'Ipojuca',
        is_24h: schedule.is_24h,
        schedule,
        effective_tariff_brl: effTariff,
        total_machines: 0,
        online_machines: 0,
        total_network_devices: 0,
        online_network_devices: 0,
        // Modo 1: Real (ligados + histórico medido)
        live_watts: 0,
        period_kwh: 0,
        period_cost_brl: 0,
        after_hours_kwh: 0,
        after_hours_cost_brl: 0,
        // Modo 2: Projeção por Frota Cadastrada (independente de estarem ligados!)
        installed_watts: 0,
        installed_hour_kwh: 0,
        installed_hour_brl: 0,
        installed_day_kwh: 0,
        installed_day_brl: 0,
        installed_month_kwh: 0,
        installed_month_brl: 0,
        top_consumer: null,
        top_installed_consumer: null,
      });
    }

    const consumers = [];
    let liveMachinesWatts = 0;
    let liveNetworkWatts = 0;
    let highPerfCount = 0;
    let afterHoursActiveNow = 0;
    let totalOnlineAssets = 0;

    // Processa todos os PCs
    for (const m of activeMachines) {
      const uid = Number(m.unit_id);
      const unitOv = unitMap.get(uid) || null;
      const schedule = getUnitSchedule(settings, unitOv);
      const effTariff = computeEffectiveTariffBrl(settings, unitOv);
      const isOnline = String(m.health_status || '').toUpperCase() !== 'OFFLINE';

      const liveEst = estimateMachinePower(m, { assumeOnline: false });
      const installedEst = estimateMachinePower(m, { assumeOnline: true, assumedCpuPct: 25 });
      const proj = computeInstalledAssetProjection(installedEst.total_watts, {
        isAlwaysOn24h: schedule.is_24h,
        schedule,
        tariffBrl: effTariff,
      });

      const rAgg = rollupByAsset.get(`MACHINE:${m.id}`) || {
        kwh: 0,
        cost_brl: 0,
        after_hours_kwh: 0,
        after_hours_cost_brl: 0,
        online_minutes: 0,
        idle_minutes: 0,
        after_hours_minutes: 0,
      };

      if (isOnline) {
        totalOnlineAssets += 1;
        liveMachinesWatts += liveEst.total_watts;
        if (isAfterHours(now, settings, unitOv)) afterHoursActiveNow += 1;
      }
      if (liveEst.power_plan === 'HIGH_PERFORMANCE' || liveEst.power_plan === 'ULTIMATE') {
        highPerfCount += 1;
      }

      const unitMeta = unitLookup.get(uid);
      const item = {
        asset_type: 'MACHINE',
        asset_id: Number(m.id),
        name: m.hostname,
        subtitle: [m.cpu_model, m.model].filter(Boolean).join(' · '),
        unit_id: uid,
        unit_name: m.unit_name || unitMeta?.name || `Unidade #${uid}`,
        sector_name: m.sector_name || null,
        status: m.health_status,
        is_online: isOnline,
        cpu_model: m.cpu_model || null,
        cpu_tdp_watts: installedEst.cpu_tdp_watts,
        inferred_chassis: installedEst.inferred_chassis,
        power_plan: liveEst.power_plan,
        estimation_source: isOnline ? liveEst.estimation_source : installedEst.estimation_source,
        warnings: liveEst.warnings,
        live_watts: liveEst.total_watts,
        installed_watts: installedEst.total_watts,
        installed_hour_kwh: proj.kwh_per_hour,
        installed_hour_brl: proj.cost_per_hour_brl,
        installed_day_kwh: proj.kwh_per_day,
        installed_day_brl: proj.cost_per_day_brl,
        installed_month_kwh: proj.kwh_per_month,
        installed_month_brl: proj.cost_per_month_brl,
        period_kwh: Math.round(rAgg.kwh * 1000) / 1000,
        period_cost_brl: Math.round(rAgg.cost_brl * 100) / 100,
        after_hours_kwh: Math.round(rAgg.after_hours_kwh * 1000) / 1000,
        after_hours_cost_brl: Math.round(rAgg.after_hours_cost_brl * 100) / 100,
        online_hours: Math.round((rAgg.online_minutes / 60) * 10) / 10,
        idle_hours: Math.round((rAgg.idle_minutes / 60) * 10) / 10,
        custom_idle_watts: m.custom_idle_watts !== null && m.custom_idle_watts !== undefined ? Number(m.custom_idle_watts) : null,
        custom_active_watts: m.custom_active_watts !== null && m.custom_active_watts !== undefined ? Number(m.custom_active_watts) : null,
      };
      consumers.push(item);

      const uAgg = unitAggMap.get(uid);
      if (uAgg) {
        uAgg.total_machines += 1;
        if (isOnline) uAgg.online_machines += 1;
        uAgg.live_watts += liveEst.total_watts;
        uAgg.period_kwh += rAgg.kwh;
        uAgg.period_cost_brl += rAgg.cost_brl;
        uAgg.after_hours_kwh += rAgg.after_hours_kwh;
        uAgg.after_hours_cost_brl += rAgg.after_hours_cost_brl;
        uAgg.installed_watts += installedEst.total_watts;
        uAgg.installed_hour_kwh += proj.kwh_per_hour;
        uAgg.installed_hour_brl += proj.cost_per_hour_brl;
        uAgg.installed_day_kwh += proj.kwh_per_day;
        uAgg.installed_day_brl += proj.cost_per_day_brl;
        uAgg.installed_month_kwh += proj.kwh_per_month;
        uAgg.installed_month_brl += proj.cost_per_month_brl;
        if (
          !uAgg.top_consumer ||
          item.period_cost_brl > uAgg.top_consumer.period_cost_brl ||
          (item.period_cost_brl === uAgg.top_consumer.period_cost_brl && item.live_watts > uAgg.top_consumer.live_watts)
        ) {
          uAgg.top_consumer = {
            asset_type: item.asset_type,
            asset_id: item.asset_id,
            name: item.name,
            live_watts: item.live_watts,
            period_cost_brl: item.period_cost_brl,
          };
        }
        if (
          !uAgg.top_installed_consumer ||
          item.installed_month_brl > uAgg.top_installed_consumer.installed_month_brl
        ) {
          uAgg.top_installed_consumer = {
            asset_type: item.asset_type,
            asset_id: item.asset_id,
            name: item.name,
            installed_watts: item.installed_watts,
            installed_month_brl: item.installed_month_brl,
          };
        }
      }
    }

    // Processa Ativos de Rede (impressoras, switches, roteadores, APs, nobreaks)
    for (const d of activeNetDevices) {
      const uid = Number(d.unit_id);
      const unitOv = unitMap.get(uid) || null;
      const schedule = getUnitSchedule(settings, unitOv);
      const effTariff = computeEffectiveTariffBrl(settings, unitOv);
      const st = String(d.health_status || '').toUpperCase();
      const isOnline = st !== 'OFFLINE' && st !== 'UNKNOWN';

      const liveEst = estimateNetworkDevicePower(d, { assumeOnline: false });
      const installedEst = estimateNetworkDevicePower(d, { assumeOnline: true });
      const proj = computeInstalledAssetProjection(installedEst.total_watts, {
        isAlwaysOn24h: installedEst.always_on_24h || schedule.is_24h,
        schedule,
        tariffBrl: effTariff,
      });

      const rAgg = rollupByAsset.get(`NETWORK_DEVICE:${d.id}`) || {
        kwh: 0,
        cost_brl: 0,
        after_hours_kwh: 0,
        after_hours_cost_brl: 0,
        online_minutes: 0,
        idle_minutes: 0,
        after_hours_minutes: 0,
      };

      if (isOnline) {
        totalOnlineAssets += 1;
        liveNetworkWatts += liveEst.total_watts;
      }

      const unitMeta = unitLookup.get(uid);
      const item = {
        asset_type: 'NETWORK_DEVICE',
        asset_id: Number(d.id),
        device_type: d.device_type,
        name: d.name,
        subtitle: [d.vendor, d.model, installedEst.note].filter(Boolean).join(' · '),
        unit_id: uid,
        unit_name: d.unit_name || unitMeta?.name || `Unidade #${uid}`,
        sector_name: d.sector_name || null,
        status: d.health_status,
        is_online: isOnline,
        cpu_model: null,
        cpu_tdp_watts: null,
        inferred_chassis: d.device_type,
        power_plan: null,
        estimation_source: isOnline ? liveEst.estimation_source : installedEst.estimation_source,
        warnings: [],
        live_watts: liveEst.total_watts,
        installed_watts: installedEst.total_watts,
        installed_hour_kwh: proj.kwh_per_hour,
        installed_hour_brl: proj.cost_per_hour_brl,
        installed_day_kwh: proj.kwh_per_day,
        installed_day_brl: proj.cost_per_day_brl,
        installed_month_kwh: proj.kwh_per_month,
        installed_month_brl: proj.cost_per_month_brl,
        period_kwh: Math.round(rAgg.kwh * 1000) / 1000,
        period_cost_brl: Math.round(rAgg.cost_brl * 100) / 100,
        after_hours_kwh: Math.round(rAgg.after_hours_kwh * 1000) / 1000,
        after_hours_cost_brl: Math.round(rAgg.after_hours_cost_brl * 100) / 100,
        online_hours: Math.round((rAgg.online_minutes / 60) * 10) / 10,
        idle_hours: 0,
        custom_watts: d.custom_watts !== null && d.custom_watts !== undefined ? Number(d.custom_watts) : null,
      };
      consumers.push(item);

      const uAgg = unitAggMap.get(uid);
      if (uAgg) {
        uAgg.total_network_devices += 1;
        if (isOnline) uAgg.online_network_devices += 1;
        uAgg.live_watts += liveEst.total_watts;
        uAgg.period_kwh += rAgg.kwh;
        uAgg.period_cost_brl += rAgg.cost_brl;
        uAgg.after_hours_kwh += rAgg.after_hours_kwh;
        uAgg.after_hours_cost_brl += rAgg.after_hours_cost_brl;
        uAgg.installed_watts += installedEst.total_watts;
        uAgg.installed_hour_kwh += proj.kwh_per_hour;
        uAgg.installed_hour_brl += proj.cost_per_hour_brl;
        uAgg.installed_day_kwh += proj.kwh_per_day;
        uAgg.installed_day_brl += proj.cost_per_day_brl;
        uAgg.installed_month_kwh += proj.kwh_per_month;
        uAgg.installed_month_brl += proj.cost_per_month_brl;
        if (
          !uAgg.top_consumer ||
          item.period_cost_brl > uAgg.top_consumer.period_cost_brl ||
          (item.period_cost_brl === uAgg.top_consumer.period_cost_brl && item.live_watts > uAgg.top_consumer.live_watts)
        ) {
          uAgg.top_consumer = {
            asset_type: item.asset_type,
            asset_id: item.asset_id,
            name: item.name,
            live_watts: item.live_watts,
            period_cost_brl: item.period_cost_brl,
          };
        }
        if (
          !uAgg.top_installed_consumer ||
          item.installed_month_brl > uAgg.top_installed_consumer.installed_month_brl
        ) {
          uAgg.top_installed_consumer = {
            asset_type: item.asset_type,
            asset_id: item.asset_id,
            name: item.name,
            installed_watts: item.installed_watts,
            installed_month_brl: item.installed_month_brl,
          };
        }
      }
    }

    const byUnit = [...unitAggMap.values()]
      .map((u) => ({
        ...u,
        live_watts: Math.round(u.live_watts * 10) / 10,
        period_kwh: Math.round(u.period_kwh * 1000) / 1000,
        period_cost_brl: Math.round(u.period_cost_brl * 100) / 100,
        after_hours_kwh: Math.round(u.after_hours_kwh * 1000) / 1000,
        after_hours_cost_brl: Math.round(u.after_hours_cost_brl * 100) / 100,
        after_hours_pct:
          u.period_kwh > 0 ? Math.round((u.after_hours_kwh / u.period_kwh) * 1000) / 10 : 0,
        installed_watts: Math.round(u.installed_watts * 10) / 10,
        installed_hour_kwh: Math.round(u.installed_hour_kwh * 10000) / 10000,
        installed_hour_brl: Math.round(u.installed_hour_brl * 1000) / 1000,
        installed_day_kwh: Math.round(u.installed_day_kwh * 1000) / 1000,
        installed_day_brl: Math.round(u.installed_day_brl * 100) / 100,
        installed_month_kwh: Math.round(u.installed_month_kwh * 100) / 100,
        installed_month_brl: Math.round(u.installed_month_brl * 100) / 100,
      }))
      .sort(
        (a, b) =>
          b.period_cost_brl - a.period_cost_brl ||
          b.live_watts - a.live_watts ||
          b.installed_month_brl - a.installed_month_brl
      );

    // Totais consolidados (Real + Capacidade Instalada)
    const periodKwh = byUnit.reduce((acc, u) => acc + u.period_kwh, 0);
    const periodCostBrl = byUnit.reduce((acc, u) => acc + u.period_cost_brl, 0);
    const afterHoursKwh = byUnit.reduce((acc, u) => acc + u.after_hours_kwh, 0);
    const afterHoursCostBrl = byUnit.reduce((acc, u) => acc + u.after_hours_cost_brl, 0);
    const liveWatts = Math.round((liveMachinesWatts + liveNetworkWatts) * 10) / 10;

    // Projeção mensal baseada na taxa observada no período (ou no live atual se acabou de implantar)
    const monthlyFactor = safeDays === 30 ? 1 : 30 / safeDays;
    const projectedMonthKwh =
      periodKwh > 0
        ? Math.round(periodKwh * monthlyFactor * 100) / 100
        : Math.round(byUnit.reduce((a, u) => a + u.installed_month_kwh, 0) * 100) / 100;
    const projectedMonthCostBrl =
      periodCostBrl > 0
        ? Math.round(periodCostBrl * monthlyFactor * 100) / 100
        : Math.round(byUnit.reduce((a, u) => a + u.installed_month_brl, 0) * 100) / 100;
    const estimatedMonthlySavingsBrl = Math.round(afterHoursCostBrl * monthlyFactor * 100) / 100;

    const installedTotalWatts = Math.round(byUnit.reduce((a, u) => a + u.installed_watts, 0) * 10) / 10;
    const installedHourKwh = Math.round(byUnit.reduce((a, u) => a + u.installed_hour_kwh, 0) * 10000) / 10000;
    const installedHourBrl = Math.round(byUnit.reduce((a, u) => a + u.installed_hour_brl, 0) * 1000) / 1000;
    const installedDayKwh = Math.round(byUnit.reduce((a, u) => a + u.installed_day_kwh, 0) * 1000) / 1000;
    const installedDayBrl = Math.round(byUnit.reduce((a, u) => a + u.installed_day_brl, 0) * 100) / 100;
    const installedMonthKwh = Math.round(byUnit.reduce((a, u) => a + u.installed_month_kwh, 0) * 100) / 100;
    const installedMonthBrl = Math.round(byUnit.reduce((a, u) => a + u.installed_month_brl, 0) * 100) / 100;

    const timeSeries = [...seriesBuckets.values()]
      .sort((a, b) => a.key.localeCompare(b.key))
      .map((b) => ({
        key: b.key,
        label: b.label,
        work_kwh: Math.round(b.work_kwh * 1000) / 1000,
        after_hours_kwh: Math.round(b.after_hours_kwh * 1000) / 1000,
        total_kwh: Math.round((b.work_kwh + b.after_hours_kwh) * 1000) / 1000,
        cost_brl: Math.round(b.cost_brl * 100) / 100,
      }));

    const topConsumers = consumers
      .sort(
        (a, b) =>
          b.period_cost_brl - a.period_cost_brl ||
          b.live_watts - a.live_watts ||
          b.installed_month_brl - a.installed_month_brl
      )
      .slice(0, 60);

    const result = {
      days: safeDays,
      asset_scope: scope,
      generated_at: now.toISOString(),
      settings,
      unit_overrides: unitOverridesObj,
      real_consumption: {
        live_watts: liveWatts,
        live_machines_watts: Math.round(liveMachinesWatts * 10) / 10,
        live_network_watts: Math.round(liveNetworkWatts * 10) / 10,
        online_assets_count: totalOnlineAssets,
        period_kwh: Math.round(periodKwh * 1000) / 1000,
        period_cost_brl: Math.round(periodCostBrl * 100) / 100,
        projected_month_kwh: projectedMonthKwh,
        projected_month_cost_brl: projectedMonthCostBrl,
        after_hours_kwh: Math.round(afterHoursKwh * 1000) / 1000,
        after_hours_cost_brl: Math.round(afterHoursCostBrl * 100) / 100,
        after_hours_pct: periodKwh > 0 ? Math.round((afterHoursKwh / periodKwh) * 1000) / 10 : 0,
        estimated_monthly_savings_brl: estimatedMonthlySavingsBrl,
        co2_kg: Math.round(periodKwh * settings.co2_kg_per_kwh * 100) / 100,
        high_performance_count: highPerfCount,
        after_hours_active_now_count: afterHoursActiveNow,
        has_measured_history: rollupAgg.seriesRows.length > 0,
      },
      installed_capacity: {
        total_assets: activeMachines.length + activeNetDevices.length,
        machines_count: activeMachines.length,
        network_devices_count: activeNetDevices.length,
        total_installed_watts: installedTotalWatts,
        per_hour: { kwh: installedHourKwh, cost_brl: installedHourBrl },
        per_day: { kwh: installedDayKwh, cost_brl: installedDayBrl },
        per_month: {
          kwh: installedMonthKwh,
          cost_brl: installedMonthBrl,
          co2_kg: Math.round(installedMonthKwh * settings.co2_kg_per_kwh * 100) / 100,
        },
      },
      by_unit: byUnit,
      top_consumers: topConsumers,
      time_series: timeSeries,
    };

    if (this.mode === 'mysql' && this._energyOverviewCache) {
      if (this._energyOverviewCache.size > 30) {
        this._energyOverviewCache.clear();
      }
      this._energyOverviewCache.set(cacheKey, { at: Date.now(), data: result });
    }

    return result;
  }

  async getMachineEnergyDetail(machineId, days = 30) {
    const mid = Number(machineId);
    const machine = await this.findMachineById(mid);
    if (!machine) return null;

    const safeDays = [1, 7, 30].includes(Number(days)) ? Number(days) : 30;
    const sinceDate = new Date(Date.now() - safeDays * 24 * 3600 * 1000);
    const [{ settings, unit_overrides_map: unitMap }, rollups] = await Promise.all([
      this.getEnergySettings(),
      this.listEnergyRollupsSince(sinceDate, { assetType: 'MACHINE', assetId: mid }),
    ]);

    const unitOv = unitMap.get(Number(machine.unit_id)) || null;
    const schedule = getUnitSchedule(settings, unitOv);
    const effectiveTariff = computeEffectiveTariffBrl(settings, unitOv);
    const liveEstimate = estimateMachinePower(machine, { assumeOnline: false });
    const installedEstimate = estimateMachinePower(machine, { assumeOnline: true, assumedCpuPct: 25 });
    const installedProjection = computeInstalledAssetProjection(installedEstimate.total_watts, {
      isAlwaysOn24h: schedule.is_24h,
      schedule,
      tariffBrl: effectiveTariff,
    });

    let kwh = 0;
    let costBrl = 0;
    let afterHoursKwh = 0;
    let afterHoursCostBrl = 0;
    let onlineMin = 0;
    let idleMin = 0;
    let afterHoursMin = 0;
    for (const r of rollups) {
      kwh += r.kwh;
      costBrl += r.cost_brl;
      afterHoursKwh += r.after_hours_kwh;
      afterHoursCostBrl += r.after_hours_cost_brl;
      onlineMin += r.online_minutes;
      idleMin += r.idle_minutes;
      if (r.after_hours_kwh > 0) afterHoursMin += r.online_minutes;
    }

    return {
      machine_id: mid,
      hostname: machine.hostname,
      days: safeDays,
      effective_tariff_brl: effectiveTariff,
      city_name: settings.city_name,
      utility_provider: settings.utility_provider,
      schedule,
      live_estimate: liveEstimate,
      installed_projection: installedProjection,
      period_summary: {
        kwh: Math.round(kwh * 1000) / 1000,
        cost_brl: Math.round(costBrl * 100) / 100,
        after_hours_kwh: Math.round(afterHoursKwh * 1000) / 1000,
        after_hours_cost_brl: Math.round(afterHoursCostBrl * 100) / 100,
        online_hours: Math.round((onlineMin / 60) * 10) / 10,
        idle_hours: Math.round((idleMin / 60) * 10) / 10,
        after_hours_hours: Math.round((afterHoursMin / 60) * 10) / 10,
        co2_kg: Math.round(kwh * settings.co2_kg_per_kwh * 100) / 100,
      },
      calibration: {
        custom_idle_watts:
          machine.custom_idle_watts !== null && machine.custom_idle_watts !== undefined
            ? Number(machine.custom_idle_watts)
            : null,
        custom_active_watts:
          machine.custom_active_watts !== null && machine.custom_active_watts !== undefined
            ? Number(machine.custom_active_watts)
            : null,
      },
      hardware_profile: {
        cpu_model: machine.cpu_model,
        chassis_type: machine.chassis_type || installedEstimate.inferred_chassis,
        gpu_model: machine.gpu_model || null,
        monitor_count:
          machine.monitor_count !== null && machine.monitor_count !== undefined
            ? Number(machine.monitor_count)
            : null,
        power_plan: liveEstimate.power_plan,
        battery_present: Boolean(Number(machine.battery_present || 0)),
        battery_on_ac: machine.battery_on_ac === undefined ? true : Boolean(Number(machine.battery_on_ac)),
        battery_discharge_mw:
          machine.battery_discharge_mw !== null && machine.battery_discharge_mw !== undefined
            ? Number(machine.battery_discharge_mw)
            : null,
      },
    };
  }

  // =========================================================================
  // CICLO #75 — DESLIGAMENTO AUTOMATICO FORA DO EXPEDIENTE
  // =========================================================================

  async listPowerShutdownSchedules() {
    let rows = [];
    if (this.mode === 'mysql') {
      try {
        const [r] = await this.pool.execute(
          `SELECT ps.*, hu.name AS unit_name, s.name AS sector_name, m.hostname AS machine_hostname
             FROM power_shutdown_schedules ps
        LEFT JOIN health_units hu ON hu.id = ps.unit_id
        LEFT JOIN sectors s ON s.id = ps.sector_id
        LEFT JOIN machines m ON m.id = ps.machine_id
         ORDER BY FIELD(ps.scope_type, 'GLOBAL', 'UNIT', 'SECTOR', 'MACHINE'), ps.id DESC`
        );
        rows = r;
      } catch {
        rows = [];
      }
    } else {
      const unitMap = new Map(this.units.map((u) => [Number(u.id), u.name]));
      const secMap = new Map(this.sectors.map((s) => [Number(s.id), s.name]));
      const macMap = new Map(this.machines.map((m) => [Number(m.id), m.hostname]));
      rows = this.powerShutdownSchedules.map((ps) => ({
        ...ps,
        unit_name: ps.unit_id ? unitMap.get(Number(ps.unit_id)) || null : null,
        sector_name: ps.sector_id ? secMap.get(Number(ps.sector_id)) || null : null,
        machine_hostname: ps.machine_id ? macMap.get(Number(ps.machine_id)) || null : null,
      }));
    }

    const schedules = rows.map(normalizeStoredSchedule);
    const [machines, units, { settings, unit_overrides_map: unitOvMap }] = await Promise.all([
      this.listMachines({}),
      this.listUnitsWithSummary(),
      this.getEnergySettings(),
    ]);
    const uLookup = new Map(units.map((u) => [Number(u.id), u]));

    const countsBySchedId = new Map();
    for (const m of machines) {
      if (Number(m.is_revoked || 0) === 1) continue;
      const eff = resolveEffectiveShutdownScheduleForMachine(
        m,
        uLookup.get(Number(m.unit_id)),
        unitOvMap.get(Number(m.unit_id)) || null,
        schedules,
        settings.timezone
      );
      if (eff.active && eff.schedule?.schedule_id) {
        const sid = Number(eff.schedule.schedule_id);
        countsBySchedId.set(sid, (countsBySchedId.get(sid) || 0) + 1);
      }
    }

    return schedules.map((s) => ({
      ...s,
      affected_machines_count: countsBySchedId.get(s.id) || 0,
    }));
  }

  async createPowerShutdownSchedule(payload = {}, actorEmail = 'admin') {
    const check = validateShutdownSchedulePayload(payload, { isUpdate: false });
    if (!check.valid) throw createNetworkError(check.error, 400);
    const d = check.data;

    if (d.scope_type === 'UNIT') {
      const u = await this.findUnitById(d.unit_id);
      if (!u) throw createNetworkError('Unidade não encontrada.', 404);
    } else if (d.scope_type === 'SECTOR') {
      const s = await this.findSectorById(d.sector_id);
      if (!s) throw createNetworkError('Setor não encontrado.', 404);
      d.unit_id = Number(s.unit_id);
    } else if (d.scope_type === 'MACHINE') {
      const m = await this.findMachineById(d.machine_id);
      if (!m) throw createNetworkError('Estação não encontrada.', 404);
      d.unit_id = Number(m.unit_id);
      d.sector_id = m.sector_id ? Number(m.sector_id) : null;
    }

    const nowIso = new Date().toISOString();
    const actor = String(actorEmail || 'admin').slice(0, 120);

    if (this.mode === 'mysql') {
      const tempHash = computeScheduleHash(d);
      const [res] = await this.pool.execute(
        `INSERT INTO power_shutdown_schedules (
          name, scope_type, unit_id, sector_id, machine_id, is_enabled,
          shutdown_time, days_of_week, one_time_date, action_type, warning_minutes,
          allow_user_defer, defer_minutes, max_defers_per_day,
          skip_if_active_minutes, respect_unit_24h, schedule_hash,
          created_by, updated_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          d.name,
          d.scope_type,
          d.unit_id || null,
          d.sector_id || null,
          d.machine_id || null,
          d.is_enabled ? 1 : 0,
          d.shutdown_time,
          d.days_of_week,
          d.one_time_date || null,
          d.action_type,
          d.warning_minutes,
          d.allow_user_defer ? 1 : 0,
          d.defer_minutes,
          d.max_defers_per_day,
          d.skip_if_active_minutes,
          d.respect_unit_24h ? 1 : 0,
          tempHash,
          actor,
          actor,
        ]
      );
      const newId = Number(res.insertId);
      const realHash = computeScheduleHash({ ...d, id: newId });
      await this.pool.execute('UPDATE power_shutdown_schedules SET schedule_hash = ? WHERE id = ?', [
        realHash,
        newId,
      ]);
      this._invalidateHotCache('power_schedules_enabled');
      const list = await this.listPowerShutdownSchedules();
      return list.find((x) => x.id === newId);
    }

    const id = this.nextPowerScheduleId++;
    const rec = {
      id,
      ...d,
      unit_id: d.unit_id || null,
      sector_id: d.sector_id || null,
      machine_id: d.machine_id || null,
      is_enabled: d.is_enabled ? 1 : 0,
      allow_user_defer: d.allow_user_defer ? 1 : 0,
      respect_unit_24h: d.respect_unit_24h ? 1 : 0,
      schedule_hash: computeScheduleHash({ ...d, id }),
      created_by: actor,
      updated_by: actor,
      created_at: nowIso,
      updated_at: nowIso,
    };
    this.powerShutdownSchedules.push(rec);
    const list = await this.listPowerShutdownSchedules();
    return list.find((x) => x.id === id);
  }

  async updatePowerShutdownSchedule(scheduleId, payload = {}, actorEmail = 'admin') {
    const sid = Number(scheduleId);
    const all = await this.listPowerShutdownSchedules();
    const existing = all.find((x) => x.id === sid);
    if (!existing) throw createNetworkError('Agenda de desligamento não encontrada.', 404);

    const check = validateShutdownSchedulePayload(payload, { isUpdate: true });
    if (!check.valid) throw createNetworkError(check.error, 400);

    const merged = {
      ...existing,
      ...check.data,
      id: sid,
      updated_by: String(actorEmail || 'admin').slice(0, 120),
      updated_at: new Date().toISOString(),
    };
    merged.schedule_hash = computeScheduleHash(merged);

    if (this.mode === 'mysql') {
      await this.pool.execute(
        `UPDATE power_shutdown_schedules SET
          name = ?, is_enabled = ?, shutdown_time = ?, days_of_week = ?, one_time_date = ?,
          action_type = ?, warning_minutes = ?, allow_user_defer = ?,
          defer_minutes = ?, max_defers_per_day = ?, skip_if_active_minutes = ?,
          respect_unit_24h = ?, schedule_hash = ?, updated_by = ?, updated_at = NOW()
        WHERE id = ?`,
        [
          merged.name,
          merged.is_enabled ? 1 : 0,
          merged.shutdown_time,
          merged.days_of_week,
          merged.one_time_date || null,
          merged.action_type,
          merged.warning_minutes,
          merged.allow_user_defer ? 1 : 0,
          merged.defer_minutes,
          merged.max_defers_per_day,
          merged.skip_if_active_minutes,
          merged.respect_unit_24h ? 1 : 0,
          merged.schedule_hash,
          merged.updated_by,
          sid,
        ]
      );
    } else {
      const target = this.powerShutdownSchedules.find((x) => Number(x.id) === sid);
      if (target) {
        Object.assign(target, {
          name: merged.name,
          is_enabled: merged.is_enabled ? 1 : 0,
          shutdown_time: merged.shutdown_time,
          days_of_week: merged.days_of_week,
          one_time_date: merged.one_time_date || null,
          action_type: merged.action_type,
          warning_minutes: merged.warning_minutes,
          allow_user_defer: merged.allow_user_defer ? 1 : 0,
          defer_minutes: merged.defer_minutes,
          max_defers_per_day: merged.max_defers_per_day,
          skip_if_active_minutes: merged.skip_if_active_minutes,
          respect_unit_24h: merged.respect_unit_24h ? 1 : 0,
          schedule_hash: merged.schedule_hash,
          updated_by: merged.updated_by,
          updated_at: merged.updated_at,
        });
      }
    }

    this._invalidateHotCache('power_schedules_enabled');
    const refreshed = await this.listPowerShutdownSchedules();
    return refreshed.find((x) => x.id === sid);
  }

  async deletePowerShutdownSchedule(scheduleId) {
    const sid = Number(scheduleId);
    if (this.mode === 'mysql') {
      const [res] = await this.pool.execute('DELETE FROM power_shutdown_schedules WHERE id = ?', [sid]);
      this._invalidateHotCache('power_schedules_enabled');
      return res.affectedRows > 0;
    }
    const prevLen = this.powerShutdownSchedules.length;
    this.powerShutdownSchedules = this.powerShutdownSchedules.filter((x) => Number(x.id) !== sid);
    return this.powerShutdownSchedules.length < prevLen;
  }

  async getEffectivePowerScheduleForMachine(machine) {
    if (!machine) return { active: false, blocked_reason: null, schedule: null, schedule_hash: 'none' };
    const [{ settings, unit_overrides_map: unitOvMap }, unit] = await Promise.all([
      this.getEnergySettings(),
      this.findUnitById(machine.unit_id),
    ]);

    let rawSchedules = [];
    if (this.mode === 'mysql') {
      const cached = this._getHotCache('power_schedules_enabled');
      if (cached.hit) {
        rawSchedules = cached.value;
      } else {
        try {
          const [rows] = await this.pool.execute(
            'SELECT * FROM power_shutdown_schedules WHERE is_enabled = 1'
          );
          rawSchedules = rows.map(normalizeStoredSchedule);
        } catch {
          rawSchedules = [];
        }
        this._setHotCache('power_schedules_enabled', rawSchedules, 60000);
      }
    } else {
      rawSchedules = this.powerShutdownSchedules.filter((s) => Boolean(Number(s.is_enabled ?? 1))).map(normalizeStoredSchedule);
    }

    return resolveEffectiveShutdownScheduleForMachine(
      machine,
      unit,
      unitOvMap.get(Number(machine.unit_id)) || null,
      rawSchedules,
      settings.timezone
    );
  }

  async recordPowerShutdownEvent(machine, body = {}) {
    const check = validateAgentPowerEvent(body);
    if (!check.valid) throw createNetworkError(check.error, 400);
    const d = check.data;
    const nowIso = new Date().toISOString();

    if (this.mode === 'mysql') {
      const [res] = await this.pool.execute(
        `INSERT INTO power_shutdown_events (schedule_id, machine_id, unit_id, event_type, details)
         VALUES (?, ?, ?, ?, ?)`,
        [d.schedule_id, Number(machine.id), Number(machine.unit_id), d.event_type, d.details]
      );
      return {
        id: Number(res.insertId),
        schedule_id: d.schedule_id,
        machine_id: Number(machine.id),
        machine_hostname: machine.hostname,
        unit_id: Number(machine.unit_id),
        event_type: d.event_type,
        details: d.details,
        occurred_at: nowIso,
      };
    }

    const ev = {
      id: this.nextPowerEventId++,
      schedule_id: d.schedule_id,
      machine_id: Number(machine.id),
      machine_hostname: machine.hostname,
      unit_id: Number(machine.unit_id),
      event_type: d.event_type,
      details: d.details,
      occurred_at: nowIso,
    };
    this.powerShutdownEvents.unshift(ev);
    if (this.powerShutdownEvents.length > 500) this.powerShutdownEvents.length = 500;
    return ev;
  }

  async listPowerShutdownEvents({ limit = 40, unitId = null, sinceDate = null } = {}) {
    const lim = Math.max(1, Math.min(200, Number(limit) || 40));
    if (this.mode === 'mysql') {
      const clauses = [];
      const params = [];
      if (unitId) {
        clauses.push('pe.unit_id = ?');
        params.push(Number(unitId));
      }
      if (sinceDate) {
        clauses.push('pe.occurred_at >= ?');
        params.push(toMysqlDatetime(sinceDate));
      }
      const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
      try {
        const [rows] = await this.pool.execute(
          `SELECT pe.*, m.hostname AS machine_hostname, hu.name AS unit_name, ps.name AS schedule_name
             FROM power_shutdown_events pe
        LEFT JOIN machines m ON m.id = pe.machine_id
        LEFT JOIN health_units hu ON hu.id = pe.unit_id
        LEFT JOIN power_shutdown_schedules ps ON ps.id = pe.schedule_id
            ${where}
         ORDER BY pe.occurred_at DESC
            LIMIT ?`,
          [...params, lim]
        );
        return rows;
      } catch {
        return [];
      }
    }

    const unitMap = new Map(this.units.map((u) => [Number(u.id), u.name]));
    const schedMap = new Map(this.powerShutdownSchedules.map((s) => [Number(s.id), s.name]));
    const sinceMs = sinceDate ? sinceDate.getTime() : 0;
    return this.powerShutdownEvents
      .filter((e) => {
        if (unitId && Number(e.unit_id) !== Number(unitId)) return false;
        if (sinceMs && new Date(e.occurred_at).getTime() < sinceMs) return false;
        return true;
      })
      .slice(0, lim)
      .map((e) => ({
        ...e,
        unit_name: unitMap.get(Number(e.unit_id)) || `Unidade #${e.unit_id}`,
        schedule_name: e.schedule_id ? schedMap.get(Number(e.schedule_id)) || null : null,
      }));
  }

  // =========================================================================
  // CICLO #74 — RELATORIO EXECUTIVO & PRESTACAO DE CONTAS (4 SECOES)
  // =========================================================================

  async getExecutiveReport({
    preset = '30D',
    startDate = null,
    endDate = null,
    unitId = null,
    sectorId = null,
    neighborhood = null,
    generatedBy = 'Pulso RMM',
  } = {}) {
    const period = resolveReportPeriod({ preset, startDate, endDate });
    const startMs = period.start_date.getTime();
    const endMs = period.end_date.getTime();
    const filterUnitId = unitId && unitId !== 'ALL' ? Number(unitId) : null;
    const filterSectorId =
      sectorId && sectorId !== 'ALL' && Number(sectorId) > 0 ? Number(sectorId) : null;
    const filterNeighborhood =
      neighborhood && neighborhood !== 'ALL' ? String(neighborhood).trim().toLowerCase() : null;

    const [units, allMachines, netRes, alerts, netAlerts, energyOverview, powerEvents] = await Promise.all([
      this.listUnitsWithSummary(),
      this.listMachines({}),
      this.listNetworkDevices({}),
      this.listAlerts(200),
      this.listNetworkDeviceAlerts({ unitId: filterUnitId, limit: 200 }),
      this.getEnergyOverview({
        days: period.days <= 1 ? 1 : period.days <= 7 ? 7 : 30,
        unitId: filterUnitId,
        assetScope: 'ALL',
      }),
      this.listPowerShutdownEvents({ limit: 200, unitId: filterUnitId, sinceDate: period.start_date }),
    ]);

    let selectedSector = null;
    if (filterSectorId) {
      for (const u of units) {
        const hit = (u.sectors || []).find((s) => Number(s.id) === filterSectorId);
        if (hit) {
          selectedSector = { ...hit, unit_id: Number(u.id), unit_name: u.name };
          break;
        }
      }
    }
    const effectiveUnitId = filterUnitId || (selectedSector ? Number(selectedSector.unit_id) : null);

    const filteredUnits = units.filter((u) => {
      if (filterSectorId) {
        if (!selectedSector) return false;
        if (filterUnitId && Number(selectedSector.unit_id) !== filterUnitId) return false;
        if (Number(u.id) !== Number(selectedSector.unit_id)) return false;
      } else if (effectiveUnitId && Number(u.id) !== effectiveUnitId) {
        return false;
      }
      if (filterNeighborhood && String(u.neighborhood || 'Ipojuca').trim().toLowerCase() !== filterNeighborhood) {
        return false;
      }
      return true;
    });
    const allowedUnitIds = new Set(filteredUnits.map((u) => Number(u.id)));
    const unitLookup = new Map(filteredUnits.map((u) => [Number(u.id), u]));

    const allUnitMachines = allMachines.filter(
      (m) => Number(m.is_revoked || 0) !== 1 && allowedUnitIds.has(Number(m.unit_id))
    );
    const machineSectorById = new Map(
      allUnitMachines.map((m) => [Number(m.id), m.sector_id ? Number(m.sector_id) : null])
    );
    const machines = allUnitMachines.filter(
      (m) => !filterSectorId || Number(m.sector_id) === filterSectorId
    );
    const allNetDevices = Array.isArray(netRes) ? netRes : netRes?.devices || [];
    const allUnitPrinters = allNetDevices.filter(
      (d) => allowedUnitIds.has(Number(d.unit_id)) && String(d.device_type).toUpperCase() === 'PRINTER'
    );
    const allUnitPrinterById = new Map(allUnitPrinters.map((p) => [Number(p.id), p]));
    const netDevices = allNetDevices.filter(
      (d) => allowedUnitIds.has(Number(d.unit_id)) && (!filterSectorId || Number(d.sector_id) === filterSectorId)
    );
    const allowedMachineIds = new Set(machines.map((m) => Number(m.id)));
    const allowedNetDeviceIds = new Set(netDevices.map((d) => Number(d.id)));

    // --- SEÇÃO 1: SLA & DISPONIBILIDADE ---
    const onlineMachines = machines.filter((m) => String(m.health_status).toUpperCase() !== 'OFFLINE').length;
    const onlineNet = netDevices.filter((d) => !['OFFLINE', 'UNKNOWN'].includes(String(d.health_status).toUpperCase())).length;
    const totalAssets = machines.length + netDevices.length;
    const overallAvailabilityPct =
      totalAssets > 0 ? Math.round(((onlineMachines + onlineNet) / totalAssets) * 1000) / 10 : 100;

    const nowMs = Date.now();
    const inactive24hMachines = machines.filter((m) => {
      const isOff = String(m.health_status).toUpperCase() === 'OFFLINE';
      const offSec = m.last_seen_at ? Math.max(0, (nowMs - new Date(m.last_seen_at).getTime()) / 1000) : 0;
      const idleSec = Number(m.idle_seconds || 0);
      return (isOff ? offSec : idleSec) >= 86400;
    });

    const machineUnitById = new Map(machines.map((m) => [Number(m.id), Number(m.unit_id)]));
    const filteredMachineAlerts = alerts.filter((a) => {
      const uid = Number(a.unit_id || machineUnitById.get(Number(a.machine_id)) || 0);
      if (!allowedUnitIds.has(uid)) return false;
      if (filterSectorId && !allowedMachineIds.has(Number(a.machine_id))) return false;
      const ts = new Date(a.triggered_at || a.created_at || 0).getTime();
      return a.status === 'OPEN' || (ts >= startMs && ts <= endMs);
    });
    const filteredNetAlerts = netAlerts.filter((a) => {
      if (!allowedUnitIds.has(Number(a.unit_id))) return false;
      if (filterSectorId && !allowedNetDeviceIds.has(Number(a.device_id))) return false;
      const ts = new Date(a.triggered_at || a.created_at || 0).getTime();
      return a.status === 'OPEN' || (ts >= startMs && ts <= endMs);
    });

    const combinedIncidents = [
      ...filteredMachineAlerts.map((a) => ({
        severity: a.severity || 'WARNING',
        source: 'Computador',
        asset_name: a.hostname || `Estação #${a.machine_id}`,
        unit_id: Number(a.unit_id || machineUnitById.get(Number(a.machine_id)) || 0),
        unit_name: a.unit_name || unitLookup.get(Number(a.unit_id))?.name || '—',
        message: a.message || a.metric_name || 'Alerta',
        status: a.status || 'OPEN',
        created_at: a.created_at,
      })),
      ...filteredNetAlerts.map((a) => ({
        severity: a.severity || 'WARNING',
        source: 'Ativo de Rede',
        asset_name: a.device_name || `Ativo #${a.device_id}`,
        unit_id: Number(a.unit_id),
        unit_name: a.unit_name || unitLookup.get(Number(a.unit_id))?.name || '—',
        message: a.message || a.alert_type || 'Alerta de rede',
        status: a.status || 'OPEN',
        created_at: a.created_at,
      })),
    ].sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));

    const openAlertsCount = combinedIncidents.filter((i) => i.status === 'OPEN').length;
    const resolvedAlertsCount = combinedIncidents.filter((i) => i.status === 'RESOLVED').length;

    // --- SEÇÃO 2: CONSUMO DE ENERGIA ---
    const energyUnits = (energyOverview.by_unit || []).filter((u) => allowedUnitIds.has(Number(u.unit_id)));
    const energyUnitMap = new Map(energyUnits.map((u) => [Number(u.unit_id), u]));
    const energyTopConsumers = (energyOverview.top_consumers || []).filter((c) => {
      if (!allowedUnitIds.has(Number(c.unit_id))) return false;
      if (!filterSectorId) return true;
      return allowedMachineIds.has(Number(c.machine_id)) || Number(c.sector_id) === filterSectorId;
    });

    const energyRealKwh = Math.round(energyUnits.reduce((a, u) => a + Number(u.period_kwh || 0), 0) * 100) / 100;
    const energyRealCost = Math.round(energyUnits.reduce((a, u) => a + Number(u.period_cost_brl || 0), 0) * 100) / 100;
    const energyAfterKwh = Math.round(energyUnits.reduce((a, u) => a + Number(u.after_hours_kwh || 0), 0) * 100) / 100;
    const energyAfterCost = Math.round(energyUnits.reduce((a, u) => a + Number(u.after_hours_cost_brl || 0), 0) * 100) / 100;
    const energyLiveWatts = Math.round(energyUnits.reduce((a, u) => a + Number(u.live_watts || 0), 0) * 10) / 10;
    const energyInstHourBrl = Math.round(energyUnits.reduce((a, u) => a + Number(u.installed_hour_brl || 0), 0) * 1000) / 1000;
    const energyInstDayBrl = Math.round(energyUnits.reduce((a, u) => a + Number(u.installed_day_brl || 0), 0) * 100) / 100;
    const energyInstMonthBrl = Math.round(energyUnits.reduce((a, u) => a + Number(u.installed_month_brl || 0), 0) * 100) / 100;
    const energyInstMonthKwh = Math.round(energyUnits.reduce((a, u) => a + Number(u.installed_month_kwh || 0), 0) * 100) / 100;
    const co2Factor = Number(energyOverview.settings?.co2_kg_per_kwh ?? 0.0385);

    // --- SEÇÃO 3: AUDITORIA DE IMPRESSÕES (LGPD) ---
    let printJobs = [];
    if (this.mode === 'mysql') {
      try {
        const [rows] = await this.pool.execute(
          `SELECT id, unit_id, device_id, machine_id, machine_hostname, printer_ip, printer_hostname,
                  printer_name, user_name, pages, copies, status, printed_at
             FROM network_print_jobs
            WHERE printed_at >= ? AND printed_at <= ?
         ORDER BY printed_at DESC
            LIMIT 5000`,
          [toMysqlDatetime(period.start_date), toMysqlDatetime(period.end_date)]
        );
        printJobs = rows.filter((r) => allowedUnitIds.has(Number(r.unit_id)));
      } catch {
        printJobs = [];
      }
    } else {
      printJobs = (this.networkPrintJobs || []).filter((j) => {
        if (!allowedUnitIds.has(Number(j.unit_id))) return false;
        const ts = new Date(j.printed_at || 0).getTime();
        return ts >= startMs && ts <= endMs;
      });
    }

    const printers = netDevices.filter((d) => String(d.device_type).toUpperCase() === 'PRINTER');
    const snmpDeltaMap = await this.getPrinterSnmpPageDeltas({
      deviceIds: printers.map((p) => Number(p.id)),
      sinceDate: period.start_date,
      untilDate: period.end_date,
    });
    const printerById = new Map(printers.map((p) => [Number(p.id), p]));
    const printByUnit = new Map();
    const printByPrinter = new Map();
    const printByUser = new Map();

    // Inicializa todas as impressoras cadastradas e acumula delta real SNMP (total, P&B e Cor) por unidade
    let totalSnmpPages = 0;
    let totalSnmpMonoPages = 0;
    let totalSnmpColorPages = 0;
    for (const p of printers) {
      const uid = Number(p.unit_id);
      const snmpDelta = snmpDeltaMap.get(Number(p.id)) || {
        delta_pages: 0,
        delta_mono_pages: 0,
        delta_color_pages: 0,
        samples: 0,
        min_pages: null,
        max_pages: null,
      };
      const snmpPeriodPages = Number(snmpDelta.delta_pages || 0);
      const snmpMonoPages = Number(snmpDelta.delta_mono_pages || 0);
      const snmpColorPages = Number(snmpDelta.delta_color_pages || 0);
      totalSnmpPages += snmpPeriodPages;
      totalSnmpMonoPages += snmpMonoPages;
      totalSnmpColorPages += snmpColorPages;
      const puInit = printByUnit.get(uid) || {
        unit_id: uid,
        unit_name: unitLookup.get(uid)?.name || `Unidade #${uid}`,
        jobs_count: 0,
        pages_total: 0,
        snmp_pages_total: 0,
        errors_count: 0,
      };
      puInit.snmp_pages_total += snmpPeriodPages;
      printByUnit.set(uid, puInit);

      printByPrinter.set(`DEV:${p.id}`, {
        device_id: p.id,
        name: p.name,
        unit_id: uid,
        unit_name: p.unit_name || unitLookup.get(uid)?.name || '—',
        sector_id: p.sector_id ? Number(p.sector_id) : null,
        sector_name: p.sector_name || null,
        address: p.ip_address || p.hostname || '—',
        model: [p.vendor, p.model].filter(Boolean).join(' ') || '—',
        is_color_printer: Boolean(p.is_color_printer),
        min_toner_pct: p.metrics?.min_toner_pct ?? null,
        lifetime_pages: p.metrics?.page_count ?? null,
        snmp_pages_period: snmpPeriodPages,
        snmp_mono_pages_period: snmpMonoPages,
        snmp_color_pages_period: snmpColorPages,
        snmp_samples: Number(snmpDelta.samples || 0),
        jobs_count: 0,
        pages_total: 0,
        errors_count: 0,
        cost_configured: false,
        estimated_cost_brl: null,
        excess_pages: 0,
      });
    }

    let totalPrintedPages = 0;
    let totalPrintJobs = 0;
    let totalPrintErrors = 0;

    for (const j of printJobs) {
      const uid = Number(j.unit_id);

      // Resolve impressora primeiro contra todas as impressoras da unidade para aplicar filtro de setor corretamente
      let matchedDev = j.device_id ? allUnitPrinterById.get(Number(j.device_id)) : null;
      if (!matchedDev && j.printer_ip) {
        matchedDev = allUnitPrinters.find(
          (p) => Number(p.unit_id) === uid && p.ip_address && p.ip_address === j.printer_ip
        );
      }
      if (!matchedDev && j.printer_hostname) {
        const hostCandidates = allUnitPrinters.filter(
          (p) =>
            Number(p.unit_id) === uid &&
            (hostnameMatches(p.hostname, j.printer_hostname) || hostnameMatches(p.sys_name, j.printer_hostname))
        );
        if (hostCandidates.length === 1) {
          matchedDev = hostCandidates[0];
        }
      }

      if (filterSectorId) {
        if (matchedDev && matchedDev.sector_id) {
          if (Number(matchedDev.sector_id) !== filterSectorId) continue;
        } else if (machineSectorById.get(Number(j.machine_id)) !== filterSectorId) {
          continue;
        }
      }

      const isErr = String(j.status || '').toUpperCase() === 'ERROR';
      const pages = isErr ? 0 : Math.max(1, Number(j.pages || 1)) * Math.max(1, Number(j.copies || 1));

      if (isErr) totalPrintErrors += 1;
      else {
        totalPrintJobs += 1;
        totalPrintedPages += pages;
      }

      // Por unidade
      const pu = printByUnit.get(uid) || { unit_id: uid, unit_name: unitLookup.get(uid)?.name || `Unidade #${uid}`, jobs_count: 0, pages_total: 0, snmp_pages_total: 0, errors_count: 0 };
      if (isErr) pu.errors_count += 1;
      else {
        pu.jobs_count += 1;
        pu.pages_total += pages;
      }
      printByUnit.set(uid, pu);

      // Por impressora
      const pKey = matchedDev ? `DEV:${matchedDev.id}` : `RAW:${uid}:${j.printer_ip || j.printer_hostname || j.printer_name || 'Impressora'}`;
      let pe = printByPrinter.get(pKey);
      if (!pe) {
        pe = {
          device_id: matchedDev?.id || null,
          name: matchedDev?.name || j.printer_name || j.printer_hostname || j.printer_ip || 'Impressora',
          unit_id: uid,
          unit_name: unitLookup.get(uid)?.name || `Unidade #${uid}`,
          sector_id: matchedDev?.sector_id ? Number(matchedDev.sector_id) : (filterSectorId || null),
          sector_name: matchedDev?.sector_name || (filterSectorId ? selectedSector?.name || null : null),
          address: j.printer_ip || j.printer_hostname || '—',
          model: '—',
          min_toner_pct: null,
          lifetime_pages: null,
          snmp_pages_period: 0,
          snmp_samples: 0,
          jobs_count: 0,
          pages_total: 0,
          errors_count: 0,
        };
        printByPrinter.set(pKey, pe);
      }
      if (isErr) pe.errors_count += 1;
      else {
        pe.jobs_count += 1;
        pe.pages_total += pages;
      }

      // Por usuário (LGPD — sem nome de documento)
      const uName = String(j.user_name || 'Usuário').trim();
      const uKey = uName.toLowerCase();
      let ue = printByUser.get(uKey);
      if (!ue) {
        ue = { user_name: uName, jobs_count: 0, pages_total: 0, errors_count: 0, machines: new Set() };
        printByUser.set(uKey, ue);
      }
      if (isErr) ue.errors_count += 1;
      else {
        ue.jobs_count += 1;
        ue.pages_total += pages;
      }
      if (j.machine_hostname) ue.machines.add(j.machine_hostname);
    }

    // Ciclo #106: consolida custo estimado em R$, volume unificado (SNMP + Agentes sem dupla contagem) e excedente de franquia
    let totalEstimatedPrintCostBrl = 0;
    let hasPrintCostConfigured = false;
    let totalConsolidatedPages = 0;
    const consolidatedByUnit = new Map();
    for (const entry of printByPrinter.values()) {
      const snmpP = Number(entry.snmp_pages_period || 0);
      const agentP = Number(entry.pages_total || 0);
      const consolidatedP = Math.max(snmpP, agentP);
      entry.consolidated_pages = consolidatedP;
      entry.source_mode =
        snmpP > 0 && agentP > 0
          ? 'SNMP_AND_AGENT'
          : snmpP > 0
          ? 'SNMP'
          : agentP > 0
          ? 'AGENT'
          : 'NONE';
      totalConsolidatedPages += consolidatedP;
      consolidatedByUnit.set(
        Number(entry.unit_id),
        (consolidatedByUnit.get(Number(entry.unit_id)) || 0) + consolidatedP
      );

      if (!entry.device_id) continue;
      const dev = printerById.get(Number(entry.device_id));
      if (!dev) continue;
      const est = computePrintingCostEstimate({
        device: dev,
        pagesPeriod: consolidatedP,
        pagesMono: Number(entry.snmp_mono_pages_period || 0),
        pagesColor: Number(entry.snmp_color_pages_period || 0),
        periodDays: period.days,
      });
      if (est.configured) {
        hasPrintCostConfigured = true;
        entry.cost_configured = true;
        entry.estimated_cost_brl = est.total_cost_brl;
        entry.excess_pages = est.excess_pages;
        totalEstimatedPrintCostBrl += Number(est.total_cost_brl || 0);
      }
    }
    totalEstimatedPrintCostBrl = Math.round(totalEstimatedPrintCostBrl * 100) / 100;
    const unidentifiedPages = Math.max(0, totalConsolidatedPages - totalPrintedPages);

    // Acumulado desde o início do mês atual (sempre no mesmo escopo filtrado)
    let monthToDate = null;
    if (period.preset === 'CURRENT_MONTH') {
      monthToDate = {
        start_iso: period.start_iso,
        end_iso: period.end_iso,
        label: period.label,
        consolidated_pages: totalConsolidatedPages,
        audited_pages: totalPrintedPages,
        snmp_pages: totalSnmpPages,
        total_jobs: totalPrintJobs,
      };
    } else {
      const mtdPeriod = resolveReportPeriod({ preset: 'CURRENT_MONTH' });
      const mtdStartMs = mtdPeriod.start_date.getTime();
      const mtdEndMs = mtdPeriod.end_date.getTime();
      const mtdSnmpMap = await this.getPrinterSnmpPageDeltas({
        deviceIds: printers.map((p) => Number(p.id)),
        sinceDate: mtdPeriod.start_date,
        untilDate: mtdPeriod.end_date,
      });
      let mtdPrintJobs = [];
      if (this.mode === 'mysql') {
        try {
          const [mtdRows] = await this.pool.execute(
            `SELECT id, unit_id, device_id, machine_id, printer_ip, printer_hostname,
                    printer_name, pages, copies, status, printed_at
               FROM network_print_jobs
              WHERE printed_at >= ? AND printed_at <= ?
              LIMIT 5000`,
            [toMysqlDatetime(mtdPeriod.start_date), toMysqlDatetime(mtdPeriod.end_date)]
          );
          mtdPrintJobs = mtdRows.filter((r) => allowedUnitIds.has(Number(r.unit_id)));
        } catch {
          mtdPrintJobs = [];
        }
      } else {
        mtdPrintJobs = (this.networkPrintJobs || []).filter((j) => {
          if (!allowedUnitIds.has(Number(j.unit_id))) return false;
          const ts = new Date(j.printed_at || 0).getTime();
          return ts >= mtdStartMs && ts <= mtdEndMs;
        });
      }

      const mtdByKey = new Map();
      let mtdSnmpPages = 0;
      for (const p of printers) {
        const d = mtdSnmpMap.get(Number(p.id)) || { delta_pages: 0 };
        const sp = Number(d.delta_pages || 0);
        mtdSnmpPages += sp;
        mtdByKey.set(`DEV:${p.id}`, { snmp: sp, agent: 0 });
      }

      let mtdAuditedPages = 0;
      let mtdJobs = 0;
      for (const j of mtdPrintJobs) {
        const uid = Number(j.unit_id);
        let matchedDev = j.device_id ? allUnitPrinterById.get(Number(j.device_id)) : null;
        if (!matchedDev && j.printer_ip) {
          matchedDev = allUnitPrinters.find(
            (p) => Number(p.unit_id) === uid && p.ip_address && p.ip_address === j.printer_ip
          );
        }
        if (!matchedDev && j.printer_hostname) {
          const hostCandidates = allUnitPrinters.filter(
            (p) =>
              Number(p.unit_id) === uid &&
              (hostnameMatches(p.hostname, j.printer_hostname) || hostnameMatches(p.sys_name, j.printer_hostname))
          );
          if (hostCandidates.length === 1) matchedDev = hostCandidates[0];
        }
        if (filterSectorId) {
          if (matchedDev && matchedDev.sector_id) {
            if (Number(matchedDev.sector_id) !== filterSectorId) continue;
          } else if (machineSectorById.get(Number(j.machine_id)) !== filterSectorId) {
            continue;
          }
        }
        const isErr = String(j.status || '').toUpperCase() === 'ERROR';
        if (isErr) continue;
        const pages = Math.max(1, Number(j.pages || 1)) * Math.max(1, Number(j.copies || 1));
        mtdJobs += 1;
        mtdAuditedPages += pages;
        const pKey = matchedDev
          ? `DEV:${matchedDev.id}`
          : `RAW:${uid}:${j.printer_ip || j.printer_hostname || j.printer_name || 'Impressora'}`;
        const bucket = mtdByKey.get(pKey) || { snmp: 0, agent: 0 };
        bucket.agent += pages;
        mtdByKey.set(pKey, bucket);
      }

      let mtdConsolidatedPages = 0;
      for (const b of mtdByKey.values()) {
        mtdConsolidatedPages += Math.max(Number(b.snmp || 0), Number(b.agent || 0));
      }
      monthToDate = {
        start_iso: mtdPeriod.start_iso,
        end_iso: mtdPeriod.end_iso,
        label: mtdPeriod.label,
        consolidated_pages: mtdConsolidatedPages,
        audited_pages: mtdAuditedPages,
        snmp_pages: mtdSnmpPages,
        total_jobs: mtdJobs,
      };
    }

    // --- SEÇÃO 4: INVENTÁRIO CRÍTICO & PRODUTIVIDADE TI ---
    let remoteSessionsCount = 0;
    let remoteTasksCount = 0;
    let chatMessagesCount = 0;
    const supportByUnit = new Map();

    if (this.mode === 'mysql') {
      const sectorClause = filterSectorId ? ' AND m.sector_id = ?' : '';
      const rangeParams = filterSectorId
        ? [toMysqlDatetime(period.start_date), toMysqlDatetime(period.end_date), filterSectorId]
        : [toMysqlDatetime(period.start_date), toMysqlDatetime(period.end_date)];
      try {
        const [rs] = await this.pool.execute(
          `SELECT m.unit_id, COUNT(*) AS cnt FROM remote_sessions r JOIN machines m ON m.id = r.machine_id WHERE r.started_at >= ? AND r.started_at <= ?${sectorClause} GROUP BY m.unit_id`,
          rangeParams
        );
        for (const r of rs) {
          if (allowedUnitIds.has(Number(r.unit_id))) {
            const c = Number(r.cnt || 0);
            remoteSessionsCount += c;
            supportByUnit.set(Number(r.unit_id), (supportByUnit.get(Number(r.unit_id)) || 0) + c);
          }
        }
      } catch {}
      try {
        const [rt] = await this.pool.execute(
          `SELECT m.unit_id, COUNT(*) AS cnt FROM remote_tasks t JOIN machines m ON m.id = t.machine_id WHERE t.issued_at >= ? AND t.issued_at <= ?${sectorClause} GROUP BY m.unit_id`,
          rangeParams
        );
        for (const r of rt) {
          if (allowedUnitIds.has(Number(r.unit_id))) {
            const c = Number(r.cnt || 0);
            remoteTasksCount += c;
            supportByUnit.set(Number(r.unit_id), (supportByUnit.get(Number(r.unit_id)) || 0) + c);
          }
        }
      } catch {}
      try {
        const [cm] = await this.pool.execute(
          `SELECT m.unit_id, COUNT(*) AS cnt FROM machine_messages mm JOIN machines m ON m.id = mm.machine_id WHERE mm.created_at >= ? AND mm.created_at <= ?${sectorClause} GROUP BY m.unit_id`,
          rangeParams
        );
        for (const r of cm) {
          if (allowedUnitIds.has(Number(r.unit_id))) {
            const c = Number(r.cnt || 0);
            chatMessagesCount += c;
            supportByUnit.set(Number(r.unit_id), (supportByUnit.get(Number(r.unit_id)) || 0) + c);
          }
        }
      } catch {}
    } else {
      for (const s of this.remoteSessions || []) {
        const uid = Number(machineUnitById.get(Number(s.machine_id)) || 0);
        const ts = new Date(s.started_at || 0).getTime();
        if (allowedUnitIds.has(uid) && (!filterSectorId || allowedMachineIds.has(Number(s.machine_id))) && ts >= startMs && ts <= endMs) {
          remoteSessionsCount += 1;
          supportByUnit.set(uid, (supportByUnit.get(uid) || 0) + 1);
        }
      }
      for (const t of this.remoteTasks || []) {
        const uid = Number(machineUnitById.get(Number(t.machine_id)) || 0);
        const ts = new Date(t.issued_at || 0).getTime();
        if (allowedUnitIds.has(uid) && (!filterSectorId || allowedMachineIds.has(Number(t.machine_id))) && ts >= startMs && ts <= endMs) {
          remoteTasksCount += 1;
          supportByUnit.set(uid, (supportByUnit.get(uid) || 0) + 1);
        }
      }
      for (const msg of this.machineMessages || []) {
        const uid = Number(machineUnitById.get(Number(msg.machine_id)) || 0);
        const ts = new Date(msg.created_at || 0).getTime();
        if (allowedUnitIds.has(uid) && (!filterSectorId || allowedMachineIds.has(Number(msg.machine_id))) && ts >= startMs && ts <= endMs) {
          chatMessagesCount += 1;
          supportByUnit.set(uid, (supportByUnit.get(uid) || 0) + 1);
        }
      }
    }

    const CHASSIS_PT = {
      DESKTOP: 'Desktop',
      LAPTOP: 'Notebook',
      MINI_PC: 'Mini PC',
      ALL_IN_ONE: 'All-in-One',
      SERVER: 'Servidor',
      UNKNOWN: 'Desktop',
    };
    const chassisBreakdown = { desktops: 0, laptops: 0, mini_pcs: 0, all_in_ones: 0, servers: 0 };

    const machinesSummary = machines.map((m) => {
      const resolvedChassis = inferChassisType(m);
      if (resolvedChassis === 'LAPTOP') chassisBreakdown.laptops += 1;
      else if (resolvedChassis === 'MINI_PC') chassisBreakdown.mini_pcs += 1;
      else if (resolvedChassis === 'ALL_IN_ONE') chassisBreakdown.all_in_ones += 1;
      else if (resolvedChassis === 'SERVER') chassisBreakdown.servers += 1;
      else chassisBreakdown.desktops += 1;

      const flags = [];
      const ramGb = Math.round((Number(m.ram_total_mb || 0) / 1024) * 10) / 10;
      const diskPct = Number(m.disk_usage_pct || 0);
      const tempC = Number(m.temperature_c || 0);
      if (diskPct >= 85) flags.push(`Disco crítico (${Math.round(diskPct)}%)`);
      if (ramGb > 0 && ramGb <= 4.5) flags.push(`RAM baixa (${ramGb} GB)`);
      if (tempC >= 75) flags.push(`Temperatura alta (${Math.round(tempC)}°C)`);
      if (inactive24hMachines.some((x) => Number(x.id) === Number(m.id))) flags.push('Inativo >24h');
      if (String(m.power_plan || '').toUpperCase() === 'HIGH_PERFORMANCE') flags.push('Alto Desempenho');
      return {
        id: Number(m.id),
        hostname: m.hostname,
        unit_id: Number(m.unit_id),
        unit_name: m.unit_name || unitLookup.get(Number(m.unit_id))?.name || '—',
        sector_name: m.sector_name || null,
        chassis_type: resolvedChassis,
        chassis_label: CHASSIS_PT[resolvedChassis] || 'Desktop',
        health_status: m.health_status,
        cpu_model: m.cpu_model,
        ram_gb: ramGb,
        disk_usage_pct: Math.round(diskPct),
        temperature_c: tempC > 0 ? Math.round(tempC) : null,
        agent_version: m.agent_version,
        hardware_flags: flags,
      };
    });

    const criticalHardwareMachines = machinesSummary.filter((m) => m.hardware_flags.length > 0);
    const autoShutdownsCount = powerEvents.filter((e) => e.event_type === 'SCHEDULED_SHUTDOWN').length;
    const userDefersCount = powerEvents.filter((e) => e.event_type === 'USER_DEFERRED').length;

    // Tabela consolidada por unidade
    const byUnitConsolidated = filteredUnits.map((u) => {
      const uid = Number(u.id);
      const uMacs = machines.filter((m) => Number(m.unit_id) === uid);
      const uMacsOn = uMacs.filter((m) => String(m.health_status).toUpperCase() !== 'OFFLINE').length;
      let uDesktops = 0;
      let uLaptops = 0;
      let uOthers = 0;
      for (const m of uMacs) {
        const ch = inferChassisType(m);
        if (ch === 'LAPTOP') uLaptops += 1;
        else if (ch === 'DESKTOP') uDesktops += 1;
        else uOthers += 1;
      }
      const uNets = netDevices.filter((d) => Number(d.unit_id) === uid);
      const uNetsOn = uNets.filter((d) => !['OFFLINE', 'UNKNOWN'].includes(String(d.health_status).toUpperCase())).length;
      const uTot = uMacs.length + uNets.length;
      const uAvail = uTot > 0 ? Math.round(((uMacsOn + uNetsOn) / uTot) * 1000) / 10 : 100;
      const uEn = energyUnitMap.get(uid) || {};
      const uPr = printByUnit.get(uid) || { pages_total: 0, jobs_count: 0 };
      const uOpenAlerts = combinedIncidents.filter((i) => i.unit_id === uid && i.status === 'OPEN').length;

      return {
        unit_id: uid,
        unit_name: u.name,
        neighborhood: u.neighborhood || 'Ipojuca',
        total_machines: uMacs.length,
        online_machines: uMacsOn,
        desktops_count: uDesktops,
        laptops_count: uLaptops,
        other_chassis_count: uOthers,
        total_network_devices: uNets.length,
        printers_count: uNets.filter((d) => String(d.device_type).toUpperCase() === 'PRINTER').length,
        online_network_devices: uNetsOn,
        availability_pct: uAvail,
        energy_live_watts: Number(uEn.live_watts || 0),
        energy_real_kwh: Number(uEn.period_kwh || 0),
        energy_real_brl: Number(uEn.period_cost_brl || 0),
        energy_after_hours_brl: Number(uEn.after_hours_cost_brl || 0),
        energy_installed_month_brl: Number(uEn.installed_month_brl || 0),
        printed_pages: Number(uPr.pages_total || 0),
        snmp_printed_pages: Number(uPr.snmp_pages_total || 0),
        consolidated_printed_pages: Number(consolidatedByUnit.get(uid) || 0),
        open_alerts: uOpenAlerts,
        support_actions: supportByUnit.get(uid) || 0,
      };
    });

    const scopeLabel = filterSectorId && selectedSector
      ? `${unitLookup.get(Number(selectedSector.unit_id))?.name || selectedSector.unit_name} · Setor: ${selectedSector.name}`
      : effectiveUnitId
      ? unitLookup.get(effectiveUnitId)?.name || `Unidade #${effectiveUnitId}`
      : filterNeighborhood
      ? `Bairro: ${filteredUnits[0]?.neighborhood || neighborhood}`
      : `Rede completa (${filteredUnits.length} unidade(s))`;

    return {
      generated_at: new Date().toISOString(),
      generated_by: generatedBy,
      period: {
        preset: period.preset,
        label: period.label,
        days: period.days,
        start_iso: period.start_iso,
        end_iso: period.end_iso,
      },
      filters: {
        unit_id: effectiveUnitId,
        sector_id: filterSectorId,
        sector_name: selectedSector?.name || null,
        neighborhood: neighborhood || 'ALL',
        scope_label: scopeLabel,
        units_count: filteredUnits.length,
      },
      by_unit_consolidated: byUnitConsolidated,
      sla: {
        overall_availability_pct: overallAvailabilityPct,
        total_machines: machines.length,
        online_machines: onlineMachines,
        total_network_devices: netDevices.length,
        online_network_devices: onlineNet,
        open_alerts: openAlertsCount,
        resolved_alerts: resolvedAlertsCount,
        inactive_24h_count: inactive24hMachines.length,
        incidents: combinedIncidents.slice(0, 80),
      },
      energy: {
        city_name: energyOverview.settings?.city_name || 'Ipojuca - PE',
        utility_provider: energyOverview.settings?.utility_provider || 'Neoenergia Pernambuco',
        effective_tariff_brl: Number(energyOverview.settings?.effective_tariff_brl ?? 1.125),
        live_watts: energyLiveWatts,
        real_kwh: energyRealKwh,
        real_cost_brl: energyRealCost,
        after_hours_kwh: energyAfterKwh,
        after_hours_cost_brl: energyAfterCost,
        estimated_monthly_savings_brl:
          Math.round(energyAfterCost * (period.days >= 30 ? 1 : 30 / Math.max(1, period.days)) * 100) / 100,
        installed_hour_brl: energyInstHourBrl,
        installed_day_brl: energyInstDayBrl,
        installed_month_brl: energyInstMonthBrl,
        installed_month_kwh: energyInstMonthKwh,
        co2_kg: Math.round(energyRealKwh * co2Factor * 100) / 100,
        top_consumers: energyTopConsumers.slice(0, 30),
      },
      printing: {
        total_pages: totalPrintedPages,
        total_snmp_pages: totalSnmpPages,
        total_consolidated_pages: totalConsolidatedPages,
        unidentified_pages: unidentifiedPages,
        total_snmp_mono_pages: totalSnmpMonoPages,
        total_snmp_color_pages: totalSnmpColorPages,
        month_to_date: monthToDate,
        has_cost_configured: hasPrintCostConfigured,
        total_estimated_cost_brl: hasPrintCostConfigured ? totalEstimatedPrintCostBrl : null,
        total_jobs: totalPrintJobs,
        total_errors: totalPrintErrors,
        unique_users: printByUser.size,
        by_printer: [...printByPrinter.values()].sort(
          (a, b) =>
            (b.consolidated_pages || 0) - (a.consolidated_pages || 0) ||
            b.pages_total - a.pages_total ||
            a.name.localeCompare(b.name)
        ),
        by_user: [...printByUser.values()]
          .map((u) => ({
            user_name: u.user_name,
            jobs_count: u.jobs_count,
            pages_total: u.pages_total,
            errors_count: u.errors_count,
            machines: [...u.machines].slice(0, 5),
          }))
          .sort((a, b) => b.pages_total - a.pages_total)
          .slice(0, 30),
      },
      inventory_support: {
        total_machines: machines.length,
        chassis_breakdown: chassisBreakdown,
        critical_hardware_count: criticalHardwareMachines.length,
        remote_sessions_count: remoteSessionsCount,
        remote_tasks_count: remoteTasksCount,
        chat_messages_count: chatMessagesCount,
        auto_shutdowns_count: autoShutdownsCount,
        user_defers_count: userDefersCount,
        critical_machines: criticalHardwareMachines.slice(0, 40),
        machines_summary: machinesSummary,
      },
    };
  }

  async getPrinterSnmpPageDeltas({ deviceIds = [], sinceDate, untilDate } = {}) {
    const out = new Map();
    const ids = Array.from(new Set((deviceIds || []).map((x) => Number(x)).filter((x) => x > 0)));
    if (ids.length === 0) return out;

    const startMs = sinceDate ? new Date(sinceDate).getTime() : 0;
    const endMs = untilDate ? new Date(untilDate).getTime() : Date.now();
    const startDateKey = startMs > 0 ? toBrazilDateKey(startMs) : '2000-01-01';
    const endDateKey = toBrazilDateKey(endMs) || toBrazilDateKey(Date.now());
    const safeDelta = (minV, maxV) => {
      const d = Math.max(0, Number(maxV || 0) - Number(minV || 0));
      return d <= MAX_SNMP_COUNTER_DELTA ? d : 0;
    };

    if (this.mode === 'mysql') {
      const placeholders = ids.map(() => '?').join(', ');
      try {
        const [rows] = await this.pool.execute(
          `SELECT device_id,
                  MIN(page_count) AS min_pages,
                  MAX(page_count) AS max_pages,
                  MIN(page_count_mono) AS min_mono,
                  MAX(page_count_mono) AS max_mono,
                  MIN(page_count_color) AS min_color,
                  MAX(page_count_color) AS max_color,
                  COUNT(*) AS samples
             FROM network_device_snapshots
            WHERE device_id IN (${placeholders})
              AND (page_count > 0 OR page_count_mono > 0 OR page_count_color > 0)
              AND recorded_at >= ?
              AND recorded_at <= ?
         GROUP BY device_id`,
          [...ids, toMysqlDatetime(new Date(startMs)), toMysqlDatetime(new Date(endMs))]
        );
        for (const r of rows) {
          out.set(Number(r.device_id), {
            min_pages: Number(r.min_pages || 0),
            max_pages: Number(r.max_pages || 0),
            delta_pages: safeDelta(r.min_pages, r.max_pages),
            delta_mono_pages: safeDelta(r.min_mono, r.max_mono),
            delta_color_pages: safeDelta(r.min_color, r.max_color),
            samples: Number(r.samples || 0),
          });
        }
      } catch {
        try {
          const [rows] = await this.pool.execute(
            `SELECT device_id,
                    MIN(page_count) AS min_pages,
                    MAX(page_count) AS max_pages,
                    COUNT(*) AS samples
               FROM network_device_snapshots
              WHERE device_id IN (${placeholders})
                AND page_count IS NOT NULL
                AND page_count > 0
                AND recorded_at >= ?
                AND recorded_at <= ?
           GROUP BY device_id`,
            [...ids, toMysqlDatetime(new Date(startMs)), toMysqlDatetime(new Date(endMs))]
          );
          for (const r of rows) {
            out.set(Number(r.device_id), {
              min_pages: Number(r.min_pages || 0),
              max_pages: Number(r.max_pages || 0),
              delta_pages: safeDelta(r.min_pages, r.max_pages),
              delta_mono_pages: 0,
              delta_color_pages: 0,
              samples: Number(r.samples || 0),
            });
          }
        } catch {}
      }

      try {
        const [dailyRows] = await this.pool.execute(
          `SELECT device_id,
                  MIN(first_page_count) AS min_pages,
                  MAX(last_page_count) AS max_pages,
                  COALESCE(SUM(pages_delta), 0) AS sum_delta,
                  COALESCE(SUM(pages_mono_delta), 0) AS sum_mono_delta,
                  COALESCE(SUM(pages_color_delta), 0) AS sum_color_delta,
                  COALESCE(SUM(samples_count), 0) AS samples
             FROM network_printer_daily_counters
            WHERE device_id IN (${placeholders})
              AND count_date >= ?
              AND count_date <= ?
         GROUP BY device_id`,
          [...ids, startDateKey, endDateKey]
        );
        for (const r of dailyRows) {
          const devId = Number(r.device_id);
          const dailyDelta = Math.max(0, Number(r.sum_delta || 0));
          const dailyMono = Math.max(0, Number(r.sum_mono_delta || 0));
          const dailyColor = Math.max(0, Number(r.sum_color_delta || 0));
          const dailySamples = Number(r.samples || 0);
          const dMin = Number(r.min_pages || 0);
          const dMax = Number(r.max_pages || 0);
          const prev = out.get(devId);
          if (!prev) {
            out.set(devId, {
              min_pages: dMin,
              max_pages: dMax,
              delta_pages: dailyDelta,
              delta_mono_pages: dailyMono,
              delta_color_pages: dailyColor,
              samples: dailySamples,
            });
          } else {
            out.set(devId, {
              min_pages: prev.min_pages > 0 && dMin > 0 ? Math.min(prev.min_pages, dMin) : (prev.min_pages || dMin),
              max_pages: Math.max(prev.max_pages || 0, dMax),
              delta_pages: Math.max(prev.delta_pages || 0, dailyDelta),
              delta_mono_pages: Math.max(prev.delta_mono_pages || 0, dailyMono),
              delta_color_pages: Math.max(prev.delta_color_pages || 0, dailyColor),
              samples: Math.max(prev.samples || 0, dailySamples),
            });
          }
        }
      } catch {
        // Fallback gracioso caso colunas Ciclo #106 ainda não aplicadas
      }
      return out;
    }

    const idSet = new Set(ids);
    const grouped = new Map();
    for (const s of this.networkDeviceSnapshots || []) {
      const devId = Number(s.device_id);
      if (!idSet.has(devId)) continue;
      const pc = s.page_count !== undefined && s.page_count !== null ? Number(s.page_count) : null;
      const pm = s.page_count_mono !== undefined && s.page_count_mono !== null ? Number(s.page_count_mono) : null;
      const pcol = s.page_count_color !== undefined && s.page_count_color !== null ? Number(s.page_count_color) : null;
      if ((!pc || pc <= 0) && (!pm || pm <= 0) && (!pcol || pcol <= 0)) continue;
      const ts = new Date(s.recorded_at || 0).getTime();
      if (ts < startMs || ts > endMs) continue;
      let acc = grouped.get(devId);
      if (!acc) {
        acc = {
          min_pages: pc || 0,
          max_pages: pc || 0,
          min_mono: pm !== null && pm > 0 ? pm : null,
          max_mono: pm !== null && pm > 0 ? pm : null,
          min_color: pcol !== null && pcol >= 0 ? pcol : null,
          max_color: pcol !== null && pcol >= 0 ? pcol : null,
          samples: 1,
        };
        grouped.set(devId, acc);
      } else {
        if (pc && pc > 0) {
          if (!acc.min_pages || pc < acc.min_pages) acc.min_pages = pc;
          if (pc > acc.max_pages) acc.max_pages = pc;
        }
        if (pm !== null && pm > 0) {
          acc.min_mono = acc.min_mono === null ? pm : Math.min(acc.min_mono, pm);
          acc.max_mono = acc.max_mono === null ? pm : Math.max(acc.max_mono, pm);
        }
        if (pcol !== null && pcol >= 0) {
          acc.min_color = acc.min_color === null ? pcol : Math.min(acc.min_color, pcol);
          acc.max_color = acc.max_color === null ? pcol : Math.max(acc.max_color, pcol);
        }
        acc.samples += 1;
      }
    }
    for (const [devId, acc] of grouped.entries()) {
      out.set(devId, {
        min_pages: acc.min_pages,
        max_pages: acc.max_pages,
        delta_pages: safeDelta(acc.min_pages, acc.max_pages),
        delta_mono_pages: acc.min_mono !== null ? safeDelta(acc.min_mono, acc.max_mono) : 0,
        delta_color_pages: acc.min_color !== null ? safeDelta(acc.min_color, acc.max_color) : 0,
        samples: acc.samples,
      });
    }

    if (this.networkPrinterDailyCounters) {
      const dailyAgg = new Map();
      for (const row of this.networkPrinterDailyCounters.values()) {
        const devId = Number(row.device_id);
        if (!idSet.has(devId)) continue;
        if (row.count_date < startDateKey || row.count_date > endDateKey) continue;
        let acc = dailyAgg.get(devId);
        if (!acc) {
          acc = {
            min_pages: Number(row.first_page_count || 0),
            max_pages: Number(row.last_page_count || 0),
            delta_pages: Number(row.pages_delta || 0),
            delta_mono_pages: Number(row.pages_mono_delta || 0),
            delta_color_pages: Number(row.pages_color_delta || 0),
            samples: Number(row.samples_count || 0),
          };
          dailyAgg.set(devId, acc);
        } else {
          if (row.first_page_count > 0 && (!acc.min_pages || row.first_page_count < acc.min_pages)) {
            acc.min_pages = Number(row.first_page_count);
          }
          if (row.last_page_count > acc.max_pages) acc.max_pages = Number(row.last_page_count);
          acc.delta_pages += Number(row.pages_delta || 0);
          acc.delta_mono_pages += Number(row.pages_mono_delta || 0);
          acc.delta_color_pages += Number(row.pages_color_delta || 0);
          acc.samples += Number(row.samples_count || 0);
        }
      }
      for (const [devId, dAcc] of dailyAgg.entries()) {
        const prev = out.get(devId);
        if (!prev) {
          out.set(devId, dAcc);
        } else {
          out.set(devId, {
            min_pages: prev.min_pages > 0 && dAcc.min_pages > 0 ? Math.min(prev.min_pages, dAcc.min_pages) : (prev.min_pages || dAcc.min_pages),
            max_pages: Math.max(prev.max_pages || 0, dAcc.max_pages),
            delta_pages: Math.max(prev.delta_pages || 0, dAcc.delta_pages),
            delta_mono_pages: Math.max(prev.delta_mono_pages || 0, dAcc.delta_mono_pages),
            delta_color_pages: Math.max(prev.delta_color_pages || 0, dAcc.delta_color_pages),
            samples: Math.max(prev.samples || 0, dAcc.samples),
          });
        }
      }
    }
    return out;
  }

  async upsertPrinterDailyCounter(deviceId, unitId, counterInput, recordedAt = new Date()) {
    const devId = Number(deviceId);
    const uid = Number(unitId);
    if (!devId) return;

    const opts =
      typeof counterInput === 'object' && counterInput !== null
        ? counterInput
        : { pageCount: counterInput };
    const pc = Number(opts.pageCount || 0) > 0 && Number.isFinite(Number(opts.pageCount)) ? Number(opts.pageCount) : 0;
    const pm = opts.pageCountMono !== undefined && opts.pageCountMono !== null && Number.isFinite(Number(opts.pageCountMono)) && Number(opts.pageCountMono) >= 0 ? Number(opts.pageCountMono) : null;
    const pcol = opts.pageCountColor !== undefined && opts.pageCountColor !== null && Number.isFinite(Number(opts.pageCountColor)) && Number(opts.pageCountColor) >= 0 ? Number(opts.pageCountColor) : null;
    const minTonerPct =
      opts.minTonerPct !== undefined && opts.minTonerPct !== null && Number.isFinite(Number(opts.minTonerPct))
        ? Math.max(0, Math.min(100, Math.round(Number(opts.minTonerPct))))
        : null;
    const leanTonersArr =
      Array.isArray(opts.toners) && opts.toners.length > 0
        ? opts.toners
            .filter((t) => t && t.name)
            .slice(0, 8)
            .map((t) => ({ name: t.name, color: t.color || 'black', level_pct: t.level_pct ?? null }))
        : null;
    const leanTonersJson = leanTonersArr ? JSON.stringify(leanTonersArr) : null;

    if (pc <= 0 && pm === null && pcol === null && minTonerPct === null) return;

    const ts = recordedAt instanceof Date ? recordedAt : new Date(recordedAt);
    const safeTs = Number.isNaN(ts.getTime()) ? new Date() : ts;
    const dateKey = toBrazilDateKey(safeTs);
    if (!dateKey) return;

    if (!this._printerLastCounterCache) this._printerLastCounterCache = new Map();
    const cached = this._printerLastCounterCache.get(devId);
    let prevLast = null;
    let prevLastMono = null;
    let prevLastColor = null;
    if (cached && cached.count_date < dateKey) {
      if (Number(cached.last_page_count) > 0) prevLast = Number(cached.last_page_count);
      if (cached.last_mono_count !== null && cached.last_mono_count !== undefined) prevLastMono = Number(cached.last_mono_count);
      if (cached.last_color_count !== null && cached.last_color_count !== undefined) prevLastColor = Number(cached.last_color_count);
    }

    if (this.mode === 'mysql') {
      if (prevLast === null) {
        try {
          const [prevRows] = await this.pool.execute(
            `SELECT last_page_count, last_mono_count, last_color_count
               FROM network_printer_daily_counters
              WHERE device_id = ? AND count_date < ?
              ORDER BY count_date DESC
              LIMIT 1`,
            [devId, dateKey]
          );
          if (prevRows.length > 0) {
            if (Number(prevRows[0].last_page_count) > 0) prevLast = Number(prevRows[0].last_page_count);
            if (prevRows[0].last_mono_count !== null && prevRows[0].last_mono_count !== undefined) prevLastMono = Number(prevRows[0].last_mono_count);
            if (prevRows[0].last_color_count !== null && prevRows[0].last_color_count !== undefined) prevLastColor = Number(prevRows[0].last_color_count);
          }
        } catch (err) {
          if (err?.code === 'ER_NO_SUCH_TABLE') return;
        }
      }

      const initPair = (curVal, prevVal) => {
        if (curVal === null) return [null, null, 0];
        if (prevVal !== null && curVal >= prevVal && curVal - prevVal <= MAX_SNMP_COUNTER_DELTA) {
          return [prevVal, curVal, curVal - prevVal];
        }
        return [curVal, curVal, 0];
      };
      const [initialFirst, initialLast, initialDelta] = initPair(pc > 0 ? pc : null, prevLast);
      const [initFirstMono, initLastMono, initDeltaMono] = initPair(pm, prevLastMono);
      const [initFirstColor, initLastColor, initDeltaColor] = initPair(pcol, prevLastColor);

      try {
        await this.pool.execute(
          `INSERT INTO network_printer_daily_counters
             (device_id, unit_id, count_date, first_page_count, last_page_count, pages_delta,
              first_mono_count, last_mono_count, pages_mono_delta,
              first_color_count, last_color_count, pages_color_delta,
              last_min_toner_pct, last_toners_json, samples_count)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
           ON DUPLICATE KEY UPDATE
             unit_id = VALUES(unit_id),
             first_page_count = CASE
               WHEN VALUES(last_page_count) > 0
               THEN IF(first_page_count = 0, VALUES(first_page_count), LEAST(first_page_count, VALUES(last_page_count)))
               ELSE first_page_count
             END,
             last_page_count = CASE
               WHEN VALUES(last_page_count) > 0
               THEN GREATEST(last_page_count, VALUES(last_page_count))
               ELSE last_page_count
             END,
             pages_delta = CASE
               WHEN VALUES(last_page_count) > 0 AND first_page_count > 0 AND last_page_count >= first_page_count AND (last_page_count - first_page_count) <= ?
               THEN (last_page_count - first_page_count)
               ELSE pages_delta
             END,
             first_mono_count = CASE
               WHEN VALUES(last_mono_count) IS NOT NULL
               THEN COALESCE(first_mono_count, VALUES(first_mono_count))
               ELSE first_mono_count
             END,
             last_mono_count = CASE
               WHEN VALUES(last_mono_count) IS NOT NULL
               THEN GREATEST(COALESCE(last_mono_count, 0), VALUES(last_mono_count))
               ELSE last_mono_count
             END,
             pages_mono_delta = CASE
               WHEN VALUES(last_mono_count) IS NOT NULL AND first_mono_count IS NOT NULL AND last_mono_count >= first_mono_count AND (last_mono_count - first_mono_count) <= ?
               THEN (last_mono_count - first_mono_count)
               ELSE pages_mono_delta
             END,
             first_color_count = CASE
               WHEN VALUES(last_color_count) IS NOT NULL
               THEN COALESCE(first_color_count, VALUES(first_color_count))
               ELSE first_color_count
             END,
             last_color_count = CASE
               WHEN VALUES(last_color_count) IS NOT NULL
               THEN GREATEST(COALESCE(last_color_count, 0), VALUES(last_color_count))
               ELSE last_color_count
             END,
             pages_color_delta = CASE
               WHEN VALUES(last_color_count) IS NOT NULL AND first_color_count IS NOT NULL AND last_color_count >= first_color_count AND (last_color_count - first_color_count) <= ?
               THEN (last_color_count - first_color_count)
               ELSE pages_color_delta
             END,
             last_min_toner_pct = COALESCE(VALUES(last_min_toner_pct), last_min_toner_pct),
             last_toners_json = COALESCE(VALUES(last_toners_json), last_toners_json),
             samples_count = samples_count + 1`,
          [
            devId,
            uid,
            dateKey,
            initialFirst ?? 0,
            initialLast ?? 0,
            initialDelta,
            initFirstMono,
            initLastMono,
            initDeltaMono,
            initFirstColor,
            initLastColor,
            initDeltaColor,
            minTonerPct,
            leanTonersJson,
            MAX_SNMP_COUNTER_DELTA,
            MAX_SNMP_COUNTER_DELTA,
            MAX_SNMP_COUNTER_DELTA,
          ]
        );
        if (!cached || cached.count_date !== dateKey || pc >= (cached.last_page_count || 0)) {
          this._printerLastCounterCache.set(devId, {
            count_date: dateKey,
            last_page_count: pc || cached?.last_page_count || 0,
            last_mono_count: pm ?? cached?.last_mono_count ?? null,
            last_color_count: pcol ?? cached?.last_color_count ?? null,
          });
        }
        // Retenção de 365 dias executada esporadicamente (1%)
        if (Math.random() < 0.01) {
          this.pool
            .execute(
              'DELETE FROM network_printer_daily_counters WHERE count_date < (CURDATE() - INTERVAL 365 DAY)'
            )
            .catch(() => {});
        }
      } catch (err) {
        if (err?.code === 'ER_BAD_FIELD_ERROR' && pc > 0) {
          await this.pool.execute(
            `INSERT INTO network_printer_daily_counters
               (device_id, unit_id, count_date, first_page_count, last_page_count, pages_delta, samples_count)
             VALUES (?, ?, ?, ?, ?, ?, 1)
             ON DUPLICATE KEY UPDATE
               unit_id = VALUES(unit_id),
               first_page_count = LEAST(first_page_count, VALUES(last_page_count)),
               last_page_count = GREATEST(last_page_count, VALUES(last_page_count)),
               pages_delta = CASE
                 WHEN GREATEST(last_page_count, VALUES(last_page_count)) - LEAST(first_page_count, VALUES(last_page_count)) <= ?
                 THEN GREATEST(last_page_count, VALUES(last_page_count)) - LEAST(first_page_count, VALUES(last_page_count))
                 ELSE pages_delta
               END,
               samples_count = samples_count + 1`,
            [devId, uid, dateKey, initialFirst ?? pc, pc, initialDelta, MAX_SNMP_COUNTER_DELTA]
          );
        } else if (err?.code !== 'ER_NO_SUCH_TABLE' && err?.code !== 'ER_BAD_FIELD_ERROR') {
          throw err;
        }
      }
      return;
    }

    if (!this.networkPrinterDailyCounters) this.networkPrinterDailyCounters = new Map();
    if (prevLast === null) {
      let latestDate = '';
      for (const row of this.networkPrinterDailyCounters.values()) {
        if (Number(row.device_id) !== devId) continue;
        if (row.count_date < dateKey && row.count_date > latestDate) {
          latestDate = row.count_date;
          if (Number(row.last_page_count) > 0) prevLast = Number(row.last_page_count);
          if (row.last_mono_count !== null && row.last_mono_count !== undefined) prevLastMono = Number(row.last_mono_count);
          if (row.last_color_count !== null && row.last_color_count !== undefined) prevLastColor = Number(row.last_color_count);
        }
      }
    }

    const initPairMem = (curVal, prevVal) => {
      if (curVal === null) return [null, null, 0];
      if (prevVal !== null && curVal >= prevVal && curVal - prevVal <= MAX_SNMP_COUNTER_DELTA) {
        return [prevVal, curVal, curVal - prevVal];
      }
      return [curVal, curVal, 0];
    };

    const key = `${devId}:${dateKey}`;
    const existing = this.networkPrinterDailyCounters.get(key);
    if (!existing) {
      const [firstCount, lastCount, pagesDelta] = initPairMem(pc > 0 ? pc : null, prevLast);
      const [firstMono, lastMono, deltaMono] = initPairMem(pm, prevLastMono);
      const [firstColor, lastColor, deltaColor] = initPairMem(pcol, prevLastColor);
      this.networkPrinterDailyCounters.set(key, {
        device_id: devId,
        unit_id: uid,
        count_date: dateKey,
        first_page_count: firstCount ?? 0,
        last_page_count: lastCount ?? 0,
        pages_delta: pagesDelta,
        first_mono_count: firstMono,
        last_mono_count: lastMono,
        pages_mono_delta: deltaMono,
        first_color_count: firstColor,
        last_color_count: lastColor,
        pages_color_delta: deltaColor,
        last_min_toner_pct: minTonerPct,
        last_toners_json: leanTonersArr,
        samples_count: 1,
        updated_at: safeTs.toISOString(),
      });
    } else {
      existing.unit_id = uid;
      if (pc > 0) {
        const nextFirst = existing.first_page_count > 0 ? Math.min(existing.first_page_count, pc) : pc;
        const nextLast = Math.max(existing.last_page_count, pc);
        const rawDelta = nextLast - nextFirst;
        existing.first_page_count = nextFirst;
        existing.last_page_count = nextLast;
        if (rawDelta >= 0 && rawDelta <= MAX_SNMP_COUNTER_DELTA) existing.pages_delta = rawDelta;
      }
      if (pm !== null) {
        const nextFm = existing.first_mono_count !== null && existing.first_mono_count !== undefined ? Math.min(existing.first_mono_count, pm) : pm;
        const nextLm = existing.last_mono_count !== null && existing.last_mono_count !== undefined ? Math.max(existing.last_mono_count, pm) : pm;
        existing.first_mono_count = nextFm;
        existing.last_mono_count = nextLm;
        const dm = nextLm - nextFm;
        if (dm >= 0 && dm <= MAX_SNMP_COUNTER_DELTA) existing.pages_mono_delta = dm;
      }
      if (pcol !== null) {
        const nextFc = existing.first_color_count !== null && existing.first_color_count !== undefined ? Math.min(existing.first_color_count, pcol) : pcol;
        const nextLc = existing.last_color_count !== null && existing.last_color_count !== undefined ? Math.max(existing.last_color_count, pcol) : pcol;
        existing.first_color_count = nextFc;
        existing.last_color_count = nextLc;
        const dc = nextLc - nextFc;
        if (dc >= 0 && dc <= MAX_SNMP_COUNTER_DELTA) existing.pages_color_delta = dc;
      }
      if (minTonerPct !== null) existing.last_min_toner_pct = minTonerPct;
      if (leanTonersArr) existing.last_toners_json = leanTonersArr;
      existing.samples_count += 1;
      existing.updated_at = safeTs.toISOString();
    }
    if (!cached || cached.count_date !== dateKey || pc >= (cached.last_page_count || 0)) {
      this._printerLastCounterCache.set(devId, {
        count_date: dateKey,
        last_page_count: pc || cached?.last_page_count || 0,
        last_mono_count: pm ?? cached?.last_mono_count ?? null,
        last_color_count: pcol ?? cached?.last_color_count ?? null,
      });
    }
  }

  async getPrintersTonerForecastMap(devices = []) {
    const out = new Map();
    const printers = (Array.isArray(devices) ? devices : []).filter(
      (d) => d && d.device_type === 'PRINTER' && Number(d.id) > 0
    );
    if (printers.length === 0) return out;
    const ids = Array.from(new Set(printers.map((d) => Number(d.id))));
    const sinceDate = new Date(Date.now() - 30 * 86400 * 1000);
    const sinceDateKey = toBrazilDateKey(sinceDate);
    const snapSince = new Date(Date.now() - 7 * 86400 * 1000);
    const samplesByDev = new Map();
    const pushSample = (devId, sample) => {
      let arr = samplesByDev.get(devId);
      if (!arr) {
        arr = [];
        samplesByDev.set(devId, arr);
      }
      arr.push(sample);
    };

    if (this.mode === 'mysql') {
      const placeholders = ids.map(() => '?').join(', ');
      try {
        const [dRows] = await this.pool.execute(
          `SELECT device_id, count_date, last_min_toner_pct, last_toners_json
             FROM network_printer_daily_counters
            WHERE device_id IN (${placeholders})
              AND count_date >= ?
              AND (last_min_toner_pct IS NOT NULL OR last_toners_json IS NOT NULL)
            ORDER BY count_date ASC`,
          [...ids, sinceDateKey]
        );
        for (const r of dRows) {
          const dk =
            r.count_date instanceof Date
              ? r.count_date.toISOString().slice(0, 10)
              : String(r.count_date || '').slice(0, 10);
          pushSample(Number(r.device_id), {
            at: `${dk}T12:00:00-03:00`,
            min_toner_pct: r.last_min_toner_pct !== null ? Number(r.last_min_toner_pct) : null,
            toners: r.last_toners_json ? parseJsonSafe(r.last_toners_json, null) : null,
          });
        }
      } catch {}

      try {
        const [sRows] = await this.pool.execute(
          `SELECT device_id, recorded_at, min_toner_pct, toners_json
             FROM network_device_snapshots
            WHERE device_id IN (${placeholders})
              AND recorded_at >= ?
              AND (min_toner_pct IS NOT NULL OR toners_json IS NOT NULL)
            ORDER BY recorded_at ASC
            LIMIT 2500`,
          [...ids, toMysqlDatetime(snapSince)]
        );
        for (const r of sRows) {
          pushSample(Number(r.device_id), {
            at: r.recorded_at,
            min_toner_pct: r.min_toner_pct !== null ? Number(r.min_toner_pct) : null,
            toners: r.toners_json ? parseJsonSafe(r.toners_json, null) : null,
          });
        }
      } catch {
        try {
          const [sRows] = await this.pool.execute(
            `SELECT device_id, recorded_at, min_toner_pct
               FROM network_device_snapshots
              WHERE device_id IN (${placeholders})
                AND recorded_at >= ?
                AND min_toner_pct IS NOT NULL
              ORDER BY recorded_at ASC
              LIMIT 2500`,
            [...ids, toMysqlDatetime(snapSince)]
          );
          for (const r of sRows) {
            pushSample(Number(r.device_id), {
              at: r.recorded_at,
              min_toner_pct: r.min_toner_pct !== null ? Number(r.min_toner_pct) : null,
              toners: null,
            });
          }
        } catch {}
      }
    } else {
      const idSet = new Set(ids);
      if (this.networkPrinterDailyCounters) {
        for (const r of this.networkPrinterDailyCounters.values()) {
          const devId = Number(r.device_id);
          if (!idSet.has(devId) || r.count_date < sinceDateKey) continue;
          if (r.last_min_toner_pct === null && !r.last_toners_json) continue;
          pushSample(devId, {
            at: `${r.count_date}T12:00:00-03:00`,
            min_toner_pct: r.last_min_toner_pct !== null ? Number(r.last_min_toner_pct) : null,
            toners: Array.isArray(r.last_toners_json) ? r.last_toners_json : null,
          });
        }
      }
      const snapSinceMs = snapSince.getTime();
      for (const s of this.networkDeviceSnapshots || []) {
        const devId = Number(s.device_id);
        if (!idSet.has(devId)) continue;
        const ts = new Date(s.recorded_at || 0).getTime();
        if (ts < snapSinceMs) continue;
        if (s.min_toner_pct === null && !s.toners_json) continue;
        pushSample(devId, {
          at: s.recorded_at,
          min_toner_pct: s.min_toner_pct !== null && s.min_toner_pct !== undefined ? Number(s.min_toner_pct) : null,
          toners: Array.isArray(s.toners_json) ? s.toners_json : null,
        });
      }
    }

    for (const d of printers) {
      const devId = Number(d.id);
      const list = samplesByDev.get(devId) || [];
      const curToners = Array.isArray(d.metrics?.toners) ? d.metrics.toners : [];
      out.set(devId, computeTonerForecast(list, curToners));
    }
    return out;
  }

  async getPrintersSnmpTodayMap(deviceIds = []) {
    const out = new Map();
    const ids = Array.from(new Set((deviceIds || []).map((x) => Number(x)).filter((x) => x > 0)));
    if (ids.length === 0) return out;

    const now = new Date();
    const todayKey = toBrazilDateKey(now);
    const todayStart = getBrazilTodayStartDate(now);

    if (this.mode === 'mysql') {
      const placeholders = ids.map(() => '?').join(', ');
      try {
        const [dailyRows] = await this.pool.execute(
          `SELECT device_id, pages_delta
             FROM network_printer_daily_counters
            WHERE device_id IN (${placeholders})
              AND count_date = ?`,
          [...ids, todayKey]
        );
        for (const r of dailyRows) {
          const d = Math.max(0, Number(r.pages_delta || 0));
          out.set(Number(r.device_id), d);
        }
      } catch {
        // Fallback gracioso caso tabela ainda não exista
      }
      try {
        const [snapRows] = await this.pool.execute(
          `SELECT device_id, MIN(page_count) AS min_p, MAX(page_count) AS max_p
             FROM network_device_snapshots
            WHERE device_id IN (${placeholders})
              AND page_count IS NOT NULL
              AND page_count > 0
              AND recorded_at >= ?
         GROUP BY device_id`,
          [...ids, toMysqlDatetime(todayStart)]
        );
        for (const r of snapRows) {
          const devId = Number(r.device_id);
          const rawDelta = Math.max(0, Number(r.max_p || 0) - Number(r.min_p || 0));
          const safeDelta = rawDelta <= MAX_SNMP_COUNTER_DELTA ? rawDelta : 0;
          out.set(devId, Math.max(out.get(devId) || 0, safeDelta));
        }
      } catch {
        // Fallback gracioso
      }
      return out;
    }

    const idSet = new Set(ids);
    if (this.networkPrinterDailyCounters) {
      for (const devId of ids) {
        const row = this.networkPrinterDailyCounters.get(`${devId}:${todayKey}`);
        if (row) out.set(devId, Math.max(0, Number(row.pages_delta || 0)));
      }
    }
    const todayStartMs = todayStart.getTime();
    const minMax = new Map();
    for (const s of this.networkDeviceSnapshots || []) {
      const devId = Number(s.device_id);
      if (!idSet.has(devId)) continue;
      const pc = s.page_count !== undefined && s.page_count !== null ? Number(s.page_count) : null;
      if (!pc || pc <= 0) continue;
      const ts = new Date(s.recorded_at || 0).getTime();
      if (ts < todayStartMs) continue;
      const cur = minMax.get(devId);
      if (!cur) minMax.set(devId, { min: pc, max: pc });
      else {
        if (pc < cur.min) cur.min = pc;
        if (pc > cur.max) cur.max = pc;
      }
    }
    for (const [devId, mm] of minMax.entries()) {
      const rawDelta = Math.max(0, mm.max - mm.min);
      const safeDelta = rawDelta <= MAX_SNMP_COUNTER_DELTA ? rawDelta : 0;
      out.set(devId, Math.max(out.get(devId) || 0, safeDelta));
    }
    return out;
  }

  async getPrinterSnmpActivityDetail({ deviceId, days = 1 } = {}) {
    const devId = Number(deviceId);
    const safeDays = Math.min(365, Math.max(1, Number(days) || 1));
    if (!devId) {
      return { snmp_pages_today: 0, snmp_pages_period: 0, samples: 0, snmp_series: [], snmp_bursts: [] };
    }

    const now = new Date();
    const todayKey = toBrazilDateKey(now);
    const todayStart = getBrazilTodayStartDate(now);
    const periodStart =
      safeDays === 1
        ? todayStart
        : new Date(todayStart.getTime() - (safeDays - 1) * 86400 * 1000);
    const periodStartKey = toBrazilDateKey(periodStart);
    const periodStartMs = periodStart.getTime();

    let periodSnaps = [];
    let baselineCount = null;
    const dailyRows = [];

    if (this.mode === 'mysql') {
      try {
        const [sRows] = await this.pool.execute(
          `SELECT page_count, recorded_at
             FROM network_device_snapshots
            WHERE device_id = ?
              AND page_count IS NOT NULL
              AND page_count > 0
              AND recorded_at >= ?
            ORDER BY recorded_at ASC
            LIMIT 4000`,
          [devId, toMysqlDatetime(periodStart)]
        );
        periodSnaps = sRows;
      } catch {
        periodSnaps = [];
      }

      try {
        const [bRows] = await this.pool.execute(
          `SELECT page_count
             FROM network_device_snapshots
            WHERE device_id = ?
              AND page_count IS NOT NULL
              AND page_count > 0
              AND recorded_at < ?
            ORDER BY recorded_at DESC
            LIMIT 1`,
          [devId, toMysqlDatetime(periodStart)]
        );
        if (bRows.length > 0 && Number(bRows[0].page_count) > 0) {
          baselineCount = Number(bRows[0].page_count);
        }
      } catch {}

      try {
        const [dRows] = await this.pool.execute(
          `SELECT count_date, first_page_count, last_page_count, pages_delta, samples_count
             FROM network_printer_daily_counters
            WHERE device_id = ?
              AND count_date >= ?
              AND count_date <= ?
            ORDER BY count_date ASC`,
          [devId, periodStartKey, todayKey]
        );
        for (const r of dRows) {
          const dk =
            r.count_date instanceof Date
              ? r.count_date.toISOString().slice(0, 10)
              : String(r.count_date || '').slice(0, 10);
          const first = Number(r.first_page_count || 0);
          const last = Number(r.last_page_count || 0);
          const rawDelta = Math.max(0, Number(r.pages_delta || 0));
          const safeDailyDelta =
            first > 0 && last >= first ? Math.min(rawDelta, last - first) : rawDelta;
          dailyRows.push({
            count_date: dk,
            first_page_count: first,
            last_page_count: last,
            pages_delta: safeDailyDelta,
            samples_count: Number(r.samples_count || 0),
          });
        }
        if (baselineCount === null) {
          const [prevDRows] = await this.pool.execute(
            `SELECT last_page_count
               FROM network_printer_daily_counters
              WHERE device_id = ? AND count_date < ?
              ORDER BY count_date DESC
              LIMIT 1`,
            [devId, periodStartKey]
          );
          if (prevDRows.length > 0 && Number(prevDRows[0].last_page_count) > 0) {
            baselineCount = Number(prevDRows[0].last_page_count);
          }
        }
      } catch {}
    } else {
      const allDevSnaps = (this.networkDeviceSnapshots || [])
        .filter((s) => Number(s.device_id) === devId && Number(s.page_count || 0) > 0)
        .sort((a, b) => new Date(a.recorded_at || 0).getTime() - new Date(b.recorded_at || 0).getTime());

      for (const s of allDevSnaps) {
        const ts = new Date(s.recorded_at || 0).getTime();
        if (ts < periodStartMs) {
          baselineCount = Number(s.page_count);
        } else {
          periodSnaps.push(s);
        }
      }

      if (this.networkPrinterDailyCounters) {
        let latestPrevDate = '';
        for (const row of this.networkPrinterDailyCounters.values()) {
          if (Number(row.device_id) !== devId) continue;
          if (row.count_date < periodStartKey && row.count_date > latestPrevDate) {
            latestPrevDate = row.count_date;
            if (baselineCount === null && Number(row.last_page_count) > 0) {
              baselineCount = Number(row.last_page_count);
            }
          } else if (row.count_date >= periodStartKey && row.count_date <= todayKey) {
            const first = Number(row.first_page_count || 0);
            const last = Number(row.last_page_count || 0);
            const rawDelta = Math.max(0, Number(row.pages_delta || 0));
            const safeDailyDelta =
              first > 0 && last >= first ? Math.min(rawDelta, last - first) : rawDelta;
            dailyRows.push({
              count_date: row.count_date,
              first_page_count: first,
              last_page_count: last,
              pages_delta: safeDailyDelta,
              samples_count: Number(row.samples_count || 0),
            });
          }
        }
        dailyRows.sort((a, b) => a.count_date.localeCompare(b.count_date));
      }
    }

    const bursts = [];
    const hourMap = new Map();
    const dayMap = new Map();
    let prevCount = baselineCount;
    let todayFromSnaps = 0;
    let periodFromSnaps = 0;

    for (const s of periodSnaps) {
      const pc = Number(s.page_count || 0);
      if (pc <= 0) continue;
      if (prevCount === null) {
        prevCount = pc;
        continue;
      }
      if (pc > prevCount) {
        const delta = pc - prevCount;
        if (delta <= MAX_SNMP_COUNTER_DELTA) {
          const atIso =
            s.recorded_at instanceof Date ? s.recorded_at.toISOString() : String(s.recorded_at || '');
          bursts.push({
            at: atIso,
            delta_pages: delta,
            from_count: prevCount,
            to_count: pc,
          });
          const dKey = toBrazilDateKey(s.recorded_at);
          const hKey = toBrazilHourKey(s.recorded_at);
          if (dKey === todayKey) todayFromSnaps += delta;
          periodFromSnaps += delta;
          hourMap.set(hKey, (hourMap.get(hKey) || 0) + delta);
          dayMap.set(dKey, (dayMap.get(dKey) || 0) + delta);
        }
        prevCount = pc;
      } else if (pc < prevCount) {
        // Contador resetado na impressora (ex: troca de placa/reset de fábrica)
        prevCount = pc;
      }
    }

    let todayDailyDelta = 0;
    let periodDailyDelta = 0;
    for (const dr of dailyRows) {
      periodDailyDelta += dr.pages_delta;
      if (dr.count_date === todayKey) todayDailyDelta = Math.max(todayDailyDelta, dr.pages_delta);
      if (safeDays > 1) {
        dayMap.set(dr.count_date, Math.max(dayMap.get(dr.count_date) || 0, dr.pages_delta));
      }
    }

    let snmpSeries = [];
    if (safeDays === 1) {
      if (hourMap.size > 0) {
        const hours = [...hourMap.keys()].map((h) => Number(h)).sort((a, b) => a - b);
        const minH = hours[0];
        const maxH = hours[hours.length - 1];
        const span = [];
        for (let h = minH; h <= maxH; h += 1) {
          const key = String(h).padStart(2, '0');
          span.push({ key, label: `${key}h`, pages: hourMap.get(key) || 0 });
        }
        snmpSeries = span.slice(-18);
      }
    } else {
      const seriesDays = Math.min(safeDays, 30);
      const startSeries = new Date(todayStart.getTime() - (seriesDays - 1) * 86400 * 1000);
      for (let i = 0; i < seriesDays; i += 1) {
        const d = new Date(startSeries.getTime() + i * 86400 * 1000);
        const dk = toBrazilDateKey(d);
        snmpSeries.push({
          key: dk,
          label: toBrazilDayLabel(d),
          pages: dayMap.get(dk) || 0,
        });
      }
    }

    const snmpPagesToday = Math.max(todayFromSnaps, todayDailyDelta);
    const snmpPagesPeriod =
      safeDays === 1 ? snmpPagesToday : Math.max(periodFromSnaps, periodDailyDelta);

    // Ciclo #106: deltas P&B vs. Cor (hoje e período) usando o mesmo utilitário consolidado
    const [monoColorTodayMap, monoColorPeriodMap] = await Promise.all([
      this.getPrinterSnmpPageDeltas({
        deviceIds: [devId],
        sinceDate: todayStart,
        untilDate: now,
      }),
      safeDays === 1
        ? Promise.resolve(null)
        : this.getPrinterSnmpPageDeltas({
            deviceIds: [devId],
            sinceDate: periodStart,
            untilDate: now,
          }),
    ]);
    const mcToday = monoColorTodayMap.get(devId) || { delta_mono_pages: 0, delta_color_pages: 0 };
    const mcPeriod =
      safeDays === 1
        ? mcToday
        : monoColorPeriodMap?.get(devId) || { delta_mono_pages: 0, delta_color_pages: 0 };

    return {
      snmp_pages_today: snmpPagesToday,
      snmp_pages_period: snmpPagesPeriod,
      snmp_pages_mono_today: Number(mcToday.delta_mono_pages || 0),
      snmp_pages_color_today: Number(mcToday.delta_color_pages || 0),
      snmp_pages_mono_period: Number(mcPeriod.delta_mono_pages || 0),
      snmp_pages_color_period: Number(mcPeriod.delta_color_pages || 0),
      samples: periodSnaps.length,
      snmp_series: snmpSeries,
      snmp_bursts: bursts.reverse().slice(0, 25),
    };
  }

  // ===========================================================================
  // CICLO #86 — INVENTÁRIO DE SOFTWARES INSTALADOS NAS ESTAÇÕES
  // ===========================================================================

  normalizeSoftwareItems(rawList = []) {
    if (!Array.isArray(rawList)) return [];
    const seen = new Set();
    const cleaned = [];
    for (const raw of rawList) {
      if (!raw || typeof raw !== 'object') continue;
      const rawName = String(raw.software_name ?? raw.name ?? raw.display_name ?? '')
        .replace(/[\u0000-\u001F\u007F]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (!rawName || rawName.length < 2) continue;
      const softwareName = rawName.slice(0, 220);

      const rawVersion = String(raw.version ?? raw.display_version ?? '')
        .replace(/[\u0000-\u001F\u007F]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const version = rawVersion ? rawVersion.slice(0, 100) : null;

      const rawPublisher = String(raw.publisher ?? '')
        .replace(/[\u0000-\u001F\u007F]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const publisher = rawPublisher ? rawPublisher.slice(0, 180) : null;

      let installDate = null;
      const rawDate = String(raw.install_date ?? '')
        .replace(/[\u0000-\u001F\u007F]+/g, '')
        .trim();
      if (/^\d{8}$/.test(rawDate)) {
        installDate = `${rawDate.slice(0, 4)}-${rawDate.slice(4, 6)}-${rawDate.slice(6, 8)}`;
      } else if (rawDate) {
        installDate = rawDate.slice(0, 32);
      }

      const rawSize = Number(raw.size_kb ?? raw.estimated_size_kb ?? 0);
      const sizeKb =
        Number.isFinite(rawSize) && rawSize > 0
          ? Math.min(2147483647, Math.round(rawSize))
          : null;

      const scopeToken = String(raw.install_scope ?? raw.scope ?? 'MACHINE')
        .trim()
        .toUpperCase();
      const installScope = scopeToken === 'USER' ? 'USER' : 'MACHINE';

      const dedupKey = `${softwareName.toLowerCase()}|${(version || '').toLowerCase()}|${installScope}`;
      if (seen.has(dedupKey)) continue;
      seen.add(dedupKey);

      cleaned.push({
        software_name: softwareName,
        version,
        publisher,
        install_date: installDate,
        size_kb: sizeKb,
        install_scope: installScope,
      });
    }

    cleaned.sort(
      (a, b) =>
        a.software_name.localeCompare(b.software_name, 'pt-BR', { sensitivity: 'base' }) ||
        String(a.version || '').localeCompare(String(b.version || '')) ||
        a.install_scope.localeCompare(b.install_scope)
    );

    return cleaned.slice(0, 500);
  }

  computeSoftwareListHash(items = []) {
    const canonical = items
      .map(
        (it) =>
          `${it.software_name.toLowerCase()}|${(it.version || '').toLowerCase()}|${(
            it.publisher || ''
          ).toLowerCase()}|${it.install_scope}`
      )
      .join('\n');
    return crypto.createHash('sha256').update(canonical, 'utf8').digest('hex');
  }

  async syncMachineInstalledSoftware(machineId, { installedSoftware, softwareHash } = {}) {
    const id = Number(machineId);
    if (!Number.isFinite(id) || id <= 0) {
      return { synced: false, count: 0, software_hash: null, needs_full_sync: false };
    }

    const cleanProvidedHash = /^[a-f0-9]{64}$/i.test(String(softwareHash || '').trim())
      ? String(softwareHash).trim().toLowerCase()
      : null;

    // Caso A: lista completa enviada pelo agente
    if (Array.isArray(installedSoftware)) {
      const items = this.normalizeSoftwareItems(installedSoftware);
      const effectiveHash = cleanProvidedHash || this.computeSoftwareListHash(items);
      const nowIso = new Date().toISOString();

      if (this.mode === 'mysql') {
        const [[currentRow]] = await this.pool.execute(
          'SELECT software_hash, software_count FROM machines WHERE id = ? LIMIT 1',
          [id]
        );
        const [[existingCountRow]] = await this.pool.execute(
          'SELECT COUNT(*) AS cnt FROM machine_installed_software WHERE machine_id = ?',
          [id]
        );
        const existingRowCount = Number(existingCountRow?.cnt || 0);

        if (
          currentRow &&
          currentRow.software_hash === effectiveHash &&
          existingRowCount === items.length
        ) {
          await this.pool.execute(
            'UPDATE machines SET software_count = ?, software_updated_at = NOW() WHERE id = ?',
            [items.length, id]
          );
          return {
            synced: false,
            unchanged: true,
            count: items.length,
            software_hash: effectiveHash,
            software_updated_at: nowIso,
            needs_full_sync: false,
          };
        }

        const conn = await this.pool.getConnection();
        try {
          await conn.beginTransaction();
          await conn.execute('DELETE FROM machine_installed_software WHERE machine_id = ?', [id]);
          const chunkSize = 100;
          for (let i = 0; i < items.length; i += chunkSize) {
            const slice = items.slice(i, i + chunkSize);
            const placeholders = slice.map(() => '(?, ?, ?, ?, ?, ?, ?, NOW())').join(', ');
            const params = [];
            for (const item of slice) {
              params.push(
                id,
                item.software_name,
                item.version,
                item.publisher,
                item.install_date,
                item.size_kb,
                item.install_scope
              );
            }
            await conn.execute(
              `INSERT INTO machine_installed_software
                 (machine_id, software_name, version, publisher, install_date, size_kb, install_scope, updated_at)
               VALUES ${placeholders}`,
              params
            );
          }
          await conn.execute(
            'UPDATE machines SET software_count = ?, software_hash = ?, software_updated_at = NOW() WHERE id = ?',
            [items.length, effectiveHash, id]
          );
          await conn.commit();
        } catch (err) {
          await conn.rollback();
          throw err;
        } finally {
          conn.release();
        }

        return {
          synced: true,
          unchanged: false,
          count: items.length,
          software_hash: effectiveHash,
          software_updated_at: nowIso,
          needs_full_sync: false,
        };
      }

      // Modo memory
      const rows = items.map((item, idx) => ({
        id: idx + 1,
        machine_id: id,
        ...item,
        updated_at: nowIso,
      }));
      this.machineInstalledSoftware.set(id, rows);
      const memMachine = this.machines.find((m) => Number(m.id) === id);
      if (memMachine) {
        memMachine.software_count = rows.length;
        memMachine.software_hash = effectiveHash;
        memMachine.software_updated_at = nowIso;
      }
      return {
        synced: true,
        unchanged: false,
        count: rows.length,
        software_hash: effectiveHash,
        software_updated_at: nowIso,
        needs_full_sync: false,
      };
    }

    // Caso B: heartbeat delta (apenas software_hash enviado sem lista completa)
    if (cleanProvidedHash) {
      if (this.mode === 'mysql') {
        const [[currentRow]] = await this.pool.execute(
          'SELECT software_hash, software_count, software_updated_at FROM machines WHERE id = ? LIMIT 1',
          [id]
        );
        if (currentRow && currentRow.software_hash === cleanProvidedHash) {
          return {
            synced: false,
            unchanged: true,
            count: Number(currentRow.software_count || 0),
            software_hash: cleanProvidedHash,
            software_updated_at: currentRow.software_updated_at || null,
            needs_full_sync: false,
          };
        }
        return {
          synced: false,
          unchanged: false,
          count: Number(currentRow?.software_count || 0),
          software_hash: currentRow?.software_hash || null,
          needs_full_sync: true,
        };
      }

      const memMachine = this.machines.find((m) => Number(m.id) === id);
      if (
        memMachine &&
        memMachine.software_hash === cleanProvidedHash &&
        this.machineInstalledSoftware.has(id)
      ) {
        return {
          synced: false,
          unchanged: true,
          count: Number(memMachine.software_count || 0),
          software_hash: cleanProvidedHash,
          software_updated_at: memMachine.software_updated_at || null,
          needs_full_sync: false,
        };
      }
      return {
        synced: false,
        unchanged: false,
        count: Number(memMachine?.software_count || 0),
        software_hash: memMachine?.software_hash || null,
        needs_full_sync: true,
      };
    }

    return { synced: false, unchanged: true, count: null, software_hash: null, needs_full_sync: false };
  }

  async listMachineInstalledSoftware(machineId) {
    const id = Number(machineId);
    const machine = await this.findMachineById(id);
    if (!machine) return null;

    if (this.mode === 'mysql') {
      const [rows] = await this.pool.execute(
        `SELECT id, machine_id, software_name, version, publisher, install_date, size_kb, install_scope, updated_at
           FROM machine_installed_software
          WHERE machine_id = ?
          ORDER BY software_name ASC, version DESC`,
        [id]
      );
      return {
        machine_id: id,
        hostname: machine.hostname,
        agent_version: machine.agent_version,
        software_count: rows.length,
        software_hash: machine.software_hash || null,
        software_updated_at: machine.software_updated_at || (rows[0]?.updated_at ?? null),
        items: rows,
      };
    }

    const items = (this.machineInstalledSoftware.get(id) || []).slice();
    return {
      machine_id: id,
      hostname: machine.hostname,
      agent_version: machine.agent_version,
      software_count: items.length,
      software_hash: machine.software_hash || null,
      software_updated_at: machine.software_updated_at || (items[0]?.updated_at ?? null),
      items,
    };
  }

  async listFleetInstalledSoftware({ unitId = null, sectorId = null, scope = null, search = '' } = {}) {
    const allMatching = await this.listMachines({
      unitId: unitId ? Number(unitId) : undefined,
      sectorId: sectorId ? Number(sectorId) : undefined,
    });
    const machines = allMatching.filter((m) => !Number(m.is_revoked));
    const machineById = new Map(machines.map((m) => [Number(m.id), m]));
    const cleanScope =
      scope && ['MACHINE', 'USER'].includes(String(scope).trim().toUpperCase())
        ? String(scope).trim().toUpperCase()
        : null;
    const q = String(search || '').trim().toLowerCase();

    let allRows = [];
    if (machines.length > 0) {
      if (this.mode === 'mysql') {
        const ids = machines.map((m) => Number(m.id));
        const placeholders = ids.map(() => '?').join(', ');
        const params = [...ids];
        let sql = `
          SELECT id, machine_id, software_name, version, publisher, install_date, size_kb, install_scope, updated_at
            FROM machine_installed_software
           WHERE machine_id IN (${placeholders})
        `;
        if (cleanScope) {
          sql += ' AND install_scope = ?';
          params.push(cleanScope);
        }
        sql += ' ORDER BY software_name ASC';
        const [rows] = await this.pool.execute(sql, params);
        allRows = rows;
      } else {
        for (const m of machines) {
          const rows = this.machineInstalledSoftware.get(Number(m.id)) || [];
          for (const row of rows) {
            if (cleanScope && row.install_scope !== cleanScope) continue;
            allRows.push(row);
          }
        }
      }
    }

    const inventoriedMachineIds = new Set();
    let userScopeInstallations = 0;
    const groups = new Map();

    for (const row of allRows) {
      const m = machineById.get(Number(row.machine_id));
      if (!m) continue;
      inventoriedMachineIds.add(Number(m.id));
      if (row.install_scope === 'USER') userScopeInstallations += 1;

      if (q) {
        const hay = `${row.software_name || ''} ${row.publisher || ''} ${row.version || ''} ${m.hostname || ''}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }

      const normName = String(row.software_name || '').trim().toLowerCase();
      const normPub = String(row.publisher || '').trim().toLowerCase();
      const groupKey = `${normName}||${normPub}`;

      let group = groups.get(groupKey);
      if (!group) {
        group = {
          key: groupKey,
          software_name: row.software_name,
          publisher: row.publisher || null,
          install_count: 0,
          machineIds: new Set(),
          versionsSet: new Set(),
          scopesSet: new Set(),
          sizeSumKb: 0,
          sizeCount: 0,
          machines: [],
        };
        groups.set(groupKey, group);
      }

      group.install_count += 1;
      group.machineIds.add(Number(m.id));
      if (row.version) group.versionsSet.add(row.version);
      group.scopesSet.add(row.install_scope || 'MACHINE');
      if (Number(row.size_kb) > 0) {
        group.sizeSumKb += Number(row.size_kb);
        group.sizeCount += 1;
      }

      group.machines.push({
        machine_id: Number(m.id),
        hostname: m.hostname,
        unit_id: m.unit_id,
        unit_name: m.unit_name,
        sector_id: m.sector_id,
        sector_name: m.sector_name,
        health_status: m.health_status,
        ip_address: m.ip_address,
        version: row.version || null,
        install_scope: row.install_scope || 'MACHINE',
        install_date: row.install_date || null,
        size_kb: row.size_kb ? Number(row.size_kb) : null,
      });
    }

    // Também contabiliza máquinas que já sincronizaram lista (mesmo filtrada por busca)
    for (const m of machines) {
      if (Number(m.software_count) > 0 || m.software_updated_at) {
        inventoriedMachineIds.add(Number(m.id));
      }
    }

    const catalog = [...groups.values()]
      .map((g) => ({
        key: g.key,
        software_name: g.software_name,
        publisher: g.publisher,
        install_count: g.install_count,
        machine_count: g.machineIds.size,
        versions: [...g.versionsSet].sort((a, b) => b.localeCompare(a, undefined, { numeric: true })),
        scopes: [...g.scopesSet].sort(),
        avg_size_kb: g.sizeCount > 0 ? Math.round(g.sizeSumKb / g.sizeCount) : null,
        machines: g.machines.sort((a, b) =>
          String(a.hostname || '').localeCompare(String(b.hostname || ''), 'pt-BR')
        ),
      }))
      .sort(
        (a, b) =>
          b.machine_count - a.machine_count ||
          a.software_name.localeCompare(b.software_name, 'pt-BR', { sensitivity: 'base' })
      );

    const totalInstallations = catalog.reduce((acc, item) => acc + item.install_count, 0);

    const inventoriedMachinesList = machines
      .filter((m) => inventoriedMachineIds.has(Number(m.id)))
      .map((m) => ({
        machine_id: Number(m.id),
        hostname: m.hostname,
        unit_id: m.unit_id,
        unit_name: m.unit_name,
        sector_id: m.sector_id,
        sector_name: m.sector_name,
        health_status: m.health_status,
        ip_address: m.ip_address,
      }))
      .sort((a, b) =>
        String(a.hostname || '').localeCompare(String(b.hostname || ''), 'pt-BR', {
          numeric: true,
          sensitivity: 'base',
        })
      );

    return {
      summary: {
        distinct_titles: catalog.length,
        total_installations: totalInstallations,
        inventoried_machines: inventoriedMachineIds.size,
        total_machines: machines.length,
        user_scope_installations: userScopeInstallations,
      },
      inventoried_machines_list: inventoriedMachinesList,
      catalog,
    };
  }

  // ===========================================================================
  // CICLO #89 — LIMITES CONFIGURÁVEIS DE ATENÇÃO E CRITICIDADE (CPU/RAM/DISCO/TEMP)
  // ===========================================================================

  async getHealthAlertThresholds() {
    if (this.mode === 'mysql') {
      try {
        const [[row]] = await this.pool.query(
          'SELECT * FROM health_alert_thresholds WHERE id = 1 LIMIT 1'
        );
        if (row) return normalizeHealthThresholds(row);
      } catch {
        // Retorna padrão caso tabela ainda esteja pendente
      }
      return { ...DEFAULT_HEALTH_THRESHOLDS };
    }
    return normalizeHealthThresholds(this.healthThresholds);
  }

  async updateHealthAlertThresholds(payload = {}, userId = null) {
    const normalized = normalizeHealthThresholds(payload);
    if (this.mode === 'mysql') {
      await this.pool.execute(
        `INSERT INTO health_alert_thresholds
           (id, cpu_warning_pct, cpu_critical_pct, ram_warning_pct, ram_critical_pct,
            disk_warning_pct, disk_critical_pct, temp_warning_c, temp_critical_c,
            alert_on_spooler_stopped, updated_by_user_id)
         VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           cpu_warning_pct = VALUES(cpu_warning_pct),
           cpu_critical_pct = VALUES(cpu_critical_pct),
           ram_warning_pct = VALUES(ram_warning_pct),
           ram_critical_pct = VALUES(ram_critical_pct),
           disk_warning_pct = VALUES(disk_warning_pct),
           disk_critical_pct = VALUES(disk_critical_pct),
           temp_warning_c = VALUES(temp_warning_c),
           temp_critical_c = VALUES(temp_critical_c),
           alert_on_spooler_stopped = VALUES(alert_on_spooler_stopped),
           updated_by_user_id = VALUES(updated_by_user_id),
           updated_at = NOW()`,
        [
          normalized.cpu_warning_pct,
          normalized.cpu_critical_pct,
          normalized.ram_warning_pct,
          normalized.ram_critical_pct,
          normalized.disk_warning_pct,
          normalized.disk_critical_pct,
          normalized.temp_warning_c,
          normalized.temp_critical_c,
          normalized.alert_on_spooler_stopped ? 1 : 0,
          userId ? Number(userId) : null,
        ]
      );
      return this.getHealthAlertThresholds();
    }
    this.healthThresholds = { ...normalized };
    return { ...this.healthThresholds };
  }

  async reevaluateOnlineMachinesHealth(thresholds) {
    const t = normalizeHealthThresholds(thresholds);
    const changed = [];
    if (this.mode === 'mysql') {
      const [rows] = await this.pool.query(
        `SELECT id, cpu_usage_pct, ram_usage_pct, disk_usage_pct, temperature_c,
                spooler_running, health_status, is_revoked
           FROM machines
          WHERE COALESCE(is_revoked, 0) = 0 AND health_status <> 'OFFLINE'`
      );
      for (const m of rows) {
        const evalRes = evaluateMachineHealth(m, t);
        if (evalRes.health_status !== m.health_status) {
          await this.pool.execute('UPDATE machines SET health_status = ? WHERE id = ?', [
            evalRes.health_status,
            m.id,
          ]);
          const refreshed = await this.findMachineById(m.id);
          if (refreshed) changed.push({ machine: refreshed, evaluation: evalRes });
        }
      }
      return changed;
    }

    for (const m of this.machines) {
      if (Number(m.is_revoked) || m.health_status === 'OFFLINE') continue;
      const evalRes = evaluateMachineHealth(m, t);
      if (evalRes.health_status !== m.health_status) {
        m.health_status = evalRes.health_status;
        m.updated_at = new Date().toISOString();
        const refreshed = await this.findMachineById(m.id);
        if (refreshed) changed.push({ machine: refreshed, evaluation: evalRes });
      }
    }
    return changed;
  }
}

const repository = new RmmRepository();
module.exports = repository;
