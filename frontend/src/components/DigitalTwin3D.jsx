import React, { Suspense, useRef, useMemo, useState, useCallback, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import styled from 'styled-components';
import { WorkstationModel, FallbackWorkstationModel } from './models/WorkstationModel';
import { NetworkDeviceModel } from './models/NetworkDeviceModel';
import { TwinOperationalOverlay } from './twin/TwinOperationalOverlay';
import { ArchitecturalShell } from './twin/ArchitecturalShell';
import { LightingEnvironment } from './twin/LightingEnvironment';
import { CameraController } from './twin/CameraController';
import { FirstPersonHud } from './twin/FirstPersonHud';
import { RoomFurniture } from './twin/RoomFurniture';
import {
  computeFloorTopology,
  computeNavigationGraph,
  getFloorElevation,
  getSectorFloorLevel,
  getUnitFloors,
} from './twin/floorPlan';
import { computeMachineLayout } from './twin/layoutEngine';
import { preloadCoreArchVizAssets, useArchVizModel } from './twin/assetLoader';
import { preloadArchVizTextures } from './twin/pbrMaterials';
import { matchesOperationalFilter } from '../utils/machineState';

preloadArchVizTextures();
preloadCoreArchVizAssets();

const StageContainer = styled.div`
  position: absolute;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background: #e7eae6;
  overflow: hidden;
`;

/**
 * Ponte leve de projeção 3D -> 2D executada em um único useFrame (zero alocações GC por frame).
 * Calcula coordenadas de tela das âncoras dos setores e das estações + nível adaptativo de zoom
 * + frustum culling frontal seguro para o modo 1ª Pessoa.
 */
function SceneProjectionBridge({
  sectors = [],
  machines = [],
  machineLayout,
  controlsRef,
  boardBounds,
  cameraMode = 'ISO',
  projectionBusRef,
  onZoomTierChange,
  syncVersion,
}) {
  const tmpVec = useRef(new THREE.Vector3());
  const tmpDir = useRef(new THREE.Vector3());
  const tmpRel = useRef(new THREE.Vector3());
  const lastCamSig = useRef('');
  const lastSyncVersion = useRef(-1);
  const lastTierRef = useRef('MID');

  const sectorAnchors = useMemo(
    () =>
      sectors.map((s) => {
        const bx = Number(s.bounds_x || 0);
        const bz = Number(s.bounds_z || 0);
        const fy = getFloorElevation(getSectorFloorLevel(s));
        const width = Number(s.width_3d || 9.0);
        const depth = Number(s.depth_3d || 5.0);
        const edgeX = Math.max(0.8, width * 0.28);
        const northZ = bz - depth / 2 + 0.14;
        const southZ = bz + depth * 0.34;
        return {
          id: Number(s.id),
          candidates: [
            { x: bx - edgeX, y: fy + 2.58, z: northZ },
            { x: bx, y: fy + 2.58, z: northZ },
            { x: bx + edgeX, y: fy + 2.58, z: northZ },
            { x: bx - edgeX * 0.9, y: fy + 0.32, z: southZ },
            { x: bx + edgeX * 0.9, y: fy + 0.32, z: southZ },
          ],
        };
      }),
    [sectors]
  );

  const machineAnchors = useMemo(
    () =>
      machines.map((m) => {
        const slot = machineLayout?.get(m.id);
        const px = slot ? slot.x : Number(m.pos_x || 0);
        const pz = slot ? slot.z : Number(m.pos_z || 0);
        const surfaceY = slot?.surfaceY ?? 0.816;
        return {
          id: Number(m.id),
          x: px,
          y: surfaceY + 0.44,
          z: pz,
        };
      }),
    [machines, machineLayout]
  );

  const machinePointsBuf = useRef([]);
  const sectorPointsBuf = useRef([]);

  useFrame(({ camera, size }) => {
    const bus = projectionBusRef?.current;
    if (!bus) return;

    const target = controlsRef?.current?.target;
    const tx = target ? target.x : 0;
    const ty = target ? target.y : 0.4;
    const tz = target ? target.z : 0;
    const isFp = cameraMode === 'FIRST_PERSON';

    const camSig = `${camera.position.x.toFixed(2)},${camera.position.y.toFixed(2)},${camera.position.z.toFixed(2)}|${camera.quaternion.x.toFixed(3)},${camera.quaternion.y.toFixed(3)},${camera.quaternion.z.toFixed(3)},${camera.quaternion.w.toFixed(3)}|${tx.toFixed(2)},${ty.toFixed(2)},${tz.toFixed(2)}|${size.width}x${size.height}|${cameraMode}`;
    if (camSig === lastCamSig.current && syncVersion === lastSyncVersion.current) {
      return;
    }
    lastCamSig.current = camSig;
    lastSyncVersion.current = syncVersion;

    const dx = camera.position.x - tx;
    const dy = camera.position.y - ty;
    const dz = camera.position.z - tz;
    const camDist = isFp ? 5.0 : Math.sqrt(dx * dx + dy * dy + dz * dz);
    const scale = Math.max(1, boardBounds?.scale || 1);
    const closeThreshold = 11.0;
    const farThreshold = 27.5 * Math.min(1.55, scale);
    const prevTier = lastTierRef.current;

    let nextTier = prevTier;
    if (isFp) {
      nextTier = 'CLOSE';
    } else if (prevTier === 'CLOSE') {
      if (camDist > farThreshold + 0.8) nextTier = 'FAR';
      else if (camDist > closeThreshold + 0.7) nextTier = 'MID';
    } else if (prevTier === 'FAR') {
      if (camDist < closeThreshold - 0.7) nextTier = 'CLOSE';
      else if (camDist < farThreshold - 0.8) nextTier = 'MID';
    } else {
      if (camDist <= closeThreshold) nextTier = 'CLOSE';
      else if (camDist >= farThreshold) nextTier = 'FAR';
    }

    if (nextTier !== prevTier) {
      lastTierRef.current = nextTier;
      if (onZoomTierChange) onZoomTierChange(nextTier);
    }

    const vec = tmpVec.current;
    const dir = tmpDir.current;
    const rel = tmpRel.current;
    camera.getWorldDirection(dir);
    const halfW = size.width / 2;
    const halfH = size.height / 2;

    const mPts = machinePointsBuf.current;
    mPts.length = machineAnchors.length;
    for (let i = 0; i < machineAnchors.length; i += 1) {
      const a = machineAnchors[i];
      rel.set(a.x - camera.position.x, a.y - camera.position.y, a.z - camera.position.z);
      const inFront = rel.dot(dir) > 0.25;
      const dist3d = rel.length();
      vec.set(a.x, a.y, a.z).project(camera);
      const visible = inFront && vec.z >= -1 && vec.z <= 1 && (!isFp || dist3d < 13.5);
      const sx = (vec.x + 1) * halfW;
      const sy = (-vec.y + 1) * halfH;
      if (!mPts[i]) mPts[i] = { id: a.id, x: sx, y: sy, visible };
      else {
        mPts[i].id = a.id;
        mPts[i].x = sx;
        mPts[i].y = sy;
        mPts[i].visible = visible;
      }
    }

    const sPts = sectorPointsBuf.current;
    sPts.length = sectorAnchors.length;
    for (let i = 0; i < sectorAnchors.length; i += 1) {
      const a = sectorAnchors[i];
      if (!sPts[i]) {
        sPts[i] = { id: a.id, x: 0, y: 0, visible: false, candidates: [] };
      } else {
        sPts[i].id = a.id;
      }
      const cands = sPts[i].candidates;
      cands.length = a.candidates.length;
      for (let c = 0; c < a.candidates.length; c += 1) {
        const pt3 = a.candidates[c];
        vec.set(pt3.x, pt3.y, pt3.z).project(camera);
        const visible = vec.z >= -1 && vec.z <= 1;
        const sx = (vec.x + 1) * halfW;
        const sy = (-vec.y + 1) * halfH;
        if (!cands[c]) cands[c] = { x: sx, y: sy, visible };
        else {
          cands[c].x = sx;
          cands[c].y = sy;
          cands[c].visible = visible;
        }
      }
      sPts[i].x = cands[0]?.x || 0;
      sPts[i].y = cands[0]?.y || 0;
      sPts[i].visible = cands.some((c) => c.visible);
    }

    bus.applyFrame({
      width: size.width,
      height: size.height,
      camDist,
      machinePoints: mPts,
      sectorPoints: sPts,
    });
  });

  return null;
}

function computeBoardBounds(sectors = []) {
  if (!sectors.length) {
    return {
      minX: -9.0,
      maxX: 9.0,
      minZ: -6.0,
      maxZ: 6.0,
      spanX: 18.0,
      spanZ: 12.0,
      centerX: 0,
      centerZ: 0,
      scale: 1,
    };
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  for (const s of sectors) {
    const bx = Number(s.bounds_x || 0);
    const bz = Number(s.bounds_z || 0);
    const hw = Number(s.width_3d || 9.0) / 2;
    const hd = Number(s.depth_3d || 5.0) / 2;
    minX = Math.min(minX, bx - hw);
    maxX = Math.max(maxX, bx + hw);
    minZ = Math.min(minZ, bz - hd);
    maxZ = Math.max(maxZ, bz + hd);
  }

  // Inclui corredores frontais e a Galeria Transversal Oeste no perímetro estrutural e na câmera
  for (const fl of getUnitFloors(sectors)) {
    const flSectors = sectors.filter((s) => getSectorFloorLevel(s) === fl);
    const topo = computeFloorTopology(flSectors, fl);
    for (const band of topo.corridorBands) {
      minX = Math.min(minX, band.x0);
      maxX = Math.max(maxX, band.x1);
      minZ = Math.min(minZ, band.z0);
      maxZ = Math.max(maxZ, band.z1);
    }
  }

  const pad = 0.6;
  minX -= pad;
  maxX += pad;
  minZ -= pad;
  maxZ += pad;

  const spanX = Math.max(6.0, maxX - minX);
  const spanZ = Math.max(6.0, maxZ - minZ);
  const centerX = (minX + maxX) / 2;
  const centerZ = (minZ + maxZ) / 2;
  const scale = Math.max(1, spanX / 18.0, spanZ / 12.0);

  return { minX, maxX, minZ, maxZ, spanX, spanZ, centerX, centerZ, scale };
}

const ArchVizDesk = React.memo(function ArchVizDesk({ anisotropy = 8, castShadow = true }) {
  const model = useArchVizModel('office_desk', { anisotropy, castShadow });
  return <primitive object={model} position={[0, 0, 0]} />;
});

const ArchVizChair = React.memo(function ArchVizChair({ anisotropy = 8, castShadow = true }) {
  const model = useArchVizModel('ergonomic_chair', { anisotropy, castShadow });
  return <primitive object={model} position={[-0.14, 0, -0.54]} rotation={[0, Math.PI, 0]} />;
});

/**
 * Estacao de trabalho completa (Mesa PBR v2 + Cadeira Ergonomica PBR v2 + PC Corporativo PBR v2)
 * vinculada 1:1 a um equipamento real cadastrado no RMM.
 */
const WorkstationStationGroup = React.memo(function WorkstationStationGroup({
  machine,
  isSelected,
  isDimmed,
  qualityMode = 'HIGH',
  onSelect,
  onHoverChange,
  layoutPos,
  nowTimestamp,
}) {
  const posX = layoutPos ? layoutPos.x : Number(machine.pos_x || 0);
  const posZ = layoutPos ? layoutPos.z : Number(machine.pos_z || 0);
  const floorY = layoutPos?.floorY ?? 0;
  const rotY = layoutPos?.rotY || 0;
  const hideDesk = Boolean(layoutPos?.hideDesk);
  const hideChair = Boolean(layoutPos?.hideChair);
  const localSurfaceY = (layoutPos?.surfaceY ?? floorY + 0.816) - floorY;
  const anisotropy = qualityMode === 'HIGH' ? 8 : qualityMode === 'BALANCED' ? 4 : 2;
  const castPropShadow = qualityMode !== 'FAST';

  return (
    <group position={[posX, floorY, posZ]} rotation={[0, rotY, 0]}>
      {!hideDesk && (
        <Suspense fallback={null}>
          <ArchVizDesk anisotropy={anisotropy} castShadow={castPropShadow} />
        </Suspense>
      )}
      {!hideChair && (
        <Suspense fallback={null}>
          <ArchVizChair anisotropy={anisotropy} castShadow={qualityMode === 'HIGH'} />
        </Suspense>
      )}
      <Suspense
        fallback={
          <FallbackWorkstationModel
            machine={machine}
            isSelected={isSelected}
            isDimmed={isDimmed}
            onSelect={onSelect}
            onHoverChange={onHoverChange}
            nowTimestamp={nowTimestamp}
            position={[0, localSurfaceY, 0]}
          />
        }
      >
        <WorkstationModel
          machine={machine}
          isSelected={isSelected}
          isDimmed={isDimmed}
          qualityMode={qualityMode}
          onSelect={onSelect}
          onHoverChange={onHoverChange}
          nowTimestamp={nowTimestamp}
          position={[0, localSurfaceY, 0]}
        />
      </Suspense>
    </group>
  );
});

/* =========================================================================
 * COMPONENTE PRINCIPAL: DIGITAL TWIN ARQUITETÔNICO REALISTA (ARCHVIZ PBR)
 * ========================================================================= */
export const DigitalTwin3D = React.memo(function DigitalTwin3D({
  activeUnit,
  machines = [],
  networkDevices = [],
  selectedMachine,
  selectedNetworkDeviceId = null,
  selectedSector,
  activeFloor = 'ALL',
  onSelectMachine,
  onSelectNetworkDevice,
  onOpenMachineChat,
  onSelectSector,
  onEnterSector,
  onExitToOverview,
  activeFilter = 'ALL',
  nowTimestamp,
  cameraMode = 'ISO',
  fpEntryNonce = 0,
  qualityMode = 'HIGH',
  labelMode = 'USER',
  onUserOrbit,
  sceneLayers = {
    furniture: true,
    labels: true,
  },
}) {
  const sectors = activeUnit?.sectors || [];
  const controlsRef = useRef();
  const projectionBusRef = useRef(null);
  const [zoomTier, setZoomTier] = useState('MID');
  const [hoveredMachineId, setHoveredMachineId] = useState(null);
  const [syncVersion, setSyncVersion] = useState(0);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [walkTarget, setWalkTarget] = useState(null);

  const effectiveNow = nowTimestamp || Date.now();
  const floors = useMemo(() => getUnitFloors(sectors), [sectors]);
  const isMultiFloor = floors.length > 1;
  const resolvedActiveFloor = useMemo(() => {
    if (!isMultiFloor) return floors[0] || 1;
    if (activeFloor === 'ALL') return 'ALL';
    const n = Number(activeFloor);
    return floors.includes(n) ? n : 'ALL';
  }, [isMultiFloor, floors, activeFloor]);

  // Andar aberto superior em corte (em ALL = último andar; em 1/2 = aquele andar)
  const openFloorLevel =
    resolvedActiveFloor === 'ALL'
      ? floors[floors.length - 1] || 1
      : Number(resolvedActiveFloor);

  const fpFloorLevel = useMemo(() => {
    if (selectedSector) return getSectorFloorLevel(selectedSector);
    if (selectedMachine) {
      const mSec = sectors.find((s) => Number(s.id) === Number(selectedMachine.sector_id));
      if (mSec) return getSectorFloorLevel(mSec);
    }
    return openFloorLevel;
  }, [selectedSector, selectedMachine, sectors, openFloorLevel]);

  // Em 1ª Pessoa, o andar exibido deve corresponder ao andar em que o operador está caminhando
  const effectiveRenderFloor =
    cameraMode === 'FIRST_PERSON' ? fpFloorLevel : resolvedActiveFloor;
  const effectiveOpenFloor =
    effectiveRenderFloor === 'ALL'
      ? floors[floors.length - 1] || 1
      : Number(effectiveRenderFloor);

  const boardBounds = useMemo(() => computeBoardBounds(sectors), [sectors]);
  const navigationGraph = useMemo(
    () => computeNavigationGraph(sectors, null, null, fpFloorLevel),
    [sectors, fpFloorLevel]
  );
  const isInteriorView = cameraMode === 'FIRST_PERSON';

  const handleClearWalkTarget = useCallback(() => {
    setWalkTarget(null);
  }, []);

  const handleFloorWalkTarget = useCallback((pt) => {
    setWalkTarget(pt);
  }, []);

  const validSectorIds = useMemo(
    () => new Set(sectors.map((s) => Number(s.id))),
    [sectors]
  );

  const unitMachines = useMemo(() => {
    return (machines || []).filter((m) => {
      const matchSector = m.sector_id && validSectorIds.has(Number(m.sector_id));
      const matchUnit = activeUnit?.id && Number(m.unit_id) === Number(activeUnit.id);
      return matchSector || matchUnit;
    });
  }, [machines, validSectorIds, activeUnit?.id]);

  const machineLayout = useMemo(
    () => computeMachineLayout(unitMachines, sectors),
    [unitMachines, sectors]
  );

  const doorSideBySector = useMemo(() => {
    const map = new Map();
    for (const fl of floors) {
      const flSectors = sectors.filter((s) => getSectorFloorLevel(s) === fl);
      const topo = computeFloorTopology(flSectors, fl);
      topo.doorBySector.forEach((door, sid) => {
        map.set(sid, door.wallSide);
      });
    }
    return map;
  }, [floors, sectors]);

  // Culling de pavimentos fechados (Ciclo #69):
  // Mobiliário e estações 3D são montados apenas no pavimento aberto atual (effectiveOpenFloor),
  // pois pavimentos inferiores ficam selados sob a laje estrutural (-50% triângulos em 2 andares!)
  const visible3DSectors = useMemo(
    () =>
      isMultiFloor
        ? sectors.filter((s) => getSectorFloorLevel(s) === effectiveOpenFloor)
        : sectors,
    [isMultiFloor, sectors, effectiveOpenFloor]
  );
  const visible3DSectorIds = useMemo(
    () => new Set(visible3DSectors.map((s) => Number(s.id))),
    [visible3DSectors]
  );
  const visible3DMachines = useMemo(
    () =>
      isMultiFloor
        ? unitMachines.filter((m) => visible3DSectorIds.has(Number(m.sector_id)))
        : unitMachines,
    [isMultiFloor, unitMachines, visible3DSectorIds]
  );

  // Rótulos 2D projetados para o mesmo pavimento aberto atual
  const overlaySectors = visible3DSectors;
  const overlayMachines = visible3DMachines;

  const sectorCounts = useMemo(() => {
    const counts = new Map();
    for (const m of unitMachines) {
      const sid = Number(m.sector_id);
      counts.set(sid, (counts.get(sid) || 0) + 1);
    }
    return counts;
  }, [unitMachines]);

  const matchingMachineIds = useMemo(() => {
    if (!activeFilter || activeFilter === 'ALL') return null;
    const matched = new Set();
    for (const m of unitMachines) {
      if (matchesOperationalFilter(m, activeFilter, effectiveNow)) {
        matched.add(Number(m.id));
      }
    }
    return matched;
  }, [unitMachines, activeFilter, effectiveNow]);

  useEffect(() => {
    setSyncVersion((v) => v + 1);
  }, [
    unitMachines,
    sectors,
    effectiveRenderFloor,
    effectiveOpenFloor,
    activeFilter,
    selectedMachine?.id,
    selectedSector?.id,
    hoveredMachineId,
    zoomTier,
    cameraMode,
    currentRoom?.sectorId,
    sceneLayers.labels,
  ]);

  const handleHoverMachine = useCallback((machineId) => {
    setHoveredMachineId((prev) => (prev === machineId ? prev : machineId));
  }, []);

  const isSelectedValid =
    selectedMachine && unitMachines.some((m) => m.id === selectedMachine.id);

  const focusMachine = isSelectedValid
    ? {
        ...selectedMachine,
        pos_x: machineLayout.get(selectedMachine.id)?.x ?? selectedMachine.pos_x,
        pos_z: machineLayout.get(selectedMachine.id)?.z ?? selectedMachine.pos_z,
        floor_y: machineLayout.get(selectedMachine.id)?.floorY ?? 0,
      }
    : null;

  const dprOverride = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const raw = new URLSearchParams(window.location.search).get('dpr');
    const n = Number(raw);
    return Number.isFinite(n) && n >= 1 && n <= 3 ? n : null;
  }, []);

  const camScale = useMemo(() => {
    if (typeof window === 'undefined') return 1;
    const n = Number(new URLSearchParams(window.location.search).get('cam'));
    return Number.isFinite(n) && n >= 0.35 && n <= 3 ? n : 1;
  }, []);

  const preserveBufferOverride = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('preserveBuffer') === '1';
  }, []);

  const sectorsLayoutSig = useMemo(
    () =>
      sectors
        .map((s) => `${s.id}:${s.floor_level || 1}:${s.bounds_x}:${s.bounds_z}`)
        .join('|'),
    [sectors]
  );

  const contactFloorY = getFloorElevation(effectiveOpenFloor);
  const contactBakeKey = `${activeUnit?.id || 0}-${effectiveOpenFloor}-${sectorsLayoutSig}-${visible3DMachines.length}-${sceneLayers.furniture ? 1 : 0}`;
  const canvasDpr =
    dprOverride ||
    (qualityMode === 'HIGH' ? [1, 1.5] : qualityMode === 'BALANCED' ? [1, 1.15] : 1);

  return (
    <StageContainer
      data-zoom-tier={zoomTier}
      data-camera-mode={cameraMode}
      data-quality-mode={qualityMode}
      data-active-floor={String(effectiveRenderFloor)}
    >
      <Canvas
        shadows
        dpr={canvasDpr}
        gl={{
          preserveDrawingBuffer: preserveBufferOverride,
          antialias: true,
          stencil: false,
          powerPreference: 'high-performance',
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.02,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        camera={{ position: [-15.0, 13.4, 15.0], fov: 34 }}
      >
        {/* Iluminação ArchViz PBR 100% auto-hospedada (IBL Lightformer + Sol + ContactShadows) */}
        <LightingEnvironment
          boardBounds={boardBounds}
          qualityMode={qualityMode}
          isInteriorView={isInteriorView}
          contactBakeKey={contactBakeKey}
          contactFloorY={contactFloorY}
        />

        {/* Controlador Unificado de Câmera (Isométrica, Planta, Sala, 1ª Pessoa Multi-Andar, Foco) */}
        <CameraController
          cameraMode={cameraMode}
          selectedMachine={focusMachine}
          selectedSector={selectedSector}
          sectors={sectors}
          activeFloor={effectiveRenderFloor}
          isMultiFloor={isMultiFloor}
          navigationGraph={navigationGraph}
          controlsRef={controlsRef}
          boardBounds={boardBounds}
          camScale={camScale}
          walkTarget={walkTarget}
          onClearWalkTarget={handleClearWalkTarget}
          onUserOrbit={onUserOrbit}
          onCurrentRoomChange={setCurrentRoom}
          fpEntryNonce={fpEntryNonce}
        />

        {/* Ponte única de projeção 3D -> 2D para a camada operacional */}
        <SceneProjectionBridge
          sectors={overlaySectors}
          machines={overlayMachines}
          machineLayout={machineLayout}
          controlsRef={controlsRef}
          boardBounds={boardBounds}
          cameraMode={cameraMode}
          projectionBusRef={projectionBusRef}
          onZoomTierChange={setZoomTier}
          syncVersion={syncVersion}
        />

        {/* Arquitetura Realista PBR Multi-Pavimentos (Clínica ou Empresarial SEDE + Elevador/Escada) */}
        <ArchitecturalShell
          sectors={sectors}
          unitType={activeUnit?.unit_type || 'USF'}
          activeFloor={effectiveRenderFloor}
          boardBounds={boardBounds}
          isInteriorView={isInteriorView}
          activeRoomSectorId={currentRoom?.sectorId ?? selectedSector?.id ?? null}
          qualityMode={qualityMode}
          onFloorWalkTarget={handleFloorWalkTarget}
        />

        {/* Mobiliário Profissional PBR/Draco por Setor e Pavimento */}
        {sceneLayers.furniture !== false &&
          visible3DSectors.map((sector) => (
            <RoomFurniture
              key={`furn-${sector.id}`}
              sector={sector}
              doorWallSide={doorSideBySector.get(Number(sector.id)) || null}
              qualityMode={qualityMode}
            />
          ))}

        {/* Computadores Reais do RMM (zero equipamentos fictícios) */}
        {visible3DMachines.map((machine) => {
          const isMatch =
            !matchingMachineIds || matchingMachineIds.has(Number(machine.id));
          return (
            <WorkstationStationGroup
              key={`machine-${machine.id}`}
              machine={machine}
              isSelected={selectedMachine?.id === machine.id}
              isDimmed={Boolean(matchingMachineIds && !isMatch)}
              qualityMode={qualityMode}
              onSelect={onSelectMachine}
              onHoverChange={handleHoverMachine}
              layoutPos={machineLayout.get(machine.id)}
              nowTimestamp={effectiveNow}
            />
          );
        })}

        {/* Ativos de Rede Monitorados vinculados a setores (Impressoras, Switches, Nobreaks — Ciclo #72) */}
        {(() => {
          if (!Array.isArray(networkDevices) || networkDevices.length === 0) return null;
          const sectorById = new Map(visible3DSectors.map((s) => [Number(s.id), s]));
          const countBySector = new Map();
          return networkDevices
            .filter((d) => d.sector_id && sectorById.has(Number(d.sector_id)))
            .map((device) => {
              const sid = Number(device.sector_id);
              const idx = countBySector.get(sid) || 0;
              countBySector.set(sid, idx + 1);
              return (
                <Suspense key={`netdev-${device.id}`} fallback={null}>
                  <NetworkDeviceModel
                    device={device}
                    sector={sectorById.get(sid)}
                    indexInSector={idx}
                    isSelected={Number(selectedNetworkDeviceId) === Number(device.id)}
                    qualityMode={qualityMode}
                    onSelect={onSelectNetworkDevice}
                  />
                </Suspense>
              );
            });
        })()}
      </Canvas>

      {/* Camada operacional inteligente: placas de setores interativas, etiquetas adaptativas e modo 1ª Pessoa */}
      <TwinOperationalOverlay
        sectors={overlaySectors}
        machines={overlayMachines}
        sectorCounts={sectorCounts}
        selectedMachineId={selectedMachine?.id || null}
        selectedSectorId={selectedSector?.id || null}
        hoveredMachineId={hoveredMachineId}
        activeFilter={activeFilter}
        matchingMachineIds={matchingMachineIds}
        showLabels={sceneLayers.labels !== false}
        labelMode={labelMode}
        zoomTier={zoomTier}
        isFirstPerson={isInteriorView}
        currentRoomSectorId={currentRoom?.sectorId ?? null}
        nowTimestamp={effectiveNow}
        projectionBusRef={projectionBusRef}
        onSelectMachine={onSelectMachine}
        onOpenMachineChat={onOpenMachineChat}
        onHoverMachine={handleHoverMachine}
        onSelectSector={onSelectSector}
        onEnterSector={onEnterSector}
      />

      {/* Barra contextual de navegação arquitetônica (Entrar na sala / Controles de 1ª Pessoa / Voltar) */}
      <FirstPersonHud
        cameraMode={cameraMode}
        selectedSector={selectedSector}
        currentRoom={currentRoom}
        sectors={sectors}
        onEnterSector={onEnterSector}
        onExitToOverview={onExitToOverview}
      />
    </StageContainer>
  );
});
