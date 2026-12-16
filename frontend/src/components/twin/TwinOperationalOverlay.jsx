import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../../styles/theme';
import {
  IconAlertOctagon,
  IconAlertTriangle,
  IconCheckCircle,
  IconClock,
  IconMessage,
  IconMoon,
  IconPower,
} from '../Icons';
import {
  IDLE_ACCENT,
  MESSAGE_ACCENT,
  SELECTION_ACCENT,
  abbreviateHostname,
  deriveMachineOperationalState,
} from '../../utils/machineState';

const OverlayLayer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 4;
  user-select: none;
`;

const SectorAnchorWrap = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  will-change: transform, opacity;
  pointer-events: none;
  z-index: 8;
  opacity: 0;
`;

/* Legenda arquitetônica de planta baixa (tasteskill: sentence case, sem caixa aninhada,
   clicável para selecionar sala e duplo-clique para entrar em 1ª Pessoa) */
const SectorPlate = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: ${({ $compact }) => ($compact ? '1px 6px' : '2px 7px 2px 6px')};
  border-radius: 4px;
  background: ${({ $selected }) =>
    $selected ? 'rgba(232, 243, 237, 0.96)' : 'rgba(248, 249, 247, 0.94)'};
  border: 1px solid
    ${({ $selected }) => ($selected ? 'rgba(45, 106, 79, 0.44)' : 'rgba(30, 36, 32, 0.12)')};
  color: ${({ $selected }) => ($selected ? '#1B4332' : '#34403A')};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: ${({ $compact }) => ($compact ? '0.6rem' : '0.66rem')};
  font-weight: 600;
  letter-spacing: -0.005em;
  line-height: 1.25;
  white-space: nowrap;
  transform: translate(-50%, -100%);
  pointer-events: auto;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

  &:hover {
    background: rgba(232, 243, 237, 0.98);
    border-color: rgba(45, 106, 79, 0.52);
    color: #1b4332;
  }

  &:focus-visible {
    outline: 2px solid #2d6a4f;
    outline-offset: 2px;
  }

  .sec-tick {
    width: 2.5px;
    height: 9px;
    border-radius: 2px;
    background: ${({ $selected }) => ($selected ? '#2D6A4F' : 'rgba(45, 106, 79, 0.45)')};
    flex-shrink: 0;
  }

  .sec-count {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.6rem;
    font-weight: 600;
    color: ${({ $selected }) => ($selected ? '#2D6A4F' : '#5B655F')};
  }
`;

const MachineAnchorWrap = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  will-change: transform, opacity;
  pointer-events: none;
  opacity: 0;
`;

const ConnectorStem = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  width: 1px;
  background: rgba(51, 65, 85, 0.34);
  transform-origin: top center;
  pointer-events: none;
  opacity: 0;
`;

const MachineLabelShell = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  transform: translate(-50%, -100%);
  pointer-events: auto;
`;

