/**
 * Planta arquitetônica e grafo de navegação multi-pavimentos do Digital Twin.
 *
 * A planta é derivada exclusivamente dos setores reais do banco (bounds_x,
 * bounds_z, width_3d, depth_3d, floor_level). Este módulo identifica:
 *  - elevação vertical real por pavimento (FLOOR_HEIGHT = 3.25m);
 *  - faixas de corredor entre linhas de salas por andar;
 *  - posições reais de portas voltadas ao corredor;
 *  - segmentos de colisão AABB (paredes com aberturas de porta reais);
 *  - pontos seguros de entrada interna de cada sala para o modo 1ª Pessoa.
 */

const EPS = 0.01;
export const DOOR_OPENING_WIDTH = 1.24;
export const WALL_THICKNESS = 0.18;
export const FLOOR_HEIGHT = 3.25;

export function getSectorFloorLevel(sector) {
  const n = Math.round(Number(sector?.floor_level || 1));
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(5, n);
}

export function getFloorElevation(floorLevel = 1) {
  const level = Math.max(1, Math.round(Number(floorLevel || 1)) || 1);
  return (level - 1) * FLOOR_HEIGHT;
}

export function getUnitFloors(sectors = []) {
  const set = new Set();
  for (const s of sectors) {
    set.add(getSectorFloorLevel(s));
  }
  if (set.size === 0) return [1];
  return Array.from(set).sort((a, b) => a - b);
}

export function sectorBox(sector) {
  const bx = Number(sector.bounds_x || 0);
  const bz = Number(sector.bounds_z || 0);
  const w = Number(sector.width_3d || 9.0);
  const d = Number(sector.depth_3d || 5.0);
  const hw = w / 2;
  const hd = d / 2;
  const floorLevel = getSectorFloorLevel(sector);
  return {
    id: Number(sector.id),
    name: sector.name || sector.code || `Setor ${sector.id}`,
    roomTheme: String(sector.room_theme || '').trim().toUpperCase(),
    floorLevel,
    floorY: getFloorElevation(floorLevel),
    bx,
    bz,
    w,
    d,
    hw,
    hd,
    x0: bx - hw,
    x1: bx + hw,
    z0: bz - hd,
    z1: bz + hd,
  };
}

/**
 * Faixas de circulação entre linhas de salas (para um pavimento específico).
 * @returns {Array<{x0:number,x1:number,z0:number,z1:number,width:number}>}
 */
export function computeCorridorBands(sectors = []) {
  if (!sectors.length) return [];

  const boxes = sectors.map(sectorBox);
  const rows = new Map();
  for (const box of boxes) {
    const key = box.bz.toFixed(2);
    const row = rows.get(key) || { z0: Infinity, z1: -Infinity, x0: Infinity, x1: -Infinity };
    row.z0 = Math.min(row.z0, box.z0);
    row.z1 = Math.max(row.z1, box.z1);
    row.x0 = Math.min(row.x0, box.x0);
    row.x1 = Math.max(row.x1, box.x1);
    rows.set(key, row);
  }

  const ordered = [...rows.values()].sort((a, b) => a.z0 - b.z0);
  const bands = [];
  for (let i = 0; i < ordered.length - 1; i += 1) {
    const current = ordered[i];
    const next = ordered[i + 1];
    const gap = next.z0 - current.z1;
    if (gap > EPS) {
      bands.push({
        x0: Math.min(current.x0, next.x0),
        x1: Math.max(current.x1, next.x1),
        z0: current.z1,
        z1: next.z0,
        width: gap,
      });
    }
  }
  return bands;
}

/**
 * Portas de cada setor voltadas para o corredor mais próximo.
 * @returns {Array<{id:number,x:number,z:number,side:'north'|'south'}>}
 */
export function computeCorridorDoors(sectors = [], bands = []) {
  if (!sectors.length || !bands.length) return [];
  return sectors
    .map((sector) => {
      const box = sectorBox(sector);
      let best = null;
      for (const band of bands) {
        const toNorth = Math.abs(box.z1 - band.z0);
        const toSouth = Math.abs(box.z0 - band.z1);
        const distance = Math.min(toNorth, toSouth);
        if (!best || distance < best.distance) {
          best = {
            distance,
            side: toNorth <= toSouth ? 'north' : 'south',
            z: toNorth <= toSouth ? box.z1 : box.z0,
          };
        }
      }
      return best && best.distance < 0.6
        ? { id: Number(sector.id), x: (box.x0 + box.x1) / 2, z: best.z, side: best.side }
        : null;
    })
    .filter(Boolean);
}

/**
 * Gera o grafo espacial de navegação para um pavimento específico (limites caminháveis,
 * paredes com vãos abertos de porta e pontos seguros de entrada em 1ª Pessoa).
 */
