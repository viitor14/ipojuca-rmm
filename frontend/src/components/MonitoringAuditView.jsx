import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import { comparePtBr, sortByLabel } from '../utils/sortOptions';
import { rmmApi } from '../services/api';
import { EnergyMonitoringView } from './EnergyMonitoringView';
import { ExecutiveReportsView } from './ExecutiveReportsView';
import { RemoteRecordingPlayerModal } from './RemoteRecordingPlayerModal';
import {
  IconRefresh,
  IconSearch,
  IconMapPin,
  IconDownload,
  IconPower,
  IconClipboardList,
  IconPlay,
  IconShieldCheck,
  IconClose,
  IconChevronDown,
  IconChevronRight,
  IconCheck,
} from './Icons';

const PageContainer = styled.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({ theme }) => theme.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 16px 20px 32px;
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

  h1 {
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  p {
    font-size: 0.82rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 3px;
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
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
  }
`;

const TabBar = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 639px) {
    gap: 14px;
  }
`;

const TabBtn = styled.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.textPrimary : theme.colors.textSecondary};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
  flex-shrink: 0;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : 'transparent'};
    border-radius: 2px 2px 0 0;
  }

  .t-badge {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({ $active }) =>
      $active ? 'rgba(45, 106, 79, 0.12)' : 'rgba(30, 36, 32, 0.06)'};
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  }
`;

const KpiBand = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const KpiCell = styled.div`
  padding: 14px 18px;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 820px) {
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

    &:nth-child(2n) {
      border-right: none;
    }

    &:nth-last-child(-n + 2) {
      border-bottom: none;
    }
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
    background: ${({ $color }) => $color};
  }

  .k-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted || theme.colors.textSecondary};
  }
`;

const AlertKpiBtn = styled.button`
  padding: 14px 18px;
  border: none;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ $active, theme }) =>
    $active ? 'rgba(45, 106, 79, 0.08)' : theme.colors.bgSurface};
  box-shadow: ${({ $active, theme }) =>
    $active ? `inset 0 -2px 0 ${theme.colors.brandPrimary}` : 'none'};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
  cursor: pointer;
  color: inherit;
  font-family: inherit;
  transition: background 140ms ease, box-shadow 140ms ease;

  &:last-child {
    border-right: none;
  }

  &:hover {
    background: ${({ $active, theme }) =>
      $active ? 'rgba(45, 106, 79, 0.11)' : theme.colors.bgSurfaceSubtle};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: -2px;
  }

  @media (max-width: 820px) {
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

    &:nth-child(2n) {
      border-right: none;
    }

    &:nth-last-child(-n + 2) {
      border-bottom: none;
    }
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
    background: ${({ $color }) => $color};
  }

  .k-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted || theme.colors.textSecondary};
  }
`;

const SegmentedToggle = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  gap: 2px;

  button {
    height: 28px;
    padding: 0 10px;
    border: none;
    border-radius: 5px;
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 140ms ease, color 140ms ease;

    &[data-active='true'] {
      background: ${({ theme }) => theme.colors.bgSurface};
      color: ${({ theme }) => theme.colors.textPrimary};
      box-shadow: 0 1px 2px rgba(20, 26, 22, 0.08);
    }

    &:hover:not([data-active='true']) {
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }
`;

const ActiveFilterStrip = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.74rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  .afs-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .afs-right {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-variant-numeric: tabular-nums;
  }

  .afs-clear {
    border: none;
    background: transparent;
    padding: 0;
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.brandPrimary};
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
`;

const ActiveChipBtn = styled.button`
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

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }
`;

const AlertGroupSubList = styled.div`
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  .ag-row {
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr) 150px auto;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    background: ${({ theme }) => theme.colors.bgSurface};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    border-radius: ${({ theme }) => theme.radius.sm};
    font-size: 0.76rem;

    @media (max-width: 820px) {
      grid-template-columns: 1fr;
      gap: 4px;
    }
  }

  .ag-msg {
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .ag-metric {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 1px;
  }

  .ag-time {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-align: right;
    white-space: nowrap;

    @media (max-width: 820px) {
      text-align: left;
    }
  }
`;

const METRIC_LABELS = {
  CPU_USAGE_PCT: 'Uso de CPU',
  CPU: 'Uso de CPU',
  RAM_USAGE_PCT: 'Uso de RAM',
  RAM: 'Uso de RAM',
  DISK_USAGE_PCT: 'Uso de Disco',
  DISK: 'Uso de Disco',
  TEMPERATURE_C: 'Temperatura',
  TEMP: 'Temperatura',
  INACTIVITY_24H: 'Inatividade >24h',
  OFFLINE: 'Offline',
  OFFLINE_24H: 'Offline >24h',
  SPOOLER_DOWN: 'Spooler parado',
  PRINTER_TONER: 'Toner / Suprimento',
  PRINTER_ERROR: 'Erro de impressora',
  TONER_LOW: 'Toner baixo',
  TONER_CRITICAL: 'Toner crítico',
  TONER_PREMATURE_SWAP: 'Troca prematura de toner',
  UPS_ON_BATTERY: 'Nobreak em bateria',
  UPS_BATTERY_LOW: 'Bateria baixa (nobreak)',
  PORTS_DOWN: 'Portas desconectadas',
  HIGH_LATENCY: 'Latência elevada',
  PACKET_LOSS: 'Perda de pacotes',
  IP_CHANGED: 'Alteração de IP',
  HARDWARE_RAM: 'Alteração de RAM',
  HARDWARE_DISK: 'Alteração de disco',
  HARDWARE_IP: 'Alteração de IP',
  NETWORK_DEVICE: 'Ativo de rede',
  HARDWARE_CHANGE: 'Alteração de hardware',
  TELEMETRY: 'Telemetria',
};

function formatMetricLabel(metric) {
  const raw = String(metric || '').trim().toUpperCase();
  if (!raw) return 'Telemetria';
  return METRIC_LABELS[raw] || raw.replace(/_/g, ' ');
}

function classifyAlertAssetCategory(alert) {
  if (!alert?.is_network_device) return 'COMPUTERS';
  const dt = String(alert.device_type || '').toUpperCase();
  const metric = String(alert.metric_name || '').toUpperCase();
  const host = String(alert.hostname || '');
  if (
    dt === 'PRINTER' ||
    /PRINTER|TONER|SPOOLER/.test(metric) ||
    /impressora|laserjet|ecotank|brother|epson|kyocera|lexmark|ricoh/i.test(host)
  ) {
    return 'PRINTERS';
  }
  return 'NETWORK';
}

const AlertQuickPillsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .aq-group {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .aq-sep {
    width: 1px;
    height: 18px;
    background: rgba(30, 36, 32, 0.12);
    margin: 0 2px;
  }
`;

const AlertQuickPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, $tone }) =>
      $active
        ? $tone === 'danger'
          ? '#B91C1C'
          : '#1E2420'
        : 'rgba(30, 36, 32, 0.12)'};
  background: ${({ $active, $tone }) =>
    $active
      ? $tone === 'danger'
        ? '#B91C1C'
        : '#1E2420'
      : '#FFFFFF'};
  color: ${({ $active, theme }) =>
    $active ? '#FFFFFF' : theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

  .aq-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 700;
    opacity: ${({ $active }) => ($active ? 0.92 : 0.85)};
  }

  &:hover {
    border-color: ${({ $tone, theme }) =>
      $tone === 'danger' ? 'rgba(185, 28, 28, 0.48)' : theme.colors.borderStrong};
    color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.colors.textPrimary)};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }
`;

const FilterBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  .search-box {
    position: relative;
    flex: 1;
    min-width: 240px;
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .search-ico {
    position: absolute;
    left: 10px;
    pointer-events: none;
    display: inline-flex;
  }

  input,
  select {
    height: 34px;
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.78rem;
    padding: 0 10px;

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.1);
    }
  }

  input {
    width: 100%;
    padding-left: 32px;
  }

  @media (max-width: 639px) {
    .search-box {
      min-width: 100%;
    }
    select {
      flex: 1 1 calc(50% - 4px);
      min-width: 130px;
    }
  }
`;

const CategoryStrip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 3px;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
`;

const CatPill = styled.button`
  height: 26px;
  padding: 0 10px;
  border-radius: 5px;
  border: none;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimarySubtle : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const AuditMachineBanner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid rgba(45, 106, 79, 0.28);
  background: rgba(45, 106, 79, 0.06);

  .amb-info {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    min-width: 0;
    font-size: 0.78rem;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .amb-ico {
    color: ${({ theme }) => theme.colors.brandPrimary};
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  .amb-host {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.brandPrimary};
  }

  .amb-meta {
    font-size: 0.73rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .amb-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
`;

const HostFilterBtn = styled.button`
  border: none;
  background: transparent;
  padding: 0;
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: inherit;
  font-weight: 700;
  color: ${({ $muted, theme }) =>
    $muted ? theme.colors.textSecondary : theme.colors.brandPrimary};
  cursor: pointer;
  text-align: left;

  &:hover {
    color: ${({ theme }) => theme.colors.brandPrimaryHover || theme.colors.brandPrimary};
    text-decoration: underline;
  }
`;

const HostActionsInline = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`;

const HostFilterChipBtn = styled.button`
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 7px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 0.65rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
    background: rgba(45, 106, 79, 0.08);
    color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

const AuditHostNotice = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid rgba(180, 83, 9, 0.28);
  background: rgba(180, 83, 9, 0.08);
  color: #92400e;
  font-size: 0.78rem;
  font-weight: 600;
`;

const AuditDateRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  .date-grp {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  input[type='date'] {
    height: 32px;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.75rem;
    font-family: ${({ theme }) => theme.fonts.mono};
    padding: 0 8px;

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.brandPrimary};
    }
  }
`;

const PresetStrip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 2px;
`;

const PresetBtn = styled.button`
  height: 26px;
  padding: 0 8px;
  border-radius: 5px;
  border: none;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimarySubtle : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const ChainBanner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ $valid }) => ($valid ? '#BBF7D0' : '#FECACA')};
  background: ${({ $valid }) => ($valid ? '#F0FDF4' : '#FEF2F2')};
  color: ${({ $valid }) => ($valid ? '#166534' : '#991B1B')};
  font-size: 0.77rem;
  font-weight: 600;

  .cb-meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.7rem;
    font-weight: 600;
  }
`;

const TableCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
`;

const TableScroller = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.79rem;

  thead th {
    text-align: left;
    padding: 10px 14px;
    font-size: 0.69rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textSecondary};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 11px 14px;
    border-bottom: 1px solid rgba(30, 36, 32, 0.06);
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  tbody tr:hover {
    background: #f9faf8;
  }

  .mono {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.73rem;
  }

  .sub {
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 2px;
  }
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};
`;

const MiniBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.brandPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: ${({ theme }) => theme.colors.brandPrimarySubtle};
    border-color: rgba(45, 106, 79, 0.3);
  }
`;

const AuditActionToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};

  .aat-info {
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    strong {
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }

  .aat-btns {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
`;

const NoiseInfoBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 9px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid rgba(100, 116, 139, 0.28);
  background: rgba(248, 250, 252, 0.96);
  color: #334155;
  font-size: 0.76rem;

  .nib-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
