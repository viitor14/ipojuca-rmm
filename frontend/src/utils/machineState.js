import { isAgentOutdated } from '../styles/theme';

export const INACTIVITY_ALERT_SECONDS = 86400; // 24 horas
export const IDLE_THRESHOLD_SECONDS = 180; // 3 minutos (mesmo limiar de DiagnosticDrawer e App)

export const OPERATIONAL_FILTERS = [
  { id: 'ALL', label: 'Todos' },
  { id: 'ONLINE', label: 'Online' },
  { id: 'WARNING', label: 'Atenção' },
  { id: 'CRITICAL', label: 'Crítico' },
  { id: 'OFFLINE', label: 'Offline' },
  { id: 'OFFLINE_24H', label: 'Offline >24h' },
  { id: 'IDLE', label: 'Ociosos' },
  { id: 'MESSAGES', label: 'Mensagens' },
];

export const OPERATIONAL_VISUALS = {
  NORMAL: {
    key: 'NORMAL',
    accent: '#2D6A4F',
    beacon: '#2D6A4F',
    text: '#1B4332',
    bg: 'rgba(255, 255, 255, 0.88)',
    pillBg: 'rgba(45, 106, 79, 0.10)',
    border: 'rgba(30, 36, 32, 0.13)',
    emissive: 1.35,
  },
  WARNING: {
    key: 'WARNING',
    accent: '#B45309',
    beacon: '#D97706',
    text: '#92400E',
    bg: 'rgba(255, 252, 245, 0.96)',
    pillBg: 'rgba(180, 83, 9, 0.11)',
    border: 'rgba(180, 83, 9, 0.36)',
    emissive: 1.85,
  },
  CRITICAL: {
    key: 'CRITICAL',
    accent: '#C81E1E',
    beacon: '#DC2626',
    text: '#991B1B',
    bg: 'rgba(255, 250, 250, 0.97)',
    pillBg: 'rgba(200, 30, 30, 0.11)',
    border: 'rgba(200, 30, 30, 0.42)',
    emissive: 2.3,
  },
  OFFLINE: {
    key: 'OFFLINE',
    accent: '#64748B',
    beacon: '#475569',
    text: '#475569',
    bg: 'rgba(248, 250, 252, 0.91)',
    pillBg: 'rgba(100, 116, 139, 0.11)',
    border: 'rgba(100, 116, 139, 0.28)',
    emissive: 0.0,
  },
  OFFLINE_24H: {
    key: 'OFFLINE_24H',
    accent: '#C2410C',
    beacon: '#EA580C',
    text: '#9A3412',
    bg: 'rgba(255, 248, 241, 0.97)',
    pillBg: 'rgba(234, 88, 12, 0.13)',
    border: 'rgba(234, 88, 12, 0.48)',
    emissive: 0.0,
  },
};

export const SELECTION_ACCENT = '#2563EB';
export const MESSAGE_ACCENT = '#0F766E';
export const IDLE_ACCENT = '#475569';

export const CHASSIS_LABELS = {
  DESKTOP: 'Desktop',
  LAPTOP: 'Notebook',
  MINI_PC: 'Mini PC',
  ALL_IN_ONE: 'All-in-One',
  SERVER: 'Servidor',
  UNKNOWN: 'Desktop',
};

export const CHASSIS_OPTIONS = [
  { value: 'DESKTOP', label: 'Desktop' },
  { value: 'LAPTOP', label: 'Notebook' },
  { value: 'MINI_PC', label: 'Mini PC' },
  { value: 'ALL_IN_ONE', label: 'All-in-One' },
  { value: 'SERVER', label: 'Servidor' },
];

/**
 * Classificação única do tipo físico de estação (Desktop × Notebook × Mini PC × All-in-One × Servidor).
 * Prioriza chassis_type/inferred_chassis do backend/agente, com fallback inteligente por modelo/bateria/CPU.
 */
export function resolveMachineChassis(machine = {}) {
  const raw = String(machine?.inferred_chassis || machine?.chassis_type || '')
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, '_');
  if (raw && raw !== 'UNKNOWN' && CHASSIS_LABELS[raw]) return raw;
  if (Number(machine?.battery_present) === 1 || machine?.battery_present === true) return 'LAPTOP';

  const text = `${machine?.manufacturer || ''} ${machine?.model || ''} ${machine?.cpu_model || ''}`.toLowerCase();
  if (/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(text)) return 'SERVER';
  if (/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(text)) return 'ALL_IN_ONE';
  if (/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(text)) return 'MINI_PC';
  if (/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(text)) {
    return 'LAPTOP';
  }
  if (/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String(machine?.cpu_model || ''))) {
    return 'LAPTOP';
  }
  return 'DESKTOP';
}

