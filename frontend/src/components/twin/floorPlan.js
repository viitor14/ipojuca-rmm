/**
 * Planta arquitetônica e grafo de navegação multi-pavimentos e multi-corredores do Digital Twin.
 *
 * A planta é derivada exclusivamente dos setores reais do banco (bounds_x,
 * bounds_z, width_3d, depth_3d, floor_level). Este módulo é a fonte única de verdade para:
 *  - elevação vertical real por pavimento (FLOOR_HEIGHT = 3.25m);
 *  - detecção de vizinhos reais nas 4 direções (Norte, Sul, Leste, Oeste);
 *  - múltiplos corredores horizontais + Galeria Transversal Oeste ligando corredores;
 *  - posições reais de portas (jamais abrindo para paredes de salas vizinhas);
 *  - segmentos de colisão AABB (paredes com aberturas de porta e interseções livres);
 *  - pontos seguros de entrada interna de cada sala para o modo 1ª Pessoa.
 */

const EPS = 0.01;
const NEIGHBOR_TOL = 0.38;
const OVERLAP_MIN = 0.35;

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

function intervalOverlap(a0, a1, b0, b1) {
  return Math.min(a1, b1) - Math.max(a0, b0);
}

function subtractIntervals(start, end, cuts = []) {
  const sorted = cuts
    .map(([a, b]) => [Math.max(start, a), Math.min(end, b)])
    .filter(([a, b]) => b - a > 0.04)
    .sort((a, b) => a[0] - b[0]);

  const result = [];
  let cursor = start;
  for (const [a, b] of sorted) {
    if (a - cursor > 0.04) {
      result.push([cursor, a]);
    }
    cursor = Math.max(cursor, b);
  }
  if (end - cursor > 0.04) {
    result.push([cursor, end]);
  }
  return result;
}

/**
 * Calcula a topologia arquitetônica completa de UM pavimento:
 * - vizinhos reais por sala nas 4 faces (north/south/west/east)
 * - corredores horizontais (incluindo corredor frontal de ala recém-aberta)
 * - Galeria Transversal Oeste quando há 2+ corredores horizontais
 * - portas livres de colisão (nunca voltadas para paredes vizinhas)
 * - diagnóstico de planta legada (hasLayoutWarning)
 */
