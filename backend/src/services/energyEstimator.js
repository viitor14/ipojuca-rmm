/**
 * Motor de Estimativa e Cálculo Financeiro de Consumo Elétrico (Ciclo #73)
 * Responsáveis: @engineer, @dba, @security
 *
 * Referência tarifária padrão: Ipojuca - PE (Neoenergia Pernambuco, Grupo B3 Baixa Tensão 2025/2026)
 * - Base ANEEL (TUSD + TE sem impostos): ~R$ 0,84400 / kWh
 * - Efetiva com impostos (ICMS PE 20,5% + PIS/COFINS ~4,5% por dentro): ~R$ 1,12500 / kWh
 * - Fator de emissão médio Brasil (SIN / MCTI): 0,0385 kg CO2 / kWh
 */

const ANEEL_FLAG_SURCHARGES = Object.freeze({
  GREEN: 0,
  YELLOW: 0.01885,
  RED_1: 0.04463,
  RED_2: 0.07877,
});

const DEFAULT_ENERGY_SETTINGS = Object.freeze({
  id: 1,
  city_name: 'Ipojuca - PE',
  utility_provider: 'Neoenergia Pernambuco',
  kwh_tariff_brl: 1.125,
  tariff_flag: 'GREEN',
  flag_surcharge_brl: 0,
  timezone: 'America/Recife',
  work_start_hour: 7,
  work_end_hour: 17,
  work_days: '1,2,3,4,5',
  include_network_devices: true,
  co2_kg_per_kwh: 0.0385,
  updated_by: null,
  updated_at: null,
});

const ALLOWED_CHASSIS_TYPES = new Set([
  'DESKTOP',
  'MINI_PC',
  'ALL_IN_ONE',
  'LAPTOP',
  'SERVER',
  'UNKNOWN',
]);

const ALLOWED_POWER_PLANS = new Set([
  'BALANCED',
  'HIGH_PERFORMANCE',
  'POWER_SAVER',
  'ULTIMATE',
  'UNKNOWN',
]);

const ALLOWED_TARIFF_FLAGS = new Set(['GREEN', 'YELLOW', 'RED_1', 'RED_2', 'CUSTOM']);

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function round4(n) {
  return Math.round((Number(n) || 0) * 10000) / 10000;
}

function round5(n) {
  return Math.round((Number(n) || 0) * 100000) / 100000;
}

function normalizeChassisType(raw) {
  if (!raw) return null;
  const u = String(raw).trim().toUpperCase().replace(/[\s-]+/g, '_');
  return ALLOWED_CHASSIS_TYPES.has(u) ? u : null;
}

function normalizePowerPlan(raw) {
  if (!raw) return null;
  const u = String(raw).trim().toUpperCase().replace(/[\s-]+/g, '_');
  return ALLOWED_POWER_PLANS.has(u) ? u : null;
}

/**
 * Infere o tipo de chassi quando o agente ainda não reportou explicitamente (v2.6–v2.10).
 */
function inferChassisType(machine = {}) {
  const explicit = normalizeChassisType(machine.chassis_type);
  if (explicit && explicit !== 'UNKNOWN') return explicit;
  if (Number(machine.battery_present) === 1 || machine.battery_present === true) {
    return 'LAPTOP';
  }
  const text = `${machine.manufacturer || ''} ${machine.model || ''} ${machine.cpu_model || ''}`.toLowerCase();
  if (/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(text)) {
    return 'SERVER';
  }
  if (/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(text)) {
    return 'ALL_IN_ONE';
  }
  if (/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(text)) {
    return 'MINI_PC';
  }
  if (/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(text)) {
    return 'LAPTOP';
  }
  // CPU com sufixo mobile U/P/Y em hardware sem modelo desktop explícito
  if (/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String(machine.cpu_model || ''))) {
    return 'LAPTOP';
  }
  return 'DESKTOP';
}

/**
 * Estima o TDP nominal (W) do processador a partir da string real WMI Win32_Processor.Name.
 */
