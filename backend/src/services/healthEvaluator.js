/**
 * Avaliador determinístico de saúde da máquina (@engineer & @pm).
 * Classifica o computador em NORMAL, WARNING ou CRITICAL e detalha os motivos
 * respeitando os limites configurados pelo administrador (Ciclo #89).
 */

const DEFAULT_HEALTH_THRESHOLDS = Object.freeze({
  cpu_warning_pct: 80,
  cpu_critical_pct: 95,
  ram_warning_pct: 85,
  ram_critical_pct: 95,
  disk_warning_pct: 85,
  disk_critical_pct: 95,
  temp_warning_c: 75,
  temp_critical_c: 85,
  alert_on_spooler_stopped: true,
});

function clampInt(value, fallback, min, max) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeHealthThresholds(input = {}) {
  const src = input && typeof input === 'object' ? input : {};
  const cpuCrit = clampInt(src.cpu_critical_pct, DEFAULT_HEALTH_THRESHOLDS.cpu_critical_pct, 20, 100);
  const cpuWarn = Math.min(
    cpuCrit - 1,
    clampInt(src.cpu_warning_pct, DEFAULT_HEALTH_THRESHOLDS.cpu_warning_pct, 10, 99)
  );
  const ramCrit = clampInt(src.ram_critical_pct, DEFAULT_HEALTH_THRESHOLDS.ram_critical_pct, 20, 100);
  const ramWarn = Math.min(
    ramCrit - 1,
    clampInt(src.ram_warning_pct, DEFAULT_HEALTH_THRESHOLDS.ram_warning_pct, 10, 99)
  );
  const diskCrit = clampInt(src.disk_critical_pct, DEFAULT_HEALTH_THRESHOLDS.disk_critical_pct, 20, 100);
  const diskWarn = Math.min(
    diskCrit - 1,
    clampInt(src.disk_warning_pct, DEFAULT_HEALTH_THRESHOLDS.disk_warning_pct, 10, 99)
  );
  const tempCrit = clampInt(src.temp_critical_c, DEFAULT_HEALTH_THRESHOLDS.temp_critical_c, 50, 115);
  const tempWarn = Math.min(
    tempCrit - 1,
    clampInt(src.temp_warning_c, DEFAULT_HEALTH_THRESHOLDS.temp_warning_c, 40, 110)
  );
  const spoolerFlag =
    src.alert_on_spooler_stopped === undefined
      ? DEFAULT_HEALTH_THRESHOLDS.alert_on_spooler_stopped
      : Boolean(Number(src.alert_on_spooler_stopped) !== 0 && src.alert_on_spooler_stopped !== false);

  return {
    cpu_warning_pct: cpuWarn,
    cpu_critical_pct: cpuCrit,
    ram_warning_pct: ramWarn,
    ram_critical_pct: ramCrit,
    disk_warning_pct: diskWarn,
    disk_critical_pct: diskCrit,
    temp_warning_c: tempWarn,
    temp_critical_c: tempCrit,
    alert_on_spooler_stopped: spoolerFlag,
  };
}

function validateHealthThresholds(input = {}) {
  const src = input && typeof input === 'object' ? input : {};
  const pairs = [
    ['cpu_warning_pct', 'cpu_critical_pct', 'CPU (%)', 10, 100],
    ['ram_warning_pct', 'ram_critical_pct', 'Memória RAM (%)', 10, 100],
    ['disk_warning_pct', 'disk_critical_pct', 'Disco (%)', 10, 100],
    ['temp_warning_c', 'temp_critical_c', 'Temperatura (°C)', 40, 115],
  ];

  for (const [wKey, cKey, label, min, max] of pairs) {
    const wRaw = src[wKey] !== undefined ? Number(src[wKey]) : DEFAULT_HEALTH_THRESHOLDS[wKey];
    const cRaw = src[cKey] !== undefined ? Number(src[cKey]) : DEFAULT_HEALTH_THRESHOLDS[cKey];
    if (!Number.isFinite(wRaw) || !Number.isFinite(cRaw)) {
      return { ok: false, error: `Valor numérico inválido em ${label}.` };
    }
    if (wRaw < min || wRaw > max || cRaw < min || cRaw > max) {
      return { ok: false, error: `${label} deve ficar entre ${min} e ${max}.` };
    }
    if (wRaw >= cRaw) {
      return {
        ok: false,
        error: `Em ${label}, o limite de Atenção (${wRaw}) deve ser menor que o limite Crítico (${cRaw}).`,
      };
    }
  }

  return { ok: true, thresholds: normalizeHealthThresholds(src) };
}