export function computeNavigationGraph(
  sectors = [],
  corridorBands = null,
  doors = null,
  floorLevel = 1
) {
  const targetFloor = Math.max(1, Math.round(Number(floorLevel || 1)) || 1);
  const floorSectors = sectors.filter((s) => getSectorFloorLevel(s) === targetFloor);
  const activeList = floorSectors.length > 0 ? floorSectors : sectors;
  const baseY = getFloorElevation(targetFloor);

  const bands = corridorBands || computeCorridorBands(activeList);
  const resolvedDoors = doors || computeCorridorDoors(activeList, bands);
  const doorBySector = new Map(resolvedDoors.map((d) => [Number(d.id), d]));
  const wallColliders = [];
  const roomEntries = new Map();
  const roomBoxes = activeList.map(sectorBox);

  const halfT = WALL_THICKNESS / 2;
  const halfDoor = DOOR_OPENING_WIDTH / 2;

  const pushWall = (minX, maxX, minZ, maxZ) => {
    if (maxX - minX > 0.04 && maxZ - minZ > 0.04) {
      wallColliders.push({ minX, maxX, minZ, maxZ });
    }
  };

  for (const box of roomBoxes) {
    const door = doorBySector.get(box.id);
    const doorOnSouth = door ? door.side === 'north' : box.bz < 0;
    const doorOnNorth = door ? door.side === 'south' : box.bz >= 0 && bands.length > 0;

    // Parede Norte (z0)
    if (doorOnNorth) {
      const dx = door ? door.x : box.bx;
      pushWall(box.x0, dx - halfDoor, box.z0 - halfT, box.z0 + halfT);
      pushWall(dx + halfDoor, box.x1, box.z0 - halfT, box.z0 + halfT);
    } else {
      pushWall(box.x0, box.x1, box.z0 - halfT, box.z0 + halfT);
    }

    // Parede Sul (z1)
    if (doorOnSouth) {
      const dx = door ? door.x : box.bx;
      pushWall(box.x0, dx - halfDoor, box.z1 - halfT, box.z1 + halfT);
      pushWall(dx + halfDoor, box.x1, box.z1 - halfT, box.z1 + halfT);
    } else {
      pushWall(box.x0, box.x1, box.z1 - halfT, box.z1 + halfT);
    }

    // Paredes Laterais Oeste (x0) e Leste (x1)
    pushWall(box.x0 - halfT, box.x0 + halfT, box.z0, box.z1);
    pushWall(box.x1 - halfT, box.x1 + halfT, box.z0, box.z1);

    // Ponto seguro de entrada em 1ª pessoa: logo após o arco da folha da porta (~1.02m)
    const entryX = door ? door.x + 0.22 : box.bx;
    const entryZ = doorOnSouth
      ? box.z1 - Math.min(1.02, box.d * 0.22)
      : doorOnNorth
        ? box.z0 + Math.min(1.02, box.d * 0.22)
        : box.z1 - Math.min(1.02, box.d * 0.22);

    const lookZ = doorOnSouth ? box.bz - box.d * 0.28 : box.bz + box.d * 0.28;
    const isMeetRoom = box.roomTheme === 'MEET';
    roomEntries.set(box.id, {
      sectorId: box.id,
      name: box.name,
      floorLevel: box.floorLevel,
      floorY: box.floorY,
      entry: [isMeetRoom ? box.bx : entryX, box.floorY + 1.62, entryZ],
      lookAt: [isMeetRoom ? box.bx : box.bx - box.w * 0.08, box.floorY + 1.32, lookZ],
      box,
    });
  }

  // Paredes fechando as extremidades Leste/Oeste dos corredores
  for (const band of bands) {
    pushWall(band.x0 - halfT, band.x0 + halfT, band.z0, band.z1);
    pushWall(band.x1 - halfT, band.x1 + halfT, band.z0, band.z1);
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const b of roomBoxes) {
    minX = Math.min(minX, b.x0);
    maxX = Math.max(maxX, b.x1);
    minZ = Math.min(minZ, b.z0);
    maxZ = Math.max(maxZ, b.z1);
  }
  if (!Number.isFinite(minX)) {
    minX = -9;
    maxX = 9;
    minZ = -6;
    maxZ = 6;
  }

  return {
    floorLevel: targetFloor,
    baseY,
    corridorBands: bands,
    doors: resolvedDoors,
    wallColliders,
    roomEntries,
    roomBoxes,
    walkBounds: {
      minX: minX + 0.35,
      maxX: maxX - 0.35,
      minZ: minZ + 0.35,
      maxZ: maxZ - 0.35,
    },
  };
}

/**
 * Identifica em qual sala ou corredor do pavimento ativo o operador está posicionado.
 */
export function resolveRoomAtPosition(x, z, sectors = [], corridorBands = [], floorLevel = null) {
  const list =
    floorLevel !== null && floorLevel !== undefined
      ? sectors.filter((s) => getSectorFloorLevel(s) === Number(floorLevel))
      : sectors;
  for (const sec of list) {
    const b = sectorBox(sec);
    if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1) {
      return { type: 'SECTOR', sectorId: b.id, name: b.name, floorLevel: b.floorLevel };
    }
  }
  for (const band of corridorBands) {
    if (x >= band.x0 && x <= band.x1 && z >= band.z0 && z <= band.z1) {
      return {
        type: 'CORRIDOR',
        sectorId: null,
        name: floorLevel && Number(floorLevel) > 1 ? `Corredor ${floorLevel}º Andar` : 'Corredor Central',
        floorLevel: Number(floorLevel || 1),
      };
    }
  }
  return { type: 'EXTERIOR', sectorId: null, name: 'Área Externa', floorLevel: Number(floorLevel || 1) };
}