function resolveCpuTdpWatts(cpuModel = '', cpuCores = null, chassisType = 'DESKTOP') {
  const s = String(cpuModel || '').trim();
  const low = s.toLowerCase();

  // 1. Intel Core Ultra / Core i3/i5/i7/i9 com sufixo explícito
  const intelMatch = low.match(/\b(?:i[3579]|ultra\s*[579])[-\s]?(\d{3,5})([a-z]{0,2})\b/);
  if (intelMatch) {
    const suffix = (intelMatch[2] || '').toLowerCase();
    if (suffix === 'y') return 9;
    if (suffix === 'u') return 15;
    if (suffix === 'p' || suffix === 'g1' || suffix === 'g4' || suffix === 'g7') return 28;
    if (suffix === 't' || suffix === 'te') return 35;
    if (suffix === 'h' || suffix === 'hk' || suffix === 'hx') return 45;
    if (suffix === 'k' || suffix === 'kf' || suffix === 'ks') return 125;
    // Desktop padrão (sem sufixo ou 'f')
    if (low.includes('i3')) return 60;
    if (low.includes('i5')) return 65;
    if (low.includes('i7')) return 65;
    if (low.includes('i9')) return 95;
    return 65;
  }

  // 2. Intel N-series / Atom / Celeron / Pentium
  if (/\bn(95|97|100|150|200|300|305)\b/.test(low)) return 10;
  if (/\bj\d{4}\b|\bn\d{4}\b|\batom\b/.test(low)) return 10;
  if (low.includes('celeron')) return chassisType === 'LAPTOP' || chassisType === 'MINI_PC' ? 15 : 46;
  if (low.includes('pentium')) {
    if (/\bg\d{4}t\b/.test(low)) return 35;
    return chassisType === 'LAPTOP' ? 15 : 54;
  }
  if (low.includes('core 2') || low.includes('core(tm)2')) return 65;

  // 3. Intel Xeon
  if (low.includes('xeon')) {
    if (/\be3-/.test(low)) return 80;
    if (/\b(silver|bronze)\b/.test(low)) return 85;
    if (/\b(gold|platinum)\b/.test(low)) return 135;
    return 95;
  }

  // 4. AMD Ryzen / Athlon / FX / A-Series
  const ryzenMatch = low.match(/\bryzen\s*[3579]\s*(?:pro\s*)?(\d{4})([a-z]{0,2})\b/);
  if (ryzenMatch) {
    const suf = (ryzenMatch[2] || '').toLowerCase();
    if (suf === 'u') return 15;
    if (suf === 'ge' || suf === 'e') return 35;
    if (suf === 'h' || suf === 'hs' || suf === 'hx') return 45;
    if (suf === 'x' || suf === 'xt') return 95;
    return 65; // G / padrão desktop
  }
  if (low.includes('athlon')) return chassisType === 'LAPTOP' ? 15 : 35;
  if (low.includes('fx-')) return 95;
  if (/\ba[4689]-\d{4}\b|\ba10-\d{4}\b/.test(low)) return 65;

  // 5. Fallback por família/núcleos/chassi
  if (chassisType === 'LAPTOP') return 18;
  if (chassisType === 'MINI_PC') return 35;
  if (chassisType === 'SERVER') return 95;
  const cores = Number(cpuCores || 0);
  if (cores >= 12) return 95;
  if (cores >= 4) return 65;
  if (cores > 0 && cores <= 2) return 45;
  return 65;
}

function hasDedicatedGpu(gpuModel = '') {
  const low = String(gpuModel || '').toLowerCase();
  if (!low) return false;
  if (
    low.includes('intel') ||
    low.includes('microsoft basic') ||
    low.includes('vmware') ||
    low.includes('virtualbox') ||
    low.includes('hyper-v') ||
    low.includes('radeon(tm) graphics') ||
    low.includes('radeon graphics') ||
    low.includes('vega')
  ) {
    return false;
  }
  return /\b(nvidia|geforce|quadro|rtx|gtx|gt\s*\d{3}|radeon\s*rx|radeon\s*r[579]|radeon\s*pro|firepro|arc\s*a\d)\b/.test(low);
}

/**
 * Calcula a potência elétrica (W) de uma estação Windows.
 *
 * @param {object} machine - registro da máquina
 * @param {object} options
 * @param {boolean} options.assumeOnline - se true, calcula potência típica operacional mesmo quando OFFLINE (modo Projeção por Frota)
 * @param {number}  options.assumedCpuPct - carga típica usada no modo assumeOnline (padrão 25%)
 */
