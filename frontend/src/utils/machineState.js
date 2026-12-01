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
    bg: 'rgba(255, 255, 255, 0.96)',
    pillBg: 'rgba(45, 106, 79, 0.11)',
    border: 'rgba(45, 106, 79, 0.34)',
    emissive: 1.35,
  },
  WARNING: {
    key: 'WARNING',
    accent: '#B45309',
    beacon: '#D97706',
    text: '#92400E',
    bg: 'rgba(255, 252, 244, 0.97)',
    pillBg: 'rgba(180, 83, 9, 0.13)',
    border: 'rgba(180, 83, 9, 0.52)',
    emissive: 1.85,
  },
  CRITICAL: {
    key: 'CRITICAL',
    accent: '#C81E1E',
    beacon: '#DC2626',
    text: '#991B1B',
    bg: 'rgba(255, 248, 248, 0.98)',
    pillBg: 'rgba(200, 30, 30, 0.13)',
    border: 'rgba(200, 30, 30, 0.62)',
    emissive: 2.3,
  },
  OFFLINE: {
    key: 'OFFLINE',
    accent: '#64748B',
    beacon: '#475569',
    text: '#475569',
    bg: 'rgba(248, 250, 252, 0.95)',
    pillBg: 'rgba(100, 116, 139, 0.13)',
    border: 'rgba(100, 116, 139, 0.42)',
    emissive: 0.0,
  },
  OFFLINE_24H: {
    key: 'OFFLINE_24H',
    accent: '#C2410C',
    beacon: '#EA580C',
    text: '#9A3412',
    bg: 'rgba(255, 247, 237, 0.98)',
    pillBg: 'rgba(234, 88, 12, 0.16)',
    border: 'rgba(234, 88, 12, 0.68)',
    emissive: 0.0,
  },
};

export const SELECTION_ACCENT = '#2563EB';
export const MESSAGE_ACCENT = '#0F766E';
export const IDLE_ACCENT = '#475569';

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
