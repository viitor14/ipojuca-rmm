import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import {
  getFloorElevation,
  getSectorFloorLevel,
  resolveRoomAtPosition,
} from './floorPlan';

const PLAYER_EYE_Y = 1.62;
const PLAYER_RADIUS = 0.26;
const WALK_SPEED = 2.7;
const SPRINT_SPEED = 4.1;
const MIN_PITCH = -0.88; // ~ -50°
const MAX_PITCH = 0.72; // ~ +41°

function isTypingElement(el) {
  if (!el) return false;
  const tag = (el.tagName || '').toUpperCase();
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    Boolean(el.isContentEditable)
  );
}

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function circleIntersectsBox(cx, cz, radius, box) {
  const closestX = Math.max(box.minX, Math.min(cx, box.maxX));
  const closestZ = Math.max(box.minZ, Math.min(cz, box.maxZ));
  const dx = cx - closestX;
  const dz = cz - closestZ;
  return dx * dx + dz * dz < radius * radius;
}

function resolveSlideCollision(prevX, prevZ, nextX, nextZ, colliders, bounds) {
  const clampX = (v) => Math.max(bounds.minX, Math.min(bounds.maxX, v));
  const clampZ = (v) => Math.max(bounds.minZ, Math.min(bounds.maxZ, v));

  let rx = clampX(nextX);
  let rz = clampZ(nextZ);

  // Testa deslocamento em X primeiro, depois em Z (permite deslizar suavemente nas paredes e passar pelas portas)
  let blockedX = false;
  for (let i = 0; i < colliders.length; i += 1) {
    if (circleIntersectsBox(rx, prevZ, PLAYER_RADIUS, colliders[i])) {
      blockedX = true;
      break;
    }
  }
  if (blockedX) rx = prevX;

  let blockedZ = false;
  for (let i = 0; i < colliders.length; i += 1) {
    if (circleIntersectsBox(rx, rz, PLAYER_RADIUS, colliders[i])) {
      blockedZ = true;
      break;
    }
  }
  if (blockedZ) rz = prevZ;

  return { x: rx, z: rz };
}

/**
 * Marcador discreto no piso ao clicar para caminhar (Point-and-Walk) em 1ª Pessoa.
 */
function WalkTargetMarker({ target, baseY = 0 }) {
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (!ringRef.current || !target) return;
    const t = ringRef.current.userData.phase || 0;
    const next = (t + delta * 1.9) % 1;
    ringRef.current.userData.phase = next;
    const s = 0.72 + next * 0.45;
    ringRef.current.scale.set(s, s, 1);
    if (ringRef.current.material) {
      ringRef.current.material.opacity = (1 - next) * 0.55;
    }
  });

  if (!target) return null;

  return (
    <group position={[target.x, baseY + 0.042, target.z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.11, 0.16, 32]} />
        <meshBasicMaterial color="#2D6A4F" transparent opacity={0.78} />
      </mesh>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.17, 0.22, 32]} />
        <meshBasicMaterial color="#2D6A4F" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

/**
 * Controlador Unificado de Câmera do Digital Twin Realista:
 * - ISO / TOP / SECTOR / FOCUS / ORBIT / FREE (OrbitControls com amortecimento independente de FPS)
 * - FIRST_PERSON (Entrada suave na sala, olhar 360° arrastando o mouse sem prender o cursor,
 *   caminhada WASD/Setas + Point-and-Walk clicando no piso, colisão AABB com passagem pelas portas)
 */