function estimateMachinePower(machine = {}, options = {}) {
  const assumeOnline = Boolean(options.assumeOnline);
  const isOffline = String(machine.health_status || '').toUpperCase() === 'OFFLINE';
  const chassis = inferChassisType(machine);
  const cpuTdp = resolveCpuTdpWatts(machine.cpu_model, machine.cpu_cores, chassis);
  const powerPlan = normalizePowerPlan(machine.power_plan) || 'UNKNOWN';
  const warnings = [];

  if (powerPlan === 'HIGH_PERFORMANCE' || powerPlan === 'ULTIMATE') {
    warnings.push('Plano de energia em Alto Desempenho (+15% a 20% em ociosidade)');
  }

  if (!assumeOnline && isOffline) {
    return {
      total_watts: 0,
      breakdown: {
        cpu_watts: 0,
        platform_watts: 0,
        gpu_watts: 0,
        monitors_watts: 0,
        psu_loss_watts: 0,
      },
      cpu_tdp_watts: cpuTdp,
      inferred_chassis: chassis,
      power_plan: powerPlan,
      estimation_source: 'OFFLINE',
      confidence: 'HIGH',
      warnings,
    };
  }

  const cpuPct = assumeOnline
    ? Number(options.assumedCpuPct ?? 25)
    : Math.max(0, Math.min(100, Number(machine.cpu_usage_pct ?? 20)));
  const idleSec = assumeOnline ? 0 : Math.max(0, Number(machine.idle_seconds ?? 0));
  const monitorsSleeping = !assumeOnline && idleSec >= 600;

  // 1. Calibração manual por wattímetro definida pelo administrador
  const customIdle =
    machine.custom_idle_watts !== null && machine.custom_idle_watts !== undefined
      ? Number(machine.custom_idle_watts)
      : null;
  const customActive =
    machine.custom_active_watts !== null && machine.custom_active_watts !== undefined
      ? Number(machine.custom_active_watts)
      : null;
  if (
    (customIdle !== null && Number.isFinite(customIdle) && customIdle > 0) ||
    (customActive !== null && Number.isFinite(customActive) && customActive > 0)
  ) {
    const baseW = customIdle ?? Math.max(10, (customActive || 60) * 0.55);
    const peakW = Math.max(baseW, customActive ?? baseW * 1.6);
    const loadFactor = Math.pow(cpuPct / 100, 0.85);
    const total = round2(baseW + (peakW - baseW) * loadFactor);
    return {
      total_watts: total,
      breakdown: {
        cpu_watts: round2(total * 0.45),
        platform_watts: round2(total * 0.35),
        gpu_watts: 0,
        monitors_watts: round2(total * 0.2),
        psu_loss_watts: 0,
      },
      cpu_tdp_watts: cpuTdp,
      inferred_chassis: chassis,
      power_plan: powerPlan,
      estimation_source: 'CALIBRATED',
      confidence: 'HIGH',
      warnings,
    };
  }

  // 2. Sensor real de descarga de bateria (mW) em notebooks operando na bateria
  const dischargeMw = Number(machine.battery_discharge_mw || 0);
  const onBattery =
    !assumeOnline &&
    (Number(machine.battery_present) === 1 || machine.battery_present === true) &&
    Number(machine.battery_on_ac) === 0 &&
    dischargeMw >= 2000 &&
    dischargeMw <= 250000;
  if (onBattery) {
    const realW = round2(dischargeMw / 1000);
    return {
      total_watts: realW,
      breakdown: {
        cpu_watts: round2(realW * 0.5),
        platform_watts: round2(realW * 0.3),
        gpu_watts: 0,
        monitors_watts: round2(realW * 0.2),
        psu_loss_watts: 0,
      },
      cpu_tdp_watts: cpuTdp,
      inferred_chassis: chassis,
      power_plan: powerPlan,
      estimation_source: 'SENSOR_BATTERY',
      confidence: 'HIGH',
      warnings,
    };
  }

  // 3. Modelo físico dinâmico calibrado pelo hardware real
  const planMultiplier =
    powerPlan === 'HIGH_PERFORMANCE' || powerPlan === 'ULTIMATE'
      ? 1.18
      : powerPlan === 'POWER_SAVER'
      ? 0.9
      : 1.0;

  const cpuIdleBase = Math.max(3.5, cpuTdp * 0.16) * planMultiplier;
  const cpuMaxReal = Math.max(cpuIdleBase + 4, cpuTdp * 0.85);
  const cpuWatts = cpuIdleBase + (cpuMaxReal - cpuIdleBase) * Math.pow(cpuPct / 100, 0.85);

  // Plataforma (placa-mãe, chipset, coolers, RAM, armazenamento)
  const boardWatts =
    chassis === 'SERVER'
      ? 36
      : chassis === 'DESKTOP'
      ? 15
      : chassis === 'ALL_IN_ONE'
      ? 10
      : chassis === 'MINI_PC'
      ? 6
      : 4.5; // LAPTOP
  const ramGb = Math.max(4, Math.round(Number(machine.ram_total_mb || 8192) / 1024));
  const ramWatts = Math.max(1.5, Math.min(18, (ramGb / 8) * 2.0));
  const diskLow = String(machine.disk_type || 'SSD').toLowerCase();
  const diskWatts = diskLow.includes('hdd') ? 7.0 : diskLow.includes('nvme') ? 3.0 : 2.5;
  const platformWatts = boardWatts + ramWatts + diskWatts;

  // GPU dedicada (se houver)
  const dedicatedGpu = hasDedicatedGpu(machine.gpu_model);
  const gpuWatts = dedicatedGpu ? 12 + (cpuPct / 100) * 28 : 0;

  // Perda da fonte (eficiência 85% em desktop/server, 90% em fonte externa notebook/mini PC)
  const psuEfficiency = chassis === 'LAPTOP' || chassis === 'MINI_PC' ? 0.9 : 0.85;
  const dcTotal = cpuWatts + platformWatts + gpuWatts;
  const acSystemWatts = dcTotal / psuEfficiency;
  const psuLossWatts = acSystemWatts - dcTotal;

  // Monitores
  let monCount =
    machine.monitor_count !== null && machine.monitor_count !== undefined
      ? Math.max(0, Math.min(6, Number(machine.monitor_count)))
      : chassis === 'SERVER'
      ? 0
      : 1;

  let monitorsWatts = 0;
  if (chassis === 'LAPTOP') {
    // Tela integrada ~9W + eventuais monitores externos (monCount - 1)
    const internalW = monitorsSleeping ? 0.5 : 9;
    const extCount = Math.max(0, monCount - 1);
    monitorsWatts = internalW + extCount * (monitorsSleeping ? 1.0 : 22.0);
  } else if (chassis === 'ALL_IN_ONE') {
    const internalW = monitorsSleeping ? 1.0 : 18;
    const extCount = Math.max(0, monCount - 1);
    monitorsWatts = internalW + extCount * (monitorsSleeping ? 1.0 : 22.0);
  } else {
    monitorsWatts = monCount * (monitorsSleeping ? 1.0 : 22.0);
  }

  const totalWatts = round2(acSystemWatts + monitorsWatts);
  const hasEnhancedTelemetry = Boolean(machine.chassis_type || machine.monitor_count !== null);

  return {
    total_watts: totalWatts,
    breakdown: {
      cpu_watts: round2(cpuWatts),
      platform_watts: round2(platformWatts),
      gpu_watts: round2(gpuWatts),
      monitors_watts: round2(monitorsWatts),
      psu_loss_watts: round2(psuLossWatts),
    },
    cpu_tdp_watts: cpuTdp,
    inferred_chassis: chassis,
    power_plan: powerPlan,
    estimation_source: 'HARDWARE_MODEL',
    confidence: hasEnhancedTelemetry ? 'HIGH' : 'MEDIUM',
    warnings,
  };
}

