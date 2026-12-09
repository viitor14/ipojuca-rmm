import React, { useMemo, useEffect } from 'react';
import * as THREE from 'three';
import {
  MESSAGE_ACCENT,
  SELECTION_ACCENT,
  deriveMachineOperationalState,
  resolveMachineChassis,
} from '../../utils/machineState';
import { useArchVizModel } from '../twin/assetLoader';

/**
 * Filete arquitetonico discreto sob a base do monitor para selecao ou desvio operacional.
 * Substitui a antiga moldura aramada estilo CAD/videogame, preservando leitura limpa
 * de mesas saudaveis (ONLINE) tanto na visao isometrica quanto em 1ª Pessoa.
 */
function DiscreetDeskIndicator({ isSelected, isDimmed, visualKey, hasPendingMessages }) {
  if (isDimmed && !isSelected) return null;

  let color = null;
  if (isSelected) {
    color = SELECTION_ACCENT;
  } else if (visualKey === 'CRITICAL') {
    color = '#DC2626';
  } else if (visualKey === 'OFFLINE_24H') {
    color = '#EA580C';
  } else if (visualKey === 'WARNING') {
    color = '#D97706';
  } else if (hasPendingMessages) {
    color = MESSAGE_ACCENT;
  }

  if (!color) return null;

  return (
    <group position={[-0.06, 0.003, -0.02]}>
      {/* Filete slim frontal discreto sobre o deskmat */}
      <mesh position={[0, 0, 0.145]}>
        <boxGeometry args={[0.52, 0.005, 0.018]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isSelected ? 0.65 : 0.85}
          roughness={0.3}
        />
      </mesh>
      {/* Halo sutil sob a base do monitor apenas quando selecionado ou critico */}
      {(isSelected || visualKey === 'CRITICAL') && (
        <mesh position={[0, -0.001, -0.065]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.145, 0.168, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.72} />
        </mesh>
      )}
    </group>
  );
}

/**
 * Textura de tela realista em Canvas com 3 estados reais:
 *  - 'ONLINE': area de trabalho clinica limpa e sobria (zero neon)
 *  - 'IDLE': tela de descanso escurecida suave (estacao ociosa)
 *  - 'OFFLINE': vidro escuro desligado com reflexo fisico do IBL
 */
