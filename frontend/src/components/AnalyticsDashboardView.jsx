import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding, isAgentOutdated } from '../styles/theme';
import {
  deriveMachineOperationalState,
  resolveMachineChassis,
  resolveNominalRamGb,
} from '../utils/machineState';
import { sortByLabel } from '../utils/sortOptions';
import { rmmApi } from '../services/api';
import { computeEnergyInsights, formatBrl, formatWattsShort } from '../utils/energyInsights';
import {
  NO_NEIGHBORHOOD_KEY,
  formatNeighborhoodLabel,
  getUnitNeighborhoodKey,
} from './UnitNeighborhoodPicker';
import {
  IconRefresh,
  IconArrowRight,
  IconCheckCircle,
  IconMonitor,
  IconPrinter,
  IconWifi,
} from './Icons';

/* =========================== ESTILOS =========================== */

const PageContainer = styled.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 52px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({ theme }) => theme.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 18px 20px 38px;
    gap: 15px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 32px;
    gap: 12px;
  }
`;

const PageHeader = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  .h-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  h1 {
    margin: 0;
    font-size: 1.42rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  p {
    margin: 0;
    font-size: 0.82rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .h-controls {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
`;

const ScopeSelect = styled.select`
  height: 34px;
  padding: 0 11px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  min-width: 162px;
  max-width: 240px;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  @media (max-width: 640px) {
    min-width: 0;
    flex: 1;
  }
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, transform 90ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
  }

  &:active {
    transform: scale(0.985);
  }
`;

const SubTabBar = styled.nav`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const SubTabBtn = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 14px;
  border: none;
  background: transparent;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.82rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;
  white-space: nowrap;
  transition: color 140ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    border-radius: 2px 2px 0 0;
    background: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : 'transparent'};
  }
`;

const KpiGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

const KpiCard = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: transform 140ms ease, border-color 140ms ease, box-shadow 140ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.colors.borderStrong};
    box-shadow: 0 6px 18px rgba(20, 26, 22, 0.05);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  .k-title {
    font-size: 0.78rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .k-value {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 2rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .k-pill {
    display: inline-flex;
    align-items: center;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 0.71rem;
    font-weight: 600;
    background: ${({ $pillBg }) => $pillBg || 'rgba(45, 106, 79, 0.10)'};
    color: ${({ $pillColor }) => $pillColor || '#1B4332'};
    font-variant-numeric: tabular-nums;
  }
`;

const SurfaceCard = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;

  @media (max-width: 640px) {
    padding: 15px 14px;
    gap: 12px;
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  .ch-titles {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  h2 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .ch-sub {
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const LinkBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.brandPrimary};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

const MidGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.92fr);
  gap: 16px;

  @media (max-width: 1020px) {
    grid-template-columns: 1fr;
  }
`;

const HealthBarTrack = styled.div`
  height: 11px;
  border-radius: 999px;
  background: rgba(30, 36, 32, 0.07);
  overflow: hidden;
  display: flex;
  gap: 2px;

  .hb-seg {
    height: 100%;
    transition: width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
`;

const HealthLegendRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-variant-numeric: tabular-nums;

  .hl-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .hl-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  strong {
    color: ${({ theme }) => theme.colors.textPrimary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 700;
  }
`;

const MiniCategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 2px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const MiniCategoryTile = styled.button`
  border: 1px solid rgba(30, 36, 32, 0.07);
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: background 140ms ease, border-color 140ms ease, transform 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurface};
    border-color: ${({ theme }) => theme.colors.borderStrong};
    transform: translateY(-1px);
  }

  .mc-head {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.75rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .mc-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.45rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({ theme }) => theme.colors.textPrimary};
    line-height: 1.1;
  }

  .mc-foot {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ $footColor }) => $footColor || '#2D6A4F'};
  }
`;

const AlertList = styled.div`
  display: flex;
  flex-direction: column;
`;

const AlertListItem = styled.button`
  width: 100%;
  border: none;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  background: transparent;
  padding: 11px 6px;
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  align-items: start;
  gap: 10px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  border-radius: 6px;
  transition: background 130ms ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }

  .al-msg {
    font-size: 0.81rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
    line-height: 1.3;
  }

  .al-meta {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 2px;
  }
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({ $bg }) => $bg || 'rgba(45, 106, 79, 0.10)'};
  color: ${({ $color }) => $color || '#1B4332'};
`;

const FilterPillRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

const FilterPillBtn = styled.button`
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? 'rgba(45, 106, 79, 0.35)' : theme.colors.borderSubtle};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimarySubtle : theme.colors.bgSurface};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;
  transition: background 130ms ease, color 130ms ease, border-color 130ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }
`;

const TableScroller = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;

  th {
    text-align: left;
    padding: 9px 10px;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textMuted};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    white-space: nowrap;
  }

  td {
    padding: 12px 10px;
    border-bottom: 1px solid rgba(30, 36, 32, 0.06);
    vertical-align: middle;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  tbody tr {
    cursor: pointer;
    transition: background 130ms ease;
  }

  tbody tr:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .t-main {
    font-weight: 700;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.79rem;
  }

  .t-sub {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 2px;
  }

  .t-right {
    text-align: right;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
`;

const DonutGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1180px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
  }
`;

const DonutWrap = styled.div`
  position: relative;
  width: 152px;
  height: 152px;
  margin: 4px auto 6px;
  flex-shrink: 0;

  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    display: block;
  }

  .d-seg {
    transition: opacity 150ms ease;
    cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};

    &:hover {
      opacity: 0.85;
    }
  }

  .d-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    line-height: 1.05;
  }

  .d-num {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.72rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .d-unit {
    font-size: 0.7rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-top: 3px;
  }
`;

const DonutLegend = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 4px;
  border-top: 1px solid rgba(30, 36, 32, 0.06);
  padding-top: 8px;
`;

const DonutLegendRow = styled.button`
  width: 100%;
  border: none;
  background: transparent;
  padding: 5px 6px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  font-family: inherit;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  transition: background 130ms ease;

  &:hover {
    background: ${({ $clickable, theme }) =>
      $clickable ? theme.colors.bgSurfaceSubtle : 'transparent'};
  }

  .dl-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-size: 0.77rem;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .dl-dot {
    width: 9px;
    height: 9px;
    border-radius: 2px;
    flex-shrink: 0;
  }

  .dl-right {
    display: inline-flex;
    align-items: baseline;
    gap: 10px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }

  .dl-val {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .dl-pct {
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textMuted};
    min-width: 40px;
    text-align: right;
  }
`;

const RankingsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const BarList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 11px;
`;

const BarRow = styled.button`
  width: 100%;
  border: none;
  background: transparent;
  padding: 3px 4px;
  border-radius: 6px;
  display: grid;
  grid-template-columns: minmax(110px, 34%) minmax(0, 1fr) 68px;
  align-items: center;
  gap: 12px;
  text-align: left;
  font-family: inherit;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  transition: background 130ms ease;

  &:hover {
    background: ${({ $clickable, theme }) =>
      $clickable ? theme.colors.bgSurfaceSubtle : 'transparent'};
  }

  .br-label {
    font-size: 0.78rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .br-track {
    height: 10px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.065);
    overflow: hidden;
  }

  .br-fill {
    height: 100%;
    border-radius: 999px;
    transition: width 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .br-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    text-align: right;
    white-space: nowrap;
  }
`;

const SegToggle = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  gap: 2px;

  button {
    border: none;
    background: transparent;
    padding: 3px 9px;
    border-radius: 5px;
    font-family: inherit;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
    cursor: pointer;

    &[data-active='true'] {
      background: ${({ theme }) => theme.colors.bgSurface};
      color: ${({ theme }) => theme.colors.textPrimary};
      box-shadow: 0 1px 2px rgba(20, 26, 22, 0.08);
    }
  }
`;

const EmptyBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 12px;
  font-size: 0.79rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
`;

const EnergyStripGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 1080px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const EnergyMiniCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border: 1px solid rgba(30, 36, 32, 0.07);
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 13px 15px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;

  .em-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .em-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $dot }) => $dot || '#2D6A4F'};
    flex-shrink: 0;
  }

  .em-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({ theme }) => theme.colors.textPrimary};
    line-height: 1.1;
  }

  .em-sub {
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    line-height: 1.35;
  }

  .em-bar {
    height: 5px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.09);
    overflow: hidden;
    display: flex;
    margin: 2px 0 1px;
  }
`;

/* ===== Etapa 3.1 — Layout Executivo (Protótipo do Gestor) ===== */

const ShiftBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 0.76rem;
  font-weight: 700;
  white-space: nowrap;
  border: 1px solid
    ${({ $inShift }) =>
      $inShift ? 'rgba(180, 83, 9, 0.28)' : 'rgba(100, 116, 139, 0.26)'};
  background: ${({ $inShift }) => ($inShift ? '#FDF3DD' : '#F1F5F9')};
  color: ${({ $inShift }) => ($inShift ? '#8A5200' : '#475569')};

  .sb-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $inShift }) => ($inShift ? '#B45309' : '#64748B')};
  }
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(238px, 1fr));
  gap: 12px;
