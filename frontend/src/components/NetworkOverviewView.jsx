import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import {
  BrandMark,
  IconAlertOctagon,
  IconAlertTriangle,
  IconArrowRight,
  IconCheckCircle,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconClose,
  IconMapPin,
  IconMessage,
  IconMoon,
  IconPause,
  IconPlay,
  IconPower,
  IconRefresh,
  IconSearch,
  IconSun,
  IconTv,
  IconWifi,
} from './Icons';
import { FleetChartsPanel } from './FleetChartsPanel';
import {
  NO_NEIGHBORHOOD_KEY,
  formatNeighborhoodLabel,
  getUnitNeighborhoodKey,
  resolveUnitNeighborhood,
} from './UnitNeighborhoodPicker';
import {
  MESSAGE_ACCENT,
  OPERATIONAL_VISUALS,
  computeUnitOperationalSummary,
  deriveMachineOperationalState,
} from '../utils/machineState';

const UNIT_TYPE_LABELS = {
  USF: 'USF',
  POLICLINICA: 'Policlínica',
  CAPS: 'CAPS',
  UPA: 'UPA',
  HOSPITAL: 'Hospital',
  CEO: 'CEO',
  SEDE: 'Sede',
};

const TV_ROTATION_SECONDS = 15;

function normalizeText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function getUnitStatusPresentation(health) {
  switch (health) {
    case 'CRITICAL':
      return {
        label: 'Crítico',
        color: OPERATIONAL_VISUALS.CRITICAL.text,
        pillBg: 'rgba(220, 38, 38, 0.09)',
        stripe: OPERATIONAL_VISUALS.CRITICAL.accent,
      };
    case 'OFFLINE_24H':
      return {
        label: 'Offline >24h',
        color: OPERATIONAL_VISUALS.OFFLINE_24H.text,
        pillBg: 'rgba(234, 88, 12, 0.09)',
        stripe: OPERATIONAL_VISUALS.OFFLINE_24H.beacon,
      };
    case 'WARNING':
      return {
        label: 'Atenção',
        color: OPERATIONAL_VISUALS.WARNING.text,
        pillBg: 'rgba(217, 119, 6, 0.11)',
        stripe: OPERATIONAL_VISUALS.WARNING.accent,
      };
    case 'OFFLINE':
      return {
        label: 'Offline',
        color: '#475569',
        pillBg: 'rgba(100, 116, 139, 0.11)',
        stripe: null,
      };
    case 'EMPTY':
      return {
        label: 'Sem estações',
        color: '#5B655F',
        pillBg: 'rgba(91, 101, 95, 0.09)',
        stripe: null,
      };
    default:
      return {
        label: 'Saudável',
        color: OPERATIONAL_VISUALS.NORMAL.text,
        pillBg: 'rgba(45, 106, 79, 0.10)',
        stripe: null,
      };
  }
}

/* ======================== ESTILOS MODO OPERACIONAL ======================== */

const PageContainer = styled.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 48px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({ theme }) => theme.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 16px 20px 34px;
    gap: 14px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 28px;
    gap: 12px;
  }
`;

const PageHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  .head-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  h1 {
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  p {
    font-size: 0.82rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .head-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $primary, theme }) =>
      $primary ? theme.colors.brandPrimary : theme.colors.borderStrong};
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.brandPrimary : theme.colors.bgSurface};
  color: ${({ $primary, theme }) =>
    $primary ? '#FFFFFF' : theme.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({ $primary, theme }) =>
      $primary ? theme.colors.brandPrimaryHover : theme.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active:not(:disabled) {
      transform: none;
    }
  }
`;

const KpiBand = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const KpiCell = styled.button`
  padding: 15px 18px;
  border: none;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ $active, theme }) =>
    $active ? 'rgba(45, 106, 79, 0.06)' : theme.colors.bgSurface};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-right: none;
  }

  @media (max-width: 1366px) {
    padding: 12px 14px;
  }

  @media (max-width: 960px) {
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

    &:nth-child(2n) {
      border-right: none;
    }

    &:last-child:nth-child(odd) {
      grid-column: 1 / -1;
      border-right: none;
      border-bottom: none;
    }

    &:nth-last-child(2):nth-child(odd) {
      border-bottom: none;
    }
  }

  &:hover {
    background: ${({ $clickable, $active, theme }) =>
      !$clickable
        ? theme.colors.bgSurface
        : $active
          ? 'rgba(45, 106, 79, 0.09)'
          : theme.colors.bgSurfaceSubtle};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: -2px;
  }

  .k-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $color }) => $color || '#2D6A4F'};
    flex-shrink: 0;
  }

  .k-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.52rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({ $valColor, theme }) => $valColor || theme.colors.textPrimary};
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }
`;

const ControlsBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 8px 10px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
`;

const ControlsLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  flex: 1;
  min-width: 0;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
`;

const SearchWrap = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 10px;
  min-width: 210px;
  max-width: 280px;
  flex: 1;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (max-width: 900px) {
    min-width: 0;
    max-width: none;
    width: 100%;
    height: 36px;
  }

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
    background: ${({ theme }) => theme.colors.bgSurface};
  }

  input {
    border: none;
    outline: none;
    background: transparent;
    width: 100%;
    font-size: 0.77rem;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-family: ${({ theme }) => theme.fonts.sans};

    &::placeholder {
      color: ${({ theme }) => theme.colors.textSecondary};
      opacity: 0.85;
    }
  }
`;

const FilterGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    width: 100%;
    padding-bottom: 2px;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const FilterBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid
    ${({ $active, $tone }) =>
      $active ? $tone || 'rgba(45, 106, 79, 0.45)' : 'transparent'};
  background: ${({ $active, $activeBg }) =>
    $active ? $activeBg || 'rgba(45, 106, 79, 0.09)' : 'transparent'};
  color: ${({ $active, $tone, theme }) =>
    $active ? $tone || theme.colors.brandPrimary : theme.colors.textSecondary};
  opacity: ${({ $zero, $active }) => ($zero && !$active ? 0.52 : 1)};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 150ms ease,
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    opacity: 1;
    background: ${({ $active, $activeBg, theme }) =>
      $active ? $activeBg || 'rgba(45, 106, 79, 0.13)' : theme.colors.bgSurfaceHover};
    color: ${({ $tone, theme }) => $tone || theme.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  .f-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    font-weight: 700;
  }
`;

const SortSelect = styled.select`
  height: 30px;
  padding: 0 10px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.76rem;
  font-weight: 500;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }
`;

const FilterSelect = styled(SortSelect)`
  min-width: 170px;
  max-width: 230px;

  @media (max-width: 900px) {
    min-width: 0;
    max-width: none;
    width: 100%;
    height: 34px;
  }
`;

const ActiveFiltersRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 0 2px;
  font-size: 0.74rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  .af-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .af-right {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-variant-numeric: tabular-nums;
  }

  .af-clear {
    border: none;
    background: transparent;
    padding: 0;
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.brandPrimary};
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;

    &:hover {
      color: ${({ theme }) => theme.colors.brandPrimaryHover};
    }
  }
`;

const FilterChipTag = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.71rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border-color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

const ChartsSectionWrap = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ChartsToggleHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 0 2px;

  .ct-meta {
    display: inline-flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
  }

  .ct-title {
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    letter-spacing: -0.01em;
  }

  .ct-sub {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textMuted};
    font-variant-numeric: tabular-nums;
  }

  .ct-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textSecondary};
    border-radius: ${({ theme }) => theme.radius.sm};
    padding: 4px 10px;
    font-size: 0.72rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease, border-color 140ms ease;

    &:hover {
      background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
      color: ${({ theme }) => theme.colors.textPrimary};
      border-color: ${({ theme }) => theme.colors.borderStrong};
    }
  }
`;

const InlineKpiPill = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  background: ${({ $active }) => ($active ? '#EA580C' : 'rgba(234, 88, 12, 0.12)')};
  color: ${({ $active }) => ($active ? '#FFFFFF' : '#9A3412')};
  font-weight: 700;
  font-size: 0.67rem;
  line-height: 1.4;
  margin-right: 5px;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${({ $active }) => ($active ? '#C2410C' : 'rgba(234, 88, 12, 0.2)')};
  }
`;

const NeighborhoodSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const NeighborhoodHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-bottom: 6px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  .nh-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .nh-title {
    font-size: 0.92rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .nh-meta {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .nh-badges {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 700;
  }

  .nh-stat {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
`;

const UnitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 14px;
  align-items: stretch;

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const UnitCard = styled.article`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-left: ${({ $stripe, theme }) =>
    $stripe ? `3px solid ${$stripe}` : `1px solid ${theme.colors.borderSubtle}`};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 16px 18px 13px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition:
    transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 180ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.colors.borderStrong};
    border-left-color: ${({ $stripe, theme }) => $stripe || theme.colors.borderStrong};
    box-shadow: 0 8px 22px rgba(30, 36, 32, 0.07);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover {
      transform: none;
    }
  }

  .uc-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }

  .uc-title-wrap {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
  }

  .uc-name {
    font-size: 0.94rem;
    font-weight: 700;
    line-height: 1.25;
    color: ${({ theme }) => theme.colors.textPrimary};
    letter-spacing: -0.018em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .uc-sub {
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .uc-state {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 24px;
    padding: 0 9px;
    border-radius: 999px;
    background: ${({ $pillBg }) => $pillBg || 'rgba(45, 106, 79, 0.10)'};
    color: ${({ $stateColor }) => $stateColor || '#1B4332'};
    font-size: 0.71rem;
    font-weight: 600;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .uc-avail-block {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .uc-avail-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
  }

  .uc-avail-copy {
    font-size: 0.79rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    min-width: 0;

    strong {
      font-weight: 700;
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }

  .uc-avail-pct {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: ${({ $pctColor, theme }) => $pctColor || theme.colors.textPrimary};
    flex-shrink: 0;
  }

  .uc-bar {
    height: 6px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.08);
    overflow: hidden;
    display: flex;
  }

  .uc-seg {
    height: 100%;
    transition: width 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .uc-tags {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    min-height: 22px;
  }

  .uc-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 22px;
    padding: 0 8px;
    border-radius: 6px;
    border: 1px solid transparent;
    font-family: inherit;
    font-size: 0.72rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    cursor: pointer;
    transition:
      filter 130ms ease,
      border-color 130ms ease,
      transform 100ms ease;

    &:hover {
      filter: brightness(0.95);
      border-color: currentColor;
    }

    &:active {
      transform: scale(0.97);
    }

    &:focus-visible {
      outline: 2px solid #2d6a4f;
      outline-offset: 1px;
    }

    i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      flex-shrink: 0;
    }
  }

  .uc-link-btn {
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    font: inherit;
    color: inherit;
    text-align: left;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    &:focus-visible {
      outline: 2px solid #2d6a4f;
      outline-offset: 2px;
      border-radius: 3px;
    }
  }

  button.uc-state {
    border: 1px solid transparent;
    font-family: inherit;
    cursor: pointer;
    transition:
      filter 130ms ease,
      border-color 130ms ease,
      transform 100ms ease;

    &:hover {
      filter: brightness(0.96);
      border-color: currentColor;
    }

    &:active {
      transform: scale(0.97);
    }

    &:focus-visible {
      outline: 2px solid #2d6a4f;
      outline-offset: 1px;
    }
  }

  .uc-tag--crit {
    background: rgba(220, 38, 38, 0.08);
    color: ${OPERATIONAL_VISUALS.CRITICAL.text};
    i { background: ${OPERATIONAL_VISUALS.CRITICAL.accent}; }
  }

  .uc-tag--warn {
    background: rgba(217, 119, 6, 0.10);
    color: ${OPERATIONAL_VISUALS.WARNING.text};
    i { background: ${OPERATIONAL_VISUALS.WARNING.accent}; }
  }

  .uc-tag--off24 {
    background: rgba(234, 88, 12, 0.09);
    color: ${OPERATIONAL_VISUALS.OFFLINE_24H.text};
    i { background: ${OPERATIONAL_VISUALS.OFFLINE_24H.beacon}; }
  }

  .uc-tag--off {
    background: rgba(100, 116, 139, 0.10);
    color: #475569;
    i { background: #94A3B8; }
  }

  .uc-healthy-note {
    font-size: 0.76rem;
    font-weight: 500;
    color: ${OPERATIONAL_VISUALS.NORMAL.text};
  }

  .uc-empty-note {
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .uc-infra {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-top: 9px;
    border-top: 1px solid rgba(30, 36, 32, 0.07);
  }

  .uc-infra-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.75rem;
    line-height: 1.3;
  }

  .uc-ir-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-weight: 500;
    min-width: 0;

    svg {
      flex-shrink: 0;
      opacity: 0.75;
    }
  }

  .uc-ir-right {
    display: inline-flex;
    align-items: baseline;
    gap: 5px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .uc-ir-energy {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.73rem;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.textSecondary};

    strong {
      color: ${({ theme }) => theme.colors.brandPrimary};
      font-weight: 700;
    }
  }

  .uc-ir-alert {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${OPERATIONAL_VISUALS.CRITICAL.text};
  }

  .uc-ir-warn {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${OPERATIONAL_VISUALS.WARNING.text};
  }

  .uc-ir-ok {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${OPERATIONAL_VISUALS.NORMAL.text};
  }

  .uc-foot {
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
`;

const CardActionLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 0;
  border: none;
  background: transparent;
  color: ${({ $accent, theme }) => $accent || theme.colors.brandPrimary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms ease;

  .m-arrow {
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &:hover {
    color: ${({ $accent, theme }) => $accent || theme.colors.brandPrimaryHover};
    .m-arrow {
      transform: translateX(3px);
    }
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
    border-radius: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    .m-arrow {
      transition: none;
    }
    &:hover .m-arrow {
      transform: none;
    }
  }
`;

const EmptyStateCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 36px 20px;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-size: 0.84rem;
`;

/* ======================== ESTILOS MODO TV / NOC ======================== */

const TvShell = styled.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${({ $dark }) => ($dark ? '#0B0D0C' : '#F4F5F2')};
  color: ${({ $dark }) => ($dark ? '#F2F5F3' : '#1E2420')};
`;

const TvHeader = styled.header`
  position: relative;
  height: 56px;
  flex-shrink: 0;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  background: ${({ $dark }) => ($dark ? '#121514' : '#FFFFFF')};
  border-bottom: 1px solid
    ${({ $dark }) => ($dark ? 'rgba(242, 245, 243, 0.10)' : 'rgba(30, 36, 32, 0.10)')};

  .tv-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .tv-title {
    font-size: 0.94rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .tv-clock {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({ $dark }) => ($dark ? '#B8C4BD' : '#5B655F')};
    padding-left: 10px;
    border-left: 1px solid
      ${({ $dark }) => ($dark ? 'rgba(242, 245, 243, 0.12)' : 'rgba(30, 36, 32, 0.12)')};
  }

  .tv-kpis {
    display: inline-flex;
    align-items: center;
    gap: 16px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.8rem;
    font-weight: 700;
  }

  .tv-kpi {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .tv-controls {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`;

const TvProgressBar = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: transparent;

  > i {
    display: block;
    height: 100%;
    background: #2d6a4f;
    transition: width 950ms linear;
  }
`;

const TvControlBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid
    ${({ $active, $dark }) =>
      $active
        ? '#2D6A4F'
        : $dark
          ? 'rgba(242, 245, 243, 0.16)'
          : 'rgba(30, 36, 32, 0.16)'};
  background: ${({ $active, $dark }) =>
    $active
      ? 'rgba(45, 106, 79, 0.22)'
      : $dark
        ? '#1A1F1D'
        : '#F6F7F4'};
  color: ${({ $dark }) => ($dark ? '#F2F5F3' : '#1E2420')};
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, transform 90ms ease;

  &:hover {
    background: ${({ $dark }) => ($dark ? '#232A27' : '#EEF1EC')};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid #2d6a4f;
    outline-offset: 2px;
  }
`;

const TvStage = styled.main`
  flex: 1;
  min-height: 0;
  padding: 16px 20px;
  display: grid;
  grid-template-columns: repeat(${({ $cols }) => $cols || 4}, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 14px;
  overflow: hidden;
`;

const TvCard = styled.button`
  background: ${({ $dark }) => ($dark ? '#141816' : '#FFFFFF')};
  border: 1px solid
    ${({ $dark }) => ($dark ? 'rgba(242, 245, 243, 0.10)' : 'rgba(30, 36, 32, 0.10)')};
  border-left: ${({ $stripe, $dark }) =>
    $stripe
      ? `4px solid ${$stripe}`
      : $dark
        ? '1px solid rgba(242, 245, 243, 0.10)'
        : '1px solid rgba(30, 36, 32, 0.10)'};
  border-radius: 10px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  text-align: left;
  color: inherit;
  cursor: pointer;
  min-height: 0;
  transition: border-color 150ms ease, transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ $stripe }) => $stripe || '#2D6A4F'};
  }

  &:focus-visible {
    outline: 2px solid #2d6a4f;
    outline-offset: 2px;
  }

  .tvc-bairro {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.78rem;
    font-weight: 600;
    color: ${({ $dark }) => ($dark ? '#B2BEB7' : '#5B655F')};
  }

  .tvc-name {
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tvc-big-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
  }

  .tvc-avail {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 2.05rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  .tvc-status {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({ $stateColor }) => $stateColor};
  }

  .tvc-bar {
    height: 8px;
    border-radius: 999px;
    background: ${({ $dark }) =>
      $dark ? 'rgba(242, 245, 243, 0.10)' : 'rgba(30, 36, 32, 0.08)'};
    overflow: hidden;
    display: flex;
  }

  .tvc-stats {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.82rem;
    font-weight: 600;
    color: ${({ $dark }) => ($dark ? '#C3CFC8' : '#5B655F')};
  }
`;

export function NetworkOverviewView({
  units = [],
  allMachines = [],
  networkDevices = [],
  energyByUnit = {},
  nowTimestamp,
  socketConnected = false,
  onOpenUnitInMap,
  onOpenInventoryWithFilter,
  onOpenMachineChatInMap,
  onRefreshFleet,
}) {
  const [search, setSearch] = useState('');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState('ALL');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('PRIORITY');
  const [chartsOpen, setChartsOpen] = useState(() => {
    try {
      return window.localStorage.getItem('pulso_net_charts_open') !== '0';
    } catch {
      return true;
    }
  });
  const [tvMode, setTvMode] = useState(false);
  const [tvOnlyIncidents, setTvOnlyIncidents] = useState(false);
  const [tvDark, setTvDark] = useState(() => {
    try {
      return window.localStorage.getItem('rmm.tvDark') === '1';
    } catch {
      return false;
    }
  });
  const [tvPaused, setTvPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [tvPage, setTvPage] = useState(0);
  const [tvCountdown, setTvCountdown] = useState(TV_ROTATION_SECONDS);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('rmm.tvDark', tvDark ? '1' : '0');
    } catch {
      /* armazenamento indisponível */
    }
  }, [tvDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem('pulso_net_charts_open', chartsOpen ? '1' : '0');
    } catch {
      /* armazenamento indisponível */
    }
  }, [chartsOpen]);

  // Agregação única por unidade usando machineState.js (zero segunda fonte de verdade)
  const unitCards = useMemo(() => {
    const machinesByUnit = new Map();
    for (const m of allMachines) {
      const uid = Number(m.unit_id);
      if (!machinesByUnit.has(uid)) machinesByUnit.set(uid, []);
      machinesByUnit.get(uid).push(m);
    }

    const netDevicesByUnit = new Map();
    for (const nd of networkDevices) {
      const uid = Number(nd.unit_id);
      if (!netDevicesByUnit.has(uid)) netDevicesByUnit.set(uid, []);
      netDevicesByUnit.get(uid).push(nd);
    }

    return units.map((u) => {
      const unitMachines = machinesByUnit.get(Number(u.id)) || [];
      const unitNetDevices = netDevicesByUnit.get(Number(u.id)) || [];
      const netOffline = unitNetDevices.filter((d) => !d.maintenance_mode && d.health_status === 'OFFLINE').length;
      const netCritical = unitNetDevices.filter((d) => !d.maintenance_mode && d.health_status === 'CRITICAL').length;
      const netWarning = unitNetDevices.filter((d) => !d.maintenance_mode && d.health_status === 'WARNING').length;
      const netSummary = {
        total: unitNetDevices.length,
        offline: netOffline,
        critical: netCritical,
        warning: netWarning,
        issues: netOffline + netCritical + netWarning,
      };
      const summary = computeUnitOperationalSummary(unitMachines, nowTimestamp);
      const neighborhoodKey = getUnitNeighborhoodKey(u);
      const neighborhoodLabel = formatNeighborhoodLabel(neighborhoodKey);

      let health = 'NORMAL';
      if (summary.critical > 0 || netCritical > 0 || netOffline > 0) health = 'CRITICAL';
      else if (summary.offline24h > 0) health = 'OFFLINE_24H';
      else if (summary.warning > 0 || netWarning > 0) health = 'WARNING';
      else if (summary.total === 0 && netSummary.total === 0) health = 'EMPTY';
      else if (summary.online === 0 && summary.offline > 0) health = 'OFFLINE';

      const hasIncident =
        summary.critical > 0 ||
        summary.warning > 0 ||
        summary.offline24h > 0 ||
        summary.totalPendingMessages > 0 ||
        netSummary.issues > 0;

      const severityScore =
        summary.critical * 1000 +
        (netOffline + netCritical) * 600 +
        summary.offline24h * 260 +
        summary.withMessages * 140 +
        (summary.warning + netWarning) * 80 +
        summary.offline * 15;

      const availabilityPct =
        summary.total > 0 ? Math.round((summary.online / summary.total) * 100) : null;

      let firstMessageMachine = null;
      for (const m of unitMachines) {
        const st = deriveMachineOperationalState(m, nowTimestamp);
        if (st.pendingMessages > 0) {
          firstMessageMachine = m;
          break;
        }
      }

      return {
        unit: u,
        id: Number(u.id),
        name: fixTextEncoding(u.name),
        code: u.code || '',
        typeLabel: UNIT_TYPE_LABELS[u.unit_type] || u.unit_type || 'USF',
        neighborhoodKey,
        neighborhoodLabel,
        summary,
        netSummary,
        health,
        hasIncident,
        severityScore,
        availabilityPct,
        firstMessageMachine,
      };
    });
  }, [units, allMachines, networkDevices, nowTimestamp]);

  const globalKpis = useMemo(() => {
    const fleet = computeUnitOperationalSummary(allMachines, nowTimestamp);
    const unitsWithIncident = unitCards.filter((c) => c.hasIncident).length;
    const unitsCritical = unitCards.filter((c) => c.summary.critical > 0).length;
    const unitsOff24 = unitCards.filter((c) => c.summary.offline24h > 0).length;
    const unitsWithMsgs = unitCards.filter((c) => c.summary.totalPendingMessages > 0).length;
    const unitsHealthy = unitCards.filter(
      (c) => c.summary.total > 0 && !c.hasIncident && c.summary.offline === 0
    ).length;
    const availabilityPct =
      fleet.total > 0 ? Math.round((fleet.online / fleet.total) * 100) : 100;
    const neighborhoodCount = new Set(unitCards.map((c) => c.neighborhoodKey)).size;

    return {
      ...fleet,
      availabilityPct,
      unitsTotal: unitCards.length,
      unitsWithIncident,
      unitsCritical,
      unitsOff24,
      unitsWithMsgs,
      unitsHealthy,
      neighborhoodCount,
    };
  }, [allMachines, unitCards, nowTimestamp]);

  const neighborhoodOptions = useMemo(() => {
    const map = new Map();
    for (const c of unitCards) {
      if (!map.has(c.neighborhoodKey)) {
        map.set(c.neighborhoodKey, {
          key: c.neighborhoodKey,
          label: c.neighborhoodLabel,
          count: 0,
        });
      }
      map.get(c.neighborhoodKey).count += 1;
    }
    return [...map.values()].sort((a, b) => {
      if (a.key === NO_NEIGHBORHOOD_KEY) return 1;
      if (b.key === NO_NEIGHBORHOOD_KEY) return -1;
      return a.label.localeCompare(b.label, 'pt-BR', { sensitivity: 'base' });
    });
  }, [unitCards]);

  const contextCards = useMemo(() => {
    const q = normalizeText(search.trim());
    return unitCards.filter((c) => {
      if (neighborhoodFilter !== 'ALL' && c.neighborhoodKey !== neighborhoodFilter) {
        return false;
      }
      if (q) {
        const hay = normalizeText(
          `${c.name} ${c.code} ${c.typeLabel} ${c.neighborhoodLabel}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [unitCards, neighborhoodFilter, search]);

  const contextMachines = useMemo(() => {
    const allowedIds = new Set(contextCards.map((c) => Number(c.id)));
    return allMachines.filter((m) => allowedIds.has(Number(m.unit_id)));
  }, [allMachines, contextCards]);

  const reactiveKpis = useMemo(() => {
    const fleet = computeUnitOperationalSummary(contextMachines, nowTimestamp);
    const unitsWithIncident = contextCards.filter((c) => c.hasIncident).length;
    const unitsCritical = contextCards.filter((c) => c.summary.critical > 0).length;
    const unitsAttention = contextCards.filter(
      (c) => c.summary.critical > 0 || c.summary.warning > 0
    ).length;
    const unitsOffline = contextCards.filter((c) => c.summary.offline > 0).length;
    const unitsOff24 = contextCards.filter((c) => c.summary.offline24h > 0).length;
    const unitsWithMsgs = contextCards.filter((c) => c.summary.totalPendingMessages > 0).length;
    const unitsHealthy = contextCards.filter(
      (c) => c.summary.total > 0 && !c.hasIncident && c.summary.offline === 0
    ).length;
    const availabilityPct =
      fleet.total > 0 ? Math.round((fleet.online / fleet.total) * 100) : null;
    const neighborhoodCount = new Set(contextCards.map((c) => c.neighborhoodKey)).size;

    return {
      ...fleet,
      availabilityPct,
      unitsTotal: contextCards.length,
      unitsWithIncident,
      unitsCritical,
      unitsAttention,
      unitsOffline,
      unitsOff24,
      unitsWithMsgs,
      unitsHealthy,
      neighborhoodCount,
    };
  }, [contextMachines, contextCards, nowTimestamp]);

  const chartUnitCounts = useMemo(
    () =>
      contextCards.map((c) => ({
        id: c.id,
        name: c.name,
        total: c.summary.total,
        normal: c.summary.normal,
        warning: c.summary.warning,
        critical: c.summary.critical,
        offline: c.summary.offline,
      })),
    [contextCards]
  );

  const hasContextFilters = Boolean(search.trim()) || neighborhoodFilter !== 'ALL';
  const hasActiveFilters = hasContextFilters || severityFilter !== 'ALL';

  const filteredCards = useMemo(() => {
    return contextCards.filter((c) => {
      if (severityFilter === 'ALERTS' && !c.hasIncident) return false;
      if (severityFilter === 'ATTENTION' && c.summary.critical === 0 && c.summary.warning === 0) return false;
      if (severityFilter === 'CRITICAL' && c.summary.critical === 0) return false;
      if (severityFilter === 'WARNING' && c.summary.warning === 0) return false;
      if (severityFilter === 'NORMAL' && c.summary.normal === 0) return false;
      if (severityFilter === 'OFFLINE' && c.summary.offline === 0) return false;
      if (severityFilter === 'OFFLINE_24H' && c.summary.offline24h === 0) return false;
      if (severityFilter === 'MESSAGES' && c.summary.totalPendingMessages === 0) return false;
      if (
        severityFilter === 'HEALTHY' &&
        (c.summary.total === 0 || c.hasIncident || c.summary.offline > 0)
      ) {
        return false;
      }
      return true;
    });
  }, [contextCards, severityFilter]);

  const neighborhoodGroups = useMemo(() => {
    const map = new Map();
    for (const card of filteredCards) {
      if (!map.has(card.neighborhoodKey)) {
        map.set(card.neighborhoodKey, {
          key: card.neighborhoodKey,
          label: card.neighborhoodLabel,
          cards: [],
          total: 0,
          online: 0,
          critical: 0,
          warning: 0,
          offline24h: 0,
          pendingMessages: 0,
          severityScore: 0,
        });
      }
      const g = map.get(card.neighborhoodKey);
      g.cards.push(card);
      g.total += card.summary.total;
      g.online += card.summary.online;
      g.critical += card.summary.critical;
      g.warning += card.summary.warning;
      g.offline24h += card.summary.offline24h;
      g.pendingMessages += card.summary.totalPendingMessages;
      g.severityScore += card.severityScore;
    }

    const sortCards = (list) =>
      [...list].sort((a, b) => {
        if (sortBy === 'ALPHA') return a.name.localeCompare(b.name, 'pt-BR');
        if (sortBy === 'MACHINES') {
          return b.summary.total - a.summary.total || a.name.localeCompare(b.name, 'pt-BR');
        }
        return (
          b.severityScore - a.severityScore ||
          b.summary.total - a.summary.total ||
          a.name.localeCompare(b.name, 'pt-BR')
        );
      });

    const groups = [...map.values()].map((g) => ({
      ...g,
      availabilityPct: g.total > 0 ? Math.round((g.online / g.total) * 100) : null,
      cards: sortCards(g.cards),
    }));

    return groups.sort((a, b) => {
      if (sortBy === 'ALPHA') {
        if (a.key === NO_NEIGHBORHOOD_KEY) return 1;
        if (b.key === NO_NEIGHBORHOOD_KEY) return -1;
        return a.label.localeCompare(b.label, 'pt-BR');
      }
      if (sortBy === 'MACHINES') {
        return b.total - a.total || a.label.localeCompare(b.label, 'pt-BR');
      }
      if (b.severityScore !== a.severityScore) return b.severityScore - a.severityScore;
      if (a.key === NO_NEIGHBORHOOD_KEY) return 1;
      if (b.key === NO_NEIGHBORHOOD_KEY) return -1;
      return a.label.localeCompare(b.label, 'pt-BR');
    });
  }, [filteredCards, sortBy]);

  // Lista ordenada para o Modo TV / NOC (sempre por prioridade operacional)
  const tvCards = useMemo(() => {
    const base = tvOnlyIncidents ? unitCards.filter((c) => c.hasIncident) : unitCards;
    return [...base].sort(
      (a, b) =>
        b.severityScore - a.severityScore ||
        b.summary.total - a.summary.total ||
        a.name.localeCompare(b.name, 'pt-BR')
    );
  }, [unitCards, tvOnlyIncidents]);

  const tvCols = viewportWidth >= 1380 ? 4 : 3;
  const tvPageSize = tvCols * 2;
  const tvTotalPages = Math.max(1, Math.ceil(tvCards.length / tvPageSize));
  const safeTvPage = tvPage % tvTotalPages;
  const tvSlice = tvCards.slice(safeTvPage * tvPageSize, (safeTvPage + 1) * tvPageSize);

  const exitTvMode = () => {
    setTvMode(false);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  const enterTvMode = () => {
    setTvPage(0);
    setTvCountdown(TV_ROTATION_SECONDS);
    setTvMode(true);
    if (document.documentElement?.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    if (!tvMode) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') exitTvMode();
      else if (e.key === 'ArrowRight' && tvTotalPages > 1) {
        setTvPage((p) => (p + 1) % tvTotalPages);
        setTvCountdown(TV_ROTATION_SECONDS);
      } else if (e.key === 'ArrowLeft' && tvTotalPages > 1) {
        setTvPage((p) => (p - 1 + tvTotalPages) % tvTotalPages);
        setTvCountdown(TV_ROTATION_SECONDS);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tvMode, tvTotalPages]);

  useEffect(() => {
    if (!tvMode || tvPaused || tvTotalPages <= 1) return undefined;
    const id = setInterval(() => {
      setTvCountdown((prev) => {
        if (prev <= 1) {
          setTvPage((p) => (p + 1) % tvTotalPages);
          return TV_ROTATION_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [tvMode, tvPaused, tvTotalPages]);

  const clockStr = new Date(nowTimestamp).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  if (tvMode) {
    const progressPct =
      tvTotalPages <= 1 || tvPaused
        ? 0
        : Math.round(((TV_ROTATION_SECONDS - tvCountdown) / TV_ROTATION_SECONDS) * 100);

    return (
      <TvShell $dark={tvDark} data-noc-tv="active" role="region" aria-label="Painel NOC em Modo TV">
        <TvHeader $dark={tvDark}>
          <div className="tv-brand">
            <BrandMark size={24} />
            <span className="tv-title">Pulso RMM · NOC</span>
            <span className="tv-clock" aria-label="Horário atual">
              {clockStr}
            </span>
          </div>

          <div className="tv-kpis">
            <span className="tv-kpi" style={{ color: tvDark ? '#74C69D' : '#1B4332' }}>
              {globalKpis.availabilityPct}% online ({globalKpis.online}/{globalKpis.total})
            </span>
            <span
              className="tv-kpi"
              style={{
                color:
                  globalKpis.critical > 0
                    ? tvDark
                      ? '#FCA5A5'
                      : OPERATIONAL_VISUALS.CRITICAL.text
                    : tvDark
                      ? '#9BA8A0'
                      : '#5B655F',
              }}
            >
              Críticos: {globalKpis.critical}
            </span>
            <span
              className="tv-kpi"
              style={{
                color:
                  globalKpis.offline24h > 0
                    ? tvDark
                      ? '#FDBA74'
                      : OPERATIONAL_VISUALS.OFFLINE_24H.text
                    : tvDark
                      ? '#9BA8A0'
                      : '#5B655F',
              }}
            >
              Offline &gt;24h: {globalKpis.offline24h}
            </span>
            <span
              className="tv-kpi"
              style={{
                color:
                  globalKpis.totalPendingMessages > 0
                    ? tvDark
                      ? '#5EEAD4'
                      : MESSAGE_ACCENT
                    : tvDark
                      ? '#9BA8A0'
                      : '#5B655F',
              }}
            >
              Mensagens: {globalKpis.totalPendingMessages}
            </span>
          </div>

          <div className="tv-controls">
            <TvControlBtn
              type="button"
              $dark={tvDark}
              $active={tvOnlyIncidents}
              data-noc-tv-btn="incidents"
              onClick={() => {
                setTvOnlyIncidents((v) => !v);
                setTvPage(0);
              }}
            >
              Só incidentes ({globalKpis.unitsWithIncident})
            </TvControlBtn>

            <TvControlBtn
              type="button"
              $dark={tvDark}
              data-noc-tv-btn="theme"
              onClick={() => setTvDark((d) => !d)}
              title="Alternar tema Claro / Escuro do Modo TV"
            >
              {tvDark ? <IconSun size={13} /> : <IconMoon size={13} />}
              <span>{tvDark ? 'Claro' : 'Escuro'}</span>
            </TvControlBtn>

            {tvTotalPages > 1 && (
              <>
                <TvControlBtn
                  type="button"
                  $dark={tvDark}
                  aria-label="Página anterior"
                  onClick={() => {
                    setTvPage((p) => (p - 1 + tvTotalPages) % tvTotalPages);
                    setTvCountdown(TV_ROTATION_SECONDS);
                  }}
                >
                  <IconChevronLeft size={13} />
                </TvControlBtn>
                <TvControlBtn
                  type="button"
                  $dark={tvDark}
                  $active={tvPaused}
                  data-noc-tv-btn="pause"
                  onClick={() => setTvPaused((p) => !p)}
                  title={tvPaused ? 'Retomar rotação automática' : 'Pausar rotação automática'}
                >
                  {tvPaused ? <IconPlay size={12} /> : <IconPause size={12} />}
                  <span>
                    {tvPaused ? 'Pausado' : `${safeTvPage + 1}/${tvTotalPages}`}
                  </span>
                </TvControlBtn>
                <TvControlBtn
                  type="button"
                  $dark={tvDark}
                  aria-label="Próxima página"
                  onClick={() => {
                    setTvPage((p) => (p + 1) % tvTotalPages);
                    setTvCountdown(TV_ROTATION_SECONDS);
                  }}
                >
                  <IconChevronRight size={13} />
                </TvControlBtn>
              </>
            )}

            <TvControlBtn
              type="button"
              $dark={tvDark}
              data-noc-tv-btn="exit"
              onClick={exitTvMode}
              title="Sair do Modo TV (Esc)"
            >
              <IconClose size={13} />
              <span>Sair</span>
            </TvControlBtn>
          </div>

          <TvProgressBar aria-hidden="true">
            <i style={{ width: `${progressPct}%` }} />
          </TvProgressBar>
        </TvHeader>

        {tvSlice.length === 0 ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              fontSize: '1.05rem',
              color: tvDark ? '#B2BEB7' : '#5B655F',
            }}
          >
            <IconCheckCircle size={32} color="#2D6A4F" />
            <strong>Nenhuma unidade com incidente ativo no momento.</strong>
          </div>
        ) : (
          <TvStage $cols={tvCols}>
            {tvSlice.map((card) => {
              const pres = getUnitStatusPresentation(card.health);
              const { summary } = card;
              const tot = Math.max(1, summary.total);
              const offLt24 = Math.max(0, summary.offline - summary.offline24h);
              const darkAdjustedColor =
                tvDark && card.health === 'CRITICAL'
                  ? '#FCA5A5'
                  : tvDark && card.health === 'OFFLINE_24H'
                    ? '#FDBA74'
                    : tvDark && card.health === 'WARNING'
                      ? '#FCD34D'
                      : tvDark && card.health === 'NORMAL'
                        ? '#74C69D'
                        : pres.color;

              return (
                <TvCard
                  key={card.id}
                  type="button"
                  $dark={tvDark}
                  $stripe={pres.stripe}
                  $stateColor={darkAdjustedColor}
                  onClick={() => {
                    exitTvMode();
                    if (onOpenUnitInMap) onOpenUnitInMap(card.unit);
                  }}
                >
                  <div>
                    <div className="tvc-bairro">
                      <IconMapPin size={12} />
                      <span>{card.neighborhoodLabel}</span>
                      <span>· {card.typeLabel}</span>
                    </div>
                    <div className="tvc-name">{card.name}</div>
                  </div>

                  <div>
                    <div className="tvc-big-row">
                      <span className="tvc-avail">
                        {card.availabilityPct === null ? '—' : `${card.availabilityPct}%`}
                      </span>
                      <span className="tvc-status">{pres.label}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div className="tvc-bar">
                      {summary.total > 0 && (
                        <>
                          <div
                            style={{
                              width: `${(summary.normal / tot) * 100}%`,
                              background: '#2D6A4F',
                            }}
                          />
                          <div
                            style={{
                              width: `${(summary.warning / tot) * 100}%`,
                              background: '#D97706',
                            }}
                          />
                          <div
                            style={{
                              width: `${(summary.critical / tot) * 100}%`,
                              background: '#DC2626',
                            }}
                          />
                          <div
                            style={{
                              width: `${(summary.offline24h / tot) * 100}%`,
                              background: '#EA580C',
                            }}
                          />
                          <div
                            style={{
                              width: `${(offLt24 / tot) * 100}%`,
                              background: '#64748B',
                            }}
                          />
                        </>
                      )}
                    </div>
                    <div className="tvc-stats">
                      <span>
                        {summary.online} de {summary.total} online
                      </span>
                      {summary.critical > 0 && (
                        <span style={{ color: tvDark ? '#FCA5A5' : '#991B1B' }}>
                          {summary.critical} {summary.critical === 1 ? 'crítico' : 'críticos'}
                        </span>
                      )}
                      {summary.offline24h > 0 && (
                        <span style={{ color: tvDark ? '#FDBA74' : '#9A3412' }}>
                          {summary.offline24h} {summary.offline24h === 1 ? 'parado >24h' : 'parados >24h'}
                        </span>
                      )}
                      {summary.totalPendingMessages > 0 && (
                        <span style={{ color: tvDark ? '#5EEAD4' : MESSAGE_ACCENT }}>
                          {summary.totalPendingMessages}{' '}
                          {summary.totalPendingMessages === 1 ? 'mensagem' : 'mensagens'}
                        </span>
                      )}
                    </div>
                  </div>
                </TvCard>
              );
            })}
          </TvStage>
        )}
      </TvShell>
    );
  }

  const SEVERITY_LABELS = {
    ALERTS: 'Com alertas',
    ATTENTION: 'Atenção / Crítico',
    CRITICAL: 'Críticas',
    WARNING: 'Em atenção',
    NORMAL: 'Com estações saudáveis',
    OFFLINE: 'Com estações offline',
    OFFLINE_24H: 'Offline >24h',
    MESSAGES: 'Com mensagens',
    HEALTHY: 'Totalmente saudáveis',
  };

  const selectedNeighborhoodLabel =
    neighborhoodFilter === 'ALL'
      ? null
      : neighborhoodOptions.find((n) => n.key === neighborhoodFilter)?.label ||
        formatNeighborhoodLabel(neighborhoodFilter);

  const handleClearAllFilters = () => {
    setSearch('');
    setNeighborhoodFilter('ALL');
    setSeverityFilter('ALL');
  };

  return (
    <PageContainer data-noc-view="root">
      <PageHeader>
        <div className="head-copy">
          <h1>Saúde da rede por bairro</h1>
          <p>
            {hasContextFilters
              ? `${reactiveKpis.unitsTotal} de ${globalKpis.unitsTotal} ${globalKpis.unitsTotal === 1 ? 'unidade' : 'unidades'}`
              : `${globalKpis.unitsTotal} ${globalKpis.unitsTotal === 1 ? 'unidade' : 'unidades'}`}{' '}
            · {hasContextFilters ? reactiveKpis.neighborhoodCount : globalKpis.neighborhoodCount}{' '}
            {(hasContextFilters ? reactiveKpis.neighborhoodCount : globalKpis.neighborhoodCount) === 1
              ? 'bairro'
              : 'bairros'}{' '}
            · {hasContextFilters ? reactiveKpis.total : globalKpis.total}{' '}
            {(hasContextFilters ? reactiveKpis.total : globalKpis.total) === 1
              ? 'estação monitorada'
              : 'estações monitoradas'}
            {socketConnected ? ' · Tempo real ativo' : ''}
          </p>
        </div>

        <div className="head-actions">
          <ActionBtn type="button" onClick={() => onRefreshFleet && onRefreshFleet()}>
            <IconRefresh size={13} />
            <span>Atualizar</span>
          </ActionBtn>
          <ActionBtn
            type="button"
            $primary
            data-noc-action="enter-tv"
            onClick={enterTvMode}
            title="Abrir painel em tela cheia para monitor ou TV da sala de TI"
          >
            <IconTv size={14} />
            <span>Modo TV / NOC</span>
          </ActionBtn>
        </div>
      </PageHeader>

      <ControlsBar role="toolbar" aria-label="Filtros da visão geral da rede">
        <ControlsLeft>
          <SearchWrap>
            <IconSearch size={13} />
            <input
              type="text"
              data-noc-search="input"
              aria-label="Buscar bairro, unidade ou sigla"
              placeholder="Buscar bairro, unidade ou sigla..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </SearchWrap>

          <FilterSelect
            aria-label="Filtrar por bairro"
            data-noc-neighborhood-filter="select"
            value={neighborhoodFilter}
            onChange={(e) => setNeighborhoodFilter(e.target.value)}
          >
            <option value="ALL">Todos os bairros ({neighborhoodOptions.length})</option>
            {neighborhoodOptions.map((n) => (
              <option key={n.key} value={n.key}>
                {n.label} ({n.count})
              </option>
            ))}
          </FilterSelect>

          <FilterGroup>
            {[
              { id: 'ALL', label: 'Todas', count: reactiveKpis.unitsTotal },
              {
                id: 'ALERTS',
                label: 'Com alertas',
                count: reactiveKpis.unitsWithIncident,
                tone: '#1E2420',
                bg: 'rgba(30, 36, 32, 0.08)',
              },
              {
                id: 'CRITICAL',
                label: 'Críticas',
                count: reactiveKpis.unitsCritical,
                tone: OPERATIONAL_VISUALS.CRITICAL.text,
                bg: OPERATIONAL_VISUALS.CRITICAL.pillBg,
              },
              {
                id: 'OFFLINE_24H',
                label: 'Offline >24h',
                count: reactiveKpis.unitsOff24,
                tone: OPERATIONAL_VISUALS.OFFLINE_24H.text,
                bg: OPERATIONAL_VISUALS.OFFLINE_24H.pillBg,
              },
              {
                id: 'MESSAGES',
                label: 'Com mensagens',
                count: reactiveKpis.unitsWithMsgs,
                tone: MESSAGE_ACCENT,
                bg: 'rgba(15, 118, 110, 0.11)',
              },
              {
                id: 'HEALTHY',
                label: 'Saudáveis',
                count: reactiveKpis.unitsHealthy,
                tone: OPERATIONAL_VISUALS.NORMAL.text,
                bg: OPERATIONAL_VISUALS.NORMAL.pillBg,
              },
            ].map((f) => {
              const isActive = severityFilter === f.id;
              return (
                <FilterBtn
                  key={f.id}
                  type="button"
                  data-noc-filter={f.id}
                  aria-pressed={isActive}
                  $active={isActive}
                  $zero={f.count === 0 && f.id !== 'ALL'}
                  $tone={f.tone}
                  $activeBg={f.bg}
                  onClick={() =>
                    setSeverityFilter((prev) =>
                      prev === f.id && f.id !== 'ALL' ? 'ALL' : f.id
                    )
                  }
                >
                  <span>{f.label}</span>
                  <span className="f-cnt">{f.count}</span>
                </FilterBtn>
              );
            })}
          </FilterGroup>
        </ControlsLeft>

        <SortSelect
          aria-label="Ordenar bairros e unidades"
          data-noc-sort="select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="PRIORITY">Prioridade operacional</option>
          <option value="ALPHA">Ordem alfabética</option>
          <option value="MACHINES">Mais estações</option>
        </SortSelect>
      </ControlsBar>

      {hasActiveFilters && (
        <ActiveFiltersRow aria-label="Filtros ativos">
          <div className="af-left">
            {selectedNeighborhoodLabel && (
              <FilterChipTag
                type="button"
                onClick={() => setNeighborhoodFilter('ALL')}
                title="Remover filtro de bairro"
              >
                <span>Bairro: {selectedNeighborhoodLabel}</span>
                <IconClose size={11} />
              </FilterChipTag>
            )}
            {search.trim() && (
              <FilterChipTag
                type="button"
                onClick={() => setSearch('')}
                title="Remover busca"
              >
                <span>Busca: “{search.trim()}”</span>
                <IconClose size={11} />
              </FilterChipTag>
            )}
            {severityFilter !== 'ALL' && (
              <FilterChipTag
                type="button"
                onClick={() => setSeverityFilter('ALL')}
                title="Remover filtro de status"
              >
                <span>Status: {SEVERITY_LABELS[severityFilter] || severityFilter}</span>
                <IconClose size={11} />
              </FilterChipTag>
            )}
          </div>
          <div className="af-right">
            <span>
              Exibindo <strong>{filteredCards.length}</strong> de {unitCards.length}{' '}
              {unitCards.length === 1 ? 'unidade' : 'unidades'}
            </span>
            <button type="button" className="af-clear" onClick={handleClearAllFilters}>
              Limpar tudo
            </button>
          </div>
        </ActiveFiltersRow>
      )}

      <KpiBand aria-label="Resumo operacional da rede">
        <KpiCell
          type="button"
          $clickable
          $active={severityFilter === 'ALL'}
          $color="#2D6A4F"
          onClick={() => setSeverityFilter('ALL')}
        >
          <span className="k-label">
            <span className="k-dot" />
            Disponibilidade / Online
          </span>
          <span className="k-val">
            {reactiveKpis.availabilityPct === null ? '—' : `${reactiveKpis.availabilityPct}%`}
          </span>
          <span className="k-sub">
            {reactiveKpis.online} de {reactiveKpis.total} online
          </span>
          <span className="k-sub" style={{ fontSize: '0.68rem', opacity: 0.9 }}>
            {reactiveKpis.normal} saudáveis · {reactiveKpis.warning} atenção · {reactiveKpis.critical} críticos
          </span>
        </KpiCell>

        <KpiCell
          type="button"
          $clickable
          $active={
            severityFilter === 'ATTENTION' ||
            severityFilter === 'CRITICAL' ||
            severityFilter === 'WARNING'
          }
          $color={OPERATIONAL_VISUALS.CRITICAL.accent}
          $valColor={
            reactiveKpis.critical > 0
              ? OPERATIONAL_VISUALS.CRITICAL.text
              : reactiveKpis.warning > 0
                ? OPERATIONAL_VISUALS.WARNING.text
                : undefined
          }
          onClick={() =>
            setSeverityFilter((prev) => (prev === 'ATTENTION' ? 'ALL' : 'ATTENTION'))
          }
        >
          <span className="k-label">
            <span className="k-dot" />
            Atenção / Crítico
          </span>
          <span className="k-val">{reactiveKpis.critical + reactiveKpis.warning}</span>
          <span className="k-sub">
            {reactiveKpis.critical} {reactiveKpis.critical === 1 ? 'crítico' : 'críticos'} ·{' '}
            {reactiveKpis.warning} atenção
          </span>
        </KpiCell>

        <KpiCell
          type="button"
          $clickable
          $active={severityFilter === 'OFFLINE' || severityFilter === 'OFFLINE_24H'}
          $color={OPERATIONAL_VISUALS.OFFLINE_24H.beacon}
          $valColor={
            reactiveKpis.offline24h > 0 ? OPERATIONAL_VISUALS.OFFLINE_24H.text : undefined
          }
          onClick={() =>
            setSeverityFilter((prev) => (prev === 'OFFLINE' ? 'ALL' : 'OFFLINE'))
          }
        >
          <span className="k-label">
            <span className="k-dot" />
            Offline
          </span>
          <span className="k-val">{reactiveKpis.offline}</span>
          <span className="k-sub">
            {reactiveKpis.offline24h > 0 ? (
              <>
                <InlineKpiPill
                  $active={severityFilter === 'OFFLINE_24H'}
                  role="button"
                  tabIndex={0}
                  title="Filtrar apenas unidades com máquinas offline há mais de 24h"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSeverityFilter((prev) =>
                      prev === 'OFFLINE_24H' ? 'ALL' : 'OFFLINE_24H'
                    );
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      setSeverityFilter((prev) =>
                        prev === 'OFFLINE_24H' ? 'ALL' : 'OFFLINE_24H'
                      );
                    }
                  }}
                >
                  &gt;24h: {reactiveKpis.offline24h}
                </InlineKpiPill>
                {reactiveKpis.unitsOffline} unid.
              </>
            ) : (
              'Nenhuma parada >24h'
            )}
          </span>
        </KpiCell>

        <KpiCell
          type="button"
          $clickable
          $active={severityFilter === 'MESSAGES'}
          $color={MESSAGE_ACCENT}
          $valColor={
            reactiveKpis.totalPendingMessages > 0 ? MESSAGE_ACCENT : undefined
          }
          onClick={() =>
            setSeverityFilter((prev) => (prev === 'MESSAGES' ? 'ALL' : 'MESSAGES'))
          }
        >
          <span className="k-label">
            <span className="k-dot" />
            Mensagens pendentes
          </span>
          <span className="k-val">{reactiveKpis.totalPendingMessages}</span>
          <span className="k-sub">
            em {reactiveKpis.unitsWithMsgs}{' '}
            {reactiveKpis.unitsWithMsgs === 1 ? 'unidade' : 'unidades'}
          </span>
        </KpiCell>

        <KpiCell
          type="button"
          $clickable
          $active={severityFilter === 'ALERTS'}
          $color="#334155"
          onClick={() =>
            setSeverityFilter((prev) => (prev === 'ALERTS' ? 'ALL' : 'ALERTS'))
          }
        >
          <span className="k-label">
            <span className="k-dot" />
            Unidades com incidente
          </span>
          <span className="k-val">
            {reactiveKpis.unitsWithIncident}/{reactiveKpis.unitsTotal}
          </span>
          <span className="k-sub">
            {reactiveKpis.unitsHealthy} totalmente saudáveis
          </span>
        </KpiCell>
      </KpiBand>

      <ChartsSectionWrap aria-label="Visão gráfica da rede">
        <ChartsToggleHead>
          <div className="ct-meta">
            <span className="ct-title">Visão gráfica da rede</span>
            <span className="ct-sub">
              {contextMachines.length}{' '}
              {contextMachines.length === 1 ? 'estação' : 'estações'} · {contextCards.length}{' '}
              {contextCards.length === 1 ? 'unidade' : 'unidades'}
              {hasContextFilters ? ' (filtrado)' : ''}
            </span>
          </div>
          <button
            type="button"
            className="ct-btn"
            aria-expanded={chartsOpen}
            onClick={() => setChartsOpen((prev) => !prev)}
          >
            <span>{chartsOpen ? 'Recolher gráficos' : 'Mostrar gráficos'}</span>
            <IconChevronDown
              size={13}
              style={{
                transform: chartsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 150ms ease',
              }}
            />
          </button>
        </ChartsToggleHead>

        {chartsOpen && (
          <FleetChartsPanel
            machines={contextMachines}
            unitCounts={chartUnitCounts}
            statusFilter={
              ['NORMAL', 'WARNING', 'CRITICAL', 'OFFLINE', 'ATTENTION'].includes(severityFilter)
                ? severityFilter
                : 'ALL'
            }
            unitBarSubtitle="Clique em uma coluna para abrir a unidade no Mapa 3D"
            onSelectStatus={(nextStatus) => setSeverityFilter(nextStatus || 'ALL')}
            onSelectUnit={(unitId) => {
              const found = unitCards.find((c) => Number(c.id) === Number(unitId));
              if (found && onOpenUnitInMap) onOpenUnitInMap(found.unit);
            }}
          />
        )}
      </ChartsSectionWrap>

      {neighborhoodGroups.length === 0 ? (
        <EmptyStateCard>
          <span>Nenhuma unidade corresponde aos filtros aplicados.</span>
          <ActionBtn type="button" onClick={handleClearAllFilters}>
            Limpar filtros
          </ActionBtn>
        </EmptyStateCard>
      ) : (
        neighborhoodGroups.map((group) => (
          <NeighborhoodSection
            key={group.key}
            data-noc-neighborhood={group.key}
            aria-label={`Bairro ${group.label}`}
          >
            <NeighborhoodHead>
              <div className="nh-left">
                <IconMapPin size={14} color="#2D6A4F" />
                <span className="nh-title">{group.label}</span>
                <span className="nh-meta">
                  {group.cards.length}{' '}
                  {group.cards.length === 1 ? 'unidade' : 'unidades'} · {group.total}{' '}
                  {group.total === 1 ? 'PC' : 'PCs'}
                  {group.availabilityPct !== null ? ` · ${group.availabilityPct}% online` : ''}
                </span>
              </div>

              <div className="nh-badges">
                {group.critical > 0 && (
                  <span
                    className="nh-stat"
                    style={{ color: OPERATIONAL_VISUALS.CRITICAL.text }}
                  >
                    <IconAlertOctagon size={12} />
                    {group.critical} {group.critical === 1 ? 'crítico' : 'críticos'}
                  </span>
                )}
                {group.warning > 0 && (
                  <span
                    className="nh-stat"
                    style={{ color: OPERATIONAL_VISUALS.WARNING.text }}
                  >
                    <IconAlertTriangle size={12} />
                    {group.warning} em atenção
                  </span>
                )}
                {group.offline24h > 0 && (
                  <span
                    className="nh-stat"
                    style={{ color: OPERATIONAL_VISUALS.OFFLINE_24H.text }}
                  >
                    <IconClock size={12} />
                    {group.offline24h} {group.offline24h === 1 ? 'parado >24h' : 'parados >24h'}
                  </span>
                )}
                {group.pendingMessages > 0 && (
                  <span className="nh-stat" style={{ color: MESSAGE_ACCENT }}>
                    <IconMessage size={12} />
                    {group.pendingMessages}{' '}
                    {group.pendingMessages === 1 ? 'mensagem' : 'mensagens'}
                  </span>
                )}
              </div>
            </NeighborhoodHead>

            <UnitsGrid>
              {group.cards.map((card) => {
                const pres = getUnitStatusPresentation(card.health);
                const { summary } = card;
                const tot = Math.max(1, summary.total);
                const offLt24 = Math.max(0, summary.offline - summary.offline24h);
                const sectorCount = (card.unit.sectors || []).length;
                const hasStationNotes =
                  summary.critical > 0 ||
                  summary.warning > 0 ||
                  summary.offline24h > 0 ||
                  offLt24 > 0;
                const energyInfo = energyByUnit[card.id];
                const hasEnergy = Boolean(
                  energyInfo &&
                    (Number(energyInfo.live_watts || 0) > 0 ||
                      Number(energyInfo.installed_month_brl || 0) > 0)
                );
                const hasNet = Number(card.netSummary?.total || 0) > 0;
                const pctColor =
                  card.availabilityPct === null
                    ? '#5B655F'
                    : card.health === 'CRITICAL'
                      ? OPERATIONAL_VISUALS.CRITICAL.text
                      : card.health === 'OFFLINE_24H'
                        ? OPERATIONAL_VISUALS.OFFLINE_24H.text
                        : card.health === 'WARNING'
                          ? OPERATIONAL_VISUALS.WARNING.text
                          : '#1B4332';

                const openInv = (status, tab = 'EQUIPMENT') =>
                  onOpenInventoryWithFilter &&
                  onOpenInventoryWithFilter({ unit: card.unit, status, tab });

                const headerStatusFilter =
                  card.health === 'CRITICAL'
                    ? 'CRITICAL'
                    : card.health === 'WARNING'
                      ? 'WARNING'
                      : card.health === 'OFFLINE_24H'
                        ? 'OFFLINE_24H'
                        : card.health === 'OFFLINE'
                          ? 'OFFLINE'
                          : 'ONLINE';

                return (
                  <UnitCard
                    key={card.id}
                    data-noc-unit-card={card.id}
                    $stripe={pres.stripe}
                    $stateColor={pres.color}
                    $pillBg={pres.pillBg}
                    $pctColor={pctColor}
                  >
                    <div className="uc-top">
                      <div className="uc-title-wrap">
                        <span className="uc-name" title={card.name}>
                          {card.name}
                        </span>
                        <span
                          className="uc-sub"
                          title={card.code ? `Código da unidade: ${card.code}` : undefined}
                        >
                          {card.typeLabel} · {sectorCount}{' '}
                          {sectorCount === 1 ? 'setor' : 'setores'}
                        </span>
                      </div>
                      {summary.total > 0 && onOpenInventoryWithFilter ? (
                        <button
                          type="button"
                          className="uc-state"
                          data-noc-unit-status={card.health}
                          onClick={() => openInv(headerStatusFilter)}
                          title={`Ver estações (${pres.label}) de ${card.name} no Inventário`}
                        >
                          {card.health === 'CRITICAL' && <IconAlertOctagon size={12} />}
                          {card.health === 'WARNING' && <IconAlertTriangle size={12} />}
                          {card.health === 'OFFLINE_24H' && <IconClock size={12} />}
                          {card.health === 'NORMAL' && <IconCheckCircle size={12} />}
                          <span>{pres.label}</span>
                        </button>
                      ) : (
                        <span className="uc-state" data-noc-unit-status={card.health}>
                          {card.health === 'CRITICAL' && <IconAlertOctagon size={12} />}
                          {card.health === 'WARNING' && <IconAlertTriangle size={12} />}
                          {card.health === 'OFFLINE_24H' && <IconClock size={12} />}
                          {card.health === 'NORMAL' && <IconCheckCircle size={12} />}
                          <span>{pres.label}</span>
                        </span>
                      )}
                    </div>

                    <div className="uc-avail-block">
                      <div className="uc-avail-row">
                        <span className="uc-avail-copy">
                          {summary.total > 0 ? (
                            onOpenInventoryWithFilter ? (
                              <button
                                type="button"
                                className="uc-link-btn"
                                onClick={() => openInv(summary.online > 0 ? 'ONLINE' : 'ALL')}
                                title={`Ver estações ${summary.online > 0 ? 'online' : ''} de ${card.name} no Inventário`}
                              >
                                <strong>
                                  {summary.online} de {summary.total}
                                </strong>{' '}
                                {summary.total === 1 ? 'estação online' : 'estações online'}
                              </button>
                            ) : (
                              <>
                                <strong>
                                  {summary.online} de {summary.total}
                                </strong>{' '}
                                {summary.total === 1 ? 'estação online' : 'estações online'}
                              </>
                            )
                          ) : (
                            'Sem estações vinculadas'
                          )}
                        </span>
                        <span className="uc-avail-pct" data-noc-unit-pct={card.id}>
                          {card.availabilityPct === null ? '—' : `${card.availabilityPct}%`}
                        </span>
                      </div>

                      <div className="uc-bar" aria-hidden="true">
                        {summary.total > 0 && (
                          <>
                            {summary.normal > 0 && (
                              <div
                                className="uc-seg"
                                title={`${summary.normal} operando normalmente`}
                                style={{
                                  width: `${(summary.normal / tot) * 100}%`,
                                  background: '#2D6A4F',
                                }}
                              />
                            )}
                            {summary.warning > 0 && (
                              <div
                                className="uc-seg"
                                title={`${summary.warning} em atenção`}
                                style={{
                                  width: `${(summary.warning / tot) * 100}%`,
                                  background: '#D97706',
                                }}
                              />
                            )}
                            {summary.critical > 0 && (
                              <div
                                className="uc-seg"
                                title={`${summary.critical} em estado crítico`}
                                style={{
                                  width: `${(summary.critical / tot) * 100}%`,
                                  background: '#DC2626',
                                }}
                              />
                            )}
                            {summary.offline24h > 0 && (
                              <div
                                className="uc-seg"
                                title={`${summary.offline24h} parados há mais de 24h`}
                                style={{
                                  width: `${(summary.offline24h / tot) * 100}%`,
                                  background: '#EA580C',
                                }}
                              />
                            )}
                            {offLt24 > 0 && (
                              <div
                                className="uc-seg"
                                title={`${offLt24} desligados`}
                                style={{
                                  width: `${(offLt24 / tot) * 100}%`,
                                  background: '#94A3B8',
                                }}
                              />
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    <div className="uc-tags" data-noc-unit-breakdown={card.id}>
                      {hasStationNotes ? (
                        <>
                          {summary.critical > 0 && (
                            <button
                              type="button"
                              className="uc-tag uc-tag--crit"
                              onClick={() => openInv('CRITICAL')}
                              title={`Ver ${summary.critical} estação(ões) crítica(s) de ${card.name} no Inventário`}
                            >
                              <i aria-hidden="true" />
                              {summary.critical}{' '}
                              {summary.critical === 1 ? 'crítico' : 'críticos'}
                            </button>
                          )}
                          {summary.warning > 0 && (
                            <button
                              type="button"
                              className="uc-tag uc-tag--warn"
                              onClick={() => openInv('WARNING')}
                              title={`Ver ${summary.warning} estação(ões) em atenção de ${card.name} no Inventário`}
                            >
                              <i aria-hidden="true" />
                              {summary.warning} em atenção
                            </button>
                          )}
                          {summary.offline24h > 0 && (
                            <button
                              type="button"
                              className="uc-tag uc-tag--off24"
                              onClick={() => openInv('OFFLINE_24H')}
                              title={`Ver ${summary.offline24h} estação(ões) paradas >24h de ${card.name} no Inventário`}
                            >
                              <i aria-hidden="true" />
                              {summary.offline24h}{' '}
                              {summary.offline24h === 1 ? 'parado >24h' : 'parados >24h'}
                            </button>
                          )}
                          {offLt24 > 0 && (
                            <button
                              type="button"
                              className="uc-tag uc-tag--off"
                              onClick={() => openInv('OFFLINE')}
                              title={`Ver estações desligadas de ${card.name} no Inventário`}
                            >
                              <i aria-hidden="true" />
                              {offLt24} {offLt24 === 1 ? 'desligado' : 'desligados'}
                            </button>
                          )}
                        </>
                      ) : summary.total > 0 ? (
                        onOpenInventoryWithFilter ? (
                          <button
                            type="button"
                            className="uc-link-btn uc-healthy-note"
                            onClick={() => openInv('ONLINE')}
                            title={`Ver estações saudáveis de ${card.name} no Inventário`}
                          >
                            Todas as estações operando normalmente
                          </button>
                        ) : (
                          <span className="uc-healthy-note">
                            Todas as estações operando normalmente
                          </span>
                        )
                      ) : (
                        <span className="uc-empty-note">
                          Nenhuma estação cadastrada nesta unidade
                        </span>
                      )}
                    </div>

                    {(hasNet || hasEnergy) && (
                      <div className="uc-infra" data-noc-unit-infra={card.id}>
                        {hasNet && (
                          <div
                            className="uc-infra-row"
                            title={
                              onOpenInventoryWithFilter
                                ? `Ver ativos de rede de ${card.name} no Inventário`
                                : 'Impressoras, switches, roteadores e nobreaks monitorados nesta unidade'
                            }
                            style={onOpenInventoryWithFilter ? { cursor: 'pointer' } : undefined}
                            role={onOpenInventoryWithFilter ? 'button' : undefined}
                            tabIndex={onOpenInventoryWithFilter ? 0 : undefined}
                            onClick={
                              onOpenInventoryWithFilter
                                ? () => openInv('ALL', 'NETWORK_DEVICES')
                                : undefined
                            }
                            onKeyDown={
                              onOpenInventoryWithFilter
                                ? (e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      openInv('ALL', 'NETWORK_DEVICES');
                                    }
                                  }
                                : undefined
                            }
                          >
                            <span className="uc-ir-left">
                              <IconWifi size={13} />
                              <span>
                                {card.netSummary.total}{' '}
                                {card.netSummary.total === 1
                                  ? 'ativo de rede'
                                  : 'ativos de rede'}
                              </span>
                            </span>
                            <span className="uc-ir-right">
                              {card.netSummary.offline + card.netSummary.critical > 0 ? (
                                <span className="uc-ir-alert">
                                  {card.netSummary.issues}{' '}
                                  {card.netSummary.issues === 1 ? 'com alerta' : 'com alerta'}
                                </span>
                              ) : card.netSummary.warning > 0 ? (
                                <span className="uc-ir-warn">
                                  {card.netSummary.warning} em atenção
                                </span>
                              ) : (
                                <span className="uc-ir-ok">Todos online</span>
                              )}
                            </span>
                          </div>
                        )}
                        {hasEnergy && (
                          <div
                            className="uc-infra-row"
                            title={`Potência agora: ${Math.round(energyInfo.live_watts || 0)} W · Projeção da frota: R$ ${Number(energyInfo.installed_month_brl || 0).toFixed(2)}/mês`}
                          >
                            <span className="uc-ir-left">
                              <IconPower size={13} />
                              <span>Consumo elétrico</span>
                            </span>
                            <span className="uc-ir-energy">
                              <strong>{Math.round(energyInfo.live_watts || 0)} W</strong> · R${' '}
                              {Number(energyInfo.installed_month_brl || 0).toLocaleString(
                                'pt-BR',
                                { maximumFractionDigits: 0 }
                              )}
                              /mês
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="uc-foot">
                      <CardActionLink
                        type="button"
                        data-noc-open-map={card.id}
                        onClick={() => onOpenUnitInMap && onOpenUnitInMap(card.unit)}
                      >
                        <span>Abrir mapa 3D</span>
                        <IconArrowRight size={13} className="m-arrow" />
                      </CardActionLink>

                      {summary.totalPendingMessages > 0 && card.firstMessageMachine && (
                        <CardActionLink
                          type="button"
                          $accent={MESSAGE_ACCENT}
                          data-noc-open-chat={card.id}
                          onClick={() =>
                            onOpenMachineChatInMap &&
                            onOpenMachineChatInMap(card.unit, card.firstMessageMachine)
                          }
                          title={`Responder ${summary.totalPendingMessages} mensagem(ns) pendente(s) em ${card.name}`}
                        >
                          <IconMessage size={12} />
                          <span>
                            Chat ({summary.totalPendingMessages})
                          </span>
                        </CardActionLink>
                      )}
                    </div>
                  </UnitCard>
                );
              })}
            </UnitsGrid>
          </NeighborhoodSection>
        ))
      )}
    </PageContainer>
  );
}
