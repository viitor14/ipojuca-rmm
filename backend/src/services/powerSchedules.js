/**
 * Motor de Políticas Seguras de Desligamento Automático Fora do Expediente (Ciclo #75)
 * Responsáveis: @lead, @security, @engineer
 *
 * Hierarquia de precedência: MACHINE > SECTOR > UNIT > GLOBAL.
 * Proteções obrigatórias:
 * - Unidades marcadas 24h (ou UPA/HOSPITAL quando respect_unit_24h=1) nunca sofrem desligamento automático.
 * - Máquinas com chassis_type = 'SERVER' são protegidas contra regras amplas (GLOBAL/UNIT/SECTOR).
 */
const crypto = require('crypto');

const ALLOWED_SCOPES = new Set(['GLOBAL', 'UNIT', 'SECTOR', 'MACHINE']);
const ALLOWED_ACTIONS = new Set(['SHUTDOWN', 'HIBERNATE']);
const ALLOWED_EVENT_TYPES = new Set([
  'SCHEDULED_SHUTDOWN',
  'USER_DEFERRED',
  'SKIPPED_24H',
  'SKIPPED_ACTIVE',
  'FAILED',
]);

function parseDaysList(raw) {
  const str = Array.isArray(raw) ? raw.join(',') : String(raw || '1,2,3,4,5');
  const days = str
    .split(',')
    .map((x) => Number(x.trim()))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 7);
  const uniq = Array.from(new Set(days)).sort((a, b) => a - b);
  return uniq.length > 0 ? uniq : [1, 2, 3, 4, 5];
}

