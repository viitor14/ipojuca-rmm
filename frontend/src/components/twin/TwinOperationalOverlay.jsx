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
  z-index: 2;
  opacity: 0;
`;

const SectorPlate = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: ${({ $compact }) => ($compact ? '2px 7px' : '3px 9px')};
  border-radius: 6px;
  background: ${({ $selected }) =>
    $selected ? 'rgba(235, 245, 239, 0.96)' : 'rgba(255, 255, 255, 0.92)'};
  border: 1px solid
    ${({ $selected }) => ($selected ? 'rgba(45, 106, 79, 0.55)' : 'rgba(30, 36, 32, 0.14)')};
  box-shadow: 0 2px 6px rgba(30, 36, 32, 0.08);
  color: ${({ $selected }) => ($selected ? '#1B4332' : '#2E473D')};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: ${({ $compact }) => ($compact ? '0.62rem' : '0.69rem')};
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.25;
  white-space: nowrap;
  transform: translate(-50%, -100%);

  .sec-count {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.62rem;
    font-weight: 600;
    color: #5b655f;
    background: rgba(30, 36, 32, 0.06);
    padding: 0px 5px;
    border-radius: 999px;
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
  width: 1.5px;
  background: rgba(51, 65, 85, 0.38);
  transform-origin: top center;
  pointer-events: none;
  opacity: 0;
`;

const MachineLabelShell = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transform: translate(-50%, -100%);
  pointer-events: auto;