/**
 * Estima a potência elétrica (W) de um ativo de rede monitorado (Ciclo #72).
 * Importante: em Nobreak (UPS), soma-se apenas a perda interna (~12W) nos totais da unidade
 * para não duplicar o consumo dos PCs/switches ligados nele.
 */
function estimateNetworkDevicePower(device = {}, options = {}) {
  const assumeOnline = Boolean(options.assumeOnline);
  const status = String(device.health_status || '').toUpperCase();
  if (!assumeOnline && (status === 'OFFLINE' || status === 'UNKNOWN')) {
    return {
      total_watts: 0,
      device_class: device.device_type || 'OTHER',
      always_on_24h: isNetworkDeviceAlwaysOn24h(device.device_type),
      estimation_source: 'OFFLINE',
      note: 'Ativo offline',
    };
  }

  const customW =
    device.custom_watts !== null && device.custom_watts !== undefined
      ? Number(device.custom_watts)
      : null;
  if (customW !== null && Number.isFinite(customW) && customW > 0) {
    return {
      total_watts: round2(customW),
      device_class: device.device_type || 'OTHER',
      always_on_24h: isNetworkDeviceAlwaysOn24h(device.device_type),
      estimation_source: 'CALIBRATED',
      note: 'Potência calibrada manualmente',
    };
  }

  const type = String(device.device_type || 'OTHER').toUpperCase();
  const text = `${device.name || ''} ${device.vendor || ''} ${device.model || ''} ${device.sys_descr || ''}`.toLowerCase();
  const metrics = device.metrics || {};

  if (type === 'PRINTER') {
    const isThermal = /\b(term|térm|bematech|elgin|zebra|etiquet|mp-4200)\b/.test(text);
    const isInkjet = /\b(ecotank|l3\d{3}|l4\d{3}|l5\d{3}|deskjet|officejet|ink|tank|jato|g3\d{3})\b/.test(text);
    const isPrinting =
      !assumeOnline &&
      (String(metrics.printer_status || '').toUpperCase() === 'IMPRIMINDO' ||
        Number(options.recentPagesCount || 0) > 0);

    if (isThermal) {
      const w = assumeOnline ? 6.5 : isPrinting ? 22 : 3.5;
      return { total_watts: w, device_class: 'PRINTER_THERMAL', always_on_24h: false, estimation_source: 'HARDWARE_MODEL', note: 'Impressora térmica' };
    }
    if (isInkjet) {
      const w = assumeOnline ? 8.0 : isPrinting ? 15 : 2.5;
      return { total_watts: w, device_class: 'PRINTER_INKJET', always_on_24h: false, estimation_source: 'HARDWARE_MODEL', note: 'Impressora tanque/jato de tinta' };
    }
    // Impressora Laser (standby ~12W; pico ~520W imprimindo; média amortizada expediente ~38W)
    const w = assumeOnline ? 38.0 : isPrinting ? 320.0 : 12.0;
    return {
      total_watts: w,
      device_class: 'PRINTER_LASER',
      always_on_24h: false,
      estimation_source: 'HARDWARE_MODEL',
      note: isPrinting ? 'Impressora laser em impressão ativa' : 'Impressora laser (standby/expediente)',
    };
  }

  if (type === 'SWITCH') {
    const portsTotal = Number(metrics.ports_total || 0);
    const portsUp = Number(metrics.ports_up || 0);
    let base = 18;
    if (portsTotal > 0) {
      if (portsTotal <= 8) base = 7;
      else if (portsTotal <= 16) base = 14;
      else if (portsTotal <= 28) base = 22;
      else base = 42;
    } else if (/48/.test(text)) {
      base = 42;
    } else if (/24/.test(text)) {
      base = 22;
    } else if (/8p|8-port|1008/.test(text)) {
      base = 7;
    }
    const w = round2(base + Math.min(48, portsUp) * 0.45);
    return { total_watts: w, device_class: 'SWITCH', always_on_24h: true, estimation_source: 'HARDWARE_MODEL', note: 'Switch de rede (operação contínua 24h)' };
  }

  if (type === 'ROUTER') {
    return { total_watts: 11.0, device_class: 'ROUTER', always_on_24h: true, estimation_source: 'HARDWARE_MODEL', note: 'Roteador (operação contínua 24h)' };
  }

  if (type === 'ACCESS_POINT') {
    return { total_watts: 9.5, device_class: 'ACCESS_POINT', always_on_24h: true, estimation_source: 'HARDWARE_MODEL', note: 'Access Point Wi-Fi (24h)' };
  }

  if (type === 'UPS') {
    return {
      total_watts: 12.0,
      device_class: 'UPS',
      always_on_24h: true,
      estimation_source: 'HARDWARE_MODEL',
      note: 'Perda interna do nobreak (carga dos PCs não é duplicada)',
    };
  }

  return { total_watts: 12.0, device_class: 'OTHER', always_on_24h: true, estimation_source: 'HARDWARE_MODEL', note: 'Ativo de rede' };
}

