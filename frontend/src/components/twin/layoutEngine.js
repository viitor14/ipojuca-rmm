import { resolveSectorArchetype } from './ArchitecturalShell';
import {
  computeFloorTopology,
  getFloorElevation,
  getSectorFloorLevel,
  getUnitFloors,
} from './floorPlan';

/**
 * Motor Espacial Unificado (Layout Engine) do Digital Twin Realista Multi-Pavimentos.
 *
 * Fonte única de verdade para:
 *  1. Posicionamento ergonômico e sem colisões de computadores REAIS do RMM
 *     por arquétipo de setor clínico (REC, CONS, FARM, ADM, TI) e
 *     empresarial (LOBBY, OPEN, EXEC, MEET), com elevação por pavimento (floor_level).
 *  2. Posicionamento coerente do mobiliário profissional PBR de cada setor,
 *     orientado pelo lado real da porta do corredor (compatível com múltiplos corredores).
 */

export const RECEPTION_COUNTER_LOCAL = { x: -2.05, z: 0.52, topY: 1.02 };
export const EXEC_DESK_TOP_Y = 0.764;
export const DESK_SURFACE_Y = 0.816;

function sortSectorMachines(list) {
  return [...list].sort((a, b) => Number(a.id) - Number(b.id));
}

function resolveRoomOnNorthSideOfCorridor(sector, doorWallSide = null) {
  if (doorWallSide === 'south') return true;
  if (doorWallSide === 'north') return false;
  return Number(sector?.bounds_z || 0) < 0;
}

/**
 * Gera posições livres de colisão para as estações REAIS de um setor.
 */
