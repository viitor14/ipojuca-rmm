import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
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

  // Carga sob demanda do catálogo de softwares apenas na sub-aba Inventário
  useEffect(() => {
    if (subTab !== 'INVENTORY' || !token) return undefined;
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

  const scopeSummaryText = `${scopedMachines.length} ${scopedMachines.length === 1 ? 'computador' : 'computadores'} · ${scopedNetDevices.length} ${scopedNetDevices.length === 1 ? 'ativo de rede' : 'ativos de rede'}${socketConnected ? ' · Tempo real ativo' : ''}`;

  const totalHealthDenom = Math.max(1, overviewStats.total);
  const segHealthy = overviewStats.pcNormal + overviewStats.netNormal;
  const segWarn = overviewStats.pcWarning + overviewStats.netWarning;
  const segCrit = overviewStats.pcCritical + overviewStats.netCritical;
  const segOff = overviewStats.pcOffline + overviewStats.netOffline;

  return (
    <PageContainer data-analytics-view="root">
      <PageHeader>
        <div className="h-copy">
          <h1>
            {subTab === 'OVERVIEW'
              ? 'Visão geral do parque'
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
          <KpiGrid aria-label="Indicadores executivos do parque">
            <KpiCard
              type="button"
              $pillBg="rgba(45, 106, 79, 0.10)"
              $pillColor="#1B4332"
              onClick={() => openInv({ status: 'ALL' })}
            >
              <span className="k-title">Dispositivos monitorados</span>
              <span className="k-value">{overviewStats.total.toLocaleString('pt-BR')}</span>
              <span className="k-pill">
                {scopedMachines.length} PCs · {scopedNetDevices.length} rede
              </span>
            </KpiCard>

            <KpiCard
              type="button"
              $pillBg="rgba(45, 106, 79, 0.10)"
              $pillColor="#1B4332"
              onClick={() => openInv({ status: 'ONLINE' })}
            >
              <span className="k-title">Online agora</span>
              <span className="k-value">{overviewStats.online.toLocaleString('pt-BR')}</span>
              <span className="k-pill">{overviewStats.onlinePct}% do parque</span>
            </KpiCard>

            <KpiCard
              type="button"
              $pillBg={
                overviewStats.criticalAlerts > 0
                  ? 'rgba(200, 30, 30, 0.10)'
                  : scopedAlerts.length > 0
                    ? 'rgba(180, 83, 9, 0.11)'
                    : 'rgba(45, 106, 79, 0.10)'
              }
              $pillColor={
                overviewStats.criticalAlerts > 0
                  ? '#C81E1E'
                  : scopedAlerts.length > 0
                    ? '#B45309'
                    : '#1B4332'
              }
              onClick={() => onOpenMonitoring?.()}
            >
              <span className="k-title">Alertas abertos</span>
              <span className="k-value">{scopedAlerts.length.toLocaleString('pt-BR')}</span>
              <span className="k-pill">
                {overviewStats.criticalAlerts > 0
                  ? `${overviewStats.criticalAlerts} ${overviewStats.criticalAlerts === 1 ? 'crítico' : 'críticos'}`
                  : scopedAlerts.length > 0
                    ? 'Nenhum crítico'
                    : 'Tudo normal'}
              </span>
            </KpiCard>

            <KpiCard
              type="button"
              $pillBg={
                overviewStats.lowToner > 0
                  ? 'rgba(180, 83, 9, 0.12)'
                  : 'rgba(45, 106, 79, 0.10)'
              }
              $pillColor={overviewStats.lowToner > 0 ? '#B45309' : '#1B4332'}
              onClick={() => openInv({ tab: 'PRINTERS' })}
            >
              <span className="k-title">Toner crítico</span>
              <span className="k-value">{overviewStats.lowToner.toLocaleString('pt-BR')}</span>
              <span className="k-pill">
                {overviewStats.lowToner > 0 ? 'abaixo de 15%' : 'Níveis normais'}
              </span>
            </KpiCard>
          </KpiGrid>

          <SurfaceCard data-dashboard-energy-card="true">
            <CardHeader>
              <div className="ch-titles">
                <h2>Energia elétrica — leitura rápida em reais</h2>
                <span className="ch-sub">
                  Quanto os equipamentos ligados estão gastando agora, o custo de ontem e a comparação semanal
                  {energyInsights?.isScaledEstimate ? ' (estimativa proporcional por localidade)' : ''}
                </span>
              </div>
              <LinkBtn type="button" onClick={() => (onOpenEnergy ? onOpenEnergy() : onOpenMonitoring?.())}>
                <span>Abrir análise de energia</span>
                <IconArrowRight size={13} />
              </LinkBtn>
            </CardHeader>

            {energyLoading && !energyInsights ? (
              <EmptyBox>Calculando custos de energia em tempo real...</EmptyBox>
            ) : !energyInsights ? (
              <EmptyBox>Dados de energia indisponíveis no momento.</EmptyBox>
            ) : (
              <EnergyStripGrid>
                <EnergyMiniCard $dot="#2D6A4F">
                  <span className="em-label">
                    <span className="em-dot" />
                    Online agora (gastando)
                  </span>
                  <span className="em-val">{formatBrl(energyInsights.liveCostPerHourBrl)}/h</span>
                  <span className="em-sub">
                    {energyInsights.onlineAssets} ativos ligados · {formatWattsShort(energyInsights.liveWatts)} agora
                  </span>
                </EnergyMiniCard>

                <EnergyMiniCard $dot="#D97706">
                  <span className="em-label">
                    <span className="em-dot" />
                    Gasto de ontem
                  </span>
                  <span className="em-val">
                    {energyInsights.yesterday.hasData
                      ? formatBrl(energyInsights.yesterday.totalBrl)
                      : 'Sem registro'}
                  </span>
                  {energyInsights.yesterday.hasData && (
                    <div className="em-bar" aria-hidden="true">
                      <div
                        style={{
                          width: `${energyInsights.yesterday.totalKwh > 0 ? (energyInsights.yesterday.workKwh / energyInsights.yesterday.totalKwh) * 100 : 100}%`,
                          background: '#2D6A4F',
                        }}
                      />
                      <div
                        style={{
                          width: `${energyInsights.yesterday.totalKwh > 0 ? (energyInsights.yesterday.afterHoursKwh / energyInsights.yesterday.totalKwh) * 100 : 0}%`,
                          background: '#D97706',
                        }}
                      />
                    </div>
                  )}
                  <span className="em-sub">
                    {energyInsights.yesterday.hasData
                      ? `Expediente ${formatBrl(energyInsights.yesterday.workBrl)} · Fora ${formatBrl(energyInsights.yesterday.afterHoursBrl)}`
                      : 'Aguardando fechamento do ciclo diário'}
                  </span>
                </EnergyMiniCard>

                <EnergyMiniCard $dot="#0F766E">
                  <span className="em-label">
                    <span className="em-dot" />
                    Últimos 7 dias
                  </span>
                  <span className="em-val">{formatBrl(energyInsights.thisWeek7d.totalBrl)}</span>
                  <span className="em-sub">
                    {energyInsights.lastWeek7d.hasData ? (
                      <>
                        Semana anterior: <strong>{formatBrl(energyInsights.lastWeek7d.totalBrl)}</strong>
                        {energyInsights.weekDeltaPct !== null && (
                          <span
                            style={{
                              marginLeft: 6,
                              fontWeight: 700,
                              color: energyInsights.weekDeltaPct <= 0 ? '#2D6A4F' : '#B45309',
                            }}
                          >
                            ({energyInsights.weekDeltaPct > 0 ? `+${energyInsights.weekDeltaPct}%` : `${energyInsights.weekDeltaPct}%`})
                          </span>
                        )}
                      </>
                    ) : (
                      `Projeção mensal: ~${formatBrl(energyInsights.projectedMonthCostBrl)}`
                    )}
                  </span>
                </EnergyMiniCard>

                <EnergyMiniCard $dot="#64748B">
                  <span className="em-label">
                    <span className="em-dot" />
                    Desligados agora (Off)
                  </span>
                  <span className="em-val">{energyInsights.offlineAssets} ativos</span>
                  <span className="em-sub">
                    Economizando ~{formatBrl(energyInsights.offlineSavedPerHourBrl)}/h · Gasto deles (30d):{' '}
                    <strong>{formatBrl(energyInsights.offlineHistoricalCostBrl)}</strong>
                  </span>
                </EnergyMiniCard>
              </EnergyStripGrid>
            )}
          </SurfaceCard>

          <MidGrid>
            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Saúde do parque</h2>
                  <span className="ch-sub">Distribuição combinada de estações e ativos de rede</span>
                </div>
              </CardHeader>

              <HealthBarTrack aria-hidden="true">
                {segHealthy > 0 && (
                  <div
                    className="hb-seg"
                    style={{ width: `${(segHealthy / totalHealthDenom) * 100}%`, background: '#2D6A4F' }}
                  />
                )}
                {segWarn > 0 && (
                  <div
                    className="hb-seg"
                    style={{ width: `${(segWarn / totalHealthDenom) * 100}%`, background: '#D97706' }}
                  />
                )}
                {segCrit > 0 && (
                  <div
                    className="hb-seg"
                    style={{ width: `${(segCrit / totalHealthDenom) * 100}%`, background: '#C81E1E' }}
                  />
                )}
                {segOff > 0 && (
                  <div
                    className="hb-seg"
                    style={{ width: `${(segOff / totalHealthDenom) * 100}%`, background: '#94A3B8' }}
                  />
                )}
              </HealthBarTrack>

              <HealthLegendRow>
                <span className="hl-item">
                  <span className="hl-dot" style={{ background: '#2D6A4F' }} />
                  Saudáveis <strong>{segHealthy}</strong>
                </span>
                <span className="hl-item">
                  <span className="hl-dot" style={{ background: '#D97706' }} />
                  Atenção <strong>{segWarn}</strong>
                </span>
                <span className="hl-item">
                  <span className="hl-dot" style={{ background: '#C81E1E' }} />
                  Críticos <strong>{segCrit}</strong>
                </span>
                <span className="hl-item">
                  <span className="hl-dot" style={{ background: '#94A3B8' }} />
                  Offline <strong>{segOff}</strong>
                </span>
              </HealthLegendRow>

              <MiniCategoryGrid>
                <MiniCategoryTile
                  type="button"
                  $footColor={overviewStats.desktopsOff > 0 ? '#B45309' : '#2D6A4F'}
                  onClick={() => openInv({ chassis: 'DESKTOP' })}
                >
                  <span className="mc-head">
                    <IconMonitor size={13} />
                    Desktops
                  </span>
                  <span className="mc-val">{overviewStats.desktops}</span>
                  <span className="mc-foot">
                    {overviewStats.desktopsOff > 0
                      ? `${overviewStats.desktopsOff} offline`
                      : 'Todos online'}
                  </span>
                </MiniCategoryTile>

                <MiniCategoryTile
                  type="button"
                  $footColor={overviewStats.laptopsOff > 0 ? '#B45309' : '#2D6A4F'}
                  onClick={() => openInv({ chassis: 'LAPTOP' })}
                >
                  <span className="mc-head">
                    <IconMonitor size={13} />
                    Notebooks
                  </span>
                  <span className="mc-val">{overviewStats.laptops}</span>
                  <span className="mc-foot">
                    {overviewStats.laptopsOff > 0
                      ? `${overviewStats.laptopsOff} offline`
                      : 'Todos online'}
                  </span>
                </MiniCategoryTile>

                <MiniCategoryTile
                  type="button"
                  $footColor={overviewStats.printersOff > 0 ? '#C81E1E' : '#2D6A4F'}
                  onClick={() => openInv({ tab: 'PRINTERS' })}
                >
                  <span className="mc-head">
                    <IconPrinter size={13} />
                    Impressoras
                  </span>
                  <span className="mc-val">{overviewStats.printers}</span>
                  <span className="mc-foot">
                    {overviewStats.printersOff > 0
                      ? `${overviewStats.printersOff} offline`
                      : scopedNetDevices.length > overviewStats.printers
                        ? `+${scopedNetDevices.length - overviewStats.printers} rede`
                        : 'Todas online'}
                  </span>
                </MiniCategoryTile>
              </MiniCategoryGrid>
            </SurfaceCard>

            <SurfaceCard>
              <CardHeader>
                <div className="ch-titles">
                  <h2>Alertas recentes</h2>
                  <span className="ch-sub">Ocorrências abertas priorizadas por gravidade</span>
                </div>
                <LinkBtn type="button" onClick={() => onOpenMonitoring?.()}>
                  <span>Ver todos</span>
                  <IconArrowRight size={13} />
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
                            {al.created_at ? ` · ${formatRelativeAgo(al.created_at, nowTimestamp)}` : ''}
                          </div>
                        </div>
                      </AlertListItem>
                    );
                  })}
                </AlertList>
              )}
            </SurfaceCard>
          </MidGrid>

          <SurfaceCard>
            <CardHeader>
              <div className="ch-titles">
                <h2>Dispositivos que precisam de atenção</h2>
                <span className="ch-sub">
                  Estações críticas, em atenção, desligadas ou impressoras com toner baixo
                </span>
              </div>

              <FilterPillRow role="group" aria-label="Filtrar dispositivos por tipo">
                {[
                  { id: 'ALL', label: 'Todos' },
                  { id: 'DESKTOP', label: 'Desktops' },
                  { id: 'LAPTOP', label: 'Notebooks' },
                  { id: 'PRINTER', label: 'Impressoras' },
                ].map((opt) => (
                  <FilterPillBtn
                    key={opt.id}
                    type="button"
                    $active={attentionTypeFilter === opt.id}
                    onClick={() => setAttentionTypeFilter(opt.id)}
                  >
                    {opt.label}
                  </FilterPillBtn>
                ))}
              </FilterPillRow>
            </CardHeader>

            {attentionRows.length === 0 ? (
              <EmptyBox>
                <IconCheckCircle size={18} color="#2D6A4F" />
                <span>Nenhum dispositivo precisando de atenção neste filtro.</span>
              </EmptyBox>
            ) : (
              <>
                <TableScroller>
                  <StyledTable>
                    <thead>
                      <tr>
                        <th>Dispositivo</th>
                        <th>Tipo</th>
                        <th>Local</th>
                        <th>Status</th>
                        <th className="t-right">Detalhe / Conexão</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attentionRows.slice(0, 10).map((row) => {
                        const isCrit = row.status === 'CRITICAL';
                        const isWarn = row.status === 'WARNING';
                        return (
                          <tr key={row.key} onClick={row.onClick}>
                            <td>
                              <div className="t-main">{row.name}</div>
                              {row.sub && <div className="t-sub">{row.sub}</div>}
                            </td>
                            <td>{row.typeLabel}</td>
                            <td>{row.location}</td>
                            <td>
                              <Pill
                                $bg={
                                  isCrit
                                    ? 'rgba(200, 30, 30, 0.10)'
                                    : isWarn
                                      ? 'rgba(180, 83, 9, 0.12)'
                                      : 'rgba(100, 116, 139, 0.12)'
                                }
                                $color={
                                  isCrit ? '#C81E1E' : isWarn ? '#B45309' : '#475569'
                                }
                              >
                                {isCrit ? 'Crítico' : isWarn ? 'Atenção' : 'Offline'}
                              </Pill>
                            </td>
                            <td className="t-right" style={{ color: '#526058' }}>
                              {row.detail}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </StyledTable>
                </TableScroller>
                {attentionRows.length > 10 && (
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <LinkBtn type="button" onClick={() => openInv({ status: 'ATTENTION' })}>
                      <span>Ver todos os {attentionRows.length} no Inventário</span>
                      <IconArrowRight size={13} />
                    </LinkBtn>
                  </div>
                )}
              </>
            )}
          </SurfaceCard>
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