function getLocalDateKey(timezone = 'America/Recife') {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone || 'America/Recife',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function normalizeOneTimeDate(raw) {
  if (raw === undefined) return undefined;
  if (raw === null || raw === '') return null;
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  const str = String(raw).trim().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
  const parsed = new Date(`${str}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== str) {
    return null;
  }
  return str;
}

function computeScheduleHash(sched = {}) {
  const canonical = JSON.stringify({
    id: Number(sched.id || 0),
    is_enabled: Boolean(Number(sched.is_enabled ?? 1)),
    shutdown_time: String(sched.shutdown_time || '18:30'),
    days_of_week: String(sched.days_of_week || '1,2,3,4,5'),
    one_time_date: normalizeOneTimeDate(sched.one_time_date) || null,
    action_type: String(sched.action_type || 'SHUTDOWN'),
    warning_minutes: Number(sched.warning_minutes ?? 5),
    allow_user_defer: Boolean(Number(sched.allow_user_defer ?? 1)),
    defer_minutes: Number(sched.defer_minutes ?? 60),
    max_defers_per_day: Number(sched.max_defers_per_day ?? 2),
    skip_if_active_minutes: Number(sched.skip_if_active_minutes ?? 5),
    respect_unit_24h: Boolean(Number(sched.respect_unit_24h ?? 1)),
  });
  return crypto.createHash('sha256').update(canonical).digest('hex');
}

function validateShutdownSchedulePayload(body = {}, { isUpdate = false } = {}) {
  const out = {};

  if (!isUpdate || body.name !== undefined) {
    const name = String(body.name || '').trim().slice(0, 100);
    if (name.length < 3) {
      return { valid: false, error: 'Nome da agenda deve ter ao menos 3 caracteres.' };
    }
    out.name = name;
  }

  if (!isUpdate || body.scope_type !== undefined) {
    const scope = String(body.scope_type || 'UNIT').trim().toUpperCase();
    if (!ALLOWED_SCOPES.has(scope)) {
      return { valid: false, error: 'Escopo inválido (GLOBAL, UNIT, SECTOR ou MACHINE).' };
    }
    out.scope_type = scope;
  }

  if (body.unit_id !== undefined) {
    out.unit_id = body.unit_id === null || body.unit_id === '' ? null : Number(body.unit_id);
  }
  if (body.sector_id !== undefined) {
    out.sector_id = body.sector_id === null || body.sector_id === '' ? null : Number(body.sector_id);
  }
  if (body.machine_id !== undefined) {
    out.machine_id = body.machine_id === null || body.machine_id === '' ? null : Number(body.machine_id);
  }

  const effectiveScope = out.scope_type;
  if (!isUpdate && effectiveScope) {
    if (effectiveScope === 'GLOBAL') {
      out.unit_id = null;
      out.sector_id = null;
      out.machine_id = null;
    } else if (effectiveScope === 'UNIT' && (!Number.isInteger(out.unit_id) || out.unit_id <= 0)) {
      return { valid: false, error: 'Selecione a unidade de saúde para o escopo UNIT.' };
    } else if (effectiveScope === 'SECTOR' && (!Number.isInteger(out.sector_id) || out.sector_id <= 0)) {
      return { valid: false, error: 'Selecione o setor para o escopo SECTOR.' };
    } else if (effectiveScope === 'MACHINE' && (!Number.isInteger(out.machine_id) || out.machine_id <= 0)) {
      return { valid: false, error: 'Selecione a estação para o escopo MACHINE.' };
    }
  }

  if (!isUpdate || body.shutdown_time !== undefined) {
    const t = String(body.shutdown_time || '18:30').trim();
    if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(t)) {
      return { valid: false, error: 'Horário de desligamento inválido (use formato HH:MM, ex.: 18:30).' };
    }
    out.shutdown_time = t;
  }

  if (!isUpdate || body.days_of_week !== undefined) {
    out.days_of_week = parseDaysList(body.days_of_week).join(',');
  }

  if (body.one_time_date !== undefined) {
    if (body.one_time_date === null || String(body.one_time_date).trim() === '') {
      out.one_time_date = null;
    } else {
      const normalizedDate = normalizeOneTimeDate(body.one_time_date);
      if (!normalizedDate) {
        return {
          valid: false,
          error: 'Data pontual inválida (use formato YYYY-MM-DD).',
        };
      }
      out.one_time_date = normalizedDate;
    }
  } else if (!isUpdate) {
    out.one_time_date = null;
  }

  if (!isUpdate || body.action_type !== undefined) {
    const act = String(body.action_type || 'SHUTDOWN').trim().toUpperCase();
    if (!ALLOWED_ACTIONS.has(act)) {
      return { valid: false, error: 'Ação inválida (SHUTDOWN ou HIBERNATE).' };
    }
    out.action_type = act;
  }

  if (!isUpdate || body.warning_minutes !== undefined) {
    const w = Number(body.warning_minutes ?? 5);
    if (!Number.isInteger(w) || w < 1 || w > 30) {
      return { valid: false, error: 'Aviso prévio na bandeja deve estar entre 1 e 30 minutos.' };
    }
    out.warning_minutes = w;
  }

  if (!isUpdate || body.allow_user_defer !== undefined) {
    out.allow_user_defer = body.allow_user_defer === undefined ? true : Boolean(body.allow_user_defer);
  }

  if (!isUpdate || body.defer_minutes !== undefined) {
    const dm = Number(body.defer_minutes ?? 60);
    if (!Number.isInteger(dm) || dm < 15 || dm > 180) {
      return { valid: false, error: 'Tempo de adiamento deve estar entre 15 e 180 minutos.' };
    }
    out.defer_minutes = dm;
  }

  if (!isUpdate || body.max_defers_per_day !== undefined) {
    const md = Number(body.max_defers_per_day ?? 2);
    if (!Number.isInteger(md) || md < 0 || md > 5) {
      return { valid: false, error: 'Máximo de adiamentos por dia deve estar entre 0 e 5.' };
    }
    out.max_defers_per_day = md;
  }

  if (!isUpdate || body.skip_if_active_minutes !== undefined) {
    const sk = Number(body.skip_if_active_minutes ?? 5);
    if (!Number.isInteger(sk) || sk < 0 || sk > 60) {
      return { valid: false, error: 'Janela de atividade recente deve estar entre 0 e 60 minutos.' };
    }
    out.skip_if_active_minutes = sk;
  }

  if (!isUpdate || body.respect_unit_24h !== undefined) {
    out.respect_unit_24h = body.respect_unit_24h === undefined ? true : Boolean(body.respect_unit_24h);
  }

  if (!isUpdate || body.is_enabled !== undefined) {
    out.is_enabled = body.is_enabled === undefined ? true : Boolean(body.is_enabled);
  }

  return { valid: true, data: out };
}

function normalizeStoredSchedule(row) {
  if (!row) return null;
  return {
    id: Number(row.id),
    name: String(row.name || ''),
    scope_type: String(row.scope_type || 'UNIT').toUpperCase(),
    unit_id: row.unit_id ? Number(row.unit_id) : null,
    sector_id: row.sector_id ? Number(row.sector_id) : null,
    machine_id: row.machine_id ? Number(row.machine_id) : null,
    unit_name: row.unit_name || null,
    sector_name: row.sector_name || null,
    machine_hostname: row.machine_hostname || null,
    is_enabled: Boolean(Number(row.is_enabled ?? 1)),
    shutdown_time: String(row.shutdown_time || '18:30'),
    days_of_week: String(row.days_of_week || '1,2,3,4,5'),
    one_time_date: normalizeOneTimeDate(row.one_time_date) || null,
    action_type: String(row.action_type || 'SHUTDOWN').toUpperCase(),
    warning_minutes: Number(row.warning_minutes ?? 5),
    allow_user_defer: Boolean(Number(row.allow_user_defer ?? 1)),
    defer_minutes: Number(row.defer_minutes ?? 60),
    max_defers_per_day: Number(row.max_defers_per_day ?? 2),
    skip_if_active_minutes: Number(row.skip_if_active_minutes ?? 5),
    respect_unit_24h: Boolean(Number(row.respect_unit_24h ?? 1)),
    schedule_hash: String(row.schedule_hash || computeScheduleHash(row)),
    created_by: row.created_by || null,
    updated_by: row.updated_by || null,
    created_at: row.created_at || null,
    updated_at: row.updated_at || null,
  };
}

/**
 * Resolve a agenda efetiva de desligamento automático para uma estação específica.
 */
function resolveEffectiveShutdownScheduleForMachine(
  machine,
  unit,
  unitEnergyOverride,
  schedules = [],
  timezone = 'America/Recife'
) {
  if (!machine) return { active: false, blocked_reason: null, schedule: null, schedule_hash: 'none' };

  const todayKey = getLocalDateKey(timezone);
  const activeList = schedules.filter((s) => {
    if (!Boolean(Number(s.is_enabled ?? 1))) return false;
    const otd = normalizeOneTimeDate(s.one_time_date);
    if (otd && otd < todayKey) return false;
    return true;
  });
  if (activeList.length === 0) {
    return { active: false, blocked_reason: null, schedule: null, schedule_hash: 'none' };
  }

  const mid = Number(machine.id);
  const sid = Number(machine.sector_id || 0);
  const uid = Number(machine.unit_id || 0);

  // Precedência: MACHINE > SECTOR > UNIT > GLOBAL
  const match =
    activeList.find((s) => s.scope_type === 'MACHINE' && Number(s.machine_id) === mid) ||
    activeList.find((s) => s.scope_type === 'SECTOR' && Number(s.sector_id) === sid) ||
    activeList.find((s) => s.scope_type === 'UNIT' && Number(s.unit_id) === uid) ||
    activeList.find((s) => s.scope_type === 'GLOBAL') ||
    null;

  if (!match) {
    return { active: false, blocked_reason: null, schedule: null, schedule_hash: 'none' };
  }

  // Proteção anti-desastre #1: Servidores nunca sofrem desligamento por regra ampla
  if (String(machine.chassis_type || '').toUpperCase() === 'SERVER' && match.scope_type !== 'MACHINE') {
    return { active: false, blocked_reason: 'SERVER_PROTECTED', schedule: null, schedule_hash: 'none' };
  }

  // Proteção anti-desastre #2: Unidades 24h / UPA / Hospital poupadas quando respect_unit_24h = true
  const isUnit24h =
    Boolean(unitEnergyOverride && Number(unitEnergyOverride.is_24h) === 1) ||
    ['UPA', 'HOSPITAL'].includes(String(unit?.unit_type || '').toUpperCase());
  if (Boolean(Number(match.respect_unit_24h ?? 1)) && isUnit24h) {
    return { active: false, blocked_reason: 'UNIT_24H', schedule: null, schedule_hash: 'none' };
  }

  const payload = {
    schedule_id: Number(match.id),
    name: match.name,
    scope_type: match.scope_type,
    shutdown_time: match.shutdown_time,
    days_of_week: match.days_of_week,
    one_time_date: normalizeOneTimeDate(match.one_time_date) || null,
    action_type: match.action_type,
    warning_minutes: Number(match.warning_minutes ?? 5),
    allow_user_defer: Boolean(Number(match.allow_user_defer ?? 1)),
    defer_minutes: Number(match.defer_minutes ?? 60),
    max_defers_per_day: Number(match.max_defers_per_day ?? 2),
    skip_if_active_minutes: Number(match.skip_if_active_minutes ?? 5),
    timezone: String(timezone || 'America/Recife'),
    schedule_hash: match.schedule_hash || computeScheduleHash(match),
  };

  return {
    active: true,
    blocked_reason: null,
    schedule: payload,
    schedule_hash: payload.schedule_hash,
  };
}

function validateAgentPowerEvent(body = {}) {
  const eventType = String(body.event_type || '').trim().toUpperCase();
  if (!ALLOWED_EVENT_TYPES.has(eventType)) {
    return { valid: false, error: 'Tipo de evento de desligamento inválido.' };
  }
  const scheduleId =
    body.schedule_id !== undefined && body.schedule_id !== null && body.schedule_id !== ''
      ? Number(body.schedule_id)
      : null;
  const details = body.details ? String(body.details).trim().slice(0, 255) : null;
  return {
    valid: true,
    data: {
      schedule_id: Number.isInteger(scheduleId) && scheduleId > 0 ? scheduleId : null,
      event_type: eventType,
      details,
    },
  };
}

module.exports = {
  ALLOWED_SCOPES,
  ALLOWED_ACTIONS,
  ALLOWED_EVENT_TYPES,
  parseDaysList,
  computeScheduleHash,
  validateShutdownSchedulePayload,
  normalizeStoredSchedule,
  resolveEffectiveShutdownScheduleForMachine,
  validateAgentPowerEvent,
};