const MachineBadgeBtn = styled.button`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  padding: ${({ $compact, $quiet, $hasStripe }) =>
    $compact
      ? '3px 5px'
      : $quiet
        ? '2px 7px'
        : $hasStripe
          ? '3px 8px 3px 6px'
          : '3px 8px'};
  border-radius: ${({ $compact }) => ($compact ? '999px' : '6px')};
  background: ${({ $bg }) => $bg};
  border: ${({ $isSelected, $border }) =>
    $isSelected ? `1.6px solid ${SELECTION_ACCENT}` : `1px solid ${$border}`};
  border-left: ${({ $isSelected, $hasStripe, $accent, $border }) =>
    $isSelected
      ? `1.6px solid ${SELECTION_ACCENT}`
      : $hasStripe
        ? `3px solid ${$accent}`
        : `1px solid ${$border}`};
  box-shadow: ${({ $isSelected, $quiet, $hasStripe }) =>
    $isSelected
      ? `0 0 0 2px rgba(37, 99, 235, 0.16), 0 4px 12px rgba(15, 23, 42, 0.11)`
      : $hasStripe
        ? '0 2px 7px rgba(15, 23, 42, 0.09)'
        : $quiet
          ? '0 1px 3px rgba(30, 36, 32, 0.06)'
          : '0 2px 6px rgba(15, 23, 42, 0.08)'};
  color: #1e2420;
  font-family: ${({ theme }) => theme.fonts.sans};
  cursor: pointer;
  white-space: nowrap;
  text-align: left;
  transition: box-shadow 140ms ease, border-color 140ms ease, background 140ms ease;

  &:hover {
    background: rgba(255, 255, 255, 0.98);
    border-color: ${({ $isSelected, $accent }) => ($isSelected ? SELECTION_ACCENT : $accent)};
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.12);
  }

  .ml-row {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    line-height: 1.2;
  }

  .ml-ico {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({ $accent, $isOnlineIdle, $isQuietNormal }) =>
      $isOnlineIdle && $isQuietNormal ? IDLE_ACCENT : $accent};
    flex-shrink: 0;
  }

  .ml-host {
    font-size: ${({ $quiet }) => ($quiet ? '0.65rem' : '0.67rem')};
    font-weight: ${({ $quiet }) => ($quiet ? 600 : 700)};
    color: ${({ $isOffline, $isOnlineIdle, $isQuietNormal }) =>
      $isOffline ? '#475569' : $isOnlineIdle && $isQuietNormal ? '#3D4843' : '#1E2420'};
    letter-spacing: -0.01em;
    max-width: 152px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ml-inline-stat {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.58rem;
    font-weight: 700;
    color: ${({ $text }) => $text};
    letter-spacing: 0.01em;
  }

  /* Texto semântico direto — sem pílula aninhada dentro do cartão (tasteskill: max 2 levels) */
  .ml-status-row {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding-left: 15px;
    line-height: 1.15;
  }

  .ml-status {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.58rem;
    font-weight: 700;
    letter-spacing: 0.025em;
    color: ${({ $text }) => $text};
  }

  .ml-idle-inline {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.56rem;
    font-weight: 600;
    color: ${IDLE_ACCENT};
  }

  .ml-meta {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.57rem;
    color: #5b655f;
    padding-top: 2px;
    margin-top: 1px;
    border-top: 1px solid rgba(30, 36, 32, 0.08);
    width: 100%;
  }

  .ml-compact-tag {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.57rem;
    font-weight: 700;
    color: ${({ $text }) => $text};
  }
`;

const MessageBadgeBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: ${({ $compact }) => ($compact ? '20px' : '21px')};
  padding: ${({ $compact }) => ($compact ? '0 5px' : '0 6px')};
  border-radius: 999px;
  border: 1px solid rgba(15, 118, 110, 0.42);
  background: #f0fdfa;
  color: ${MESSAGE_ACCENT};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.6rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 1px 4px rgba(15, 118, 110, 0.14);
  white-space: nowrap;
  transition: background 140ms ease, transform 90ms ease;

  &:hover {
    background: #ccfbf1;
    transform: translateY(-1px);
  }