export function computeFloorTopology(sectors = [], floorLevel = 1) {
  if (!sectors.length) {
    return {
      boxes: [],
      neighborsBySector: new Map(),
      horizontalBands: [],
      transversalBands: [],
      corridorBands: [],
      doors: [],
      doorBySector: new Map(),
      hasLayoutWarning: false,
      layoutWarningReason: '',
    };
  }

  const boxes = sectors.map(sectorBox);
  const resolvedFloor = boxes[0]?.floorLevel || Number(floorLevel || 1);

  // 1. Mapa de vizinhos reais nas 4 direções
  const neighborsBySector = new Map();
  for (const a of boxes) {
    let north = false;
    let south = false;
    let west = false;
    let east = false;
    for (const b of boxes) {
      if (b.id === a.id) continue;
      if (intervalOverlap(a.x0, a.x1, b.x0, b.x1) > OVERLAP_MIN) {
        if (Math.abs(b.z1 - a.z0) < NEIGHBOR_TOL) north = true;
        if (Math.abs(b.z0 - a.z1) < NEIGHBOR_TOL) south = true;
      }
      if (intervalOverlap(a.z0, a.z1, b.z0, b.z1) > OVERLAP_MIN) {
        if (Math.abs(b.x1 - a.x0) < NEIGHBOR_TOL) west = true;
        if (Math.abs(b.x0 - a.x1) < NEIGHBOR_TOL) east = true;
      }
    }
    neighborsBySector.set(a.id, { north, south, west, east });
  }

  // 2. Agrupa salas em fileiras ordenadas de Norte para Sul
  const sortedBoxes = [...boxes].sort((a, b) => a.bz - b.bz || a.bx - b.bx);
  const rows = [];
  for (const box of sortedBoxes) {
    let row = rows.find((r) => Math.abs(r.bz - box.bz) < 0.45);
    if (!row) {
      row = {
        bz: box.bz,
        z0: box.z0,
        z1: box.z1,
        x0: box.x0,
        x1: box.x1,
        boxes: [],
      };
      rows.push(row);
    }
    row.boxes.push(box);
    row.z0 = Math.min(row.z0, box.z0);
    row.z1 = Math.max(row.z1, box.z1);
    row.x0 = Math.min(row.x0, box.x0);
    row.x1 = Math.max(row.x1, box.x1);
  }
  rows.sort((a, b) => a.z0 - b.z0);

  const floorMinX = boxes.reduce((m, b) => Math.min(m, b.x0), Infinity);

  // 3A. Corredores horizontais explícitos entre fileiras separadas por vão >= 0.8m
  const horizontalBands = [];
  for (let i = 0; i < rows.length - 1; i += 1) {
    const current = rows[i];
    const next = rows[i + 1];
    const gap = next.z0 - current.z1;
    if (gap >= 0.8) {
      horizontalBands.push({
        kind: 'horizontal',
        x0: Math.min(current.x0, next.x0),
        x1: Math.max(current.x1, next.x1),
        z0: current.z1,
        z1: next.z0,
        width: gap,
        isOpenNorthEdge: false,
        isOpenSouthEdge: false,
      });
    }
  }

  const detectedGap =
    horizontalBands.length > 0
      ? Math.min(2.8, Math.max(1.8, horizontalBands[0].width))
      : boxes.some((b) => b.w >= 10)
        ? 2.2
        : 2.0;

  // 3B. Ala recém-aberta colada de costas em outra fileira (ainda sem fileira oposta):
  //     abre automaticamente seu corredor frontal na face livre (Sul ou Norte)
  if (rows.length >= 2) {
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      const touchesExistingBand = horizontalBands.some(
        (band) => Math.abs(row.z0 - band.z1) < 0.55 || Math.abs(row.z1 - band.z0) < 0.55
      );
      if (touchesExistingBand) continue;

      const hasNorthRowTouch = i > 0 && Math.abs(row.z0 - rows[i - 1].z1) < 0.55;
      const hasSouthRowTouch = i < rows.length - 1 && Math.abs(rows[i + 1].z0 - row.z1) < 0.55;

      if (hasNorthRowTouch && !hasSouthRowTouch) {
        horizontalBands.push({
          kind: 'horizontal',
          x0: Math.min(floorMinX, row.x0),
          x1: row.x1,
          z0: row.z1,
          z1: row.z1 + detectedGap,
          width: detectedGap,
          isOpenNorthEdge: false,
          isOpenSouthEdge: true,
        });
      } else if (hasSouthRowTouch && !hasNorthRowTouch) {
        horizontalBands.push({
          kind: 'horizontal',
          x0: Math.min(floorMinX, row.x0),
          x1: row.x1,
          z0: row.z0 - detectedGap,
          z1: row.z0,
          width: detectedGap,
          isOpenNorthEdge: true,
          isOpenSouthEdge: false,
        });
      }
    }
  }

  horizontalBands.sort((a, b) => a.z0 - b.z0);
  horizontalBands.forEach((band, idx) => {
    band.index = idx;
    if (horizontalBands.length === 1) {
      band.label =
        resolvedFloor > 1 ? `Corredor ${resolvedFloor}º Andar` : 'Corredor Central';
    } else {
      band.label =
        resolvedFloor > 1
          ? `Corredor ${idx + 1} (${resolvedFloor}º Andar)`
          : `Corredor ${idx + 1}`;
    }
  });

  // 4. Galeria Transversal Oeste conectando 2+ corredores horizontais (ou salvando sala sanduichada legada)
  const hasSandwichedRoom = boxes.some((b) => {
    const nb = neighborsBySector.get(b.id);
    return nb?.north && nb?.south;
  });

  const transversalBands = [];
  if (horizontalBands.length >= 2 || (horizontalBands.length >= 1 && hasSandwichedRoom)) {
    const galW = Math.min(2.5, Math.max(2.0, detectedGap));
    // Alinha a borda Oeste de todos os corredores horizontais à borda da galeria
    for (const band of horizontalBands) {
      band.x0 = Math.min(band.x0, floorMinX);
    }
    let galZ0 = Math.min(...horizontalBands.map((b) => b.z0));
    let galZ1 = Math.max(...horizontalBands.map((b) => b.z1));
    if (hasSandwichedRoom) {
      for (const b of boxes) {
        const nb = neighborsBySector.get(b.id);
        if (nb?.north && nb?.south) {
          galZ0 = Math.min(galZ0, b.z0);
          galZ1 = Math.max(galZ1, b.z1);
        }
      }
    }
    transversalBands.push({
      kind: 'transversal',
      index: 0,
      label:
        resolvedFloor > 1
          ? `Galeria de Circulação (${resolvedFloor}º Andar)`
          : 'Galeria de Circulação',
      x0: floorMinX - galW,
      x1: floorMinX,
      z0: galZ0,
      z1: galZ1,
      width: galW,
    });
  }

  const corridorBands = [...horizontalBands, ...transversalBands];

  // 5. Portas reais de cada sala — REGRA RÍGIDA: jamais abrir porta para face com sala vizinha colada
  const doors = [];
  const doorBySector = new Map();

  for (const box of boxes) {
    const nb = neighborsBySector.get(box.id) || {
      north: false,
      south: false,
      west: false,
      east: false,
    };

    let best = null;
    for (const band of horizontalBands) {
      if (intervalOverlap(box.x0, box.x1, band.x0, band.x1) < 0.5) continue;

      if (!nb.south) {
        const distSouth = Math.abs(box.z1 - band.z0);
        if (distSouth < 0.6 && (!best || distSouth < best.distance)) {
          best = {
            distance: distSouth,
            side: 'north', // sala está ao Norte do corredor -> porta na parede Sul (z1)
            wallSide: 'south',
            x: (box.x0 + box.x1) / 2,
            z: box.z1,
            corridorIndex: band.index,
          };
        }
      }

      if (!nb.north) {
        const distNorth = Math.abs(box.z0 - band.z1);
        if (distNorth < 0.6 && (!best || distNorth < best.distance)) {
          best = {
            distance: distNorth,
            side: 'south', // sala está ao Sul do corredor -> porta na parede Norte (z0)
            wallSide: 'north',
            x: (box.x0 + box.x1) / 2,
            z: box.z0,
            corridorIndex: band.index,
          };
        }
      }
    }

    // Fallback seguro para sala legada sanduichada encostada na Galeria Transversal Oeste
    if (!best && !nb.west && transversalBands.length > 0) {
      const gal = transversalBands[0];
      if (
        Math.abs(box.x0 - gal.x1) < 0.6 &&
        intervalOverlap(box.z0, box.z1, gal.z0, gal.z1) > DOOR_OPENING_WIDTH
      ) {
        best = {
          distance: Math.abs(box.x0 - gal.x1),
          side: 'east', // sala está a Leste da galeria -> porta na parede Oeste (x0)
          wallSide: 'west',
          x: box.x0,
          z: (box.z0 + box.z1) / 2,
          corridorIndex: -1,
        };
      }
    }

    if (best) {
      const doorObj = {
        id: box.id,
        x: best.x,
        z: best.z,
        side: best.side,
        wallSide: best.wallSide,
        corridorIndex: best.corridorIndex,
      };
      doors.push(doorObj);
      doorBySector.set(box.id, doorObj);
    }
  }

  // 6. Diagnóstico de planta desbalanceada ou salas empilhadas sem corredor (para oferecer 1-clique)
  let hasLayoutWarning = false;
  let layoutWarningReason = '';

  if (hasSandwichedRoom) {
    hasLayoutWarning = true;
    layoutWarningReason = 'Há salas empilhadas sem corredor entre elas neste pavimento.';
  } else if (boxes.length >= 2 && doors.length < boxes.length) {
    hasLayoutWarning = true;
    layoutWarningReason = 'Algumas salas estão sem acesso direto a um corredor.';
  } else if (boxes.length >= 4) {
    for (const band of horizontalBands) {
      const northSideCount = doors.filter(
        (d) => d.corridorIndex === band.index && d.wallSide === 'south'
      ).length;
      const southSideCount = doors.filter(
        (d) => d.corridorIndex === band.index && d.wallSide === 'north'
      ).length;
      if (Math.abs(northSideCount - southSideCount) >= 2) {
        hasLayoutWarning = true;
        layoutWarningReason = 'Os lados do corredor estão desbalanceados neste pavimento.';
        break;
      }
    }
  }

  return {
    boxes,
    neighborsBySector,
    horizontalBands,
    transversalBands,
    corridorBands,
    doors,
    doorBySector,
    hasLayoutWarning,
    layoutWarningReason,
  };
}

