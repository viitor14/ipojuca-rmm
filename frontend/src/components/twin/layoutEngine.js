import { resolveSectorArchetype } from './ArchitecturalShell';

/**
 * Motor Espacial Unificado (Layout Engine) do Digital Twin Realista.
 *
 * Fonte unica de verdade para:
 *  1. Posicionamento ergonomico e sem colisoes de computadores REAIS do RMM
 *     por arquetipo de setor (REC, CONS, FARM, ADM, TI), sem hardcoding de IDs/hostnames.
 *  2. Posicionamento coerente do mobiliario profissional PBR de cada setor,
 *     adaptado dinamicamente a width_3d e depth_3d (CRUD de setores).
 */

export const RECEPTION_COUNTER_LOCAL = { x: -2.05, z: 0.52, topY: 1.02 };
export const DESK_SURFACE_Y = 0.816;

function sortSectorMachines(list) {
  return [...list].sort((a, b) => Number(a.id) - Number(b.id));
}

/**
 * Gera posicoes livres de colisao para as estacoes REAIS de um setor.
 */
function buildSectorWorkstationSlots(sector, count) {
  const bx = Number(sector.bounds_x || 0);
  const bz = Number(sector.bounds_z || 0);
  const w = Number(sector.width_3d || 9.0);
  const d = Number(sector.depth_3d || 5.0);
  const halfW = w / 2;
  const halfD = d / 2;
  const archetype = resolveSectorArchetype(sector);

  if (archetype === 'REC' && w >= 7.2) {
    const slots = [
      // Posto 1 integrado a bancada interna do balcao em L (sem mesa extra)
      {
        x: bx + RECEPTION_COUNTER_LOCAL.x + 0.42,
        z: bz + RECEPTION_COUNTER_LOCAL.z + 0.28,
        rotY: Math.PI,
        hideDesk: true,
        surfaceY: RECEPTION_COUNTER_LOCAL.topY,
      },
      // Posto 2: mesa de apoio a leste
      { x: bx + Math.min(2.35, halfW - 1.5), z: bz + 0.72, rotY: Math.PI, surfaceY: DESK_SURFACE_Y },
      // Posto 3: triagem noroeste (livre do armario e painel ripado)
      { x: bx - 1.15, z: bz - Math.min(1.22, halfD - 1.15), rotY: Math.PI, surfaceY: DESK_SURFACE_Y },
      // Posto 4: regulacao nordeste (livre do purificador)
      { x: bx + Math.min(2.1, halfW - 1.75), z: bz - Math.min(1.22, halfD - 1.15), rotY: Math.PI, surfaceY: DESK_SURFACE_Y },
    ];
    for (let i = slots.length; i < count; i += 1) {
      const extraIdx = i - slots.length;
      const col = extraIdx % 3;
      const row = Math.floor(extraIdx / 3);
      slots.push({
        x: bx - halfW + 1.6 + col * Math.min(2.15, (w - 3.0) / 2),
        z: bz - 0.15 + row * 1.65,
        rotY: Math.PI,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots;
  }

  if (archetype === 'CONS') {
    // Maca fica no quadrante Leste (x > bx + 1.2) e bancada/pia no Nordeste;
    // Estacoes do medico e apoio ficam limpas no quadrante Oeste/Centro.
    const leftZoneW = Math.max(3.2, w - 3.6);
    const startX = bx - halfW + 1.55;
    const slots = [];
    for (let i = 0; i < count; i += 1) {
      const cols = count <= 2 ? Math.min(count, 2) : 2;
      const col = i % cols;
      const row = Math.floor(i / cols);
      const stepX = cols > 1 ? Math.min(2.15, (leftZoneW - 1.2) / (cols - 1)) : 0;
      slots.push({
        x: startX + col * stepX,
        z: bz - 0.55 + row * 1.75,
        rotY: Math.PI,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots;
  }

  if (archetype === 'FARM') {
    // Estante ocupa parede Oeste (-halfW + 0.4) e camara de vacinas canto Sudoeste/Leste;
    // Estacoes de dispensacao ocupam faixa central-leste livre da porta norte.
    const slots = [];
    const cols = count <= 2 ? Math.max(1, count) : Math.min(3, count);
    const usableW = Math.max(3.2, w - 3.2);
    const baseX = bx + 0.35;
    for (let i = 0; i < count; i += 1) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const stepX = cols > 1 ? Math.min(2.25, usableW / (cols - 1)) : 0;
      slots.push({
        x: baseX + (col - (cols - 1) / 2) * stepX,
        z: bz + 0.35 - row * 1.65,
        rotY: Math.PI,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots;
  }

  if (archetype === 'TI') {
    // Rack 42U + nobreak ficam na parede de fundo; bancadas tecnicas a frente
    const slots = [];
    const cols = count <= 2 ? Math.max(1, count) : Math.min(3, count);
    const spacing = Math.min(2.3, (w - 2.4) / Math.max(1, cols));
    for (let i = 0; i < count; i += 1) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      slots.push({
        x: bx + (col - (cols - 1) / 2) * spacing,
        z: bz + 0.25 + row * 1.7,
        rotY: Math.PI,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots;
  }

  // ADM / Coordenacao / Enfermagem e setores genericos
  const cols = count <= 2 ? Math.max(1, count) : count <= 4 ? 2 : 3;
  const spacing = Math.min(2.4, (w - 2.4) / Math.max(1, cols));
  const slots = [];
  for (let i = 0; i < count; i += 1) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    slots.push({
      x: bx + (col - (cols - 1) / 2) * spacing,
      z: bz - 0.35 + row * 1.75,
      rotY: Math.PI,
      surfaceY: DESK_SURFACE_Y,
    });
  }
  return slots;
}

/**
 * Calcula o mapa de posicoes 3D para todas as maquinas reais da unidade.
 */
export function computeMachineLayout(machines = [], sectors = []) {
  const result = new Map();
  const bySector = new Map();

  for (const m of machines) {
    const sid = Number(m.sector_id);
    if (!bySector.has(sid)) bySector.set(sid, []);
    bySector.get(sid).push(m);
  }

  bySector.forEach((list, sectorId) => {
    const sector = sectors.find((s) => Number(s.id) === sectorId);
    if (!sector) return;
    const ordered = sortSectorMachines(list);
    const slots = buildSectorWorkstationSlots(sector, ordered.length);
    ordered.forEach((m, i) => {
      result.set(m.id, slots[i]);
    });
  });

  return result;
}

/**
 * Retorna a lista declarativa de moveis ArchViz PBR para cada setor.
 * Todas as posicoes sao locais ao centro do setor [bounds_x, 0, bounds_z].
 */
export function computeRoomFurniturePlacements(sector) {
  const archetype = resolveSectorArchetype(sector);
  const w = Number(sector.width_3d || 9.0);
  const d = Number(sector.depth_3d || 5.0);
  const halfW = w / 2;
  const halfD = d / 2;
  const isNorth = Number(sector.bounds_z || 0) < 0;
  const backWallZ = isNorth ? -halfD + 0.56 : halfD - 0.56;
  const backFacingRot = isNorth ? Math.PI : 0;

  if (archetype === 'REC' && w >= 7.2) {
    return [
      {
        key: 'rec-counter',
        slot: 'reception_counter',
        position: [RECEPTION_COUNTER_LOCAL.x, 0, RECEPTION_COUNTER_LOCAL.z],
        rotation: [0, 0, 0],
      },
      {
        key: 'rec-printer',
        slot: 'thermal_printer',
        position: [RECEPTION_COUNTER_LOCAL.x - 0.72, RECEPTION_COUNTER_LOCAL.topY + 0.002, RECEPTION_COUNTER_LOCAL.z - 0.14],
        rotation: [0, Math.PI / 2, 0],
        dynamicLed: 'StatusLed_Printer',
      },
      {
        key: 'rec-cabinet',
        slot: 'storage_cabinet',
        position: [-halfW + 0.78, 0, -halfD + 0.46],
        rotation: [0, Math.PI, 0],
      },
      {
        key: 'rec-water',
        slot: 'water_dispenser',
        position: [halfW - 0.55, 0, -halfD + 0.44],
        rotation: [0, 0, 0],
        dynamicLed: 'StatusLed_Dispenser',
      },
      {
        key: 'rec-plant',
        slot: 'decorative_plant',
        position: [halfW - 0.52, 0, halfD - 0.58],
        rotation: [0, 0.5, 0],
      },
      {
        key: 'rec-bench',
        slot: 'waiting_bench',
        position: [-halfW + 0.56, 0, -0.35],
        rotation: [0, Math.PI / 2, 0],
      },
    ];
  }

  if (archetype === 'CONS') {
    return [
      {
        key: 'cons-bed',
        slot: 'exam_bed',
        position: [halfW - 1.35, 0, isNorth ? -halfD + 1.05 : halfD - 1.05],
        rotation: [0, isNorth ? Math.PI : 0, 0],
      },
      {
        key: 'cons-screen',
        slot: 'privacy_screen',
        position: [halfW - 2.55, 0, isNorth ? -halfD + 1.15 : halfD - 1.15],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        key: 'cons-sink',
        slot: 'clinical_sink_cabinet',
        position: [halfW - 0.52, 0, isNorth ? halfD - 1.25 : -halfD + 1.25],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        key: 'cons-cabinet',
        slot: 'storage_cabinet',
        position: [-halfW + 0.72, 0, backWallZ],
        rotation: [0, backFacingRot, 0],
      },
      {
        key: 'cons-plant',
        slot: 'decorative_plant',
        position: [-halfW + 0.52, 0, isNorth ? halfD - 0.56 : -halfD + 0.56],
        rotation: [0, 1.1, 0],
      },
    ];
  }

  if (archetype === 'FARM') {
    return [
      {
        key: 'farm-shelf-1',
        slot: 'pharmacy_shelf',
        position: [-halfW + 0.44, 0, 0.15],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        key: 'farm-fridge',
        slot: 'vaccine_fridge',
        position: [halfW - 0.52, 0, -0.45],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        key: 'farm-sink',
        slot: 'clinical_sink_cabinet',
        position: [-halfW + 1.95, 0, isNorth ? -halfD + 0.48 : halfD - 0.48],
        rotation: [0, isNorth ? Math.PI : 0, 0],
      },
      {
        key: 'farm-cabinet',
        slot: 'storage_cabinet',
        position: [halfW - 0.46, 0, 1.05],
        rotation: [0, -Math.PI / 2, 0],
      },
    ];
  }

  if (archetype === 'TI') {
    return [
      {
        key: 'ti-rack',
        slot: 'server_rack',
        position: [0.0, 0, backWallZ + (isNorth ? 0.16 : -0.16)],
        rotation: [0, backFacingRot, 0],
      },
      {
        key: 'ti-cabinet',
        slot: 'storage_cabinet',
        position: [-halfW + 0.76, 0, backWallZ],
        rotation: [0, backFacingRot, 0],
      },
    ];
  }

  // ADM / Coordenação / Enfermagem
  return [
    {
      key: 'adm-cabinet-1',
      slot: 'storage_cabinet',
      position: [-halfW + 0.78, 0, backWallZ],
      rotation: [0, backFacingRot, 0],
    },
    {
      key: 'adm-cabinet-2',
      slot: 'storage_cabinet',
      position: [halfW - 0.78, 0, backWallZ],
      rotation: [0, backFacingRot, 0],
    },
    {
      key: 'adm-water',
      slot: 'water_dispenser',
      position: [halfW - 0.52, 0, isNorth ? halfD - 0.58 : -halfD + 0.58],
      rotation: [0, -Math.PI / 2, 0],
      dynamicLed: 'StatusLed_Dispenser',
    },
    {
      key: 'adm-plant',
      slot: 'decorative_plant',
      position: [-halfW + 0.52, 0, isNorth ? halfD - 0.58 : -halfD + 0.58],
      rotation: [0, 0.8, 0],
    },
  ];
}