function isNetworkDeviceAlwaysOn24h(deviceType = '') {
  const t = String(deviceType || '').toUpperCase();
  return t === 'SWITCH' || t === 'ROUTER' || t === 'ACCESS_POINT' || t === 'UPS' || t === 'OTHER';
}

function computeEffectiveTariffBrl(globalSettings = DEFAULT_ENERGY_SETTINGS, unitOverride = null) {
  const base =
    unitOverride && unitOverride.kwh_tariff_override_brl !== null && unitOverride.kwh_tariff_override_brl !== undefined
      ? Number(unitOverride.kwh_tariff_override_brl)
      : Number(globalSettings.kwh_tariff_brl ?? DEFAULT_ENERGY_SETTINGS.kwh_tariff_brl);
  const flag = String(globalSettings.tariff_flag || 'GREEN').toUpperCase();
  const surcharge =
    flag === 'CUSTOM'
      ? Number(globalSettings.flag_surcharge_brl || 0)
      : Number(ANEEL_FLAG_SURCHARGES[flag] ?? 0);
  return round5(Math.max(0.01, base + surcharge));
}

function parseWorkDays(workDaysStr = '1,2,3,4,5') {
  const arr = String(workDaysStr || '1,2,3,4,5')
    .split(',')
    .map((x) => Number(x.trim()))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 7);
  return arr.length > 0 ? Array.from(new Set(arr)).sort((a, b) => a - b) : [1, 2, 3, 4, 5];
}

