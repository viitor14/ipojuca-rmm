/**
 * Classificação de Alterações de Inventário de Hardware & Rede (Ciclo #93)
 * - Separa alterações físicas patrimoniais (RAM, SSD/HD, CPU, Modelo/Serial)
 *   de eventos rotineiros de rede (IP DHCP / MAC) e sistema.
 * - Detecta reduções/remoções (ex.: 8 GB → 4 GB ou SSD → HDD) como CRITICAL.
 */

const CATEGORY_MAP = {
  ram_total_mb: 'MEMORY',
  ram_total_gb: 'MEMORY',
  disk_total_gb: 'STORAGE',
  disk_type: 'STORAGE',
  cpu_model: 'CPU',
  cpu_cores: 'CPU',
  cpu_threads: 'CPU',
  gpu_model: 'CPU',
  serial_number: 'IDENTITY',
  model: 'IDENTITY',
  hardware_model: 'IDENTITY',
  manufacturer: 'IDENTITY',
  smbios_uuid: 'IDENTITY',
  ip_address: 'NETWORK',
  mac_address: 'NETWORK',
  hostname: 'SYSTEM',
  os_version: 'SYSTEM',
};

const PHYSICAL_CATEGORIES = new Set(['MEMORY', 'STORAGE', 'CPU', 'IDENTITY']);

const CATEGORY_LABELS = {
  MEMORY: 'Memória RAM',
  STORAGE: 'Disco / SSD',
  CPU: 'Processador / Vídeo',
  IDENTITY: 'Modelo / Serial',
  NETWORK: 'Rede / IP',
  SYSTEM: 'Sistema / Hostname',
  OTHER: 'Outros',
};

const FIELD_NAMES_PT = {
  ram_total_mb: 'Memória RAM',
  ram_total_gb: 'Memória RAM',
  disk_total_gb: 'Capacidade de Disco',
  disk_type: 'Tipo de Disco',
  cpu_model: 'Processador',
  cpu_cores: 'Núcleos CPU',
  cpu_threads: 'Threads CPU',
  gpu_model: 'Placa de Vídeo',
  serial_number: 'Número de Série',
  model: 'Modelo',
  hardware_model: 'Modelo',
  manufacturer: 'Fabricante',
  smbios_uuid: 'UUID SMBIOS',
  ip_address: 'Endereço IPv4',
  mac_address: 'Endereço MAC',
  hostname: 'Hostname',
  os_version: 'Sistema Operacional',
};

const NOMINAL_RAM_STEPS = [2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96, 128, 256];

function toNominalRamGb(mbValue) {
  const mb = Number(mbValue || 0);
  if (!Number.isFinite(mb) || mb <= 0) return 0;
  const rawGb = mb / 1024;
  for (const step of NOMINAL_RAM_STEPS) {
    if (rawGb <= step + 0.25) return step;
  }
  return Math.ceil(rawGb / 2) * 2;
}

function diskTypeRank(raw) {
  const s = String(raw || '').toUpperCase();
  if (s.includes('NVME')) return 3;
  if (s.includes('SSD')) return 2;
  if (/\bHDD\b|\bHD\b|MECAN/.test(s)) return 1;
  return 0;
}

function classifyInventoryChange(change = {}) {
  const field = String(change.field_name || '').trim();
  const category = CATEGORY_MAP[field] || 'OTHER';
  const isPhysical = PHYSICAL_CATEGORIES.has(category);
  const oldVal = change.old_value ?? '';
  const newVal = change.new_value ?? '';

  let direction = 'CHANGED';
  let severity = isPhysical ? 'WARNING' : 'INFO';

  if (field === 'ram_total_mb' || field === 'ram_total_gb' || field === 'disk_total_gb') {
    const oldNum = Number(oldVal);
    const newNum = Number(newVal);
    if (Number.isFinite(oldNum) && Number.isFinite(newNum) && oldNum > 0 && newNum > 0) {
      // Para RAM em MB, compara valores nominais para evitar falsos positivos de vídeo integrado
      const cmpOld = field === 'ram_total_mb' ? toNominalRamGb(oldNum) : oldNum;
      const cmpNew = field === 'ram_total_mb' ? toNominalRamGb(newNum) : newNum;
      if (cmpNew < cmpOld) {
        direction = 'DOWNGRADE';
        severity = 'CRITICAL';
      } else if (cmpNew > cmpOld) {
        direction = 'UPGRADE';
        severity = 'INFO';
      }
    }
  } else if (field === 'disk_type') {
    const rOld = diskTypeRank(oldVal);
    const rNew = diskTypeRank(newVal);
    if (rOld > 0 && rNew > 0) {
      if (rNew < rOld) {
        direction = 'DOWNGRADE';
        severity = 'CRITICAL';
      } else if (rNew > rOld) {
        direction = 'UPGRADE';
        severity = 'INFO';
      }
    }
  }

  return {
    ...change,
    change_category: category,
    category_label: CATEGORY_LABELS[category] || CATEGORY_LABELS.OTHER,
    is_hardware_physical: isPhysical,
    direction,
    change_severity: severity,
  };
}

function matchesInventoryCategory(classified, category = 'ALL') {
  const cat = String(category || 'ALL').trim().toUpperCase();
  if (!cat || cat === 'ALL') return true;
  if (cat === 'HARDWARE') return Boolean(classified?.is_hardware_physical);
  return classified?.change_category === cat;
}

function formatChangeValue(field, value) {
  if (value === null || value === undefined || value === '') return '—';
  if (field === 'ram_total_mb') {
    const gb = toNominalRamGb(value);
    return gb > 0 ? `${gb} GB` : `${value} MB`;
  }
  if (field === 'ram_total_gb' || field === 'disk_total_gb') {
    return `${value} GB`;
  }
  return String(value);
}

function formatHardwareChangeSummary(hostname, changes = []) {
  const physical = changes.map(classifyInventoryChange).filter((c) => c.is_hardware_physical);
  if (physical.length === 0) return '';
  const hasDowngrade = physical.some((c) => c.direction === 'DOWNGRADE');
  const parts = physical.slice(0, 3).map((c) => {
    const label = FIELD_NAMES_PT[c.field_name] || c.field_name;
    const oldTxt = formatChangeValue(c.field_name, c.old_value);
    const newTxt = formatChangeValue(c.field_name, c.new_value);
    const verb =
      c.direction === 'DOWNGRADE'
        ? 'reduzida'
        : c.direction === 'UPGRADE'
          ? 'ampliada'
          : 'alterada';
    return `${label} ${verb} (${oldTxt} → ${newTxt})`;
  });
  const prefix = hasDowngrade
    ? `Alerta patrimonial em ${hostname}: `
    : `Alteração de hardware em ${hostname}: `;
  return `${prefix}${parts.join('; ')}`.slice(0, 250);
}

module.exports = {
  CATEGORY_MAP,
  PHYSICAL_CATEGORIES,
  CATEGORY_LABELS,
  classifyInventoryChange,
  matchesInventoryCategory,
  formatHardwareChangeSummary,
  toNominalRamGb,
};