export function CameraController({
  cameraMode = 'ISO',
  selectedMachine = null,
  selectedSector = null,
  sectors = [],
  activeFloor = 'ALL',
  isMultiFloor = false,
  navigationGraph,
  controlsRef,
  boardBounds,
  camScale = 1,
  walkTarget = null,
  onClearWalkTarget,
  onUserOrbit,
  onCurrentRoomChange,
  fpEntryNonce = 0,
}) {
  const { camera, gl } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(0, 0.45, 0));
  const targetCamPos = useRef(new THREE.Vector3(-15.0, 13.4, 15.0));

  // Estado de 1ª Pessoa (refs para 0 re-renders por frame)
  const fpActiveRef = useRef(false);
  const fpInitializedEntryRef = useRef(-1);
  const fpTransitioningRef = useRef(false);
  const fpGoalPos = useRef(new THREE.Vector3());
  const fpGoalQuat = useRef(new THREE.Quaternion());
  const fpYaw = useRef(0);
  const fpPitch = useRef(-0.08);
  const fpTargetYaw = useRef(null);
  const fpTargetPitch = useRef(null);
  const keysRef = useRef(new Set());
  const draggingRef = useRef(false);
  const lastPtrRef = useRef({ x: 0, y: 0 });
  const dragDistanceRef = useRef(0);
  const lastReportedRoomKey = useRef('');
  const lastFocusMachineIdRef = useRef(null);

  const tmpEuler = useMemo(() => new THREE.Euler(0, 0, 0, 'YXZ'), []);
  const tmpForward = useMemo(() => new THREE.Vector3(), []);
  const tmpRight = useMemo(() => new THREE.Vector3(), []);
  const tmpMat = useMemo(() => new THREE.Matrix4(), []);
  const tmpUp = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const [markerTarget, setMarkerTarget] = useState(null);

  useEffect(() => {
    setMarkerTarget(walkTarget);
  }, [walkTarget]);

  // Determina a sala de destino para entrar em 1ª Pessoa
  const resolveEntryPose = () => {
    const entries = navigationGraph?.roomEntries;
    let entry = null;

    if (selectedSector && entries?.has(Number(selectedSector.id))) {
      entry = entries.get(Number(selectedSector.id));
    } else if (selectedMachine?.sector_id && entries?.has(Number(selectedMachine.sector_id))) {
      entry = entries.get(Number(selectedMachine.sector_id));
    } else if (entries && entries.size > 0) {
      entry = entries.values().next().value;
    }

    const fpBaseY = navigationGraph?.baseY || 0;
    if (entry) {
      return {
        pos: new THREE.Vector3(entry.entry[0], entry.entry[1], entry.entry[2]),
        lookAt: new THREE.Vector3(entry.lookAt[0], entry.lookAt[1], entry.lookAt[2]),
        room: {
          type: 'SECTOR',
          sectorId: entry.sectorId,
          name: entry.name,
          floorLevel: entry.floorLevel || navigationGraph?.floorLevel || 1,
        },
        baseY: entry.floorY ?? fpBaseY,
      };
    }

    const cx = boardBounds?.centerX || 0;
    const cz = boardBounds?.centerZ || 0;
    return {
      pos: new THREE.Vector3(cx, fpBaseY + PLAYER_EYE_Y, cz + 2.0),
      lookAt: new THREE.Vector3(cx, fpBaseY + 1.2, cz - 1.0),
      room: {
        type: 'CORRIDOR',
        sectorId: null,
        name:
          (navigationGraph?.floorLevel || 1) > 1
            ? `Corredor ${navigationGraph.floorLevel}º Andar`
            : 'Corredor Central',
        floorLevel: navigationGraph?.floorLevel || 1,
      },
      baseY: fpBaseY,
    };
  };

  // Dispara transição suave ao entrar em FIRST_PERSON ou mudar de sala de entrada
  useEffect(() => {
    const isFp = cameraMode === 'FIRST_PERSON';
    fpActiveRef.current = isFp;

    if (!isFp) {
      keysRef.current.clear();
      fpTargetYaw.current = null;
      fpTargetPitch.current = null;
      if (onClearWalkTarget) onClearWalkTarget();
      if (onCurrentRoomChange && lastReportedRoomKey.current !== '') {
        lastReportedRoomKey.current = '';
        onCurrentRoomChange(null);
      }
      return;
    }

    const sig = `${selectedSector?.id || 'auto'}-${navigationGraph?.floorLevel || 1}-${fpEntryNonce}`;
    if (fpInitializedEntryRef.current === sig) return;
    fpInitializedEntryRef.current = sig;

    const { pos, lookAt, room, baseY } = resolveEntryPose();
    fpGoalPos.current.copy(pos);

    tmpMat.lookAt(pos, lookAt, tmpUp);
    fpGoalQuat.current.setFromRotationMatrix(tmpMat);
    tmpEuler.setFromQuaternion(fpGoalQuat.current, 'YXZ');
    fpYaw.current = tmpEuler.y;
    fpPitch.current = Math.max(MIN_PITCH, Math.min(MAX_PITCH, tmpEuler.x));
    fpTargetYaw.current = null;
    fpTargetPitch.current = null;

    if (prefersReducedMotion()) {
      camera.position.copy(pos);
      camera.quaternion.copy(fpGoalQuat.current);
      camera.fov = 62;
      camera.updateProjectionMatrix();
      fpTransitioningRef.current = false;
    } else {
      // Se veio de fora (acima do forro do andar atual), inicia a aproximação suavemente abaixo do pé-direito
      if (camera.position.y > baseY + 2.65 || camera.position.y < baseY + 0.5) {
        const approachOffset = new THREE.Vector3(0, 0.35, 1.15).applyQuaternion(fpGoalQuat.current);
        camera.position.copy(pos).add(approachOffset);
        camera.position.y = Math.min(baseY + 2.45, Math.max(baseY + 1.55, camera.position.y));
      }
      fpTransitioningRef.current = true;
    }

    const roomKey = `${room.type}:${room.sectorId || ''}:${room.name}`;
    lastReportedRoomKey.current = roomKey;
    if (onCurrentRoomChange) onCurrentRoomChange(room);
  }, [cameraMode, selectedSector?.id, navigationGraph?.floorLevel, fpEntryNonce]);

  // Se o operador clicar em um computador enquanto está em 1ª Pessoa, gira o olhar suavemente para ele
  useEffect(() => {
    if (cameraMode !== 'FIRST_PERSON' || !selectedMachine) {
      lastFocusMachineIdRef.current = selectedMachine?.id || null;
      return;
    }
    if (Number(lastFocusMachineIdRef.current) === Number(selectedMachine.id)) return;
    lastFocusMachineIdRef.current = selectedMachine.id;

    const mx = Number(selectedMachine.pos_x);
    const mz = Number(selectedMachine.pos_z);
    if (!Number.isFinite(mx) || !Number.isFinite(mz)) return;

    const mFloorY = Number(selectedMachine.floor_y ?? navigationGraph?.baseY ?? 0);
    const target = new THREE.Vector3(mx, mFloorY + 1.05, mz);
    const from = fpTransitioningRef.current ? fpGoalPos.current : camera.position;
    if (from.distanceTo(target) < 0.25) return;

    tmpMat.lookAt(from, target, tmpUp);
    const q = new THREE.Quaternion().setFromRotationMatrix(tmpMat);
    tmpEuler.setFromQuaternion(q, 'YXZ');
    fpTargetYaw.current = tmpEuler.y;
    fpTargetPitch.current = Math.max(MIN_PITCH, Math.min(MAX_PITCH, tmpEuler.x));
  }, [cameraMode, selectedMachine?.id, selectedMachine?.pos_x, selectedMachine?.pos_z]);

  // Listeners de teclado (WASD / Setas) e mouse drag-look (sem prender cursor!) em 1ª Pessoa
  useEffect(() => {
    if (cameraMode !== 'FIRST_PERSON') return undefined;

    const domEl = gl.domElement;

    const onKeyDown = (e) => {
      if (isTypingElement(document.activeElement)) return;
      const code = e.code;
      if (
        code === 'KeyW' ||
        code === 'KeyA' ||
        code === 'KeyS' ||
        code === 'KeyD' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight' ||
        code === 'ShiftLeft' ||
        code === 'ShiftRight'
      ) {
        keysRef.current.add(code);
        fpTransitioningRef.current = false;
        fpTargetYaw.current = null;
        fpTargetPitch.current = null;
        if (onClearWalkTarget) onClearWalkTarget();
      }
    };

    const onKeyUp = (e) => {
      keysRef.current.delete(e.code);
    };

    const onBlur = () => {
      keysRef.current.clear();
      draggingRef.current = false;
    };

    const onPointerDown = (e) => {
      if (e.button !== 0) return;
      draggingRef.current = true;
      dragDistanceRef.current = 0;
      lastPtrRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPtrRef.current.x;
      const dy = e.clientY - lastPtrRef.current.y;
      lastPtrRef.current = { x: e.clientX, y: e.clientY };
      dragDistanceRef.current += Math.hypot(dx, dy);

      if (dragDistanceRef.current > 4) {
        fpTransitioningRef.current = false;
        fpTargetYaw.current = null;
        fpTargetPitch.current = null;
        const sensitivity = 0.0042;
        fpYaw.current -= dx * sensitivity;
        fpPitch.current = Math.max(
          MIN_PITCH,
          Math.min(MAX_PITCH, fpPitch.current - dy * sensitivity)
        );
        domEl.style.cursor = 'grabbing';
      }
    };

    const onPointerUp = () => {
      draggingRef.current = false;
      domEl.style.cursor = '';
      // Disponibiliza pequena flag no elemento para ignorar clique-no-piso após arrasto
      domEl.dataset.lastDragDist = String(Math.round(dragDistanceRef.current));
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      keysRef.current.clear();
      draggingRef.current = false;
      domEl.style.cursor = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [cameraMode, gl, onClearWalkTarget]);

  useFrame((_, delta) => {
    const dt = Math.min(delta || 0.016, 0.08);
    const alpha = 1 - Math.exp(-5.8 * dt);

    if (cameraMode === 'FIRST_PERSON') {
      // 1. Transição suave de FOV 34° -> 62° (grande-angular arquitetônica natural ~30mm)
      if (Math.abs(camera.fov - 62) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, 62, alpha);
        camera.updateProjectionMatrix();
      }

      // 2. Voo suave de entrada até o ponto interno da sala
      if (fpTransitioningRef.current) {
        camera.position.lerp(fpGoalPos.current, alpha * 1.15);
        camera.quaternion.slerp(fpGoalQuat.current, alpha * 1.15);
        if (camera.position.distanceTo(fpGoalPos.current) < 0.06) {
          camera.position.copy(fpGoalPos.current);
          camera.quaternion.copy(fpGoalQuat.current);
          fpTransitioningRef.current = false;
        }
        return;
      }

      // 3. Giro suave para estação selecionada (se houver)
      if (fpTargetYaw.current !== null && fpTargetPitch.current !== null) {
        let diffYaw = fpTargetYaw.current - fpYaw.current;
        while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
        while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
        fpYaw.current += diffYaw * alpha;
        fpPitch.current = THREE.MathUtils.lerp(fpPitch.current, fpTargetPitch.current, alpha);
        if (Math.abs(diffYaw) < 0.015 && Math.abs(fpPitch.current - fpTargetPitch.current) < 0.015) {
          fpTargetYaw.current = null;
          fpTargetPitch.current = null;
        }
      }

      // 4. Aplica rotação Yaw/Pitch (YXZ — horizonte sempre nivelado)
      tmpEuler.set(fpPitch.current, fpYaw.current, 0, 'YXZ');
      camera.quaternion.setFromEuler(tmpEuler);

      // 5. Movimentação WASD / Setas ou Point-and-Walk com colisão AABB
      const keys = keysRef.current;
      let moveForward = 0;
      let moveRight = 0;
      if (keys.has('KeyW') || keys.has('ArrowUp')) moveForward += 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) moveForward -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) moveRight += 1;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) moveRight -= 1;

      const colliders = navigationGraph?.wallColliders || [];
      const bounds = navigationGraph?.walkBounds || { minX: -9, maxX: 9, minZ: -6, maxZ: 6 };

      let nextX = camera.position.x;
      let nextZ = camera.position.z;

      if (moveForward !== 0 || moveRight !== 0) {
        tmpForward.set(-Math.sin(fpYaw.current), 0, -Math.cos(fpYaw.current));
        tmpRight.set(Math.cos(fpYaw.current), 0, -Math.sin(fpYaw.current));
        const speed = keys.has('ShiftLeft') || keys.has('ShiftRight') ? SPRINT_SPEED : WALK_SPEED;
        const len = Math.hypot(moveForward, moveRight) || 1;
        const step = (speed * dt) / len;
        nextX += (tmpForward.x * moveForward + tmpRight.x * moveRight) * step;
        nextZ += (tmpForward.z * moveForward + tmpRight.z * moveRight) * step;
      } else if (walkTarget) {
        const dx = walkTarget.x - camera.position.x;
        const dz = walkTarget.z - camera.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.14) {
          if (onClearWalkTarget) onClearWalkTarget();
        } else {
          const step = Math.min(dist, WALK_SPEED * 1.15 * dt);
          nextX += (dx / dist) * step;
          nextZ += (dz / dist) * step;
        }
      }

      const fpEyeY = (navigationGraph?.baseY || 0) + PLAYER_EYE_Y;

      if (nextX !== camera.position.x || nextZ !== camera.position.z) {
        const resolved = resolveSlideCollision(
          camera.position.x,
          camera.position.z,
          nextX,
          nextZ,
          colliders,
          bounds
        );
        camera.position.set(resolved.x, fpEyeY, resolved.z);

        // Se o ponto clicado ficou bloqueado por parede, limpa target para não ficar "empurrando"
        if (
          walkTarget &&
          Math.hypot(resolved.x - camera.position.x, resolved.z - camera.position.z) < 0.001 &&
          Math.hypot(nextX - resolved.x, nextZ - resolved.z) > 0.02
        ) {
          if (onClearWalkTarget) onClearWalkTarget();
        }
      } else {
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, fpEyeY, alpha);
      }

      // 6. Atualiza sala atual no pavimento ativo (sem re-render desnecessário)
      if (onCurrentRoomChange) {
        const room = resolveRoomAtPosition(
          camera.position.x,
          camera.position.z,
          sectors,
          navigationGraph?.corridorBands || [],
          navigationGraph?.floorLevel || 1
        );
        const key = `${room.type}:${room.sectorId || ''}:${room.name}`;
        if (key !== lastReportedRoomKey.current) {
          lastReportedRoomKey.current = key;
          onCurrentRoomChange(room);
        }
      }
      return;
    }

    // =========================================================================
    // MODOS EXTERNOS (ISO / TOP / SECTOR / FOCUS / ORBIT / FREE)
    // =========================================================================
    if (Math.abs(camera.fov - 34) > 0.05) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, 34, alpha);
      camera.updateProjectionMatrix();
    }

    const cx = boardBounds?.centerX || 0;
    const cz = boardBounds?.centerZ || 0;
    const scale = boardBounds?.scale || 1;
    const viewFloorY =
      activeFloor !== 'ALL' ? getFloorElevation(activeFloor) : isMultiFloor ? 1.65 : 0;

    if (cameraMode === 'FOCUS' && selectedMachine) {
      const posX = Number(selectedMachine.pos_x || 0);
      const posZ = Number(selectedMachine.pos_z || 0);
      const fy = Number(selectedMachine.floor_y ?? 0);
      targetLookAt.current.set(posX, fy + 0.82, posZ);
      targetCamPos.current.set(posX - 3.6, fy + 3.6, posZ + 3.6);
    } else if (cameraMode === 'SECTOR' && selectedSector) {
      const secX = Number(selectedSector.bounds_x || 0);
      const secZ = Number(selectedSector.bounds_z || 0);
      const fy = getFloorElevation(getSectorFloorLevel(selectedSector));
      targetLookAt.current.set(secX, fy + 0.72, secZ);
      targetCamPos.current.set(secX - 5.4, fy + 6.2, secZ + 5.4);
    } else if (cameraMode === 'TOP') {
      targetLookAt.current.set(cx, viewFloorY, cz);
      targetCamPos.current.set(cx, viewFloorY + 22.0 * scale, cz + 0.01);
    } else if (cameraMode === 'ORBIT') {
      const time = Date.now() * 0.00035;
      const radius = (isMultiFloor && activeFloor === 'ALL' ? 19.8 : 17.5) * scale;
      targetLookAt.current.set(cx, viewFloorY + 0.5, cz);
      targetCamPos.current.set(
        cx + Math.cos(time) * radius,
        viewFloorY + 12.6 * Math.min(1.6, scale),
        cz + Math.sin(time) * radius
      );
    } else if (isMultiFloor && activeFloor === 'ALL') {
      // Enquadramento arquitetônico amplo do prédio completo (2 andares + fachada + elevador/escada)
      targetLookAt.current.set(cx + 1.2, 2.15, cz + 0.3);
      targetCamPos.current.set(
        cx - 21.8 * scale * camScale,
        16.4 * Math.min(1.65, scale) * camScale,
        cz + 22.8 * scale * camScale
      );
    } else if (isMultiFloor) {
      // Andar isolado em edifício amplo (21m+) — enquadra todas as 4 salas + núcleo vertical entre os painéis
      targetLookAt.current.set(cx + 0.9, viewFloorY + 0.55, cz + 0.2);
      targetCamPos.current.set(
        cx - 18.6 * scale * camScale,
        viewFloorY + 15.2 * Math.min(1.65, scale) * camScale,
        cz + 18.6 * scale * camScale
      );
    } else {
      targetLookAt.current.set(cx, viewFloorY + 0.45, cz);
      targetCamPos.current.set(
        cx - 15.0 * scale * camScale,
        viewFloorY + 13.4 * Math.min(1.65, scale) * camScale,
        cz + 15.0 * scale * camScale
      );
    }

    if (cameraMode !== 'FREE') {
      camera.position.lerp(targetCamPos.current, alpha);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(targetLookAt.current, alpha);
        controlsRef.current.update();
      }
    }
  });

  return (
    <>
      {cameraMode !== 'FIRST_PERSON' && (
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enablePan
          enableZoom
          enableDamping
          dampingFactor={0.06}
          onStart={() => {
            if (onUserOrbit) onUserOrbit();
          }}
          maxPolarAngle={Math.PI / 2.12}
          minDistance={3.2}
          maxDistance={Math.max(38, Math.round(38 * (boardBounds?.scale || 1)))}
        />
      )}
      {cameraMode === 'FIRST_PERSON' && (
        <WalkTargetMarker target={markerTarget} baseY={navigationGraph?.baseY || 0} />
      )}
    </>
  );
}
