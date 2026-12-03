import React from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../../styles/theme';
import { IconDoorOpen, IconRotateCcw } from '../Icons';
import { getSectorFloorLevel, getUnitFloors } from './floorPlan';

const HudDock = styled.div`
  position: absolute;
  left: 50%;
  bottom: 164px;
  transform: translateX(-50%);
  z-index: 14;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 7px 5px 11px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(30, 36, 32, 0.14);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
  color: #1e2420;
  font-family: ${({ theme }) => theme.fonts.sans};
  pointer-events: auto;
  max-width: calc(100vw - 32px);

  @media (max-width: 1120px) {
    bottom: 152px;
  }
`;

const LocationBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding-right: 2px;
  white-space: nowrap;

  .loc-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: #2d6a4f;
    flex-shrink: 0;
  }

  .loc-eyebrow {
    font-size: 0.66rem;
    font-weight: 700;
    color: #2d6a4f;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    white-space: nowrap;
  }

  .loc-name {
    font-size: 0.8rem;
    font-weight: 700;
    color: #1e2420;
    white-space: nowrap;
  }
`;

const Divider = styled.span`
  width: 1px;
  height: 18px;
  background: rgba(30, 36, 32, 0.12);
  flex-shrink: 0;
`;

const HintText = styled.span`
  font-size: 0.72rem;
  color: #4f5953;
  white-space: nowrap;

  kbd {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.66rem;
    font-weight: 600;
    padding: 1px 5px;
    border-radius: 4px;
    background: #f1f3f0;
    border: 1px solid rgba(30, 36, 32, 0.14);
    color: #242925;
  }

  @media (max-width: 1080px) {
    display: none;
  }
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid
    ${({ $primary }) => ($primary ? '#2D6A4F' : 'rgba(30, 36, 32, 0.14)')};
  background: ${({ $primary }) => ($primary ? '#2D6A4F' : '#FFFFFF')};
  color: ${({ $primary }) => ($primary ? '#FFFFFF' : '#1E2420')};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 180ms ease, border-color 180ms ease;

  &:hover {
    background: ${({ $primary }) => ($primary ? '#245841' : '#F4F6F3')};
  }

  &:focus-visible {
    outline: 2px solid #2d6a4f;
    outline-offset: 2px;
  }
`;

const RoomSelect = styled.select`
  height: 30px;
  padding: 0 8px;
  border-radius: 7px;
  border: 1px solid rgba(30, 36, 32, 0.14);
  background: #f7f8f6;
  color: #1e2420;
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid #2d6a4f;
    outline-offset: 2px;
  }
`;

/**
 * Barra contextual discreta de navegação arquitetônica:
 * - No modo SECTOR: oferece entrada em 1 clique ("Entrar na sala").
 * - No modo FIRST_PERSON: mostra ambiente atual, salto rápido entre salas,
 *   dica compacta de controles e retorno imediato ("Voltar à visão geral").
 */
export function FirstPersonHud({
  cameraMode,
  selectedSector,
  currentRoom,
  sectors = [],
  onEnterSector,
  onExitToOverview,
}) {
  const floors = getUnitFloors(sectors);
  const isMultiFloor = floors.length > 1;

  if (cameraMode === 'SECTOR' && selectedSector) {
    const secFloor = getSectorFloorLevel(selectedSector);
    return (
      <HudDock data-fp-hud="sector-prompt" role="region" aria-label="Ações da sala selecionada">
        <LocationBadge>
          <span className="loc-dot" aria-hidden="true" />
          {isMultiFloor && <span className="loc-eyebrow">{secFloor}º Andar</span>}
          <span className="loc-name">{fixTextEncoding(selectedSector.name)}</span>
        </LocationBadge>
        <Divider aria-hidden="true" />
        <ActionBtn
          type="button"
          $primary
          data-fp-action="enter-room"
          onClick={() => onEnterSector && onEnterSector(selectedSector)}
        >
          <IconDoorOpen size={13} />
          <span>Entrar na sala</span>
        </ActionBtn>
        <ActionBtn
          type="button"
          onClick={() => onExitToOverview && onExitToOverview()}
        >
          <IconRotateCcw size={12} />
          <span>Visão geral</span>
        </ActionBtn>
      </HudDock>
    );
  }

  if (cameraMode === 'FIRST_PERSON') {
    const activeName = currentRoom?.name
      ? fixTextEncoding(currentRoom.name)
      : selectedSector?.name
        ? fixTextEncoding(selectedSector.name)
        : 'Interior da unidade';
    const activeFloorNum =
      currentRoom?.floorLevel ||
      (selectedSector ? getSectorFloorLevel(selectedSector) : 1);

    return (
      <HudDock data-fp-hud="first-person" role="region" aria-label="Controles de primeira pessoa">
        <LocationBadge>
          <span className="loc-dot" aria-hidden="true" />
          <span className="loc-eyebrow">
            {isMultiFloor ? `1ª Pessoa · ${activeFloorNum}º Andar` : '1ª Pessoa'}
          </span>
          {sectors.length <= 1 && (
            <span className="loc-name" data-fp-room-name>
              {activeName}
            </span>
          )}
        </LocationBadge>

        {sectors.length > 1 && (
          <RoomSelect
            data-fp-room-name
            aria-label="Ambiente atual / trocar sala em primeira pessoa"
            value={currentRoom?.sectorId || ''}
            onChange={(e) => {
              const sec = sectors.find((s) => Number(s.id) === Number(e.target.value));
              if (sec && onEnterSector) onEnterSector(sec);
            }}
          >
            {!currentRoom?.sectorId && (
              <option value="" disabled>
                {activeName}
              </option>
            )}
            {isMultiFloor
              ? floors.map((fl) => (
                  <optgroup
                    key={`fp-fl-${fl}`}
                    label={fl === 1 ? '1º Andar (Térreo)' : `${fl}º Andar`}
                  >
                    {sectors
                      .filter((s) => getSectorFloorLevel(s) === fl)
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {fixTextEncoding(s.name)}
                        </option>
                      ))}
                  </optgroup>
                ))
              : sectors.map((s) => (
                  <option key={s.id} value={s.id}>
                    {fixTextEncoding(s.name)}
                  </option>
                ))}
          </RoomSelect>
        )}

        <Divider aria-hidden="true" />
        <HintText>
          <kbd>W</kbd>
          <kbd>A</kbd>
          <kbd>S</kbd>
          <kbd>D</kbd> andar · Arrastar olhar · Clique no piso
        </HintText>

        <Divider aria-hidden="true" />
        <ActionBtn
          type="button"
          $primary
          data-fp-action="exit-fp"
          onClick={() => onExitToOverview && onExitToOverview()}
          title="Voltar para a visão isométrica geral (Esc)"
        >
          <IconRotateCcw size={12} />
          <span>Visão geral (Esc)</span>
        </ActionBtn>
      </HudDock>
    );
  }

  return null;
}