`;

function StatusMicroIcon({ visualKey, isOnlineIdle, size = 10 }) {
  if (visualKey === 'CRITICAL') return <IconAlertOctagon size={size} strokeWidth={2.1} />;
  if (visualKey === 'WARNING') return <IconAlertTriangle size={size} strokeWidth={2.1} />;
  if (visualKey === 'OFFLINE_24H') return <IconClock size={size} strokeWidth={2.1} />;
  if (visualKey === 'OFFLINE') return <IconPower size={size} strokeWidth={2} />;
  if (isOnlineIdle) return <IconMoon size={size} strokeWidth={2} />;
  return <IconCheckCircle size={size} strokeWidth={2.1} />;
}

const MACHINE_OFFSETS = [
  [0, 0],
  [0, -22],
  [-30, -10],
  [30, -10],
  [0, -42],
  [-44, -26],
  [44, -26],
  [0, 22],
  [-38, 16],
  [38, 16],
  [-62, -10],
  [62, -10],
  [0, -62],
  [-62, -36],
  [62, -36],
  [-62, 24],
  [62, 24],
];

const COMPACT_OFFSETS = [
  [0, 0],
  [0, -20],
  [-22, -6],
  [22, -6],
  [0, 20],
  [-28, -22],
  [28, -22],
  [-28, 20],
  [28, 20],
  [-44, 0],
  [44, 0],
  [0, -40],
  [0, 38],
  [-60, -14],
  [60, -14],
  [-60, 18],
  [60, 18],
  [-78, 0],
  [78, 0],
];

const SECTOR_NUDGES = [
  [0, 0],
  [0, -14],
  [20, 0],
  [-20, 0],
  [0, 16],
  [-32, -12],
  [32, -12],
  [0, -28],
  [0, 28],
  [-48, 0],
  [48, 0],
  [0, -44],
  [0, 42],
  [-62, -20],
  [62, -20],
];

function rectsOverlap(a, b, pad = 6) {
  return !(
    a.x1 + pad <= b.x0 ||
    a.x0 >= b.x1 + pad ||
    a.y1 + pad <= b.y0 ||
    a.y0 >= b.y1 + pad
  );
}

function overlapArea(a, b) {
  const ox = Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0));
  const oy = Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
  return ox * oy;
}

/**
 * Camada operacional editorial em screen-space sincronizada por ref ao SceneProjectionBridge.
 * - Silêncio no normal, clareza no desvio (tags de 1 linha esbelta para PCs saudáveis;
 *   filete semântico de 3px para CRÍTICO, ATENÇÃO e OFFLINE >24h).
 * - Selo arquitetônico plano para setores com escolha automática entre 5 âncoras reais da sala.
 * - Zero caixas aninhadas, zero duplicação de telemetria na seleção, zero re-render durante orbit/zoom.
 */
export function TwinOperationalOverlay({
  sectors = [],
  machines = [],
  sectorCounts = new Map(),
  selectedMachineId = null,
  selectedSectorId = null,
  hoveredMachineId = null,
  activeFilter = 'ALL',
  matchingMachineIds = null,
  showLabels = true,
  labelMode = 'USER',
  zoomTier = 'MID',
  isFirstPerson = false,
  currentRoomSectorId = null,
  nowTimestamp,
  projectionBusRef,
  onSelectMachine,
  onOpenMachineChat,
  onHoverMachine,
  onSelectSector,
  onEnterSector,
}) {
  const sectorNodeRefs = useRef(new Map());
  const machineNodeRefs = useRef(new Map());
  const machineStemRefs = useRef(new Map());
  const machineSizeCache = useRef(new Map());
  const sectorSizeCache = useRef(new Map());
  const topChromeRectRef = useRef(null);
  const sideChromeRectsRef = useRef([]);

  const machineMeta = useMemo(() => {
    const map = new Map();
    for (const m of machines) {
      const state = deriveMachineOperationalState(m, nowTimestamp);
      const isSelected = Number(selectedMachineId) === Number(m.id);
      const isHovered = Number(hoveredMachineId) === Number(m.id);
      const isMatch =
        activeFilter === 'ALL' || !matchingMachineIds || matchingMachineIds.has(Number(m.id));
      const isDimmed = activeFilter !== 'ALL' && !isMatch && !isSelected && !isHovered;

      const isActionAlert =
        state.rawHealth === 'CRITICAL' ||
        state.rawHealth === 'WARNING' ||
        state.isOffline24h;

      // Hierarquia adaptativa editorial:
      // - CLOSE / selecionado / hover: hostname completo + status textual explícito
      // - FAR: micro-pin circular nos saudáveis; mini-tag objetiva apenas nos prioritários
      // - MID: 1 linha esbelta nos saudáveis/ociosos/offline <24h; tag com filete nos alertas
      let baseMode = 'quiet';
      if (isSelected || isHovered) {
        baseMode = 'close';
      } else if (isDimmed) {
        baseMode = 'compact';
      } else if (zoomTier === 'FAR') {
        const isHighPriority =
          state.rawHealth === 'CRITICAL' ||
          state.isOffline24h ||
          state.pendingMessages > 0;
        baseMode = isHighPriority ? 'far-priority' : 'compact';
      } else if (zoomTier === 'CLOSE') {
        baseMode = 'close';
      } else if (isActionAlert) {
        baseMode = 'alert';
      } else {
        baseMode = 'quiet';
      }

      let sortPriority = state.priority;
      if (isSelected) sortPriority += 1000;
      else if (isHovered) sortPriority += 900;
      else if (isDimmed) sortPriority -= 200;

      map.set(Number(m.id), {
        machine: m,
        state,
        isSelected,
        isHovered,
        isDimmed,
        isActionAlert,
        baseMode,
        sortPriority,
      });
    }
    return map;
  }, [
    machines,
    nowTimestamp,
    selectedMachineId,
    hoveredMachineId,
    activeFilter,
    matchingMachineIds,
    zoomTier,
  ]);

  // Cache único de dimensões DOM após render (zero reflow síncrono dentro de rAF)
  useLayoutEffect(() => {
    machineSizeCache.current.clear();
    machineNodeRefs.current.forEach((el, id) => {
      if (!el) return;
      const shell = el.firstElementChild;
      if (shell) {
        // Garante medição sempre no tamanho real não-rebaixado (evita envenenar cache ao sair de zoom CLOSE/denso)
        const prevDemoted = el.dataset.demoted;
        if (prevDemoted === '1') el.dataset.demoted = '0';
        machineSizeCache.current.set(id, {
          w: Math.max(24, (shell.offsetWidth || 104) + 4),
          h: Math.max(20, (shell.offsetHeight || 22) + 2),
        });
        if (prevDemoted === '1') el.dataset.demoted = prevDemoted;
      }
    });
    sectorSizeCache.current.clear();
    sectorNodeRefs.current.forEach((el, id) => {
      if (!el) return;
      const plate = el.firstElementChild;
      if (plate) {
        sectorSizeCache.current.set(id, {
          w: Math.max(54, (plate.offsetWidth || 96) + 4),
          h: Math.max(18, (plate.offsetHeight || 20) + 2),
        });
      }
    });

    // Captura estática das zonas de chrome (barra superior de filtros e painéis laterais)
    // para evitar que etiquetas/setores fiquem parcialmente atrás dos controles em 1280x720 ou 1440x900
    const measureChrome = () => {
      const filterBar = document.querySelector('[aria-label="Filtros operacionais do mapa"]');
      if (filterBar) {
        const r = filterBar.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          topChromeRectRef.current = { x0: r.left - 8, x1: r.right + 8, y0: 0, y1: r.bottom + 8 };
        } else {
          topChromeRectRef.current = null;
        }
      } else {
        topChromeRectRef.current = null;
      }

      const sides = [];
      const leftRail = document.querySelector('aside[aria-label*="Unidades"], aside[aria-label*="Resumo"], [data-twin-chrome="left-rail"]');
      if (leftRail) {
        const r = leftRail.getBoundingClientRect();
        if (r.width > 80 && r.height > 100) {
          sides.push({ x0: 0, x1: r.right + 8, y0: r.top - 4, y1: r.bottom + 4 });
        }
      }
      const rightDrawer = document.querySelector(
        '[aria-label="Painel inspetor do computador"], [aria-label="Painel de diagnóstico da estação"]'
      );
      if (rightDrawer) {
        const r = rightDrawer.getBoundingClientRect();
        if (r.width > 80 && r.height > 100) {
          sides.push({ x0: r.left - 8, x1: window.innerWidth, y0: r.top - 4, y1: r.bottom + 4 });
        }
      }
      sideChromeRectsRef.current = sides;
    };

    measureChrome();
    window.addEventListener('resize', measureChrome);
    return () => window.removeEventListener('resize', measureChrome);
  }, [machineMeta, sectors, showLabels, zoomTier, selectedMachineId]);

  const metaRef = useRef(machineMeta);
  metaRef.current = machineMeta;
  const showLabelsRef = useRef(showLabels);
  showLabelsRef.current = showLabels;
  const selectedSectorIdRef = useRef(selectedSectorId);
  selectedSectorIdRef.current = selectedSectorId;
  const isFirstPersonRef = useRef(isFirstPerson);
  isFirstPersonRef.current = isFirstPerson;
  const currentRoomSectorIdRef = useRef(currentRoomSectorId);
  currentRoomSectorIdRef.current = currentRoomSectorId;

  useEffect(() => {
    if (!projectionBusRef) return undefined;

    projectionBusRef.current = {
      applyFrame(frame) {
        const { width, height, machinePoints, sectorPoints } = frame;
        const labelsVisible = showLabelsRef.current;
        const metaMap = metaRef.current;
        const placedBoxes = [];
        if (topChromeRectRef.current) {
          placedBoxes.push(topChromeRectRef.current);
        }

        // 1. Ordenação determinística das estações por prioridade operacional
        const orderedMachines = [];
        for (const pt of machinePoints) {
          const meta = metaMap.get(pt.id);
          if (!meta) continue;
          orderedMachines.push({ pt, meta });
        }
        orderedMachines.sort((a, b) => {
          if (b.meta.sortPriority !== a.meta.sortPriority) {
            return b.meta.sortPriority - a.meta.sortPriority;
          }
          return a.pt.id - b.pt.id;
        });

        for (const { pt, meta } of orderedMachines) {
          const el = machineNodeRefs.current.get(pt.id);
          const stem = machineStemRefs.current.get(pt.id);
          if (!el) continue;

          const fpMode = isFirstPersonRef.current;
          const roomSecId = currentRoomSectorIdRef.current;
          // Em 1ª Pessoa dentro de uma sala fechada, oculta etiquetas de outras salas atrás das paredes
          const occludedByRoomWall =
            fpMode &&
            roomSecId !== null &&
            Number(meta.machine.sector_id) !== Number(roomSecId);

          const mustShow =
            !occludedByRoomWall &&
            (labelsVisible ||
              meta.isSelected ||
              meta.isHovered ||
              meta.state.rawHealth === 'CRITICAL' ||
              meta.state.isOffline24h ||
              meta.state.pendingMessages > 0);

          const inView =
            pt.visible &&
            pt.x > 16 &&
            pt.x < width - 16 &&
            pt.y > 58 &&
            pt.y < height - 16;

          if (!mustShow || !inView) {
            el.style.opacity = '0';
            el.style.visibility = 'hidden';
            if (stem) stem.style.opacity = '0';
            continue;
          }
          el.style.visibility = 'visible';

          const cached = machineSizeCache.current.get(pt.id) || { w: 104, h: 22 };
          let usedW = cached.w;
          let usedH = cached.h;
          let demoted = false;

          const anchorX = pt.x;
          const anchorY = pt.y;

          const isHighPriority =
            meta.isSelected ||
            meta.isHovered ||
            meta.state.rawHealth === 'CRITICAL' ||
            meta.state.isOffline24h ||
            meta.state.pendingMessages > 0;

          const tryOffsets = (offsets, w, h) => {
            let bestFallback = null;
            for (const [ox, oy] of offsets) {
              const cx = anchorX + ox;
              const cy = anchorY + oy;
              const box = { x0: cx - w / 2, x1: cx + w / 2, y0: cy - h, y1: cy };
              const hits = placedBoxes.some((pb) => rectsOverlap(box, pb, 6));
              if (!hits) {
                return { cx, cy, ox, oy, box, collided: false };
              }
              let penalty = 0;
              for (let p = 0; p < placedBoxes.length; p += 1) {
                penalty += overlapArea(box, placedBoxes[p]);
              }
              const score = penalty * 100 + Math.hypot(ox, oy);
              if (!bestFallback || score < bestFallback.score) {
                bestFallback = { cx, cy, ox, oy, box, collided: true, score };
              }
            }
            return bestFallback;
          };

          let placed = tryOffsets(
            meta.baseMode === 'compact' ? COMPACT_OFFSETS : MACHINE_OFFSETS,
            usedW,
            usedH
          );

          // Em clusters muito densos, rebaixa estações não-prioritárias para micro-chip circular (0 sobreposição)
          if (placed.collided && meta.baseMode !== 'compact' && !isHighPriority) {
            demoted = true;
            usedW = meta.state.pendingMessages > 0 ? 48 : 24;
            usedH = 22;
            placed = tryOffsets(COMPACT_OFFSETS, usedW, usedH);
          }

          placedBoxes.push(placed.box);

          const opacity = meta.isDimmed ? '0.26' : '1';
          const zIndex = meta.isSelected
            ? '35'
            : meta.isHovered
              ? '40'
              : meta.state.rawHealth === 'CRITICAL' ||
                  meta.state.isOffline24h ||
                  meta.state.pendingMessages > 0
                ? '22'
                : meta.isDimmed
                  ? '5'
                  : '12';

          el.style.transform = `translate3d(${Math.round(placed.cx)}px, ${Math.round(placed.cy)}px, 0)`;
          el.style.opacity = opacity;
          el.style.zIndex = zIndex;
          el.dataset.demoted = demoted ? '1' : '0';

          // Haste whisper-thin apenas quando o solver precisou deslocar a etiqueta > 12px
          if (stem) {
            const dist = Math.hypot(placed.ox, placed.oy);
            if (dist > 12 && !meta.isDimmed) {
              const angle = Math.atan2(anchorY - placed.cy, anchorX - placed.cx) - Math.PI / 2;
              stem.style.transform = `translate3d(${Math.round(placed.cx)}px, ${Math.round(placed.cy)}px, 0) rotate(${angle.toFixed(3)}rad)`;
              stem.style.height = `${Math.round(Math.min(44, dist))}px`;
              stem.style.opacity = '0.55';
            } else {
              stem.style.opacity = '0';
            }
          }
        }

        // 2. Posicionamento das legendas arquitetônicas de setor usando 5 âncoras reais da sala
        // Garante 0 sobreposição com máquinas, outros setores e painéis laterais/barra superior
        const sectorObstacles = sideChromeRectsRef.current.length
          ? [...placedBoxes, ...sideChromeRectsRef.current]
          : placedBoxes;

        for (const spt of sectorPoints) {
          const el = sectorNodeRefs.current.get(spt.id);
          if (!el) continue;

          const candidates =
            Array.isArray(spt.candidates) && spt.candidates.length > 0
              ? spt.candidates
              : [{ x: spt.x, y: spt.y, visible: spt.visible }];

          const validCandidates = candidates.filter(
            (c) =>
              c.visible &&
              c.x > 34 &&
              c.x < width - 34 &&
              c.y > 76 &&
              c.y < height - 22
          );

          if (!labelsVisible || isFirstPersonRef.current || validCandidates.length === 0) {
            el.style.opacity = '0';
            el.style.visibility = 'hidden';
            continue;
          }
          el.style.visibility = 'visible';

          const cached = sectorSizeCache.current.get(spt.id) || { w: 96, h: 20 };
          let chosen = null;
          let bestFallback = null;

          outer: for (let ci = 0; ci < validCandidates.length; ci += 1) {
            const cand = validCandidates[ci];
            for (let ni = 0; ni < SECTOR_NUDGES.length; ni += 1) {
              const [ox, oy] = SECTOR_NUDGES[ni];
              const cx = cand.x + ox;
              const cy = cand.y + oy;
              if (cx - cached.w / 2 < 12 || cx + cached.w / 2 > width - 12 || cy - cached.h < 58) {
                continue;
              }
              const box = {
                x0: cx - cached.w / 2,
                x1: cx + cached.w / 2,
                y0: cy - cached.h,
                y1: cy,
              };
              const hits = sectorObstacles.some((pb) => rectsOverlap(box, pb, 6));
              if (!hits) {
                chosen = { cx, cy, box };
                break outer;
              }

              // Fallback ordenado pela menor área de colisão real (nunca joga cegamente atrás de um PC)
              let penalty = 0;
              for (let p = 0; p < sectorObstacles.length; p += 1) {
                penalty += overlapArea(box, sectorObstacles[p]);
              }
              const score = penalty * 100 + ci * 4 + ni;
              if (!bestFallback || score < bestFallback.score) {
                bestFallback = { cx, cy, box, score };
              }
            }
          }

          const finalChoice = chosen || bestFallback || {
            cx: validCandidates[0].x,
            cy: validCandidates[0].y,
            box: {
              x0: validCandidates[0].x - cached.w / 2,
              x1: validCandidates[0].x + cached.w / 2,
              y0: validCandidates[0].y - cached.h,
              y1: validCandidates[0].y,
            },
          };

          placedBoxes.push(finalChoice.box);
          if (sectorObstacles !== placedBoxes) sectorObstacles.push(finalChoice.box);
          el.style.transform = `translate3d(${Math.round(finalChoice.cx)}px, ${Math.round(finalChoice.cy)}px, 0)`;
          el.style.opacity =
            selectedSectorIdRef.current &&
            Number(selectedSectorIdRef.current) !== Number(spt.id)
              ? '0.45'
              : '0.94';
        }
      },
    };

    return () => {
      if (projectionBusRef) projectionBusRef.current = null;
    };
  }, [projectionBusRef]);

  return (
    <OverlayLayer aria-label="Camada operacional do mapa 3D">
      {/* Selos arquitetônicos discretos para identificação espacial de cada setor */}
      {sectors.map((sec) => {
        const count = sectorCounts.get(Number(sec.id)) || 0;
        const isSecSelected = Number(selectedSectorId) === Number(sec.id);
        const isFar = zoomTier === 'FAR';
        return (
          <SectorAnchorWrap
            key={`sec-overlay-${sec.id}`}
            data-twin-label="sector"
            data-sector-id={sec.id}
            ref={(el) => {
              if (el) sectorNodeRefs.current.set(Number(sec.id), el);
              else sectorNodeRefs.current.delete(Number(sec.id));
            }}
          >
            <SectorPlate
              type="button"
              $compact={isFar}
              $selected={isSecSelected}
              title={`Clique para aproximar em ${fixTextEncoding(sec.name)} · Duplo clique para entrar na sala`}
              onClick={(e) => {
                e.stopPropagation();
                if (onSelectSector) onSelectSector(sec);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                if (onEnterSector) onEnterSector(sec);
              }}
            >
              <span className="sec-tick" aria-hidden="true" />
              <span>{fixTextEncoding(sec.name)}</span>
              {!isFar && count > 0 && <span className="sec-count">· {count}</span>}
            </SectorPlate>
          </SectorAnchorWrap>
        );
      })}

      {/* Hastes discretas para etiquetas deslocadas pelo solver anti-sobreposição */}
      {machines.map((m) => (
        <ConnectorStem
          key={`stem-${m.id}`}
          ref={(el) => {
            if (el) machineStemRefs.current.set(Number(m.id), el);
            else machineStemRefs.current.delete(Number(m.id));
          }}
        />
      ))}

      {/* Etiquetas adaptativas das estações */}
      {machines.map((m) => {
        const meta = machineMeta.get(Number(m.id));
        if (!meta) return null;
        const { state, isSelected, isHovered, isActionAlert, baseMode } = meta;
        const { visual } = state;
        const isCompact = baseMode === 'compact';
        const isFarPriority = baseMode === 'far-priority';
        const isQuiet = baseMode === 'quiet';
        const isClose = baseMode === 'close';
        const isQuietNormal = isQuiet && state.rawHealth === 'NORMAL';
        const hasStripe = isActionAlert && !isCompact && !isFarPriority;

        const activeLoggedUser = !state.isOffline && m.logged_user ? String(m.logged_user).trim() : '';
        const primaryLabel =
          labelMode === 'USER' && activeLoggedUser ? activeLoggedUser : m.hostname;
        const displayHost = isClose
          ? primaryLabel
          : abbreviateHostname(primaryLabel, 15);
        const loggedUserBadgeText = activeLoggedUser
          ? `${activeLoggedUser}${m.logged_user_display ? ` (${fixTextEncoding(m.logged_user_display)})` : ''}`
          : '';
        const cpuPct = Math.round(Number(m.cpu_usage_pct || 0));
        const ramPct = Math.round(Number(m.ram_usage_pct || 0));
        const inlineOfflineSuffix = state.isOffline
          ? state.offlineDurationShort
            ? `· ${state.offlineDurationShort}`
            : '· OFF'
          : null;

        return (
          <MachineAnchorWrap
            key={`pc-overlay-${m.id}`}
            data-twin-label="machine"
            data-machine-id={m.id}
            data-status={state.visualKey}
            data-idle={state.isOnlineIdle ? '1' : '0'}
            data-pending-msgs={state.pendingMessages}
            data-label-mode={baseMode}
            ref={(el) => {
              if (el) machineNodeRefs.current.set(Number(m.id), el);
              else machineNodeRefs.current.delete(Number(m.id));
            }}
          >
            <MachineLabelShell
              onMouseEnter={() => onHoverMachine && onHoverMachine(m.id)}
              onMouseLeave={() => onHoverMachine && onHoverMachine(null)}
            >
              <MachineBadgeBtn
                type="button"
                $compact={isCompact || isFarPriority}
                $quiet={isQuiet}
                $hasStripe={hasStripe}
                $isQuietNormal={isQuietNormal}
                $isOnlineIdle={state.isOnlineIdle}
                $isOffline={state.isOffline}
                $bg={visual.bg}
                $border={visual.border}
                $accent={visual.accent}
                $text={visual.text}
                $isSelected={isSelected}
                aria-label={`${m.hostname}${loggedUserBadgeText ? ` · Usuário: ${loggedUserBadgeText}` : ''} — ${state.statusLabel}${
                  state.pendingMessages > 0
                    ? ` · ${state.pendingMessages} mensagem(ns) pendente(s)`
                    : ''
                }`}
                title={`${m.hostname}${loggedUserBadgeText ? ` · Usuário: ${loggedUserBadgeText}` : ''} — ${state.statusLabel}${
                  state.pendingMessages > 0
                    ? ` · ${state.pendingMessages} mensagem(ns) pendente(s)`
                    : ''
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectMachine) onSelectMachine(m);
                }}
              >
                {isCompact ? (
                  <span className="ml-row">
                    <span className="ml-ico">
                      <StatusMicroIcon
                        visualKey={state.visualKey}
                        isOnlineIdle={state.isOnlineIdle}
                        size={11}
                      />
                    </span>
                  </span>
                ) : isFarPriority ? (
                  <span className="ml-row">
                    <span className="ml-ico">
                      <StatusMicroIcon
                        visualKey={state.visualKey}
                        isOnlineIdle={state.isOnlineIdle}
                        size={10}
                      />
                    </span>
                    <span className="ml-compact-tag">
                      {state.rawHealth === 'CRITICAL'
                        ? 'CRÍTICO'
                        : state.isOffline24h
                          ? state.compactStatusLabel
                          : abbreviateHostname(primaryLabel, 10)}
                    </span>
                  </span>
                ) : isQuiet ? (
                  /* Visão MID silenciosa em 1 linha: deixa a maquete respirar sem parede de cartões */
                  <span className="ml-row">
                    <span className="ml-ico">
                      <StatusMicroIcon
                        visualKey={state.visualKey}
                        isOnlineIdle={state.isOnlineIdle}
                        size={10}
                      />
                    </span>
                    <span className="ml-host">{displayHost}</span>
                    {inlineOfflineSuffix && (
                      <span className="ml-inline-stat">{inlineOfflineSuffix}</span>
                    )}
                  </span>
                ) : (
                  /* Alertas (CRÍTICO / ATENÇÃO / OFFLINE >24h), zoom CLOSE, selecionado ou hover */
                  <>
                    <div className="ml-row">
                      <span className="ml-ico">
                        <StatusMicroIcon
                          visualKey={state.visualKey}
                          isOnlineIdle={state.isOnlineIdle}
                          size={11}
                        />
                      </span>
                      <span className="ml-host">{displayHost}</span>
                    </div>
                    <div className="ml-status-row">
                      <span className="ml-status">{state.statusLabel}</span>
                      {state.isOnlineIdle && state.rawHealth !== 'NORMAL' && (
                        <span className="ml-idle-inline">
                          · <IconMoon size={9} /> OCIOSO
                        </span>
                      )}
                    </div>
                    {/* Sem duplicar IP/CPU/RAM quando a estação já está aberta no DiagnosticDrawer */}
                    {isHovered && !isSelected && (
                      <div className="ml-meta">
                        {state.isOnline ? (
                          <>
                            <span>CPU {cpuPct}%</span>
                            <span>RAM {ramPct}%</span>
                          </>
                        ) : (
                          <span>{m.ip_address || 'Sem IP'}</span>
                        )}
                        {state.isOnlineIdle && state.idleDurationShort && (
                          <span>Ocioso {state.idleDurationShort}</span>
                        )}
                      </div>
                    )}
                  </>
                )}
              </MachineBadgeBtn>

              {/* Indicador discreto e clicável de mensagens pendentes (nunca exibe conteúdo da mensagem) */}
              {state.pendingMessages > 0 && (
                <MessageBadgeBtn
                  type="button"
                  data-twin-msg-btn={m.id}
                  $compact={isCompact || isFarPriority}
                  title={`Abrir chat de ${m.hostname} (${state.pendingMessages} ${
                    state.pendingMessages === 1 ? 'mensagem pendente' : 'mensagens pendentes'
                  })`}
                  aria-label={`Abrir chat de ${m.hostname} com ${state.pendingMessages} mensagens pendentes`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onOpenMachineChat) onOpenMachineChat(m);
                    else if (onSelectMachine) onSelectMachine(m);
                  }}
                >
                  <IconMessage size={10} strokeWidth={2.1} />
                  <span>
                    {isClose && state.pendingMessages > 1
                      ? `${state.pendingMessages} MENSAGENS`
                      : state.pendingMessages}
                  </span>
                </MessageBadgeBtn>
              )}
            </MachineLabelShell>
          </MachineAnchorWrap>
        );
      })}

      {/* CSS para rebaixamento automático em clusters densos sem causar re-render React */}
      <style>{`
        [data-twin-label="machine"][data-demoted="1"] .ml-host,
        [data-twin-label="machine"][data-demoted="1"] .ml-inline-stat,
        [data-twin-label="machine"][data-demoted="1"] .ml-status-row,
        [data-twin-label="machine"][data-demoted="1"] .ml-meta {
          display: none !important;
        }
        [data-twin-label="machine"][data-demoted="1"] button:first-child {
          padding: 3px 5px !important;
          border-radius: 999px !important;
          border-left-width: 1px !important;
        }
      `}</style>
    </OverlayLayer>
  );
}