function getUnitSchedule(globalSettings = DEFAULT_ENERGY_SETTINGS, unitOverride = null) {
  const is24h = Boolean(unitOverride && Number(unitOverride.is_24h) === 1);
  if (is24h) {
    return {
      is_24h: true,
      work_start_hour: 0,
      work_end_hour: 24,
      work_days: [1, 2, 3, 4, 5, 6, 7],
      hours_per_day: 24,
      days_per_month: 30,
    };
  }
  const start =
    unitOverride && unitOverride.work_start_hour !== null && unitOverride.work_start_hour !== undefined
      ? Number(unitOverride.work_start_hour)
      : Number(globalSettings.work_start_hour ?? 7);
  const end =
    unitOverride && unitOverride.work_end_hour !== null && unitOverride.work_end_hour !== undefined
      ? Number(unitOverride.work_end_hour)
      : Number(globalSettings.work_end_hour ?? 17);
  const days = parseWorkDays(
    unitOverride && unitOverride.work_days ? unitOverride.work_days : globalSettings.work_days
  );
  const hoursPerDay = end > start ? end - start : 24 - start + end;
  const daysPerMonth = Math.min(30, Math.max(4, Math.round(days.length * 4.3333)));
  return {
    is_24h: false,
    work_start_hour: start,
    work_end_hour: end,
    work_days: days,
    hours_per_day: Math.max(1, Math.min(24, hoursPerDay)),
    days_per_month: daysPerMonth,
  };
}

/**
 * Avalia se um instante UTC está fora do horário de expediente no fuso configurado (America/Recife).
 */
function isAfterHours(dateInput, globalSettings = DEFAULT_ENERGY_SETTINGS, unitOverride = null) {
  const sched = getUnitSchedule(globalSettings, unitOverride);
  if (sched.is_24h) return false;

  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const tz = String(globalSettings.timezone || 'America/Recife');
  let hour = d.getUTCHours();
  let isoDay = d.getUTCDay() === 0 ? 7 : d.getUTCDay();

  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'short',
      hour: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(d);
    const hPart = parts.find((p) => p.type === 'hour');
    const wPart = parts.find((p) => p.type === 'weekday');
    if (hPart) hour = Number(hPart.value) % 24;
    if (wPart) {
      const map = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
      if (map[wPart.value]) isoDay = map[wPart.value];
    }
  } catch {
    // Fallback UTC-3 Recife
    const local = new Date(d.getTime() - 3 * 3600 * 1000);
    hour = local.getUTCHours();
    isoDay = local.getUTCDay() === 0 ? 7 : local.getUTCDay();
  }

  if (!sched.work_days.includes(isoDay)) return true;
  if (sched.work_end_hour > sched.work_start_hour) {
    return hour < sched.work_start_hour || hour >= sched.work_end_hour;
  }
  // Turno noturno cruzando meia-noite
  return hour >= sched.work_end_hour && hour < sched.work_start_hour;
}

/**
 * Calcula projeção de consumo/custo (Hora / Dia / Mês) para um equipamento cadastrado,
 * independentemente de estar ligado ou desligado neste momento.
 */
