import React, { useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import {
  MESSAGE_ACCENT,
  SELECTION_ACCENT,
  deriveMachineOperationalState,
} from '../../utils/machineState';

const _sharedFrameBoxGeometry = new THREE.BoxGeometry(1.44, 0.008, 0.72);

/** Moldura CAD de seleção (azul) ou alerta operacional (sem confundir seleção com saúde) */
function StatusPerimeterFrame({ isSelected, isDimmed, visualKey, hasPendingMessages }) {
  if (isDimmed && !isSelected) return null;

  let frameColor = null;
  let bracketColor = null;

  if (isSelected) {
    frameColor = SELECTION_ACCENT;
    bracketColor = '#60A5FA';
  } else if (visualKey === 'CRITICAL') {
    frameColor = '#C81E1E';
    bracketColor = '#DC2626';
  } else if (visualKey === 'OFFLINE_24H') {
    frameColor = '#EA580C';
    bracketColor = '#C2410C';
  } else if (visualKey === 'WARNING') {
    frameColor = '#B45309';
    bracketColor = '#D97706';
  } else if (hasPendingMessages) {
    frameColor = MESSAGE_ACCENT;
    bracketColor = '#14B8A6';
  }

  if (!frameColor) return null;

  return (
    <group position={[0, 0.004, 0]}>
      <lineSegments>
        <edgesGeometry args={[_sharedFrameBoxGeometry]} />
        <lineBasicMaterial color={frameColor} linewidth={2} />
      </lineSegments>
      {[-0.72, 0.72].map((cx) =>
        [-0.36, 0.36].map((cz) => (
          <mesh key={`bracket-${cx}-${cz}`} position={[cx, 0.006, cz]}>
            <boxGeometry args={[0.055, 0.01, 0.055]} />
            <meshBasicMaterial color={bracketColor} />
          </mesh>
        ))
      )}
    </group>
  );
}

/** Friso luminoso discreto centralizado no topo do gabinete (visível em 360°) */
function StatusBeacon3D({ visual, isOffline, isDimmed }) {
  const emissiveIntensity = isOffline || isDimmed ? 0.0 : visual.emissive;
  return (
    <group>
      <mesh position={[0.36, 0.404, 0.0]}>
        <boxGeometry args={[0.042, 0.006, 0.26]} />
        <meshStandardMaterial
          color={isDimmed ? '#94A3B8' : visual.beacon}
          emissive={isDimmed ? '#000000' : visual.beacon}
          emissiveIntensity={emissiveIntensity}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

/**
 * Gera textura de tela realista de SO profissional em Canvas (evita telas monocromáticas neon)
 */
function createDesktopScreenTexture(isOffline) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext('2d');

  if (isOffline) {
    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, 0, 512, 288);
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(256, 144, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.stroke();
  } else {
    const grad = ctx.createLinearGradient(0, 0, 512, 288);
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(0.5, '#1E293B');
    grad.addColorStop(1, '#0B1329');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 288);

    ctx.fillStyle = 'rgba(59, 130, 246, 0.08)';
    ctx.beginPath();
    ctx.moveTo(0, 240);
    ctx.bezierCurveTo(160, 120, 320, 280, 512, 140);
    ctx.lineTo(512, 288);
    ctx.lineTo(0, 288);
    ctx.fill();

    ctx.fillStyle = '#1E2430';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(40, 36, 260, 160, 6);
    } else {
      ctx.rect(40, 36, 260, 160);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#262F40';
    ctx.fillRect(40, 36, 260, 24);

    ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(54, 48, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(66, 48, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#10B981'; ctx.beginPath(); ctx.arc(78, 48, 3.5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#475569';
    ctx.fillRect(56, 74, 110, 6);
    ctx.fillRect(56, 88, 190, 5);
    ctx.fillRect(56, 100, 170, 5);
    ctx.fillRect(56, 112, 140, 5);

    ctx.fillStyle = '#1E2430';
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(320, 48, 150, 136, 6);
    } else {
      ctx.rect(320, 48, 150, 136);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#262F40';
    ctx.fillRect(320, 48, 150, 22);

    ctx.fillStyle = '#3B82F6'; ctx.fillRect(340, 120, 16, 40);
    ctx.fillStyle = '#10B981'; ctx.fillRect(368, 100, 16, 60);
    ctx.fillStyle = '#6366F1'; ctx.fillRect(396, 112, 16, 48);

    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, 256, 512, 32);
    ctx.fillStyle = '#3B82F6';
    ctx.fillRect(16, 263, 16, 16);
    ctx.fillStyle = '#475569';
    ctx.fillRect(40, 266, 12, 12);
    ctx.fillRect(58, 266, 12, 12);
    ctx.fillRect(76, 266, 12, 12);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '11px sans-serif';
    ctx.fillText('12:00', 466, 276);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

// Cache estático de texturas de tela para evitar memory leak de CanvasTexture no WebGL
let _desktopTextureOnline = null;
let _desktopTextureOffline = null;

function getCachedDesktopTexture(isOffline) {
  if (isOffline) {
    if (!_desktopTextureOffline) {
      _desktopTextureOffline = createDesktopScreenTexture(true);
    }
    return _desktopTextureOffline;
  }
  if (!_desktopTextureOnline) {
    _desktopTextureOnline = createDesktopScreenTexture(false);
  }
  return _desktopTextureOnline;
}

/**
 * MODELO PROFISSIONAL GLB DO BLENDER — ESTAÇÃO DE TRABALHO RMM
 * Sub-nós dinâmicos: ScreenDisplay, StatusLed, ActivityLed.
 * As etiquetas flutuantes agora são renderizadas pela camada unificada TwinOperationalOverlay
 * (sem portais Drei <Html>, evitando sobreposição e overhead em GPUs modestas).
 */
export const WorkstationModel = React.memo(function WorkstationModel({
  machine,
  isSelected = false,
  isDimmed = false,
  onSelect,
  onHoverChange,
  nowTimestamp,
  position = [0, 0.76, 0],
  rotation = [0, 0, 0],
}) {
  const { scene } = useGLTF('/models/refined/workstation_pc.glb?v=48b');

  const opState = useMemo(
    () => deriveMachineOperationalState(machine, nowTimestamp),
    [
      machine.health_status,
      machine.last_seen_at,
      machine.idle_seconds,
      machine.agent_version,
      machine.pending_messages_count,
      nowTimestamp,
    ]
  );

  const { visual, isOffline, visualKey, pendingMessages } = opState;
  const screenTexture = useMemo(() => getCachedDesktopTexture(isOffline), [isOffline]);

  const modelInstance = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          child.material = child.material.clone();
        }
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    const effectiveDim = isDimmed && !isSelected;
    modelInstance.traverse((child) => {
      if (child.name === 'ScreenDisplay' && child.material) {
        child.material.map = screenTexture;
        child.material.emissiveMap = screenTexture;
        child.material.color.set(effectiveDim ? '#A0AEC0' : '#FFFFFF');
        child.material.emissive.set(isOffline ? '#000000' : '#FFFFFF');
        child.material.emissiveIntensity = isOffline ? 0.0 : effectiveDim ? 0.05 : 0.22;
        child.material.roughness = 0.25;
        child.material.needsUpdate = true;
      }
      if (child.name === 'StatusLed' && child.material) {
        child.material.color.set(effectiveDim ? '#94A3B8' : visual.beacon);
        if ('emissive' in child.material) {
          child.material.emissive.set(effectiveDim ? '#000000' : visual.beacon);
          child.material.emissiveIntensity = isOffline || effectiveDim ? 0.0 : visual.emissive;
        }
        child.material.needsUpdate = true;
      }
      if (child.name === 'ActivityLed' && child.material) {
        child.material.color.set(isOffline || effectiveDim ? '#374151' : visual.beacon);
        if ('emissive' in child.material) {
          child.material.emissive.set(isOffline || effectiveDim ? '#000000' : visual.beacon);
          child.material.emissiveIntensity =
            isOffline || effectiveDim ? 0.0 : visual.emissive * 0.85;
        }
        child.material.needsUpdate = true;
      }
    });
  }, [modelInstance, screenTexture, isOffline, visual, isDimmed, isSelected]);

  return (
    <group position={position} rotation={rotation}>
      <StatusPerimeterFrame
        isSelected={isSelected}
        isDimmed={isDimmed}
        visualKey={visualKey}
        hasPendingMessages={pendingMessages > 0}
      />

      <StatusBeacon3D
        visual={visual}
        isOffline={isOffline}
        isDimmed={isDimmed && !isSelected}
      />

      <primitive
        object={modelInstance}
        onClick={(e) => {
          e.stopPropagation();
          if (onSelect) onSelect(machine);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (onHoverChange) onHoverChange(machine.id);
        }}
        onPointerOut={() => {
          if (onHoverChange) onHoverChange(null);
        }}
      />
    </group>
  );
});

useGLTF.preload('/models/refined/workstation_pc.glb?v=48b');

/**
 * MODELO PROCEDURAL DE FALLBACK (Preservado para contingência de carregamento)
 */
export function FallbackWorkstationModel({
  machine,
  isSelected = false,
  isDimmed = false,
  onSelect,
  onHoverChange,
  nowTimestamp,
  position = [0, 0.76, 0],
  rotation = [0, 0, 0],
}) {
  const opState = useMemo(
    () => deriveMachineOperationalState(machine, nowTimestamp),
    [machine, nowTimestamp]
  );

  return (
    <group position={position} rotation={rotation}>
      <StatusPerimeterFrame
        isSelected={isSelected}
        isDimmed={isDimmed}
        visualKey={opState.visualKey}
        hasPendingMessages={opState.pendingMessages > 0}
      />
      <StatusBeacon3D
        visual={opState.visual}
        isOffline={opState.isOffline}
        isDimmed={isDimmed && !isSelected}
      />
      <group
        onClick={(e) => {
          e.stopPropagation();
          if (onSelect) onSelect(machine);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (onHoverChange) onHoverChange(machine.id);
        }}
        onPointerOut={() => {
          if (onHoverChange) onHoverChange(null);
        }}
      >
        <mesh position={[0, 0.22, -0.08]} castShadow>
          <boxGeometry args={[0.54, 0.32, 0.024]} />
          <meshStandardMaterial color="#1E232A" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.22, -0.066]}>
          <boxGeometry args={[0.49, 0.27, 0.005]} />
          <meshStandardMaterial color="#1E293B" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.06, -0.08]}>
          <cylinderGeometry args={[0.016, 0.016, 0.12, 12]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.01, -0.08]}>
          <boxGeometry args={[0.22, 0.015, 0.16]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0.42, 0.18, -0.06]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 0.36, 0.36]} />
          <meshStandardMaterial color="#1E232A" roughness={0.5} />
        </mesh>
        <mesh position={[-0.04, 0.01, 0.14]}>
          <boxGeometry args={[0.38, 0.015, 0.13]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0.22, 0.015, 0.14]}>
          <boxGeometry args={[0.06, 0.02, 0.1]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
      </group>
    </group>
  );
}