export function formatChassisLabel(chassisOrMachine) {
  const key =
    typeof chassisOrMachine === 'string'
      ? String(chassisOrMachine).trim().toUpperCase().replace(/[\s-]+/g, '_')
      : resolveMachineChassis(chassisOrMachine);
  return CHASSIS_LABELS[key] || 'Desktop';
}

const NOMINAL_RAM_STEPS_GB = [2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96, 128, 256];

export function resolveNominalRamGb(machine = {}) {
  const mb = Number(machine?.ram_total_mb || 0);
  const rawGb = mb > 0 ? mb / 1024 : Number(machine?.ram_total_gb || 0);
  if (!Number.isFinite(rawGb) || rawGb <= 0) return 0;
  for (const step of NOMINAL_RAM_STEPS_GB) {
    if (rawGb <= step + 0.25) return step;
  }
  return Math.ceil(rawGb / 2) * 2;
}

/**
 * Formata tempo offline curto para etiquetas (ex.: 45M, 2H, 26H, 2D).
 * Mantém horas até 47h (ex.: 26H) e dias a partir de 48h (ex.: 2D).
 */
export function formatCompactDuration(totalSeconds) {
  const s = Math.max(0, Math.floor(Number(totalSeconds || 0)));
  if (s < 60) return '<1M';
  const mins = Math.floor(s / 60);
  if (mins < 60) return `${mins}M`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 48) return `${hrs}H`;
  return `${Math.floor(hrs / 24)}D`;
}

/**
 * Abrevia hostnames longos preservando prefixo e sufixo numérico no zoom intermediário.
 */
export function abbreviateHostname(hostname, maxLen = 14) {
  const clean = String(hostname || 'ESTAÇÃO').trim();
  if (clean.length <= maxLen) return clean;
  const tailMatch = clean.match(/([-_]?\d{1,3})$/);
  if (tailMatch && tailMatch[1].length <= 4) {
    const tail = tailMatch[1];
    const headLen = Math.max(5, maxLen - tail.length - 1);
    return `${clean.slice(0, headLen)}…${tail}`;
  }
  return `${clean.slice(0, maxLen - 1)}…`;
}

/**
 * Deriva o estado operacional unificado da máquina usando exclusivamente
 * os dados reais retornados pelo backend (sem segunda fonte de verdade).
 */