function buildSectorWorkstationSlots(sector, count, doorWallSide = null) {
  const bx = Number(sector.bounds_x || 0);
  const bz = Number(sector.bounds_z || 0);
  const w = Number(sector.width_3d || 9.0);
  const d = Number(sector.depth_3d || 5.0);
  const halfW = w / 2;
  const halfD = d / 2;
  const floorLevel = getSectorFloorLevel(sector);
  const floorY = getFloorElevation(floorLevel);
  const isNorth = resolveRoomOnNorthSideOfCorridor(sector, doorWallSide);
  const archetype = resolveSectorArchetype(sector);

  const attachFloor = (slot) => ({
    ...slot,
    floorLevel,
    floorY,
    surfaceY: floorY + (slot.surfaceY ?? DESK_SURFACE_Y),
  });

  // 1. RECEPÇÃO EMPRESARIAL / HALL (LOBBY)
  if (archetype === 'LOBBY') {
    const slots = [
      // Posto 1 acoplado ao balcão corporativo (sem mesa extra)
      {
        x: bx - 1.65,
        z: bz + (isNorth ? 0.55 : -0.55),
        rotY: isNorth ? Math.PI : 0,
        hideDesk: true,
        surfaceY: RECEPTION_COUNTER_LOCAL.topY,
      },
      // Posto 2: apoio protocolo ao lado do balcão
      {
        x: bx + Math.min(0.65, halfW - 3.8),
        z: bz + (isNorth ? -1.18 : 1.18),
        rotY: isNorth ? Math.PI : 0,
        surfaceY: DESK_SURFACE_Y,
      },
      // Posto 3: triagem administrativa
      {
        x: bx - Math.min(2.6, halfW - 1.6),
        z: bz + (isNorth ? -1.15 : 1.15),
        rotY: isNorth ? Math.PI : 0,
        surfaceY: DESK_SURFACE_Y,
      },
    ];
    for (let i = slots.length; i < count; i += 1) {
      const ex = i - slots.length;
      slots.push({
        x: bx - 1.2 + (ex % 3) * 1.9,
        z: bz + (isNorth ? -1.15 : 1.15),
        rotY: isNorth ? Math.PI : 0,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots.map(attachFloor);
  }

  // 2. GABINETE / DIRETORIA EXECUTIVA (EXEC)
  if (archetype === 'EXEC') {
    const deskX = bx - Math.min(1.45, halfW * 0.28);
    const deskZ = bz + (isNorth ? -0.45 : 0.45);
    const slots = [
      // Posto principal integrado diretamente sobre a mesa executiva em L (nogueira),
      // tela e teclado voltados para a poltrona executiva atrás da mesa
      {
        x: deskX - 0.08,
        z: deskZ + (isNorth ? -0.06 : 0.06),
        rotY: isNorth ? 0 : Math.PI,
        hideDesk: true,
        hideChair: true,
        surfaceY: EXEC_DESK_TOP_Y,
      },
      // Posto 2 (assessoria/chefia de gabinete) em mesa complementar sem colidir com o lounge
      {
        x: bx + Math.min(1.4, halfW - 2.6),
        z: bz + (isNorth ? -1.05 : 1.05),
        rotY: isNorth ? Math.PI : 0,
        surfaceY: DESK_SURFACE_Y,
      },
    ];
    for (let i = slots.length; i < count; i += 1) {
      const ex = i - slots.length;
      slots.push({
        x: bx - halfW + 1.55 + (ex % 3) * 2.0,
        z: bz + (isNorth ? 0.95 : -0.95),
        rotY: isNorth ? Math.PI : 0,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots.map(attachFloor);
  }

  // 3. SALA DE REUNIÕES / CONFERÊNCIA (MEET)
  if (archetype === 'MEET') {
    // A mesa de conferência de 3.0m ocupa o centro; PCs de apresentação ficam nas laterais livres
    const slots = [];
    for (let i = 0; i < count; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2);
      slots.push({
        x: bx + side * Math.max(2.65, halfW - 1.45),
        z: bz + (isNorth ? -0.85 + row * 1.55 : 0.85 - row * 1.55),
        rotY: side < 0 ? Math.PI / 2 : -Math.PI / 2,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots.map(attachFloor);
  }

  // 4. ESCRITÓRIO DEPARTAMENTAL EMPRESARIAL (OPEN — RH, Financeiro, Licitação, Regulação, Vigilância)
  if (archetype === 'OPEN') {
    // Suporta ilhas organizadas para 1 a 8+ estações reais mantendo corredor de circulação e área da multifuncional livres
    const usableW = Math.max(3.6, w - 2.6);
    const cols = count <= 2 ? Math.max(1, count) : count <= 4 ? 2 : count <= 6 ? 3 : 4;
    const stepX = cols > 1 ? Math.min(2.15, usableW / (cols - 1)) : 0;
    const rowsTotal = Math.max(1, Math.ceil(count / cols));
    const slots = [];
    for (let i = 0; i < count; i += 1) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const zOffset =
        rowsTotal === 1
          ? isNorth ? -0.35 : 0.35
          : (row - (rowsTotal - 1) / 2) * Math.min(1.85, (d - 2.0) / Math.max(1, rowsTotal - 1));
      slots.push({
        x: bx - 0.2 + (col - (cols - 1) / 2) * stepX,
        z: bz + zOffset,
        rotY: isNorth ? Math.PI : 0,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots.map(attachFloor);
  }

  // 5. RECEPÇÃO CLÍNICA (REC)
  if (archetype === 'REC' && w >= 7.2) {
    const slots = [
      {
        x: bx + RECEPTION_COUNTER_LOCAL.x + 0.42,
        z: bz + RECEPTION_COUNTER_LOCAL.z + 0.28,
        rotY: Math.PI,
        hideDesk: true,
        surfaceY: RECEPTION_COUNTER_LOCAL.topY,
      },
      { x: bx + Math.min(2.35, halfW - 1.5), z: bz + 0.72, rotY: Math.PI, surfaceY: DESK_SURFACE_Y },
      { x: bx - 1.15, z: bz - Math.min(1.22, halfD - 1.15), rotY: Math.PI, surfaceY: DESK_SURFACE_Y },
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
    return slots.map(attachFloor);
  }

  // 6. CONSULTÓRIO CLÍNICO (CONS)
  if (archetype === 'CONS') {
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
    return slots.map(attachFloor);
  }

  // 7. FARMÁCIA / VACINAÇÃO (FARM)
  if (archetype === 'FARM') {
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
    return slots.map(attachFloor);
  }

  // 8. SALA DE TI / CPD (TI)
  if (archetype === 'TI') {
    const slots = [];
    const cols = count <= 2 ? Math.max(1, count) : Math.min(3, count);
    const spacing = Math.min(2.3, (w - 2.4) / Math.max(1, cols));
    for (let i = 0; i < count; i += 1) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      slots.push({
        x: bx + (col - (cols - 1) / 2) * spacing,
        z: bz + (isNorth ? 0.25 - row * 1.65 : -0.25 + row * 1.65),
        rotY: isNorth ? Math.PI : 0,
        surfaceY: DESK_SURFACE_Y,
      });
    }
    return slots.map(attachFloor);
  }

  // 9. ADM / Coordenação / Enfermagem e setores genéricos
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
  return slots.map(attachFloor);
}

/**
 * Calcula o mapa de posições 3D (X, Y por pavimento, Z) para todas as máquinas reais da unidade.
 */
export function computeMachineLayout(machines = [], sectors = []) {
  const result = new Map();
  const bySector = new Map();

  // Mapeia o lado real da porta de cada setor em todos os pavimentos (suporte multi-corredores)
  const doorSideBySector = new Map();
  for (const fl of getUnitFloors(sectors)) {
    const flSectors = sectors.filter((s) => getSectorFloorLevel(s) === fl);
    const topo = computeFloorTopology(flSectors, fl);
    topo.doorBySector.forEach((door, sid) => {
      doorSideBySector.set(sid, door.wallSide);
    });
  }

  for (const m of machines) {
    const sid = Number(m.sector_id);
    if (!bySector.has(sid)) bySector.set(sid, []);
    bySector.get(sid).push(m);
  }

  bySector.forEach((list, sectorId) => {
    const sector = sectors.find((s) => Number(s.id) === sectorId);
    if (!sector) return;
    const ordered = sortSectorMachines(list);
    const slots = buildSectorWorkstationSlots(
      sector,
      ordered.length,
      doorSideBySector.get(sectorId) || null
    );
    ordered.forEach((m, i) => {
      result.set(m.id, slots[i]);
    });
  });

  return result;
}

/**
 * Retorna a lista declarativa de móveis ArchViz PBR para cada setor.
 * Todas as posições são locais ao centro do setor [bounds_x, floorY, bounds_z].
 */
export function computeRoomFurniturePlacements(sector, doorWallSide = null) {
  const archetype = resolveSectorArchetype(sector);
  const w = Number(sector.width_3d || 9.0);
  const d = Number(sector.depth_3d || 5.0);
  const halfW = w / 2;
  const halfD = d / 2;
  const isNorth = resolveRoomOnNorthSideOfCorridor(sector, doorWallSide);
  const backWallZ = isNorth ? -halfD + 0.48 : halfD - 0.48;
  const backFacingRot = isNorth ? Math.PI : 0;

  // --- EMPRESARIAL 1: RECEPÇÃO / HALL EMPRESARIAL (LOBBY) ---
  if (archetype === 'LOBBY') {
    return [
      {
        key: 'lobby-counter',
        slot: 'reception_counter',
        position: [-2.05, 0, isNorth ? 0.25 : -0.25],
        rotation: [0, isNorth ? 0 : Math.PI, 0],
      },
      {
        key: 'lobby-printer',
        slot: 'thermal_printer',
        position: [-2.75, RECEPTION_COUNTER_LOCAL.topY + 0.002, isNorth ? 0.12 : -0.12],
        rotation: [0, Math.PI / 2, 0],
        dynamicLed: 'StatusLed_Printer',
      },
      {
        key: 'lobby-sofa',
        slot: 'corporate_sofa',
        position: [Math.min(2.65, halfW - 1.55), 0, isNorth ? -0.35 : 0.35],
        rotation: [0, isNorth ? Math.PI : 0, 0],
      },
      {
        key: 'lobby-plant-w',
        slot: 'decorative_plant',
        position: [-halfW + 0.56, 0, isNorth ? -halfD + 0.56 : halfD - 0.56],
        rotation: [0, 0.4, 0],
      },
      {
        key: 'lobby-plant-e',
        slot: 'decorative_plant',
        position: [halfW - 0.56, 0, isNorth ? halfD - 0.62 : -halfD + 0.62],
        rotation: [0, -0.5, 0],
      },
    ];
  }

  // --- EMPRESARIAL 2: GABINETE / DIRETORIA EXECUTIVA (EXEC) ---
  if (archetype === 'EXEC') {
    const deskX = -Math.min(1.45, halfW * 0.28);
    const deskZ = isNorth ? -0.45 : 0.45;
    return [
      {
        key: 'exec-desk',
        slot: 'exec_desk',
        position: [deskX, 0, deskZ],
        rotation: [0, isNorth ? Math.PI : 0, 0],
      },
      {
        key: 'exec-chair',
        slot: 'ergonomic_chair',
        position: [deskX - 0.06, 0, deskZ + (isNorth ? -0.74 : 0.74)],
        rotation: [0, isNorth ? Math.PI : 0, 0],
      },
      {
        key: 'exec-credenza',
        slot: 'coffee_credenza',
        position: [-halfW + 0.44, 0, isNorth ? 0.55 : -0.55],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        key: 'exec-sofa',
        slot: 'corporate_sofa',
        position: [Math.min(2.6, halfW - 1.55), 0, isNorth ? -0.35 : 0.35],
        rotation: [0, isNorth ? Math.PI : 0, 0],
      },
      {
        key: 'exec-plant',
        slot: 'decorative_plant',
        position: [halfW - 0.55, 0, isNorth ? -halfD + 0.55 : halfD - 0.55],
        rotation: [0, 0.3, 0],
      },
    ];
  }

  // --- EMPRESARIAL 3: SALA DE REUNIÕES / CONFERÊNCIA (MEET) ---
  if (archetype === 'MEET') {
    return [
      {
        key: 'meet-table',
        slot: 'meeting_table',
        position: [0, 0, isNorth ? 0.18 : -0.18],
        rotation: [0, 0, 0],
      },
      // Em salas na ala Norte a parede traseira (Norte) tem altura completa em ISO;
      // na ala Sul a parede Sul fica em corte cutaway, logo a TV 75" vai na parede Leste (altura completa)
      isNorth
        ? {
            key: 'meet-tv',
            slot: 'wall_display_tv',
            position: [0, 1.32, -halfD + 0.14],
            rotation: [0, Math.PI, 0],
          }
        : {
            key: 'meet-tv',
            slot: 'wall_display_tv',
            position: [halfW - 0.14, 1.32, 0],
            rotation: [0, -Math.PI / 2, 0],
          },
      {
        key: 'meet-credenza',
        slot: 'coffee_credenza',
        position: isNorth ? [halfW - 0.46, 0, 0.1] : [-halfW + 0.46, 0, -0.1],
        rotation: [0, isNorth ? Math.PI / 2 : -Math.PI / 2, 0],
      },
      {
        key: 'meet-plant-l',
        slot: 'decorative_plant',
        position: [-halfW + 0.58, 0, isNorth ? -halfD + 0.58 : halfD - 0.58],
        rotation: [0, 0.4, 0],
      },
      {
        key: 'meet-plant-r',
        slot: 'decorative_plant',
        position: [halfW - 0.58, 0, isNorth ? -halfD + 0.58 : halfD - 0.58],
        rotation: [0, -0.4, 0],
      },
    ];
  }

  // --- EMPRESARIAL 4: ESCRITÓRIO DEPARTAMENTAL (OPEN) ---
  if (archetype === 'OPEN') {
    return [
      {
        key: 'open-mfp',
        slot: 'multifunction_printer',
        position: [halfW - 0.58, 0, isNorth ? -halfD + 0.56 : halfD - 0.56],
        rotation: [0, Math.PI / 2, 0],
        dynamicLed: 'StatusLed_Mfp',
      },
      {
        key: 'open-cab-l',
        slot: 'storage_cabinet',
        position: [-halfW + 0.85, 0, backWallZ],
        rotation: [0, backFacingRot, 0],
      },
      {
        key: 'open-cab-r',
        slot: 'storage_cabinet',
        position: [halfW - 1.85, 0, backWallZ],
        rotation: [0, backFacingRot, 0],
      },
      {
        key: 'open-plant',
        slot: 'decorative_plant',
        position: [-halfW + 0.55, 0, isNorth ? halfD - 0.62 : -halfD + 0.62],
        rotation: [0, 0.6, 0],
      },
    ];
  }

  // --- CLÍNICOS EXISTENTES (100% preservados) ---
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
        position: [
          RECEPTION_COUNTER_LOCAL.x - 0.72,
          RECEPTION_COUNTER_LOCAL.topY + 0.002,
          RECEPTION_COUNTER_LOCAL.z - 0.14,
        ],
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
        position: [-halfW + 0.52, 0, isNorth ? halfD - 0.62 : -halfD + 0.62],
        rotation: [0, 0.4, 0],
      },
    ];
  }

  if (archetype === 'FARM') {
    return [
      {
        key: 'farm-shelf-a',
        slot: 'pharmacy_shelf',
        position: [-halfW + 0.44, 0, -0.82],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        key: 'farm-shelf-b',
        slot: 'pharmacy_shelf',
        position: [-halfW + 0.44, 0, 0.88],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        key: 'farm-fridge',
        slot: 'vaccine_fridge',
        position: [halfW - 0.55, 0, isNorth ? -halfD + 0.62 : halfD - 0.62],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        key: 'farm-sink',
        slot: 'clinical_sink_cabinet',
        position: [halfW - 0.55, 0, isNorth ? 0.55 : -0.55],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        key: 'farm-plant',
        slot: 'decorative_plant',
        position: [halfW - 0.52, 0, isNorth ? halfD - 0.6 : -halfD + 0.6],
        rotation: [0, -0.3, 0],
      },
    ];
  }

  if (archetype === 'TI') {
    return [
      {
        key: 'ti-rack-1',
        slot: 'server_rack',
        position: [-halfW + 0.92, 0, backWallZ],
        rotation: [0, backFacingRot, 0],
      },
      {
        key: 'ti-cabinet',
        slot: 'storage_cabinet',
        position: [halfW - 0.95, 0, backWallZ],
        rotation: [0, backFacingRot, 0],
      },
      {
        key: 'ti-plant',
        slot: 'decorative_plant',
        position: [halfW - 0.52, 0, isNorth ? halfD - 0.58 : -halfD + 0.58],
        rotation: [0, 0.8, 0],
      },
    ];
  }

  // ADM / Coordenação / Enfermagem
  return [
    {
      key: 'adm-cabinet-l',
      slot: 'storage_cabinet',
      position: [-halfW + 0.82, 0, backWallZ],
      rotation: [0, backFacingRot, 0],
    },
    {
      key: 'adm-cabinet-r',
      slot: 'storage_cabinet',
      position: [halfW - 0.82, 0, backWallZ],
      rotation: [0, backFacingRot, 0],
    },
    {
      key: 'adm-water',
      slot: 'water_dispenser',
      position: [-halfW + 0.52, 0, isNorth ? halfD - 0.65 : -halfD + 0.65],
      rotation: [0, Math.PI / 2, 0],
      dynamicLed: 'StatusLed_Dispenser',
    },
    {
      key: 'adm-plant',
      slot: 'decorative_plant',
      position: [halfW - 0.55, 0, isNorth ? halfD - 0.6 : -halfD + 0.6],
      rotation: [0, 0.3, 0],
    },
  ];
}