function computeInstalledAssetProjection(watts, { isAlwaysOn24h = false, schedule, tariffBrl }) {
  const w = Math.max(0, Number(watts || 0));
  const hoursDay = isAlwaysOn24h ? 24 : schedule.hours_per_day;
  const daysMonth = isAlwaysOn24h ? 30 : schedule.days_per_month;

  const kwhHour = w / 1000;
  const kwhDay = kwhHour * hoursDay;
  const kwhMonth = kwhDay * daysMonth;

  return {
    watts: round2(w),
    hours_per_day: hoursDay,
    days_per_month: daysMonth,
    kwh_per_hour: round5(kwhHour),
    cost_per_hour_brl: round4(kwhHour * tariffBrl),
    kwh_per_day: round4(kwhDay),
    cost_per_day_brl: round2(kwhDay * tariffBrl),
    kwh_per_month: round2(kwhMonth),
    cost_per_month_brl: round2(kwhMonth * tariffBrl),
  };
}

function truncateToUtcHour(dateInput = new Date()) {
  const d = dateInput instanceof Date ? new Date(dateInput.getTime()) : new Date(dateInput);
  d.setUTCMinutes(0, 0, 0);
  return d;
}

function validateEnergySettingsPayload(body = {}) {
  const out = {};
  if (body.city_name !== undefined) {
    const city = String(body.city_name || '').trim().slice(0, 80);
    if (!city) return { valid: false, error: 'Informe o nome da cidade.' };
    out.city_name = city;
  }
  if (body.utility_provider !== undefined) {
    const prov = String(body.utility_provider || '').trim().slice(0, 80);
    if (!prov) return { valid: false, error: 'Informe a concessionária de energia.' };
    out.utility_provider = prov;
  }
  if (body.kwh_tariff_brl !== undefined) {
    const val = Number(body.kwh_tariff_brl);
    if (!Number.isFinite(val) || val < 0.05 || val > 10) {
      return { valid: false, error: 'Tarifa kWh deve estar entre R$ 0,05 e R$ 10,00.' };
    }
    out.kwh_tariff_brl = round5(val);
  }
  if (body.tariff_flag !== undefined) {
    const flag = String(body.tariff_flag || '').trim().toUpperCase();
    if (!ALLOWED_TARIFF_FLAGS.has(flag)) {
      return { valid: false, error: 'Bandeira tarifária inválida (GREEN, YELLOW, RED_1, RED_2 ou CUSTOM).' };
    }
    out.tariff_flag = flag;
    if (flag !== 'CUSTOM') {
      out.flag_surcharge_brl = ANEEL_FLAG_SURCHARGES[flag] ?? 0;
    }
  }
  if (body.flag_surcharge_brl !== undefined) {
    const s = Number(body.flag_surcharge_brl);
    if (!Number.isFinite(s) || s < 0 || s > 2) {
      return { valid: false, error: 'Adicional de bandeira deve estar entre R$ 0,00 e R$ 2,00/kWh.' };
    }
    out.flag_surcharge_brl = round5(s);
  }
  if (body.timezone !== undefined) {
    const tz = String(body.timezone || '').trim().slice(0, 40);
    if (!/^[A-Za-z_]+\/[A-Za-z0-9_+-]+$/.test(tz)) {
      return { valid: false, error: 'Fuso horário inválido (ex.: America/Recife).' };
    }
    out.timezone = tz;
  }
  if (body.work_start_hour !== undefined) {
    const h = Number(body.work_start_hour);
    if (!Number.isInteger(h) || h < 0 || h > 23) {
      return { valid: false, error: 'Hora de início do expediente deve ser entre 0 e 23.' };
    }
    out.work_start_hour = h;
  }
  if (body.work_end_hour !== undefined) {
    const h = Number(body.work_end_hour);
    if (!Number.isInteger(h) || h < 1 || h > 24) {
      return { valid: false, error: 'Hora de fim do expediente deve ser entre 1 e 24.' };
    }
    out.work_end_hour = h;
  }
  if (body.work_days !== undefined) {
    const days = parseWorkDays(Array.isArray(body.work_days) ? body.work_days.join(',') : body.work_days);
    out.work_days = days.join(',');
  }
  if (body.include_network_devices !== undefined) {
    out.include_network_devices = Boolean(body.include_network_devices);
  }
  if (body.co2_kg_per_kwh !== undefined) {
    const c = Number(body.co2_kg_per_kwh);
    if (!Number.isFinite(c) || c < 0 || c > 2) {
      return { valid: false, error: 'Fator de emissão CO₂ inválido (0 a 2 kg/kWh).' };
    }
    out.co2_kg_per_kwh = round4(c);
  }
  return { valid: true, data: out };
}