export function deriveMachineOperationalState(machine, nowMs = Date.now()) {
  const rawHealth = ['NORMAL', 'WARNING', 'CRITICAL', 'OFFLINE'].includes(machine?.health_status)
    ? machine.health_status
    : 'NORMAL';
  const isOffline = rawHealth === 'OFFLINE';

  const parsedLastSeen = machine?.last_seen_at ? Date.parse(machine.last_seen_at) : NaN;
  const hasValidLastSeen = Number.isFinite(parsedLastSeen);
  const offlineSeconds =
    isOffline && hasValidLastSeen
      ? Math.max(0, Math.floor((nowMs - parsedLastSeen) / 1000))
      : null;
  const isOffline24h = Boolean(
    isOffline && hasValidLastSeen && offlineSeconds >= INACTIVITY_ALERT_SECONDS
  );

  // Só classifica ociosidade se o agente enviar idle_seconds confiável (>= v2.3.0) e máquina estiver ONLINE
  const isLegacyAgent = isAgentOutdated(machine?.agent_version, '2.3.0');
  const rawIdle = machine?.idle_seconds;
  const hasReliableIdle =
    !isOffline &&
    !isLegacyAgent &&
    rawIdle !== null &&
    rawIdle !== undefined &&
    Number.isFinite(Number(rawIdle));
  const idleSeconds = hasReliableIdle ? Math.max(0, Math.floor(Number(rawIdle))) : null;
  const isOnlineIdle = Boolean(hasReliableIdle && idleSeconds >= IDLE_THRESHOLD_SECONDS);
  const isIdle24h = Boolean(hasReliableIdle && idleSeconds >= INACTIVITY_ALERT_SECONDS);

  const pendingMessages = Math.max(0, Math.floor(Number(machine?.pending_messages_count || 0)));

  const visualKey = isOffline24h ? 'OFFLINE_24H' : rawHealth;
  const visual = OPERATIONAL_VISUALS[visualKey] || OPERATIONAL_VISUALS.NORMAL;

  let statusLabel = 'ONLINE';
  let compactStatusLabel = 'ONLINE';
  if (rawHealth === 'CRITICAL') {
    statusLabel = 'CRÍTICO';
    compactStatusLabel = 'CRÍTICO';
  } else if (rawHealth === 'WARNING') {
    statusLabel = 'ATENÇÃO';
    compactStatusLabel = 'ATENÇÃO';
  } else if (isOffline) {
    if (hasValidLastSeen) {
      const dur = formatCompactDuration(offlineSeconds);
      statusLabel = `OFFLINE · ${dur}`;
      compactStatusLabel = isOffline24h ? `OFF · ${dur}` : `OFFLINE · ${dur}`;
    } else {
      statusLabel = 'OFFLINE';
      compactStatusLabel = 'OFFLINE';
    }
  } else if (isOnlineIdle) {
    statusLabel = 'ONLINE · OCIOSO';
    compactStatusLabel = 'OCIOSO';
  }

  let priority = 15;
  if (rawHealth === 'CRITICAL') priority = 90;
  else if (isOffline24h) priority = 72;
  else if (rawHealth === 'WARNING') priority = 58;
  else if (isOffline) priority = 34;
  else if (isOnlineIdle) priority = 24;

  if (pendingMessages > 0) {
    priority += 50 + Math.min(20, pendingMessages * 4);
  }

  return {
    rawHealth,
    visualKey,
    visual,
    isOnline: !isOffline,
    isOffline,
    isOffline24h,
    hasValidLastSeen,
    offlineSeconds,
    offlineDurationShort:
      isOffline && hasValidLastSeen ? formatCompactDuration(offlineSeconds) : null,
    hasReliableIdle,
    idleSeconds,
    idleDurationShort:
      hasReliableIdle && idleSeconds >= 60 ? formatCompactDuration(idleSeconds) : null,
    isOnlineIdle,
    isIdle24h,
    pendingMessages,
    statusLabel,
    compactStatusLabel,
    priority,
  };
}

export function matchesOperationalFilter(machine, filterId = 'ALL', nowMs = Date.now()) {
  if (!filterId || filterId === 'ALL') return true;
  const st = deriveMachineOperationalState(machine, nowMs);
  switch (filterId) {
    case 'ONLINE':
      return st.isOnline;
    case 'WARNING':
      return st.rawHealth === 'WARNING';
    case 'CRITICAL':
      return st.rawHealth === 'CRITICAL';
    case 'OFFLINE':
      return st.isOffline;
    case 'OFFLINE_24H':
      return st.isOffline24h;
    case 'IDLE':
      return st.isOnlineIdle;
    case 'MESSAGES':
      return st.pendingMessages > 0;
    default:
      return true;
  }
}

export function computeUnitOperationalSummary(machines = [], nowMs = Date.now()) {
  const summary = {
    total: 0,
    online: 0,
    normal: 0,
    warning: 0,
    critical: 0,
    offline: 0,
    offline24h: 0,
    idle: 0,
    supportsIdleCount: 0,
    withMessages: 0,
    totalPendingMessages: 0,
  };

  for (const m of machines) {
    const st = deriveMachineOperationalState(m, nowMs);
    summary.total += 1;
    if (st.isOnline) summary.online += 1;
    if (st.rawHealth === 'NORMAL') summary.normal += 1;
    else if (st.rawHealth === 'WARNING') summary.warning += 1;
    else if (st.rawHealth === 'CRITICAL') summary.critical += 1;
    else if (st.rawHealth === 'OFFLINE') summary.offline += 1;
    if (st.isOffline24h) summary.offline24h += 1;
    if (st.hasReliableIdle) summary.supportsIdleCount += 1;
    if (st.isOnlineIdle) summary.idle += 1;
    if (st.pendingMessages > 0) {
      summary.withMessages += 1;
      summary.totalPendingMessages += st.pendingMessages;
    }
  }
  return summary;
}