`;

const ConfirmBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const ConfirmModalCard = styled.div`
  width: min(470px, 100%);
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22);
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  h3 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  p {
    margin: 0;
    font-size: 0.8rem;
    line-height: 1.48;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .cm-note {
    padding: 9px 11px;
    border-radius: 7px;
    border: 1px solid rgba(180, 83, 9, 0.26);
    background: rgba(180, 83, 9, 0.08);
    color: #92400e;
    font-size: 0.74rem;
    line-height: 1.42;
  }

  .cm-foot {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }
`;

const EmptyBox = styled.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.82rem;
`;

const AuditFooterBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  font-size: 0.74rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  .footer-meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .cat-count {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const CatCount = styled.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`;

const LanIpBadge = styled.div`
  margin-top: 2px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`;

const WanSubLabel = styled.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({ theme }) => theme.colors.textMuted || theme.colors.textSecondary};
  white-space: nowrap;
`;

function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function formatAlertRelativeTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const diffMin = Math.floor((Date.now() - d.getTime()) / 60000);
  if (diffMin < 1) return 'agora';
  if (diffMin < 60) return `há ${diffMin} min`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `há ${diffH}h`;
  const diffD = Math.floor(diffH / 24);
  return `há ${diffD}d`;
}

function formatAlertCompactDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const day = String(d.getDate()).padStart(2, '0');
  const mon = String(d.getMonth() + 1).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${day}/${mon} · ${hh}:${mm}`;
}

function getAlertAssetBadge(alert) {
  const cat = classifyAlertAssetCategory(alert);
  if (cat === 'PRINTERS') {
    return { label: 'Impressora', bg: 'rgba(45,106,79,0.10)', color: '#1B4332' };
  }
  if (cat === 'NETWORK') {
    return { label: 'Rede', bg: 'rgba(15,118,110,0.10)', color: '#0F766E' };
  }
  return null;
}

const ACTION_LABELS = {
  AUTH_LOGIN_SUCCESS: 'Login realizado',
  AUTH_LOGIN_FAILED: 'Tentativa de login negada',
  AUTH_LOGOUT: 'Logout realizado',
  AUTH_PASSWORD_CHANGED: 'Senha própria alterada',
  AUTH_PASSWORD_CHANGE_FAILED: 'Falha na troca de senha',
  USER_CREATED: 'Usuário criado',
  USER_UPDATED: 'Usuário editado',
  USER_PASSWORD_RESET: 'Senha redefinida (Admin)',
  USER_DELETED: 'Usuário excluído',
  REMOTE_SESSION_STARTED: 'Acesso remoto iniciado',
  REMOTE_SESSION_ENDED: 'Acesso remoto encerrado',
  REMOTE_PASSWORD_ROTATED: 'Senha remota rotacionada',
  REMOTE_CONFIG_UPDATED: 'Config. de acesso remoto atualizada',
  REMOTE_RECORDING_VIEWED: 'Gravação remota assistida',
  REMOTE_RECORDING_EXPORTED: 'Gravação remota exportada',
  REMOTE_RECORDING_VERIFIED: 'Integridade SHA-256 verificada',
  REMOTE_RECORDING_PURGED: 'Gravação expurgada (retenção)',
  REMOTE_RECORDING_RECOMPRESS_TRIGGERED: 'Compactação MP4 disparada',
  SECURITY_BLOCKED_RECORDING_SPOOF: 'Spoof de gravação bloqueado',
  SECURITY_RECORDING_POLICY_WEAKENED: 'Política de auditoria enfraquecida',
  AUDIT_CHAIN_VERIFIED: 'Cadeia de auditoria verificada',
  AUDIT_LOG_EXPORTED: 'Trilha de auditoria exportada',
  REMOTE_TASK_DISPATCHED: 'Ação remota enviada',
  REMOTE_TASK_RESULT: 'Retorno de ação remota',
  REMOTE_TASK_DISPATCH_ERROR: 'Erro ao despachar ação',
  MANUAL_TELEMETRY_REFRESH: 'Coleta manual de telemetria',
  AGENT_OTA_UPDATE_REQUESTED: 'Atualização OTA enviada',
  AGENT_OTA_UPDATE_ALL_REQUESTED: 'Atualização OTA global',
  AGENT_INSTALLER_DOWNLOADED: 'Instalador baixado',
  AGENT_AUTO_ENROLLED: 'Estação cadastrada',
  AGENT_REBOUND: 'Reassociação de hardware',
  AGENT_REVOKED: 'Agente revogado',
  AGENT_UNREVOKED: 'Agente reativado',
  AGENT_DISCONNECTED: 'Agente desconectado',
  AGENT_AUTH_FAILED: 'Auth de agente recusada',
  AGENT_MESSAGE_SENT: 'Mensagem enviada (TI)',
  AGENT_MESSAGE_RECEIVED: 'Mensagem recebida (PC)',
  AGENT_MESSAGES_ACKNOWLEDGED: 'Conversa visualizada / atendida',
  ENDPOINT_POLICY_CREATED: 'Política de bloqueio criada',
  ENDPOINT_POLICY_UPDATED: 'Política de bloqueio atualizada',
  ENDPOINT_POLICY_DELETED: 'Política de bloqueio removida',
  ENDPOINT_POLICY_ENFORCED: 'Bloqueio aplicado na estação',
  ENDPOINT_CATEGORY_CREATED: 'Categoria de sites criada',
  ENDPOINT_CATEGORY_UPDATED: 'Categoria de sites atualizada',
  ENDPOINT_CATEGORY_DELETED: 'Categoria de sites excluída',
  ENDPOINT_CATEGORY_RESET: 'Categoria de sites restaurada',
  NETWORK_DEVICE_CREATED: 'Ativo de rede cadastrado',
  NETWORK_DEVICE_UPDATED: 'Ativo de rede atualizado',
  NETWORK_DEVICE_DELETED: 'Ativo de rede removido',
  NETWORK_DEVICE_PROBE_NOW: 'Teste manual de ativo de rede',
  NETWORK_ALERT_ACKNOWLEDGED: 'Alerta de ativo reconhecido',
  NETWORK_DISCOVERY_REQUESTED: 'Varredura de rede solicitada',
  NETWORK_DISCOVERY_COMPLETED: 'Varredura de rede concluída',
  UNIT_PROBE_UPDATED: 'Sonda local da unidade atualizada',
  MACHINE_RELOCATED: 'Estação movida',
  MACHINE_REMOVED_TO_REVOKED: 'Estação movida para Revogados',
  MACHINE_DELETED: 'Estação removida',
  UNIT_CREATED: 'Unidade criada',
  UNIT_UPDATED: 'Unidade editada',
  UNIT_DELETED: 'Unidade excluída',
  UNIT_CORPORATE_TEMPLATE_APPLIED: 'Planta empresarial (2 andares) aplicada',
  UNIT_LAYOUT_REORGANIZED: 'Corredores da planta reorganizados',
  SECTOR_CREATED: 'Setor criado',
  SECTOR_UPDATED: 'Setor editado',
  SECTOR_DELETED: 'Setor excluído',
  SECURITY_BLOCKED_ARBITRARY_COMMAND: 'Comando livre bloqueado',
  SECURITY_BLOCKED_UNKNOWN_TASK: 'Tarefa desconhecida bloqueada',
  SECURITY_BLOCKED_INSUFFICIENT_ROLE: 'Ação bloqueada (RBAC)',
  SECURITY_BLOCKED_TASK_RESULT_SPOOF: 'Spoof de tarefa bloqueado',
  SECURITY_BLOCKED_ACTIVE_AGENT_REBIND: 'Rebind ativo bloqueado',
  HARDWARE_KEY_CONFLICT: 'Conflito de hardware',
  NETWORK_DEVICE_IP_CHANGED: 'IP DHCP atualizado automaticamente',
  ENERGY_SETTINGS_UPDATED: 'Tarifa de energia atualizada',
  UNIT_ENERGY_SETTINGS_UPDATED: 'Regime 24h/expediente da unidade atualizado',
  MACHINE_ENERGY_CALIBRATED: 'Potência (W) da estação calibrada',
  MACHINE_CHASSIS_UPDATED: 'Tipo de equipamento atualizado (Desktop/Notebook)',
  NETDEV_ENERGY_CALIBRATED: 'Potência (W) do ativo calibrada',
  EXECUTIVE_REPORT_EXPORTED: 'Relatório executivo exportado',
  POWER_SCHEDULE_CREATED: 'Agenda de desligamento criada',
  POWER_SCHEDULE_UPDATED: 'Agenda de desligamento atualizada',
  POWER_SCHEDULE_DELETED: 'Agenda de desligamento removida',
  AGENT_POWER_SCHEDULED_SHUTDOWN: 'Desligamento automático executado',
  AGENT_POWER_USER_DEFERRED: 'Desligamento adiado pelo usuário',
  PRINT_QUEUE_ENTRY_DISMISSED: 'Erro de fila de impressão excluído',
  ALERT_RESOLVED: 'Alerta confirmado como resolvido',
  ALERT_GROUP_RESOLVED: 'Alertas do equipamento resolvidos',
  NETWORK_ALERT_RESOLVED: 'Alerta de rede resolvido',
};

function formatActionLabel(actionType) {
  const code = String(actionType || '').trim();
  if (!code) return 'Evento';
  if (ACTION_LABELS[code]) return ACTION_LABELS[code];
  const readable = code.toLowerCase().replace(/_/g, ' ');
  return readable.charAt(0).toUpperCase() + readable.slice(1);
}

function sanitizeCsvCell(value) {
  let str = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function formatAuditIp(rawIp) {
  if (!rawIp) return '—';
  const cleaned = String(rawIp).split(',')[0].trim().replace(/^::ffff:/i, '');
  if (!cleaned) return '—';
  return cleaned === '::1' ? '127.0.0.1' : cleaned;
}

function parseDetailsObj(raw) {
  if (!raw) return {};
  if (typeof raw === 'object' && !Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }
  return {};
}

function resolveAuditMachineLanIp(log, machineIpMap) {
  const detailsObj = parseDetailsObj(log?.details_json);
  const candidates = [
    log?.machine_ip,
    detailsObj?.machine_ip,
    log?.machine_id ? machineIpMap?.get(Number(log.machine_id)) : null,
  ];
  for (const raw of candidates) {
    const cleaned = formatAuditIp(raw);
    if (cleaned && cleaned !== '—' && cleaned !== '0.0.0.0' && cleaned !== '127.0.0.1') {
      return cleaned;
    }
  }
  return null;
}

function isPrivateOrLocalIpv4(ip) {
  if (!ip || ip === '—') return true;
  if (ip === '127.0.0.1' || ip === '0.0.0.0' || ip === 'localhost') return true;
  if (/^10\./.test(ip)) return true;
  if (/^192\.168\./.test(ip)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)) return true;
  return false;
}

function getAuditOriginHint(ip) {
  if (!ip || ip === '—') return '';
  if (ip === '127.0.0.1') return 'Localhost (VPS)';
  return isPrivateOrLocalIpv4(ip) ? 'Rede interna' : 'NAT / Internet';
}

function formatDurationBrief(totalSec) {
  const s = Math.max(0, Math.round(Number(totalSec || 0)));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m < 60) return `${m}m ${rem}s`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

function classifyAuditAction(actionType = '') {
  const act = String(actionType).toUpperCase();
  if (
    act.startsWith('REMOTE_SESSION') ||
    act.startsWith('REMOTE_RECORDING') ||
    act === 'REMOTE_PASSWORD_ROTATED' ||
    act === 'REMOTE_CONFIG_UPDATED'
  ) {
    return { category: 'REMOTE', color: '#0F766E', bg: 'rgba(15, 118, 110, 0.12)' };
  }
  if (
    act.startsWith('SECURITY_') ||
    act.startsWith('AUDIT_') ||
    act.startsWith('ENDPOINT_POLICY') ||
    act.startsWith('ENDPOINT_CATEGORY') ||
    act.includes('FAILED') ||
    act.includes('REVOKED') ||
    act.includes('CONFLICT') ||
    act.includes('ERROR')
  ) {
    if (act === 'AUDIT_CHAIN_VERIFIED' || act === 'AUDIT_LOG_EXPORTED') {
      return { category: 'SECURITY', color: '#0F766E', bg: 'rgba(15, 118, 110, 0.11)' };
    }
    return { category: 'SECURITY', color: '#C81E1E', bg: 'rgba(200, 30, 30, 0.10)' };
  }
  if (
    act.startsWith('REMOTE_TASK') ||
    act.startsWith('AGENT_OTA') ||
    act.startsWith('AGENT_POWER') ||
    act === 'MANUAL_TELEMETRY_REFRESH' ||
    act.startsWith('AGENT_MESSAGE')
  ) {
    return { category: 'TASKS', color: '#B45309', bg: 'rgba(180, 83, 9, 0.11)' };
  }
  if (act.startsWith('USER_') || act.startsWith('AUTH_')) {
    return { category: 'USERS', color: '#2D6A4F', bg: 'rgba(45, 106, 79, 0.11)' };
  }
  return { category: 'INFRA', color: '#475569', bg: 'rgba(100, 116, 139, 0.11)' };
}

const AUDIT_HIDDEN_KEYS = new Set([
  'hostname',
  'machine_hostname',
  'machine_ip',
  'ip_address',
  'agentUuid',
  'agent_uuid',
  'machine_id',
  'unit_id',
  'sector_id',
  'device_id',
  'user_id',
  'operator_name',
  'task_id',
  'session_uuid',
  'task_code',
]);

const AUDIT_KEY_LABELS = {
  reason: 'Motivo',
  status: 'Status',
  name: 'Nome',
  code: 'Sigla',
  email: 'E-mail',
  role: 'Perfil',
  version: 'Versão',
  agent_version: 'Versão',
  ip: 'IP',
  old_ip: 'IP anterior',
  new_ip: 'Novo IP',
  unit_name: 'Unidade',
  sector_name: 'Setor',
  printer_name: 'Impressora',
  user_name: 'Usuário',
  pages: 'Páginas',
  count: 'Quantidade',
  format: 'Formato',
  preset: 'Período',
  shutdown_time: 'Horário',
  path: 'Ação',
};

function formatAgentPathLabel(rawPath) {
  const p = String(rawPath || '').toLowerCase();
  if (!p) return '';
  if (p.includes('/pending')) return 'verificação de tarefas';
  if (p.includes('/heartbeat')) return 'envio de status';
  if (p.includes('network-probe')) return 'sondagem de rede';
  if (p.includes('print-audit')) return 'auditoria de impressão';
  if (p.includes('remote-status')) return 'status do acesso remoto';
  if (p.includes('software')) return 'inventário de programas';
  return p.replace(/^\/api/, '').replace(/^\/+/, '');
}

function formatRolePt(role) {
  const r = String(role || '').toUpperCase();
  if (r === 'ADMIN_N2') return 'Administrador';
  if (r === 'TECH_N1') return 'Técnico';
  if (r === 'VIEWER') return 'Visualizador';
  if (r === 'DEMO') return 'Demonstração';
  return role || '';
}

function formatTaskStatusPt(status) {
  const s = String(status || '').toUpperCase();
  if (s === 'COMPLETED' || s === 'OK' || s === 'SUCCESS') return 'Concluída';
  if (s === 'FAILED' || s === 'ERROR') return 'Falhou';
  if (s === 'PENDING' || s === 'QUEUED') return 'Pendente';
  if (s === 'RUNNING' || s === 'IN_PROGRESS') return 'Em execução';
  return status || 'OK';
}

function summarizeAuditDetails(raw, actionType = '', locationLookup = null) {
  if (!raw) return '—';
  let obj = raw;
  if (typeof raw === 'string') {
    try {
      obj = JSON.parse(raw);
    } catch {
      return raw.slice(0, 160);
    }
  }
  if (typeof obj !== 'object' || obj === null) return String(obj);

  const act = String(actionType || '').toUpperCase();

  // --- Autenticação e agentes ---
  if (act === 'AGENT_AUTH_FAILED') {
    const actionLabel = formatAgentPathLabel(obj.path);
    return actionLabel
      ? `Token do agente inválido ou revogado durante ${actionLabel}`
      : 'Token do agente inválido ou revogado';
  }
  if (act === 'AGENT_AUTO_ENROLLED') {
    const parts = ['Estação registrada automaticamente'];
    if (obj.agent_version) parts.push(`Agente v${obj.agent_version}`);
    if (obj.unit_name || obj.sector_name) {
      parts.push([obj.unit_name, obj.sector_name].filter(Boolean).join(' · '));
    }
    return parts.join(' · ');
  }
  if (act === 'AGENT_REBOUND') {
    return obj.reason
      ? `Identidade de hardware atualizada automaticamente (${obj.reason})`
      : 'Identidade de hardware atualizada automaticamente';
  }
  if (act === 'AGENT_REVOKED' || act === 'MACHINE_REMOVED_TO_REVOKED') {
    return obj.reason ? `Movida para Revogados · Motivo: ${obj.reason}` : 'Agente movido para Revogados';
  }
  if (act === 'AGENT_UNREVOKED') {
    return obj.reason ? `Agente reativado · Motivo: ${obj.reason}` : 'Agente reativado pelo administrador';
  }
  if (act === 'MACHINE_DELETED') {
    return obj.reason ? `Estação excluída · Motivo: ${obj.reason}` : 'Estação removida definitivamente';
  }
  if (act === 'MACHINE_RELOCATED') {
    const fromUnit =
      obj.from_unit_name ||
      locationLookup?.unitNameById?.get(Number(obj.from_unit_id)) ||
      '';
    const fromSector =
      obj.from_sector_name ||
      locationLookup?.sectorNameById?.get(Number(obj.from_sector_id)) ||
      '';
    const toUnit =
      obj.unit_name ||
      obj.to_unit_name ||
      locationLookup?.unitNameById?.get(Number(obj.unit_id)) ||
      '';
    const toSector =
      obj.sector_name ||
      obj.to_sector_name ||
      locationLookup?.sectorNameById?.get(Number(obj.sector_id)) ||
      '';
    const hasFrom = Boolean(fromUnit || fromSector);
    const hasTo = Boolean(toUnit || toSector);
    if (hasFrom && hasTo) {
      const sameUnit =
        (fromUnit && toUnit && fromUnit === toUnit) ||
        (!fromUnit && !toUnit) ||
        (obj.from_unit_id && obj.unit_id && Number(obj.from_unit_id) === Number(obj.unit_id));
      if (sameUnit) {
        const originLabel = fromSector || fromUnit;
        const destLabel = toSector || toUnit;
        const unitSuffix = toUnit && fromSector && toSector ? ` (${toUnit})` : '';
        return `${originLabel} → ${destLabel}${unitSuffix}`;
      }
      const fromFull = [fromUnit, fromSector].filter(Boolean).join(' · ');
      const toFull = [toUnit, toSector].filter(Boolean).join(' · ');
      return `${fromFull} → ${toFull}`;
    }
    if (hasTo) {
      return `Movida para ${[toSector, toUnit].filter(Boolean).join(' · ')}`;
    }
    return 'Posição atualizada na planta';
  }

  // --- Mensagens / Chat ---
  if (act === 'AGENT_MESSAGE_SENT') {
    return obj.preview ? `Mensagem enviada: “${String(obj.preview).slice(0, 90)}”` : 'Mensagem enviada ao usuário da estação';
  }
  if (act === 'AGENT_MESSAGE_RECEIVED') {
    return obj.preview ? `Resposta recebida: “${String(obj.preview).slice(0, 90)}”` : 'Nova mensagem recebida da estação';
  }
  if (act === 'AGENT_MESSAGES_ACKNOWLEDGED') {
    return 'Conversa marcada como atendida';
  }

  // --- Usuários e sessão ---
  if (act === 'LOGIN_SUCCESS') {
    return obj.email ? `Acesso realizado por ${obj.email}` : 'Acesso realizado com sucesso';
  }
  if (act === 'LOGIN_FAILED') {
    return obj.email ? `Tentativa de login recusada para ${obj.email}` : 'Credenciais inválidas informadas';
  }
  if (act === 'LOGOUT') {
    return 'Sessão encerrada pelo usuário';
  }
  if (act === 'USER_CREATED' || act === 'USER_UPDATED' || act === 'USER_DELETED') {
    const parts = [];
    if (obj.name || obj.target_name) parts.push(obj.name || obj.target_name);
    if (obj.email || obj.target_email) parts.push(obj.email || obj.target_email);
    if (obj.role || obj.new_role) parts.push(`Perfil: ${formatRolePt(obj.role || obj.new_role)}`);
    return parts.join(' · ') || 'Operação de usuário registrada';
  }
  if (act === 'PASSWORD_CHANGED') {
    return obj.email ? `Senha atualizada (${obj.email})` : 'Senha da conta atualizada';
  }

  // --- Unidades e setores ---
  if (act === 'UNIT_CREATED' || act === 'UNIT_UPDATED' || act === 'UNIT_DELETED') {
    const parts = [];
    if (obj.name) parts.push(obj.name);
    if (obj.code) parts.push(`Sigla ${obj.code}`);
    if (obj.sectors_count !== undefined) parts.push(`${obj.sectors_count} setor(es)`);
    if (obj.relocated_machines_count > 0) parts.push(`${obj.relocated_machines_count} estação(ões) realocada(s)`);
    return parts.join(' · ') || 'Unidade atualizada';
  }
  if (act === 'SECTOR_CREATED' || act === 'SECTOR_UPDATED' || act === 'SECTOR_DELETED') {
    const parts = [];
    if (obj.name) parts.push(obj.name);
    if (obj.code) parts.push(`Sigla ${obj.code}`);
    if (obj.unit_name) parts.push(obj.unit_name);
    return parts.join(' · ') || 'Setor atualizado';
  }

  // --- Rede e impressoras ---
  if (act === 'NETWORK_DEVICE_IP_CHANGED') {
    const name = obj.name ? `${obj.name} · ` : '';
    return `${name}IP atualizado de ${obj.old_ip || '—'} para ${obj.new_ip || '—'}`;
  }
  if (
    act === 'NETWORK_DEVICE_CREATED' ||
    act === 'NETWORK_DEVICE_UPDATED' ||
    act === 'NETWORK_DEVICE_DELETED' ||
    act === 'NETWORK_DEVICE_PROBE_NOW'
  ) {
    const parts = [];
    if (obj.name) parts.push(obj.name);
    if (obj.ip_address || obj.ip) parts.push(obj.ip_address || obj.ip);
    if (obj.unit_name) parts.push(obj.unit_name);
    return parts.join(' · ') || 'Operação em ativo de rede';
  }
  if (act === 'NETWORK_ALERT_ACKNOWLEDGED') {
    return obj.name ? `Alerta reconhecido em ${obj.name}` : 'Alerta de ativo reconhecido';
  }
  if (act === 'NETWORK_DISCOVERY_REQUESTED') {
    return obj.unit_name ? `Varredura iniciada na unidade ${obj.unit_name}` : 'Varredura de rede iniciada';
  }
  if (act === 'NETWORK_DISCOVERY_COMPLETED') {
    const count = obj.found_count ?? obj.devices_found ?? obj.count;
    return count !== undefined ? `${count} equipamento(s) encontrado(s) na rede` : 'Varredura concluída';
  }
  if (act === 'PRINT_QUEUE_ENTRY_DISMISSED') {
    return [obj.printer_name, obj.user_name ? `usuário ${obj.user_name}` : '']
      .filter(Boolean)
      .join(' · ') || 'Erro removido da fila de impressão';
  }

  // --- Energia e desligamento ---
  if (act === 'POWER_SCHEDULE_CREATED' || act === 'POWER_SCHEDULE_UPDATED' || act === 'POWER_SCHEDULE_DELETED') {
    const parts = [];
    if (obj.name) parts.push(obj.name);
    if (obj.shutdown_time) parts.push(`às ${obj.shutdown_time}`);
    return parts.join(' · ') || 'Agenda de desligamento atualizada';
  }
  if (act === 'AGENT_POWER_USER_DEFERRED') {
    return obj.defer_minutes ? `Adiado por ${obj.defer_minutes} min pelo usuário` : 'Desligamento adiado pelo usuário';
  }
  if (act === 'AGENT_POWER_SCHEDULED_SHUTDOWN') {
    return obj.schedule_name ? `Executado pela agenda “${obj.schedule_name}”` : 'Desligamento automático executado';
  }
  if (act === 'ENERGY_SETTINGS_UPDATED') {
    return obj.tariff_brl !== undefined ? `Tarifa definida em R$ ${Number(obj.tariff_brl).toFixed(4)}/kWh` : 'Parâmetros de tarifa atualizados';
  }
  if (act === 'UNIT_ENERGY_SETTINGS_UPDATED') {
    return obj.is_24h ? 'Regime alterado para 24h' : 'Horário de expediente atualizado';
  }
  if (act === 'MACHINE_ENERGY_CALIBRATED') {
    return obj.watts ? `Potência ajustada para ${obj.watts} W` : 'Consumo estimado calibrado';
  }

  // --- Políticas / Relatórios ---
  if (act.startsWith('ENDPOINT_POLICY_') || act.startsWith('ENDPOINT_CATEGORY_')) {
    return obj.name || obj.label || 'Regra atualizada';
  }
  if (act === 'EXECUTIVE_REPORT_EXPORTED') {
    const parts = ['Relatório executivo'];
    if (obj.format) parts.push(String(obj.format).toUpperCase());
    if (obj.preset) parts.push(`Período ${obj.preset}`);
    return parts.join(' · ');
  }

  // --- Acesso remoto e forense ---
  if (act === 'REMOTE_SESSION_STARTED') {
    const parts = [];
    if (obj.rustdesk_id) parts.push(`RustDesk ID ${obj.rustdesk_id}`);
    if (obj.reason) parts.push(`Motivo: ${obj.reason}`);
    else parts.push('Acesso remoto desassistido');
    if (obj.unit_name || obj.sector_name) {
      parts.push([obj.unit_name, obj.sector_name].filter(Boolean).join(' · '));
    }
    if (obj.session_uuid) parts.push(`Sessão ${String(obj.session_uuid).slice(0, 8)}`);
    return parts.join(' · ');
  }
  if (act === 'REMOTE_SESSION_ENDED') {
    const parts = [];
    if (obj.duration_seconds !== undefined && obj.duration_seconds !== null) {
      parts.push(`Duração: ${formatDurationBrief(obj.duration_seconds)}`);
    }
    if (obj.ended_by === 'RUSTDESK_CLOSED') parts.push('Encerrado ao fechar RustDesk');
    else if (obj.ended_by === 'DASHBOARD_OPERATOR') parts.push('Encerrado pelo painel');
    if (obj.password_rotation_requested) parts.push('Rotação de senha solicitada');
    if (obj.unit_name || obj.sector_name) {
      parts.push([obj.unit_name, obj.sector_name].filter(Boolean).join(' · '));
    }
    return parts.join(' · ') || 'Sessão remota encerrada';
  }
  if (act === 'REMOTE_PASSWORD_ROTATED') {
    const parts = [];
    parts.push(
      obj.rotation_reason === 'POST_SESSION'
        ? 'Nova senha aplicada após encerramento da sessão'
        : 'Nova senha criptografada aplicada na estação'
    );
    if (obj.rustdesk_id) parts.push(`RustDesk ID ${obj.rustdesk_id}`);
    if (obj.unit_name || obj.sector_name) {
      parts.push([obj.unit_name, obj.sector_name].filter(Boolean).join(' · '));
    }
    if (Number(obj.unattended_ready) === 1 || obj.unattended_ready === true) {
      parts.push('Acesso desassistido pronto');
    }
    return parts.join(' · ');
  }
  if (act === 'REMOTE_CONFIG_UPDATED') {
    const parts = [];
    if (obj.server_host) parts.push(`Servidor ${obj.server_host}`);
    if (obj.default_access_mode) {
      parts.push(`Modo: ${obj.default_access_mode === 'UNATTENDED' ? 'Desassistido' : obj.default_access_mode}`);
    }
    if (obj.recording_enabled !== undefined) {
      parts.push(
        Number(obj.recording_enabled) || obj.recording_enabled === true
          ? `Gravação ativa (${obj.recording_retention_days || 30}d)`
          : 'Gravação desativada'
      );
    }
    parts.push(Number(obj.is_enabled) || obj.is_enabled === true ? 'Acesso ativo' : 'Acesso desativado');
    return parts.join(' · ');
  }
  if (act === 'REMOTE_RECORDING_VIEWED') {
    const parts = ['Reprodução auditada no player'];
    if (obj.session_operator_name) parts.push(`Sessão de ${obj.session_operator_name}`);
    if (obj.frame_count) parts.push(`${obj.frame_count} quadro(s)`);
    if (obj.session_uuid) parts.push(`Sessão ${String(obj.session_uuid).slice(0, 8)}`);
    return parts.join(' · ');
  }
  if (act === 'REMOTE_RECORDING_EXPORTED') {
    const parts = [`Exportação ${String(obj.format || 'webm').toUpperCase()}`];
    if (obj.frame_count) parts.push(`${obj.frame_count} quadro(s)`);
    if (obj.session_uuid) parts.push(`Sessão ${String(obj.session_uuid).slice(0, 8)}`);
    return parts.join(' · ');
  }
  if (act === 'REMOTE_RECORDING_VERIFIED') {
    const ok = obj.valid === true || Number(obj.valid) === 1;
    const parts = [ok ? 'Selo SHA-256 + AES-256-GCM íntegro' : 'Divergência de integridade detectada'];
    if (obj.total_frames) parts.push(`${obj.verified_frames || 0}/${obj.total_frames} quadros`);
    if (obj.session_uuid) parts.push(`Sessão ${String(obj.session_uuid).slice(0, 8)}`);
    return parts.join(' · ');
  }
  if (act === 'SECURITY_RECORDING_POLICY_WEAKENED') {
    if (obj.summary) return `Alerta anti-sabotagem: ${obj.summary}`;
    if (Array.isArray(obj.changes) && obj.changes.length > 0) {
      return `Alerta anti-sabotagem: ${obj.changes
        .map((c) => `${c.label || c.field}: ${c.before} → ${c.after}`)
        .join(' | ')}`;
    }
    return 'Alerta anti-sabotagem: redução de controle de auditoria remota';
  }
  if (act === 'AUDIT_CHAIN_VERIFIED') {
    const ok = obj.valid === true || Number(obj.valid) === 1;
    const base = ok
      ? `Cadeia HMAC-SHA-256 íntegra (${obj.total_checked || 0} registro(s) selado(s))`
      : `Quebra detectada no registro #${obj.first_broken_id || '?'}`;
    return obj.chain_head_hash
      ? `${base} · Selo ${String(obj.chain_head_hash).slice(0, 14)}…`
      : base;
  }
  if (act === 'AUDIT_LOG_EXPORTED') {
    const fmt = String(obj.format || 'csv').toUpperCase();
    const parts = [`Exportação forense ${fmt}`, `${obj.row_count || 0} registro(s)`];
    if (obj.export_sha256) parts.push(`SHA-256 ${String(obj.export_sha256).slice(0, 14)}…`);
    return parts.join(' · ');
  }
  if (act === 'REMOTE_RECORDING_RECOMPRESS_TRIGGERED') {
    const cnt = Number(obj.pending_frames_count || 0);
    const mb = Number(obj.pending_frames_mb || 0).toFixed(1);
    return `Compactação MP4 H.264 sob demanda · ${cnt} vídeo(s) pendente(s) (${mb} MB em quadros brutos)`;
  }
  if (act === 'REMOTE_RECORDING_PURGED') {
    const reasonText =
      obj.reason === 'STORAGE_QUOTA_FIFO'
        ? 'Limite de armazenamento (FIFO)'
        : 'Prazo de retenção vencido';
    return `${reasonText} · Metadados e selo SHA-256 preservados${
      obj.session_uuid ? ` · Sessão ${String(obj.session_uuid).slice(0, 8)}` : ''
    }`;
  }
  if (obj.task_title && obj.output_summary) {
    return `${obj.task_title} (${formatTaskStatusPt(obj.status)}): ${String(obj.output_summary).slice(0, 140)}`;
  }
  if (obj.task_title) {
    return `${obj.task_title}${obj.status ? ` (${formatTaskStatusPt(obj.status)})` : ''}`;
  }

  // Fallback limpo: remove chaves internas redundantes e traduz rótulos
  const entries = Object.entries(obj)
    .filter(([k, v]) => !AUDIT_HIDDEN_KEYS.has(k) && v !== null && v !== undefined && v !== '')
    .slice(0, 3)
    .map(([k, v]) => {
      const label =
        AUDIT_KEY_LABELS[k] ||
        k.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
      let val;
      if (typeof v === 'boolean') val = v ? 'Sim' : 'Não';
      else if (k === 'path') val = formatAgentPathLabel(v);
      else if (k === 'role') val = formatRolePt(v);
      else if (k === 'status') val = formatTaskStatusPt(v);
      else if (typeof v === 'object') val = JSON.stringify(v);
      else val = String(v);
      return `${label}: ${val}`;
    });
  return entries.length > 0 ? entries.join(' · ') : '—';
}