/**
 * Faixas de circulação entre linhas de salas (compatível com chamadas existentes).
 */
export function computeCorridorBands(sectors = []) {
  return computeFloorTopology(sectors).horizontalBands;
}

/**
 * Portas de cada setor voltadas para o corredor mais próximo (compatível com chamadas existentes).
 */
export function computeCorridorDoors(sectors = [], _bands = null) {
  return computeFloorTopology(sectors).doors;
}

/**
 * Gera o grafo espacial de navegação para um pavimento específico (limites caminháveis,
 * paredes com vãos abertos de porta, galeria transversal conectando corredores e
 * pontos seguros de entrada em 1ª Pessoa).
 */
export function computeNavigationGraph(
  sectors = [],
  _corridorBands = null,
  _doors = null,
  floorLevel = 1
) {
  const targetFloor = Math.max(1, Math.round(Number(floorLevel || 1)) || 1);
  const floorSectors = sectors.filter((s) => getSectorFloorLevel(s) === targetFloor);
  const activeList = floorSectors.length > 0 ? floorSectors : sectors;
  const baseY = getFloorElevation(targetFloor);

  const topology = computeFloorTopology(activeList, targetFloor);
  const {
    boxes: roomBoxes,
    horizontalBands,
    transversalBands,
    corridorBands,
    doors: resolvedDoors,
    doorBySector,
  } = topology;

  const wallColliders = [];
  const roomEntries = new Map();

  const halfT = WALL_THICKNESS / 2;
  const halfDoor = DOOR_OPENING_WIDTH / 2;

  const pushWall = (minX, maxX, minZ, maxZ) => {
    if (maxX - minX > 0.04 && maxZ - minZ > 0.04) {
      wallColliders.push({ minX, maxX, minZ, maxZ });
    }
  };

  for (const box of roomBoxes) {
    const door = doorBySector.get(box.id) || null;
    const wallSide = door?.wallSide || null;
    const doorOnSouth = wallSide === 'south';
    const doorOnNorth = wallSide === 'north';
    const doorOnWest = wallSide === 'west';

    // Parede Norte (z0)
    if (doorOnNorth) {
      const dx = door.x;
      pushWall(box.x0, dx - halfDoor, box.z0 - halfT, box.z0 + halfT);
      pushWall(dx + halfDoor, box.x1, box.z0 - halfT, box.z0 + halfT);
    } else {
      pushWall(box.x0, box.x1, box.z0 - halfT, box.z0 + halfT);
    }

    // Parede Sul (z1)
    if (doorOnSouth) {
      const dx = door.x;
      pushWall(box.x0, dx - halfDoor, box.z1 - halfT, box.z1 + halfT);
      pushWall(dx + halfDoor, box.x1, box.z1 - halfT, box.z1 + halfT);
    } else {
      pushWall(box.x0, box.x1, box.z1 - halfT, box.z1 + halfT);
    }

    // Parede Lateral Oeste (x0)
    if (doorOnWest) {
      const dz = door.z;
      pushWall(box.x0 - halfT, box.x0 + halfT, box.z0, dz - halfDoor);
      pushWall(box.x0 - halfT, box.x0 + halfT, dz + halfDoor, box.z1);
    } else {
      pushWall(box.x0 - halfT, box.x0 + halfT, box.z0, box.z1);
    }

    // Parede Lateral Leste (x1)
    pushWall(box.x1 - halfT, box.x1 + halfT, box.z0, box.z1);

    // Ponto seguro de entrada em 1ª pessoa: logo após o arco da folha da porta (~1.02m)
    const isMeetRoom = box.roomTheme === 'MEET';
    let entryX = box.bx;
    let entryZ = box.bz;
    let lookX = box.bx;
    let lookZ = box.bz;

    if (doorOnWest) {
      entryX = box.x0 + Math.min(1.02, box.w * 0.2);
      entryZ = box.bz;
      lookX = box.bx + box.w * 0.25;
      lookZ = box.bz;
    } else if (doorOnNorth) {
      entryX = door ? door.x : box.bx;
      entryZ = box.z0 + Math.min(1.02, box.d * 0.22);
      lookX = isMeetRoom ? box.bx : entryX;
      lookZ = box.bz + box.d * 0.28;
    } else {
      // doorOnSouth ou sala única sem corredor
      entryX = door ? door.x : box.bx;
      entryZ = box.z1 - Math.min(1.02, box.d * 0.22);
      lookX = isMeetRoom ? box.bx : entryX;
      lookZ = box.bz - box.d * 0.28;
    }

    roomEntries.set(box.id, {
      sectorId: box.id,
      name: box.name,
      floorLevel: box.floorLevel,
      floorY: box.floorY,
      doorWallSide: wallSide,
      entry: [entryX, box.floorY + 1.62, entryZ],
      lookAt: [lookX, box.floorY + 1.32, lookZ],
      box,
    });
  }

  // Fechamentos dos corredores horizontais (deixando livre a interseção com a Galeria Transversal)
  const westGallery = transversalBands[0] || null;
  for (const band of horizontalBands) {
    const meetsWestGallery =
      Boolean(westGallery) &&
      Math.abs(band.x0 - westGallery.x1) < 0.45 &&
      intervalOverlap(band.z0, band.z1, westGallery.z0, westGallery.z1) > 0.6;

    if (!meetsWestGallery) {
      pushWall(band.x0 - halfT, band.x0 + halfT, band.z0, band.z1);
    }
    pushWall(band.x1 - halfT, band.x1 + halfT, band.z0, band.z1);

    // Borda Norte/Sul exposta de corredor em ala unilateral ou com menos colunas de um lado
    const northRoomCuts = roomBoxes
      .filter((b) => Math.abs(b.z1 - band.z0) < 0.45)
      .map((b) => [b.x0, b.x1]);
    for (const [seg0, seg1] of subtractIntervals(band.x0, band.x1, northRoomCuts)) {
      pushWall(seg0, seg1, band.z0 - halfT, band.z0 + halfT);
    }

    const southRoomCuts = roomBoxes
      .filter((b) => Math.abs(b.z0 - band.z1) < 0.45)
      .map((b) => [b.x0, b.x1]);
    for (const [seg0, seg1] of subtractIntervals(band.x0, band.x1, southRoomCuts)) {
      pushWall(seg0, seg1, band.z1 - halfT, band.z1 + halfT);
    }
  }

  // Fechamentos da Galeria Transversal Oeste (passagens abertas nas bocas dos corredores horizontais)
  for (const gal of transversalBands) {
    // Parede cortina externa Oeste
    pushWall(gal.x0 - halfT, gal.x0 + halfT, gal.z0, gal.z1);
    // Fechamentos Norte e Sul da galeria
    pushWall(gal.x0, gal.x1, gal.z0 - halfT, gal.z0 + halfT);
    pushWall(gal.x0, gal.x1, gal.z1 - halfT, gal.z1 + halfT);
    // Borda Leste da galeria: fecha qualquer trecho exposto onde não há sala nem corredor horizontal
    const eastOpenCuts = [
      ...horizontalBands
        .filter((b) => Math.abs(b.x0 - gal.x1) < 0.45)
        .map((b) => [b.z0, b.z1]),
      ...roomBoxes
        .filter((b) => Math.abs(b.x0 - gal.x1) < 0.45)
        .map((b) => [b.z0, b.z1]),
    ];
    for (const [seg0, seg1] of subtractIntervals(gal.z0, gal.z1, eastOpenCuts)) {
      pushWall(gal.x1 - halfT, gal.x1 + halfT, seg0, seg1);
    }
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
  for (const band of corridorBands) {
    minX = Math.min(minX, band.x0);
    maxX = Math.max(maxX, band.x1);
    minZ = Math.min(minZ, band.z0);
    maxZ = Math.max(maxZ, band.z1);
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
    topology,
    horizontalBands,
    transversalBands,
    corridorBands,
    doors: resolvedDoors,
    wallColliders,
    roomEntries,
    roomBoxes,
    walkBounds: {
      minX: minX + 0.32,
      maxX: maxX - 0.32,
      minZ: minZ + 0.32,
      maxZ: maxZ - 0.32,
    },
  };
}

/**
 * Identifica em qual sala, corredor ou galeria do pavimento ativo o operador está posicionado.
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
        name:
          band.label ||
          (floorLevel && Number(floorLevel) > 1
            ? `Corredor ${floorLevel}º Andar`
            : 'Corredor Central'),
        floorLevel: Number(floorLevel || 1),
      };
    }
  }
  return { type: 'EXTERIOR', sectorId: null, name: 'Área Externa', floorLevel: Number(floorLevel || 1) };
}
