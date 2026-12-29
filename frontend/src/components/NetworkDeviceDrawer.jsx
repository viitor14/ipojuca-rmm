import React, { useEffect, useState, useCallback, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { rmmApi } from '../services/api';
import { copyTextToClipboard } from '../utils/clipboard';
import { isDeviceColorPrinter, resolveTonerColorKey } from '../utils/tonerColor';
import {
  IconClose,
  IconRefresh,
  IconPrinter,
  IconHardDrive,
  IconWifi,
  IconPower,
  IconActivity,
  IconCopy,
  IconCheck,
  IconMapPin,
  IconEdit,
  IconTrash,
  IconMonitor,
  IconAlertTriangle,
  IconCheckCircle,
  IconShieldCheck,
  IconClock,
} from './Icons';

export const DEVICE_TYPE_META = {
  PRINTER: { label: 'Impressora', short: 'Impressora', color: '#2D6A4F' },
  SWITCH: { label: 'Switch', short: 'Switch', color: '#1D4ED8' },
  ROUTER: { label: 'Roteador', short: 'Roteador', color: '#0F766E' },
  ACCESS_POINT: { label: 'Access Point', short: 'Wi-Fi AP', color: '#6D28D9' },
  UPS: { label: 'Nobreak (UPS)', short: 'Nobreak', color: '#B45309' },
  OTHER: { label: 'Ativo de Rede', short: 'Outro', color: '#475569' },
};

export const DEVICE_STATUS_META = {
  ONLINE: { label: 'Online', bg: 'rgba(31, 122, 84, 0.12)', fg: '#166534', dot: '#1F7A54' },
  WARNING: { label: 'Atenção', bg: 'rgba(217, 119, 6, 0.14)', fg: '#92400E', dot: '#D97706' },
  CRITICAL: { label: 'Crítico', bg: 'rgba(200, 30, 30, 0.12)', fg: '#991B1B', dot: '#C81E1E' },
  OFFLINE: { label: 'Offline', bg: 'rgba(200, 30, 30, 0.12)', fg: '#991B1B', dot: '#C81E1E' },
  UNKNOWN: { label: 'Aguardando', bg: 'rgba(100, 116, 139, 0.12)', fg: '#475569', dot: '#64748B' },
};

const TONER_COLORS = {
  black: '#1F2937',
  cyan: '#0284C7',
  magenta: '#BE185D',
  yellow: '#CA8A04',
  drum: '#64748B',
};

export function renderDeviceTypeIcon(type, size = 15) {
  switch (type) {
    case 'PRINTER':
      return <IconPrinter size={size} />;
    case 'SWITCH':
      return <IconHardDrive size={size} />;
    case 'ROUTER':
    case 'ACCESS_POINT':
      return <IconWifi size={size} />;
    case 'UPS':
      return <IconPower size={size} />;
    default:
      return <IconActivity size={size} />;
  }
}

export function formatUptimeShort(seconds) {
  if (seconds === null || seconds === undefined || Number.isNaN(Number(seconds))) return '—';
  const s = Math.max(0, Math.floor(Number(seconds)));
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const mins = Math.floor((s % 3600) / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`;

const DrawerPanel = styled.aside`
  width: min(470px, 96vw);
  height: 100vh;
  height: 100dvh;
  background: ${({ theme }) => theme.colors.bgSurface};
  border-left: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  box-shadow: -8px 0 28px rgba(15, 23, 42, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.textPrimary};

  @media (max-width: 639px) {
    width: 100vw;
    border-left: none;
  }
`;

const DrawerHeader = styled.div`
  padding: 16px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};

  .title-wrap {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.brandPrimary};
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  h2 {
    margin: 0;
    font-size: 1.06rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.25;
    word-break: break-word;
  }

  .sub-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const CloseBtn = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;

  @media (max-width: 639px) {
    width: 38px;
    height: 38px;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }
`;

const DrawerBody = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const StatusPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ $dot }) => $dot};
  }
`;

const MonoChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

const StatStrip = styled.div`
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};

  .cell {
    padding: 10px 10px;
    border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .cell:last-child {
    border-right: none;
  }

  .lbl {
    font-size: 0.66rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
  }

  .val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.86rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const SectionCard = styled.section`
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 13px 14px;
  background: ${({ theme }) => theme.colors.bgSurface};
  display: flex;
  flex-direction: column;
  gap: 10px;

  .sec-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sec-title {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .sec-sub {
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const TonerRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .t-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.76rem;
  }

  .t-name {
    color: ${({ theme }) => theme.colors.textPrimary};
    font-weight: 500;
  }

  .t-pct {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 700;
    color: ${({ $warn, $crit }) => ($crit ? '#C81E1E' : $warn ? '#B45309' : '#1E2420')};
  }

  .t-bar {
    height: 8px;
    border-radius: 999px;
    background: #e7ebe8;
    overflow: hidden;
  }

  .t-fill {
    height: 100%;
    border-radius: 999px;
    background: ${({ $color }) => $color || '#1F2937'};
    transition: width 240ms ease;
  }
`;

const PortGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`;

const PortTile = styled.div`
  border: 1px solid ${({ $up }) => ($up ? 'rgba(31, 122, 84, 0.35)' : '#E2E8F0')};
  background: ${({ $up }) => ($up ? 'rgba(31, 122, 84, 0.08)' : '#F8FAFC')};
  border-radius: 6px;
  padding: 6px 7px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  .p-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.68rem;
    font-weight: 700;
    color: ${({ $up }) => ($up ? '#166534' : '#64748B')};
  }

  .p-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ $up }) => ($up ? '#1F7A54' : '#CBD5E1')};
  }

  .p-name {
    font-size: 0.65rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .p-spd {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.63rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const HistoryBars = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 40px;
  padding-top: 4px;

  .bar {
    flex: 1;
    min-width: 6px;
    border-radius: 3px 3px 0 0;
    transition: height 180ms ease;
  }
`;

const ActionGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Btn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 33px;
  padding: 0 11px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $variant, theme }) =>
      $variant === 'primary'
        ? theme.colors.brandPrimary
        : $variant === 'danger'
        ? 'rgba(200, 30, 30, 0.35)'
        : theme.colors.borderStrong};
  background: ${({ $variant, theme }) =>
    $variant === 'primary'
      ? theme.colors.brandPrimary
      : $variant === 'danger'
      ? 'rgba(200, 30, 30, 0.06)'
      : theme.colors.bgSurface};
  color: ${({ $variant, theme }) =>
    $variant === 'primary'
      ? '#FFFFFF'
      : $variant === 'danger'
      ? '#B91C1C'
      : theme.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    filter: brightness(0.97);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const NoticeBanner = styled.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({ $tone }) =>
    $tone === 'ok'
      ? 'rgba(31, 122, 84, 0.1)'
      : $tone === 'danger'
      ? 'rgba(200, 30, 30, 0.09)'
      : 'rgba(217, 119, 6, 0.11)'};
  color: ${({ $tone }) =>
    $tone === 'ok' ? '#166534' : $tone === 'danger' ? '#991B1B' : '#92400E'};
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'ok'
        ? 'rgba(31, 122, 84, 0.25)'
        : $tone === 'danger'
        ? 'rgba(200, 30, 30, 0.25)'
        : 'rgba(217, 119, 6, 0.28)'};