export function MonitoringAuditView({
  token,
  units = [],
  allMachines = [],
  alerts = [],
  networkAlerts = [],
  currentUser,
  latestAuditEvent = null,
  auditTargetRequest = null,
  onConsumeAuditTarget = null,
  initialTab = null,
  onConsumeInitialTab = null,
  energySyncNonce = 0,
  unseenAlertsCount = 0,
  onMarkAlertsSeen,
  onOpenMachineInMap,
  onOpenEnergySettings,
  onOpenPowerSchedules,
  onRefreshFleet,
  onAlertResolvedLocally,
}) {
  const isAdmin = currentUser?.role === 'ADMIN_N2';
  const isDemo = currentUser?.role === 'DEMO';
  const canOperate = currentUser?.role === 'TECH_N1' || currentUser?.role === 'ADMIN_N2';
  const [resolvingKey, setResolvingKey] = useState(null);
  const [activeTab, setActiveTab] = useState(() =>
    isAdmin && auditTargetRequest?.machineId ? 'AUDIT' : 'ALERTS'
  );
  const [alertSearch, setAlertSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('OPEN');
  const [metricFilter, setMetricFilter] = useState('ALL');
  const [alertCategoryFilter, setAlertCategoryFilter] = useState('ALL');
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [alertsViewMode, setAlertsViewMode] = useState(() => {
    try {
      return window.localStorage.getItem('pulso_alerts_view_mode') || 'GROUPED';
    } catch {
      return 'GROUPED';
    }
  });
  const [expandedAlertGroups, setExpandedAlertGroups] = useState({});

  useEffect(() => {
    try {
      window.localStorage.setItem('pulso_alerts_view_mode', alertsViewMode);
    } catch {
      /* armazenamento indisponível */
    }
  }, [alertsViewMode]);

  useEffect(() => {
    if (!initialTab) return;
    if (initialTab === 'REPORTS' && isDemo) {
      onConsumeInitialTab?.();
      return;
    }
    if (initialTab === 'AUDIT' && !isAdmin) {
      onConsumeInitialTab?.();
      return;
    }
    setActiveTab(initialTab);
    onConsumeInitialTab?.();
  }, [initialTab, isDemo, isAdmin, onConsumeInitialTab]);

  const [auditLogs, setAuditLogs] = useState([]);
  const [auditTotal, setAuditTotal] = useState(0);
  const [auditHasMore, setAuditHasMore] = useState(false);
  const [auditCategoryCounts, setAuditCategoryCounts] = useState(null);
  const [auditLatestGlobalId, setAuditLatestGlobalId] = useState(0);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditLoadingMore, setAuditLoadingMore] = useState(false);
  const [auditError, setAuditError] = useState('');
  const [auditSearch, setAuditSearch] = useState('');
  const [debouncedAuditSearch, setDebouncedAuditSearch] = useState('');
  const [auditCategory, setAuditCategory] = useState('ALL');
  const [auditMachineId, setAuditMachineId] = useState(() =>
    isAdmin && auditTargetRequest?.machineId ? String(auditTargetRequest.machineId) : 'ALL'
  );
  const [auditMachineFallbackMeta, setAuditMachineFallbackMeta] = useState(() =>
    isAdmin && auditTargetRequest?.machineId ? auditTargetRequest : null
  );
  const [auditActors, setAuditActors] = useState([]);
  const [auditActorKey, setAuditActorKey] = useState('ALL');
  const [auditDateFrom, setAuditDateFrom] = useState('');
  const [auditDateTo, setAuditDateTo] = useState('');
  const [auditDatePreset, setAuditDatePreset] = useState('ALL');
  const [chainVerifying, setChainVerifying] = useState(false);
  const [chainResult, setChainResult] = useState(null);
  const [exportingCsv, setExportingCsv] = useState(false);
  const [exportToast, setExportToast] = useState('');
  const [csvConfirmOpen, setCsvConfirmOpen] = useState(false);
  const [hideAgentAuthNoise, setHideAgentAuthNoise] = useState(false);
  const [auditHostNotice, setAuditHostNotice] = useState('');
  const [unseenLiveAuditIds, setUnseenLiveAuditIds] = useState([]);
  const [recordingModalUuid, setRecordingModalUuid] = useState(null);

  const AUDIT_CSV_CAP = 10000;
  const effectiveAuditCount = Math.max(auditTotal, auditLogs.length);
  const effectiveExportCount = Math.min(effectiveAuditCount, AUDIT_CSV_CAP);

  const auditReqSeqRef = useRef(0);
  const processedLiveAuditIdsRef = useRef(new Set());
  const auditBannerRef = useRef(null);
  const AUDIT_PAGE_SIZE = 100;

  const parseActorFilter = useCallback((key) => {
    if (!key || key === 'ALL') return { userId: null, actorEmail: '' };
    if (key.startsWith('id:')) {
      const n = Number(key.slice(3));
      return { userId: Number.isFinite(n) && n > 0 ? n : null, actorEmail: '' };
    }
    if (key.startsWith('email:')) {
      return { userId: null, actorEmail: key.slice(6).trim().toLowerCase() };
    }
    return { userId: null, actorEmail: '' };
  }, []);

  const applyDatePreset = useCallback((preset) => {
    setAuditDatePreset(preset);
    if (preset === 'ALL') {
      setAuditDateFrom('');
      setAuditDateTo('');
      return;
    }
    const now = new Date();
    const toYmd = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const todayStr = toYmd(now);
    const start = new Date(now);
    if (preset === '7D') start.setDate(start.getDate() - 6);
    else if (preset === '30D') start.setDate(start.getDate() - 29);
    setAuditDateFrom(toYmd(start));
    setAuditDateTo(todayStr);
  }, []);

  // Carrega operadores (ativos + ex-operadores congelados no histórico)
  const loadAuditActors = useCallback(async () => {
    if (!token || !isAdmin) return;
    try {
      const res = await rmmApi.getAuditActors(token);
      if (Array.isArray(res?.actors)) {
        setAuditActors(sortByLabel(res.actors, (a) => a.name));
      }
    } catch {
      // Silencioso
    }
  }, [token, isAdmin]);

  useEffect(() => {
    if (isAdmin) loadAuditActors();
  }, [isAdmin, loadAuditActors]);

  // Atalho 1-clique vindo do painel lateral do Mapa 3D (Ciclo #80)
  useEffect(() => {
    if (!isAdmin || !auditTargetRequest?.machineId) return;
    setActiveTab('AUDIT');
    setAuditMachineId(String(auditTargetRequest.machineId));
    setAuditMachineFallbackMeta(auditTargetRequest);
    setAuditActorKey('ALL');
    setAuditDateFrom('');
    setAuditDateTo('');
    setAuditDatePreset('ALL');
    setAuditCategory('ALL');
    setAuditSearch('');
    setDebouncedAuditSearch('');
    onConsumeAuditTarget?.();
  }, [isAdmin, auditTargetRequest, onConsumeAuditTarget]);

  const auditMachinesByUnit = useMemo(() => {
    const unitNameById = new Map();
    for (const u of units || []) {
      if (u?.id) unitNameById.set(Number(u.id), fixTextEncoding(u.name || `Unidade #${u.id}`));
    }
    const groups = new Map();
    for (const m of allMachines || []) {
      if (!m?.id) continue;
      const uName =
        unitNameById.get(Number(m.unit_id)) ||
        fixTextEncoding(m.unit_name || 'Sem unidade');
      if (!groups.has(uName)) groups.set(uName, []);
      groups.get(uName).push(m);
    }
    return Array.from(groups.entries())
      .sort(([a], [b]) => comparePtBr(a, b))
      .map(([unitName, list]) => ({
        unitName,
        machines: sortByLabel(list, (m) => m.hostname || ''),
      }));
  }, [units, allMachines]);

  const selectedAuditMachine = useMemo(() => {
    if (auditMachineId === 'ALL') return null;
    const idNum = Number(auditMachineId);
    const live = (allMachines || []).find((m) => Number(m.id) === idNum);
    if (live) return live;
    if (auditMachineFallbackMeta && Number(auditMachineFallbackMeta.machineId) === idNum) {
      return {
        id: idNum,
        hostname: auditMachineFallbackMeta.hostname || `Estação #${idNum}`,
        ip_address: auditMachineFallbackMeta.ipAddress || '',
        unit_name: auditMachineFallbackMeta.unitName || '',
        sector_name: auditMachineFallbackMeta.sectorName || '',
      };
    }
    return { id: idNum, hostname: `Estação #${idNum}`, ip_address: '', unit_name: '', sector_name: '' };
  }, [auditMachineId, allMachines, auditMachineFallbackMeta]);

  const selectedAuditMachineLive = useMemo(() => {
    if (auditMachineId === 'ALL') return null;
    return (
      (allMachines || []).find(
        (m) => Number(m.id) === Number(auditMachineId) && !Number(m.is_revoked)
      ) || null
    );
  }, [auditMachineId, allMachines]);

  const selectedAuditMachineRevoked = Boolean(
    selectedAuditMachine && Number(selectedAuditMachine.is_revoked)
  );

  const resolveAuditLogMachine = useCallback(
    (log, hostLabel) => {
      const list = allMachines || [];
      let machine = log?.machine_id
        ? list.find((m) => Number(m.id) === Number(log.machine_id)) || null
        : null;
      if (!machine && hostLabel && hostLabel !== '—') {
        const target = String(hostLabel).trim().toLowerCase();
        machine =
          list.find(
            (m) =>
              !Number(m.is_revoked) && String(m.hostname || '').trim().toLowerCase() === target
          ) ||
          list.find((m) => String(m.hostname || '').trim().toLowerCase() === target) ||
          null;
      }
      const isRevoked = Boolean(machine && Number(machine.is_revoked));
      const isActive = Boolean(machine && !isRevoked);
      return { machine, isActive, isRevoked };
    },
    [allMachines]
  );

  const handleFilterByAuditHost = useCallback((log, hostLabel) => {
    setAuditHostNotice('');
    if (log?.machine_id) {
      setAuditMachineId(String(log.machine_id));
      setAuditMachineFallbackMeta({
        machineId: Number(log.machine_id),
        hostname: hostLabel && hostLabel !== '—' ? hostLabel : `Estação #${log.machine_id}`,
      });
    } else if (hostLabel && hostLabel !== '—') {
      setAuditMachineId('ALL');
      setAuditMachineFallbackMeta(null);
      setAuditSearch(hostLabel);
    }
    auditBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, []);

  const handleClickAuditHostname = useCallback(
    (log, hostLabel) => {
      const { machine, isActive, isRevoked } = resolveAuditLogMachine(log, hostLabel);
      if (isActive && onOpenMachineInMap) {
        setAuditHostNotice('');
        onOpenMachineInMap(machine);
        return;
      }
      const safeName = fixTextEncoding(hostLabel || `Estação #${log?.machine_id || ''}`);
      if (isRevoked) {
        setAuditHostNotice(
          `A estação ${safeName} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`
        );
      } else {
        setAuditHostNotice(
          `A estação ${safeName} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`
        );
      }
      if (log?.machine_id) {
        setAuditMachineId(String(log.machine_id));
        setAuditMachineFallbackMeta({
          machineId: Number(log.machine_id),
          hostname: safeName,
        });
      } else if (hostLabel && hostLabel !== '—') {
        setAuditMachineId('ALL');
        setAuditMachineFallbackMeta(null);
        setAuditSearch(hostLabel);
      }
      auditBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },
    [resolveAuditLogMachine, onOpenMachineInMap]
  );

  // Debounce suave na busca textual para consultas no servidor
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedAuditSearch(auditSearch.trim());
    }, 220);
    return () => clearTimeout(t);
  }, [auditSearch]);

  const machineIpMap = useMemo(() => {
    const map = new Map();
    for (const m of allMachines || []) {
      if (m?.id && m?.ip_address) {
        map.set(Number(m.id), m.ip_address);
      }
    }
    return map;
  }, [allMachines]);

  const locationLookup = useMemo(() => {
    const unitNameById = new Map();
    const sectorNameById = new Map();
    for (const u of units || []) {
      if (u?.id && u?.name) {
        unitNameById.set(Number(u.id), u.name);
      }
      for (const s of u?.sectors || []) {
        if (s?.id && s?.name) {
          sectorNameById.set(Number(s.id), s.name);
        }
      }
    }
    return { unitNameById, sectorNameById };
  }, [units]);

  const auditSeenKey = currentUser?.id
    ? `rmm.lastSeenAuditId.${currentUser.id}`
    : 'rmm.lastSeenAuditId.anon';
  const [lastSeenAuditId, setLastSeenAuditId] = useState(() => {
    try {
      const raw = window.localStorage.getItem(auditSeenKey);
      const n = Number(raw);
      return Number.isFinite(n) && n > 0 ? n : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(auditSeenKey);
      const n = Number(raw);
      setLastSeenAuditId(Number.isFinite(n) && n > 0 ? n : null);
      setUnseenLiveAuditIds([]);
    } catch {
      setLastSeenAuditId(null);
      setUnseenLiveAuditIds([]);
    }
  }, [auditSeenKey]);

  const maxAuditId = useMemo(() => {
    const fromRows = auditLogs.reduce((mx, l) => Math.max(mx, Number(l.id || 0)), 0);
    return Math.max(fromRows, Number(auditLatestGlobalId || 0));
  }, [auditLogs, auditLatestGlobalId]);

  // Na primeira carga sem histórico salvo, calibra no topo atual para não exibir centenas de notificações antigas
  useEffect(() => {
    if (!isAdmin || maxAuditId <= 0) return;
    if (lastSeenAuditId === null) {
      setLastSeenAuditId(maxAuditId);
      setUnseenLiveAuditIds([]);
      try {
        window.localStorage.setItem(auditSeenKey, String(maxAuditId));
      } catch {
        /* ignore */
      }
    }
  }, [isAdmin, maxAuditId, lastSeenAuditId, auditSeenKey]);

  // Ao visualizar a aba Trilha de auditoria, marca todos os eventos atuais como vistos
  useEffect(() => {
    if (!isAdmin || activeTab !== 'AUDIT' || maxAuditId <= 0) return;
    setUnseenLiveAuditIds([]);
    if (lastSeenAuditId === null || maxAuditId > lastSeenAuditId) {
      setLastSeenAuditId(maxAuditId);
      try {
        window.localStorage.setItem(auditSeenKey, String(maxAuditId));
      } catch {
        /* ignore */
      }
    }
  }, [isAdmin, activeTab, maxAuditId, lastSeenAuditId, auditSeenKey]);

  const unseenAuditCount = useMemo(() => {
    if (!isAdmin || activeTab === 'AUDIT' || lastSeenAuditId === null) return 0;
    const idSet = new Set();
    for (const id of unseenLiveAuditIds) {
      if (Number(id) > lastSeenAuditId) idSet.add(Number(id));
    }
    if (auditCategory === 'ALL' && !debouncedAuditSearch && auditMachineId === 'ALL') {
      for (const l of auditLogs) {
        const lid = Number(l.id || 0);
        if (lid > lastSeenAuditId) idSet.add(lid);
      }
    }
    if (idSet.size > 0) return idSet.size;
    return auditLatestGlobalId > lastSeenAuditId ? 1 : 0;
  }, [
    isAdmin,
    activeTab,
    lastSeenAuditId,
    unseenLiveAuditIds,
    auditLogs,
    auditCategory,
    debouncedAuditSearch,
    auditMachineId,
    auditLatestGlobalId,
  ]);

  useEffect(() => {
    if (activeTab === 'ALERTS' && unseenAlertsCount > 0 && onMarkAlertsSeen) {
      onMarkAlertsSeen();
    }
  }, [activeTab, unseenAlertsCount, onMarkAlertsSeen]);

  const loadAuditLogs = useCallback(
    async ({ silent = false, append = false, offset = 0 } = {}) => {
      if (!token || !isAdmin) return;
      const seq = ++auditReqSeqRef.current;
      if (append) {
        setAuditLoadingMore(true);
      } else if (!silent) {
        setAuditLoading(true);
      }
      setAuditError('');
      try {
        const parsedMachineId = auditMachineId !== 'ALL' ? Number(auditMachineId) : null;
        const { userId, actorEmail } = parseActorFilter(auditActorKey);
        const res = await rmmApi.getAuditLogs(token, {
          category: auditCategory,
          q: debouncedAuditSearch,
          machineId: Number.isFinite(parsedMachineId) && parsedMachineId > 0 ? parsedMachineId : null,
          userId,
          actorEmail,
          dateFrom: auditDateFrom,
          dateTo: auditDateTo,
          limit: AUDIT_PAGE_SIZE,
          offset,
        });
        if (seq !== auditReqSeqRef.current) return;

        const freshLogs = Array.isArray(res?.logs) ? res.logs : [];
        const total =
          typeof res?.total === 'number' ? res.total : freshLogs.length;

        if (append) {
          setAuditLogs((prev) => {
            const existingIds = new Set(prev.map((x) => Number(x.id)));
            const merged = [...prev, ...freshLogs.filter((x) => !existingIds.has(Number(x.id)))];
            setAuditHasMore(merged.length < total);
            return merged;
          });
        } else if (silent && offset === 0) {
          setAuditLogs((prev) => {
            const freshIds = new Set(freshLogs.map((x) => Number(x.id)));
            const older = prev.filter((x) => !freshIds.has(Number(x.id)));
            const merged = [...freshLogs, ...older];
            setAuditHasMore(merged.length < total);
            return merged;
          });
        } else {
          setAuditLogs(freshLogs);
          setAuditHasMore(Boolean(res?.has_more ?? freshLogs.length < total));
        }

        setAuditTotal(total);
        if (res?.category_counts) {
          setAuditCategoryCounts(res.category_counts);
        }
        const serverLatestId = Number(res?.latest_global_id || 0);
        if (serverLatestId > 0) {
          setAuditLatestGlobalId((prev) => Math.max(prev, serverLatestId));
        }
      } catch (err) {
        if (seq === auditReqSeqRef.current) {
          setAuditError(err?.message || 'Não foi possível carregar a trilha de auditoria.');
        }
      } finally {
        if (seq === auditReqSeqRef.current) {
          if (append) setAuditLoadingMore(false);
          else if (!silent) setAuditLoading(false);
        }
      }
    },
    [
      token,
      isAdmin,
      auditCategory,
      debouncedAuditSearch,
      auditMachineId,
      auditActorKey,
      auditDateFrom,
      auditDateTo,
      parseActorFilter,
    ]
  );

  // Carrega sempre que categoria ou busca (debounced) mudam, ou na montagem inicial
  useEffect(() => {
    if (isAdmin) {
      loadAuditLogs({ silent: false, append: false, offset: 0 });
    }
  }, [isAdmin, loadAuditLogs]);

  // Mantém sincronização periódica silenciosa enquanto a aba Trilha de auditoria estiver aberta
  useEffect(() => {
    if (!isAdmin || activeTab !== 'AUDIT') return undefined;
    const timer = setInterval(() => {
      loadAuditLogs({ silent: true, append: false, offset: 0 });
    }, 10000);
    return () => clearInterval(timer);
  }, [isAdmin, activeTab, loadAuditLogs]);

  // Inserção imediata em tempo real via WebSocket (audit:created) respeitando filtro/busca ativa
  useEffect(() => {
    if (!isAdmin || !latestAuditEvent || !latestAuditEvent.id) return;
    const evId = Number(latestAuditEvent.id);
    if (!evId) return;

    setAuditLatestGlobalId((prev) => Math.max(prev, evId));

    const selectedMachineIdNum = auditMachineId !== 'ALL' ? Number(auditMachineId) : null;
    const { userId: filterUserId, actorEmail: filterActorEmail } = parseActorFilter(auditActorKey);
    const evDate = new Date(latestAuditEvent.created_at || Date.now());
    const evYmd = Number.isNaN(evDate.getTime())
      ? ''
      : `${evDate.getFullYear()}-${String(evDate.getMonth() + 1).padStart(2, '0')}-${String(evDate.getDate()).padStart(2, '0')}`;
    const matchesScope =
      (!selectedMachineIdNum || Number(latestAuditEvent.machine_id) === selectedMachineIdNum) &&
      (!filterUserId || Number(latestAuditEvent.user_id) === filterUserId) &&
      (!filterActorEmail ||
        String(latestAuditEvent.user_email || latestAuditEvent.actor_email || '').toLowerCase() ===
          filterActorEmail) &&
      (!auditDateFrom || (evYmd && evYmd >= auditDateFrom)) &&
      (!auditDateTo || (evYmd && evYmd <= auditDateTo));

    const alreadyProcessed = processedLiveAuditIdsRef.current.has(evId);
    if (!alreadyProcessed) {
      processedLiveAuditIdsRef.current.add(evId);
      if (processedLiveAuditIdsRef.current.size > 500) {
        const firstKey = processedLiveAuditIdsRef.current.values().next().value;
        processedLiveAuditIdsRef.current.delete(firstKey);
      }

      if (activeTab !== 'AUDIT') {
        setUnseenLiveAuditIds((prev) => (prev.includes(evId) ? prev : [...prev, evId]));
      }

      if (matchesScope) {
        const evCat = classifyAuditAction(latestAuditEvent.action_type).category;
        setAuditCategoryCounts((prev) => {
          if (!prev) return prev;
          const next = { ...prev, ALL: Number(prev.ALL || 0) + 1 };
          if (evCat === 'REMOTE') {
            next.REMOTE = Number(prev.REMOTE || 0) + 1;
            next.TASKS = Number(prev.TASKS || 0) + 1;
          } else if (next[evCat] !== undefined) {
            next[evCat] = Number(prev[evCat] || 0) + 1;
          }
          return next;
        });
      }
    }

    if (!matchesScope) return;

    const cls = classifyAuditAction(latestAuditEvent.action_type);
    const matchesCat =
      auditCategory === 'ALL' ||
      (auditCategory === 'TASKS' ? cls.category === 'TASKS' || cls.category === 'REMOTE' : cls.category === auditCategory);

    if (!matchesCat) return;

    const q = debouncedAuditSearch.toLowerCase();
    if (q) {
      const lanIp = resolveAuditMachineLanIp(latestAuditEvent, machineIpMap);
      const rawDetails =
        typeof latestAuditEvent.details_json === 'string'
          ? latestAuditEvent.details_json
          : JSON.stringify(latestAuditEvent.details_json || {});
      const hay = [
        latestAuditEvent.action_type,
        ACTION_LABELS[latestAuditEvent.action_type] || '',
        latestAuditEvent.user_name,
        latestAuditEvent.user_email,
        latestAuditEvent.machine_hostname,
        lanIp,
        latestAuditEvent.ip_address,
        summarizeAuditDetails(latestAuditEvent.details_json, latestAuditEvent.action_type, locationLookup),
        rawDetails,
      ]
        .map((v) => fixTextEncoding(String(v || '')).toLowerCase())
        .join(' ');
      if (!hay.includes(q)) return;
    }

    setAuditLogs((prev) => {
      if (prev.some((l) => Number(l.id) === evId)) return prev;
      setAuditTotal((t) => t + 1);
      return [latestAuditEvent, ...prev];
    });
  }, [
    isAdmin,
    latestAuditEvent,
    activeTab,
    auditCategory,
    debouncedAuditSearch,
    auditMachineId,
    auditActorKey,
    auditDateFrom,
    auditDateTo,
    parseActorFilter,
    machineIpMap,
  ]);

  // Consolida alertas do backend com alertas ao vivo de inatividade >24h
  const combinedAlerts = useMemo(() => {
    const nowMs = Date.now();
    const liveInactivity = allMachines
      .map((m) => {
        const isOffline = m.health_status === 'OFFLINE';
        const offSec = m.last_seen_at
          ? Math.max(0, Math.floor((nowMs - new Date(m.last_seen_at).getTime()) / 1000))
          : 0;
        const idleSec = Math.max(0, Math.floor(Number(m.idle_seconds || 0)));
        const sec = isOffline ? offSec : idleSec;
        if (sec < 86400) return null;
        const cutoffMs = nowMs - 24 * 3600 * 1000;
        const alreadyExists = alerts.some(
          (a) =>
            Number(a.machine_id) === Number(m.id) &&
            a.metric_name === 'INACTIVITY_24H' &&
            (a.status !== 'RESOLVED' ||
              (a.resolved_at && Date.parse(a.resolved_at) >= cutoffMs))
        );
        if (alreadyExists) return null;
        const stableCreatedAt = isOffline
          ? m.last_seen_at || new Date(Math.floor(nowMs / 3600000) * 3600000).toISOString()
          : new Date(Math.floor((nowMs - idleSec * 1000) / 3600000) * 3600000).toISOString();
        return {
          id: `live-inact-${m.id}`,
          machine_id: m.id,
          unit_id: m.unit_id,
          hostname: m.hostname,
          unit_name: m.unit_name || '',
          severity: 'WARNING',
          metric_name: 'INACTIVITY_24H',
          status: 'OPEN',
          message: isOffline
            ? `Estação sem comunicação há mais de 24h (${Math.floor(sec / 3600)}h).`
            : `Estação ligada sem interação há mais de 24h (${Math.floor(sec / 3600)}h).`,
          created_at: stableCreatedAt,
        };
      })
      .filter(Boolean);

    const normalizedNetAlerts = (networkAlerts || []).map((na) => ({
      id: `net-${na.id}`,
      raw_id: na.id,
      machine_id: null,
      network_device_id: na.device_id,
      unit_id: na.unit_id,
      hostname: `${na.device_name || 'Ativo de Rede'} (${na.device_ip || 'LAN'})`,
      unit_name: na.unit_name || '',
      severity: na.severity === 'OFFLINE' ? 'CRITICAL' : na.severity || 'WARNING',
      metric_name: na.alert_type || 'NETWORK_DEVICE',
      status: na.status || 'OPEN',
      message: na.message,
      created_at: na.opened_at || new Date().toISOString(),
      external_ticket_id: na.external_ticket_id || null,
      device_type: na.device_type || null,
      is_network_device: true,
    }));

    return [...liveInactivity, ...normalizedNetAlerts, ...alerts];
  }, [allMachines, alerts, networkAlerts]);

  const contextAlerts = useMemo(() => {
    const q = alertSearch.trim().toLowerCase();
    return combinedAlerts.filter((a) => {
      if (unitFilter !== 'ALL') {
        const machine = allMachines.find((m) => Number(m.id) === Number(a.machine_id));
        const uid = a.unit_id || machine?.unit_id;
        if (Number(uid) !== Number(unitFilter)) return false;
      }
      if (q) {
        const hay = [
          a.hostname,
          a.unit_name,
          a.message,
          a.metric_name,
          formatMetricLabel(a.metric_name),
          a.status,
        ]
          .map((v) => fixTextEncoding(String(v || '')).toLowerCase())
          .join(' ');
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [combinedAlerts, unitFilter, alertSearch, allMachines]);

  const alertKpis = useMemo(() => {
    let open = 0;
    let critical = 0;
    let warning = 0;
    let inactivity = 0;
    let resolved = 0;
    let computers = 0;
    let printers = 0;
    let network = 0;
    let catComputers = 0;
    let catPrinters = 0;
    let catNetwork = 0;
    for (const a of contextAlerts) {
      const cat = classifyAlertAssetCategory(a);
      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'OPEN' && a.status !== 'RESOLVED') ||
        (statusFilter === 'RESOLVED' && a.status === 'RESOLVED');
      if (matchesStatus) {
        if (cat === 'PRINTERS') catPrinters += 1;
        else if (cat === 'NETWORK') catNetwork += 1;
        else catComputers += 1;
      }

      if (a.status === 'RESOLVED') {
        resolved += 1;
      } else {
        open += 1;
        if (a.severity === 'CRITICAL') critical += 1;
        else warning += 1;
        if (a.metric_name === 'INACTIVITY_24H') inactivity += 1;
        if (cat === 'PRINTERS') printers += 1;
        else if (cat === 'NETWORK') network += 1;
        else computers += 1;
      }
    }
    return {
      open,
      critical,
      warning,
      inactivity,
      resolved,
      computers,
      printers,
      network,
      catComputers,
      catPrinters,
      catNetwork,
      total: contextAlerts.length,
    };
  }, [contextAlerts, statusFilter]);

  const filteredAlerts = useMemo(() => {
    return contextAlerts
      .filter((a) => {
        if (severityFilter !== 'ALL' && a.severity !== severityFilter) return false;
        if (statusFilter === 'OPEN' && a.status === 'RESOLVED') return false;
        if (statusFilter === 'RESOLVED' && a.status !== 'RESOLVED') return false;
        if (metricFilter === 'INACTIVITY_24H' && a.metric_name !== 'INACTIVITY_24H') return false;
        if (alertCategoryFilter !== 'ALL' && classifyAlertAssetCategory(a) !== alertCategoryFilter) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const aOpen = a.status !== 'RESOLVED' ? 1 : 0;
        const bOpen = b.status !== 'RESOLVED' ? 1 : 0;
        if (aOpen !== bOpen) return bOpen - aOpen;
        const aTs = Date.parse(a.triggered_at || a.created_at || '') || 0;
        const bTs = Date.parse(b.triggered_at || b.created_at || '') || 0;
        if (aTs !== bTs) return bTs - aTs;
        return comparePtBr(a.hostname, b.hostname);
      });
  }, [contextAlerts, severityFilter, statusFilter, metricFilter, alertCategoryFilter]);

  const groupedAlerts = useMemo(() => {
    const map = new Map();
    for (const a of filteredAlerts) {
      const key = a.machine_id
        ? `m:${Number(a.machine_id)}`
        : a.network_device_id
          ? `nd:${Number(a.network_device_id)}`
          : `h:${String(a.hostname || a.id)}`;
      if (!map.has(key)) {
        map.set(key, {
          key,
          machine_id: a.machine_id || null,
          network_device_id: a.network_device_id || null,
          is_network_device: Boolean(a.is_network_device),
          hostname: a.hostname || `PC #${a.machine_id}`,
          unit_name: a.unit_name || '',
          items: [],
          openCount: 0,
          criticalCount: 0,
          latestAt: 0,
          topSeverity: 'WARNING',
          latestItem: a,
        });
      }
      const g = map.get(key);
      g.items.push(a);
      const ts = Date.parse(a.triggered_at || a.created_at || '') || 0;
      if (ts >= g.latestAt) {
        g.latestAt = ts;
        g.latestItem = a;
      }
      if (a.status !== 'RESOLVED') {
        g.openCount += 1;
        if (a.severity === 'CRITICAL') {
          g.criticalCount += 1;
          g.topSeverity = 'CRITICAL';
        }
      } else if (g.openCount === 0 && a.severity === 'CRITICAL') {
        g.topSeverity = 'CRITICAL';
      }
    }
    const groups = [...map.values()].map((g) => ({
      ...g,
      items: [...g.items].sort(
        (x, y) =>
          (Date.parse(y.triggered_at || y.created_at || '') || 0) -
          (Date.parse(x.triggered_at || x.created_at || '') || 0)
      ),
    }));
    // Novo alerta sempre no topo: abertos antes de resolvidos e mais recente primeiro
    return groups.sort((a, b) => {
      if ((b.openCount > 0) !== (a.openCount > 0)) {
        return b.openCount > 0 ? 1 : -1;
      }
      if (b.latestAt !== a.latestAt) {
        return b.latestAt - a.latestAt;
      }
      return comparePtBr(a.hostname, b.hostname);
    });
  }, [filteredAlerts]);

  const handleResolveGroup = async (group) => {
    if (!canOperate || !group || resolvingKey) return;
    setResolvingKey(group.key);
    try {
      if (group.is_network_device && group.network_device_id) {
        const res = await rmmApi.resolveAlertGroup(token, {
          network_device_id: Number(group.network_device_id),
        });
        onAlertResolvedLocally?.({ networkAlerts: res?.alerts || [] });
      } else if (group.machine_id) {
        const hasInactivity = group.items.some(
          (i) => i.metric_name === 'INACTIVITY_24H' && i.status !== 'RESOLVED'
        );
        const res = await rmmApi.resolveAlertGroup(token, {
          machine_id: Number(group.machine_id),
          include_inactivity_ack: hasInactivity,
        });
        onAlertResolvedLocally?.({ alerts: res?.alerts || [] });
      }
    } finally {
      setResolvingKey(null);
    }
  };

  const handleResolveSingleAlert = async (al) => {
    if (!canOperate || !al || resolvingKey) return;
    const key = String(al.id || al.incident_key);
    setResolvingKey(key);
    try {
      if (al.is_network_device && al.raw_id) {
        const res = await rmmApi.resolveNetworkAlert(token, al.raw_id);
        if (res?.alert) onAlertResolvedLocally?.({ networkAlerts: [res.alert] });
      } else if (String(al.id || '').startsWith('live-inact-') && al.machine_id) {
        const res = await rmmApi.resolveAlertGroup(token, {
          machine_id: Number(al.machine_id),
          include_inactivity_ack: true,
        });
        onAlertResolvedLocally?.({ alerts: res?.alerts || [] });
      } else if (al.id) {
        const res = await rmmApi.resolveAlert(token, al.id);
        if (res?.alert) onAlertResolvedLocally?.({ alerts: [res.alert] });
      }
    } finally {
      setResolvingKey(null);
    }
  };

  const hasAlertFilters =
    Boolean(alertSearch.trim()) ||
    severityFilter !== 'ALL' ||
    statusFilter !== 'OPEN' ||
    unitFilter !== 'ALL' ||
    metricFilter !== 'ALL' ||
    alertCategoryFilter !== 'ALL';

  const handleClearAlertFilters = () => {
    setAlertSearch('');
    setSeverityFilter('ALL');
    setStatusFilter('OPEN');
    setUnitFilter('ALL');
    setMetricFilter('ALL');
    setAlertCategoryFilter('ALL');
  };

  const agentAuthFailedCount = useMemo(
    () => auditLogs.filter((l) => l.action_type === 'AGENT_AUTH_FAILED').length,
    [auditLogs]
  );

  const filteredAuditLogs = useMemo(() => {
    const q = auditSearch.trim().toLowerCase();
    const targetMachineNum = auditMachineId !== 'ALL' ? Number(auditMachineId) : null;
    return auditLogs.filter((l) => {
      if (hideAgentAuthNoise && auditCategory === 'ALL' && l.action_type === 'AGENT_AUTH_FAILED') {
        return false;
      }
      if (targetMachineNum && Number(l.machine_id) !== targetMachineNum) return false;
      const cls = classifyAuditAction(l.action_type);
      if (auditCategory !== 'ALL') {
        if (auditCategory === 'TASKS') {
          if (cls.category !== 'TASKS' && cls.category !== 'REMOTE') return false;
        } else if (cls.category !== auditCategory) {
          return false;
        }
      }
      if (q) {
        const lanIp = resolveAuditMachineLanIp(l, machineIpMap);
        const rawDetails =
          typeof l.details_json === 'string' ? l.details_json : JSON.stringify(l.details_json || {});
        const hay = [
          l.action_type,
          ACTION_LABELS[l.action_type] || '',
          l.user_name,
          l.user_email,
          l.machine_hostname,
          lanIp,
          l.ip_address,
          summarizeAuditDetails(l.details_json, l.action_type, locationLookup),
          rawDetails,
        ]
          .map((v) => fixTextEncoding(String(v || '')).toLowerCase())
          .join(' ');
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [auditLogs, auditCategory, auditSearch, auditMachineId, machineIpMap, hideAgentAuthNoise]);

  async function handleVerifyAuditChain() {
    if (!token || !isAdmin || chainVerifying) return;
    setChainVerifying(true);
    setAuditError('');
    try {
      const res = await rmmApi.verifyAuditChain(token);
      setChainResult(res?.verification || null);
      loadAuditLogs({ silent: true, append: false, offset: 0 });
    } catch (err) {
      setChainResult({
        valid: false,
        broken_reason: err?.message || 'Erro ao verificar a cadeia criptográfica de auditoria.',
      });
    } finally {
      setChainVerifying(false);
    }
  }

  async function handleExportAuditCsv() {
    if (!token || !isAdmin || exportingCsv) return;
    setExportingCsv(true);
    setAuditError('');
    setExportToast('');
    try {
      const parsedMachineId = auditMachineId !== 'ALL' ? Number(auditMachineId) : null;
      const { userId, actorEmail } = parseActorFilter(auditActorKey);
      const { blob, filename, sha256 } = await rmmApi.exportAuditLogsCsv(token, {
        category: auditCategory,
        q: debouncedAuditSearch,
        machineId: Number.isFinite(parsedMachineId) && parsedMachineId > 0 ? parsedMachineId : null,
        userId,
        actorEmail,
        dateFrom: auditDateFrom,
        dateTo: auditDateTo,
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => window.URL.revokeObjectURL(url), 4000);
      setExportToast(
        sha256
          ? `CSV forense baixado e auditado · SHA-256: ${sha256.slice(0, 18)}…`
          : 'CSV forense baixado e auditado.'
      );
      setTimeout(() => setExportToast(''), 7000);
      loadAuditLogs({ silent: true, append: false, offset: 0 });
    } catch (err) {
      setAuditError(err?.message || 'Falha ao exportar CSV forense.');
    } finally {
      setExportingCsv(false);
    }
  }

  async function handlePrintForensicReport() {
    if (!token || !isAdmin || filteredAuditLogs.length === 0) return;
    const esc = (s) =>
      String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    let latestChain = chainResult;
    if (!latestChain) {
      try {
        const ver = await rmmApi.verifyAuditChain(token);
        latestChain = ver?.verification || null;
        if (latestChain) setChainResult(latestChain);
      } catch {
        // segue mesmo sem selo prévio
      }
    }

    const filterLabels = [];
    if (selectedAuditMachine) filterLabels.push(`Estação: ${fixTextEncoding(selectedAuditMachine.hostname)}`);
    if (auditActorKey !== 'ALL') {
      const act = auditActors.find((a) => a.key === auditActorKey);
      if (act) filterLabels.push(`Operador: ${fixTextEncoding(act.name)}`);
    }
    if (auditDateFrom || auditDateTo) {
      filterLabels.push(`Período: ${auditDateFrom || 'Início'} até ${auditDateTo || 'Hoje'}`);
    }
    if (auditCategory !== 'ALL') filterLabels.push(`Categoria: ${auditCategory}`);
    if (auditSearch.trim()) filterLabels.push(`Busca: "${auditSearch.trim()}"`);

    const rowsHtml = filteredAuditLogs
      .map((l) => {
        const dObj = parseDetailsObj(l.details_json);
        const lanIp = resolveAuditMachineLanIp(l, machineIpMap);
        const host = l.machine_hostname || dObj?.hostname || '—';
        const op = fixTextEncoding(l.user_name || l.actor_name || dObj?.operator_name || 'Sistema / Agente');
        const label = formatActionLabel(l.action_type);
        const det = fixTextEncoding(summarizeAuditDetails(l.details_json, l.action_type, locationLookup));
        return `<tr>
          <td class="mono">${esc(formatDateTime(l.created_at))}</td>
          <td><strong>${esc(label)}</strong></td>
          <td>${esc(op)}${l.user_email ? `<div class="sub">${esc(l.user_email)}</div>` : ''}</td>
          <td class="mono">${esc(host)}${lanIp ? `<div class="sub">LAN ${esc(lanIp)}</div>` : ''}</td>
          <td class="mono">${esc(formatAuditIp(l.ip_address))}</td>
          <td>${esc(det)}</td>
        </tr>`;
      })
      .join('');

    const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8" />
      <title>Relatório Forense de Auditoria — Pulso RMM</title>
      <style>
        body { font-family: Segoe UI, Arial, sans-serif; color: #1e2420; margin: 24px; font-size: 11px; }
        h1 { font-size: 16px; margin: 0 0 4px; color: #1f513b; }
        .meta { color: #5b655f; margin-bottom: 12px; line-height: 1.5; }
        .seal { padding: 8px 12px; border: 1px solid #bbf7d0; background: #f0fdf4; color: #166534; border-radius: 6px; margin-bottom: 14px; font-family: Consolas, monospace; font-size: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #d5dcd7; padding: 6px 8px; text-align: left; vertical-align: top; }
        th { background: #f4f5f2; font-size: 10px; text-transform: uppercase; }
        .mono { font-family: Consolas, monospace; font-size: 10px; white-space: nowrap; }
        .sub { color: #64748b; font-size: 9.5px; margin-top: 2px; }
        @media print { body { margin: 10mm; } }
      </style></head><body>
      <h1>Pulso RMM — Relatório Forense de Trilha de Auditoria</h1>
      <div class="meta">
        <div><strong>Emitido em:</strong> ${esc(new Date().toLocaleString('pt-BR'))} · <strong>Por:</strong> ${esc(currentUser?.name || currentUser?.email || 'Admin N2')}</div>
        <div><strong>Filtros aplicados:</strong> ${esc(filterLabels.length ? filterLabels.join(' · ') : 'Todos os registros')} · <strong>Exibidos:</strong> ${filteredAuditLogs.length} de ${Math.max(auditTotal, filteredAuditLogs.length)}</div>
      </div>
      <div class="seal">
        Cadeia Criptográfica HMAC-SHA-256: ${latestChain ? (latestChain.valid ? 'ÍNTEGRA' : 'ALERTA DE QUEBRA') : 'N/A'}
        ${latestChain?.total_checked ? ` · ${latestChain.total_checked} registros selados verificados` : ''}
        ${latestChain?.chain_head_hash ? ` · Head SHA-256: ${esc(latestChain.chain_head_hash)}` : ''}
      </div>
      <table>
        <thead><tr><th>Data / Hora</th><th>Evento</th><th>Operador</th><th>Estação / LAN</th><th>Origem (WAN)</th><th>Detalhes</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      </body></html>`;

    const win = window.open('', '_blank', 'width=1100,height=780');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      setTimeout(() => {
        try {
          win.focus();
          win.print();
        } catch {
          // ignore
        }
      }, 250);
    }

    const parsedMachineId = auditMachineId !== 'ALL' ? Number(auditMachineId) : null;
    await rmmApi
      .auditReportPrint(token, {
        machine_id: Number.isFinite(parsedMachineId) && parsedMachineId > 0 ? parsedMachineId : null,
        row_count: filteredAuditLogs.length,
        chain_head_hash: latestChain?.chain_head_hash || null,
        filters: {
          category: auditCategory,
          machine_id: parsedMachineId,
          actor: auditActorKey,
          date_from: auditDateFrom || null,
          date_to: auditDateTo || null,
          q: auditSearch.trim() || null,
        },
      })
      .catch(() => {});
    loadAuditLogs({ silent: true, append: false, offset: 0 });
  }

  function openAlertInMap(al) {
    const machine = allMachines.find((m) => Number(m.id) === Number(al.machine_id));
    if (machine) {
      onOpenMachineInMap?.(machine);
    }
  }

  return (
    <PageContainer>
      <PageHeader>
        <div>
          <h1>Monitoramento e auditoria</h1>
          <p>
            Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança.
          </p>
        </div>
        <div style={{ display: 'inline-flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <ActionBtn
            type="button"
            onClick={() => {
              onRefreshFleet?.();
              if (isAdmin) {
                loadAuditLogs();
                loadAuditActors();
              }
            }}
          >
            <IconRefresh size={14} />
            <span>Atualizar</span>
          </ActionBtn>
        </div>
      </PageHeader>

      <TabBar>
        <TabBtn
          type="button"
          data-monitoring-tab="ALERTS"
          $active={activeTab === 'ALERTS'}
          onClick={() => setActiveTab('ALERTS')}
        >
          <span>Alertas da frota</span>
          {unseenAlertsCount > 0 && (
            <span className="t-badge" data-alerts-unseen-badge="true">
              {unseenAlertsCount}
            </span>
          )}
        </TabBtn>
        <TabBtn
          type="button"
          data-monitoring-tab="ENERGY"
          $active={activeTab === 'ENERGY'}
          onClick={() => setActiveTab('ENERGY')}
        >
          <IconPower size={13} />
          <span>Consumo de Energia</span>
        </TabBtn>
        {!isDemo && (
          <TabBtn
            type="button"
            data-monitoring-tab="REPORTS"
            $active={activeTab === 'REPORTS'}
            onClick={() => setActiveTab('REPORTS')}
          >
            <IconClipboardList size={13} />
            <span>Relatórios</span>
          </TabBtn>
        )}
        {isAdmin && (
          <TabBtn
            type="button"
            data-monitoring-tab="AUDIT"
            $active={activeTab === 'AUDIT'}
            onClick={() => setActiveTab('AUDIT')}
          >
            <span>Trilha de auditoria</span>
            {unseenAuditCount > 0 && (
              <span className="t-badge" data-audit-unseen-badge="true">
                {unseenAuditCount}
              </span>
            )}
          </TabBtn>
        )}
      </TabBar>

      {activeTab === 'REPORTS' && !isDemo ? (
        <ExecutiveReportsView token={token} units={units} />
      ) : activeTab === 'ENERGY' ? (
        <EnergyMonitoringView
          token={token}
          units={units}
          currentUser={currentUser}
          energySyncNonce={energySyncNonce}
          onOpenMachineInMap={(machineId) => {
            const m = allMachines.find((x) => Number(x.id) === Number(machineId));
            if (m && onOpenMachineInMap) onOpenMachineInMap(m);
          }}
          onOpenEnergySettings={onOpenEnergySettings}
          onOpenPowerSchedules={onOpenPowerSchedules}
        />
      ) : activeTab === 'ALERTS' ? (
        <>
          <KpiBand aria-label="Resumo operacional de alertas">
            <AlertKpiBtn
              type="button"
              $color="#B45309"
              $active={
                statusFilter === 'OPEN' &&
                severityFilter === 'ALL' &&
                metricFilter === 'ALL'
              }
              onClick={() => {
                setStatusFilter('OPEN');
                setSeverityFilter('ALL');
                setMetricFilter('ALL');
              }}
            >
              <span className="k-label">
                <span className="k-dot" />
                Alertas ativos
              </span>
              <span className="k-val">{alertKpis.open}</span>
              <span className="k-sub">abertos agora</span>
            </AlertKpiBtn>
            <AlertKpiBtn
              type="button"
              $color="#C81E1E"
              $active={
                statusFilter === 'OPEN' &&
                severityFilter === 'CRITICAL' &&
                metricFilter === 'ALL'
              }
              onClick={() => {
                if (
                  statusFilter === 'OPEN' &&
                  severityFilter === 'CRITICAL' &&
                  metricFilter === 'ALL'
                ) {
                  setStatusFilter('OPEN');
                  setSeverityFilter('ALL');
                } else {
                  setStatusFilter('OPEN');
                  setSeverityFilter('CRITICAL');
                  setMetricFilter('ALL');
                }
              }}
            >
              <span className="k-label">
                <span className="k-dot" />
                Críticos abertos
              </span>
              <span className="k-val">{alertKpis.critical}</span>
              <span className="k-sub">ação imediata</span>
            </AlertKpiBtn>
            <AlertKpiBtn
              type="button"
              $color="#B45309"
              $active={metricFilter === 'INACTIVITY_24H'}
              onClick={() => {
                if (metricFilter === 'INACTIVITY_24H') {
                  setMetricFilter('ALL');
                  setStatusFilter('OPEN');
                } else {
                  setStatusFilter('OPEN');
                  setSeverityFilter('ALL');
                  setMetricFilter('INACTIVITY_24H');
                }
              }}
            >
              <span className="k-label">
                <span className="k-dot" />
                Inatividade &gt;24h
              </span>
              <span className="k-val">{alertKpis.inactivity}</span>
              <span className="k-sub">sem uso recente</span>
            </AlertKpiBtn>
            <AlertKpiBtn
              type="button"
              $color="#2D6A4F"
              $active={statusFilter === 'RESOLVED'}
              onClick={() => {
                if (statusFilter === 'RESOLVED') {
                  setStatusFilter('OPEN');
                } else {
                  setStatusFilter('RESOLVED');
                  setSeverityFilter('ALL');
                  setMetricFilter('ALL');
                }
              }}
            >
              <span className="k-label">
                <span className="k-dot" />
                Resolvidos
              </span>
              <span className="k-val">{alertKpis.resolved}</span>
              <span className="k-sub">histórico concluído</span>
            </AlertKpiBtn>
          </KpiBand>

          <AlertQuickPillsRow aria-label="Filtros rápidos de alertas">
            <div className="aq-group" role="group" aria-label="Filtrar por situação">
              <AlertQuickPill
                type="button"
                $active={statusFilter === 'OPEN'}
                onClick={() => setStatusFilter('OPEN')}
              >
                <span>Abertos</span>
                <span className="aq-cnt">{alertKpis.open}</span>
              </AlertQuickPill>
              <AlertQuickPill
                type="button"
                $active={statusFilter === 'RESOLVED'}
                onClick={() => {
                  setStatusFilter('RESOLVED');
                  setMetricFilter('ALL');
                }}
              >
                <span>Resolvidos</span>
                <span className="aq-cnt">{alertKpis.resolved}</span>
              </AlertQuickPill>
              <AlertQuickPill
                type="button"
                $active={statusFilter === 'ALL'}
                onClick={() => {
                  setStatusFilter('ALL');
                  setMetricFilter('ALL');
                }}
              >
                <span>Todos</span>
                <span className="aq-cnt">{alertKpis.total}</span>
              </AlertQuickPill>
            </div>

            <div className="aq-group" role="group" aria-label="Filtrar por tipo de ativo">
              <AlertQuickPill
                type="button"
                $active={alertCategoryFilter === 'COMPUTERS'}
                onClick={() => {
                  setAlertCategoryFilter((p) => (p === 'COMPUTERS' ? 'ALL' : 'COMPUTERS'));
                }}
              >
                <span>Computadores</span>
                <span className="aq-cnt">{alertKpis.catComputers}</span>
              </AlertQuickPill>
              <AlertQuickPill
                type="button"
                $active={alertCategoryFilter === 'PRINTERS'}
                onClick={() => {
                  setAlertCategoryFilter((p) => (p === 'PRINTERS' ? 'ALL' : 'PRINTERS'));
                }}
              >
                <span>Impressoras</span>
                <span className="aq-cnt">{alertKpis.catPrinters}</span>
              </AlertQuickPill>
              <AlertQuickPill
                type="button"
                $active={alertCategoryFilter === 'NETWORK'}
                onClick={() => {
                  setAlertCategoryFilter((p) => (p === 'NETWORK' ? 'ALL' : 'NETWORK'));
                }}
              >
                <span>Rede</span>
                <span className="aq-cnt">{alertKpis.catNetwork}</span>
              </AlertQuickPill>
            </div>
          </AlertQuickPillsRow>

          <FilterBar>
            <div className="search-box">
              <span className="search-ico">
                <IconSearch size={14} />
              </span>
              <input
                type="text"
                aria-label="Filtrar alertas"
                placeholder="Buscar equipamento, unidade, métrica ou mensagem..."
                value={alertSearch}
                onChange={(e) => setAlertSearch(e.target.value)}
              />
            </div>

            <select
              aria-label="Filtrar por severidade"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
            >
              <option value="ALL">Todas severidades</option>
              <option value="CRITICAL">Crítico</option>
              <option value="WARNING">Atenção</option>
            </select>

            <select
              aria-label="Filtrar alertas por unidade"
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
            >
              <option value="ALL">Todas as unidades</option>
              {sortByLabel(units, (u) => u.name).map((u) => (
                <option key={u.id} value={String(u.id)}>
                  {fixTextEncoding(u.name)}
                </option>
              ))}
            </select>

            <SegmentedToggle role="group" aria-label="Modo de visualização dos alertas">
              <button
                type="button"
                data-active={alertsViewMode === 'GROUPED'}
                onClick={() => setAlertsViewMode('GROUPED')}
              >
                Agrupados
              </button>
              <button
                type="button"
                data-active={alertsViewMode === 'LIST'}
                onClick={() => setAlertsViewMode('LIST')}
              >
                Lista
              </button>
            </SegmentedToggle>
          </FilterBar>

          {hasAlertFilters && (
            <ActiveFilterStrip aria-label="Filtros ativos de alertas">
              <div className="afs-left">
                {unitFilter !== 'ALL' && (
                  <ActiveChipBtn
                    type="button"
                    onClick={() => setUnitFilter('ALL')}
                    title="Remover filtro de unidade"
                  >
                    <span>
                      Unidade:{' '}
                      {fixTextEncoding(
                        units.find((u) => String(u.id) === String(unitFilter))?.name || unitFilter
                      )}
                    </span>
                    <IconClose size={11} />
                  </ActiveChipBtn>
                )}
                {severityFilter !== 'ALL' && (
                  <ActiveChipBtn
                    type="button"
                    onClick={() => setSeverityFilter('ALL')}
                    title="Remover filtro de severidade"
                  >
                    <span>Severidade: {severityFilter === 'CRITICAL' ? 'Crítico' : 'Atenção'}</span>
                    <IconClose size={11} />
                  </ActiveChipBtn>
                )}
                {statusFilter !== 'OPEN' && (
                  <ActiveChipBtn
                    type="button"
                    onClick={() => setStatusFilter('OPEN')}
                    title="Voltar para alertas abertos"
                  >
                    <span>Situação: {statusFilter === 'ALL' ? 'Todos' : 'Resolvidos'}</span>
                    <IconClose size={11} />
                  </ActiveChipBtn>
                )}
                {metricFilter !== 'ALL' && (
                  <ActiveChipBtn
                    type="button"
                    onClick={() => setMetricFilter('ALL')}
                    title="Remover filtro de métrica"
                  >
                    <span>Métrica: {formatMetricLabel(metricFilter)}</span>
                    <IconClose size={11} />
                  </ActiveChipBtn>
                )}
                {alertCategoryFilter !== 'ALL' && (
                  <ActiveChipBtn
                    type="button"
                    onClick={() => setAlertCategoryFilter('ALL')}
                    title="Remover filtro de categoria"
                  >
                    <span>
                      Categoria:{' '}
                      {alertCategoryFilter === 'COMPUTERS'
                        ? 'Computadores'
                        : alertCategoryFilter === 'PRINTERS'
                          ? 'Impressoras'
                          : 'Rede'}
                    </span>
                    <IconClose size={11} />
                  </ActiveChipBtn>
                )}
                {alertSearch.trim() && (
                  <ActiveChipBtn
                    type="button"
                    onClick={() => setAlertSearch('')}
                    title="Limpar busca"
                  >
                    <span>Busca: “{alertSearch.trim()}”</span>
                    <IconClose size={11} />
                  </ActiveChipBtn>
                )}
              </div>
              <div className="afs-right">
                <span>
                  Exibindo <strong>{filteredAlerts.length}</strong>{' '}
                  {filteredAlerts.length === 1 ? 'alerta' : 'alertas'} em{' '}
                  <strong>{groupedAlerts.length}</strong>{' '}
                  {groupedAlerts.length === 1 ? 'equipamento' : 'equipamentos'}
                </span>
                <button type="button" className="afs-clear" onClick={handleClearAlertFilters}>
                  Limpar filtros
                </button>
              </div>
            </ActiveFilterStrip>
          )}

          <TableCard>
            <TableScroller>
              {filteredAlerts.length === 0 ? (
                <EmptyBox>
                  Nenhum alerta encontrado para os filtros selecionados.
                </EmptyBox>
              ) : alertsViewMode === 'GROUPED' ? (
                <StyledTable>
                  <thead>
                    <tr>
                      <th>Severidade</th>
                      <th>Equipamento</th>
                      <th>Ocorrência mais recente</th>
                      <th>Registro</th>
                      <th>Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {groupedAlerts.map((group) => {
                      const isCrit = group.topSeverity === 'CRITICAL';
                      const isAllResolved = group.openCount === 0;
                      const latest = group.latestItem;
                      const isExpanded = Boolean(expandedAlertGroups[group.key]);
                      const hasMany = group.items.length > 1;
                      const assetBadge = getAlertAssetBadge(latest);
                      const latestTs = latest.triggered_at || latest.created_at;
                      const toggleGroup = () =>
                        setExpandedAlertGroups((prev) => ({
                          ...prev,
                          [group.key]: !prev[group.key],
                        }));
                      return (
                        <React.Fragment key={group.key}>
                          <tr
                            data-alert-group-row={group.key}
                            style={{ cursor: hasMany ? 'pointer' : 'default' }}
                            onClick={hasMany ? toggleGroup : undefined}
                          >
                            <td
                              style={{
                                borderLeft:
                                  isCrit && !isAllResolved
                                    ? '3px solid #C81E1E'
                                    : '3px solid transparent',
                              }}
                            >
                              <Pill
                                $bg={isCrit ? 'rgba(200,30,30,0.10)' : 'rgba(180,83,9,0.11)'}
                                $color={isCrit ? '#C81E1E' : '#B45309'}
                              >
                                {isCrit ? 'Crítico' : 'Atenção'}
                              </Pill>
                            </td>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                                <span style={{ fontWeight: 700 }}>
                                  {fixTextEncoding(group.hostname)}
                                </span>
                                {assetBadge && (
                                  <Pill
                                    $bg={assetBadge.bg}
                                    $color={assetBadge.color}
                                    style={{ fontSize: '0.64rem', padding: '1px 6px' }}
                                  >
                                    {assetBadge.label}
                                  </Pill>
                                )}
                              </div>
                              <div className="sub">{fixTextEncoding(group.unit_name || '—')}</div>
                            </td>
                            <td>
                              <div style={{ fontWeight: 500 }}>
                                {fixTextEncoding(latest.message)}
                              </div>
                              <div className="sub" style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                                <span>{formatMetricLabel(latest.metric_name)}</span>
                                {isAllResolved && (
                                  <Pill
                                    $bg="rgba(45,106,79,0.10)"
                                    $color="#2D6A4F"
                                    style={{ fontSize: '0.65rem', padding: '1px 6px' }}
                                  >
                                    Resolvido
                                  </Pill>
                                )}
                                {!isAllResolved && group.openCount > 1 && (
                                  <Pill
                                    $bg="rgba(180,83,9,0.11)"
                                    $color="#B45309"
                                    style={{ fontSize: '0.65rem', padding: '1px 6px' }}
                                  >
                                    {group.openCount} abertos
                                  </Pill>
                                )}
                                {hasMany && (
                                  <Pill
                                    $bg="rgba(30, 36, 32, 0.07)"
                                    $color="#334155"
                                    style={{ fontSize: '0.67rem', padding: '1px 6px' }}
                                  >
                                    +{group.items.length - 1}{' '}
                                    {group.items.length - 1 === 1 ? 'ocorrência' : 'ocorrências'}
                                  </Pill>
                                )}
                              </div>
                            </td>
                            <td className="mono" style={{ whiteSpace: 'nowrap' }} title={formatDateTime(latestTs)}>
                              <div style={{ fontWeight: 600 }}>{formatAlertRelativeTime(latestTs)}</div>
                              <div className="sub">{formatAlertCompactDate(latestTs)}</div>
                            </td>
                            <td onClick={(e) => e.stopPropagation()} style={{ whiteSpace: 'nowrap' }}>
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap' }}>
                                {canOperate && !isAllResolved && (
                                  <MiniBtn
                                    type="button"
                                    disabled={resolvingKey === group.key}
                                    onClick={() => handleResolveGroup(group)}
                                    title="Confirmar que o incidente foi resolvido"
                                    style={{
                                      borderColor: 'rgba(45, 106, 79, 0.35)',
                                      background: 'rgba(45, 106, 79, 0.08)',
                                      color: '#1B4332',
                                    }}
                                  >
                                    <IconCheck size={12} />
                                    <span>
                                      {resolvingKey === group.key ? 'Salvando...' : 'Confirmar resolvido'}
                                    </span>
                                  </MiniBtn>
                                )}
                                {hasMany && (
                                  <MiniBtn
                                    type="button"
                                    onClick={toggleGroup}
                                    title={isExpanded ? 'Recolher ocorrências' : 'Expandir todas as ocorrências deste equipamento'}
                                  >
                                    {isExpanded ? (
                                      <IconChevronDown size={12} />
                                    ) : (
                                      <IconChevronRight size={12} />
                                    )}
                                    <span>Detalhes ({group.items.length})</span>
                                  </MiniBtn>
                                )}
                                {group.machine_id ? (
                                  <MiniBtn
                                    type="button"
                                    onClick={() => openAlertInMap(latest)}
                                    title="Abrir estação afetada no mapa"
                                  >
                                    <IconMapPin size={12} />
                                    <span>Abrir no mapa</span>
                                  </MiniBtn>
                                ) : !hasMany && !(canOperate && !isAllResolved) ? (
                                  '—'
                                ) : null}
                              </div>
                            </td>
                          </tr>
                          {hasMany && isExpanded && (
                            <tr data-alert-group-expanded="true">
                              <td colSpan={5} style={{ padding: 0 }}>
                                <AlertGroupSubList>
                                  {group.items.map((al) => {
                                    const itemCrit = al.severity === 'CRITICAL';
                                    const itemRes = al.status === 'RESOLVED';
                                    return (
                                      <div key={al.id || al.incident_key} className="ag-row">
                                        <div>
                                          <Pill
                                            $bg={itemCrit ? 'rgba(200,30,30,0.10)' : 'rgba(180,83,9,0.11)'}
                                            $color={itemCrit ? '#C81E1E' : '#B45309'}
                                          >
                                            {itemCrit ? 'Crítico' : 'Atenção'}
                                          </Pill>
                                        </div>
                                        <div>
                                          <div className="ag-msg">{fixTextEncoding(al.message)}</div>
                                          <div className="ag-metric" style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                                            <span>{formatMetricLabel(al.metric_name)}</span>
                                            {itemRes && (
                                              <Pill
                                                $bg="rgba(45,106,79,0.10)"
                                                $color="#2D6A4F"
                                                style={{ fontSize: '0.64rem', padding: '1px 6px' }}
                                              >
                                                Resolvido
                                              </Pill>
                                            )}
                                          </div>
                                        </div>
                                        <div className="ag-time">
                                          {formatDateTime(al.triggered_at || al.created_at)}
                                        </div>
                                        <div>
                                          {canOperate && !itemRes && (
                                            <MiniBtn
                                              type="button"
                                              disabled={resolvingKey === String(al.id || al.incident_key)}
                                              onClick={() => handleResolveSingleAlert(al)}
                                              title="Confirmar que esta ocorrência foi resolvida"
                                              style={{
                                                borderColor: 'rgba(45, 106, 79, 0.35)',
                                                background: 'rgba(45, 106, 79, 0.08)',
                                                color: '#1B4332',
                                                height: 24,
                                                fontSize: '0.68rem',
                                              }}
                                            >
                                              <IconCheck size={11} />
                                              <span>
                                                {resolvingKey === String(al.id || al.incident_key)
                                                  ? 'Salvando...'
                                                  : 'Confirmar resolvido'}
                                              </span>
                                            </MiniBtn>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </AlertGroupSubList>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </StyledTable>
              ) : (
                <StyledTable>
                  <thead>
                    <tr>
                      <th>Severidade</th>
                      <th>Equipamento</th>
                      <th>Ocorrência</th>
                      <th>Registro</th>
                      <th>Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAlerts.map((al) => {
                      const isCrit = al.severity === 'CRITICAL';
                      const isRes = al.status === 'RESOLVED';
                      const assetBadge = getAlertAssetBadge(al);
                      const alTs = al.triggered_at || al.created_at;
                      return (
                        <tr key={al.id || al.incident_key}>
                          <td
                            style={{
                              borderLeft:
                                isCrit && !isRes
                                  ? '3px solid #C81E1E'
                                  : '3px solid transparent',
                            }}
                          >
                            <Pill
                              $bg={isCrit ? 'rgba(200,30,30,0.10)' : 'rgba(180,83,9,0.11)'}
                              $color={isCrit ? '#C81E1E' : '#B45309'}
                            >
                              {isCrit ? 'Crítico' : 'Atenção'}
                            </Pill>
                          </td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                              <span style={{ fontWeight: 700 }}>
                                {fixTextEncoding(al.hostname || `PC #${al.machine_id}`)}
                              </span>
                              {assetBadge && (
                                <Pill
                                  $bg={assetBadge.bg}
                                  $color={assetBadge.color}
                                  style={{ fontSize: '0.64rem', padding: '1px 6px' }}
                                >
                                  {assetBadge.label}
                                </Pill>
                              )}
                            </div>
                            <div className="sub">{fixTextEncoding(al.unit_name || '—')}</div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 500 }}>{fixTextEncoding(al.message)}</div>
                            <div className="sub" style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                              <span>{formatMetricLabel(al.metric_name)}</span>
                              {isRes && (
                                <Pill
                                  $bg="rgba(45,106,79,0.10)"
                                  $color="#2D6A4F"
                                  style={{ fontSize: '0.65rem', padding: '1px 6px' }}
                                >
                                  Resolvido
                                </Pill>
                              )}
                            </div>
                          </td>
                          <td className="mono" style={{ whiteSpace: 'nowrap' }} title={formatDateTime(alTs)}>
                            <div style={{ fontWeight: 600 }}>{formatAlertRelativeTime(alTs)}</div>
                            <div className="sub">{formatAlertCompactDate(alTs)}</div>
                          </td>
                          <td style={{ whiteSpace: 'nowrap' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap' }}>
                              {canOperate && !isRes && (
                                <MiniBtn
                                  type="button"
                                  disabled={resolvingKey === String(al.id || al.incident_key)}
                                  onClick={() => handleResolveSingleAlert(al)}
                                  title="Confirmar que este alerta foi resolvido"
                                  style={{
                                    borderColor: 'rgba(45, 106, 79, 0.35)',
                                    background: 'rgba(45, 106, 79, 0.08)',
                                    color: '#1B4332',
                                  }}
                                >
                                  <IconCheck size={12} />
                                  <span>
                                    {resolvingKey === String(al.id || al.incident_key)
                                      ? 'Salvando...'
                                      : 'Confirmar resolvido'}
                                  </span>
                                </MiniBtn>
                              )}
                              {al.machine_id ? (
                                <MiniBtn
                                  type="button"
                                  onClick={() => openAlertInMap(al)}
                                  title="Abrir estação afetada no mapa"
                                >
                                  <IconMapPin size={12} />
                                  <span>Abrir no mapa</span>
                                </MiniBtn>
                              ) : !(canOperate && !isRes) ? (
                                '—'
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </StyledTable>
              )}
            </TableScroller>
          </TableCard>
        </>
      ) : (
        <>
          {isAdmin && (
            <AuditActionToolbar>
              <span className="aat-info">
                Trilha imutável (HMAC-SHA-256) ·{' '}
                <strong>{effectiveAuditCount.toLocaleString('pt-BR')}</strong> registro(s) no filtro atual
                {auditTotal > AUDIT_CSV_CAP ? ` (CSV limitado aos ${AUDIT_CSV_CAP.toLocaleString('pt-BR')} mais recentes)` : ''}
              </span>
              <div className="aat-btns">
                <ActionBtn
                  type="button"
                  data-audit-verify-chain-btn="true"
                  onClick={handleVerifyAuditChain}
                  disabled={chainVerifying}
                  title="Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria"
                >
                  <IconShieldCheck size={14} />
                  <span>{chainVerifying ? 'Verificando...' : 'Verificar integridade'}</span>
                </ActionBtn>
                <ActionBtn
                  type="button"
                  data-audit-print-report-btn="true"
                  onClick={handlePrintForensicReport}
                  disabled={filteredAuditLogs.length === 0}
                  title="Gerar Relatório Forense imprimível (PDF) com selo de integridade"
                >
                  <IconClipboardList size={14} />
                  <span>Relatório (PDF)</span>
                </ActionBtn>
                <ActionBtn
                  type="button"
                  data-audit-export-csv-btn="true"
                  onClick={() => setCsvConfirmOpen(true)}
                  disabled={effectiveExportCount === 0 || exportingCsv}
                  title={
                    auditTotal > AUDIT_CSV_CAP
                      ? `Exportar os ${AUDIT_CSV_CAP.toLocaleString('pt-BR')} registros mais recentes (limite do servidor) com selo SHA-256`
                      : 'Exportar CSV do servidor com selo SHA-256 (auditado)'
                  }
                >
                  <IconDownload size={14} />
                  <span>
                    {exportingCsv
                      ? 'Exportando...'
                      : `Exportar CSV (${effectiveExportCount.toLocaleString('pt-BR')})`}
                  </span>
                </ActionBtn>
              </div>
            </AuditActionToolbar>
          )}

          <FilterBar>
            <div className="search-box">
              <span className="search-ico">
                <IconSearch size={14} />
              </span>
              <input
                type="text"
                aria-label="Buscar na trilha de auditoria"
                placeholder="Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes..."
                value={auditSearch}
                onChange={(e) => setAuditSearch(e.target.value)}
              />
            </div>

            <select
              aria-label="Filtrar trilha por computador"
              data-audit-machine-select="true"
              value={auditMachineId}
              onChange={(e) => {
                const nextVal = e.target.value;
                setAuditMachineId(nextVal);
                if (nextVal === 'ALL') setAuditMachineFallbackMeta(null);
              }}
              style={{ maxWidth: 250 }}
            >
              <option value="ALL">Todos os computadores ({allMachines.length})</option>
              {auditMachineId !== 'ALL' && !selectedAuditMachineLive && selectedAuditMachine && (
                <option value={auditMachineId}>
                  {fixTextEncoding(selectedAuditMachine.hostname)}
                  {selectedAuditMachine.ip_address ? ` · ${selectedAuditMachine.ip_address}` : ''}
                </option>
              )}
              {auditMachinesByUnit.map((grp) => (
                <optgroup key={grp.unitName} label={grp.unitName}>
                  {grp.machines.map((m) => (
                    <option key={m.id} value={String(m.id)}>
                      {fixTextEncoding(m.hostname)}
                      {m.ip_address ? ` · ${m.ip_address}` : ''}
                      {m.sector_name ? ` (${fixTextEncoding(m.sector_name)})` : ''}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <select
              aria-label="Filtrar trilha por operador"
              data-audit-actor-select="true"
              value={auditActorKey}
              onChange={(e) => setAuditActorKey(e.target.value)}
              style={{ maxWidth: 230 }}
            >
              <option value="ALL">Todos os operadores ({auditActors.length})</option>
              {auditActors.map((act) => (
                <option key={act.key} value={act.key}>
                  {fixTextEncoding(act.name)}
                  {act.is_deleted ? ' (conta removida)' : ''}
                </option>
              ))}
            </select>
          </FilterBar>

          <AuditDateRow>
            <span className="date-grp">
              <label htmlFor="audit-date-from">De:</label>
              <input
                id="audit-date-from"
                type="date"
                data-audit-date-from="true"
                value={auditDateFrom}
                onChange={(e) => {
                  setAuditDateFrom(e.target.value);
                  setAuditDatePreset('CUSTOM');
                }}
              />
            </span>
            <span className="date-grp">
              <label htmlFor="audit-date-to">Até:</label>
              <input
                id="audit-date-to"
                type="date"
                data-audit-date-to="true"
                value={auditDateTo}
                onChange={(e) => {
                  setAuditDateTo(e.target.value);
                  setAuditDatePreset('CUSTOM');
                }}
              />
            </span>
            <PresetStrip role="group" aria-label="Atalhos de período da auditoria">
              {[
                { key: 'ALL', label: 'Tudo' },
                { key: 'TODAY', label: 'Hoje' },
                { key: '7D', label: '7d' },
                { key: '30D', label: '30d' },
              ].map((pr) => (
                <PresetBtn
                  key={pr.key}
                  type="button"
                  data-audit-date-preset={pr.key}
                  $active={auditDatePreset === pr.key}
                  onClick={() => applyDatePreset(pr.key)}
                >
                  {pr.label}
                </PresetBtn>
              ))}
            </PresetStrip>

            <CategoryStrip role="tablist" aria-label="Filtrar categoria de auditoria">
              {[
                { key: 'ALL', label: 'Todos' },
                { key: 'REMOTE', label: 'Acesso remoto' },
                { key: 'TASKS', label: 'Tarefas remotas' },
                { key: 'SECURITY', label: 'Segurança' },
                { key: 'USERS', label: 'Usuários' },
                { key: 'INFRA', label: 'Infraestrutura' },
              ].map((cat) => {
                const countVal = auditCategoryCounts ? Number(auditCategoryCounts[cat.key] || 0) : null;
                return (
                  <CatPill
                    key={cat.key}
                    type="button"
                    data-audit-category={cat.key}
                    $active={auditCategory === cat.key}
                    onClick={() => {
                      if (cat.key === 'SECURITY') setHideAgentAuthNoise(false);
                      setAuditCategory(cat.key);
                    }}
                  >
                    <span>{cat.label}</span>
                    {countVal !== null && <CatCount> ({countVal})</CatCount>}
                  </CatPill>
                );
              })}
            </CategoryStrip>
          </AuditDateRow>

          {chainResult && (
            <ChainBanner
              $valid={Boolean(chainResult.valid)}
              data-audit-chain-result={String(Boolean(chainResult.valid))}
            >
              <span>
                {chainResult.valid ? '✓ Cadeia íntegra: ' : '✕ Alerta de integridade: '}
                {chainResult.broken_reason}
                {chainResult.legacy_unsealed_count > 0
                  ? ` · ${chainResult.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`
                  : ''}
              </span>
              <span className="cb-meta">
                {chainResult.chain_head_hash && (
                  <span>Selo final: {String(chainResult.chain_head_hash).slice(0, 16)}…</span>
                )}
                <MiniBtn type="button" onClick={() => setChainResult(null)} title="Ocultar aviso">
                  <IconClose size={11} />
                </MiniBtn>
              </span>
            </ChainBanner>
          )}

          {exportToast && (
            <ChainBanner $valid={true} data-audit-export-toast="true">
              <span>✓ {exportToast}</span>
              <MiniBtn type="button" onClick={() => setExportToast('')}>
                <IconClose size={11} />
              </MiniBtn>
            </ChainBanner>
          )}

          <div ref={auditBannerRef} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {auditHostNotice && (
              <AuditHostNotice data-audit-host-notice="true" role="status">
                <span>{auditHostNotice}</span>
                <MiniBtn type="button" onClick={() => setAuditHostNotice('')} aria-label="Fechar aviso">
                  <IconClose size={11} />
                </MiniBtn>
              </AuditHostNotice>
            )}

            {selectedAuditMachine && (
              <AuditMachineBanner data-audit-machine-banner="true">
                <div className="amb-info">
                  <span className="amb-ico">
                    <IconShieldCheck size={15} />
                  </span>
                  <span>Filtrando auditoria da estação:</span>
                  <span className="amb-host">{fixTextEncoding(selectedAuditMachine.hostname)}</span>
                  {selectedAuditMachineRevoked && (
                    <Pill $bg="rgba(200,30,30,0.10)" $color="#C81E1E">
                      Revogada
                    </Pill>
                  )}
                  {selectedAuditMachine.ip_address && (
                    <LanIpBadge>LAN {selectedAuditMachine.ip_address}</LanIpBadge>
                  )}
                  {(selectedAuditMachine.unit_name || selectedAuditMachine.sector_name) && (
                    <span className="amb-meta">
                      · {fixTextEncoding(selectedAuditMachine.unit_name || '')}
                      {selectedAuditMachine.sector_name
                        ? ` · ${fixTextEncoding(selectedAuditMachine.sector_name)}`
                        : ''}
                    </span>
                  )}
                </div>
                <div className="amb-actions">
                  {selectedAuditMachineLive && onOpenMachineInMap && (
                    <MiniBtn
                      type="button"
                      data-audit-open-in-map="true"
                      onClick={() => onOpenMachineInMap(selectedAuditMachineLive)}
                      title="Voltar para esta estação no Mapa 3D"
                    >
                      <IconMapPin size={12} />
                      <span>Abrir no mapa</span>
                    </MiniBtn>
                  )}
                  <MiniBtn
                    type="button"
                    data-audit-clear-machine="true"
                    onClick={() => {
                      setAuditMachineId('ALL');
                      setAuditMachineFallbackMeta(null);
                      setAuditHostNotice('');
                    }}
                    title="Remover filtro de estação e ver todos os computadores"
                  >
                    <IconClose size={12} />
                    <span>Ver todos os PCs</span>
                  </MiniBtn>
                </div>
              </AuditMachineBanner>
            )}
          </div>

          {auditError && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 8,
                background: '#FEF2F2',
                border: '1px solid #FECACA',
                color: '#991B1B',
                fontSize: '0.8rem',
                fontWeight: 600,
              }}
            >
              {auditError}
            </div>
          )}

          {auditCategory === 'ALL' &&
            auditLogs.length > 0 &&
            (agentAuthFailedCount >= 10 || agentAuthFailedCount * 2 >= auditLogs.length) && (
              <NoiseInfoBar role="status">
                <span>
                  <strong>{agentAuthFailedCount}</strong> de {auditLogs.length} registros carregados
                  são falhas de autenticação de agente.
                </span>
                <div className="nib-actions">
                  <MiniBtn
                    type="button"
                    onClick={() => setHideAgentAuthNoise((prev) => !prev)}
                  >
                    {hideAgentAuthNoise ? 'Mostrar falhas de agente' : 'Ocultar nesta página'}
                  </MiniBtn>
                  <MiniBtn type="button" onClick={() => setAuditCategory('TASKS')}>
                    Ver Tarefas
                  </MiniBtn>
                  <MiniBtn type="button" onClick={() => setAuditCategory('USERS')}>
                    Ver Usuários
                  </MiniBtn>
                </div>
              </NoiseInfoBar>
            )}

          <TableCard>
            <TableScroller>
              {auditLoading ? (
                <EmptyBox>Carregando trilha de auditoria...</EmptyBox>
              ) : filteredAuditLogs.length === 0 ? (
                <EmptyBox>Nenhum evento de auditoria corresponde ao filtro.</EmptyBox>
              ) : (
                <StyledTable>
                  <thead>
                    <tr>
                      <th>Data / Hora</th>
                      <th>Evento</th>
                      <th>Operador</th>
                      <th>Estação / IP (LAN)</th>
                      <th title="IP público da internet (NAT) visto pelo servidor VPS na nuvem">
                        Origem (WAN)
                      </th>
                      <th>Detalhes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAuditLogs.map((log) => {
                      const cls = classifyAuditAction(log.action_type);
                      const friendlyLabel = formatActionLabel(log.action_type);
                      const detailsObj = parseDetailsObj(log.details_json);
                      const lanIp = resolveAuditMachineLanIp(log, machineIpMap);
                      const wanIp = formatAuditIp(log.ip_address);
                      const wanHint = getAuditOriginHint(wanIp);
                      const hostLabel = log.machine_hostname || detailsObj?.hostname || '—';
                      return (
                        <tr key={log.id} data-audit-row-id={log.id}>
                          <td className="mono">{formatDateTime(log.created_at)}</td>
                          <td>
                            <Pill $bg={cls.bg} $color={cls.color}>
                              <span>{friendlyLabel}</span>
                            </Pill>
                          </td>
                          <td>
                            <div style={{ fontWeight: 600 }}>
                              {fixTextEncoding(
                                log.user_name ||
                                  detailsObj?.operator_name ||
                                  'Sistema / Agente'
                              )}
                            </div>
                            {log.user_email && <div className="sub">{log.user_email}</div>}
                          </td>
                          <td>
                            {(() => {
                              const resolvedHost = resolveAuditLogMachine(log, hostLabel);
                              const canOpenHost = hostLabel && hostLabel !== '—';
                              return (
                                <>
                                  {canOpenHost ? (
                                    <HostFilterBtn
                                      type="button"
                                      $muted={!resolvedHost.isActive}
                                      data-audit-open-host={log.machine_id || hostLabel}
                                      title={
                                        resolvedHost.isActive
                                          ? `Abrir ${hostLabel} no Mapa 3D`
                                          : resolvedHost.isRevoked
                                            ? `${hostLabel} está em Revogados — ver logs`
                                            : `${hostLabel} não está mais cadastrada — ver histórico`
                                      }
                                      onClick={() => handleClickAuditHostname(log, hostLabel)}
                                    >
                                      <span>{hostLabel}</span>
                                    </HostFilterBtn>
                                  ) : (
                                    <div className="mono" style={{ fontWeight: 600 }}>
                                      {hostLabel}
                                    </div>
                                  )}
                                  {(lanIp || canOpenHost) && (
                                    <HostActionsInline>
                                      {lanIp && (
                                        <LanIpBadge
                                          data-audit-lan-ip={lanIp}
                                          title="IP local (LAN) da estação monitorada"
                                          style={{ marginTop: 0 }}
                                        >
                                          LAN {lanIp}
                                        </LanIpBadge>
                                      )}
                                      {canOpenHost && (
                                        <HostFilterChipBtn
                                          type="button"
                                          data-audit-filter-host={log.machine_id || hostLabel}
                                          title={`Filtrar trilha somente por ${hostLabel}`}
                                          onClick={() => handleFilterByAuditHost(log, hostLabel)}
                                        >
                                          Filtrar
                                        </HostFilterChipBtn>
                                      )}
                                    </HostActionsInline>
                                  )}
                                </>
                              );
                            })()}
                          </td>
                          <td
                            title="IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem"
                          >
                            <div className="mono" data-audit-wan-ip={wanIp}>
                              {wanIp}
                            </div>
                            {wanHint && <WanSubLabel>{wanHint}</WanSubLabel>}
                          </td>
                          <td
                            style={{
                              maxWidth: '360px',
                              fontSize: '0.74rem',
                              color: '#5B655F',
                            }}
                          >
                            <div>{fixTextEncoding(summarizeAuditDetails(log.details_json, log.action_type, locationLookup))}</div>
                            {isAdmin &&
                              (log.action_type === 'REMOTE_SESSION_STARTED' ||
                                log.action_type === 'REMOTE_SESSION_ENDED') &&
                              log.has_recording &&
                              log.recording_session_uuid && (
                                <div style={{ marginTop: 6 }}>
                                    <MiniBtn
                                      type="button"
                                      data-audit-watch-recording={log.recording_session_uuid}
                                      onClick={() => setRecordingModalUuid(log.recording_session_uuid)}
                                      title={
                                        log.recording_media_format === 'MP4'
                                          ? 'Assistir vídeo MP4 H.264 criptografado AES-256-GCM'
                                          : `Assistir gravação criptografada AES-256-GCM (${log.recording_frame_count || 0} quadros)`
                                      }
                                    >
                                      <IconPlay size={11} />
                                      <span>
                                        {log.recording_media_format === 'MP4'
                                          ? 'Assistir vídeo (MP4)'
                                          : `Assistir gravação (${log.recording_frame_count || 0}q)`}
                                      </span>
                                    </MiniBtn>
                                </div>
                              )}
                            {isAdmin &&
                              log.action_type === 'REMOTE_SESSION_ENDED' &&
                              log.recording_status === 'EXPIRED_PURGED' && (
                                <div className="sub" style={{ fontSize: '0.66rem', color: '#64748B' }}>
                                  Gravação expurgada (selo SHA-256 preservado)
                                </div>
                              )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </StyledTable>
              )}
            </TableScroller>
            {!auditLoading && (filteredAuditLogs.length > 0 || auditTotal > 0) && (
              <AuditFooterBar data-audit-footer="true">
                <div className="footer-meta">
                  <span>
                    Exibindo <span className="cat-count">{filteredAuditLogs.length}</span> de{' '}
                    <span className="cat-count">{Math.max(auditTotal, filteredAuditLogs.length)}</span>{' '}
                    registro(s)
                  </span>
                  <span>·</span>
                  <span>Histórico completo consultado no servidor</span>
                </div>
                {auditHasMore && (
                  <ActionBtn
                    type="button"
                    data-audit-load-more="true"
                    disabled={auditLoadingMore}
                    onClick={() =>
                      loadAuditLogs({
                        silent: false,
                        append: true,
                        offset: auditLogs.length,
                      })
                    }
                  >
                    <span>
                      {auditLoadingMore
                        ? 'Carregando...'
                        : `Carregar mais (+${Math.min(
                            AUDIT_PAGE_SIZE,
                            Math.max(1, auditTotal - auditLogs.length)
                          )})`}
                    </span>
                  </ActionBtn>
                )}
              </AuditFooterBar>
            )}
          </TableCard>
        </>
      )}

      {csvConfirmOpen && (
        <ConfirmBackdrop onClick={() => !exportingCsv && setCsvConfirmOpen(false)}>
          <ConfirmModalCard onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <h3>Confirmar exportação forense (CSV)</h3>
            <p>
              Você está prestes a exportar{' '}
              <strong>{effectiveExportCount.toLocaleString('pt-BR')} registro(s)</strong>
              {auditTotal > AUDIT_CSV_CAP
                ? ` (de ${auditTotal.toLocaleString('pt-BR')} no total — o servidor limita o CSV aos ${AUDIT_CSV_CAP.toLocaleString('pt-BR')} eventos mais recentes).`
                : ' da trilha de auditoria filtrada.'}
            </p>
            <div className="cm-note">
              <strong>Aviso LGPD &amp; Auditoria:</strong> o arquivo contém endereços IP (LAN/WAN),
              identificadores de estação e e-mails de operadores. Esta exportação será selada com
              SHA-256 e registrada automaticamente na própria trilha de auditoria.
            </div>
            <div className="cm-foot">
              <ActionBtn
                type="button"
                disabled={exportingCsv}
                onClick={() => setCsvConfirmOpen(false)}
              >
                Cancelar
              </ActionBtn>
              <ActionBtn
                type="button"
                style={{ background: '#2D6A4F', borderColor: '#2D6A4F', color: '#FFFFFF' }}
                disabled={exportingCsv}
                onClick={async () => {
                  setCsvConfirmOpen(false);
                  await handleExportAuditCsv();
                }}
              >
                <IconDownload size={14} />
                <span>Confirmar e baixar CSV</span>
              </ActionBtn>
            </div>
          </ConfirmModalCard>
        </ConfirmBackdrop>
      )}

      {isAdmin && recordingModalUuid && (
        <RemoteRecordingPlayerModal
          token={token}
          sessionUuid={recordingModalUuid}
          onClose={() => {
            setRecordingModalUuid(null);
            loadAuditLogs({ silent: true, append: false, offset: 0 });
          }}
        />
      )}
    </PageContainer>
  );
}