function createDesktopScreenTexture(mode) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext('2d');

  if (mode === 'OFFLINE') {
    const grad = ctx.createLinearGradient(0, 0, 512, 288);
    grad.addColorStop(0, '#0C1015');
    grad.addColorStop(1, '#07090C');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 288);
  } else if (mode === 'IDLE') {
    const grad = ctx.createLinearGradient(0, 0, 512, 288);
    grad.addColorStop(0, '#141B24');
    grad.addColorStop(1, '#0D131A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 288);
    ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
    ctx.font = '600 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('14:30', 256, 146);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.font = '500 13px sans-serif';
    ctx.fillText('Estação em espera', 256, 174);
  } else {
    // ONLINE: interface institucional clara de prontuario/saude sobria
    const bg = ctx.createLinearGradient(0, 0, 512, 288);
    bg.addColorStop(0, '#E8EFEA');
    bg.addColorStop(1, '#D7E3DC');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 288);

    // Janela principal de sistema clinico
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#C8D3CD';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(26, 24, 460, 224, 8);
    else ctx.rect(26, 24, 460, 224);
    ctx.fill();
    ctx.stroke();

    // Cabecalho institucional verde-floresta
    ctx.fillStyle = '#2D6A4F';
    ctx.fillRect(26, 24, 460, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(42, 34, 96, 8);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(410, 34, 60, 8);

    // Sidebar + cards limpos de prontuario
    ctx.fillStyle = '#F4F6F4';
    ctx.fillRect(28, 52, 92, 194);
    ctx.fillStyle = '#CBD5CF';
    ctx.fillRect(40, 68, 64, 7);
    ctx.fillRect(40, 86, 56, 7);
    ctx.fillRect(40, 104, 68, 7);
    ctx.fillRect(40, 122, 50, 7);

    // Area de conteudo com linhas de dados
    ctx.fillStyle = '#F8FAF8';
    ctx.fillRect(136, 68, 334, 68);
    ctx.fillStyle = '#2D6A4F';
    ctx.fillRect(150, 82, 110, 8);
    ctx.fillStyle = '#94A39B';
    ctx.fillRect(150, 98, 240, 6);
    ctx.fillRect(150, 112, 190, 6);

    ctx.fillStyle = '#F8FAF8';
    ctx.fillRect(136, 150, 160, 82);
    ctx.fillRect(310, 150, 160, 82);
    ctx.fillStyle = '#52796F';
    ctx.fillRect(152, 192, 20, 28);
    ctx.fillRect(182, 178, 20, 42);
    ctx.fillRect(212, 186, 20, 34);
    ctx.fillRect(242, 170, 20, 50);

    ctx.fillStyle = '#94A39B';
    ctx.fillRect(326, 168, 116, 7);
    ctx.fillRect(326, 184, 100, 6);
    ctx.fillRect(326, 198, 126, 6);
    ctx.fillRect(326, 212, 84, 6);

    // Barra de tarefas Windows 11 sobria
    ctx.fillStyle = '#1E2420';
    ctx.fillRect(0, 260, 512, 28);
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(228, 267, 14, 14);
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(250, 268, 12, 12);
    ctx.fillRect(270, 268, 12, 12);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

const _screenTexCache = {};
function getCachedScreenTexture(mode) {
  if (!_screenTexCache[mode]) {
    _screenTexCache[mode] = createDesktopScreenTexture(mode);
  }
  return _screenTexCache[mode];
}

const WORKSTATION_DYNAMIC_MESHES = ['ScreenDisplay', 'StatusLed', 'ActivityLed'];

/**
 * ESTACAO DE TRABALHO ARCHVIZ v2 (workstation_pc_v2.glb — Draco + PBR CC0, <= 4 meshes).
 * Preserva 100% do contrato RMM: ScreenDisplay, StatusLed, ActivityLed + clique/hover.
 */
export const WorkstationModel = React.memo(function WorkstationModel({
  machine,
  isSelected = false,
  isDimmed = false,
  qualityMode = 'HIGH',
  onSelect,
  onHoverChange,
  nowTimestamp,
  position = [0, 0.816, 0],
  rotation = [0, 0, 0],
}) {
  const anisotropy = qualityMode === 'HIGH' ? 8 : qualityMode === 'BALANCED' ? 4 : 2;
  const chassisType = resolveMachineChassis(machine);
  const isLaptop = chassisType === 'LAPTOP';
  const modelInstance = useArchVizModel(isLaptop ? 'workstation_laptop' : 'workstation_pc', {
    cloneMaterialNames: WORKSTATION_DYNAMIC_MESHES,
    anisotropy,
    castShadow: qualityMode !== 'FAST',
  });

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

  const { visual, isOffline, isOnlineIdle, visualKey, pendingMessages } = opState;
  const screenMode = isOffline ? 'OFFLINE' : isOnlineIdle ? 'IDLE' : 'ONLINE';
  const screenTexture = useMemo(() => getCachedScreenTexture(screenMode), [screenMode]);

  useEffect(() => {
    const effectiveDim = isDimmed && !isSelected;
    modelInstance.traverse((child) => {
      if (child.name === 'ScreenDisplay' && child.material) {
        child.material.map = screenTexture;
        child.material.emissiveMap = screenTexture;
        child.material.color.set(effectiveDim ? '#94A3B8' : '#FFFFFF');
        child.material.emissive.set(isOffline ? '#000000' : '#FFFFFF');
        child.material.emissiveIntensity = isOffline
          ? 0.0
          : effectiveDim
            ? 0.05
            : isOnlineIdle
              ? 0.14
              : 0.28;
        child.material.roughness = isOffline ? 0.12 : 0.22;
        child.material.metalness = isOffline ? 0.12 : 0.04;
        child.material.needsUpdate = true;
      }
      if (child.name === 'StatusLed' && child.material) {
        const ledColor = isOnlineIdle && !isOffline ? '#64748B' : visual.beacon;
        child.material.color.set(effectiveDim ? '#94A3B8' : ledColor);
        if ('emissive' in child.material) {
          child.material.emissive.set(effectiveDim ? '#000000' : ledColor);
          child.material.emissiveIntensity = isOffline || effectiveDim ? 0.0 : visual.emissive;
        }
        child.material.needsUpdate = true;
      }
      if (child.name === 'ActivityLed' && child.material) {
        child.material.color.set(isOffline || effectiveDim ? '#374151' : visual.beacon);
        if ('emissive' in child.material) {
          child.material.emissive.set(effectiveDim ? '#000000' : visual.beacon);
          child.material.emissiveIntensity =
            isOffline || effectiveDim ? 0.0 : visual.emissive * 0.8;
        }
        child.material.needsUpdate = true;
      }
    });
  }, [modelInstance, screenTexture, isOffline, isOnlineIdle, visual, isDimmed, isSelected]);

  return (
    <group position={position} rotation={rotation}>
      <DiscreetDeskIndicator
        isSelected={isSelected}
        isDimmed={isDimmed}
        visualKey={visualKey}
        hasPendingMessages={pendingMessages > 0}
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

/**
 * MODELO PROCEDURAL DE FALLBACK (Preservado para contingencia de carregamento)
 */
export function FallbackWorkstationModel({
  machine,
  isSelected = false,
  isDimmed = false,
  onSelect,
  onHoverChange,
  nowTimestamp,
  position = [0, 0.816, 0],
  rotation = [0, 0, 0],
}) {
  const opState = useMemo(
    () => deriveMachineOperationalState(machine, nowTimestamp),
    [machine, nowTimestamp]
  );
  const isLaptop = resolveMachineChassis(machine) === 'LAPTOP';

  return (
    <group position={position} rotation={rotation}>
      <DiscreetDeskIndicator
        isSelected={isSelected}
        isDimmed={isDimmed}
        visualKey={opState.visualKey}
        hasPendingMessages={opState.pendingMessages > 0}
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
        {isLaptop ? (
          <>
            <mesh position={[-0.05, 0.014, -0.095]} castShadow receiveShadow>
              <boxGeometry args={[0.4, 0.016, 0.265]} />
              <meshStandardMaterial color="#B8C0C8" roughness={0.35} metalness={0.6} />
            </mesh>
            <mesh position={[-0.05, 0.14, 0.072]} rotation={[-0.31, 0, 0]} castShadow>
              <boxGeometry args={[0.4, 0.255, 0.01]} />
              <meshStandardMaterial color="#94A3B8" roughness={0.35} metalness={0.6} />
            </mesh>
          </>
        ) : (
          <>
            <mesh position={[-0.06, 0.24, -0.05]} castShadow>
              <boxGeometry args={[0.54, 0.32, 0.022]} />
              <meshStandardMaterial color="#1E232A" roughness={0.5} />
            </mesh>
            <mesh position={[0.35, 0.18, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.16, 0.35, 0.36]} />
              <meshStandardMaterial color="#1E232A" roughness={0.48} />
            </mesh>
          </>
        )}
      </group>
    </group>
  );
}