function validateUnitEnergySettingsPayload(body = {}) {
  const out = {};
  if (body.is_24h !== undefined) out.is_24h = Boolean(body.is_24h);
  if (body.work_start_hour !== undefined) {
    if (body.work_start_hour === null || body.work_start_hour === '') {
      out.work_start_hour = null;
    } else {
      const h = Number(body.work_start_hour);
      if (!Number.isInteger(h) || h < 0 || h > 23) {
        return { valid: false, error: 'Hora de início inválida (0 a 23).' };
      }
      out.work_start_hour = h;
    }
  }
  if (body.work_end_hour !== undefined) {
    if (body.work_end_hour === null || body.work_end_hour === '') {
      out.work_end_hour = null;
    } else {
      const h = Number(body.work_end_hour);
      if (!Number.isInteger(h) || h < 1 || h > 24) {
        return { valid: false, error: 'Hora de fim inválida (1 a 24).' };
      }
      out.work_end_hour = h;
    }
  }
  if (body.work_days !== undefined) {
    if (body.work_days === null || body.work_days === '') {
      out.work_days = null;
    } else {
      const days = parseWorkDays(Array.isArray(body.work_days) ? body.work_days.join(',') : body.work_days);
      out.work_days = days.join(',');
    }
  }
  if (body.kwh_tariff_override_brl !== undefined) {
    if (body.kwh_tariff_override_brl === null || body.kwh_tariff_override_brl === '') {
      out.kwh_tariff_override_brl = null;
    } else {
      const v = Number(body.kwh_tariff_override_brl);
      if (!Number.isFinite(v) || v < 0.05 || v > 10) {
        return { valid: false, error: 'Tarifa da unidade deve estar entre R$ 0,05 e R$ 10,00.' };
      }
      out.kwh_tariff_override_brl = round5(v);
    }
  }
  return { valid: true, data: out };
}

function validateMachineCalibrationPayload(body = {}) {
  const out = {};
  for (const key of ['custom_idle_watts', 'custom_active_watts']) {
    if (body[key] !== undefined) {
      if (body[key] === null || body[key] === '') {
        out[key] = null;
      } else {
        const v = Number(body[key]);
        if (!Number.isFinite(v) || v < 1 || v > 2500) {
          return { valid: false, error: `Valor de potência (${key}) deve estar entre 1 W e 2500 W.` };
        }
        out[key] = Math.round(v * 10) / 10;
      }
    }
  }
  if (
    out.custom_idle_watts !== null &&
    out.custom_idle_watts !== undefined &&
    out.custom_active_watts !== null &&
    out.custom_active_watts !== undefined &&
    out.custom_active_watts < out.custom_idle_watts
  ) {
    return { valid: false, error: 'Potência ativa não pode ser menor que a potência ociosa.' };
  }
  return { valid: true, data: out };
}

function validateNetworkDeviceCalibrationPayload(body = {}) {
  if (body.custom_watts === undefined || body.custom_watts === null || body.custom_watts === '') {
    return { valid: true, data: { custom_watts: null } };
  }
  const v = Number(body.custom_watts);
  if (!Number.isFinite(v) || v < 1 || v > 5000) {
    return { valid: false, error: 'Potência calibrada deve estar entre 1 W e 5000 W.' };
  }
  return { valid: true, data: { custom_watts: Math.round(v * 10) / 10 } };
}

module.exports = {
  ANEEL_FLAG_SURCHARGES,
  DEFAULT_ENERGY_SETTINGS,
  normalizeChassisType,
  normalizePowerPlan,
  inferChassisType,
  resolveCpuTdpWatts,
  hasDedicatedGpu,
  estimateMachinePower,
  estimateNetworkDevicePower,
  isNetworkDeviceAlwaysOn24h,
  computeEffectiveTariffBrl,
  parseWorkDays,
  getUnitSchedule,
  isAfterHours,
  computeInstalledAssetProjection,
  truncateToUtcHour,
  validateEnergySettingsPayload,
  validateUnitEnergySettingsPayload,
  validateMachineCalibrationPayload,
  validateNetworkDeviceCalibrationPayload,
};