`;

const AlertRow = styled.div`
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.74rem;

  .a-msg {
    color: ${({ theme }) => theme.colors.textPrimary};
    line-height: 1.35;
  }

  .a-meta {
    font-size: 0.68rem;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-top: 2px;
  }
`;

const KeyValueList = styled.div`
  display: grid;
  grid-template-columns: 112px 1fr;
  row-gap: 6px;
  column-gap: 10px;
  font-size: 0.75rem;

  .k {
    color: ${({ theme }) => theme.colors.textMuted};
    font-weight: 600;
  }

  .v {
    color: ${({ theme }) => theme.colors.textPrimary};
    word-break: break-word;
  }

  .mono {
    font-family: ${({ theme }) => theme.fonts.mono};
  }
`;

const spinThin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const sweepLine = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`;

const AuditProgressLine = styled.div`
  position: relative;
  height: 2px;
  width: 100%;
  border-radius: 999px;
  background: rgba(45, 106, 79, 0.12);
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 38%;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.brandPrimary};
    animation: ${sweepLine} 1.05s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
`;

const AuditSyncPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.67rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.brandPrimary};
  letter-spacing: 0.01em;

  .ring {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 1.6px solid rgba(45, 106, 79, 0.24);
    border-top-color: ${({ theme }) => theme.colors.brandPrimary};
    animation: ${spinThin} 0.72s linear infinite;
    flex-shrink: 0;
  }
`;

const AuditBodyFade = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: opacity 180ms ease;
  opacity: ${({ $loading }) => ($loading ? 0.56 : 1)};
  pointer-events: ${({ $loading }) => ($loading ? 'none' : 'auto')};
`;

const PeriodPills = styled.div`
  display: inline-flex;
  gap: 3px;
  padding: 2px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};

  button {
    border: none;
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.68rem;
    font-weight: 700;
    padding: 3px 7px;
    border-radius: 4px;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease;

    &.active {
      background: ${({ theme }) => theme.colors.bgSurface};
      color: ${({ theme }) => theme.colors.brandPrimary};
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
    }

    &:disabled {
      cursor: wait;
    }
  }
`;

const MiniKpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
  gap: 6px;

  .mk {
    padding: 7px 8px;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .mk-lbl {
    font-size: 0.64rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
  }

  .mk-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.92rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const SnmpTag = styled.span`
  display: inline-flex;
  align-items: center;
  margin-left: 4px;
  padding: 1px 4px;
  border-radius: 3px;
  background: rgba(45, 106, 79, 0.12);
  color: #2D6A4F;
  font-size: 0.56rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  vertical-align: middle;
`;

const SnmpMiniChart = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: #F4F5F2;

  .chart-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.69rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};

    span.meta {
      font-weight: 600;
      font-size: 0.65rem;
      color: #2D6A4F;
      font-variant-numeric: tabular-nums;
    }
  }

  .bars {
    display: flex;
    align-items: flex-end;
    gap: 3px;
    height: 46px;
    padding-top: 4px;
  }

  .bar-col {
    flex: 1;
    min-width: 6px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
  }

  .bar-fill {
    width: 100%;
    max-width: 16px;
    border-radius: 2px 2px 0 0;
    background: #2D6A4F;
    min-height: 2px;
    transition: height 180ms ease;

    &.zero {
      background: rgba(100, 116, 139, 0.18);
      min-height: 2px;
    }
  }

  .axis {
    display: flex;
    justify-content: space-between;
    font-size: 0.6rem;
    color: ${({ theme }) => theme.colors.textMuted};
    font-variant-numeric: tabular-nums;
  }
`;

const SnmpBurstList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  .burst-title {
    font-size: 0.68rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 2px;
  }

  .burst-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.7rem;
    padding: 4px 0;
    border-bottom: 1px solid rgba(148, 163, 184, 0.16);
    font-variant-numeric: tabular-nums;

    &:last-child {
      border-bottom: none;
    }
  }

  .burst-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .burst-delta {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 700;
    color: #2D6A4F;
  }

  .burst-range {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.66rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const CostEstimateCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid rgba(45, 106, 79, 0.22);
  background: #F4F5F2;
  font-variant-numeric: tabular-nums;

  .ce-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }

  .ce-title {
    font-size: 0.68rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .ce-total {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.98rem;
    font-weight: 800;
    color: #2D6A4F;
  }

  .ce-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textSecondary};

    strong {
      color: ${({ theme }) => theme.colors.textPrimary};
    }

    .warn {
      color: #B45309;
      font-weight: 700;
    }
  }
`;

const CompactTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.73rem;

  th {
    text-align: left;
    font-size: 0.64rem;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: ${({ theme }) => theme.colors.textMuted};
    padding: 5px 6px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }

  td {
    padding: 6px 6px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    color: ${({ theme }) => theme.colors.textPrimary};
    vertical-align: middle;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .num {
    text-align: right;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 700;
  }
`;

const QueueRow = styled.div`
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid ${({ $err, theme }) => ($err ? 'rgba(200,30,30,0.28)' : theme.colors.borderSubtle)};
  background: ${({ $err, theme }) => ($err ? 'rgba(200,30,30,0.06)' : theme.colors.bgSurfaceSubtle)};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.74rem;

  .q-main {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .q-title {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .q-sub {
    font-size: 0.69rem;
    color: ${({ $err, theme }) => ($err ? '#991B1B' : theme.colors.textMuted)};
  }

  .q-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`;

const QueueModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(16, 22, 19, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const QueueModalCard = styled.div`
  width: min(440px, 100%);
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: 10px;
  box-shadow: 0 18px 46px rgba(15, 23, 20, 0.22);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  .qm-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .qm-head h3 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .qm-sub {
    margin: 3px 0 0;
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .qm-info {
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 5px 12px;
    font-size: 0.75rem;
  }

  .qm-info .k {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .qm-info .v {
    color: ${({ theme }) => theme.colors.textPrimary};
    font-weight: 600;
    text-align: right;
  }

  .qm-note {
    font-size: 0.73rem;
    line-height: 1.45;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin: 0;
  }

  .qm-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .qm-foot {
    display: flex;
    justify-content: flex-end;
  }
`;

export function NetworkDeviceDrawer({
  token,
  deviceId,
  currentUser,
  syncNonce = 0,
  onClose,
  onEditDevice,
  onDeletedDevice,
  onUpdatedDevice,
  onOpenUnitInMap,
  onOpenProbeMachine,
}) {
  const [detail, setDetail] = useState(null);
  const [auditDays, setAuditDays] = useState(30);
  const [auditLoading, setAuditLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [copiedIp, setCopiedIp] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [queueModalItem, setQueueModalItem] = useState(null);

  const auditDaysRef = useRef(auditDays);
  auditDaysRef.current = auditDays;
  const auditReqIdRef = useRef(0);

  const canOperate = currentUser?.role === 'TECH_N1' || currentUser?.role === 'ADMIN_N2';
  const isAdmin = currentUser?.role === 'ADMIN_N2';

  const loadDetail = useCallback(async () => {
    if (!token || !deviceId) return;
    try {
      const data = await rmmApi.getNetworkDeviceDetail(token, deviceId, auditDaysRef.current);
      setDetail(data);
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message || 'Falha ao carregar ativo de rede.' });
    } finally {
      setLoading(false);
    }
  }, [token, deviceId]);

  useEffect(() => {
    setLoading(true);
    setAuditLoading(false);
    setFeedback(null);
    loadDetail();
  }, [loadDetail, syncNonce]);

  const handleChangeAuditDays = useCallback(
    async (nextDays) => {
      if (!token || !deviceId || nextDays === auditDays) return;
      setAuditDays(nextDays);
      setAuditLoading(true);
      const reqId = ++auditReqIdRef.current;
      try {
        const res = await rmmApi.getNetworkDevicePrintAudit(token, deviceId, nextDays);
        if (auditReqIdRef.current !== reqId) return;
        if (res?.print_audit) {
          setDetail((prev) => (prev ? { ...prev, print_audit: res.print_audit } : prev));
        }
      } catch (err) {
        if (auditReqIdRef.current === reqId) {
          setFeedback({ tone: 'danger', text: err.message || 'Falha ao atualizar período de impressões.' });
        }
      } finally {
        if (auditReqIdRef.current === reqId) {
          setAuditLoading(false);
        }
      }
    },
    [token, deviceId, auditDays]
  );

  if (!deviceId) return null;

  const device = detail?.device || null;
  const snapshots = detail?.snapshots || [];
  const alerts = detail?.alerts || [];
  const unitProbe = detail?.unit_probe || null;
  const printAudit = detail?.print_audit || null;
  const metrics = device?.metrics || {};
  const typeMeta = DEVICE_TYPE_META[device?.device_type] || DEVICE_TYPE_META.OTHER;
  const statusMeta = device?.maintenance_mode
    ? { label: 'Em manutenção', bg: 'rgba(100, 116, 139, 0.14)', fg: '#334155', dot: '#64748B' }
    : DEVICE_STATUS_META[device?.health_status] || DEVICE_STATUS_META.UNKNOWN;

  const handleCopyIp = async () => {
    const addr = device?.ip_address || device?.hostname;
    if (!addr) return;
    const ok = await copyTextToClipboard(addr);
    if (!ok) return;
    setCopiedIp(true);
    setTimeout(() => setCopiedIp(false), 1800);
  };

  const handleProbeNow = async () => {
    if (!device || busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await rmmApi.probeNetworkDeviceNow(token, device.id);
      setFeedback({
        tone: 'ok',
        text: `Sondagem imediata enviada para a sonda ${res.probe_machine?.hostname || 'da unidade'}. Os dados atualizam em alguns segundos.`,
      });
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const handleToggleMaintenance = async () => {
    if (!device || busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      const nextVal = !device.maintenance_mode;
      const res = await rmmApi.updateNetworkDevice(token, device.id, {
        maintenance_mode: nextVal,
      });
      setFeedback({
        tone: 'ok',
        text: nextVal
          ? 'Modo manutenção ativado — alertas deste ativo foram silenciados.'
          : 'Modo manutenção desativado — monitoramento normal retomado.',
      });
      onUpdatedDevice?.(res.device);
      await loadDetail();
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const handleAckAlert = async (alertId) => {
    try {
      await rmmApi.acknowledgeNetworkAlert(token, alertId);
      await loadDetail();
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message });
    }
  };

  const handleClearQueueWithoutRestart = async (q) => {
    if (!canOperate || busy || !q?.machine_id) return;
    setBusy(true);
    setFeedback(null);
    try {
      await rmmApi.dispatchAuthorizedTask(token, {
        machineId: q.machine_id,
        taskCode: 'CLEAR_PRINT_QUEUE',
        parameters: {
          job_id: Number(q.spooler_job_id || 0),
          printer_name: q.printer_name || device?.name || '',
        },
        reason: `Limpar fila da impressora sem reiniciar Spooler (${device?.name || device?.ip_address})`,
      });
      if (q.id) {
        await rmmApi.dismissPrintQueueEntry(token, q.id).catch(() => {});
      }
      setQueueModalItem(null);
      await loadDetail();
      setFeedback({
        tone: 'ok',
        text: `Limpeza da fila enviada para ${q.machine_hostname || 'a estação'} sem reiniciar o serviço Spooler.`,
      });
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message || 'Falha ao limpar fila de impressão.' });
    } finally {
      setBusy(false);
    }
  };

  const handleDismissQueueEntry = async (q) => {
    if (!canOperate || busy || !q?.id) return;
    setBusy(true);
    setFeedback(null);
    try {
      await rmmApi.dismissPrintQueueEntry(token, q.id);
      if (queueModalItem?.id === q.id) setQueueModalItem(null);
      await loadDetail();
      setFeedback({
        tone: 'ok',
        text: 'Erro de fila de impressão removido do painel.',
      });
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message || 'Falha ao excluir erro da fila.' });
    } finally {
      setBusy(false);
    }
  };

  const handleDismissAllQueueEntries = async () => {
    if (!canOperate || busy || !device?.id) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await rmmApi.dismissAllPrintQueueForDevice(token, device.id);
      setQueueModalItem(null);
      await loadDetail();
      const cnt = Number(res?.removed_count || 0);
      setFeedback({
        tone: 'ok',
        text:
          cnt === 1
            ? '1 erro de fila removido do painel.'
            : `${cnt} erros de fila removidos do painel.`,
      });
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message || 'Falha ao remover erros da fila.' });
    } finally {
      setBusy(false);
    }
  };

  const handleClearPrintHistory = async () => {
    if (!isAdmin || busy || !device?.id) return;
    const confirmed = window.confirm(
      `Limpar o histórico auditado de usuários de "${device.name}"?\n\nIsso remove apenas os registros antigos reportados pelas estações (network_print_jobs). Os contadores reais SNMP da impressora serão preservados.`
    );
    if (!confirmed) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await rmmApi.clearPrintJobsForDevice(token, device.id);
      await loadDetail();
      const cnt = Number(res?.removed_count || 0);
      setFeedback({
        tone: 'ok',
        text: `Histórico auditado limpo (${cnt} registro${cnt === 1 ? '' : 's'} removido${cnt === 1 ? '' : 's'}). Contadores reais SNMP preservados.`,
      });
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message || 'Falha ao limpar histórico auditado.' });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!device || !isAdmin || busy) return;
    if (!window.confirm(`Remover "${device.name}" (${device.ip_address || device.hostname || 'sem IP'}) do monitoramento?`)) return;
    setBusy(true);
    try {
      await rmmApi.deleteNetworkDevice(token, device.id);
      onDeletedDevice?.(device.id);
      onClose?.();
    } catch (err) {
      setFeedback({ tone: 'danger', text: err.message });
      setBusy(false);
    }
  };

  const maxLat = Math.max(
    20,
    ...snapshots.map((s) => (s.latency_ms !== null && s.latency_ms !== undefined ? Number(s.latency_ms) : 0))
  );

  return (
    <Backdrop onClick={onClose} data-network-drawer="true">
      <DrawerPanel onClick={(e) => e.stopPropagation()}>
        <DrawerHeader>
          <div className="title-wrap">
            <span className="eyebrow">
              {renderDeviceTypeIcon(device?.device_type, 13)}
              {typeMeta.label}
              {device?.unit_name ? ` · ${device.unit_name}` : ''}
            </span>
            <h2>{device?.name || (loading ? 'Carregando ativo...' : 'Ativo de Rede')}</h2>
            {device && (
              <div className="sub-meta">
                <StatusPill $bg={statusMeta.bg} $fg={statusMeta.fg} $dot={statusMeta.dot}>
                  <span className="dot" />
                  {statusMeta.label}
                </StatusPill>
                <MonoChip
                  type="button"
                  onClick={handleCopyIp}
                  title={device.ip_address ? 'Copiar endereço IP' : 'Copiar hostname'}
                >
                  {device.ip_address || device.hostname || 'Aguardando DHCP'}
                  {copiedIp ? <IconCheck size={12} /> : <IconCopy size={12} />}
                </MonoChip>
                {device.hostname && device.ip_address && (
                  <span style={{ fontFamily: 'monospace', fontSize: '0.71rem' }}>
                    {device.hostname}
                  </span>
                )}
                {device.sector_name && <span>{device.sector_name}</span>}
              </div>
            )}
          </div>
          <CloseBtn type="button" onClick={onClose} aria-label="Fechar painel do ativo">
            <IconClose size={16} />
          </CloseBtn>
        </DrawerHeader>

        <DrawerBody>
          {loading && !device && (
            <NoticeBanner $tone="ok">Carregando telemetria do ativo de rede...</NoticeBanner>
          )}

          {feedback && <NoticeBanner $tone={feedback.tone}>{feedback.text}</NoticeBanner>}

          {device && (
            <>
              {device.status_reason && device.health_status !== 'ONLINE' && (
                <NoticeBanner
                  $tone={
                    device.health_status === 'OFFLINE' || device.health_status === 'CRITICAL'
                      ? 'danger'
                      : 'warn'
                  }
                >
                  <strong>Diagnóstico:</strong> {device.status_reason}
                </NoticeBanner>
              )}

              <StatStrip>
                <div className="cell">
                  <span className="lbl">Latência</span>
                  <span className="val">
                    {device.latency_ms !== null && device.latency_ms !== undefined
                      ? `${device.latency_ms} ms`
                      : '—'}
                  </span>
                </div>
                <div className="cell">
                  <span className="lbl">Perda</span>
                  <span className="val">
                    {device.packet_loss_pct !== null && device.packet_loss_pct !== undefined
                      ? `${device.packet_loss_pct}%`
                      : '—'}
                  </span>
                </div>
                <div className="cell">
                  <span className="lbl">Uptime</span>
                  <span className="val">{formatUptimeShort(device.uptime_seconds)}</span>
                </div>
                <div className="cell">
                  <span className="lbl">SNMP</span>
                  <span className="val">{metrics.snmp_ok ? 'Ativo' : metrics.ipp_ok ? 'IPP' : 'ICMP/TCP'}</span>
                </div>
              </StatStrip>

              {/* AÇÕES OPERACIONAIS SEGURAS */}
              <SectionCard>
                <div className="sec-head">
                  <span className="sec-title">
                    <IconShieldCheck size={14} /> Ações operacionais
                  </span>
                  {unitProbe?.elected_machine && (
                    <span className="sec-sub">
                      Sonda: <strong>{unitProbe.elected_machine.hostname}</strong>
                      {unitProbe.failover_active ? ' (failover)' : ''}
                    </span>
                  )}
                </div>

                <ActionGrid>
                  {canOperate && (
                    <Btn type="button" $variant="primary" onClick={handleProbeNow} disabled={busy}>
                      <IconRefresh size={14} /> Testar agora
                    </Btn>
                  )}

                  {device.device_type !== 'PRINTER' && unitProbe?.elected_machine && onOpenProbeMachine && (
                    <Btn
                      type="button"
                      onClick={() => onOpenProbeMachine(unitProbe.elected_machine.id)}
                      title="Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)"
                    >
                      <IconMonitor size={14} />
                      {unitProbe.elected_machine.rustdesk_ready
                        ? 'Acessar via Sonda (RustDesk)'
                        : 'Abrir PC Sonda'}
                    </Btn>
                  )}

                  {device.management_url && (
                    <Btn
                      type="button"
                      onClick={() => window.open(device.management_url, '_blank', 'noopener,noreferrer')}
                    >
                      Abrir interface web
                    </Btn>
                  )}

                  {device.sector_id && onOpenUnitInMap && (
                    <Btn
                      type="button"
                      onClick={() => {
                        onOpenUnitInMap(device.unit_id, device.id);
                        onClose?.();
                      }}
                    >
                      <IconMapPin size={14} /> Ver no Mapa 3D
                    </Btn>
                  )}

                  {canOperate && device.maintenance_mode && (
                    <Btn type="button" onClick={handleToggleMaintenance} disabled={busy}>
                      Sair de manutenção
                    </Btn>
                  )}

                  {canOperate && onEditDevice && (
                    <Btn type="button" onClick={() => onEditDevice(device)}>
                      <IconEdit size={14} /> Editar
                    </Btn>
                  )}

                  {isAdmin && (
                    <Btn type="button" $variant="danger" onClick={handleDelete} disabled={busy}>
                      <IconTrash size={14} /> Excluir
                    </Btn>
                  )}
                </ActionGrid>
              </SectionCard>

              {/* SEÇÃO ESPECIALIZADA: IMPRESSORA */}
              {device.device_type === 'PRINTER' && (
                <>
                  <SectionCard>
                    <div className="sec-head">
                      <span className="sec-title">
                        <IconPrinter size={14} /> Tinta / Toner & Status de Hardware
                      </span>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        {isDeviceColorPrinter(device) ? (
                          <span
                            title="Impressora colorida (CMYK)"
                            style={{
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              padding: '2px 6px',
                              borderRadius: 999,
                              background: 'rgba(37, 99, 235, 0.1)',
                              color: '#1D4ED8',
                            }}
                          >
                            Colorida
                          </span>
                        ) : (
                          <span
                            title="Impressora monocromática (P&B)"
                            style={{
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              padding: '2px 6px',
                              borderRadius: 999,
                              background: 'rgba(100, 116, 139, 0.1)',
                              color: '#475569',
                            }}
                          >
                            Monocromática
                          </span>
                        )}
                        {metrics.printer_status && (
                          <span
                            style={{
                              fontSize: '0.66rem',
                              fontWeight: 700,
                              padding: '2px 7px',
                              borderRadius: 999,
                              background: 'rgba(31,122,84,0.1)',
                              color: '#166534',
                            }}
                          >
                            {metrics.printer_status}
                          </span>
                        )}
                        {metrics.page_count !== null && metrics.page_count !== undefined && (
                          <span className="sec-sub">
                            <strong>{Number(metrics.page_count).toLocaleString('pt-BR')}</strong> págs totais
                          </span>
                        )}
                      </div>
                    </div>

                    {Array.isArray(metrics.printer_errors) && metrics.printer_errors.length > 0 && (
                      <NoticeBanner $tone="danger">
                        <IconAlertTriangle size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                        <strong>Erros detectados:</strong> {metrics.printer_errors.join(' · ')}
                      </NoticeBanner>
                    )}

                    {Array.isArray(metrics.toners) && metrics.toners.length > 0 && metrics.toners_stale && (
                      <span
                        className="sec-sub"
                        style={{
                          fontSize: '0.69rem',
                          color: '#64748B',
                          fontStyle: 'italic',
                        }}
                      >
                        Exibindo última leitura de tinta válida (impressora em repouso/offline na última sondagem)
                      </span>
                    )}

                    {Array.isArray(metrics.toners) && metrics.toners.length > 0 ? (
                      metrics.toners.map((t, idx) => {
                        const pct = t.level_pct;
                        const isCrit = pct !== null && pct <= Number(device.toner_crit_pct ?? 5);
                        const isWarn = pct !== null && !isCrit && pct <= Number(device.toner_warn_pct ?? 15);
                        const colorKey = resolveTonerColorKey(t.color, t.name);
                        const barColor =
                          colorKey && colorKey.startsWith('#')
                            ? colorKey
                            : TONER_COLORS[colorKey] || TONER_COLORS.black;
                        const forecastList = Array.isArray(printAudit?.toner_forecast?.by_toner)
                          ? printAudit.toner_forecast.by_toner
                          : [];
                        const fMatch =
                          forecastList.find(
                            (f) => String(f.name || '').toLowerCase() === String(t.name || '').toLowerCase()
                          ) ||
                          forecastList.find(
                            (f) => f.color && resolveTonerColorKey(f.color, f.name) === colorKey
                          );
                        return (
                          <TonerRow
                            key={`${t.name}-${idx}`}
                            $color={barColor}
                            $warn={isWarn}
                            $crit={isCrit}
                          >
                            <div className="t-top">
                              <span className="t-name">{t.name}</span>
                              <span className="t-pct" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {pct !== null ? `${pct}%` : t.supply_status || 'OK'}
                                {fMatch?.days_remaining ? (
                                  <span
                                    title={`Autonomia estimada (${fMatch.daily_drop_pct}%/dia em ${fMatch.sample_days}d)`}
                                    style={{
                                      marginLeft: 6,
                                      fontSize: '0.66rem',
                                      fontWeight: 700,
                                      color:
                                        fMatch.days_remaining <= 3
                                          ? '#C81E1E'
                                          : fMatch.days_remaining <= 7
                                          ? '#B45309'
                                          : '#64748B',
                                    }}
                                  >
                                    · ~{fMatch.days_remaining} dias
                                  </span>
                                ) : null}
                              </span>
                            </div>
                            <div className="t-bar">
                              <div className="t-fill" style={{ width: `${pct !== null ? pct : 100}%` }} />
                            </div>
                          </TonerRow>
                        );
                      })
                    ) : (
                      <span className="sec-sub">
                        {metrics.snmp_ok || metrics.ipp_ok
                          ? 'A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.'
                          : 'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'}
                      </span>
                    )}
                  </SectionCard>

                  {/* FILA DE IMPRESSÃO AO VIVO */}
                  <SectionCard data-printer-queue="true">
                    <div className="sec-head">
                      <span className="sec-title">
                        <IconClock size={14} /> Fila de impressão ao vivo
                      </span>
                      <span className="sec-sub">
                        {printAudit?.live_queue?.length || 0} na fila das estações
                        {printAudit?.ipp_queued_count !== null &&
                        printAudit?.ipp_queued_count !== undefined
                          ? ` · ${printAudit.ipp_queued_count} na impressora (IPP)`
                          : ''}
                      </span>
                    </div>

                    {canOperate && printAudit?.live_queue?.length > 1 && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <Btn
                          type="button"
                          $variant="danger"
                          data-queue-dismiss-all-btn="true"
                          style={{ height: 24, padding: '0 9px', fontSize: '0.68rem' }}
                          disabled={busy}
                          onClick={handleDismissAllQueueEntries}
                          title="Remover todos os erros desta fila do painel (não voltam no próximo envio)"
                        >
                          <IconTrash size={11} /> Remover todos ({printAudit.live_queue.length})
                        </Btn>
                      </div>
                    )}

                    {printAudit?.live_queue && printAudit.live_queue.length > 0 ? (
                      printAudit.live_queue.map((q) => (
                        <QueueRow key={`${q.machine_id}-${q.spooler_job_id}-${q.id}`} $err={Boolean(q.is_error)}>
                          <div className="q-main">
                            <span className="q-title">
                              {q.user_name} · {q.machine_hostname}
                            </span>
                            <span className="q-sub">
                              {q.job_status}
                              {q.pages_total > 0 ? ` · ${q.pages_printed}/${q.pages_total} pág(s)` : ''}
                            </span>
                          </div>
                          {canOperate && (
                            <div className="q-actions">
                              {q.machine_id && (
                                <Btn
                                  type="button"
                                  data-queue-open-modal="true"
                                  style={{ height: 26, padding: '0 8px', fontSize: '0.7rem' }}
                                  disabled={busy}
                                  onClick={() => setQueueModalItem(q)}
                                  title="Abrir opções para limpar a fila sem reiniciar o Spooler"
                                >
                                  Limpar fila
                                </Btn>
                              )}
                              {q.id && (
                                <Btn
                                  type="button"
                                  $variant="danger"
                                  data-queue-dismiss-btn="true"
                                  style={{ height: 26, width: 26, padding: 0 }}
                                  disabled={busy}
                                  onClick={() => handleDismissQueueEntry(q)}
                                  title="Excluir este erro da fila no painel"
                                  aria-label="Excluir erro da fila no painel"
                                >
                                  <IconTrash size={12} />
                                </Btn>
                              )}
                            </div>
                          )}
                        </QueueRow>
                      ))
                    ) : (
                      <span className="sec-sub">Nenhum trabalho pendente na fila de impressão no momento.</span>
                    )}
                  </SectionCard>

                  {/* AUDITORIA DE IMPRESSÕES: QUANTAS, QUANDO (SNMP) E POR QUEM */}
                  <SectionCard data-printer-audit="true" aria-busy={auditLoading}>
                    <div className="sec-head">
                      <span className="sec-title">
                        <IconActivity size={14} /> Impressões & Registro SNMP
                      </span>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        {auditLoading && (
                          <AuditSyncPill role="status" aria-live="polite">
                            <span className="ring" aria-hidden="true" />
                            Atualizando…
                          </AuditSyncPill>
                        )}
                        <PeriodPills>
                          {[
                            { d: 1, label: 'Hoje' },
                            { d: 7, label: '7d' },
                            { d: 30, label: '30d' },
                          ].map((opt) => (
                            <button
                              key={opt.d}
                              type="button"
                              disabled={auditLoading}
                              className={auditDays === opt.d ? 'active' : ''}
                              onClick={() => handleChangeAuditDays(opt.d)}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </PeriodPills>
                      </div>
                    </div>

                    {auditLoading && <AuditProgressLine aria-hidden="true" />}

                    {isAdmin && Number(printAudit?.totals?.jobs_period || 0) > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <Btn
                          type="button"
                          $variant="danger"
                          data-printer-clear-history-btn="true"
                          style={{ height: 24, padding: '0 9px', fontSize: '0.68rem' }}
                          disabled={busy || auditLoading}
                          onClick={handleClearPrintHistory}
                          title="Remove apenas registros auditados antigos (preserva contadores reais SNMP)"
                        >
                          <IconTrash size={11} /> Limpar histórico auditado
                        </Btn>
                      </div>
                    )}

                    <AuditBodyFade $loading={auditLoading}>
                      <MiniKpiGrid>
                        <div className="mk">
                          <span className="mk-lbl">
                            Págs hoje
                            {Number(printAudit?.totals?.audited_pages_today || 0) === 0 &&
                              Number(printAudit?.totals?.snmp_pages_today || 0) > 0 && (
                                <SnmpTag title="Contado automaticamente pela sonda SNMP">SNMP</SnmpTag>
                              )}
                          </span>
                          <span className="mk-val">{printAudit?.totals?.pages_today ?? 0}</span>
                        </div>
                        <div className="mk">
                          <span className="mk-lbl">Audit. ({auditDays}d)</span>
                          <span className="mk-val">{printAudit?.totals?.pages_period ?? 0}</span>
                        </div>
                        <div className="mk">
                          <span className="mk-lbl">Real SNMP ({auditDays}d)</span>
                          <span className="mk-val" style={{ color: '#2D6A4F' }}>
                            {printAudit?.totals?.snmp_pages_period ?? 0}
                          </span>
                        </div>
                        <div className="mk">
                          <span className="mk-lbl">Trabalhos</span>
                          <span className="mk-val">{printAudit?.totals?.jobs_period ?? 0}</span>
                        </div>
                        <div className="mk">
                          <span className="mk-lbl">Erros</span>
                          <span
                            className="mk-val"
                            style={{
                              color: (printAudit?.totals?.errors_period || 0) > 0 ? '#C81E1E' : undefined,
                            }}
                          >
                            {printAudit?.totals?.errors_period ?? 0}
                          </span>
                        </div>
                      </MiniKpiGrid>

                      {printAudit?.cost_estimate?.configured && (() => {
                        const ce = printAudit.cost_estimate;
                        const fmtBrl = (v) =>
                          Number(v || 0).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                          });
                        return (
                          <CostEstimateCard>
                            <div className="ce-head">
                              <span className="ce-title">
                                Custo Estimado &amp; Franquia ({auditDays === 1 ? '1d' : `${auditDays}d`})
                              </span>
                              <span className="ce-total">{fmtBrl(ce.total_cost_brl)}</span>
                            </div>
                            <div className="ce-meta">
                              {ce.fixed_cost_brl > 0 && (
                                <span>Fixo: <strong>{fmtBrl(ce.fixed_cost_brl)}</strong></span>
                              )}
                              <span>Variável: <strong>{fmtBrl(ce.variable_cost_brl)}</strong></span>
                              {ce.period_franchise_pages > 0 && (
                                <span>
                                  Franquia: <strong>{Number(ce.total_pages || 0).toLocaleString('pt-BR')}/{Number(ce.period_franchise_pages).toLocaleString('pt-BR')} págs</strong>
                                  {ce.excess_pages > 0 && (
                                    <span className="warn">
                                      {' '}({Number(ce.excess_pages).toLocaleString('pt-BR')} exced.)
                                    </span>
                                  )}
                                </span>
                              )}
                              {ce.color_pages > 0 && (
                                <span>
                                  P&amp;B: <strong>{Number(ce.mono_pages || 0).toLocaleString('pt-BR')}</strong> · Cor:{' '}
                                  <strong>{Number(ce.color_pages || 0).toLocaleString('pt-BR')}</strong>
                                </span>
                              )}
                            </div>
                          </CostEstimateCard>
                        );
                      })()}

                      {(() => {
                        const snmpSeries = Array.isArray(printAudit?.snmp_series)
                          ? printAudit.snmp_series
                          : [];
                        const snmpBursts = Array.isArray(printAudit?.snmp_bursts)
                          ? printAudit.snmp_bursts
                          : [];
                        const maxBar = Math.max(
                          1,
                          ...snmpSeries.map((pt) => Number(pt.pages || 0))
                        );
                        if (snmpSeries.length === 0 && snmpBursts.length === 0) return null;
                        return (
                          <SnmpMiniChart>
                            <div className="chart-head">
                              <span>Atividade via Sonda (SNMP)</span>
                              <span className="meta">
                                {Number(printAudit?.totals?.snmp_pages_period || 0).toLocaleString('pt-BR')} págs ({auditDays === 1 ? 'hoje' : `${auditDays}d`})
                                {(Number(printAudit?.totals?.snmp_pages_color_period || 0) > 0 ||
                                  (device.is_color_printer &&
                                    Number(printAudit?.totals?.snmp_pages_mono_period || 0) > 0)) && (
                                  <>
                                    {' · '}P&amp;B {Number(printAudit?.totals?.snmp_pages_mono_period || 0).toLocaleString('pt-BR')}
                                    {' · '}Cor {Number(printAudit?.totals?.snmp_pages_color_period || 0).toLocaleString('pt-BR')}
                                  </>
                                )}
                              </span>
                            </div>
                            {snmpSeries.length > 0 && (
                              <>
                                <div className="bars">
                                  {snmpSeries.map((pt) => {
                                    const p = Number(pt.pages || 0);
                                    const pct = p > 0 ? Math.max(10, Math.round((p / maxBar) * 100)) : 0;
                                    return (
                                      <div
                                        key={pt.key}
                                        className="bar-col"
                                        title={`${pt.label}: ${p} página${p === 1 ? '' : 's'}`}
                                      >
                                        <div
                                          className={p > 0 ? 'bar-fill' : 'bar-fill zero'}
                                          style={{ height: p > 0 ? `${pct}%` : '2px' }}
                                        />
                                      </div>
                                    );
                                  })}
                                </div>
                                <div className="axis">
                                  <span>{snmpSeries[0]?.label}</span>
                                  {snmpSeries.length > 2 && (
                                    <span>{snmpSeries[Math.floor(snmpSeries.length / 2)]?.label}</span>
                                  )}
                                  <span>{snmpSeries[snmpSeries.length - 1]?.label}</span>
                                </div>
                              </>
                            )}
                            {snmpBursts.length > 0 && (
                              <SnmpBurstList style={{ marginTop: 4 }}>
                                <span className="burst-title">Últimos registros do contador</span>
                                {snmpBursts.slice(0, 10).map((b, idx) => (
                                  <div key={`${b.at}-${idx}`} className="burst-row">
                                    <span className="burst-left">
                                      <span>
                                        {new Date(b.at).toLocaleString('pt-BR', {
                                          day: '2-digit',
                                          month: '2-digit',
                                          hour: '2-digit',
                                          minute: '2-digit',
                                        })}
                                      </span>
                                      <span className="burst-delta">+{b.delta_pages} pág</span>
                                    </span>
                                    <span className="burst-range">
                                      {Number(b.from_count || 0).toLocaleString('pt-BR')} →{' '}
                                      {Number(b.to_count || 0).toLocaleString('pt-BR')}
                                    </span>
                                  </div>
                                ))}
                              </SnmpBurstList>
                            )}
                          </SnmpMiniChart>
                        );
                      })()}

                    {printAudit?.by_user && printAudit.by_user.length > 0 ? (
                      <>
                        <CompactTable>
                          <thead>
                            <tr>
                              <th>Usuário</th>
                              <th>Estação</th>
                              <th style={{ textAlign: 'right' }}>Trabs.</th>
                              <th style={{ textAlign: 'right' }}>Págs.</th>
                            </tr>
                          </thead>
                          <tbody>
                            {printAudit.by_user.slice(0, 8).map((u) => (
                              <tr key={u.user_name}>
                                <td style={{ fontWeight: 600 }}>{u.user_name}</td>
                                <td style={{ color: '#64748B', fontSize: '0.69rem' }}>
                                  {(u.machines || []).join(', ') || '—'}
                                </td>
                                <td className="num">{u.jobs_count}</td>
                                <td className="num">{u.pages_total}</td>
                              </tr>
                            ))}
                          </tbody>
                        </CompactTable>

                        {Number(printAudit?.totals?.unattributed_pages_period || 0) > 0 && (
                          <span className="sec-sub" style={{ color: '#2D6A4F', fontWeight: 600 }}>
                            +{Number(printAudit.totals.unattributed_pages_period).toLocaleString('pt-BR')} página(s) sem agente/cópias (SNMP)
                          </span>
                        )}

                        {printAudit.recent_jobs && printAudit.recent_jobs.length > 0 && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
                            <span className="sec-sub" style={{ fontWeight: 700 }}>
                              Últimas impressões
                            </span>
                            {printAudit.recent_jobs.slice(0, 6).map((j) => (
                              <div
                                key={j.id}
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  fontSize: '0.71rem',
                                  padding: '4px 0',
                                  borderBottom: '1px solid rgba(148,163,184,0.16)',
                                }}
                              >
                                <span>
                                  <strong>{j.user_name}</strong> · {j.machine_hostname}
                                </span>
                                <span
                                  style={{
                                    fontFamily: 'monospace',
                                    color: j.status === 'ERROR' ? '#C81E1E' : '#334155',
                                  }}
                                >
                                  {j.status === 'ERROR' ? 'Erro' : `${j.pages} pág`} ·{' '}
                                  {new Date(j.printed_at).toLocaleTimeString('pt-BR', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    ) : Number(printAudit?.totals?.snmp_pages_period || 0) > 0 ? (
                      <span className="sec-sub">
                        Monitoramento autônomo ativo via sonda SNMP (volume, horários e histórico diário sem precisar de agente nas estações do setor). O protocolo SNMP não informa o nome do usuário por LGPD; para identificar quem imprimiu, instale o PulsoRMMService v2.20.0+ nas estações.
                      </span>
                    ) : (
                      <span className="sec-sub">
                        Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.20.0+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados).
                      </span>
                    )}
                    </AuditBodyFade>
                  </SectionCard>
                </>
              )}

              {/* SEÇÃO ESPECIALIZADA: SWITCH / ROTEADOR / ACCESS POINT */}
              {(device.device_type === 'SWITCH' ||
                device.device_type === 'ROUTER' ||
                device.device_type === 'ACCESS_POINT') && (
                <SectionCard>
                  <div className="sec-head">
                    <span className="sec-title">
                      <IconHardDrive size={14} /> Interfaces & Portas
                    </span>
                    {metrics.ports_total ? (
                      <span className="sec-sub">
                        <strong>{metrics.ports_up ?? 0}</strong> / {metrics.ports_total} UP
                      </span>
                    ) : null}
                  </div>

                  {Array.isArray(metrics.ports) && metrics.ports.length > 0 ? (
                    <PortGrid>
                      {metrics.ports.map((p) => (
                        <PortTile
                          key={`${p.index}-${p.name}`}
                          $up={p.status === 'UP'}
                          title={`${p.name} — ${p.status}${p.speed_mbps ? ` (${p.speed_mbps} Mbps)` : ''}`}
                        >
                          <div className="p-top">
                            <span>#{p.index}</span>
                            <span className="p-dot" />
                          </div>
                          <span className="p-name">{p.name}</span>
                          <span className="p-spd">
                            {p.status === 'UP'
                              ? p.speed_mbps >= 1000
                                ? `${(p.speed_mbps / 1000).toFixed(0)} Gbps`
                                : p.speed_mbps
                                ? `${p.speed_mbps} Mbps`
                                : 'UP'
                              : 'DOWN'}
                          </span>
                        </PortTile>
                      ))}
                    </PortGrid>
                  ) : (
                    <span className="sec-sub">
                      {metrics.snmp_ok
                        ? 'Sem tabela IF-MIB retornada.'
                        : 'Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN.'}
                    </span>
                  )}
                </SectionCard>
              )}

              {/* SEÇÃO ESPECIALIZADA: NOBREAK (UPS) */}
              {device.device_type === 'UPS' && (
                <SectionCard>
                  <div className="sec-head">
                    <span className="sec-title">
                      <IconPower size={14} /> Energia & Bateria (UPS-MIB)
                    </span>
                    <StatusPill
                      $bg={metrics.on_battery ? 'rgba(200,30,30,0.12)' : 'rgba(31,122,84,0.12)'}
                      $fg={metrics.on_battery ? '#991B1B' : '#166534'}
                      $dot={metrics.on_battery ? '#C81E1E' : '#1F7A54'}
                    >
                      <span className="dot" />
                      {metrics.on_battery ? 'Em bateria' : 'Rede elétrica'}
                    </StatusPill>
                  </div>

                  <TonerRow
                    $color={metrics.battery_pct !== null && metrics.battery_pct <= 25 ? '#C81E1E' : '#1F7A54'}
                    $crit={metrics.battery_pct !== null && metrics.battery_pct <= 25}
                  >
                    <div className="t-top">
                      <span className="t-name">Carga da bateria</span>
                      <span className="t-pct">
                        {metrics.battery_pct !== null && metrics.battery_pct !== undefined
                          ? `${metrics.battery_pct}%`
                          : '—'}
                      </span>
                    </div>
                    <div className="t-bar">
                      <div className="t-fill" style={{ width: `${metrics.battery_pct ?? 0}%` }} />
                    </div>
                  </TonerRow>

                  <KeyValueList>
                    <span className="k">Tensão entrada</span>
                    <span className="v mono">
                      {metrics.input_voltage !== null && metrics.input_voltage !== undefined
                        ? `${metrics.input_voltage} V`
                        : '—'}
                    </span>
                    <span className="k">Carga saída</span>
                    <span className="v mono">
                      {metrics.output_load_pct !== null && metrics.output_load_pct !== undefined
                        ? `${metrics.output_load_pct}%`
                        : '—'}
                    </span>
                  </KeyValueList>
                </SectionCard>
              )}

              {/* HISTÓRICO COMPACTO DE SONDAGENS */}
              {snapshots.length > 0 && (
                <SectionCard>
                  <div className="sec-head">
                    <span className="sec-title">
                      <IconClock size={14} /> Últimas {snapshots.length} sondagens
                    </span>
                    <span className="sec-sub">Disponibilidade e latência</span>
                  </div>
                  <HistoryBars>
                    {snapshots.map((s, idx) => {
                      const isOff = s.health_status === 'OFFLINE' || s.health_status === 'CRITICAL';
                      const isWarn = s.health_status === 'WARNING';
                      const hPct = isOff
                        ? 100
                        : Math.max(18, Math.min(100, Math.round(((s.latency_ms || 3) / maxLat) * 100)));
                      const color = isOff ? '#C81E1E' : isWarn ? '#D97706' : '#1F7A54';
                      return (
                        <div
                          key={s.id || idx}
                          className="bar"
                          style={{ height: `${hPct}%`, background: color }}
                          title={`${DEVICE_STATUS_META[s.health_status]?.label || 'Desconhecido'} · ${s.latency_ms !== null ? `${s.latency_ms}ms` : 'sem resposta'}`}
                        />
                      );
                    })}
                  </HistoryBars>
                </SectionCard>
              )}

              {/* ALERTAS DO EQUIPAMENTO */}
              {alerts.length > 0 && (
                <SectionCard>
                  <div className="sec-head">
                    <span className="sec-title">
                      <IconAlertTriangle size={14} /> Histórico de alertas ({alerts.length})
                    </span>
                  </div>
                  {alerts.slice(0, 6).map((a) => (
                    <AlertRow key={a.id}>
                      <div>
                        <div className="a-msg">{a.message}</div>
                        <div className="a-meta">
                          {({
                            OPEN: 'Aberto',
                            RESOLVED: 'Resolvido',
                            ACKNOWLEDGED: 'Reconhecido',
                          }[a.status] || a.status)}{' '}
                          ·{' '}
                          {({
                            OFFLINE: 'Equipamento offline',
                            PRINTER_ERROR: 'Erro físico na impressora',
                            TONER_LOW: 'Toner baixo',
                            TONER_CRITICAL: 'Toner crítico',
                            TONER_PREMATURE_SWAP: 'Troca prematura de toner',
                            UPS_ON_BATTERY: 'Nobreak em bateria',
                            UPS_BATTERY_LOW: 'Bateria baixa no nobreak',
                            PORTS_DOWN: 'Portas desconectadas',
                            HIGH_LATENCY: 'Latência elevada',
                            PACKET_LOSS: 'Perda de pacotes',
                          }[a.alert_type] || String(a.alert_type || 'Alerta').replace(/_/g, ' ').toLowerCase())}
                          {a.acknowledged_by ? ` · Reconhecido por ${a.acknowledged_by}` : ''}
                        </div>
                      </div>
                      {a.status === 'OPEN' && canOperate && (
                        <Btn type="button" onClick={() => handleAckAlert(a.id)}>
                          <IconCheckCircle size={13} /> Reconhecer
                        </Btn>
                      )}
                    </AlertRow>
                  ))}
                </SectionCard>
              )}

              {/* IDENTIDADE TÉCNICA */}
              <SectionCard>
                <div className="sec-head">
                  <span className="sec-title">Identidade e configuração</span>
                </div>
                <KeyValueList>
                  <span className="k">Fabricante</span>
                  <span className="v">{device.vendor || '—'}</span>
                  <span className="k">Modelo</span>
                  <span className="v">{device.model || '—'}</span>
                  <span className="k">Hostname (DHCP)</span>
                  <span className="v mono">{device.hostname || device.sys_name || '—'}</span>
                  <span className="k">MAC Address</span>
                  <span className="v mono">{device.mac_address || '—'}</span>
                  <span className="k">Rastreio DHCP</span>
                  <span className="v">
                    {device.hostname && device.mac_address
                      ? 'Automático (Hostname/DNS + MAC)'
                      : device.hostname
                      ? 'Automático (Hostname/DNS)'
                      : device.mac_address
                      ? 'Automático (MAC Address)'
                      : 'IP fixo (MAC será capturado na 1ª sonda)'}
                  </span>
                  <span className="k">Portas abertas</span>
                  <span className="v mono">
                    {Array.isArray(metrics.open_ports) && metrics.open_ports.length > 0
                      ? metrics.open_ports.join(', ')
                      : '—'}
                  </span>
                  <span className="k">sysDescr</span>
                  <span className="v">{device.sys_descr || '—'}</span>
                  <span className="k">Intervalo</span>
                  <span className="v mono">{device.poll_interval_sec}s</span>
                  <span className="k">Última sonda</span>
                  <span className="v">
                    {device.last_checked_at
                      ? `${new Date(device.last_checked_at).toLocaleString('pt-BR')} (${device.last_probe_hostname || 'sonda'})`
                      : 'Aguardando 1ª leitura'}
                  </span>
                </KeyValueList>
              </SectionCard>
            </>
          )}
        </DrawerBody>
      </DrawerPanel>

      {queueModalItem && (
        <QueueModalBackdrop
          onClick={() => !busy && setQueueModalItem(null)}
        >
          <QueueModalCard
            role="dialog"
            aria-modal="true"
            aria-label="Gerenciar erro na fila de impressão"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="qm-head">
              <div>
                <h3>Gerenciar fila de impressão</h3>
                <p className="qm-sub">
                  {queueModalItem.printer_name || device?.name || 'Impressora'}
                </p>
              </div>
              <Btn
                type="button"
                style={{ height: 28, width: 28, padding: 0 }}
                disabled={busy}
                onClick={() => setQueueModalItem(null)}
                aria-label="Fechar modal"
                title="Fechar"
              >
                <IconClose size={14} />
              </Btn>
            </div>

            <div className="qm-info">
              <span className="k">Estação</span>
              <span className="v">{queueModalItem.machine_hostname || '—'}</span>
              <span className="k">Usuário</span>
              <span className="v">{queueModalItem.user_name || '—'}</span>
              <span className="k">Status</span>
              <span className="v">{queueModalItem.job_status || '—'}</span>
              <span className="k">Páginas</span>
              <span className="v">
                {queueModalItem.pages_total > 0
                  ? `${queueModalItem.pages_printed || 0}/${queueModalItem.pages_total}`
                  : '—'}
              </span>
            </div>

            <p className="qm-note">
              A limpeza cancela o trabalho na fila do Windows <strong>sem reiniciar o serviço Spooler</strong>.
              Se o erro já foi resolvido localmente ou o computador está offline, você pode apenas excluir o alerta da fila no painel.
            </p>

            <div className="qm-actions">
              {queueModalItem.machine_id && (
                <Btn
                  type="button"
                  $variant="primary"
                  data-queue-clear-no-restart="true"
                  disabled={busy}
                  onClick={() => handleClearQueueWithoutRestart(queueModalItem)}
                >
                  <IconPrinter size={13} />
                  <span>{busy ? 'Enviando...' : 'Limpar fila (sem reiniciar Spooler)'}</span>
                </Btn>
              )}
              {queueModalItem.id && (
                <Btn
                  type="button"
                  $variant="danger"
                  data-queue-modal-dismiss="true"
                  disabled={busy}
                  onClick={() => handleDismissQueueEntry(queueModalItem)}
                >
                  <IconTrash size={13} />
                  <span>Excluir erro do painel</span>
                </Btn>
              )}
            </div>

            <div className="qm-foot">
              <Btn
                type="button"
                disabled={busy}
                onClick={() => setQueueModalItem(null)}
              >
                Fechar
              </Btn>
            </div>
          </QueueModalCard>
        </QueueModalBackdrop>
      )}
    </Backdrop>
  );
}