`;

const CatCard = styled.button`
  text-align: left;
  font-family: inherit;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 15px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;
  transition: border-color 150ms ease, box-shadow 150ms ease, transform 120ms ease;

  &:hover {
    border-color: rgba(45, 106, 79, 0.36);
    box-shadow: 0 6px 18px rgba(30, 36, 32, 0.06);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  .cat-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .cat-id {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .cat-code {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    background: rgba(45, 106, 79, 0.1);
    color: #1b4332;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.66rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .cat-name {
    font-size: 0.88rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cat-cta {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
    flex-shrink: 0;
  }

  .cat-top {
    display: grid;
    grid-template-columns: 76px minmax(0, 1fr);
    align-items: center;
    gap: 12px;
  }

  .cat-donut-wrap {
    position: relative;
    width: 76px;
    height: 76px;
  }

  .cat-donut-wrap svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .cat-donut-center {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.05rem;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .cat-legend {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .cat-leg-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .cat-leg-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .cat-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .cat-leg-val {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .cat-bars {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-top: 10px;
    border-top: 1px solid rgba(30, 36, 32, 0.06);
  }

  .cat-bar-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 44px 28px;
    align-items: center;
    gap: 8px;
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .cat-bar-label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cat-bar-track {
    height: 4px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.08);
    overflow: hidden;
  }

  .cat-bar-fill {
    height: 100%;
    border-radius: 999px;
  }

  .cat-bar-num {
    text-align: right;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const EmptyCatBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 9px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px dashed ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  .ecb-actions {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }
`;

const AttentionStrip = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid
    ${({ $hasIssues }) =>
      $hasIssues ? 'rgba(200, 30, 30, 0.36)' : 'rgba(45, 106, 79, 0.25)'};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  .as-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .as-title {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({ $hasIssues }) => ($hasIssues ? '#B91C1C' : '#1B4332')};
  }

  .as-hint {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .as-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 12px;

    @media (max-width: 1180px) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @media (max-width: 640px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
`;

const AttentionMetricBtn = styled.button`
  border: none;
  background: transparent;
  padding: 4px 8px 4px 12px;
  border-left: 3px solid ${({ $accent }) => $accent || '#94A3B8'};
  border-radius: 0 6px 6px 0;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: background 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  .am-num {
    font-size: 1.4rem;
    font-weight: 800;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
    color: ${({ $accent }) => $accent || '#1E2420'};
  }

  .am-lbl {
    font-size: 0.71rem;
    line-height: 1.3;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const StrategicGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 14px;

  @media (max-width: 1180px) {
    grid-template-columns: 1fr;
  }
`;

const MiniDonutsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

const MiniDonutCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  .mdc-title {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .mdc-body {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .mdc-ring {
    position: relative;
    width: 64px;
    height: 64px;
    flex-shrink: 0;
  }

  .mdc-ring svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .mdc-center {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.78rem;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .mdc-leg {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    min-width: 0;
  }

  .mdc-leg button {
    border: none;
    background: transparent;
    padding: 1px 2px;
    border-radius: 4px;
    text-align: left;
    font-family: inherit;
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover {
      background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }
`;

const InsightCallout = styled.div`
  background: #fbf3e0;
  border: 1px solid rgba(180, 83, 9, 0.22);
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 8px 11px;
  font-size: 0.73rem;
  line-height: 1.4;
  color: #5c3d0e;

  strong {
    color: #3d2807;
  }
`;

const EnergyHeroPair = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  .eh-val {
    font-size: 1.4rem;
    font-weight: 800;
    letter-spacing: -0.025em;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.textPrimary};
    line-height: 1.1;
  }

  .eh-unit {
    font-size: 0.85rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .eh-sub {
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    margin-top: 2px;
  }
`;

const StackedUnitRow = styled.button`
  width: 100%;
  border: none;
  background: transparent;
  padding: 4px 4px;
  border-radius: 6px;
  display: grid;
  grid-template-columns: minmax(110px, 34%) minmax(0, 1fr) 42px;
  align-items: center;
  gap: 10px;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  transition: background 130ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }

  .su-name {
    font-size: 0.77rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .su-track {
    height: 10px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.08);
    overflow: hidden;
    display: flex;
  }

  .su-val {
    font-size: 0.78rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.textPrimary};
    text-align: right;
  }
`;

const BottomTripleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1080px) {
    grid-template-columns: 1fr;
  }
`;

const SimpleRankRow = styled.button`
  width: 100%;
  border: none;
  background: transparent;
  padding: 5px 4px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  text-align: left;
  font-family: inherit;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  transition: background 130ms ease;

  &:hover {
    background: ${({ $clickable, theme }) =>
      $clickable ? theme.colors.bgSurfaceSubtle : 'transparent'};
  }

  .sr-lbl {
    font-size: 0.77rem;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .sr-val {
    font-size: 0.79rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.textPrimary};
    flex-shrink: 0;
  }
`;

/* =========================== HELPERS =========================== */

const OEM_JUNK_RE =
  /^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|invalid|n\/a|-+|0+|system manufacturer)$/i;

function extractManufacturer(m) {
  const candidates = [m?.manufacturer, m?.hardware_model, m?.model];
  const combined = candidates
    .map((c) => fixTextEncoding(String(c || '')).trim())
    .filter((c) => c && !OEM_JUNK_RE.test(c))
    .join(' ');
  if (/dell|optiplex|latitude|inspiron|vostro|precision/i.test(combined)) return 'Dell';
  if (/lenovo|thinkpad|thinkcentre|ideapad|ideacentre/i.test(combined)) return 'Lenovo';
  if (/\bhp\b|hewlett|prodesk|elitedesk|probook|pavilion|compaq/i.test(combined)) return 'HP';
  if (/positivo|motion|master\s*d/i.test(combined)) return 'Positivo';
  if (/acer|aspire|veriton|travelmate/i.test(combined)) return 'Acer';
  if (/asus|vivobook|zenbook|expertcenter/i.test(combined)) return 'Asus';
  if (/samsung|galaxy\s*book/i.test(combined)) return 'Samsung';
  if (/gigabyte|asrock|msi|biostar/i.test(combined)) return 'Placa OEM';
  if (/\blg\b/i.test(combined)) return 'LG';
  return 'Outros';
}

function formatRelativeAgo(iso, nowMs) {
  if (!iso) return '—';
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return '—';
  const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
  if (diffSec < 60) return 'agora';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `há ${mins} min`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `há ${hrs} h`;
  const days = Math.floor(hrs / 24);
  return `há ${days} ${days === 1 ? 'dia' : 'dias'}`;
}

function formatPctPtBr(part, total) {
  if (!total || total <= 0) return '0,0%';
  return `${((part / total) * 100).toFixed(1).replace('.', ',')}%`;
}

function classifyOs(m) {
  const os = String(m?.os_version || '').toLowerCase();
  if (/windows\s*11/.test(os)) return 'WIN11';
  if (/windows\s*10/.test(os)) return 'WIN10';
  if (/server/.test(os)) return 'SERVER';
  return 'OTHER';
}

function classifyDisk(m) {
  const dt = String(m?.disk_type || '').toLowerCase();
  if (!dt.trim()) return 'UNKNOWN';
  if (dt.includes('nvme') || dt.includes('ssd')) return 'SSD';
  if (/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(dt)) return 'HDD';
  return 'UNKNOWN';
}

function getMachineAttentionDetail(m, nowMs) {
  if (m.health_status === 'OFFLINE') return formatRelativeAgo(m.last_seen_at, nowMs);
  const cpu = Number(m.cpu_usage_pct || 0);
  const ram = Number(m.ram_usage_pct || 0);
  const disk = Number(m.disk_usage_pct || 0);
  if (disk >= 85) return `Disco ${Math.round(disk)}%`;
  if (ram >= 80) return `RAM ${Math.round(ram)}%`;
  if (cpu >= 80) return `CPU ${Math.round(cpu)}%`;
  return m.health_reason ? fixTextEncoding(String(m.health_reason)).slice(0, 28) : formatRelativeAgo(m.last_seen_at, nowMs);
}

/* =========================== PRIMITIVOS GRÁFICOS =========================== */

function DonutCard({ title, subtitle, totalLabel, items = [] }) {
  const total = items.reduce((acc, i) => acc + Math.max(0, Number(i.count || 0)), 0);
  const r = 56;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const segments = items.map((item) => {
    const val = Math.max(0, Number(item.count || 0));
    const rawLen = total > 0 ? (val / total) * circ : 0;
    const gap = total > 0 && val > 0 && items.filter((x) => x.count > 0).length > 1 ? 2.5 : 0;
    const dashLen = Math.max(0, rawLen - gap);
    const seg = {
      ...item,
      val,
      dashLen,
      offset: -offset,
    };
    offset += rawLen;
    return seg;
  });

  const anyClickable = items.some((i) => typeof i.onClick === 'function');

  return (
    <SurfaceCard>
      <CardHeader>
        <div className="ch-titles">
          <h2>{title}</h2>
          {subtitle && <span className="ch-sub">{subtitle}</span>}
        </div>
      </CardHeader>

      <DonutWrap $clickable={anyClickable}>
        <svg viewBox="0 0 156 156" role="img" aria-label={`${title}: ${total} ${totalLabel}`}>
          <circle
            cx="78"
            cy="78"
            r={r}
            fill="none"
            stroke="rgba(30, 36, 32, 0.08)"
            strokeWidth="16"
          />
          {total > 0 &&
            segments
              .filter((s) => s.val > 0)
              .map((s) => (
                <circle
                  key={s.key}
                  className="d-seg"
                  cx="78"
                  cy="78"
                  r={r}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="16"
                  strokeDasharray={`${s.dashLen} ${circ - s.dashLen}`}
                  strokeDashoffset={s.offset}
                  onClick={s.onClick}
                >
                  <title>{`${s.label}: ${s.val} (${formatPctPtBr(s.val, total)})`}</title>
                </circle>
              ))}
        </svg>
        <div className="d-center">
          <span className="d-num">{total.toLocaleString('pt-BR')}</span>
          <span className="d-unit">{totalLabel}</span>
        </div>
      </DonutWrap>

      <DonutLegend>
        {segments.map((s) => (
          <DonutLegendRow
            key={s.key}
            type="button"
            $clickable={Boolean(s.onClick)}
            onClick={s.onClick}
            disabled={!s.onClick}
            title={s.onClick ? `Ver ${s.label} no Inventário` : undefined}
          >
            <span className="dl-left">
              <span className="dl-dot" style={{ background: s.color }} />
              <span>{s.label}</span>
            </span>
            <span className="dl-right">
              <span className="dl-val">{s.val.toLocaleString('pt-BR')}</span>
              <span className="dl-pct">{formatPctPtBr(s.val, total)}</span>
            </span>
          </DonutLegendRow>
        ))}
      </DonutLegend>
    </SurfaceCard>
  );
}

function HorizontalBarCard({
  title,
  subtitle,
  headerRight = null,
  items = [],
  emptyText = 'Sem dados no escopo selecionado.',
  loading = false,
  barColor = '#2D6A4F',
}) {
  const maxVal = Math.max(1, ...items.map((i) => Number(i.value || 0)));

  return (
    <SurfaceCard>
      <CardHeader>
        <div className="ch-titles">
          <h2>{title}</h2>
          {subtitle && <span className="ch-sub">{subtitle}</span>}
        </div>
        {headerRight}
      </CardHeader>

      {loading ? (
        <EmptyBox>Carregando dados...</EmptyBox>
      ) : items.length === 0 ? (
        <EmptyBox>
          <IconCheckCircle size={16} color="#2D6A4F" />
          <span>{emptyText}</span>
        </EmptyBox>
      ) : (
        <BarList>
          {items.map((item) => {
            const pct = Math.max(4, Math.round((Number(item.value || 0) / maxVal) * 100));
            return (
              <BarRow
                key={item.key}
                type="button"
                $clickable={Boolean(item.onClick)}
                onClick={item.onClick}
                disabled={!item.onClick}
                title={item.title || `${item.label}: ${item.valueLabel ?? item.value}`}
              >
                <span className="br-label">{item.label}</span>
                <div className="br-track">
                  <div
                    className="br-fill"
                    style={{ width: `${pct}%`, background: item.color || barColor }}
                  />
                </div>
                <span className="br-val">
                  {item.valueLabel ?? Number(item.value || 0).toLocaleString('pt-BR')}
                </span>
              </BarRow>
            );
          })}
        </BarList>
      )}
    </SurfaceCard>
  );
}

function formatTimeHm(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  try {
    return d
      .toLocaleTimeString('pt-BR', {
        timeZone: 'America/Recife',
        hour: '2-digit',
        minute: '2-digit',
      })
      .replace(':', 'h');
  } catch {
    return '';
  }
}

function getRecifeHourNow(nowMs) {
  try {
    const h = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Recife',
      hour: '2-digit',
      hour12: false,
    }).format(new Date(nowMs));
    return Number(h) % 24;
  } catch {
    return new Date(nowMs).getHours();
  }
}

function SvgMiniDonut({ segments = [], size = 64, stroke = 8, centerText = '' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const total = segments.reduce((acc, s) => acc + Math.max(0, Number(s.count || 0)), 0);
  const nonZero = segments.filter((s) => Number(s.count || 0) > 0).length;
  let offset = 0;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(30, 36, 32, 0.08)"
        strokeWidth={stroke}
      />
      {total > 0 &&
        segments
          .filter((s) => Number(s.count || 0) > 0)
          .map((s) => {
            const val = Number(s.count || 0);
            const rawLen = (val / total) * circ;
            const gap = nonZero > 1 ? 1.8 : 0;
            const dashLen = Math.max(0, rawLen - gap);
            const curOffset = -offset;
            offset += rawLen;
            return (
              <circle
                key={s.key}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth={stroke}
                strokeDasharray={`${dashLen} ${circ - dashLen}`}
                strokeDashoffset={curOffset}
              />
            );
          })}
      {centerText ? <title>{centerText}</title> : null}
    </svg>
  );
}

function CategoryDonutCard({
  code,
  name,
  online = 0,
  offline = 0,
  critical = 0,
  bars = [],
  onClick,
}) {
  const total = online + offline;
  const segs = [
    { key: 'on', count: Math.max(0, online - critical), color: '#2D6A4F' },
    { key: 'crit', count: critical, color: '#C81E1E' },
    { key: 'off', count: offline, color: '#CBD5E1' },
  ];
  const barDenom = Math.max(1, total);

  return (
    <CatCard type="button" onClick={onClick}>
      <div className="cat-head">
        <span className="cat-id">
          <span className="cat-code">{code}</span>
          <span className="cat-name">{name}</span>
        </span>
        <span className="cat-cta">abrir ›</span>
      </div>

      <div className="cat-top">
        <div className="cat-donut-wrap">
          <SvgMiniDonut segments={segs} size={76} stroke={9} centerText={`${total} ${name}`} />
          <div className="cat-donut-center">{total.toLocaleString('pt-BR')}</div>
        </div>
        <div className="cat-legend">
          <div className="cat-leg-row">
            <span className="cat-leg-left">
              <span className="cat-dot" style={{ background: '#2D6A4F' }} />
              Online
            </span>
            <span className="cat-leg-val">{online.toLocaleString('pt-BR')}</span>
          </div>
          <div className="cat-leg-row">
            <span className="cat-leg-left">
              <span className="cat-dot" style={{ background: '#94A3B8' }} />
              Offline
            </span>
            <span className="cat-leg-val">{offline.toLocaleString('pt-BR')}</span>
          </div>
          <div className="cat-leg-row">
            <span className="cat-leg-left">
              <span className="cat-dot" style={{ background: '#C81E1E' }} />
              Críticos
            </span>
            <span className="cat-leg-val">{critical.toLocaleString('pt-BR')}</span>
          </div>
        </div>
      </div>

      {bars.length > 0 && (
        <div className="cat-bars">
          {bars.map((b) => {
            const pct = b.value > 0 ? Math.max(6, Math.round((b.value / barDenom) * 100)) : 0;
            return (
              <div className="cat-bar-row" key={b.label}>
                <span className="cat-bar-label">{b.label}</span>
                <div className="cat-bar-track">
                  <div className="cat-bar-fill" style={{ width: `${pct}%`, background: b.color }} />
                </div>
                <span className="cat-bar-num">{b.value.toLocaleString('pt-BR')}</span>
              </div>
            );
          })}
        </div>
      )}
    </CatCard>
  );
}

/* =========================== COMPONENTE PRINCIPAL =========================== */

export function AnalyticsDashboardView({
  token,
  units = [],
  allMachines = [],
  networkDevices = [],
  alerts = [],
  networkAlerts = [],
  nowTimestamp = Date.now(),
  socketConnected = false,
  onOpenInventoryWithFilter,
  onOpenMachineInMap,
  onOpenMonitoring,
  onOpenEnergy,
  latestAgentVersion = '2.22.0-native-exe',
  onRefreshFleet,
}) {
  const [subTab, setSubTab] = useState('OVERVIEW'); // 'OVERVIEW' | 'INVENTORY' | 'NETWORK'
  const [neighborhoodFilter, setNeighborhoodFilter] = useState('ALL');
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [attentionTypeFilter, setAttentionTypeFilter] = useState('ALL');
  const [pagesRankingMode, setPagesRankingMode] = useState('TOTAL'); // 'TODAY' | 'TOTAL'
  const [softwareCatalog, setSoftwareCatalog] = useState([]);
  const [softwareLoading, setSoftwareLoading] = useState(false);
  const [energyData, setEnergyData] = useState(null);
  const [energyLoading, setEnergyLoading] = useState(false);
  const [showEmptyCats, setShowEmptyCats] = useState(false);

  // Carga sob demanda dos dados de energia na sub-aba Visão geral
  useEffect(() => {
    if (subTab !== 'OVERVIEW' || !token) return undefined;
    let cancelled = false;
    setEnergyLoading(true);
    rmmApi
      .getEnergyOverview(token, {
        days: 30,
        unitId: unitFilter !== 'ALL' ? Number(unitFilter) : null,
        assetScope: 'ALL',
      })
      .then((res) => {
        if (!cancelled) setEnergyData(res || null);
      })
      .catch(() => {
        if (!cancelled) setEnergyData(null);
      })
      .finally(() => {
        if (!cancelled) setEnergyLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [subTab, token, unitFilter]);

  const energyInsights = useMemo(
    () =>
      computeEnergyInsights(energyData, energyData, {
        neighborhoodFilter,
        unitFilter,
      }),
    [energyData, neighborhoodFilter, unitFilter]
  );

  const neighborhoodOptions = useMemo(() => {
    const map = new Map();
    for (const u of units) {
      const k = getUnitNeighborhoodKey(u);
      if (!map.has(k)) map.set(k, formatNeighborhoodLabel(k));
    }
    return [...map.entries()]
      .sort((a, b) => {
        if (a[0] === NO_NEIGHBORHOOD_KEY) return 1;
        if (b[0] === NO_NEIGHBORHOOD_KEY) return -1;
        return a[1].localeCompare(b[1], 'pt-BR', { sensitivity: 'base' });
      })
      .map(([key, label]) => ({ key, label }));
  }, [units]);

  const unitOptions = useMemo(() => {
    const filtered =
      neighborhoodFilter === 'ALL'
        ? units
        : units.filter((u) => getUnitNeighborhoodKey(u) === neighborhoodFilter);
    return sortByLabel(filtered, (u) => u.name);
  }, [units, neighborhoodFilter]);

  const scopedUnits = useMemo(() => {
    if (unitFilter !== 'ALL') {
      return units.filter((u) => String(u.id) === String(unitFilter));
    }
    return unitOptions;
  }, [units, unitOptions, unitFilter]);

  const scopedUnitIdSet = useMemo(
    () => new Set(scopedUnits.map((u) => Number(u.id))),
    [scopedUnits]
  );

  const unitNameById = useMemo(() => {
    const map = new Map();
    for (const u of units) map.set(Number(u.id), fixTextEncoding(u.name));
    return map;
  }, [units]);

  const scopedMachines = useMemo(
    () =>
      allMachines.filter(
        (m) => !Number(m.is_revoked) && scopedUnitIdSet.has(Number(m.unit_id))
      ),
    [allMachines, scopedUnitIdSet]
  );

  const scopedNetDevices = useMemo(
    () => networkDevices.filter((d) => scopedUnitIdSet.has(Number(d.unit_id))),
    [networkDevices, scopedUnitIdSet]
  );

  const scopedAlerts = useMemo(() => {
    const list = [];
    for (const a of alerts) {
      if (a.status === 'RESOLVED') continue;
      const m = allMachines.find((x) => Number(x.id) === Number(a.machine_id));
      const uid = Number(a.unit_id || m?.unit_id || 0);
      if (uid && !scopedUnitIdSet.has(uid)) continue;
      list.push({
        id: `al-${a.id || a.incident_key}`,
        machine_id: a.machine_id ? Number(a.machine_id) : null,
        severity: a.severity === 'CRITICAL' ? 'CRITICAL' : 'WARNING',
        message: fixTextEncoding(a.message || a.metric_name || 'Alerta aberto'),
        location: fixTextEncoding(a.unit_name || unitNameById.get(uid) || 'Rede'),
        created_at: a.triggered_at || a.created_at || null,
      });
    }
    for (const na of networkAlerts) {
      if (na.status === 'RESOLVED') continue;
      const uid = Number(na.unit_id || 0);
      if (uid && !scopedUnitIdSet.has(uid)) continue;
      list.push({
        id: `na-${na.id}`,
        machine_id: null,
        severity:
          na.severity === 'CRITICAL' || na.severity === 'OFFLINE' ? 'CRITICAL' : 'WARNING',
        message: fixTextEncoding(na.message || na.device_name || 'Alerta de rede'),
        location: fixTextEncoding(na.unit_name || unitNameById.get(uid) || 'LAN'),
        created_at: na.opened_at || null,
      });
    }
    for (const m of scopedMachines) {
      const st = deriveMachineOperationalState(m, nowTimestamp);
      if (!st.isOffline24h) continue;
      const dup = alerts.some(
        (a) =>
          Number(a.machine_id) === Number(m.id) &&
          a.metric_name === 'INACTIVITY_24H' &&
          a.status !== 'RESOLVED'
      );
      if (dup) continue;
      list.push({
        id: `inact-${m.id}`,
        machine_id: Number(m.id),
        severity: 'WARNING',
        message: `${fixTextEncoding(m.hostname)} sem comunicação há mais de 24h`,
        location: fixTextEncoding(m.unit_name || unitNameById.get(Number(m.unit_id)) || ''),
        created_at: m.last_seen_at || null,
      });
    }
    return list.sort((a, b) => {
      if (a.severity !== b.severity) return a.severity === 'CRITICAL' ? -1 : 1;
      return (Date.parse(b.created_at || '') || 0) - (Date.parse(a.created_at || '') || 0);
    });
  }, [alerts, networkAlerts, scopedMachines, allMachines, scopedUnitIdSet, unitNameById, nowTimestamp]);

  // Carga sob demanda do catálogo de softwares nas sub-abas Visão geral e Inventário
  useEffect(() => {
    if ((subTab !== 'INVENTORY' && subTab !== 'OVERVIEW') || !token) return undefined;
    let cancelled = false;
    setSoftwareLoading(true);
    rmmApi
      .getFleetSoftware(token, {
        unitId: unitFilter !== 'ALL' ? unitFilter : null,
      })
      .then((res) => {
        if (cancelled) return;
        setSoftwareCatalog(Array.isArray(res?.catalog) ? res.catalog : []);
      })
      .catch(() => {
        if (!cancelled) setSoftwareCatalog([]);
      })
      .finally(() => {
        if (!cancelled) setSoftwareLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [subTab, token, unitFilter]);

  /* ===== Métricas derivadas: Visão geral ===== */
  const overviewStats = useMemo(() => {
    let pcNormal = 0;
    let pcWarning = 0;
    let pcCritical = 0;
    let pcOffline = 0;
    let desktops = 0;
    let desktopsOff = 0;
    let laptops = 0;
    let laptopsOff = 0;

    for (const m of scopedMachines) {
      const ch = resolveMachineChassis(m);
      const isOff = m.health_status === 'OFFLINE';
      if (ch === 'LAPTOP') {
        laptops += 1;
        if (isOff) laptopsOff += 1;
      } else {
        desktops += 1;
        if (isOff) desktopsOff += 1;
      }
      if (m.health_status === 'CRITICAL') pcCritical += 1;
      else if (m.health_status === 'WARNING') pcWarning += 1;
      else if (isOff) pcOffline += 1;
      else pcNormal += 1;
    }

    let netNormal = 0;
    let netWarning = 0;
    let netCritical = 0;
    let netOffline = 0;
    let printers = 0;
    let printersOff = 0;
    let lowToner = 0;

    for (const d of scopedNetDevices) {
      const isOff = !d.maintenance_mode && d.health_status === 'OFFLINE';
      if (d.device_type === 'PRINTER') {
        printers += 1;
        if (isOff) printersOff += 1;
        const pct = d.metrics?.min_toner_pct;
        if (pct !== null && pct !== undefined && Number(pct) <= 15) lowToner += 1;
      }
      if (d.maintenance_mode) continue;
      if (d.health_status === 'CRITICAL') netCritical += 1;
      else if (d.health_status === 'WARNING') netWarning += 1;
      else if (isOff) netOffline += 1;
      else netNormal += 1;
    }

    const total = scopedMachines.length + scopedNetDevices.length;
    const online = pcNormal + pcWarning + pcCritical + netNormal + netWarning + netCritical;
    const onlinePct = total > 0 ? Math.round((online / total) * 100) : 0;
    const criticalAlerts = scopedAlerts.filter((a) => a.severity === 'CRITICAL').length;

    return {
      total,
      online,
      onlinePct,
      pcNormal,
      pcWarning,
      pcCritical,
      pcOffline,
      netNormal,
      netWarning,
      netCritical,
      netOffline,
      desktops,
      desktopsOff,
      laptops,
      laptopsOff,
      printers,
      printersOff,
      lowToner,
      criticalAlerts,
    };
  }, [scopedMachines, scopedNetDevices, scopedAlerts]);

  const attentionRows = useMemo(() => {
    const rows = [];
    for (const m of scopedMachines) {
      if (m.health_status === 'NORMAL') continue;
      const ch = resolveMachineChassis(m);
      const isLaptop = ch === 'LAPTOP';
      const st = deriveMachineOperationalState(m, nowTimestamp);
      const priority =
        m.health_status === 'CRITICAL'
          ? 0
          : st.isOffline24h
            ? 1
            : m.health_status === 'WARNING'
              ? 2
              : 3;
      rows.push({
        key: `m-${m.id}`,
        kind: isLaptop ? 'LAPTOP' : 'DESKTOP',
        typeLabel: isLaptop ? 'Notebook' : 'Desktop',
        name: fixTextEncoding(m.hostname),
        sub: [
          m.os_version ? fixTextEncoding(String(m.os_version)).replace(/^Microsoft\s+/i, '') : null,
          m.logged_user && m.health_status !== 'OFFLINE' ? `usuário ${m.logged_user}` : m.ip_address,
        ]
          .filter(Boolean)
          .join(' · '),
        location: [
          fixTextEncoding(m.unit_name || unitNameById.get(Number(m.unit_id)) || '—'),
          m.sector_name ? fixTextEncoding(m.sector_name) : null,
        ]
          .filter(Boolean)
          .join(' · '),
        status: m.health_status,
        detail: getMachineAttentionDetail(m, nowTimestamp),
        priority,
        onClick: () => onOpenMachineInMap?.(m),
      });
    }
    for (const d of scopedNetDevices) {
      if (d.maintenance_mode) continue;
      const isLowToner =
        d.device_type === 'PRINTER' &&
        d.metrics?.min_toner_pct !== null &&
        d.metrics?.min_toner_pct !== undefined &&
        Number(d.metrics.min_toner_pct) <= 15;
      if (d.health_status === 'NORMAL' && !isLowToner) continue;
      const effectiveStatus =
        d.health_status === 'NORMAL' && isLowToner ? 'WARNING' : d.health_status;
      rows.push({
        key: `nd-${d.id}`,
        kind: d.device_type === 'PRINTER' ? 'PRINTER' : 'NET',
        typeLabel:
          d.device_type === 'PRINTER'
            ? 'Impressora'
            : d.device_type === 'UPS'
              ? 'Nobreak'
              : d.device_type === 'ACCESS_POINT'
                ? 'Access Point'
                : 'Switch / Rede',
        name: fixTextEncoding(d.name || d.ip_address),
        sub: `${d.ip_address || ''}${d.model ? ` · ${fixTextEncoding(d.model)}` : ''}`,
        location: fixTextEncoding(unitNameById.get(Number(d.unit_id)) || d.unit_name || '—'),
        status: effectiveStatus,
        detail: isLowToner
          ? `Toner ${Number(d.metrics.min_toner_pct)}%`
          : d.health_status === 'OFFLINE'
            ? formatRelativeAgo(d.last_seen_at, nowTimestamp)
            : 'Verificar ativo',
        priority: effectiveStatus === 'CRITICAL' ? 0 : effectiveStatus === 'WARNING' ? 2 : 3,
        onClick: () =>
          onOpenInventoryWithFilter?.({
            unitId: d.unit_id,
            tab: d.device_type === 'PRINTER' ? 'PRINTERS' : 'NETWORK_DEVICES',
          }),
      });
    }
    return rows
      .filter((r) => attentionTypeFilter === 'ALL' || r.kind === attentionTypeFilter)
      .sort((a, b) => a.priority - b.priority || a.name.localeCompare(b.name, 'pt-BR'));
  }, [
    scopedMachines,
    scopedNetDevices,
    attentionTypeFilter,
    nowTimestamp,
    unitNameById,
    onOpenMachineInMap,
    onOpenInventoryWithFilter,
  ]);

  /* ===== Métricas derivadas: Inventário em gráficos ===== */
  const openInv = (opts = {}) =>
    onOpenInventoryWithFilter?.({
      unitId: unitFilter !== 'ALL' ? unitFilter : undefined,
      ...opts,
    });

  const ramDonutItems = useMemo(() => {
    const counts = new Map();
    let unknown = 0;
    for (const m of scopedMachines) {
      const gb = resolveNominalRamGb(m);
      if (gb > 0) counts.set(gb, (counts.get(gb) || 0) + 1);
      else unknown += 1;
    }
    const palette = ['#D97706', '#52B788', '#2D6A4F', '#1B4332', '#0F766E'];
    const items = [...counts.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([gb, count], idx) => ({
        key: `ram-${gb}`,
        label: `${gb} GB`,
        count,
        color: gb <= 4 ? '#D97706' : palette[Math.min(idx + (gb <= 4 ? 0 : 1), palette.length - 1)],
        onClick: () => openInv({ ram: String(gb) }),
      }));
    if (unknown > 0) {
      items.push({
        key: 'ram-unknown',
        label: 'Não informada',
        count: unknown,
        color: '#94A3B8',
        onClick: () => openInv({ ram: 'UNKNOWN' }),
      });
    }
    return items;
  }, [scopedMachines, unitFilter]);

  const osDonutItems = useMemo(() => {
    const counts = { WIN11: 0, WIN10: 0, SERVER: 0, OTHER: 0 };
    for (const m of scopedMachines) counts[classifyOs(m)] += 1;
    return [
      { key: 'WIN11', label: 'Windows 11', count: counts.WIN11, color: '#2D6A4F', onClick: () => openInv({ os: 'WIN11' }) },
      { key: 'WIN10', label: 'Windows 10', count: counts.WIN10, color: '#52B788', onClick: () => openInv({ os: 'WIN10' }) },
      { key: 'SERVER', label: 'Windows Server', count: counts.SERVER, color: '#0F766E', onClick: () => openInv({ os: 'SERVER' }) },
      { key: 'OTHER', label: 'Outros / Linux', count: counts.OTHER, color: '#94A3B8', onClick: () => openInv({ os: 'OTHER' }) },
    ].filter((i) => i.count > 0 || i.key === 'WIN11' || i.key === 'WIN10');
  }, [scopedMachines, unitFilter]);

  const diskDonutItems = useMemo(() => {
    const counts = { SSD: 0, HDD: 0, UNKNOWN: 0 };
    for (const m of scopedMachines) counts[classifyDisk(m)] += 1;
    const list = [
      { key: 'SSD', label: 'SSD / NVMe', count: counts.SSD, color: '#2D6A4F', onClick: () => openInv({ diskType: 'SSD' }) },
      { key: 'HDD', label: 'HD (Mecânico)', count: counts.HDD, color: '#D97706', onClick: () => openInv({ diskType: 'HDD' }) },
    ];
    if (counts.UNKNOWN > 0) {
      list.push({ key: 'UNKNOWN', label: 'Não informado', count: counts.UNKNOWN, color: '#94A3B8' });
    }
    return list;
  }, [scopedMachines, unitFilter]);

  const brandDonutItems = useMemo(() => {
    const map = new Map();
    for (const m of scopedMachines) {
      const b = extractManufacturer(m);
      map.set(b, (map.get(b) || 0) + 1);
    }
    const sorted = [...map.entries()].sort((a, b) => b[1] - a[1]);
    const top = sorted.slice(0, 4);
    const restCount = sorted.slice(4).reduce((acc, [, v]) => acc + v, 0);
    const colors = ['#1B4332', '#2D6A4F', '#52B788', '#0F766E', '#94A3B8'];
    const items = top.map(([brand, count], idx) => ({
      key: `br-${brand}`,
      label: brand,
      count,
      color: brand === 'Outros' ? '#94A3B8' : colors[idx % colors.length],
      onClick: brand !== 'Outros' ? () => openInv({ search: brand }) : undefined,
    }));
    if (restCount > 0) {
      items.push({ key: 'br-rest', label: 'Outros', count: restCount, color: '#94A3B8' });
    }
    return items;
  }, [scopedMachines, unitFilter]);

  const topSoftwareBars = useMemo(() => {
    return [...softwareCatalog]
      .filter((sw) => Number(sw.machine_count || 0) > 0)
      .sort((a, b) => Number(b.machine_count || 0) - Number(a.machine_count || 0))
      .slice(0, 8)
      .map((sw) => ({
        key: sw.key || sw.software_name,
        label: fixTextEncoding(sw.software_name),
        value: Number(sw.machine_count || 0),
        color: '#2D6A4F',
        onClick: () => openInv({ tab: 'SOFTWARE' }),
      }));
  }, [softwareCatalog, unitFilter]);

  const diskFullByUnitBars = useMemo(() => {
    const map = new Map();
    for (const m of scopedMachines) {
      if (Number(m.disk_usage_pct || 0) < 85) continue;
      const uid = Number(m.unit_id || 0);
      const name = fixTextEncoding(m.unit_name || unitNameById.get(uid) || 'Unidade');
      if (!map.has(uid)) map.set(uid, { uid, name, count: 0 });
      map.get(uid).count += 1;
    }
    return [...map.values()]
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
      .map((row) => ({
        key: `df-${row.uid}`,
        label: row.name,
        value: row.count,
        color: '#D97706',
        onClick: () => openInv({ unitId: row.uid, status: 'ALL' }),
      }));
  }, [scopedMachines, unitNameById]);

  /* ===== Métricas derivadas: Rede e impressoras ===== */
  const netStatusDonut = useMemo(
    () => [
      { key: 'NORMAL', label: 'Online', count: overviewStats.netNormal, color: '#2D6A4F', onClick: () => openInv({ tab: 'NETWORK_DEVICES' }) },
      { key: 'WARNING', label: 'Atenção', count: overviewStats.netWarning, color: '#D97706', onClick: () => openInv({ tab: 'NETWORK_DEVICES' }) },
      { key: 'CRITICAL', label: 'Crítico', count: overviewStats.netCritical, color: '#C81E1E', onClick: () => openInv({ tab: 'NETWORK_DEVICES' }) },
      { key: 'OFFLINE', label: 'Offline', count: overviewStats.netOffline, color: '#94A3B8', onClick: () => openInv({ tab: 'NETWORK_DEVICES' }) },
    ],
    [overviewStats, unitFilter]
  );

  const netTypeDonut = useMemo(() => {
    const counts = { PRINTER: 0, SWITCH: 0, AP: 0, UPS: 0 };
    for (const d of scopedNetDevices) {
      if (d.device_type === 'PRINTER') counts.PRINTER += 1;
      else if (d.device_type === 'SWITCH' || d.device_type === 'ROUTER') counts.SWITCH += 1;
      else if (d.device_type === 'ACCESS_POINT') counts.AP += 1;
      else if (d.device_type === 'UPS') counts.UPS += 1;
    }
    return [
      { key: 'PRINTER', label: 'Impressoras', count: counts.PRINTER, color: '#1B4332', onClick: () => openInv({ tab: 'PRINTERS' }) },
      { key: 'SWITCH', label: 'Switches / Roteadores', count: counts.SWITCH, color: '#2D6A4F', onClick: () => openInv({ tab: 'NETWORK_DEVICES' }) },
      { key: 'AP', label: 'Access Points', count: counts.AP, color: '#52B788', onClick: () => openInv({ tab: 'NETWORK_DEVICES' }) },
      { key: 'UPS', label: 'Nobreaks', count: counts.UPS, color: '#0F766E', onClick: () => openInv({ tab: 'NETWORK_DEVICES' }) },
    ];
  }, [scopedNetDevices, unitFilter]);

  const tonerDonut = useMemo(() => {
    let high = 0;
    let mid = 0;
    let low = 0;
    let unknown = 0;
    for (const d of scopedNetDevices) {
      if (d.device_type !== 'PRINTER') continue;
      const pct = d.metrics?.min_toner_pct;
      if (pct === null || pct === undefined || !Number.isFinite(Number(pct))) {
        unknown += 1;
      } else {
        const n = Number(pct);
        if (n > 50) high += 1;
        else if (n >= 15) mid += 1;
        else low += 1;
      }
    }
    return [
      { key: 'HIGH', label: 'Acima de 50%', count: high, color: '#2D6A4F', onClick: () => openInv({ tab: 'PRINTERS' }) },
      { key: 'MID', label: 'De 15% a 50%', count: mid, color: '#D97706', onClick: () => openInv({ tab: 'PRINTERS' }) },
      { key: 'LOW', label: 'Abaixo de 15%', count: low, color: '#C81E1E', onClick: () => openInv({ tab: 'PRINTERS' }) },
      { key: 'UNK', label: 'OK / Sem % numérico', count: unknown, color: '#94A3B8', onClick: () => openInv({ tab: 'PRINTERS' }) },
    ];
  }, [scopedNetDevices, unitFilter]);

  const pcHealthDonut = useMemo(
    () => [
      { key: 'NORMAL', label: 'Saudáveis', count: overviewStats.pcNormal, color: '#2D6A4F', onClick: () => openInv({ status: 'NORMAL' }) },
      { key: 'WARNING', label: 'Atenção', count: overviewStats.pcWarning, color: '#D97706', onClick: () => openInv({ status: 'WARNING' }) },
      { key: 'CRITICAL', label: 'Críticos', count: overviewStats.pcCritical, color: '#C81E1E', onClick: () => openInv({ status: 'CRITICAL' }) },
      { key: 'OFFLINE', label: 'Offline', count: overviewStats.pcOffline, color: '#94A3B8', onClick: () => openInv({ status: 'OFFLINE' }) },
    ],
    [overviewStats, unitFilter]
  );

  const pagesByUnitBars = useMemo(() => {
    const map = new Map();
    for (const d of scopedNetDevices) {
      if (d.device_type !== 'PRINTER') continue;
      const val =
        pagesRankingMode === 'TODAY'
          ? Number(d.pages_today || 0)
          : Number(d.metrics?.page_count || 0);
      if (val <= 0) continue;
      const uid = Number(d.unit_id || 0);
      const name = fixTextEncoding(unitNameById.get(uid) || d.unit_name || 'Unidade');
      if (!map.has(uid)) map.set(uid, { uid, name, value: 0 });
      map.get(uid).value += val;
    }
    return [...map.values()]
      .sort((a, b) => b.value - a.value)
      .slice(0, 8)
      .map((r) => ({
        key: `pg-${r.uid}`,
        label: r.name,
        value: r.value,
        color: '#2D6A4F',
        onClick: () => openInv({ unitId: r.uid, tab: 'PRINTERS' }),
      }));
  }, [scopedNetDevices, pagesRankingMode, unitNameById]);

  const netIncidentsByUnitBars = useMemo(() => {
    const map = new Map();
    for (const d of scopedNetDevices) {
      if (d.maintenance_mode) continue;
      const lowToner =
        d.device_type === 'PRINTER' &&
        d.metrics?.min_toner_pct !== null &&
        d.metrics?.min_toner_pct !== undefined &&
        Number(d.metrics.min_toner_pct) <= 15;
      if (d.health_status === 'NORMAL' && !lowToner) continue;
      const uid = Number(d.unit_id || 0);
      const name = fixTextEncoding(unitNameById.get(uid) || d.unit_name || 'Unidade');
      if (!map.has(uid)) map.set(uid, { uid, name, value: 0, crit: false });
      const row = map.get(uid);
      row.value += 1;
      if (d.health_status === 'CRITICAL' || d.health_status === 'OFFLINE') row.crit = true;
    }
    return [...map.values()]
      .sort((a, b) => b.value - a.value)
      .slice(0, 8)
      .map((r) => ({
        key: `ni-${r.uid}`,
        label: r.name,
        value: r.value,
        color: r.crit ? '#C81E1E' : '#D97706',
        onClick: () => openInv({ unitId: r.uid, tab: 'NETWORK_DEVICES' }),
      }));
  }, [scopedNetDevices, unitNameById]);

  const scopeSummaryText = `${overviewStats.total} equipamento(s) monitorado(s) em ${scopedUnits.length} unidade(s) e ${neighborhoodOptions.length} bairro(s)${socketConnected ? ' · tempo real ativo' : ''}`;

  const recifeHour = getRecifeHourNow(nowTimestamp);
  const workStartH = Number(energyInsights?.workStartHour ?? 8);
  const workEndH = Number(energyInsights?.workEndHour ?? 16);
  const isInShiftNow = recifeHour >= workStartH && recifeHour < workEndH;

  // Dados reais das categorias (Etapa 3.1 — Protótipo do Gestor)
  const executiveCategoryData = useMemo(() => {
    const buildMachineCat = (code, name, chassisTarget) => {
      const list = scopedMachines.filter((m) =>
        chassisTarget === 'LAPTOP'
          ? resolveMachineChassis(m) === 'LAPTOP'
          : resolveMachineChassis(m) !== 'LAPTOP'
      );
      const offline = list.filter((m) => m.health_status === 'OFFLINE').length;
      const online = list.length - offline;
      const critical = list.filter((m) => m.health_status === 'CRITICAL').length;
      const ramHigh = list.filter((m) => m.health_status !== 'OFFLINE' && Number(m.ram_usage_pct || 0) >= 80).length;
      const diskHigh = list.filter((m) => Number(m.disk_usage_pct || 0) >= 85).length;
      const inact24 = list.filter((m) => deriveMachineOperationalState(m, nowTimestamp).isOffline24h).length;
      return {
        key: chassisTarget,
        code,
        name,
        total: list.length,
        online,
        offline,
        critical,
        bars: [
          { label: 'Críticos', value: critical, color: '#C81E1E' },
          { label: 'RAM em uso ≥80%', value: ramHigh, color: '#B45309' },
          { label: 'Disco ≥85%', value: diskHigh, color: '#B45309' },
          { label: 'Inativos >24h', value: inact24, color: '#64748B' },
        ],
        onClick: () => openInv({ chassis: chassisTarget }),
      };
    };

    const printersList = scopedNetDevices.filter((d) => d.device_type === 'PRINTER');
    const prOffline = printersList.filter((d) => !d.maintenance_mode && d.health_status === 'OFFLINE').length;
    const prOnline = printersList.length - prOffline;
    const prCrit = printersList.filter((d) => !d.maintenance_mode && d.health_status === 'CRITICAL').length;
    let prMidToner = 0;
    let prLowToner = 0;
    let prOkToner = 0;
    for (const p of printersList) {
      const pct = p.metrics?.min_toner_pct;
      if (pct === null || pct === undefined || !Number.isFinite(Number(pct))) prOkToner += 1;
      else if (Number(pct) < 15) prLowToner += 1;
      else if (Number(pct) <= 50) prMidToner += 1;
      else prOkToner += 1;
    }

    const printersCat = {
      key: 'PRINTER',
      code: 'IM',
      name: 'Impressoras',
      total: printersList.length,
      online: prOnline,
      offline: prOffline,
      critical: prCrit,
      bars: [
        { label: 'Offline', value: prOffline, color: '#C81E1E' },
        { label: 'Toner 15% a 50%', value: prMidToner, color: '#B45309' },
        { label: 'Toner abaixo de 15%', value: prLowToner, color: '#C81E1E' },
        { label: 'OK ou sem %', value: prOkToner, color: '#475569' },
      ],
      onClick: () => openInv({ tab: 'PRINTERS' }),
    };

    const makeNetCat = (key, code, name, matcher) => {
      const list = scopedNetDevices.filter(matcher);
      const offline = list.filter((d) => !d.maintenance_mode && d.health_status === 'OFFLINE').length;
      const critical = list.filter((d) => !d.maintenance_mode && d.health_status === 'CRITICAL').length;
      return {
        key,
        code,
        name,
        total: list.length,
        online: list.length - offline,
        offline,
        critical,
        bars: [
          { label: 'Offline', value: offline, color: '#64748B' },
          { label: 'Críticos', value: critical, color: '#C81E1E' },
        ],
        onClick: () => openInv({ tab: 'NETWORK_DEVICES' }),
      };
    };

    const allCats = [
      buildMachineCat('NB', 'Notebooks', 'LAPTOP'),
      buildMachineCat('DT', 'Desktops', 'DESKTOP'),
      printersCat,
      makeNetCat('AP', 'AP', 'Access points', (d) => d.device_type === 'ACCESS_POINT'),
      makeNetCat('SW', 'SW', 'Switches', (d) => d.device_type === 'SWITCH'),
      makeNetCat('RT', 'RT', 'Roteadores', (d) => d.device_type === 'ROUTER'),
      makeNetCat('NO', 'NO', 'Nobreaks', (d) => d.device_type === 'UPS'),
    ];
    return {
      active: allCats.filter((c) => c.total > 0),
      empty: allCats.filter((c) => c.total === 0),
    };
  }, [scopedMachines, scopedNetDevices, nowTimestamp, unitFilter]);

  const attentionSummary = useMemo(() => {
    const diskHigh = scopedMachines.filter((m) => Number(m.disk_usage_pct || 0) >= 85).length;
    const inact24 = scopedMachines.filter((m) => deriveMachineOperationalState(m, nowTimestamp).isOffline24h).length;
    const outdated = scopedMachines.filter((m) => m.agent_version && isAgentOutdated(m.agent_version, latestAgentVersion)).length;
    return {
      criticalPcs: overviewStats.pcCritical,
      warningPcs: overviewStats.pcWarning,
      diskHigh,
      printersOff: overviewStats.printersOff,
      printersTotal: overviewStats.printers,
      inact24,
      outdated,
      hasIssues:
        overviewStats.pcCritical > 0 ||
        overviewStats.pcWarning > 0 ||
        diskHigh > 0 ||
        overviewStats.printersOff > 0 ||
        inact24 > 0 ||
        outdated > 0,
    };
  }, [scopedMachines, overviewStats, nowTimestamp, latestAgentVersion]);

  const hardwareCompact = useMemo(() => {
    let ramLow = 0;
    let ram8 = 0;
    let ram16 = 0;
    let win10 = 0;
    let win11 = 0;
    let ssd = 0;
    let hdd = 0;
    for (const m of scopedMachines) {
      const gb = resolveNominalRamGb(m);
      if (gb > 0 && gb <= 4) ramLow += 1;
      else if (gb > 4 && gb <= 8) ram8 += 1;
      else if (gb > 8) ram16 += 1;

      const os = classifyOs(m);
      if (os === 'WIN10') win10 += 1;
      else if (os === 'WIN11') win11 += 1;

      const dk = classifyDisk(m);
      if (dk === 'SSD') ssd += 1;
      else if (dk === 'HDD') hdd += 1;
    }
    const tot = Math.max(1, scopedMachines.length);
    return {
      total: scopedMachines.length,
      ramLow,
      ram8,
      ram16,
      win10,
      win11,
      ssd,
      hdd,
      win10Pct: Math.round((win10 / tot) * 100),
      ramLowPct: Math.round((ramLow / tot) * 100),
    };
  }, [scopedMachines]);

  const unitsStackedRows = useMemo(() => {
    const map = new Map();
    for (const m of scopedMachines) {
      const uid = Number(m.unit_id || 0);
      if (!map.has(uid)) {
        map.set(uid, {
          uid,
          name: fixTextEncoding(m.unit_name || unitNameById.get(uid) || 'Unidade'),
          online: 0,
          critical: 0,
          offline: 0,
          total: 0,
        });
      }
      const r = map.get(uid);
      r.total += 1;
      if (m.health_status === 'OFFLINE') r.offline += 1;
      else if (m.health_status === 'CRITICAL') r.critical += 1;
      else r.online += 1;
    }
    return [...map.values()].sort((a, b) => b.total - a.total).slice(0, 6);
  }, [scopedMachines, unitNameById]);

  const maxUnitTotal = Math.max(1, ...unitsStackedRows.map((u) => u.total));
  const pcOnlineNow = overviewStats.pcNormal + overviewStats.pcWarning + overviewStats.pcCritical;
  const pcOnlinePct =
    scopedMachines.length > 0 ? Math.round((pcOnlineNow / scopedMachines.length) * 100) : 0;

  return (
    <PageContainer data-analytics-view="root">
      <PageHeader>
        <div className="h-copy">
          <h1>
            {subTab === 'OVERVIEW'
              ? 'Inventário do parque'
              : subTab === 'INVENTORY'
                ? 'Inventário em gráficos'
                : 'Rede e impressoras em gráficos'}
          </h1>
          <p>{scopeSummaryText}</p>
        </div>

        <div className="h-controls">
          <ScopeSelect
            aria-label="Filtrar gráficos por bairro"
            value={neighborhoodFilter}
            onChange={(e) => {
              setNeighborhoodFilter(e.target.value);
              setUnitFilter('ALL');
            }}
          >
            <option value="ALL">Todos os bairros ({neighborhoodOptions.length})</option>
            {neighborhoodOptions.map((n) => (
              <option key={n.key} value={n.key}>
                {n.label}
              </option>
            ))}
          </ScopeSelect>

          <ScopeSelect
            aria-label="Filtrar gráficos por unidade"
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value)}
          >
            <option value="ALL">Todas as unidades ({unitOptions.length})</option>
            {unitOptions.map((u) => (
              <option key={u.id} value={String(u.id)}>
                {fixTextEncoding(u.name)}
              </option>
            ))}
          </ScopeSelect>

          <ShiftBadge $inShift={isInShiftNow} title={`Expediente padrão configurado: ${String(workStartH).padStart(2, '0')}h às ${String(workEndH).padStart(2, '0')}h`}>
            <span className="sb-dot" />
            {isInShiftNow ? 'Agora: em expediente' : 'Agora: fora do expediente'}
          </ShiftBadge>

          <ActionBtn type="button" onClick={() => onRefreshFleet?.()}>
            <IconRefresh size={13} />
            <span>Atualizar</span>
          </ActionBtn>
        </div>
      </PageHeader>

      <SubTabBar role="tablist" aria-label="Visões analíticas">
        <SubTabBtn
          type="button"
          role="tab"
          aria-selected={subTab === 'OVERVIEW'}
          $active={subTab === 'OVERVIEW'}
          onClick={() => setSubTab('OVERVIEW')}
        >
          Visão geral
        </SubTabBtn>
        <SubTabBtn
          type="button"
          role="tab"
          aria-selected={subTab === 'INVENTORY'}
          $active={subTab === 'INVENTORY'}
          onClick={() => setSubTab('INVENTORY')}
        >
          Inventário e hardware
        </SubTabBtn>
        <SubTabBtn
          type="button"
          role="tab"
          aria-selected={subTab === 'NETWORK'}
          $active={subTab === 'NETWORK'}
          onClick={() => setSubTab('NETWORK')}
        >
          Rede e impressoras
        </SubTabBtn>
      </SubTabBar>

      {subTab === 'OVERVIEW' && (
        <>
          {/* 1. Cards por Categoria (Mini-Donuts + Mini-barras reais) */}
          <CategoryGrid aria-label="Inventário do parque por categoria">
            {executiveCategoryData.active.map((cat) => (
              <CategoryDonutCard
                key={cat.key}
                code={cat.code}
                name={cat.name}
                online={cat.online}
                offline={cat.offline}
                critical={cat.critical}
                bars={cat.bars}
                onClick={cat.onClick}
              />
            ))}
          </CategoryGrid>

          {executiveCategoryData.empty.length > 0 && (
            <EmptyCatBar>
              <span>
                Outras categorias sem equipamentos cadastrados neste escopo:{' '}
                <strong>{executiveCategoryData.empty.map((c) => c.name).join(', ')}</strong>
              </span>
              <div className="ecb-actions">
                <LinkBtn type="button" onClick={() => setShowEmptyCats((p) => !p)}>
                  <span>{showEmptyCats ? 'Ocultar' : 'Mostrar cards'}</span>
                </LinkBtn>
                <LinkBtn type="button" onClick={() => openInv({ tab: 'NETWORK_DEVICES' })}>
                  <span>Cadastrar ›</span>
                </LinkBtn>
              </div>
            </EmptyCatBar>
          )}

          {showEmptyCats && executiveCategoryData.empty.length > 0 && (
            <CategoryGrid aria-label="Categorias sem equipamentos cadastrados">
              {executiveCategoryData.empty.map((cat) => (
                <CategoryDonutCard
                  key={cat.key}
                  code={cat.code}
                  name={cat.name}
                  online={0}
                  offline={0}
                  critical={0}
                  bars={[]}
                  onClick={cat.onClick}
                />
              ))}
            </CategoryGrid>
          )}

          {/* 2. Faixa Precisa da sua atenção agora */}
          <AttentionStrip $hasIssues={attentionSummary.hasIssues} aria-label="Precisa da sua atenção agora">
            <div className="as-head">
              <span className="as-title">
                {attentionSummary.hasIssues
                  ? 'Precisa da sua atenção agora'
                  : 'Tudo saudável — nenhuma pendência crítica no momento'}
              </span>
              <span className="as-hint">clique para abrir a lista já filtrada</span>
            </div>
            <div className="as-grid">
              <AttentionMetricBtn
                type="button"
                $accent={attentionSummary.criticalPcs > 0 ? '#C81E1E' : '#94A3B8'}
                onClick={() => openInv({ status: 'CRITICAL' })}
              >
                <span className="am-num">{attentionSummary.criticalPcs}</span>
                <span className="am-lbl">estações críticas (RAM, CPU ou disco)</span>
              </AttentionMetricBtn>
              <AttentionMetricBtn
                type="button"
                $accent={attentionSummary.warningPcs > 0 ? '#B45309' : '#94A3B8'}
                onClick={() => openInv({ status: 'WARNING' })}
              >
                <span className="am-num">{attentionSummary.warningPcs}</span>
                <span className="am-lbl">estações em atenção</span>
              </AttentionMetricBtn>
              <AttentionMetricBtn
                type="button"
                $accent={attentionSummary.diskHigh > 0 ? '#B45309' : '#94A3B8'}
                onClick={() => openInv({ status: 'CRITICAL' })}
              >
                <span className="am-num">{attentionSummary.diskHigh}</span>
                <span className="am-lbl">com disco quase cheio (85% ou mais)</span>
              </AttentionMetricBtn>
              <AttentionMetricBtn
                type="button"
                $accent={attentionSummary.printersOff > 0 ? '#C81E1E' : '#94A3B8'}
                onClick={() => openInv({ tab: 'PRINTERS' })}
              >
                <span className="am-num">{attentionSummary.printersOff}</span>
                <span className="am-lbl">
                  impressoras offline (de {attentionSummary.printersTotal})
                </span>
              </AttentionMetricBtn>
              <AttentionMetricBtn
                type="button"
                $accent={attentionSummary.inact24 > 0 ? '#475569' : '#94A3B8'}
                onClick={() => openInv({ status: 'OFFLINE_24H' })}
              >
                <span className="am-num">{attentionSummary.inact24}</span>
                <span className="am-lbl">com inatividade acima de 24 h</span>
              </AttentionMetricBtn>
              <AttentionMetricBtn
                type="button"
                $accent={attentionSummary.outdated > 0 ? '#475569' : '#94A3B8'}
                onClick={() => openInv({ version: 'OUTDATED' })}
              >
                <span className="am-num">{attentionSummary.outdated}</span>
                <span className="am-lbl">agentes desatualizados</span>
              </AttentionMetricBtn>
            </div>
          </AttentionStrip>

          {/* 3. Três cards estratégicos (Saúde + Hardware do parque + Energia) */}
          <StrategicGrid>
            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Saúde dos computadores</h2>
                  <span className="ch-sub">{scopedMachines.length} estações</span>
                </div>
              </CardHeader>
              <div style={{ display: 'grid', gridTemplateColumns: '112px minmax(0, 1fr)', alignItems: 'center', gap: 14 }}>
                <div style={{ position: 'relative', width: 112, height: 112 }}>
                  <SvgMiniDonut
                    size={112}
                    stroke={14}
                    centerText={`${pcOnlinePct}% online`}
                    segments={[
                      { key: 'ok', count: overviewStats.pcNormal, color: '#2D6A4F' },
                      { key: 'w', count: overviewStats.pcWarning, color: '#B45309' },
                      { key: 'c', count: overviewStats.pcCritical, color: '#C81E1E' },
                      { key: 'o', count: overviewStats.pcOffline, color: '#CBD5E1' },
                    ]}
                  />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                    {pcOnlinePct}%
                  </div>
                </div>
                <DonutLegend>
                  {[
                    { key: 'NORMAL', label: 'Saudáveis', count: overviewStats.pcNormal, color: '#2D6A4F' },
                    { key: 'WARNING', label: 'Atenção', count: overviewStats.pcWarning, color: '#B45309' },
                    { key: 'CRITICAL', label: 'Críticos', count: overviewStats.pcCritical, color: '#C81E1E' },
                    { key: 'OFFLINE', label: 'Offline', count: overviewStats.pcOffline, color: '#CBD5E1' },
                  ].map((s) => (
                    <DonutLegendRow
                      key={s.key}
                      type="button"
                      $clickable
                      onClick={() => openInv({ status: s.key })}
                    >
                      <span className="dl-left">
                        <span className="dl-dot" style={{ background: s.color }} />
                        <span>{s.label}</span>
                      </span>
                      <span className="dl-right">
                        <span className="dl-val">{s.count}</span>
                      </span>
                    </DonutLegendRow>
                  ))}
                </DonutLegend>
              </div>
              <span style={{ fontSize: '0.73rem', color: '#5B655F', lineHeight: 1.4 }}>
                {isInShiftNow
                  ? `Agora são cerca de ${recifeHour}h (expediente ativo) e ${100 - pcOnlinePct}% das estações estão offline.`
                  : `Agora são cerca de ${recifeHour}h (fora do expediente). Estações desligadas fora do horário geram economia automática.`}
              </span>
            </SurfaceCard>

            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Hardware do parque</h2>
                  <span className="ch-sub">Base real para decisão de renovação e upgrades</span>
                </div>
              </CardHeader>
              <MiniDonutsRow>
                <MiniDonutCol>
                  <span className="mdc-title">Memória RAM</span>
                  <div className="mdc-body">
                    <div className="mdc-ring">
                      <SvgMiniDonut
                        size={64}
                        stroke={8}
                        segments={[
                          { key: 'r4', count: hardwareCompact.ramLow, color: '#9A6700' },
                          { key: 'r8', count: hardwareCompact.ram8, color: '#2D6A4F' },
                          { key: 'r16', count: hardwareCompact.ram16, color: '#1B4332' },
                        ]}
                      />
                      <div className="mdc-center">{hardwareCompact.total}</div>
                    </div>
                    <div className="mdc-leg">
                      <button type="button" onClick={() => openInv({ ram: '4' })}>≤4 GB · {hardwareCompact.ramLow}</button>
                      <button type="button" onClick={() => openInv({ ram: '8' })}>8 GB · {hardwareCompact.ram8}</button>
                      <button type="button" onClick={() => openInv({ ram: '16' })}>16+ GB · {hardwareCompact.ram16}</button>
                    </div>
                  </div>
                </MiniDonutCol>

                <MiniDonutCol>
                  <span className="mdc-title">Sistema</span>
                  <div className="mdc-body">
                    <div className="mdc-ring">
                      <SvgMiniDonut
                        size={64}
                        stroke={8}
                        segments={[
                          { key: 'w10', count: hardwareCompact.win10, color: '#9A6700' },
                          { key: 'w11', count: hardwareCompact.win11, color: '#2D6A4F' },
                        ]}
                      />
                      <div className="mdc-center">{hardwareCompact.total}</div>
                    </div>
                    <div className="mdc-leg">
                      <button type="button" onClick={() => openInv({ os: 'WIN10' })}>Win 10 · {hardwareCompact.win10}</button>
                      <button type="button" onClick={() => openInv({ os: 'WIN11' })}>Win 11 · {hardwareCompact.win11}</button>
                    </div>
                  </div>
                </MiniDonutCol>

                <MiniDonutCol>
                  <span className="mdc-title">Armazenamento</span>
                  <div className="mdc-body">
                    <div className="mdc-ring">
                      <SvgMiniDonut
                        size={64}
                        stroke={8}
                        segments={[
                          { key: 'ssd', count: hardwareCompact.ssd, color: '#2D6A4F' },
                          { key: 'hdd', count: hardwareCompact.hdd, color: '#9A6700' },
                        ]}
                      />
                      <div className="mdc-center">{hardwareCompact.total}</div>
                    </div>
                    <div className="mdc-leg">
                      <button type="button" onClick={() => openInv({ diskType: 'SSD' })}>SSD · {hardwareCompact.ssd}</button>
                      <button type="button" onClick={() => openInv({ diskType: 'HDD' })}>HD · {hardwareCompact.hdd}</button>
                    </div>
                  </div>
                </MiniDonutCol>
              </MiniDonutsRow>

              {hardwareCompact.win10 > 0 && (
                <InsightCallout>
                  <strong>{hardwareCompact.win10} máquina(s) ({hardwareCompact.win10Pct}%) usam Windows 10</strong>, cujo suporte padrão da Microsoft terminou em 14/10/2025 (salvo licença ESU).
                </InsightCallout>
              )}
              {(hardwareCompact.ramLow > 0 || hardwareCompact.hdd > 0) && (
                <InsightCallout>
                  <strong>{hardwareCompact.ramLow} máquina(s) ({hardwareCompact.ramLowPct}%) têm ≤4 GB de RAM</strong>
                  {hardwareCompact.hdd > 0 ? ` e ${hardwareCompact.hdd} usam HD mecânico` : ''}: candidatas prioritárias a upgrade.
                </InsightCallout>
              )}
            </SurfaceCard>

            <SurfaceCard data-dashboard-energy-card="true">
              <CardHeader>
                <div className="ch-titles">
                  <h2>Energia</h2>
                  <span className="ch-sub">Consumo em reais em tempo real</span>
                </div>
                <LinkBtn type="button" onClick={() => (onOpenEnergy ? onOpenEnergy() : onOpenMonitoring?.())}>
                  <span>abrir ›</span>
                </LinkBtn>
              </CardHeader>
              {energyLoading && !energyInsights ? (
                <EmptyBox>Calculando custos de energia...</EmptyBox>
              ) : !energyInsights ? (
                <EmptyBox>Dados de energia indisponíveis no momento.</EmptyBox>
              ) : (
                <>
                  <EnergyHeroPair>
                    <div>
                      <div className="eh-val">
                        {formatBrl(energyInsights.liveCostPerHourBrl)}
                        <span className="eh-unit">/h</span>
                      </div>
                      <div className="eh-sub">
                        agora, {energyInsights.onlineAssets} ligado(s) · {formatWattsShort(energyInsights.liveWatts)}
                      </div>
                    </div>
                    <div>
                      <div className="eh-val">{formatBrl(energyInsights.thisWeek7d.totalBrl)}</div>
                      <div className="eh-sub">
                        7 dias
                        {energyInsights.weekDeltaPct !== null && (
                          <strong style={{ marginLeft: 5, color: energyInsights.weekDeltaPct <= 0 ? '#2D6A4F' : '#B45309' }}>
                            {energyInsights.weekDeltaPct > 0 ? `+${energyInsights.weekDeltaPct}%` : `${energyInsights.weekDeltaPct}%`}
                          </strong>
                        )}
                      </div>
                    </div>
                  </EnergyHeroPair>

                  {energyInsights.yesterday.hasData ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                      <div style={{ fontSize: '0.73rem', color: '#5B655F', fontVariantNumeric: 'tabular-nums' }}>
                        Gasto de ontem: <strong style={{ color: '#1E2420' }}>{formatBrl(energyInsights.yesterday.totalBrl)}</strong>
                      </div>
                      <div style={{ height: 8, borderRadius: 999, background: 'rgba(30,36,32,0.08)', overflow: 'hidden', display: 'flex' }}>
                        <div style={{ width: `${energyInsights.yesterday.totalKwh > 0 ? (energyInsights.yesterday.workKwh / energyInsights.yesterday.totalKwh) * 100 : 100}%`, background: '#2D6A4F' }} />
                        <div style={{ width: `${energyInsights.yesterday.totalKwh > 0 ? (energyInsights.yesterday.afterHoursKwh / energyInsights.yesterday.totalKwh) * 100 : 0}%`, background: '#9A6700' }} />
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#5B655F', fontVariantNumeric: 'tabular-nums', lineHeight: 1.35 }}>
                        <strong style={{ color: '#8A5200' }}>
                          {energyInsights.yesterday.totalKwh > 0 ? Math.round((energyInsights.yesterday.afterHoursKwh / energyInsights.yesterday.totalKwh) * 100) : 0}% ({formatBrl(energyInsights.yesterday.afterHoursBrl)})
                        </strong>{' '}
                        fora do expediente. Dentro: {formatBrl(energyInsights.yesterday.workBrl)}.
                      </div>
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.72rem', color: '#64748B' }}>
                      Aguardando fechamento do ciclo diário de ontem.
                    </div>
                  )}

                  <div style={{ paddingTop: 8, borderTop: '1px solid rgba(30,36,32,0.06)', fontSize: '0.72rem', color: '#5B655F', fontVariantNumeric: 'tabular-nums' }}>
                    Economia das desligadas: <strong style={{ color: '#2D6A4F' }}>~{formatBrl(energyInsights.offlineSavedPerHourBrl)}/h</strong> ({energyInsights.offlineAssets} off)
                  </div>
                </>
              )}
            </SurfaceCard>
          </StrategicGrid>

          {/* 4. Unidades + Alertas abertos */}
          <MidGrid>
            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Unidades</h2>
                  <span className="ch-sub">Computadores por unidade. Clique para abrir.</span>
                </div>
                <LinkBtn type="button" onClick={() => openInv({ status: 'ALL' })}>
                  <span>ver todas ›</span>
                </LinkBtn>
              </CardHeader>
              {unitsStackedRows.length === 0 ? (
                <EmptyBox>Nenhuma unidade com estações cadastradas neste escopo.</EmptyBox>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {unitsStackedRows.map((u) => {
                    const widthPct = Math.max(8, Math.round((u.total / maxUnitTotal) * 100));
                    const onP = u.total > 0 ? (u.online / u.total) * 100 : 0;
                    const crP = u.total > 0 ? (u.critical / u.total) * 100 : 0;
                    const ofP = Math.max(0, 100 - onP - crP);
                    return (
                      <StackedUnitRow
                        key={u.uid}
                        type="button"
                        onClick={() => openInv({ unitId: u.uid, status: 'ALL' })}
                        title={`${u.name}: ${u.online} online, ${u.critical} crítico(s), ${u.offline} offline`}
                      >
                        <span className="su-name">{u.name}</span>
                        <div className="su-track">
                          <div style={{ width: `${widthPct}%`, display: 'flex', height: '100%' }}>
                            {onP > 0 && <div style={{ width: `${onP}%`, background: '#2D6A4F' }} />}
                            {crP > 0 && <div style={{ width: `${crP}%`, background: '#C81E1E' }} />}
                            {ofP > 0 && <div style={{ width: `${ofP}%`, background: '#CBD5E1' }} />}
                          </div>
                        </div>
                        <span className="su-val">{u.total}</span>
                      </StackedUnitRow>
                    );
                  })}
                  <HealthLegendRow style={{ marginTop: 4 }}>
                    <span className="hl-item"><span className="hl-dot" style={{ background: '#2D6A4F' }} />Online</span>
                    <span className="hl-item"><span className="hl-dot" style={{ background: '#C81E1E' }} />Crítico</span>
                    <span className="hl-item"><span className="hl-dot" style={{ background: '#CBD5E1' }} />Offline</span>
                  </HealthLegendRow>
                </div>
              )}
            </SurfaceCard>

            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Alertas abertos</h2>
                  <span className="ch-sub">Ocorrências priorizadas por gravidade</span>
                </div>
                <LinkBtn type="button" onClick={() => onOpenMonitoring?.()}>
                  <span>{scopedAlerts.length} no total, {overviewStats.criticalAlerts} críticos ›</span>
                </LinkBtn>
              </CardHeader>
              {scopedAlerts.length === 0 ? (
                <EmptyBox>
                  <IconCheckCircle size={18} color="#2D6A4F" />
                  <span>Nenhum alerta aberto no escopo atual.</span>
                </EmptyBox>
              ) : (
                <AlertList>
                  {scopedAlerts.slice(0, 5).map((al) => {
                    const isCrit = al.severity === 'CRITICAL';
                    const hm = formatTimeHm(al.created_at);
                    return (
                      <AlertListItem
                        key={al.id}
                        type="button"
                        onClick={() => {
                          if (al.machine_id) {
                            const m = allMachines.find((x) => Number(x.id) === Number(al.machine_id));
                            if (m) {
                              onOpenMachineInMap?.(m);
                              return;
                            }
                          }
                          onOpenMonitoring?.();
                        }}
                      >
                        <Pill
                          $bg={isCrit ? 'rgba(200, 30, 30, 0.10)' : 'rgba(180, 83, 9, 0.12)'}
                          $color={isCrit ? '#C81E1E' : '#B45309'}
                        >
                          {isCrit ? 'Crítico' : 'Atenção'}
                        </Pill>
                        <div style={{ minWidth: 0 }}>
                          <div className="al-msg">{al.message}</div>
                          <div className="al-meta">
                            {al.location}
                            {hm ? ` · ${hm}` : al.created_at ? ` · ${formatRelativeAgo(al.created_at, nowTimestamp)}` : ''}
                          </div>
                        </div>
                      </AlertListItem>
                    );
                  })}
                </AlertList>
              )}
            </SurfaceCard>
          </MidGrid>

          {/* 5. Três cards de base (Impressão + Programas + Disco quase cheio — Print 3) */}
          <BottomTripleGrid>
            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Impressão</h2>
                  <span className="ch-sub">Páginas impressas (contador real)</span>
                </div>
                <SegToggle role="group" aria-label="Período de impressão">
                  <button
                    type="button"
                    data-active={pagesRankingMode === 'TODAY'}
                    onClick={() => setPagesRankingMode('TODAY')}
                  >
                    Hoje
                  </button>
                  <button
                    type="button"
                    data-active={pagesRankingMode === 'TOTAL'}
                    onClick={() => setPagesRankingMode('TOTAL')}
                  >
                    Total
                  </button>
                </SegToggle>
              </CardHeader>
              {pagesByUnitBars.length === 0 ? (
                <EmptyBox>
                  {pagesRankingMode === 'TODAY'
                    ? 'Nenhuma página registrada hoje.'
                    : 'Nenhum contador reportado ainda.'}
                </EmptyBox>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {pagesByUnitBars.slice(0, 5).map((r) => (
                    <SimpleRankRow key={r.key} type="button" $clickable onClick={r.onClick}>
                      <span className="sr-lbl">{r.label}</span>
                      <span className="sr-val">{Number(r.value || 0).toLocaleString('pt-BR')}</span>
                    </SimpleRankRow>
                  ))}
                </div>
              )}
            </SurfaceCard>

            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Programas mais instalados</h2>
                  <span className="ch-sub">Entre {scopedMachines.length} computadores</span>
                </div>
              </CardHeader>
              {softwareLoading ? (
                <EmptyBox>Carregando programas...</EmptyBox>
              ) : topSoftwareBars.length === 0 ? (
                <EmptyBox>Nenhum software inventariado neste escopo.</EmptyBox>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {topSoftwareBars.slice(0, 5).map((r) => (
                    <SimpleRankRow key={r.key} type="button" $clickable onClick={r.onClick}>
                      <span className="sr-lbl">{r.label}</span>
                      <span className="sr-val">{Number(r.value || 0).toLocaleString('pt-BR')}</span>
                    </SimpleRankRow>
                  ))}
                </div>
              )}
            </SurfaceCard>

            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Disco quase cheio</h2>
                  <span className="ch-sub">Computadores com 85% ou mais de uso</span>
                </div>
              </CardHeader>
              {diskFullByUnitBars.length === 0 ? (
                <EmptyBox>
                  <IconCheckCircle size={16} color="#2D6A4F" />
                  <span>Nenhuma estação com disco acima de 85%.</span>
                </EmptyBox>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {diskFullByUnitBars.slice(0, 5).map((r) => (
                    <SimpleRankRow key={r.key} type="button" $clickable onClick={r.onClick}>
                      <span className="sr-lbl">{r.label}</span>
                      <span className="sr-val">{Number(r.value || 0).toLocaleString('pt-BR')}</span>
                    </SimpleRankRow>
                  ))}
                </div>
              )}
            </SurfaceCard>
          </BottomTripleGrid>
        </>
      )}

      {subTab === 'INVENTORY' && (
        <>
          <DonutGrid aria-label="Distribuição de hardware do parque">
            <DonutCard
              title="Memória RAM instalada"
              subtitle="Por computador (capacidade nominal)"
              totalLabel="computadores"
              items={ramDonutItems}
            />
            <DonutCard
              title="Sistema operacional"
              subtitle="Versão do Windows reportada"
              totalLabel="computadores"
              items={osDonutItems}
            />
            <DonutCard
              title="Tipo de armazenamento"
              subtitle="Disco principal do sistema"
              totalLabel="computadores"
              items={diskDonutItems}
            />
            <DonutCard
              title="Fabricantes"
              subtitle="Marca identificada no inventário"
              totalLabel="computadores"
              items={brandDonutItems}
            />
          </DonutGrid>

          <RankingsGrid>
            <HorizontalBarCard
              title="Programas mais instalados"
              subtitle={`Top 8 no escopo (${scopedMachines.length} computadores)`}
              items={topSoftwareBars}
              loading={softwareLoading}
              emptyText="Nenhum software inventariado neste escopo ainda."
              barColor="#2D6A4F"
            />
            <HorizontalBarCard
              title="Disco quase cheio, por local"
              subtitle="Computadores com ≥85% do disco ocupado"
              items={diskFullByUnitBars}
              emptyText="Nenhuma estação com disco acima de 85%."
              barColor="#D97706"
            />
          </RankingsGrid>
        </>
      )}

      {subTab === 'NETWORK' && (
        <>
          <DonutGrid aria-label="Indicadores de rede e impressoras">
            <DonutCard
              title="Status dos ativos de rede"
              subtitle="SNMP, IPP e sondagem LAN"
              totalLabel="ativos"
              items={netStatusDonut}
            />
            <DonutCard
              title="Tipos de ativos"
              subtitle="Infraestrutura monitorada"
              totalLabel="ativos"
              items={netTypeDonut}
            />
            <DonutCard
              title="Toner das impressoras"
              subtitle="Menor nível reportado"
              totalLabel="impressoras"
              items={tonerDonut}
            />
            <DonutCard
              title="Saúde das estações"
              subtitle="Computadores no escopo"
              totalLabel="computadores"
              items={pcHealthDonut}
            />
          </DonutGrid>

          <RankingsGrid>
            <HorizontalBarCard
              title={
                pagesRankingMode === 'TODAY'
                  ? 'Páginas impressas hoje'
                  : 'Páginas impressas (total)'
              }
              subtitle="Contadores reais por unidade"
              headerRight={
                <SegToggle role="group" aria-label="Período de impressão">
                  <button
                    type="button"
                    data-active={pagesRankingMode === 'TODAY'}
                    onClick={() => setPagesRankingMode('TODAY')}
                  >
                    Hoje
                  </button>
                  <button
                    type="button"
                    data-active={pagesRankingMode === 'TOTAL'}
                    onClick={() => setPagesRankingMode('TOTAL')}
                  >
                    Total
                  </button>
                </SegToggle>
              }
              items={pagesByUnitBars}
              emptyText={
                pagesRankingMode === 'TODAY'
                  ? 'Nenhuma página impressa registrada hoje.'
                  : 'Nenhum contador SNMP/IPP reportado ainda.'
              }
              barColor="#2D6A4F"
            />
            <HorizontalBarCard
              title="Incidentes de rede e toner"
              subtitle="Ativos com alerta, offline ou toner ≤15%"
              items={netIncidentsByUnitBars}
              emptyText="Nenhum incidente de rede ou toner no escopo."
              barColor="#C81E1E"
            />
          </RankingsGrid>
        </>
      )}
    </PageContainer>
  );
}

export default AnalyticsDashboardView;
