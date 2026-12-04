import React, { useMemo } from 'react';
import {
  DOOR_OPENING_WIDTH,
  FLOOR_HEIGHT,
  WALL_THICKNESS,
  computeFloorTopology,
  getFloorElevation,
  getSectorFloorLevel,
  getUnitFloors,
} from './floorPlan';
import { usePbrSurface } from './pbrMaterials';

const VALID_ARCHETYPES = new Set([
  'REC',
  'CONS',
  'FARM',
  'ADM',
  'TI',
  'LOBBY',
  'OPEN',
  'EXEC',
  'MEET',
]);

export const CORPORATE_ARCHETYPES = new Set(['LOBBY', 'OPEN', 'EXEC', 'MEET']);

export function resolveSectorArchetype(sector) {
  const explicit = String(sector?.room_theme || '').trim().toUpperCase();
  if (VALID_ARCHETYPES.has(explicit)) return explicit;

  const combined = `${sector?.code || ''} ${sector?.name || ''}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();

  if (combined.includes('GABINET') || combined.includes('DIRET') || combined.includes('SECRET')) {
    return 'EXEC';
  }
  if (combined.includes('REUNI') || combined.includes('CONFER') || combined.includes('AUDIT')) {
    return 'MEET';
  }
  if (combined.includes('LOBBY') || combined.includes('HALL') || combined.includes('PROTOCOL')) {
    return 'LOBBY';
  }
  if (
    combined.includes('FINANC') ||
    combined.includes('LICIT') ||
    combined.includes('COMPRA') ||
    combined.includes('JURID') ||
    combined.includes('PLANEJ') ||
    combined.includes('OUVID') ||
    combined.includes('VIGIL') ||
    /\bRH\b/.test(combined)
  ) {
    return 'OPEN';
  }
  if (combined.includes('REC') || sector?.id === 1) return 'REC';
  if (
    combined.includes('MED') ||
    combined.includes('CONS') ||
    combined.includes('PSI') ||
    sector?.id === 2
  ) {
    return 'CONS';
  }
  if (
    combined.includes('FAR') ||
    combined.includes('VAC') ||
    combined.includes('MEDIC') ||
    sector?.id === 3
  ) {
    return 'FARM';
  }
  if (combined.includes('TI') || combined.includes('CPD') || sector?.id === 8) return 'TI';
  return 'ADM';
}

const ARCH_ROOM_SPECS = {
  // --- EMPRESARIAIS (Secretaria de Saúde / Sede Corporativa — Ciclo #67) ---
  LOBBY: {
    floorSlot: 'porcelain_warm',
    floorTint: '#F2F0EC',
    wallTint: '#F6F5F2',
    baseboardColor: '#3A4146',
    capColor: '#B8BFC4',
    accentColor: '#2D6A4F',
    hasWoodSlats: true,
    hasBumperRail: false,
    hasCeramicDado: false,
    hasGlassBoard: false,
    hasCableTray: false,
    isCorporateRoom: true,
  },
  OPEN: {
    floorSlot: 'wood_oak_vinyl',
    floorTint: '#EEECE7',
    wallTint: '#F5F6F5',
    baseboardColor: '#3E464C',
    capColor: '#BCC3C8',
    accentColor: '#2D6A4F',
    hasWoodSlats: false,
    hasBumperRail: false,
    hasCeramicDado: false,
    hasGlassBoard: true,
    hasCableTray: false,
    isCorporateRoom: true,
  },
  EXEC: {
    floorSlot: 'wood_oak_vinyl',
    floorTint: '#E9DFD1',
    wallTint: '#F6F4EF',
    baseboardColor: '#343A3F',
    capColor: '#B5BCC0',
    accentColor: '#2D6A4F',
    hasWoodSlats: true,
    hasBumperRail: false,
    hasCeramicDado: false,
    hasGlassBoard: false,
    hasCableTray: false,
    isCorporateRoom: true,
  },
  MEET: {
    floorSlot: 'porcelain_warm',
    floorTint: '#ECECE8',
    wallTint: '#F4F5F3',
    baseboardColor: '#363C40',
    capColor: '#B6BDC2',
    accentColor: '#2D6A4F',
    hasWoodSlats: false,
    hasBumperRail: false,
    hasCeramicDado: false,
    hasGlassBoard: false,
    hasCableTray: false,
    isCorporateRoom: true,
  },
  // --- CLÍNICOS / EXISTENTES ---
  REC: {
    floorSlot: 'porcelain_warm',
    floorTint: '#FAF8F3',
    wallTint: '#F8F6F1',
    baseboardColor: '#8B6B4F',
    capColor: '#C5CBC6',
    accentColor: '#2D6A4F',
    hasWoodSlats: true,
    hasBumperRail: false,
    hasCeramicDado: false,
    hasGlassBoard: false,
    hasCableTray: false,
  },
  CONS: {
    floorSlot: 'wood_oak_vinyl',
    floorTint: '#FAF5EE',
    wallTint: '#F7F9F6',
    baseboardColor: '#DCDFD9',
    capColor: '#C5CBC6',
    accentColor: '#2D6A4F',
    hasWoodSlats: false,
    hasBumperRail: true,
    hasCeramicDado: false,
    hasGlassBoard: false,
    hasCableTray: false,
  },
  FARM: {
    floorSlot: 'clinical_porcelain',
    floorTint: '#F2F8F5',
    wallTint: '#F6FAF8',
    baseboardColor: '#D4DFD9',
    capColor: '#C2CCC7',
    accentColor: '#1E6F5C',
    hasWoodSlats: false,
    hasBumperRail: false,
    hasCeramicDado: true,
    hasGlassBoard: false,
    hasCableTray: false,
  },
  ADM: {
    floorSlot: 'wood_oak_vinyl',
    floorTint: '#F8F3EC',
    wallTint: '#F6F7F5',
    baseboardColor: '#8B6B4F',
    capColor: '#C5CBC6',
    accentColor: '#2D6A4F',
    hasWoodSlats: false,
    hasBumperRail: false,
    hasCeramicDado: false,
    hasGlassBoard: true,
    hasCableTray: false,
  },
  TI: {
    floorSlot: 'tech_floor_slate',
    floorTint: '#D6DCE1',
    wallTint: '#EFF2F3',
    baseboardColor: '#4B555D',
    capColor: '#AEB6BC',
    accentColor: '#334155',
    hasWoodSlats: false,
    hasBumperRail: false,
    hasCeramicDado: false,
    hasGlassBoard: true,
    hasCableTray: true,
  },
};

/* =========================================================================
 * JANELA ARQUITETÔNICA REAL (vão aberto, esquadria alumínio, vidro físico, persiana)
 * ========================================================================= */
const ArchitecturalWindow = React.memo(function ArchitecturalWindow({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  width = 1.68,
  height = 1.18,
  wallThickness = WALL_THICKNESS,
}) {
  const frameDepth = wallThickness + 0.03;
  const bar = 0.055;
  const innerW = width - bar * 2;
  const innerH = height - bar * 2;
  const blindSlats = [0.36, 0.31, 0.26, 0.21];

  return (
    <group position={position} rotation={rotation}>
      {/* Moldura em aluminio anodizado grafite (4 lados) */}
      <mesh position={[0, height / 2 - bar / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, bar, frameDepth]} />
        <meshStandardMaterial color="#3B4248" roughness={0.34} metalness={0.72} />
      </mesh>
      <mesh position={[0, -height / 2 + bar / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, bar, frameDepth]} />
        <meshStandardMaterial color="#3B4248" roughness={0.34} metalness={0.72} />
      </mesh>
      <mesh position={[-width / 2 + bar / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[bar, height, frameDepth]} />
        <meshStandardMaterial color="#3B4248" roughness={0.34} metalness={0.72} />
      </mesh>
      <mesh position={[width / 2 - bar / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[bar, height, frameDepth]} />
        <meshStandardMaterial color="#3B4248" roughness={0.34} metalness={0.72} />
      </mesh>

      {/* Montante central vertical */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.04, innerH, frameDepth * 0.72]} />
        <meshStandardMaterial color="#444C52" roughness={0.36} metalness={0.68} />
      </mesh>

      {/* Vidro arquitetonico fisico com reflexo suave do IBL */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[innerW, innerH, 0.016]} />
        <meshPhysicalMaterial
          color="#DCEBF4"
          transparent
          opacity={0.28}
          roughness={0.07}
          metalness={0.08}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>

      {/* Persiana horizontal semiaberta na parte superior */}
      <mesh position={[0, innerH / 2 - 0.025, 0.045]}>
        <boxGeometry args={[innerW - 0.02, 0.035, 0.03]} />
        <meshStandardMaterial color="#EAE7DF" roughness={0.45} metalness={0.15} />
      </mesh>
      {blindSlats.map((ratio, idx) => (
        <mesh
          key={`blind-${idx}`}
          position={[0, innerH * ratio, 0.045]}
          rotation={[0.25, 0, 0]}
        >
          <boxGeometry args={[innerW - 0.04, 0.024, 0.004]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.55} metalness={0.05} />
        </mesh>
      ))}

      {/* Peitoril em pedra natural / quartzo saliente */}
      <mesh position={[0, -height / 2 - 0.02, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.12, 0.04, wallThickness + 0.12]} />
        <meshStandardMaterial color="#DDDAD2" roughness={0.36} metalness={0.05} />
      </mesh>
    </group>
  );
});

/* =========================================================================
 * PORTA ARQUITETÔNICA REAL (batente em carvalho, folha entreaberta 36°, visor vidro, inox)
 * ========================================================================= */
const ArchitecturalDoor = React.memo(function ArchitecturalDoor({
  position = [0, 0, 0],
  openingWidth = DOOR_OPENING_WIDTH,
  doorHeight = 2.12,
  swingIntoZ = -1,
  wallThickness = WALL_THICKNESS,
  qualityMode = 'HIGH',
}) {
  const oakProps = usePbrSurface('wood_slat_oak', 1.0, 2.1, {
    tint: '#D8B994',
    qualityMode,
    roughnessOverride: 0.48,
  });

  const jambW = 0.065;
  const leafW = Math.min(0.94, openingWidth - jambW * 2 - 0.02);
  const leafH = doorHeight - 0.04;
  const hingeX = -openingWidth / 2 + jambW;
  const swingAngle = swingIntoZ < 0 ? 0.62 : -0.62;

  return (
    <group position={position}>
      {/* Batentes laterais + bandeira superior em madeira carvalho */}
      <mesh position={[-openingWidth / 2 + jambW / 2, doorHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[jambW, doorHeight, wallThickness + 0.045]} />
        <meshStandardMaterial {...oakProps} />
      </mesh>
      <mesh position={[openingWidth / 2 - jambW / 2, doorHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[jambW, doorHeight, wallThickness + 0.045]} />
        <meshStandardMaterial {...oakProps} />
      </mesh>
      <mesh position={[0, doorHeight - jambW / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[openingWidth + 0.04, jambW, wallThickness + 0.05]} />
        <meshStandardMaterial {...oakProps} />
      </mesh>

      {/* Folha de porta laminada entreaberta (pivô na dobradiça esquerda) */}
      <group position={[hingeX, 0, 0]} rotation={[0, swingAngle, 0]}>
        <group position={[leafW / 2, leafH / 2 + 0.02, 0]}>
          {/* Corpo principal da folha */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafW, leafH, 0.044]} />
            <meshStandardMaterial {...oakProps} />
          </mesh>

          {/* Visor hospitalar vertical estreito com moldura alumínio */}
          <mesh position={[leafW * 0.22, 0.18, 0]}>
            <boxGeometry args={[0.17, 0.96, 0.052]} />
            <meshStandardMaterial color="#464E54" roughness={0.35} metalness={0.68} />
          </mesh>
          <mesh position={[leafW * 0.22, 0.18, 0]}>
            <boxGeometry args={[0.13, 0.91, 0.056]} />
            <meshPhysicalMaterial
              color="#E5EFF4"
              transparent
              opacity={0.55}
              roughness={0.22}
              metalness={0.05}
            />
          </mesh>

          {/* Chapa de proteção inferior em aço inox (kickplate clínico) */}
          <mesh position={[0, -leafH / 2 + 0.13, 0]}>
            <boxGeometry args={[leafW - 0.04, 0.22, 0.048]} />
            <meshStandardMaterial color="#B8C0C6" roughness={0.32} metalness={0.82} />
          </mesh>

          {/* Maçanetas tipo alavanca em inox escovado (ambas as faces) */}
          {[-0.042, 0.042].map((zOff, idx) => (
            <group key={`handle-${idx}`} position={[leafW / 2 - 0.1, -0.04, zOff]}>
              <mesh>
                <boxGeometry args={[0.04, 0.14, 0.01]} />
                <meshStandardMaterial color="#C8CFD4" roughness={0.26} metalness={0.88} />
              </mesh>
              <mesh position={[-0.055, 0, zOff > 0 ? 0.028 : -0.028]}>
                <boxGeometry args={[0.125, 0.02, 0.018]} />
                <meshStandardMaterial color="#D4DBE0" roughness={0.22} metalness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
});

/* =========================================================================
 * PAINEL RIPADO DE MADEIRA NATURAL (Recepção — realismo arquitetônico)
 * ========================================================================= */
const ReceptionSlattedFeature = React.memo(function ReceptionSlattedFeature({
  position = [0, 0, 0],
  width = 2.15,
  height = 2.05,
  accentColor = '#2D6A4F',
  qualityMode = 'HIGH',
}) {
  const oakProps = usePbrSurface('wood_slat_oak', 1.4, 2.0, {
    tint: '#CFA97E',
    qualityMode,
    roughnessOverride: 0.5,
  });

  const slatCount = 19;
  const slatStep = width / slatCount;

  return (
    <group position={position}>
      {/* Fundo acústico escuro atrás das ripas para contraste real de sombra */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[width + 0.04, height, 0.016]} />
        <meshStandardMaterial color="#2C322F" roughness={0.88} />
      </mesh>
      {/* Ripas individuais em madeira carvalho natural */}
      {Array.from({ length: slatCount }).map((_, idx) => {
        const sx = -width / 2 + slatStep * (idx + 0.5);
        return (
          <mesh key={`slat-${idx}`} position={[sx, 0, 0.022]} castShadow receiveShadow>
            <boxGeometry args={[slatStep * 0.58, height - 0.04, 0.032]} />
            <meshStandardMaterial {...oakProps} />
          </mesh>
        );
      })}
      {/* Placa institucional discreta em aço/verde-sálvia sobre o ripado */}
      <mesh position={[0, height * 0.14, 0.046]} castShadow>
        <boxGeometry args={[0.92, 0.24, 0.018]} />
        <meshStandardMaterial color={accentColor} roughness={0.42} metalness={0.12} />
      </mesh>
      <mesh position={[0, height * 0.14, 0.057]}>
        <boxGeometry args={[0.72, 0.036, 0.004]} />
        <meshStandardMaterial color="#F4F6F4" roughness={0.35} />
      </mesh>
      <mesh position={[0, height * 0.14 - 0.055, 0.057]}>
        <boxGeometry args={[0.48, 0.018, 0.004]} />
        <meshStandardMaterial color="#D8E8DF" roughness={0.4} />
      </mesh>
    </group>
  );
});

/* =========================================================================
 * DIVISÓRIA INTERNA COM PORTA + BANDEIRA DE VIDRO ARQUITETÔNICO
 * (Em ISO: meia-parede 1.02m + vidro temperado limpo até 2.25m para 100% visibilidade;
 *  Em 1ª Pessoa: altura total 2.85m com divisória de vidro real e bandeira fechada)
 * ========================================================================= */
const CorridorPartitionWall = React.memo(function CorridorPartitionWall({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  width = 9.0,
  doorWidth = DOOR_OPENING_WIDTH,
  wallHeight = 2.25,
  isInteriorView = false,
  swingIntoZ = -1,
  wallMatProps,
  baseboardColor,
  capColor,
  innerSideZ = -1,
  qualityMode = 'HIGH',
}) {
  const t = WALL_THICKNESS;
  const segW = Math.max(0.45, (width - doorWidth) / 2);
  const leftX = -doorWidth / 2 - segW / 2;
  const rightX = doorWidth / 2 + segW / 2;

  const lowerH = 1.02;
  const glassTopY = Math.min(wallHeight - 0.08, 2.24);
  const glassH = Math.max(0.3, glassTopY - lowerH);
  const transomH = Math.max(0.08, wallHeight - 2.12);

  return (
    <group position={position} rotation={rotation}>
      {[leftX, rightX].map((sx, idx) => (
        <group key={`part-seg-${idx}`} position={[sx, 0, 0]}>
          {/* Alvenaria inferior (1.02m) */}
          <mesh position={[0, lowerH / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[segW, lowerH, t]} />
            <meshStandardMaterial {...wallMatProps} />
          </mesh>
          {/* Rodapé nos dois lados (interior e corredor) */}
          <mesh position={[0, 0.06, innerSideZ * (t / 2 + 0.009)]}>
            <boxGeometry args={[segW, 0.12, 0.018]} />
            <meshStandardMaterial color={baseboardColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.06, -innerSideZ * (t / 2 + 0.009)]}>
            <boxGeometry args={[segW, 0.12, 0.018]} />
            <meshStandardMaterial color="#B8BDB7" roughness={0.52} />
          </mesh>

          {/* Peitoril/perfil inferior de alumínio anodizado fosco (leve e elegante) */}
          <mesh position={[0, lowerH + 0.016, 0]}>
            <boxGeometry args={[segW, 0.032, t + 0.008]} />
            <meshStandardMaterial color="#B4BCB7" roughness={0.38} metalness={0.48} />
          </mesh>

          {/* Painel de vidro temperado arquitetônico */}
          <mesh position={[0, lowerH + 0.032 + glassH / 2, 0]}>
            <boxGeometry args={[segW - 0.06, glassH, 0.016]} />
            <meshPhysicalMaterial
              color="#EAF3F7"
              transparent
              opacity={isInteriorView ? 0.22 : 0.1}
              roughness={0.06}
              metalness={0.06}
              reflectivity={0.85}
              depthWrite={false}
            />
          </mesh>

          {/* Faixa jateada clínica discreta na altura dos olhos */}
          <mesh position={[0, lowerH + 0.36, 0]}>
            <boxGeometry args={[segW - 0.06, 0.075, 0.018]} />
            <meshStandardMaterial
              color="#F4F8F6"
              transparent
              opacity={isInteriorView ? 0.38 : 0.14}
              roughness={0.45}
              depthWrite={false}
            />
          </mesh>

          {/* Perfil superior fino em alumínio anodizado */}
          <mesh position={[0, glassTopY + 0.014, 0]}>
            <boxGeometry args={[segW, 0.028, t * 0.45]} />
            <meshStandardMaterial color="#B8C0BB" roughness={0.36} metalness={0.5} />
          </mesh>

          {/* Bandeira superior fechada até o forro no modo 1ª Pessoa */}
          {isInteriorView && wallHeight > glassTopY + 0.06 && (
            <mesh
              position={[0, glassTopY + 0.04 + (wallHeight - glassTopY - 0.04) / 2, 0]}
              receiveShadow
            >
              <boxGeometry args={[segW, wallHeight - glassTopY - 0.04, t]} />
              <meshStandardMaterial {...wallMatProps} />
            </mesh>
          )}
        </group>
      ))}

      {/* Verga / bandeira acima do vão da porta */}
      {transomH > 0.09 && (
        <mesh position={[0, 2.12 + transomH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[doorWidth + 0.02, transomH, t]} />
          <meshStandardMaterial {...wallMatProps} />
        </mesh>
      )}

      {/* Porta laminada real entreaberta */}
      <ArchitecturalDoor
        position={[0, 0.01, 0]}
        openingWidth={doorWidth}
        doorHeight={2.12}
        swingIntoZ={swingIntoZ}
        wallThickness={t}
        qualityMode={qualityMode}
      />
    </group>
  );
});

/* =========================================================================
 * FORRO ARQUITETÔNICO + LUMINÁRIAS LED EMBUTIDAS 4000K (visível em 1ª Pessoa)
 * ========================================================================= */
const RoomCeilingSystem = React.memo(function RoomCeilingSystem({
  width,
  depth,
  ceilingY = 2.85,
  withInteriorLight = false,
}) {
  const cols = width >= 11 ? 3 : 2;
  const rows = depth >= 7 ? 2 : 1;
  const lights = [];
  for (let c = 0; c < cols; c += 1) {
    for (let r = 0; r < rows; r += 1) {
      const lx = ((c + 0.5) / cols - 0.5) * (width - 1.4);
      const lz = ((r + 0.5) / rows - 0.5) * (depth - 1.2);
      lights.push({ x: lx, z: lz });
    }
  }

  return (
    <group position={[0, ceilingY, 0]}>
      {/* Luz arquitetônica interior suave 4000K na sala ocupada */}
      {withInteriorLight && (
        <pointLight
          position={[0, -0.35, 0]}
          intensity={1.35}
          distance={Math.max(width, depth) * 1.4}
          decay={1.8}
          color="#FFFBF2"
        />
      )}
      {/* Forro de gesso acartonado branco mineral fosco */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[width, 0.08, depth]} />
        <meshStandardMaterial color="#F6F6F2" roughness={0.92} metalness={0} />
      </mesh>
      {/* Sanca perimetral discreta */}
      <mesh position={[0, -0.025, -depth / 2 + 0.09]}>
        <boxGeometry args={[width - 0.16, 0.05, 0.16]} />
        <meshStandardMaterial color="#ECEEE9" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.025, depth / 2 - 0.09]}>
        <boxGeometry args={[width - 0.16, 0.05, 0.16]} />
        <meshStandardMaterial color="#ECEEE9" roughness={0.85} />
      </mesh>

      {/* Painéis LED embutidos 60x60cm (4000K neutro institucional, zero neon) */}
      {lights.map((pt, idx) => (
        <group key={`ceil-led-${idx}`} position={[pt.x, -0.004, pt.z]}>
          <mesh>
            <boxGeometry args={[0.66, 0.012, 0.66]} />
            <meshStandardMaterial color="#CFD5D1" roughness={0.4} metalness={0.35} />
          </mesh>
          <mesh position={[0, -0.007, 0]}>
            <boxGeometry args={[0.58, 0.004, 0.58]} />
            <meshStandardMaterial
              color="#FFFDF8"
              emissive="#FFFBF0"
              emissiveIntensity={1.25}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
});

/* =========================================================================
 * SALA ARQUITETÔNICA PBR POR SETOR
 * ========================================================================= */
const ArchitecturalSectorRoom = React.memo(function ArchitecturalSectorRoom({
  sector,
  neighbors = null,
  touchesWestGallery = false,
  door = null,
  isInteriorView = false,
  isClosedStory = false,
  isCorporateBuilding = false,
  isActiveInteriorRoom = false,
  qualityMode = 'HIGH',
  onFloorWalkTarget,
}) {
  const baseX = Number(sector.bounds_x || 0);
  const baseZ = Number(sector.bounds_z || 0);
  const width = Number(sector.width_3d || 9.0);
  const depth = Number(sector.depth_3d || 5.0);
  const archetype = resolveSectorArchetype(sector);
  const spec = ARCH_ROOM_SPECS[archetype] || ARCH_ROOM_SPECS.ADM;
  const isCorp = isCorporateBuilding || Boolean(spec.isCorporateRoom);
  const isFullEnvelope = isInteriorView || isClosedStory;

  const t = WALL_THICKNESS;
  const fullWallH = isFullEnvelope ? 2.85 : 2.48;
  const cutawayWallH = isFullEnvelope ? 2.85 : 0.54;

  const floorProps = usePbrSurface(spec.floorSlot, width, depth, {
    tint: spec.floorTint,
    qualityMode,
  });
  const wallNorthProps = usePbrSurface('plaster_wall', width, fullWallH, {
    tint: spec.wallTint,
    qualityMode,
  });
  const wallSideProps = usePbrSurface('plaster_wall', depth, fullWallH, {
    tint: spec.wallTint,
    qualityMode,
  });
  const ceramicDadoProps = usePbrSurface('ceramic_wall', width, 1.4, {
    tint: '#F9FBFA',
    qualityMode,
    roughnessOverride: 0.28,
  });

  const hasNorthNeighbor = Boolean(neighbors?.north);
  const hasSouthNeighbor = Boolean(neighbors?.south);
  const hasWestNeighbor = Boolean(neighbors?.west);
  const hasEastNeighbor = Boolean(neighbors?.east);

  // Porta real determinada pela topologia do pavimento (jamais abre para face com vizinho colado)
  const doorOnSouth = door?.wallSide === 'south' && !hasSouthNeighbor;
  const doorOnNorth = door?.wallSide === 'north' && !hasNorthNeighbor;
  const doorOnWest = door?.wallSide === 'west' && !hasWestNeighbor;

  // Vãos reais de janela apenas nas paredes externas (nunca em parede compartilhada com outra sala)
  const winW = isCorp
    ? Math.min(2.35, Math.max(1.4, width * 0.25))
    : Math.min(1.72, Math.max(1.15, width * 0.2));
  const winH = isCorp ? 1.48 : 1.18;
  const winSillY = isCorp ? 0.78 : 0.92;
  const winCenterY = winSillY + winH / 2;
  const winXs = width >= 7.2 ? [-width * 0.31, width * 0.31] : [0];
  const northMidSegments = useMemo(() => {
    const intervals = [];
    let cursor = -width / 2;
    for (const wx of winXs) {
      const a = wx - winW / 2;
      const b = wx + winW / 2;
      if (a - cursor > 0.05) intervals.push({ c: (cursor + a) / 2, w: a - cursor });
      cursor = b;
    }
    if (width / 2 - cursor > 0.05) {
      intervals.push({ c: (cursor + width / 2) / 2, w: width / 2 - cursor });
    }
    return intervals;
  }, [width, winW, winXs]);

  // Em ISO, câmera fica no SW (-X, +Z), logo a parede exterior Oeste sem vizinho fica baixa (cutaway),
  // exceto quando o andar está fechado abaixo de um pavimento superior (isFullEnvelope).
  const westHeight = isFullEnvelope
    ? 2.85
    : hasWestNeighbor
      ? 1.85
      : touchesWestGallery
        ? 1.1
        : cutawayWallH;
  const eastHeight = fullWallH;

  return (
    <group position={[baseX, 0, baseZ]}>
      {/* 1. Piso PBR em escala real (clicável para Point-and-Walk em 1ª Pessoa) */}
      <mesh
        receiveShadow
        position={[0, 0.016, 0]}
        onClick={(e) => {
          if (!isInteriorView || !onFloorWalkTarget) return;
          const lastDrag = Number(e.nativeEvent?.target?.dataset?.lastDragDist || 0);
          if (lastDrag > 6) return;
          e.stopPropagation();
          onFloorWalkTarget({ x: e.point.x, z: e.point.z });
        }}
      >
        <boxGeometry args={[width - 0.015, 0.032, depth - 0.015]} />
        <meshStandardMaterial {...floorProps} />
      </mesh>

      {/* 2. PAREDE NORTE (Z-) */}
      {doorOnNorth ? (
        <CorridorPartitionWall
          position={[0, 0, -depth / 2 + t / 2]}
          width={width}
          doorWidth={DOOR_OPENING_WIDTH}
          wallHeight={isFullEnvelope ? 2.85 : 2.25}
          isInteriorView={isFullEnvelope}
          swingIntoZ={1}
          wallMatProps={wallNorthProps}
          baseboardColor={spec.baseboardColor}
          capColor={spec.capColor}
          innerSideZ={1}
          qualityMode={qualityMode}
        />
      ) : (
        /* Parede Norte: fechamento sólido interno se houver sala colada atrás, ou parede externa com janelas reais */
        <group position={[0, 0, -depth / 2 + t / 2]}>
          {hasNorthNeighbor ? (
            <mesh position={[0, fullWallH / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[width, fullWallH, t]} />
              <meshStandardMaterial {...wallNorthProps} />
            </mesh>
          ) : (
            <>
              {/* Peitoril contínuo inferior */}
              <mesh position={[0, winSillY / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[width, winSillY, t]} />
                <meshStandardMaterial {...wallNorthProps} />
              </mesh>
              {/* Verga contínua superior acima das janelas */}
              {fullWallH - (winSillY + winH) > 0.04 && (
                <mesh
                  position={[0, winSillY + winH + (fullWallH - (winSillY + winH)) / 2, 0]}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[width, fullWallH - (winSillY + winH), t]} />
                  <meshStandardMaterial {...wallNorthProps} />
                </mesh>
              )}
              {/* Pilares intermediários entre os vãos das janelas */}
              {northMidSegments.map((seg, idx) => (
                <mesh key={`n-seg-${idx}`} position={[seg.c, winCenterY, 0]} castShadow receiveShadow>
                  <boxGeometry args={[seg.w, winH, t]} />
                  <meshStandardMaterial {...wallNorthProps} />
                </mesh>
              ))}
              {/* Janelas arquitetônicas detalhadas nos vãos externos */}
              {winXs.map((wx, idx) => (
                <ArchitecturalWindow
                  key={`n-win-${idx}`}
                  position={[wx, winCenterY, 0]}
                  width={winW}
                  height={winH}
                  wallThickness={t}
                />
              ))}
            </>
          )}

          {/* Rodapé arquitetônico (12 cm) */}
          <mesh position={[0, 0.06, t / 2 + 0.009]} receiveShadow>
            <boxGeometry args={[width - 0.04, 0.12, 0.018]} />
            <meshStandardMaterial color={spec.baseboardColor} roughness={0.48} />
          </mesh>

          {/* Arremate superior limpo no corte isométrico */}
          {!isFullEnvelope && (
            <mesh position={[0, fullWallH + 0.018, 0]}>
              <boxGeometry args={[width + 0.02, 0.036, t + 0.02]} />
              <meshStandardMaterial color={spec.capColor} roughness={0.55} />
            </mesh>
          )}

          {/* Painel ripado natural no centro da Recepção / Gabinete */}
          {spec.hasWoodSlats && width >= 7.0 && (
            <ReceptionSlattedFeature
              position={[0, 1.15, t / 2 + 0.008]}
              width={Math.min(2.1, width * 0.25)}
              height={2.06}
              accentColor={spec.accentColor}
              qualityMode={qualityMode}
            />
          )}

          {/* Faixa bate-maca clínica (Consultório) */}
          {spec.hasBumperRail && (
            <mesh position={[0, 0.88, t / 2 + 0.014]}>
              <boxGeometry args={[width - 0.36, 0.11, 0.024]} />
              <meshStandardMaterial color="#D6DDD8" roughness={0.42} metalness={0.08} />
            </mesh>
          )}

          {/* Meia-parede cerâmica acetinada (Farmácia) */}
          {spec.hasCeramicDado && (
            <group>
              <mesh position={[0, 0.46, t / 2 + 0.008]} receiveShadow>
                <boxGeometry args={[width - 0.08, 0.9, 0.014]} />
                <meshStandardMaterial {...ceramicDadoProps} />
              </mesh>
              <mesh position={[0, 0.915, t / 2 + 0.012]}>
                <boxGeometry args={[width - 0.08, 0.018, 0.018]} />
                <meshStandardMaterial color="#B8C2BC" roughness={0.3} metalness={0.75} />
              </mesh>
            </group>
          )}

          {/* Quadro branco de vidro com afastadores em inox (ADM / TI / OPEN) */}
          {spec.hasGlassBoard && (
            <group position={[0, 1.48, t / 2 + 0.024]}>
              <mesh castShadow>
                <boxGeometry args={[1.45, 0.86, 0.014]} />
                <meshPhysicalMaterial
                  color="#F8FAF9"
                  roughness={0.14}
                  metalness={0.05}
                  clearcoat={0.85}
                />
              </mesh>
              {/* Calha de apagador em alumínio */}
              <mesh position={[0, -0.44, 0.022]}>
                <boxGeometry args={[0.9, 0.022, 0.04]} />
                <meshStandardMaterial color="#9BA4AA" roughness={0.3} metalness={0.78} />
              </mesh>
            </group>
          )}

          {/* Eletrocalha aérea técnica (Sala TI / CPD) */}
          {spec.hasCableTray && (
            <mesh position={[0, 2.22, t / 2 + 0.05]} castShadow>
              <boxGeometry args={[width - 0.3, 0.07, 0.09]} />
              <meshStandardMaterial color="#58636B" roughness={0.38} metalness={0.72} />
            </mesh>
          )}

          {/* Ar-condicionado split arquitetônico discreto no alto da parede */}
          <group position={[0, fullWallH - 0.28, t / 2 + 0.11]}>
            <mesh castShadow>
              <boxGeometry args={[0.88, 0.24, 0.2]} />
              <meshStandardMaterial color="#F4F6F5" roughness={0.32} metalness={0.06} />
            </mesh>
            <mesh position={[0, -0.075, 0.092]}>
              <boxGeometry args={[0.78, 0.026, 0.02]} />
              <meshStandardMaterial color="#C8D0CC" roughness={0.4} />
            </mesh>
          </group>
        </group>
      )}

      {/* 3. PAREDE SUL (Z+) */}
      {doorOnSouth ? (
        <CorridorPartitionWall
          position={[0, 0, depth / 2 - t / 2]}
          width={width}
          doorWidth={DOOR_OPENING_WIDTH}
          wallHeight={isFullEnvelope ? 2.85 : 2.25}
          isInteriorView={isFullEnvelope}
          swingIntoZ={-1}
          wallMatProps={wallNorthProps}
          baseboardColor={spec.baseboardColor}
          capColor={spec.capColor}
          innerSideZ={-1}
          qualityMode={qualityMode}
        />
      ) : hasSouthNeighbor ? (
        /* Parede compartilhada com sala colada ao Sul: evita parede duplicada/janelas internas, mantendo rodapé interno */
        <mesh position={[0, 0.06, depth / 2 - 0.009]}>
          <boxGeometry args={[width - 0.04, 0.12, 0.018]} />
          <meshStandardMaterial color={spec.baseboardColor} roughness={0.48} />
        </mesh>
      ) : (
        /* Parede Externa Sul: Cutaway limpo em ISO (0.54m), altura completa + janelas panorâmicas em 1ª Pessoa ou andar fechado */
        <group position={[0, 0, depth / 2 - t / 2]}>
          {isFullEnvelope ? (
            <>
              <mesh position={[0, winSillY / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[width, winSillY, t]} />
                <meshStandardMaterial {...wallNorthProps} />
              </mesh>
              <mesh
                position={[0, winSillY + winH + (2.85 - (winSillY + winH)) / 2, 0]}
                receiveShadow
              >
                <boxGeometry args={[width, 2.85 - (winSillY + winH), t]} />
                <meshStandardMaterial {...wallNorthProps} />
              </mesh>
              {northMidSegments.map((seg, idx) => (
                <mesh key={`s-seg-${idx}`} position={[seg.c, winCenterY, 0]} receiveShadow>
                  <boxGeometry args={[seg.w, winH, t]} />
                  <meshStandardMaterial {...wallNorthProps} />
                </mesh>
              ))}
              {winXs.map((wx, idx) => (
                <ArchitecturalWindow
                  key={`s-win-${idx}`}
                  position={[wx, winCenterY, 0]}
                  rotation={[0, Math.PI, 0]}
                  width={winW}
                  height={winH}
                  wallThickness={t}
                />
              ))}
            </>
          ) : (
            <>
              <mesh position={[0, cutawayWallH / 2, 0]} receiveShadow>
                <boxGeometry args={[width, cutawayWallH, t]} />
                <meshStandardMaterial {...wallNorthProps} />
              </mesh>
              <mesh position={[0, cutawayWallH + 0.016, 0]}>
                <boxGeometry args={[width + 0.02, 0.032, t + 0.02]} />
                <meshStandardMaterial color={spec.capColor} roughness={0.55} />
              </mesh>
            </>
          )}
          <mesh position={[0, 0.06, -t / 2 - 0.009]}>
            <boxGeometry args={[width - 0.04, 0.12, 0.018]} />
            <meshStandardMaterial color={spec.baseboardColor} roughness={0.48} />
          </mesh>
        </group>
      )}

      {/* 4. PAREDE LATERAL OESTE (X-) */}
      {doorOnWest ? (
        <CorridorPartitionWall
          position={[-width / 2 + t / 2, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          width={depth}
          doorWidth={DOOR_OPENING_WIDTH}
          wallHeight={isFullEnvelope ? 2.85 : 2.25}
          isInteriorView={isFullEnvelope}
          swingIntoZ={1}
          wallMatProps={wallSideProps}
          baseboardColor={spec.baseboardColor}
          capColor={spec.capColor}
          innerSideZ={1}
          qualityMode={qualityMode}
        />
      ) : (
        <group position={[-width / 2 + t / 2, 0, 0]}>
          {isFullEnvelope && !hasWestNeighbor && !touchesWestGallery ? (
            /* Vão real de janela na fachada externa oeste em 1ª Pessoa ou andar fechado */
            (() => {
              const wWin = isCorp ? Math.min(2.4, depth * 0.48) : Math.min(1.6, depth * 0.36);
              const sideLen = Math.max(0.1, (depth - wWin) / 2);
              return (
                <>
                  <mesh position={[0, winSillY / 2, 0]} castShadow receiveShadow>
                    <boxGeometry args={[t, winSillY, depth]} />
                    <meshStandardMaterial {...wallSideProps} />
                  </mesh>
                  <mesh
                    position={[0, winSillY + winH + (2.85 - (winSillY + winH)) / 2, 0]}
                    receiveShadow
                  >
                    <boxGeometry args={[t, 2.85 - (winSillY + winH), depth]} />
                    <meshStandardMaterial {...wallSideProps} />
                  </mesh>
                  <mesh position={[0, winCenterY, -wWin / 2 - sideLen / 2]} receiveShadow>
                    <boxGeometry args={[t, winH, sideLen]} />
                    <meshStandardMaterial {...wallSideProps} />
                  </mesh>
                  <mesh position={[0, winCenterY, wWin / 2 + sideLen / 2]} receiveShadow>
                    <boxGeometry args={[t, winH, sideLen]} />
                    <meshStandardMaterial {...wallSideProps} />
                  </mesh>
                  <ArchitecturalWindow
                    position={[0, winCenterY, 0]}
                    rotation={[0, Math.PI / 2, 0]}
                    width={wWin}
                    height={winH}
                    wallThickness={t}
                  />
                </>
              );
            })()
          ) : (
            <>
              <mesh position={[0, westHeight / 2, 0]} castShadow={isFullEnvelope} receiveShadow>
                <boxGeometry args={[t, westHeight, depth]} />
                <meshStandardMaterial {...wallSideProps} />
              </mesh>
              {!isFullEnvelope && (
                <mesh position={[0, westHeight + 0.016, 0]}>
                  <boxGeometry args={[t + 0.02, 0.032, depth + 0.02]} />
                  <meshStandardMaterial color={spec.capColor} roughness={0.55} />
                </mesh>
              )}
            </>
          )}
          <mesh position={[t / 2 + 0.009, 0.06, 0]}>
            <boxGeometry args={[0.018, 0.12, depth - 0.04]} />
            <meshStandardMaterial color={spec.baseboardColor} roughness={0.48} />
          </mesh>
        </group>
      )}

      {/* 5. PAREDE LATERAL LESTE (X+) — fechada quando não há sala vizinha colada à direita */}
      {!hasEastNeighbor && (
        <group position={[width / 2 - t / 2, 0, 0]}>
          <mesh position={[0, eastHeight / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[t, eastHeight, depth]} />
            <meshStandardMaterial {...wallSideProps} />
          </mesh>
          <mesh position={[-t / 2 - 0.009, 0.06, 0]}>
            <boxGeometry args={[0.018, 0.12, depth - 0.04]} />
            <meshStandardMaterial color={spec.baseboardColor} roughness={0.48} />
          </mesh>
          {!isFullEnvelope && (
            <mesh position={[0, eastHeight + 0.018, 0]}>
              <boxGeometry args={[t + 0.02, 0.036, depth + 0.02]} />
              <meshStandardMaterial color={spec.capColor} roughness={0.55} />
            </mesh>
          )}
          {/* Quadro artístico minimalista / sinalização clínica na parede leste */}
          {spec.hasBumperRail && (
            <mesh position={[-t / 2 - 0.014, 0.88, 0]}>
              <boxGeometry args={[0.024, 0.11, depth - 0.6]} />
              <meshStandardMaterial color="#D6DDD8" roughness={0.42} />
            </mesh>
          )}
        </group>
      )}

      {/* 6. FORRO DE GESSO + LUMINÁRIAS LED EMBUTIDAS (somente em modo interior / 1ª Pessoa) */}
      {isInteriorView && (
        <RoomCeilingSystem
          width={width}
          depth={depth}
          ceilingY={2.85}
          withInteriorLight={isActiveInteriorRoom}
        />
      )}
    </group>
  );
});

/* =========================================================================
 * CANTEIRO PAISAGÍSTICO ORGÂNICO (substitui cubos verdes estilo Habbo)
 * ========================================================================= */
const ArchitecturalPlanter = React.memo(function ArchitecturalPlanter({
  position = [0, 0, 0],
  width = 1.6,
  depth = 0.72,
}) {
  return (
    <group position={position}>
      {/* Mureta em concreto arquitetônico */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.28, depth]} />
        <meshStandardMaterial color="#D5D8D2" roughness={0.78} metalness={0.02} />
      </mesh>
      {/* Substrato de terra / casca de pinus */}
      <mesh position={[0, 0.275, 0]} receiveShadow>
        <boxGeometry args={[width - 0.12, 0.03, depth - 0.12]} />
        <meshStandardMaterial color="#594A3E" roughness={0.95} />
      </mesh>
      {/* Folhagem orgânica em camadas suaves ao longo do eixo maior (zero blocos cúbicos) */}
      {[-0.28, 0, 0.28].map((ratio, idx) => {
        const alongZ = depth > width;
        const px = alongZ ? (idx % 2 === 0 ? 0.03 : -0.03) : width * ratio;
        const pz = alongZ ? depth * ratio : (idx % 2 === 0 ? 0.03 : -0.03);
        return (
          <group key={`shrub-${idx}`} position={[px, 0.36, pz]}>
            <mesh castShadow receiveShadow scale={[1.1, 0.78, 1.05]}>
              <dodecahedronGeometry args={[0.23, 1]} />
              <meshStandardMaterial
                color={idx === 1 ? '#486E4A' : '#587E56'}
                roughness={0.82}
                flatShading={false}
              />
            </mesh>
            <mesh position={[0.06, 0.09, -0.05]} castShadow scale={[0.82, 0.72, 0.82]}>
              <dodecahedronGeometry args={[0.15, 1]} />
              <meshStandardMaterial color="#678D62" roughness={0.8} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
});

/* =========================================================================
 * NÚCLEO DE CIRCULAÇÃO VERTICAL EMPRESARIAL (Elevador Inox + Escada 2 Lances)
 * ========================================================================= */
const CorporateVerticalCore = React.memo(function CorporateVerticalCore({
  position = [0, 0, 0],
  floors = [1, 2],
  visibleMaxFloor = 2,
}) {
  const maxFloor = Math.max(2, visibleMaxFloor);
  const totalHeight = (maxFloor - 1) * FLOOR_HEIGHT + 2.68;

  // Degraus da escada arquitetônica de 2 lances ligando cada pavimento consecutivo
  const flightTreads = [0, 1, 2, 3, 4, 5, 6];

  return (
    <group position={position}>
      {/* Torre envidraçada estrutural do núcleo vertical */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[2.5, 0.06, 2.5]} />
        <meshStandardMaterial color="#C8CED2" roughness={0.62} />
      </mesh>
      {/* Pilares metálicos grafite dos 4 cantos */}
      {[-1.18, 1.18].map((px) =>
        [-1.18, 1.18].map((pz) => (
          <mesh
            key={`core-col-${px}-${pz}`}
            position={[px, totalHeight / 2, pz]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.11, totalHeight, 0.11]} />
            <meshStandardMaterial color="#343B40" roughness={0.34} metalness={0.72} />
          </mesh>
        ))
      )}

      {/* Caixa do elevador corporativo (lado Norte da torre) */}
      <mesh position={[0.15, totalHeight / 2, -0.58]} castShadow receiveShadow>
        <boxGeometry args={[2.05, totalHeight, 1.12]} />
        <meshStandardMaterial color="#DCE0DF" roughness={0.65} metalness={0.08} />
      </mesh>
      {/* Arremate superior do poço do elevador */}
      <mesh position={[0.15, totalHeight + 0.08, -0.58]} castShadow>
        <boxGeometry args={[2.16, 0.16, 1.24]} />
        <meshStandardMaterial color="#343B40" roughness={0.36} metalness={0.65} />
      </mesh>

      {/* Portas de elevador em aço escovado + indicador digital por pavimento */}
      {floors
        .filter((fl) => fl <= maxFloor)
        .map((fl) => {
          const fy = getFloorElevation(fl);
          return (
            <group key={`elev-door-${fl}`} position={[-0.88, fy, -0.58]}>
              {/* Batente grafite */}
              <mesh position={[0, 1.12, 0]}>
                <boxGeometry args={[0.08, 2.24, 1.06]} />
                <meshStandardMaterial color="#2E353A" roughness={0.32} metalness={0.78} />
              </mesh>
              {/* Duas folhas em aço inox escovado */}
              <mesh position={[-0.035, 1.06, -0.23]}>
                <boxGeometry args={[0.03, 2.1, 0.44]} />
                <meshStandardMaterial color="#C8CFD4" roughness={0.24} metalness={0.88} />
              </mesh>
              <mesh position={[-0.035, 1.06, 0.23]}>
                <boxGeometry args={[0.03, 2.1, 0.44]} />
                <meshStandardMaterial color="#C8CFD4" roughness={0.24} metalness={0.88} />
              </mesh>
              {/* Visor luminoso de pavimento */}
              <mesh position={[-0.045, 2.34, 0]}>
                <boxGeometry args={[0.024, 0.13, 0.34]} />
                <meshStandardMaterial color="#1B2126" roughness={0.28} />
              </mesh>
              <mesh position={[-0.06, 2.34, 0]}>
                <boxGeometry args={[0.008, 0.055, 0.12]} />
                <meshStandardMaterial
                  color="#2D6A4F"
                  emissive="#34D399"
                  emissiveIntensity={1.5}
                />
              </mesh>
            </group>
          );
        })}

      {/* Escada arquitetônica de madeira + vidro (lado Sul da torre) ligando os pavimentos */}
      {floors
        .filter((fl) => fl < maxFloor)
        .map((fl) => {
          const fy = getFloorElevation(fl);
          return (
            <group key={`stair-${fl}`} position={[0, fy, 0.62]}>
              {/* Laje intermediária (patamar a meia altura) */}
              <mesh position={[0.92, FLOOR_HEIGHT * 0.5, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.62, 0.1, 1.08]} />
                <meshStandardMaterial color="#C9B89D" roughness={0.5} />
              </mesh>
              {/* Lance 1: sobe de Oeste para Leste */}
              {flightTreads.map((idx) => (
                <mesh
                  key={`t1-${fl}-${idx}`}
                  position={[-0.82 + idx * 0.22, 0.2 + idx * 0.21, 0.28]}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[0.24, 0.055, 0.5]} />
                  <meshStandardMaterial color="#C6AC88" roughness={0.48} />
                </mesh>
              ))}
              {/* Lance 2: retorna de Leste para Oeste até o pavimento superior */}
              {flightTreads.map((idx) => (
                <mesh
                  key={`t2-${fl}-${idx}`}
                  position={[0.52 - idx * 0.22, FLOOR_HEIGHT * 0.5 + 0.2 + idx * 0.21, -0.26]}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[0.24, 0.055, 0.5]} />
                  <meshStandardMaterial color="#C6AC88" roughness={0.48} />
                </mesh>
              ))}
              {/* Guarda-corpo em vidro temperado na face sul da escada */}
              <mesh position={[0, FLOOR_HEIGHT * 0.55, 0.58]}>
                <boxGeometry args={[2.25, FLOOR_HEIGHT * 0.85, 0.025]} />
                <meshPhysicalMaterial
                  color="#D8E8F2"
                  transparent
                  opacity={0.32}
                  roughness={0.08}
                  metalness={0.08}
                />
              </mesh>
            </group>
          );
        })}

      {/* Fachada cortina de vidro no fundo Leste da torre */}
      <mesh position={[1.2, totalHeight / 2, 0.58]}>
        <boxGeometry args={[0.03, totalHeight - 0.2, 1.18]} />
        <meshPhysicalMaterial
          color="#D8E8F2"
          transparent
          opacity={0.32}
          roughness={0.08}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
});

/* =========================================================================
 * PAVIMENTO INDIVIDUAL (Corredores + Galeria Transversal + Laje + Salas)
 * ========================================================================= */
const FloorLevelShell = React.memo(function FloorLevelShell({
  floorLevel = 1,
  sectors = [],
  boardBounds,
  isInteriorView = false,
  isClosedStory = false,
  isCorporateBuilding = false,
  hasVerticalCore = false,
  activeRoomSectorId = null,
  qualityMode = 'HIGH',
  onFloorWalkTarget,
  corridorFloorProps,
  thresholdProps,
}) {
  const { spanX, spanZ, centerX, centerZ } = boardBounds;
  const floorY = getFloorElevation(floorLevel);
  const topology = useMemo(
    () => computeFloorTopology(sectors, floorLevel),
    [sectors, floorLevel]
  );
  const {
    horizontalBands,
    transversalBands,
    doors: corridorDoors,
    doorBySector: doorBySectorId,
    neighborsBySector,
  } = topology;
  const westGallery = transversalBands[0] || null;
  const isFullEnvelope = isInteriorView || isClosedStory;

  return (
    <group position={[0, floorY, 0]}>
      {/* Laje estrutural entre pavimentos + faixa perimetral corporativa grafite (Andares >= 2) */}
      {floorLevel >= 2 && (
        <group>
          <mesh receiveShadow castShadow position={[centerX, -0.18, centerZ]}>
            <boxGeometry args={[spanX + 0.36, 0.34, spanZ + 0.36]} />
            <meshStandardMaterial color="#E2E5E2" roughness={0.68} />
          </mesh>
          {/* Friso arquitetônico em alumínio grafite no perímetro da laje */}
          <mesh position={[centerX, -0.18, centerZ + (spanZ + 0.4) / 2]}>
            <boxGeometry args={[spanX + 0.42, 0.24, 0.05]} />
            <meshStandardMaterial color="#343B40" roughness={0.36} metalness={0.68} />
          </mesh>
          <mesh position={[centerX, -0.18, centerZ - (spanZ + 0.4) / 2]}>
            <boxGeometry args={[spanX + 0.42, 0.24, 0.05]} />
            <meshStandardMaterial color="#343B40" roughness={0.36} metalness={0.68} />
          </mesh>
          <mesh position={[centerX - (spanX + 0.4) / 2, -0.18, centerZ]}>
            <boxGeometry args={[0.05, 0.24, spanZ + 0.42]} />
            <meshStandardMaterial color="#343B40" roughness={0.36} metalness={0.68} />
          </mesh>
          <mesh position={[centerX + (spanX + 0.4) / 2, -0.18, centerZ]}>
            <boxGeometry args={[0.05, 0.24, spanZ + 0.42]} />
            <meshStandardMaterial color="#343B40" roughness={0.36} metalness={0.68} />
          </mesh>
        </group>
      )}

      {/* Corredores horizontais PBR do pavimento */}
      {horizontalBands.map((band, index) => {
        const w = band.x1 - band.x0;
        const d = band.z1 - band.z0;
        const cx = (band.x0 + band.x1) / 2;
        const cz = (band.z0 + band.z1) / 2;
        const meetsWestGallery =
          Boolean(westGallery) &&
          Math.abs(band.x0 - westGallery.x1) < 0.45 &&
          Math.min(band.z1, westGallery.z1) - Math.max(band.z0, westGallery.z0) > 0.6;
        const opensToCore = hasVerticalCore && index === 0;
        return (
          <group key={`arch-corridor-${floorLevel}-${index}`} position={[cx, 0, cz]}>
            <mesh
              receiveShadow
              position={[0, 0.015, 0]}
              onClick={(e) => {
                if (!isInteriorView || !onFloorWalkTarget) return;
                const lastDrag = Number(e.nativeEvent?.target?.dataset?.lastDragDist || 0);
                if (lastDrag > 6) return;
                e.stopPropagation();
                onFloorWalkTarget({ x: e.point.x, z: e.point.z });
              }}
            >
              <boxGeometry args={[w, 0.03, d]} />
              <meshStandardMaterial {...corridorFloorProps} />
            </mesh>
            {/* Filete arquitetônico central discreto de orientação */}
            <mesh receiveShadow position={[0, 0.031, 0]}>
              <boxGeometry args={[Math.max(1, w - 0.8), 0.003, 0.09]} />
              <meshStandardMaterial
                color={isCorporateBuilding ? '#8D99A0' : '#BFC6C1'}
                roughness={0.5}
              />
            </mesh>
            {/* Fechamento Leste do corredor (aberto apenas no Corredor 1 quando conectado à torre de elevador/escada) */}
            {!opensToCore && (
              <mesh
                position={[w / 2 - WALL_THICKNESS / 2, (isFullEnvelope ? 2.85 : 2.48) / 2, 0]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[WALL_THICKNESS, isFullEnvelope ? 2.85 : 2.48, d]} />
                <meshStandardMaterial color="#F2F0EA" roughness={0.86} />
              </mesh>
            )}
            {/* Borda Sul panorâmica quando um corredor recém-aberto ainda não tem ala oposta */}
            {band.isOpenSouthEdge && (
              <mesh position={[0, isFullEnvelope ? 1.425 : 0.48, d / 2 - 0.04]}>
                <boxGeometry args={[w, isFullEnvelope ? 2.85 : 0.96, 0.04]} />
                <meshPhysicalMaterial
                  color="#DCEAF2"
                  transparent
                  opacity={isFullEnvelope ? 0.34 : 0.24}
                  roughness={0.08}
                  metalness={0.1}
                />
              </mesh>
            )}
            {/* Fechamento envidraçado na extremidade Oeste do corredor (somente se não conecta à Galeria Transversal) */}
            {isFullEnvelope && (
              <>
                {isInteriorView && <RoomCeilingSystem width={w} depth={d} ceilingY={2.85} />}
                {!meetsWestGallery && (
                  <mesh position={[-w / 2 + 0.05, 1.425, 0]}>
                    <boxGeometry args={[0.04, 2.85, d]} />
                    <meshPhysicalMaterial
                      color="#DCEAF2"
                      transparent
                      opacity={0.32}
                      roughness={0.08}
                      metalness={0.1}
                    />
                  </mesh>
                )}
              </>
            )}
          </group>
        );
      })}

      {/* Galeria Transversal Oeste conectando múltiplos corredores (caminhável em 1ª Pessoa) */}
      {transversalBands.map((gal, index) => {
        const w = gal.x1 - gal.x0;
        const d = gal.z1 - gal.z0;
        const cx = (gal.x0 + gal.x1) / 2;
        const cz = (gal.z0 + gal.z1) / 2;
        return (
          <group key={`arch-gallery-${floorLevel}-${index}`} position={[cx, 0, cz]}>
            <mesh
              receiveShadow
              position={[0, 0.015, 0]}
              onClick={(e) => {
                if (!isInteriorView || !onFloorWalkTarget) return;
                const lastDrag = Number(e.nativeEvent?.target?.dataset?.lastDragDist || 0);
                if (lastDrag > 6) return;
                e.stopPropagation();
                onFloorWalkTarget({ x: e.point.x, z: e.point.z });
              }}
            >
              <boxGeometry args={[w, 0.03, d]} />
              <meshStandardMaterial {...corridorFloorProps} />
            </mesh>
            {/* Filete longitudinal Norte-Sul ligando os corredores horizontais */}
            <mesh receiveShadow position={[0, 0.031, 0]}>
              <boxGeometry args={[0.09, 0.003, Math.max(1, d - 1.2)]} />
              <meshStandardMaterial
                color={isCorporateBuilding ? '#8D99A0' : '#BFC6C1'}
                roughness={0.5}
              />
            </mesh>
            {/* Fachada Oeste envidraçada da Galeria (cutaway limpo em ISO, altura total em 1ª Pessoa / andar fechado) */}
            <mesh position={[-w / 2 + 0.04, isFullEnvelope ? 1.425 : 0.27, 0]}>
              <boxGeometry args={[0.05, isFullEnvelope ? 2.85 : 0.54, d]} />
              <meshPhysicalMaterial
                color="#DCEAF2"
                transparent
                opacity={isFullEnvelope ? 0.34 : 0.28}
                roughness={0.08}
                metalness={0.1}
              />
            </mesh>
            {/* Rodapé metálico grafite da fachada cortina da galeria */}
            <mesh position={[-w / 2 + 0.04, 0.06, 0]}>
              <boxGeometry args={[0.07, 0.12, d]} />
              <meshStandardMaterial color="#343B40" roughness={0.36} metalness={0.68} />
            </mesh>
            {/* Fechamentos Norte e Sul da Galeria */}
            <mesh position={[0, (isFullEnvelope ? 2.85 : 0.54) / 2, -d / 2 + 0.04]}>
              <boxGeometry args={[w, isFullEnvelope ? 2.85 : 0.54, 0.06]} />
              <meshStandardMaterial color="#DCE0DF" roughness={0.68} />
            </mesh>
            <mesh position={[0, (isFullEnvelope ? 2.85 : 0.54) / 2, d / 2 - 0.04]}>
              <boxGeometry args={[w, isFullEnvelope ? 2.85 : 0.54, 0.06]} />
              <meshStandardMaterial color="#DCE0DF" roughness={0.68} />
            </mesh>
            {/* Forro + LED 4000K na galeria durante navegação em 1ª Pessoa */}
            {isInteriorView && <RoomCeilingSystem width={w} depth={d} ceilingY={2.85} />}
          </group>
        );
      })}

      {/* Soleiras de granito nas passagens de porta (Norte, Sul e Oeste) */}
      {corridorDoors.map((th) => {
        const isWestDoor = th.wallSide === 'west';
        return (
          <mesh
            key={`arch-thresh-${floorLevel}-${th.id}`}
            position={[th.x, 0.032, th.z]}
            receiveShadow
          >
            <boxGeometry
              args={
                isWestDoor
                  ? [0.22, 0.008, DOOR_OPENING_WIDTH + 0.06]
                  : [DOOR_OPENING_WIDTH + 0.06, 0.008, 0.22]
              }
            />
            <meshStandardMaterial {...thresholdProps} />
          </mesh>
        );
      })}

      {/* Salas arquitetônicas PBR do pavimento */}
      {sectors.map((sector) => {
        const bx = Number(sector.bounds_x || 0);
        const bz = Number(sector.bounds_z || 0);
        const hw = Number(sector.width_3d || 9.0) / 2;
        const hd = Number(sector.depth_3d || 5.0) / 2;
        const touchesWestGallery =
          Boolean(westGallery) &&
          Math.abs(bx - hw - westGallery.x1) < 0.45 &&
          Math.min(bz + hd, westGallery.z1) - Math.max(bz - hd, westGallery.z0) > 0.4;
        return (
          <ArchitecturalSectorRoom
            key={`arch-sector-${sector.id}`}
            sector={sector}
            neighbors={neighborsBySector.get(Number(sector.id)) || null}
            touchesWestGallery={touchesWestGallery}
            door={doorBySectorId.get(Number(sector.id)) || null}
            isInteriorView={isInteriorView}
            isClosedStory={isClosedStory}
            isCorporateBuilding={isCorporateBuilding}
            isActiveInteriorRoom={
              isInteriorView &&
              (activeRoomSectorId === null || Number(activeRoomSectorId) === Number(sector.id))
            }
            qualityMode={qualityMode}
            onFloorWalkTarget={onFloorWalkTarget}
          />
        );
      })}
    </group>
  );
});

/* =========================================================================
 * CONJUNTO ARQUITETÔNICO COMPLETO DA UNIDADE (1 ou N PAVIMENTOS)
 * ========================================================================= */
export const ArchitecturalShell = React.memo(function ArchitecturalShell({
  sectors = [],
  unitType = 'USF',
  activeFloor = 'ALL',
  boardBounds,
  isInteriorView = false,
  activeRoomSectorId = null,
  qualityMode = 'HIGH',
  onFloorWalkTarget,
}) {
  const { minX, maxX, minZ, maxZ, spanX, spanZ, centerX, centerZ } = boardBounds;

  const floors = useMemo(() => getUnitFloors(sectors), [sectors]);
  const isMultiFloor = floors.length > 1;
  const isCorporate = useMemo(
    () =>
      String(unitType || '').toUpperCase() === 'SEDE' ||
      sectors.some((s) => CORPORATE_ARCHETYPES.has(resolveSectorArchetype(s))),
    [unitType, sectors]
  );

  const sectorsByFloor = useMemo(() => {
    const map = new Map();
    for (const fl of floors) {
      map.set(
        fl,
        sectors.filter((s) => getSectorFloorLevel(s) === fl)
      );
    }
    return map;
  }, [floors, sectors]);

  const groundSectors = sectorsByFloor.get(floors[0]) || sectors;
  const groundTopology = useMemo(
    () => computeFloorTopology(groundSectors, floors[0] || 1),
    [groundSectors, floors]
  );
  const groundCorridors = groundTopology.horizontalBands;
  const entranceZ =
    groundCorridors.length > 0
      ? (groundCorridors[0].z0 + groundCorridors[0].z1) / 2
      : centerZ;

  // Quais andares renderizar conforme activeFloor ('ALL' | 1 | 2 ...)
  const visibleFloors = useMemo(() => {
    if (!isMultiFloor || activeFloor === 'ALL') return floors;
    const numeric = Number(activeFloor);
    // Mostra o pavimento ativo + andares inferiores fechados como base estrutural realista
    const filtered = floors.filter((fl) => fl <= numeric);
    return filtered.length > 0 ? filtered : [floors[0]];
  }, [floors, isMultiFloor, activeFloor]);

  const topVisibleFloor = visibleFloors[visibleFloors.length - 1] || 1;

  const walkwayProps = usePbrSurface('concrete_walkway', spanX + 3.8, spanZ + 3.4, {
    tint: isCorporate ? '#E1E4E6' : '#E7E9E5',
    qualityMode,
  });
  const corridorFloorProps = usePbrSurface('porcelain_warm', spanX, 2.2, {
    tint: isCorporate ? '#ECEEEB' : '#EEECE6',
    qualityMode,
  });
  const thresholdProps = usePbrSurface('tech_floor_slate', 1.3, 0.25, {
    tint: '#AEB5BA',
    qualityMode,
    roughnessOverride: 0.44,
  });

  const corePosX =
    groundCorridors.length > 0 ? groundCorridors[0].x1 + 1.25 : maxX + 0.65;

  return (
    <group>
      {/* 1. EMBASAMENTO ARQUITETÔNICO LIMPO (calçada em concreto PBR + praça de acesso) */}
      <group>
        <mesh receiveShadow position={[centerX + (isMultiFloor ? 0.9 : 0), -0.22, centerZ]}>
          <boxGeometry args={[spanX + (isMultiFloor ? 5.2 : 3.4), 0.28, spanZ + 3.4]} />
          <meshStandardMaterial color="#C8CEC9" roughness={0.85} metalness={0.02} />
        </mesh>
        <mesh receiveShadow position={[centerX + (isMultiFloor ? 0.9 : 0), -0.055, centerZ]}>
          <boxGeometry args={[spanX + (isMultiFloor ? 4.9 : 3.1), 0.06, spanZ + 3.1]} />
          <meshStandardMaterial {...walkwayProps} />
        </mesh>
        <mesh receiveShadow position={[centerX, -0.012, centerZ]}>
          <boxGeometry args={[spanX + 0.36, 0.04, spanZ + 0.36]} />
          <meshStandardMaterial color="#DADDD8" roughness={0.72} />
        </mesh>

        {/* Acesso principal com rampa acessível */}
        <mesh receiveShadow position={[minX - 1.15, -0.02, entranceZ]} rotation={[0, 0, 0.035]}>
          <boxGeometry args={[1.65, 0.04, isCorporate ? 3.0 : 2.3]} />
          <meshStandardMaterial color="#CFD4CF" roughness={0.75} />
        </mesh>
        <mesh receiveShadow position={[minX - 1.15, 0.002, entranceZ]}>
          <boxGeometry args={[1.5, 0.005, 0.28]} />
          <meshStandardMaterial color="#B5BCB7" roughness={0.82} />
        </mesh>

        {/* Marquise arquitetônica na entrada (mais ampla e executiva em edifícios empresariais) */}
        {groundCorridors.length > 0 && (
          <group position={[minX - (isCorporate ? 0.85 : 0.55), 2.48, entranceZ]}>
            <mesh castShadow>
              <boxGeometry args={[isCorporate ? 1.85 : 1.2, 0.08, isCorporate ? 3.5 : 2.5]} />
              <meshStandardMaterial color="#343B40" roughness={0.34} metalness={0.72} />
            </mesh>
            <mesh position={[0, 0.042, 0]}>
              <boxGeometry args={[isCorporate ? 1.7 : 1.08, 0.015, isCorporate ? 3.3 : 2.36]} />
              <meshPhysicalMaterial
                color="#DCEAF2"
                transparent
                opacity={0.42}
                roughness={0.08}
                metalness={0.1}
              />
            </mesh>
            {/* Pilares esbeltos da marquise empresarial + filete LED quente */}
            {isCorporate && (
              <>
                <mesh position={[-0.78, -1.24, -1.55]} castShadow>
                  <boxGeometry args={[0.09, 2.48, 0.09]} />
                  <meshStandardMaterial color="#343B40" roughness={0.34} metalness={0.75} />
                </mesh>
                <mesh position={[-0.78, -1.24, 1.55]} castShadow>
                  <boxGeometry args={[0.09, 2.48, 0.09]} />
                  <meshStandardMaterial color="#343B40" roughness={0.34} metalness={0.75} />
                </mesh>
                <mesh position={[0, -0.046, 0]}>
                  <boxGeometry args={[0.08, 0.012, 2.6]} />
                  <meshStandardMaterial
                    color="#FFF6E5"
                    emissive="#FFEAD0"
                    emissiveIntensity={1.15}
                  />
                </mesh>
              </>
            )}
          </group>
        )}

        {/* Totem institucional discreto na entrada de edifícios SEDE */}
        {isCorporate && (
          <group position={[minX - 1.35, 0, entranceZ + 2.35]}>
            <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.16, 2.1, 0.68]} />
              <meshStandardMaterial color="#2D3439" roughness={0.38} metalness={0.55} />
            </mesh>
            <mesh position={[-0.085, 1.55, 0]}>
              <boxGeometry args={[0.012, 0.42, 0.56]} />
              <meshStandardMaterial color="#2D6A4F" roughness={0.36} />
            </mesh>
          </group>
        )}

        {/* Canteiros paisagísticos orgânicos nos cantos da fachada */}
        <ArchitecturalPlanter position={[minX - 0.85, -0.025, minZ + 0.9]} width={0.72} depth={1.7} />
        <ArchitecturalPlanter position={[minX - 0.85, -0.025, maxZ - 0.9]} width={0.72} depth={1.7} />
        {!isMultiFloor && (
          <>
            <ArchitecturalPlanter position={[maxX + 0.72, -0.025, minZ + 0.9]} width={0.68} depth={1.6} />
            <ArchitecturalPlanter position={[maxX + 0.72, -0.025, maxZ - 0.9]} width={0.68} depth={1.6} />
          </>
        )}
      </group>

      {/* 2. NÚCLEO DE CIRCULAÇÃO VERTICAL (Elevador Inox + Escada 2 Lances em prédios 2+ andares) */}
      {isMultiFloor && (
        <CorporateVerticalCore
          position={[corePosX, 0, entranceZ]}
          floors={floors}
          visibleMaxFloor={topVisibleFloor}
        />
      )}

      {/* 3. PAVIMENTOS EMPILHADOS (1º Andar, 2º Andar, ...) */}
      {visibleFloors.map((fl) => {
        const flSectors = sectorsByFloor.get(fl) || [];
        const isLowerStoryClosed = fl < topVisibleFloor;
        const isStoryInterior = isInteriorView && fl === topVisibleFloor;
        return (
          <FloorLevelShell
            key={`floor-shell-${fl}`}
            floorLevel={fl}
            sectors={flSectors}
            boardBounds={boardBounds}
            isInteriorView={isStoryInterior}
            isClosedStory={isLowerStoryClosed}
            isCorporateBuilding={isCorporate}
            hasVerticalCore={isMultiFloor}
            activeRoomSectorId={isStoryInterior ? activeRoomSectorId : null}
            qualityMode={qualityMode}
            onFloorWalkTarget={isStoryInterior ? onFloorWalkTarget : undefined}
            corridorFloorProps={corridorFloorProps}
            thresholdProps={thresholdProps}
          />
        );
      })}
    </group>
  );
});