function evaluateMachineHealth(metrics = {}, thresholds = DEFAULT_HEALTH_THRESHOLDS) {
  const t = normalizeHealthThresholds(thresholds);
  const cpu = Number(metrics.cpu_usage_pct || 0);
  const ram = Number(metrics.ram_usage_pct || 0);
  const disk = Number(metrics.disk_usage_pct || 0);
  const temp = Number(metrics.temperature_c || 0);
  const spoolerRunning =
    metrics.spooler_running === undefined ? true : Boolean(Number(metrics.spooler_running) !== 0 && metrics.spooler_running !== false);

  const reasons = [];
  let status = 'NORMAL';
  let primaryMetric = 'HEALTH';

  // Verificações CRITICAL
  if (disk >= t.disk_critical_pct) {
    status = 'CRITICAL';
    primaryMetric = 'DISK';
    reasons.push(`Uso de disco crítico em ${disk.toFixed(1)}% (limite: ${t.disk_critical_pct}%)`);
  }
  if (cpu >= t.cpu_critical_pct) {
    status = 'CRITICAL';
    if (primaryMetric === 'HEALTH') primaryMetric = 'CPU';
    reasons.push(`Uso de CPU crítico em ${cpu.toFixed(1)}% (limite: ${t.cpu_critical_pct}%)`);
  }
  if (ram >= t.ram_critical_pct) {
    status = 'CRITICAL';
    if (primaryMetric === 'HEALTH') primaryMetric = 'RAM';
    reasons.push(`Uso de memória RAM crítico em ${ram.toFixed(1)}% (limite: ${t.ram_critical_pct}%)`);
  }
  if (temp > 0 && temp >= t.temp_critical_c) {
    status = 'CRITICAL';
    if (primaryMetric === 'HEALTH') primaryMetric = 'TEMPERATURE';
    reasons.push(`Temperatura elevada da CPU em ${temp.toFixed(1)}°C (limite: ${t.temp_critical_c}°C)`);
  }

  // Verificações WARNING (caso não seja CRITICAL)
  if (status !== 'CRITICAL') {
    if (disk >= t.disk_warning_pct) {
      status = 'WARNING';
      primaryMetric = 'DISK';
      reasons.push(`Disco em nível de atenção: ${disk.toFixed(1)}% (limite: ${t.disk_warning_pct}%)`);
    }
    if (cpu >= t.cpu_warning_pct) {
      status = 'WARNING';
      if (primaryMetric === 'HEALTH') primaryMetric = 'CPU';
      reasons.push(`CPU em nível de atenção: ${cpu.toFixed(1)}% (limite: ${t.cpu_warning_pct}%)`);
    }
    if (ram >= t.ram_warning_pct) {
      status = 'WARNING';
      if (primaryMetric === 'HEALTH') primaryMetric = 'RAM';
      reasons.push(`RAM em nível de atenção: ${ram.toFixed(1)}% (limite: ${t.ram_warning_pct}%)`);
    }
    if (temp > 0 && temp >= t.temp_warning_c) {
      status = 'WARNING';
      if (primaryMetric === 'HEALTH') primaryMetric = 'TEMPERATURE';
      reasons.push(`Temperatura em nível de atenção: ${temp.toFixed(1)}°C (limite: ${t.temp_warning_c}°C)`);
    }
    if (t.alert_on_spooler_stopped && !spoolerRunning) {
      status = 'WARNING';
      if (primaryMetric === 'HEALTH') primaryMetric = 'SPOOLER';
      reasons.push('Serviço de Spooler de Impressão parado');
    }
  }

  return {
    health_status: status,
    primary_metric: primaryMetric,
    reason: reasons.length > 0 ? reasons.join(' | ') : 'Parâmetros operacionais normais',
    reasons,
  };
}

module.exports = {
  DEFAULT_HEALTH_THRESHOLDS,
  normalizeHealthThresholds,
  validateHealthThresholds,
  evaluateMachineHealth,
};