`;

const MachineBadgeBtn = styled.button`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: ${({ $compact }) => ($compact ? '3px 6px' : '4px 8px')};
  border-radius: ${({ $compact }) => ($compact ? '999px' : '8px')};
  background: ${({ $bg }) => $bg};
  border: ${({ $isSelected, $border }) =>
    $isSelected ? `1.8px solid ${SELECTION_ACCENT}` : `1px solid ${$border}`};
  box-shadow: ${({ $isSelected }) =>
    $isSelected
      ? `0 0 0 2.5px rgba(37, 99, 235, 0.22), 0 6px 16px rgba(15, 23, 42, 0.14)`
      : '0 2px 8px rgba(15, 23, 42, 0.10)'};
  color: #1e2420;
  font-family: ${({ theme }) => theme.fonts.sans};
  cursor: pointer;
  white-space: nowrap;
  text-align: left;
  transition: box-shadow 140ms ease, border-color 140ms ease;

  &:hover {
    border-color: ${({ $isSelected, $accent }) => ($isSelected ? SELECTION_ACCENT : $accent)};
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.15);
  }

  .ml-row {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    line-height: 1.15;
  }

  .ml-ico {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({ $accent }) => $accent};
    flex-shrink: 0;
  }

  .ml-host {
    font-size: 0.69rem;
    font-weight: 700;
    color: #1e2420;
    letter-spacing: -0.01em;
    max-width: 142px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ml-status-row {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    line-height: 1.1;
  }

  .ml-status {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.59rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: ${({ $text }) => $text};
    background: ${({ $pillBg }) => $pillBg};
    padding: 1px 5px;
    border-radius: 4px;
  }

  .ml-idle {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.57rem;
    font-weight: 700;
    color: ${IDLE_ACCENT};
    background: rgba(100, 116, 139, 0.11);
    padding: 1px 4px;
    border-radius: 4px;
  }

  .ml-meta {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.58rem;
    color: #5b655f;
    padding-top: 2px;
    margin-top: 1px;
    border-top: 1px solid rgba(30, 36, 32, 0.08);
    width: 100%;
  }

  .ml-compact-tag {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.58rem;
    font-weight: 700;
    color: ${({ $text }) => $text};
  }
`;

const MessageBadgeBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: ${({ $compact }) => ($compact ? '22px' : '24px')};
  padding: ${({ $compact }) => ($compact ? '0 5px' : '0 7px')};
  border-radius: 999px;
  border: 1px solid rgba(15, 118, 110, 0.45);
  background: #f0fdfa;
  color: ${MESSAGE_ACCENT};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.62rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(15, 118, 110, 0.16);
  white-space: nowrap;
  transition: background 140ms ease, transform 90ms ease;

  &:hover {
    background: #ccfbf1;
    transform: translateY(-1px);
  }
`;

function StatusMicroIcon({ visualKey, isOnlineIdle, size = 11 }) {
  if (visualKey === 'CRITICAL') return <IconAlertOctagon size={size} strokeWidth={2} />;
  if (visualKey === 'WARNING') return <IconAlertTriangle size={size} strokeWidth={2} />;
  if (visualKey === 'OFFLINE_24H') return <IconClock size={size} strokeWidth={2} />;
  if (visualKey === 'OFFLINE') return <IconPower size={size} strokeWidth={2} />;
  if (isOnlineIdle) return <IconMoon size={size} strokeWidth={1.9} />;
  return <IconCheckCircle size={size} strokeWidth={2} />;
}

const MACHINE_OFFSETS = [
  [0, 0],
  [0, -24],
  [-28, -12],
  [28, -12],
  [0, -44],
  [-36, -30],
  [36, -30],
  [-28, 14],
  [28, 14],
];

const COMPACT_OFFSETS = [
  [0, 0],
  [0, -18],
  [-20, -6],
  [20, -6],
  [0, -32],
  [-26, 10],
  [26, 10],
];

const SECTOR_OFFSETS = [
  [0, 0],
  [0, -18],
  [0, -34],
  [-36, -12],
  [36, -12],
  [0, 18],
];

function rectsOverlap(a, b, pad = 4) {
  return !(
    a.x1 + pad <= b.x0 ||
    a.x0 >= b.x1 + pad ||
    a.y1 + pad <= b.y0 ||
    a.y0 >= b.y1 + pad
  );
}

/**
 * Camada operacional em screen-space sincronizada por ref ao SceneProjectionBridge.
 * - Zero portais Drei <Html> (elimina crash de ThemeProvider e overhead CSS3D).
 * - Zero re-renders React durante orbit/pan/zoom (atualiza apenas transform/opacity via refs).
 * - Solver determinístico AABB por prioridade evita sobreposição com 12, 28 ou mais PCs.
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
  zoomTier = 'MID',
  nowTimestamp,
  projectionBusRef,
  onSelectMachine,
  onOpenMachineChat,
  onHoverMachine,
}) {
  const sectorNodeRefs = useRef(new Map());
  const machineNodeRefs = useRef(new Map());
  const machineStemRefs = useRef(new Map());
  const machineSizeCache = useRef(new Map());
  const sectorSizeCache = useRef(new Map());

  // Estados derivados memorizados apenas quando machines/nowTimestamp mudam
  const machineMeta = useMemo(() => {
    const map = new Map();
    for (const m of machines) {
      const state = deriveMachineOperationalState(m, nowTimestamp);
      const isSelected = Number(selectedMachineId) === Number(m.id);
      const isHovered = Number(hoveredMachineId) === Number(m.id);
      const isMatch =
        activeFilter === 'ALL' || !matchingMachineIds || matchingMachineIds.has(Number(m.id));
      const isDimmed = activeFilter !== 'ALL' && !isMatch && !isSelected && !isHovered;

      // Modo visual base determinado pelo zoom e prioridade operacional
      let baseMode = 'mid';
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
      } else {
        baseMode = 'mid';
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
        baseMode,
        sortPriority,
      });
    }
    return map;
  }, [machines, nowTimestamp, selectedMachineId, hoveredMachineId, activeFilter, matchingMachineIds, zoomTier]);

  // Cache único de dimensões DOM após render (evita reflow síncrono dentro de requestAnimationFrame)
  useLayoutEffect(() => {
    machineSizeCache.current.clear();
    machineNodeRefs.current.forEach((el, id) => {
      if (!el) return;
      const shell = el.firstElementChild;
      if (shell) {
        machineSizeCache.current.set(id, {
          w: Math.max(32, shell.offsetWidth || 120),
          h: Math.max(22, shell.offsetHeight || 34),
        });
      }
    });
    sectorSizeCache.current.clear();
    sectorNodeRefs.current.forEach((el, id) => {
      if (!el) return;
      const plate = el.firstElementChild;
      if (plate) {
        sectorSizeCache.current.set(id, {
          w: Math.max(60, plate.offsetWidth || 110),
          h: Math.max(20, plate.offsetHeight || 24),
        });
      }
    });
  }, [machineMeta, sectors, showLabels, zoomTier]);

  const metaRef = useRef(machineMeta);
  metaRef.current = machineMeta;
  const showLabelsRef = useRef(showLabels);
  showLabelsRef.current = showLabels;
  const selectedSectorIdRef = useRef(selectedSectorId);
  selectedSectorIdRef.current = selectedSectorId;

  useEffect(() => {
    if (!projectionBusRef) return undefined;

    projectionBusRef.current = {
      applyFrame(frame) {
        const { width, height, machinePoints, sectorPoints } = frame;
        const labelsVisible = showLabelsRef.current;
        const metaMap = metaRef.current;
        const placedBoxes = [];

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

          const mustShow =
            labelsVisible ||
            meta.isSelected ||
            meta.isHovered ||
            meta.state.rawHealth === 'CRITICAL' ||
            meta.state.isOffline24h ||
            meta.state.pendingMessages > 0;

          const inView =
            pt.visible &&
            pt.x > 16 &&
            pt.x < width - 16 &&
            pt.y > 56 &&
            pt.y < height - 16;

          if (!mustShow || !inView) {
            el.style.opacity = '0';
            el.style.visibility = 'hidden';
            if (stem) stem.style.opacity = '0';
            continue;
          }
          el.style.visibility = 'visible';

          const cached = machineSizeCache.current.get(pt.id) || { w: 120, h: 34 };
          let usedW = cached.w;
          let usedH = cached.h;
          let demoted = false;

          const anchorX = pt.x;
          const anchorY = pt.y;

          const isHighPriority =
            meta.isSelected ||
            meta.isHovered ||
            meta.state.rawHealth === 'CRITICAL' ||
            meta.state.pendingMessages > 0;

          const tryOffsets = (offsets, w, h) => {
            for (const [ox, oy] of offsets) {
              const cx = anchorX + ox;
              const cy = anchorY + oy;
              const box = { x0: cx - w / 2, x1: cx + w / 2, y0: cy - h, y1: cy };
              const hits = placedBoxes.some((pb) => rectsOverlap(box, pb, 4));
              if (!hits) {
                return { cx, cy, ox, oy, box, collided: false };
              }
            }
            const [fx, fy] = offsets[0];
            const cx = anchorX + fx;
            const cy = anchorY + fy;
            return {
              cx,
              cy,
              ox: fx,
              oy: fy,
              box: { x0: cx - w / 2, x1: cx + w / 2, y0: cy - h, y1: cy },
              collided: true,
            };
          };

          let placed = tryOffsets(
            meta.baseMode === 'compact' ? COMPACT_OFFSETS : MACHINE_OFFSETS,
            usedW,
            usedH
          );

          // Se houve colisão em cluster denso e a estação não é crítica/selecionada,
          // rebaixa visualmente para chip compacto de status para manter 0 sobreposição.
          if (placed.collided && meta.baseMode !== 'compact' && !isHighPriority) {
            demoted = true;
            usedW = meta.state.pendingMessages > 0 ? 52 : 30;
            usedH = 24;
            placed = tryOffsets(COMPACT_OFFSETS, usedW, usedH);
          }

          placedBoxes.push(placed.box);

          const opacity = meta.isDimmed ? '0.28' : '1';
          const zIndex = meta.isSelected
            ? '35'
            : meta.isHovered
              ? '40'
              : meta.state.rawHealth === 'CRITICAL' || meta.state.pendingMessages > 0
                ? '22'
                : meta.isDimmed
                  ? '5'
                  : '12';

          el.style.transform = `translate3d(${Math.round(placed.cx)}px, ${Math.round(placed.cy)}px, 0)`;
          el.style.opacity = opacity;
          el.style.zIndex = zIndex;
          el.dataset.demoted = demoted ? '1' : '0';

          // Haste fina conectando etiqueta deslocada ao seu equipamento real
          if (stem) {
            const dist = Math.hypot(placed.ox, placed.oy);
            if (dist > 10 && !meta.isDimmed) {
              const angle = Math.atan2(anchorY - placed.cy, anchorX - placed.cx) - Math.PI / 2;
              stem.style.transform = `translate3d(${Math.round(placed.cx)}px, ${Math.round(placed.cy)}px, 0) rotate(${angle.toFixed(3)}rad)`;
              stem.style.height = `${Math.round(Math.min(48, dist))}px`;
              stem.style.opacity = '0.7';
            } else {
              stem.style.opacity = '0';
            }
          }
        }

        // 2. Posicionamento das placas de setores com anti-sobreposição entre si e estações prioritárias
        for (const spt of sectorPoints) {
          const el = sectorNodeRefs.current.get(spt.id);
          if (!el) continue;

          const inView =
            labelsVisible &&
            spt.visible &&
            spt.x > 30 &&
            spt.x < width - 30 &&
            spt.y > 68 &&
            spt.y < height - 24;

          if (!inView) {
            el.style.opacity = '0';
            el.style.visibility = 'hidden';
            continue;
          }
          el.style.visibility = 'visible';

          const cached = sectorSizeCache.current.get(spt.id) || { w: 112, h: 24 };
          let chosen = null;
          for (const [ox, oy] of SECTOR_OFFSETS) {
            const cx = spt.x + ox;
            const cy = spt.y + oy;
            const box = {
              x0: cx - cached.w / 2,
              x1: cx + cached.w / 2,
              y0: cy - cached.h,
              y1: cy,
            };
            const hits = placedBoxes.some((pb) => rectsOverlap(box, pb, 5));
            if (!hits) {
              chosen = { cx, cy, box };
              break;
            }
          }

          if (!chosen) {
            const cx = spt.x;
            const cy = spt.y - 24;
            chosen = {
              cx,
              cy,
              box: {
                x0: cx - cached.w / 2,
                x1: cx + cached.w / 2,
                y0: cy - cached.h,
                y1: cy,
              },
            };
          }

          placedBoxes.push(chosen.box);
          el.style.transform = `translate3d(${Math.round(chosen.cx)}px, ${Math.round(chosen.cy)}px, 0)`;
          el.style.opacity =
            selectedSectorIdRef.current &&
            Number(selectedSectorIdRef.current) !== Number(spt.id)
              ? '0.58'
              : '0.96';
        }
      },
    };

    return () => {
      if (projectionBusRef) projectionBusRef.current = null;
    };
  }, [projectionBusRef]);

  return (
    <OverlayLayer aria-label="Camada operacional do mapa 3D">
      {/* Placas discretas dos setores ancoradas no topo da parede de fundo/corredor */}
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
            <SectorPlate $compact={isFar} $selected={isSecSelected}>
              <span>{fixTextEncoding(sec.name)}</span>
              {!isFar && <span className="sec-count">{count}</span>}
            </SectorPlate>
          </SectorAnchorWrap>
        );
      })}

      {/* Hastes discretas para etiquetas suavemente deslocadas pelo solver anti-sobreposição */}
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
        const { state, isSelected, isHovered, baseMode } = meta;
        const { visual } = state;
        const isCompact = baseMode === 'compact';
        const isFarPriority = baseMode === 'far-priority';
        const isClose = baseMode === 'close';

        const displayHost = isClose
          ? m.hostname
          : abbreviateHostname(m.hostname, 14);
        const cpuPct = Math.round(Number(m.cpu_usage_pct || 0));
        const ramPct = Math.round(Number(m.ram_usage_pct || 0));

        return (
          <MachineAnchorWrap
            key={`pc-overlay-${m.id}`}
            data-twin-label="machine"
            data-machine-id={m.id}
            data-status={state.visualKey}
            data-idle={state.isOnlineIdle ? '1' : '0'}
            data-pending-msgs={state.pendingMessages}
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
                $bg={visual.bg}
                $border={visual.border}
                $accent={visual.accent}
                $text={visual.text}
                $pillBg={visual.pillBg}
                $isSelected={isSelected}
                title={`${m.hostname} — ${state.statusLabel}${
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
                        size={12}
                      />
                    </span>
                  </span>
                ) : isFarPriority ? (
                  <span className="ml-row">
                    <span className="ml-ico">
                      <StatusMicroIcon
                        visualKey={state.visualKey}
                        isOnlineIdle={state.isOnlineIdle}
                        size={11}
                      />
                    </span>
                    <span className="ml-compact-tag">
                      {state.rawHealth === 'CRITICAL'
                        ? 'CRÍTICO'
                        : state.isOffline24h
                          ? state.compactStatusLabel
                          : abbreviateHostname(m.hostname, 10)}
                    </span>
                  </span>
                ) : (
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
                        <span className="ml-idle">
                          <IconMoon size={9} />
                          OCIOSO
                        </span>
                      )}
                    </div>
                    {(isHovered || isSelected) && (
                      <div className="ml-meta">
                        <span>{m.ip_address || '—'}</span>
                        {state.isOnline && (
                          <>
                            <span>CPU {cpuPct}%</span>
                            <span>RAM {ramPct}%</span>
                          </>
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
                  <IconMessage size={11} strokeWidth={2} />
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
        [data-twin-label="machine"][data-demoted="1"] .ml-status-row,
        [data-twin-label="machine"][data-demoted="1"] .ml-meta {
          display: none !important;
        }
        [data-twin-label="machine"][data-demoted="1"] button:first-child {
          padding: 3px 6px !important;
          border-radius: 999px !important;
        }
      `}</style>
    </OverlayLayer>
  );
}
