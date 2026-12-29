import React, { Suspense, useEffect, useState, useCallback, useMemo, useRef } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { theme, STATUS_LABELS, fixTextEncoding, isAgentOutdated } from './styles/theme';
import { lazyWithRetry } from './utils/chunkRecovery';
import { GlobalStyles } from './styles/GlobalStyles';
import { rmmApi, connectDashboardSocket } from './services/api';
import { LoginScreen } from './components/LoginScreen';
import { DiagnosticDrawer } from './components/DiagnosticDrawer';
import { NetworkDeviceDrawer } from './components/NetworkDeviceDrawer';
import { UnitSectorManagerModal } from './components/UnitSectorManagerModal';
import {
  UnitNeighborhoodPicker,
  getUnitNeighborhoodKey,
} from './components/UnitNeighborhoodPicker';
import {
  BrandMark,
  IconPlus,
  IconEdit,
  IconTrash,
  IconChevronDown,
  IconChevronLeft,
  IconRotateCcw,
  IconDownload,
  IconUploadCloud,
  IconLogout,
  IconSearch,
  IconPrinter,
  IconLayers,
  IconTag,
  IconPanelLeft,
  IconSparkles,
  IconAlertTriangle,
  IconAlertOctagon,
  IconMessage,
  IconClock,
  IconMoon,
  IconMap,
  IconActivity,
  IconClipboardList,
  IconBell,
  IconSettings,
  IconDoorOpen,
  IconMenu,
  IconClose,
  IconMonitor,
  IconPieChart,
} from './components/Icons';
import {
  OPERATIONAL_FILTERS,
  OPERATIONAL_VISUALS,
  MESSAGE_ACCENT,
  computeUnitOperationalSummary,
  matchesOperationalFilter,
} from './utils/machineState';
import {
  computeFloorTopology,
  getSectorFloorLevel,
  getUnitFloors,
} from './components/twin/floorPlan';

const DigitalTwin3D = lazyWithRetry(() =>
  import('./components/DigitalTwin3D').then((m) => ({ default: m.DigitalTwin3D }))
);
const ModelShowcase = lazyWithRetry(() => import('./components/twin/ModelShowcase'));
const InventoryView = lazyWithRetry(() =>
  import('./components/InventoryView').then((m) => ({ default: m.InventoryView }))
);
const MonitoringAuditView = lazyWithRetry(() =>
  import('./components/MonitoringAuditView').then((m) => ({
    default: m.MonitoringAuditView,
  }))
);
const SettingsView = lazyWithRetry(() =>
  import('./components/SettingsView').then((m) => ({ default: m.SettingsView }))
);
const NetworkOverviewView = lazyWithRetry(() =>
  import('./components/NetworkOverviewView').then((m) => ({
    default: m.NetworkOverviewView,
  }))
);
const AnalyticsDashboardView = lazyWithRetry(() =>
  import('./components/AnalyticsDashboardView').then((m) => ({
    default: m.AnalyticsDashboardView,
  }))
);
const MessagesInboxView = lazyWithRetry(() => import('./components/MessagesInboxView'));

const ROLE_DISPLAY = {
  ADMIN_N2: 'Admin N2',
  TECH_N1: 'Suporte N1',
  VIEWER: 'Gestão',
  DEMO: 'Teste (Demo)',
};

function formatOperatorName(name) {
  return String(name || 'Operador')
    .replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer|Teste|Demo)\)\s*$/i, '')
    .trim();
}

function getInitials(name) {
  const parts = formatOperatorName(name)
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'TI';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const HudOverlay = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`;

const TopBar = styled.header`
  position: relative;
  z-index: 30;
  pointer-events: auto;
  height: 54px;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.bgSurface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  @media (max-width: 1366px) {
    height: 52px;
    padding: 0 12px;
    gap: 6px;
  }

  @media (max-width: 1023px) {
    padding: 0 10px;
    gap: 8px;
  }
`;

const ModuleNav = styled.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`;

const ModuleTabBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.borderSubtle : 'transparent'};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.bgSurface : 'transparent'};
  box-shadow: ${({ $active, theme }) => ($active ? theme.shadows.sm : 'none')};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textPrimary};
  }

  .m-badge {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(200, 30, 30, 0.11);
    color: #c81e1e;
  }

  .m-badge.msg {
    background: rgba(15, 118, 110, 0.14);
    color: #0f766e;
  }

  @media (max-width: 1380px) {
    padding: 0 7px;
    font-size: 0.72rem;
    gap: 4px;
  }

  @media (max-width: 1180px) {
    padding: 0 6px;
    font-size: 0.71rem;
    gap: 3px;

    svg {
      display: none;
    }
  }
`;

const ModuleStage = styled.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({ $lockScroll }) => ($lockScroll ? 'hidden' : 'auto')};
  overflow-x: hidden;
  background: ${({ theme }) => theme.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`;

const ModuleLoading = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const BrandCluster = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;

  .brand-copy {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
  }

  .brand-title-row {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .brand-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    letter-spacing: -0.02em;
    white-space: nowrap;
  }

  .brand-dot-inline {
    display: none;
  }

  .brand-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.72rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 1px;
    white-space: nowrap;
  }

  @media (max-width: 1366px) {
    gap: 7px;

    .brand-status {
      display: none;
    }

    .brand-dot-inline {
      display: inline-block;
    }
  }

  @media (max-width: 1180px) {
    .brand-title {
      font-size: 0.84rem;
    }
  }

  @media (max-width: 520px) {
    .brand-copy[data-compact-map='true'] {
      display: none;
    }
  }
`;

const StatusDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ $color }) => $color || '#2D6A4F'};
  display: inline-block;
  flex-shrink: 0;
`;

const UnitNavCluster = styled.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const UnitTabsScroller = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
  overflow-x: auto;
  padding: 2px 0;

  &::-webkit-scrollbar {
    height: 3px;
  }
`;

const UnitManageGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;

  @media (max-width: 560px) {
    display: none;
  }
`;

const UnitTabBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px;
  max-width: 210px;
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.borderStrong : 'transparent'};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.bgSurfaceSubtle : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.textPrimary : theme.colors.textSecondary};
  font-size: 0.76rem;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .u-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  .u-count {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    flex-shrink: 0;
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textMuted};
    background: ${({ $active }) =>
      $active ? 'rgba(45, 106, 79, 0.1)' : 'rgba(30, 36, 32, 0.05)'};
    padding: 1px 6px;
    border-radius: 999px;
  }

  @media (max-width: 1360px) {
    max-width: 165px;
    padding: 0 8px;
  }
`;

const SubtleIconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 32px;
  padding: ${({ $iconOnly }) => ($iconOnly ? '0 8px' : '0 10px')};
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $accent, theme }) =>
      $accent ? 'rgba(45, 106, 79, 0.26)' : theme.colors.borderSubtle};
  background: ${({ $accent, theme }) =>
    $accent ? theme.colors.brandPrimarySubtle : theme.colors.bgSurface};
  color: ${({ $accent, $danger, theme }) =>
    $danger
      ? theme.colors.status.CRITICAL
      : $accent
        ? theme.colors.brandPrimary
        : theme.colors.textSecondary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  text-decoration: none;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({ $accent, $danger, theme }) =>
      $danger
        ? 'rgba(200, 30, 30, 0.08)'
        : $accent
          ? 'rgba(45, 106, 79, 0.16)'
          : theme.colors.bgSurfaceHover};
    border-color: ${({ $danger, theme }) =>
      $danger ? 'rgba(200, 30, 30, 0.35)' : theme.colors.borderStrong};
    color: ${({ $danger, $accent, theme }) =>
      $danger
        ? theme.colors.status.CRITICAL
        : $accent
          ? theme.colors.brandPrimaryHover
          : theme.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const TopRightCluster = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }

  @media (max-width: 1023px) {
    display: none;
  }
`;

const MobileMenuBtn = styled.button`
  display: none;
  position: relative;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }

  .menu-dot {
    position: absolute;
    top: 7px;
    right: 7px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $dotColor }) => $dotColor || '#C81E1E'};
    border: 1.5px solid ${({ theme }) => theme.colors.bgSurface};
  }

  @media (max-width: 1023px) {
    display: inline-flex;
  }
`;

const MobileNavBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`;

const MobileNavSheet = styled.aside`
  width: min(320px, 88vw);
  height: 100%;
  background: ${({ theme }) => theme.colors.bgSurface};
  border-left: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  box-shadow: -8px 0 32px rgba(15, 23, 42, 0.16);
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  .m-sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }

  .m-user-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }

  .m-avatar {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: rgba(45, 106, 79, 0.14);
    color: ${({ theme }) => theme.colors.brandPrimary};
    font-size: 0.78rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .m-user-meta {
    min-width: 0;
    display: flex;
    flex-direction: column;
    line-height: 1.25;
  }

  .m-user-name {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .m-user-role {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .m-nav-list {
    padding: 10px 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .m-nav-section-label {
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({ theme }) => theme.colors.textMuted};
    padding: 8px 10px 4px;
  }

  .m-sheet-footer {
    margin-top: auto;
    padding: 12px 10px calc(14px + env(safe-area-inset-bottom, 0px));
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
`;

const MobileNavItemBtn = styled.button`
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $active, $danger, theme }) =>
      $danger
        ? 'rgba(200, 30, 30, 0.22)'
        : $active
          ? 'rgba(45, 106, 79, 0.3)'
          : 'transparent'};
  background: ${({ $active, $danger, theme }) =>
    $danger
      ? 'rgba(200, 30, 30, 0.05)'
      : $active
        ? theme.colors.brandPrimarySubtle
        : 'transparent'};
  color: ${({ $active, $danger, theme }) =>
    $danger
      ? theme.colors.status.CRITICAL
      : $active
        ? theme.colors.brandPrimary
        : theme.colors.textPrimary};
  font-size: 0.85rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
  text-align: left;

  .item-left {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .item-badge {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(200, 30, 30, 0.12);
    color: #c81e1e;
  }

  .item-badge.msg {
    background: rgba(15, 118, 110, 0.14);
    color: #0f766e;
  }
`;

const MobileBottomNav = styled.nav`
  display: none;
  pointer-events: auto;
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  height: calc(58px + env(safe-area-inset-bottom, 0px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  background: ${({ theme }) => theme.colors.bgSurface};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  box-shadow: 0 -2px 12px rgba(15, 23, 42, 0.06);

  @media (max-width: 767px) {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
`;

const MobileBottomBtn = styled.button`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 48px;
  border: none;
  background: transparent;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.65rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 22%;
    right: 22%;
    height: 2px;
    border-radius: 0 0 2px 2px;
    background: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : 'transparent'};
  }

  .b-badge {
    position: absolute;
    top: 5px;
    right: calc(50% - 17px);
    min-width: 15px;
    height: 15px;
    padding: 0 4px;
    border-radius: 999px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.6rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: ${({ $badgeTone }) => ($badgeTone === 'msg' ? '#0F766E' : '#C81E1E')};
    color: #ffffff;
  }
`;

const HairlineV = styled.span`
  width: 1px;
  height: 20px;
  background: ${({ theme }) => theme.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`;

const UserMenuWrap = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`;

const UserMenuChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 3px 8px 3px 4px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $open, theme }) =>
      $open ? theme.colors.brandPrimary : theme.colors.borderSubtle};
  background: ${({ $open, theme }) =>
    $open ? theme.colors.bgSurface : theme.colors.bgSurfaceSubtle};
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }

  .u-avatar {
    width: 26px;
    height: 26px;
    border-radius: 6px;
    background: rgba(45, 106, 79, 0.12);
    color: ${({ theme }) => theme.colors.brandPrimary};
    font-size: 0.7rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    letter-spacing: -0.02em;
    flex-shrink: 0;
  }

  .u-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.15;
  }

  .u-name {
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
    max-width: 132px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .u-role {
    font-size: 0.66rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .u-caret {
    color: ${({ theme }) => theme.colors.textMuted};
    display: inline-flex;
    transition: transform 140ms ease;
    transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'rotate(0deg)')};
  }

  @media (max-width: 1260px) {
    gap: 4px;
    padding: 3px 5px 3px 3px;

    .u-meta {
      display: none;
    }
  }
`;

const UserDropdown = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 100;
  min-width: 236px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: 10px;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.16);
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  .ud-head {
    padding: 8px 10px 10px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    margin-bottom: 4px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ud-name {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .ud-email {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    word-break: break-all;
  }

  .ud-role {
    display: inline-flex;
    width: fit-content;
    margin-top: 3px;
    padding: 1px 7px;
    border-radius: 999px;
    font-size: 0.65rem;
    font-weight: 700;
    background: rgba(45, 106, 79, 0.1);
    color: ${({ theme }) => theme.colors.brandPrimary};
  }

  .ud-sep {
    height: 1px;
    background: ${({ theme }) => theme.colors.borderSubtle};
    margin: 4px 2px;
  }
`;

const UserDropdownItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: ${({ $danger, theme }) =>
    $danger ? theme.colors.status.CRITICAL : theme.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: ${({ $danger, theme }) =>
      $danger ? 'rgba(200, 30, 30, 0.08)' : theme.colors.bgSurfaceSubtle};
  }
`;

const QuickSearchTrigger = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 9px 0 10px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 140ms ease, background 140ms ease, color 140ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  kbd {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.64rem;
    font-weight: 600;
    padding: 1px 5px;
    border-radius: 4px;
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textMuted};
  }

  @media (max-width: 1360px) {
    kbd {
      display: none;
    }
  }
`;

const QuickSearchBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 140;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 11vh 16px 24px;
  pointer-events: auto;
`;

const QuickSearchCard = styled.div`
  width: min(560px, 100%);
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: 12px;
  box-shadow: 0 22px 54px rgba(15, 23, 42, 0.24);
  overflow: hidden;
  display: flex;
  flex-direction: column;

  .qs-input-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    color: ${({ theme }) => theme.colors.textMuted};

    input {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      font-size: 0.9rem;
      color: ${({ theme }) => theme.colors.textPrimary};
    }

    kbd {
      font-family: ${({ theme }) => theme.fonts.mono};
      font-size: 0.66rem;
      padding: 2px 6px;
      border-radius: 4px;
      border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
      background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
      color: ${({ theme }) => theme.colors.textSecondary};
    }
  }

  .qs-list {
    max-height: 360px;
    overflow-y: auto;
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .qs-empty {
    padding: 26px 16px;
    text-align: center;
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .qs-foot {
    padding: 8px 14px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const QuickSearchResultBtn = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 10px;
  border: none;
  border-radius: 7px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimarySubtle : 'transparent'};
  cursor: pointer;
  text-align: left;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }

  .qr-left {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 0;
  }

  .qr-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({ $dot }) => $dot || '#2D6A4F'};
  }

  .qr-copy {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .qr-title {
    font-size: 0.81rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-sub {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-right {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
    white-space: nowrap;
    flex-shrink: 0;
  }
`;

const MapStageRow = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: stretch;
  padding: 8px 16px 14px;
  gap: 12px;
  pointer-events: none;

  @media (max-width: 1366px), (max-height: 700px) {
    padding: 6px 12px 10px;
    gap: 10px;
  }

  @media (max-width: 767px) {
    padding: 6px 10px calc(66px + env(safe-area-inset-bottom, 0px));
    gap: 0;
  }
`;

const MapMainColumn = styled.div`
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  pointer-events: none;

  @media (max-height: 700px) {
    gap: 5px;
  }
`;

const FloatingOverlayBackdrop = styled.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`;

const InventoryMobileBackdrop = styled.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    background: rgba(15, 23, 42, 0.24);
    z-index: 55;
  }
`;

const InventoryDrawerHost = styled.div`
  position: fixed;
  top: 60px;
  right: 12px;
  bottom: 12px;
  z-index: 56;
  display: flex;
  pointer-events: none;

  > * {
    pointer-events: auto;
    box-shadow: -10px 0 32px rgba(15, 23, 42, 0.14);
  }

  @media (max-width: 639px) {
    inset: 52px 0 0 0;
    z-index: 65;
  }
`;

const DrawerReopenChip = styled.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 12px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  max-width: 220px;

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
    color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

const ViewportToolbarRow = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`;

const OperationalFilterBar = styled.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(6px);
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: 0 1px 4px rgba(30, 36, 32, 0.05);
  padding: 2px 4px;
  max-width: 100%;

  @media (max-width: 1180px) {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const FilterChipBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid
    ${({ $active, $tone }) =>
      $active ? $tone || 'rgba(45, 106, 79, 0.44)' : 'transparent'};
  background: ${({ $active, $activeBg }) =>
    $active ? $activeBg || 'rgba(45, 106, 79, 0.09)' : 'transparent'};
  color: ${({ $active, $tone, theme }) =>
    $active ? $tone || theme.colors.textPrimary : theme.colors.textSecondary};
  opacity: ${({ $zero, $active }) => ($zero && !$active ? 0.46 : 1)};
  font-size: 0.7rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease, opacity 140ms ease;

  &:hover {
    opacity: 1;
    background: ${({ $active, $activeBg, theme }) =>
      $active ? $activeBg || 'rgba(45, 106, 79, 0.14)' : theme.colors.bgSurfaceHover};
    color: ${({ $tone, theme }) => $tone || theme.colors.textPrimary};
  }

  .f-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ $dot }) => $dot || '#2D6A4F'};
    flex-shrink: 0;
  }

  .f-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: ${({ $active }) => ($active ? 700 : 600)};
    color: ${({ $active, $tone, theme }) =>
      $active ? $tone || theme.colors.textPrimary : theme.colors.textSecondary};
    margin-left: 1px;
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  @media (max-width: 1180px) {
    padding: 0 5px;
    gap: 3px;
    font-size: 0.67rem;
  }
`;

const UnitMetaAlertsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`;

const UnitHighlightChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid ${({ $border }) => $border};
  background: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};
  font-size: 0.69rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 90ms ease, opacity 140ms ease;

  &:hover {
    transform: translateY(-1px);
  }

  strong {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
  }
`;

const ViewportControlPill = styled.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3px;
  background: ${({ theme }) => theme.colors.bgGlassHeavy};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  padding: 4px;
  max-width: 100%;

  @media (max-height: 700px) {
    padding: 3px;
    gap: 2px;
  }

  @media (max-width: 1180px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const SegmentedBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.borderStrong : 'transparent'};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.bgSurfaceSubtle : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.textPrimary : theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  @media (max-width: 1366px), (max-height: 700px) {
    height: 26px;
    padding: 0 8px;
    font-size: 0.71rem;
  }
`;

const MiddleWorkspace = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`;

const LeftRailToggleChip = styled.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 12px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-1px);
    border-color: ${({ theme }) => theme.colors.borderStrong};
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  .alert-pill {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.68rem;
    font-weight: 700;
    color: #991b1b;
    background: #fef2f2;
    border: 1px solid #fecaca;
    padding: 1px 6px;
    border-radius: 999px;
  }
`;

const LeftRailPanel = styled.aside`
  pointer-events: auto;
  width: 280px;
  max-height: 100%;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  @media (max-width: 1366px) {
    width: 256px;
  }

  @media (max-width: 1023px) {
    position: fixed;
    top: 60px;
    left: 10px;
    bottom: 10px;
    width: min(304px, calc(100vw - 20px));
    max-height: none;
    z-index: 60;
    box-shadow: 8px 0 28px rgba(15, 23, 42, 0.16);
  }

  @media (max-width: 767px) {
    top: 52px;
    left: 0;
    bottom: 0;
    width: min(320px, 88vw);
    border-radius: 0 12px 12px 0;
  }
`;

const RailSection = styled.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`;

const RailSectionHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;

  .sec-title {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    letter-spacing: -0.01em;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .sec-meta {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .sec-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`;

const KpiStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`;

const KpiColumn = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 7px;
  border-top: 2px solid ${({ $color }) => $color};

  .num {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.15rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    line-height: 1.15;
  }

  .lbl {
    font-size: 0.68rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 2px;
  }
`;

const TextActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  padding: 2px 4px;
  border-radius: 4px;
  color: ${({ theme }) => theme.colors.brandPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({ theme }) => theme.colors.brandPrimarySubtle};
  }
`;

const RailIconBtn = styled.button`
  width: 24px;
  height: 24px;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({ $danger, theme }) =>
    $danger ? theme.colors.status.CRITICAL : theme.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({ $danger, theme }) =>
      $danger ? 'rgba(200, 30, 30, 0.08)' : theme.colors.bgSurfaceHover};
    color: ${({ $danger, theme }) =>
      $danger ? theme.colors.status.CRITICAL : theme.colors.textPrimary};
  }
`;

const SectorRowList = styled.div`
  display: flex;
  flex-direction: column;
`;

const SectorListRow = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 10px;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  border-radius: 6px;
  background: ${({ $selected, theme }) =>
    $selected ? theme.colors.brandPrimarySubtle : 'transparent'};
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 6px;
    bottom: 6px;
    width: 2.5px;
    border-radius: 2px;
    background: ${({ $selected, theme }) =>
      $selected ? theme.colors.brandPrimary : 'transparent'};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({ $selected, theme }) =>
      $selected ? 'rgba(45, 106, 79, 0.13)' : theme.colors.bgSurfaceSubtle};
  }

  .s-info {
    min-width: 0;
  }

  .s-name {
    font-size: 0.8rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .s-code {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.68rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 1px;
  }

  .s-right {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }

  .s-count {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
    padding: 1px 6px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.05);
  }

  .s-controls {
    display: inline-flex;
    align-items: center;
    gap: 1px;
    opacity: 0.45;
    transition: opacity 150ms ease;
  }

  &:hover .s-controls,
  &:focus-within .s-controls {
    opacity: 1;
  }
`;

const AlertRow = styled.button`
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border: none;
  border-left: 2.5px solid
    ${({ $severity, theme }) =>
      $severity === 'CRITICAL'
        ? theme.colors.status.CRITICAL
        : theme.colors.status.WARNING};
  border-radius: 0 6px 6px 0;
  background: ${({ $severity }) =>
    $severity === 'CRITICAL'
      ? 'rgba(200, 30, 30, 0.05)'
      : 'rgba(180, 83, 9, 0.05)'};
  margin-bottom: 6px;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    background: ${({ $severity, $clickable }) =>
      !$clickable
        ? undefined
        : $severity === 'CRITICAL'
          ? 'rgba(200, 30, 30, 0.09)'
          : 'rgba(180, 83, 9, 0.09)'};
  }

  .a-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .a-tag {
    font-size: 0.66rem;
    font-weight: 700;
    color: ${({ $severity, theme }) =>
      $severity === 'CRITICAL'
        ? theme.colors.status.CRITICAL
        : theme.colors.status.WARNING};
    white-space: nowrap;
  }

  .a-msg {
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.38;
    margin-top: 2px;
  }

  .a-meta {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.66rem;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-top: 3px;
  }
`;

const EmptyNote = styled.p`
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.45;
`;

const DockShell = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`;

const DockToggleBtn = styled.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 14px;
  margin-bottom: -1px;
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textSecondary};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-bottom: ${({ $collapsed, theme }) =>
    $collapsed ? `1px solid ${theme.colors.borderSubtle}` : '1px solid transparent'};
  border-radius: 8px 8px 0 0;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .arrow {
    display: inline-flex;
    transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
    transform: rotate(${({ $collapsed }) => ($collapsed ? '180deg' : '0deg')});
  }

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const BottomMatrixDock = styled.footer`
  pointer-events: auto;
  align-self: stretch;
  background: ${({ theme }) => theme.colors.bgGlassHeavy};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  padding: ${({ $collapsed }) => ($collapsed ? '0 14px' : '10px 14px')};
  max-height: ${({ $collapsed }) => ($collapsed ? '0px' : '168px')};
  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  border-width: ${({ $collapsed }) => ($collapsed ? '0' : '1px')};
  visibility: ${({ $collapsed }) => ($collapsed ? 'hidden' : 'visible')};
  display: flex;
  align-items: center;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  transition: max-height 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    padding 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 180ms ease,
    visibility 220ms;

  @media (max-height: 700px) {
    padding: ${({ $collapsed }) => ($collapsed ? '0 10px' : '7px 10px')};
    max-height: ${({ $collapsed }) => ($collapsed ? '0px' : '128px')};
    gap: 8px;
  }
`;

const DockControlsBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-right: 14px;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  min-width: 204px;
  flex-shrink: 0;

  .dock-title {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    letter-spacing: -0.01em;
  }

  .dock-sub {
    font-size: 0.7rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .search-wrap {
    position: relative;
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .search-icon {
    position: absolute;
    left: 9px;
    pointer-events: none;
    display: inline-flex;
  }

  .dock-search {
    width: 100%;
    height: 32px;
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    border-radius: 7px;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.76rem;
    padding: 0 10px 0 30px;
    transition: border-color 140ms ease, background 140ms ease;

    &::placeholder {
      color: ${({ theme }) => theme.colors.textMuted};
    }

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.brandPrimary};
      background: ${({ theme }) => theme.colors.bgSurface};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }
  }
`;

const NodeKeycap = styled.button`
  min-width: 188px;
  flex-shrink: 0;
  padding: 9px 12px;
  background: ${({ $selected, $inact }) =>
    $selected ? '#F1F7F4' : $inact ? '#FFFDF5' : '#FFFFFF'};
  border: 1px solid
    ${({ $selected, $inact, theme }) =>
      $selected
        ? theme.colors.brandPrimary
        : $inact
          ? 'rgba(180, 83, 9, 0.45)'
          : theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.textPrimary};
  text-align: left;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  &:active {
    transform: translateY(0) scale(0.985);
  }

  .n-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-weight: 500;
  }

  .n-sector {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.68rem;
  }

  .n-host {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    letter-spacing: -0.01em;
    margin: 4px 0 2px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
  }

  .n-prn {
    display: inline-flex;
    align-items: center;
    color: ${({ $prnOk, theme }) =>
      $prnOk ? theme.colors.brandPrimary : theme.colors.status.CRITICAL};
    opacity: ${({ $prnOk }) => ($prnOk ? 0.72 : 1)};
  }

  .n-metrics {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 4px;
  }

  .n-activity {
    font-size: 0.7rem;
    font-weight: 600;
    margin-bottom: 6px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .n-bars {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
  }

  .bar-track {
    height: 3px;
    background: rgba(30, 36, 32, 0.08);
    border-radius: 2px;
    overflow: hidden;
    i {
      display: block;
      height: 100%;
      border-radius: 2px;
    }
  }
`;

const ConfirmBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const ConfirmCard = styled.div`
  width: 100%;
  max-width: 460px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 22px 24px;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: ${({ theme }) => theme.colors.textPrimary};

  h3 {
    font-size: 1.02rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  p {
    font-size: 0.84rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.5;
  }

  .modal-result {
    padding: 10px 12px;
    border-radius: 8px;
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #166534;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 6px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }
`;

const ModalPrimaryBtn = styled.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 7px;
  border: none;
  background: ${({ theme }) => theme.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.brandPrimaryHover};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ModalSecondaryBtn = styled.button`
  height: 36px;
  padding: 0 14px;
  border-radius: 7px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }
`;

const StageFallback = styled.div`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const HardwareAlertToast = styled.aside`
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1200;
  width: min(390px, calc(100vw - 24px));
  background: #ffffff;
  border: 1px solid rgba(30, 36, 32, 0.14);
  border-left: 4px solid ${({ $downgrade }) => ($downgrade ? '#B91C1C' : '#B45309')};
  border-radius: 12px;
  box-shadow: 0 18px 40px -12px rgba(15, 23, 42, 0.24);
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .toast-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .toast-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.02em;
    color: ${({ $downgrade }) => ($downgrade ? '#B91C1C' : '#B45309')};
  }

  .toast-host {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.74rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .toast-msg {
    font-size: 0.79rem;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .toast-actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 2px;
  }

  .toast-btn {
    border-radius: 8px;
    padding: 6px 11px;
    font-size: 0.76rem;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid rgba(30, 36, 32, 0.14);
    background: #f8faf9;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .toast-btn.primary {
    border-color: ${({ $downgrade }) => ($downgrade ? '#B91C1C' : '#2D6A4F')};
    background: ${({ $downgrade }) => ($downgrade ? '#B91C1C' : '#2D6A4F')};
    color: #ffffff;
  }
`;

const INACTIVITY_ALERT_SECONDS = 86400; // 24 horas

function getInactivityInfo(machine, nowMs) {
  if (!machine) return { isInactive24h: false, mode: null, seconds: 0 };
  const isOffline = machine.health_status === 'OFFLINE';
  const offSec = machine.last_seen_at
    ? Math.max(0, Math.floor((nowMs - new Date(machine.last_seen_at).getTime()) / 1000))
    : 0;
  const idleSec = Math.max(0, Math.floor(Number(machine.idle_seconds || 0)));

  if (isOffline && offSec >= INACTIVITY_ALERT_SECONDS) {
    return { isInactive24h: true, mode: 'OFFLINE', seconds: offSec };
  }
  if (!isOffline && idleSec >= INACTIVITY_ALERT_SECONDS) {
    return { isInactive24h: true, mode: 'IDLE', seconds: idleSec };
  }
  return { isInactive24h: false, mode: null, seconds: isOffline ? offSec : idleSec };
}

function formatShortDuration(totalSeconds) {
  const s = Math.max(0, Math.floor(Number(totalSeconds || 0)));
  if (s < 60) return `${s}s`;
  const mins = Math.floor(s / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ${mins % 60}m`;
  return `${Math.floor(hrs / 24)}d ${hrs % 24}h`;
}

const AUTH_TOKEN_KEY = 'rmm.authToken';

function readSavedToken() {
  try {
    return window.sessionStorage.getItem(AUTH_TOKEN_KEY) || null;
  } catch {
    return null;
  }
}

function saveSessionToken(token) {
  try {
    if (token) {
      window.sessionStorage.setItem(AUTH_TOKEN_KEY, token);
    } else {
      window.sessionStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {
    /* sessionStorage indisponível */
  }
}

export default function App() {
  // Cena isolada de homologacao: /?showcase=1&angle=iso|front|close
  const showcase = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('showcase') !== '1') return null;
    return { angle: params.get('angle') || 'iso' };
  }, []);

  if (showcase) {
    return (
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <Suspense fallback={<StageFallback>Carregando cena de homologação 3D...</StageFallback>}>
          <ModelShowcase angle={showcase.angle} />
        </Suspense>
      </ThemeProvider>
    );
  }

  return <DashboardApp />;
}

function DashboardApp() {
  const [auth, setAuth] = useState({ token: null, user: null, checking: true });
  const [sessionNotice, setSessionNotice] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [quickSearchQuery, setQuickSearchQuery] = useState('');
  const [quickSearchIndex, setQuickSearchIndex] = useState(0);
  const userMenuRef = useRef(null);
  const quickSearchInputRef = useRef(null);
  const [units, setUnits] = useState([]);
  const [selectedUnitId, setSelectedUnitId] = useState(1);
  const [allMachines, setAllMachines] = useState([]);
  const [activeModule, setActiveModule] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem('pulso_active_module');
      const allowed = ['ANALYTICS', 'NETWORK', 'MAP', 'MESSAGES', 'INVENTORY', 'MONITORING', 'SETTINGS'];
      return allowed.includes(saved) ? saved : 'ANALYTICS';
    } catch {
      return 'ANALYTICS';
    }
  });
  useEffect(() => {
    try {
      window.sessionStorage.setItem('pulso_active_module', activeModule);
    } catch {
      /* armazenamento indisponível */
    }
  }, [activeModule]);
  const [agentInfo, setAgentInfo] = useState(null);
  const [latestAuditEvent, setLatestAuditEvent] = useState(null);
  const [inboxTargetRequest, setInboxTargetRequest] = useState(null);
  const [latestMessageEvent, setLatestMessageEvent] = useState(null);
  const [latestAckEvent, setLatestAckEvent] = useState(null);
  const [latestDeliveredEvent, setLatestDeliveredEvent] = useState(null);
  const [latestTaskEvent, setLatestTaskEvent] = useState(null);
  const [selectedMachineId, setSelectedMachineId] = useState(null);
  const [selectedSectorId, setSelectedSectorId] = useState(null);
  const [diagnostics, setDiagnostics] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [taskCatalog, setTaskCatalog] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [socketConnected, setSocketConnected] = useState(false);
  const [cameraMode, setCameraMode] = useState('ISO');
  const [activeFloor, setActiveFloor] = useState('ALL');
  const [fpEntryNonce, setFpEntryNonce] = useState(0);
  const cameraModeRef = useRef(cameraMode);
  cameraModeRef.current = cameraMode;
  const [qualityMode, setQualityMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem('rmm.twinQuality');
      if (saved === 'FAST' || saved === 'BALANCED' || saved === 'HIGH') return saved;
      // Auto-detecção segura: máquinas modestas (<= 4 núcleos) iniciam em Equilibrado
      const cores = Number(window.navigator?.hardwareConcurrency || 8);
      if (cores <= 2) return 'FAST';
      return cores <= 4 ? 'BALANCED' : 'HIGH';
    } catch {
      return 'BALANCED';
    }
  });
  const [mapLabelMode, setMapLabelMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem('pulso_rmm_map_label_mode');
      return saved === 'HOST' ? 'HOST' : 'USER';
    } catch {
      return 'USER';
    }
  });
  const handleSetMapLabelMode = useCallback((mode) => {
    const next = mode === 'HOST' ? 'HOST' : 'USER';
    setMapLabelMode(next);
    try {
      window.localStorage.setItem('pulso_rmm_map_label_mode', next);
    } catch {
      // ignore
    }
  }, []);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [drawerTabRequest, setDrawerTabRequest] = useState(null);
  const [policySyncNonce, setPolicySyncNonce] = useState(0);
  const [remoteSyncNonce, setRemoteSyncNonce] = useState(0);
  const [networkDevices, setNetworkDevices] = useState([]);
  const [networkAlerts, setNetworkAlerts] = useState([]);
  const [networkSyncNonce, setNetworkSyncNonce] = useState(0);
  const [energySyncNonce, setEnergySyncNonce] = useState(0);
  const [powerSyncNonce, setPowerSyncNonce] = useState(0);
  const [softwareSyncNonce, setSoftwareSyncNonce] = useState(0);
  const [hardwareSyncNonce, setHardwareSyncNonce] = useState(0);
  const [inventoryInitialTab, setInventoryInitialTab] = useState(null);
  const [monitoringInitialTab, setMonitoringInitialTab] = useState(null);
  const [inventoryFilterRequest, setInventoryFilterRequest] = useState(null);
  const [inventoryInspectId, setInventoryInspectId] = useState(null);
  const [inventoryDiagnostics, setInventoryDiagnostics] = useState(null);
  const [inventoryChatMessages, setInventoryChatMessages] = useState([]);
  const invDiagReqIdRef = useRef(0);
  const [hardwareChangeToast, setHardwareChangeToast] = useState(null);
  const [hardwareChangesSnapshot, setHardwareChangesSnapshot] = useState({ latestId: 0, ids: [] });
  const [healthThresholds, setHealthThresholds] = useState(null);
  const [energyInitialSubTab, setEnergyInitialSubTab] = useState('TARIFF');
  const [energyByUnit, setEnergyByUnit] = useState({});
  const [latestDiscoveryEvent, setLatestDiscoveryEvent] = useState(null);
  const [selectedNetworkDeviceId, setSelectedNetworkDeviceId] = useState(null);
  const [settingsInitialSection, setSettingsInitialSection] = useState(null);
  const [policyTargetMachine, setPolicyTargetMachine] = useState(null);
  const [auditTargetRequest, setAuditTargetRequest] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(() => {
    try {
      return window.innerWidth > 1023;
    } catch {
      return true;
    }
  });
  const [topControlsCollapsed, setTopControlsCollapsed] = useState(() => {
    try {
      const saved = window.localStorage.getItem('rmm.topControlsCollapsed');
      if (saved === '0' || saved === '1') return saved === '1';
      return window.innerWidth <= 767;
    } catch {
      return false;
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [dockCollapsed, setDockCollapsed] = useState(() => {
    try {
      const saved = window.localStorage.getItem('rmm.dockCollapsed');
      if (saved === '0' || saved === '1') return saved === '1';
      return window.innerWidth <= 1023 || window.innerHeight <= 640;
    } catch {
      return false;
    }
  });
  const [leftRailCollapsed, setLeftRailCollapsed] = useState(() => {
    try {
      const saved = window.localStorage.getItem('rmm.leftRailCollapsed');
      if (saved === '0' || saved === '1') return saved === '1';
      return window.innerWidth <= 1366;
    } catch {
      return false;
    }
  });

  const selectedUnitIdRef = useRef(selectedUnitId);
  const selectedMachineIdRef = useRef(selectedMachineId);
  const diagnosticsMachineIdRef = useRef(null);
  const authRoleRef = useRef(auth.user?.role || null);

  useEffect(() => {
    authRoleRef.current = auth.user?.role || null;
  }, [auth.user?.role]);

  useEffect(() => {
    selectedUnitIdRef.current = selectedUnitId;
  }, [selectedUnitId]);

  useEffect(() => {
    selectedMachineIdRef.current = selectedMachineId;
  }, [selectedMachineId]);

  useEffect(() => {
    diagnosticsMachineIdRef.current = diagnostics?.machine?.id ? Number(diagnostics.machine.id) : null;
  }, [diagnostics?.machine?.id]);

  const [neighborhoodFilter, setNeighborhoodFilter] = useState(() => {
    try {
      return window.localStorage.getItem('rmm.neighborhoodFilter') || 'ALL';
    } catch {
      return 'ALL';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('rmm.neighborhoodFilter', neighborhoodFilter || 'ALL');
    } catch {
      /* armazenamento indisponível */
    }
  }, [neighborhoodFilter]);

  useEffect(() => {
    try {
      window.localStorage.setItem('rmm.dockCollapsed', dockCollapsed ? '1' : '0');
    } catch {
      /* armazenamento indisponível: mantém apenas em memória */
    }
  }, [dockCollapsed]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'rmm.topControlsCollapsed',
        topControlsCollapsed ? '1' : '0'
      );
    } catch {
      /* armazenamento indisponível */
    }
  }, [topControlsCollapsed]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'rmm.leftRailCollapsed',
        leftRailCollapsed ? '1' : '0'
      );
    } catch {
      /* armazenamento indisponível */
    }
  }, [leftRailCollapsed]);

  const [nowTimestamp, setNowTimestamp] = useState(Date.now());
  const [mapClockMs, setMapClockMs] = useState(() => Date.now());
  const [sceneLayers, setSceneLayers] = useState({
    furniture: true,
    labels: true,
  });
  const [managerModal, setManagerModal] = useState({
    isOpen: false,
    mode: 'CREATE_UNIT',
    targetSector: null,
  });

  const handleLogout = useCallback((notice = '') => {
    const currentToken = readSavedToken();
    if (currentToken) {
      rmmApi.logout(currentToken);
    }
    saveSessionToken(null);
    setAuth({ token: null, user: null, checking: false });
    setSocketConnected(false);
    setUnits([]);
    setAllMachines([]);
    setActiveModule('ANALYTICS');
    try {
      window.sessionStorage.removeItem('pulso_active_module');
    } catch {
      /* armazenamento indisponível */
    }
    setDiagnostics(null);
    setChatMessages([]);
    setAlerts([]);
    setSessionNotice(notice);
  }, []);

  const handleDownloadAgent = useCallback(async () => {
    if (!auth.token) return;
    try {
      await rmmApi.downloadAgentInstaller(auth.token);
    } catch (err) {
      if (err?.status === 401) {
        handleLogout('Sua sessão expirou. Faça login novamente.');
      }
    }
  }, [auth.token, handleLogout]);

  const handleLoginSubmit = useCallback(async (email, password) => {
    const res = await rmmApi.login(email, password);
    saveSessionToken(res.token);
    setSessionNotice('');
    setActiveModule('ANALYTICS');
    try {
      window.sessionStorage.setItem('pulso_active_module', 'ANALYTICS');
    } catch {
      /* armazenamento indisponível */
    }
    setAuth({ token: res.token, user: res.user, checking: false });
    return res;
  }, []);

  // Restaura sessão válida a partir de sessionStorage via GET /api/auth/me
  useEffect(() => {
    const saved = readSavedToken();
    if (!saved) {
      setAuth({ token: null, user: null, checking: false });
      return;
    }
    rmmApi
      .getMe(saved)
      .then((res) => {
        setAuth({ token: saved, user: res.user, checking: false });
      })
      .catch(() => {
        saveSessionToken(null);
        setAuth({ token: null, user: null, checking: false });
      });
  }, []);

  const canManageStructure =
    auth.user?.role === 'ADMIN_N2' || auth.user?.role === 'TECH_N1';

  const openManagerModal = (mode, targetSector = null) => {
    setManagerModal({ isOpen: true, mode, targetSector });
  };

  const closeManagerModal = () => {
    setManagerModal((prev) => ({ ...prev, isOpen: false }));
  };

  useEffect(() => {
    const timer = setInterval(() => setNowTimestamp(Date.now()), 1000);
    const mapTimer = setInterval(() => setMapClockMs(Date.now()), 30000);
    return () => {
      clearInterval(timer);
      clearInterval(mapTimer);
    };
  }, []);

  const toggleLayer = (key) => {
    setSceneLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const unitsRefreshTimerRef = useRef(null);
  const diagReqIdRef = useRef(0);
  const lastHeavySyncAtRef = useRef(0);

  const scheduleUnitsRefresh = useCallback((token) => {
    if (!token) return;
    if (unitsRefreshTimerRef.current) clearTimeout(unitsRefreshTimerRef.current);
    unitsRefreshTimerRef.current = setTimeout(() => {
      unitsRefreshTimerRef.current = null;
      rmmApi.getUnits(token).then((uRes) => setUnits(uRes.units || [])).catch(() => {});
    }, 2500);
  }, []);

  const loadAllData = useCallback(async (token, unitId, machineId, { forceHeavy = false } = {}) => {
    try {
      const shouldHeavy = forceHeavy || Date.now() - lastHeavySyncAtRef.current >= 60000;
      const [unitsRes, machinesRes, catalogRes, alertsRes, netDevRes, energyRes, thresholdsRes, hwChangesRes] = await Promise.all([
        rmmApi.getUnits(token),
        rmmApi.getMachines(token),
        shouldHeavy ? rmmApi.getTaskCatalog(token) : Promise.resolve(null),
        rmmApi.getAlerts(token),
        rmmApi.getNetworkDevices(token).catch(() => ({ devices: [], open_alerts: [] })),
        shouldHeavy ? rmmApi.getEnergyOverview(token, { days: 30 }).catch(() => null) : Promise.resolve(null),
        shouldHeavy ? rmmApi.getHealthThresholds(token).catch(() => null) : Promise.resolve(null),
        authRoleRef.current === 'ADMIN_N2'
          ? rmmApi.getInventoryChanges(token, { category: 'HARDWARE', limit: 200 }).catch(() => null)
          : Promise.resolve(null),
      ]);
      if (shouldHeavy) {
        lastHeavySyncAtRef.current = Date.now();
      }
      const loadedAll = machinesRes.machines || [];
      setUnits(unitsRes.units || []);
      setAllMachines(loadedAll);
      if (catalogRes?.tasks) setTaskCatalog(catalogRes.tasks);
      setAlerts(alertsRes.alerts || []);
      setNetworkDevices(netDevRes.devices || []);
      setNetworkAlerts(netDevRes.open_alerts || []);
      if (hwChangesRes) {
        const hwIds = (hwChangesRes.changes || [])
          .map((c) => Number(c.id || 0))
          .filter((id) => id > 0);
        const latestId = Math.max(
          Number(hwChangesRes.latest_hardware_change_id || 0),
          hwIds.length > 0 ? Math.max(...hwIds) : 0
        );
        setHardwareChangesSnapshot({ latestId, ids: hwIds });
      }
      if (thresholdsRes?.thresholds) {
        setHealthThresholds(thresholdsRes.thresholds);
      }
      if (energyRes?.by_unit) {
        const eMap = {};
        for (const u of energyRes.by_unit) eMap[Number(u.unit_id)] = u;
        setEnergyByUnit(eMap);
      }
    } catch (err) {
      if (err?.status === 401) {
        handleLogout('Sua sessão expirou. Faça login novamente.');
        return;
      }
      throw err;
    }
  }, [handleLogout]);

  useEffect(() => {
    if (!auth.token) return;
    rmmApi
      .getAgentVersionInfo()
      .then((info) => setAgentInfo(info))
      .catch(() => {});
  }, [auth.token]);

  useEffect(() => {
    if (!auth.token) return undefined;
    const token = auth.token;

    const activeSocket = connectDashboardSocket(token, {
      onConnect: () => setSocketConnected(true),
      onDisconnect: () => setSocketConnected(false),
      onMachineUpdated: (updatedMachine) => {
        const currentUnitId = Number(selectedUnitIdRef.current);
        const machineUnitId = Number(updatedMachine.unit_id);
        const isForCurrentUnit = currentUnitId > 0 && machineUnitId === currentUnitId;

        setAllMachines((prev) => {
          const exists = prev.some((m) => m.id === updatedMachine.id);
          if (exists) {
            return prev.map((m) =>
              m.id === updatedMachine.id ? updatedMachine : m
            );
          }
          return [...prev, updatedMachine];
        });

        if (Number(updatedMachine.is_revoked) === 1 && Number(selectedMachineIdRef.current) === Number(updatedMachine.id)) {
          setSelectedMachineId(null);
          setDrawerOpen(false);
        }

        setDiagnostics((prev) => {
          if (!prev || !prev.machine) return prev;
          if (prev.machine.id === updatedMachine.id) {
            if (!isForCurrentUnit || Number(updatedMachine.is_revoked) === 1) {
              return null;
            }
            return { ...prev, machine: updatedMachine };
          }
          return prev;
        });

        scheduleUnitsRefresh(token);
      },
      onMachineDeleted: ({ id }) => {
        setAllMachines((prev) => prev.filter((m) => m.id !== Number(id)));
        setDiagnostics((prev) => (prev?.machine?.id === Number(id) ? null : prev));
        scheduleUnitsRefresh(token);
      },
      onMachineSoftwareUpdated: (ev) => {
        setSoftwareSyncNonce((n) => n + 1);
        if (ev?.machine_id) {
          const mid = Number(ev.machine_id);
          setAllMachines((prev) =>
            prev.map((m) =>
              Number(m.id) === mid
                ? {
                    ...m,
                    software_count:
                      typeof ev.software_count === 'number' ? ev.software_count : m.software_count,
                    software_updated_at: ev.software_updated_at || m.software_updated_at,
                  }
                : m
            )
          );
          setDiagnostics((prev) =>
            prev?.machine && Number(prev.machine.id) === mid
              ? {
                  ...prev,
                  machine: {
                    ...prev.machine,
                    software_count:
                      typeof ev.software_count === 'number'
                        ? ev.software_count
                        : prev.machine.software_count,
                    software_updated_at: ev.software_updated_at || prev.machine.software_updated_at,
                  },
                }
              : prev
          );
        }
      },
      onAlertTriggered: (newAlert) => {
        setAlerts((prev) => [newAlert, ...prev.filter((a) => Number(a.id) !== Number(newAlert.id)).slice(0, 199)]);
      },
      onAlertResolved: (payload) => {
        const resolved = payload?.alert;
        if (!resolved || !resolved.id) return;
        setAlerts((prev) => {
          const exists = prev.some((a) => Number(a.id) === Number(resolved.id));
          if (exists) {
            return prev.map((a) => (Number(a.id) === Number(resolved.id) ? { ...a, ...resolved } : a));
          }
          return [resolved, ...prev].slice(0, 200);
        });
      },
      onTaskUpdated: (updatedTask) => {
        if (updatedTask) {
          setLatestTaskEvent({ event: updatedTask, nonce: Date.now() });
        }
        const currentSelectedMachineId = selectedMachineIdRef.current;
        if (updatedTask && updatedTask.machine_id) {
          setDiagnostics((prev) => {
            if (!prev || Number(prev.machine?.id) !== Number(updatedTask.machine_id)) {
              return prev;
            }
            const prevTasks = prev.tasks || [];
            const exists = prevTasks.some((t) => t.task_id === updatedTask.task_id);
            const nextTasks = exists
              ? prevTasks.map((t) => (t.task_id === updatedTask.task_id ? updatedTask : t))
              : [updatedTask, ...prevTasks];
            return { ...prev, tasks: nextTasks };
          });
        }
        if (
          updatedTask?.machine_id &&
          Number(updatedTask.machine_id) === Number(currentSelectedMachineId)
        ) {
          rmmApi
            .getMachineDiagnostics(token, updatedTask.machine_id)
            .then((diagRes) => {
              if (Number(selectedMachineIdRef.current) === Number(updatedTask.machine_id)) {
                setDiagnostics(diagRes);
              }
            })
            .catch(() => {});
        }
      },
      onAgentMessage: (newMsg) => {
        if (!newMsg || !newMsg.machine_id) return;
        const msgMachineId = Number(newMsg.machine_id);
        setLatestMessageEvent({ event: newMsg, nonce: Date.now() });
        setAllMachines((prev) =>
          prev.map((m) => {
            if (Number(m.id) !== msgMachineId) return m;
            if (newMsg.direction === 'CLIENT_TO_SERVER') {
              return {
                ...m,
                pending_messages_count: Math.max(0, Number(m.pending_messages_count || 0)) + 1,
                last_client_message_at: newMsg.created_at || new Date().toISOString(),
                last_client_message_id: newMsg.id || m.last_client_message_id || null,
              };
            }
            if (newMsg.direction === 'SERVER_TO_CLIENT') {
              return {
                ...m,
                pending_messages_count: 0,
              };
            }
            return m;
          })
        );
        setDiagnostics((prev) => {
          if (!prev?.machine || Number(prev.machine.id) !== msgMachineId) return prev;
          if (newMsg.direction === 'CLIENT_TO_SERVER') {
            return {
              ...prev,
              machine: {
                ...prev.machine,
                pending_messages_count: Math.max(0, Number(prev.machine.pending_messages_count || 0)) + 1,
                last_client_message_at: newMsg.created_at || new Date().toISOString(),
                last_client_message_id: newMsg.id || prev.machine.last_client_message_id || null,
              },
            };
          }
          if (newMsg.direction === 'SERVER_TO_CLIENT') {
            return {
              ...prev,
              machine: {
                ...prev.machine,
                pending_messages_count: 0,
              },
            };
          }
          return prev;
        });
        rmmApi.getUnits(token).then((uRes) => setUnits(uRes.units || [])).catch(() => {});

        const currentId = Number(selectedMachineIdRef.current || diagnosticsMachineIdRef.current || 0);
        if (!currentId || msgMachineId !== currentId) {
          return;
        }
        setChatMessages((prev) => {
          if (newMsg.id !== undefined && prev.some((m) => m.id === newMsg.id)) {
            return prev;
          }
          return [...prev, newMsg];
        });
      },
      onAgentMessagesAck: (ackPayload) => {
        if (!ackPayload || !ackPayload.machine_id) return;
        const ackMachineId = Number(ackPayload.machine_id);
        setLatestAckEvent({ event: ackPayload, nonce: Date.now() });
        setAllMachines((prev) =>
          prev.map((m) =>
            Number(m.id) === ackMachineId ? { ...m, pending_messages_count: 0 } : m
          )
        );
        setDiagnostics((prev) =>
          prev?.machine && Number(prev.machine.id) === ackMachineId
            ? { ...prev, machine: { ...prev.machine, pending_messages_count: 0 } }
            : prev
        );
        rmmApi.getUnits(token).then((uRes) => setUnits(uRes.units || [])).catch(() => {});
      },
      onAgentMessagesDelivered: (deliveredPayload) => {
        if (!deliveredPayload || !deliveredPayload.machine_id) return;
        const deliveredMachineId = Number(deliveredPayload.machine_id);
        setLatestDeliveredEvent({ event: deliveredPayload, nonce: Date.now() });
        if (
          Number(selectedMachineIdRef.current) === deliveredMachineId &&
          Array.isArray(deliveredPayload.message_ids)
        ) {
          const idSet = new Set(deliveredPayload.message_ids.map((x) => Number(x)));
          setChatMessages((prev) =>
            prev.map((m) => (idSet.has(Number(m.id)) ? { ...m, delivered_to_agent: 1 } : m))
          );
        }
      },
      onUnitsUpdated: (payload) => {
        if (Array.isArray(payload?.units)) {
          setUnits(payload.units);
        }
      },
      onAuditCreated: (auditEntry) => {
        if (auditEntry && auditEntry.id) {
          setLatestAuditEvent(auditEntry);
        }
      },
      onPoliciesUpdated: () => {
        setPolicySyncNonce((n) => n + 1);
      },
      onPolicyMachineSynced: () => {
        setPolicySyncNonce((n) => n + 1);
      },
      onRemoteConfigUpdated: () => {
        setRemoteSyncNonce((n) => n + 1);
      },
      onRemoteSessionUpdated: () => {
        setRemoteSyncNonce((n) => n + 1);
      },
      onRemoteMachineUpdated: () => {
        setRemoteSyncNonce((n) => n + 1);
      },
      onNetworkDeviceUpdated: (payload) => {
        setNetworkSyncNonce((n) => n + 1);
        if (payload?.action === 'deleted' && payload.device_id) {
          setNetworkDevices((prev) =>
            prev.filter((d) => Number(d.id) !== Number(payload.device_id))
          );
          return;
        }
        if (payload?.device) {
          setNetworkDevices((prev) => {
            const exists = prev.some((d) => Number(d.id) === Number(payload.device.id));
            if (exists) {
              return prev.map((d) =>
                Number(d.id) === Number(payload.device.id) ? payload.device : d
              );
            }
            return [payload.device, ...prev];
          });
        }
      },
      onNetworkDiscoveryCompleted: (payload) => {
        setLatestDiscoveryEvent({ ...payload, nonce: Date.now() });
      },
      onNetworkAlert: (payload) => {
        setNetworkSyncNonce((n) => n + 1);
        if (!payload?.alert) return;
        setNetworkAlerts((prev) => {
          const id = Number(payload.alert.id);
          const exists = prev.some((a) => Number(a.id) === id);
          if (exists) {
            return prev.map((a) =>
              Number(a.id) === id
                ? {
                    ...a,
                    ...payload.alert,
                    status: payload.action === 'resolved' ? 'RESOLVED' : payload.alert.status,
                  }
                : a
            );
          }
          return [
            payload.action === 'resolved'
              ? { ...payload.alert, status: 'RESOLVED' }
              : payload.alert,
            ...prev,
          ];
        });
      },
      onNetworkProbeUpdated: () => {
        setNetworkSyncNonce((n) => n + 1);
      },
      onNetworkPrintUpdated: () => {
        setNetworkSyncNonce((n) => n + 1);
      },
      onEnergyUpdated: () => {
        setEnergySyncNonce((n) => n + 1);
        rmmApi
          .getEnergyOverview(token, { days: 30 })
          .then((res) => {
            if (res?.by_unit) {
              const eMap = {};
              for (const u of res.by_unit) eMap[Number(u.unit_id)] = u;
              setEnergyByUnit(eMap);
            }
          })
          .catch(() => {});
      },
      onPowerSchedulesUpdated: () => {
        setPowerSyncNonce((n) => n + 1);
      },
      onHealthThresholdsUpdated: (savedThresholds) => {
        if (savedThresholds) setHealthThresholds(savedThresholds);
        rmmApi.getUnits(token).then((uRes) => setUnits(uRes.units || [])).catch(() => {});
        rmmApi.getMachines(token).then((mRes) => setAllMachines(mRes.machines || [])).catch(() => {});
      },
      onHardwareChanged: (ev) => {
        setHardwareSyncNonce((n) => n + 1);
        const evIds = Array.isArray(ev?.changes)
          ? ev.changes.map((c) => Number(c.id || 0)).filter((id) => id > 0)
          : [];
        if (evIds.length > 0) {
          setHardwareChangesSnapshot((prev) => {
            const merged = Array.from(new Set([...evIds, ...(prev.ids || [])])).slice(0, 200);
            const nextLatest = Math.max(Number(prev.latestId || 0), ...evIds);
            return { latestId: nextLatest, ids: merged };
          });
        }
        if (authRoleRef.current === 'ADMIN_N2' && ev) {
          setHardwareChangeToast(ev);
        }
      },
    });

    return () => {
      if (unitsRefreshTimerRef.current) {
        clearTimeout(unitsRefreshTimerRef.current);
        unitsRefreshTimerRef.current = null;
      }
      activeSocket.close();
    };
  }, [auth.token, scheduleUnitsRefresh]);

  useEffect(() => {
    if (!auth.token) return;
    lastHeavySyncAtRef.current = 0;
    loadAllData(auth.token, selectedUnitIdRef.current, selectedMachineIdRef.current, { forceHeavy: true }).catch(() => {});
    const syncTimer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      loadAllData(auth.token, selectedUnitIdRef.current, selectedMachineIdRef.current).catch(() => {});
    }, 30000);
    return () => clearInterval(syncTimer);
  }, [auth.token, loadAllData]);

  useEffect(() => {
    if (units.length > 0 && !units.some((u) => u.id === Number(selectedUnitId))) {
      setSelectedUnitId(units[0].id);
      setSelectedSectorId(null);
      setSelectedMachineId(null);
      setDiagnostics(null);
    }
  }, [units, selectedUnitId]);

  const activeMachines = useMemo(
    () => allMachines.filter((m) => !Number(m.is_revoked)),
    [allMachines]
  );

  const machines = useMemo(
    () => activeMachines.filter((m) => Number(m.unit_id) === Number(selectedUnitId)),
    [activeMachines, selectedUnitId]
  );

  const unitNetworkDevices = useMemo(
    () => networkDevices.filter((d) => Number(d.unit_id) === Number(selectedUnitId)),
    [networkDevices, selectedUnitId]
  );

  const activeUnit =
    units.find((u) => u.id === Number(selectedUnitId)) || units[0];
  const unitFloors = useMemo(
    () => getUnitFloors(activeUnit?.sectors || []),
    [activeUnit?.sectors]
  );
  const isMultiFloorUnit = unitFloors.length > 1;
  const activeUnitRef = useRef(activeUnit);
  activeUnitRef.current = activeUnit;

  // Ao trocar de unidade, exibe "Prédio Completo (ALL)" em prédios 2+ andares ou "1" em unidades térreas
  useEffect(() => {
    setActiveFloor(unitFloors.length > 1 ? 'ALL' : unitFloors[0] || 1);
  }, [activeUnit?.id, unitFloors.length]);

  const syncFloorForMachine = useCallback((machine) => {
    if (!machine?.sector_id) return;
    const secs = activeUnitRef.current?.sectors || [];
    if (getUnitFloors(secs).length <= 1) return;
    const sec = secs.find((s) => Number(s.id) === Number(machine.sector_id));
    if (sec) {
      setActiveFloor(getSectorFloorLevel(sec));
    }
  }, []);

  const selectedMachine =
    machines.find((m) => m.id === Number(selectedMachineId)) || machines[0] || null;
  const selectedSector = useMemo(
    () => (activeUnit?.sectors || []).find((s) => s.id === Number(selectedSectorId)) || null,
    [activeUnit, selectedSectorId]
  );

  // Troca instantânea no Inspetor Lateral sem disparar recarga global da frota
  useEffect(() => {
    const targetId = selectedMachine?.id ? Number(selectedMachine.id) : null;
    if (!auth.token || !targetId) {
      setDiagnostics(null);
      setChatMessages([]);
      return;
    }

    // Resposta visual imediata (0 ms) com os metadados já carregados na memória da unidade
    setDiagnostics((prev) => {
      if (prev?.machine && Number(prev.machine.id) === targetId) return prev;
      setChatMessages([]);
      return {
        machine: selectedMachine,
        telemetry: [],
        alerts: [],
        tasks: [],
      };
    });

    const reqId = ++diagReqIdRef.current;
    Promise.all([
      rmmApi.getMachineDiagnostics(auth.token, targetId),
      rmmApi.getMachineMessages(auth.token, targetId).catch(() => ({ messages: [] })),
    ])
      .then(([diagRes, msgRes]) => {
        if (diagReqIdRef.current !== reqId) return;
        setDiagnostics(diagRes);
        setChatMessages(msgRes.messages || []);
      })
      .catch(() => {});
  }, [auth.token, selectedMachine?.id]);

  const seenAlertsStorageKey = auth.user?.id
    ? `rmm.seenAlertKeys.${auth.user.id}`
    : 'rmm.seenAlertKeys.anon';

  const [seenAlertKeys, setSeenAlertKeys] = useState([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(seenAlertsStorageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      setSeenAlertKeys(Array.isArray(parsed) ? parsed : []);
    } catch {
      setSeenAlertKeys([]);
    }
  }, [seenAlertsStorageKey]);

  const openAlertKeys = useMemo(() => {
    const keys = [];
    for (const a of alerts) {
      if (a.status !== 'RESOLVED') {
        keys.push(`alert:${a.id || a.incident_key}`);
      }
    }
    for (const na of networkAlerts) {
      if (na.status !== 'RESOLVED') {
        keys.push(`net:${na.id}`);
      }
    }
    for (const m of allMachines) {
      const info = getInactivityInfo(m, nowTimestamp);
      if (!info.isInactive24h) continue;
      const persisted = alerts.some(
        (a) =>
          Number(a.machine_id) === Number(m.id) &&
          a.metric_name === 'INACTIVITY_24H' &&
          a.status !== 'RESOLVED'
      );
      if (!persisted) {
        keys.push(`inact:${m.id}:${info.mode || 'IDLE'}`);
      }
    }
    return keys;
  }, [alerts, networkAlerts, allMachines, nowTimestamp]);

  const seenAlertKeysSet = useMemo(() => new Set(seenAlertKeys), [seenAlertKeys]);

  const globalOpenAlertsCount = useMemo(
    () => openAlertKeys.filter((k) => !seenAlertKeysSet.has(k)).length,
    [openAlertKeys, seenAlertKeysSet]
  );

  const handleMarkAlertsSeen = useCallback(() => {
    if (openAlertKeys.length === 0) return;
    setSeenAlertKeys((prev) => {
      const prevSet = new Set(prev);
      let changed = false;
      for (const k of openAlertKeys) {
        if (!prevSet.has(k)) {
          prevSet.add(k);
          changed = true;
        }
      }
      if (!changed) return prev;
      const next = Array.from(prevSet).slice(-400);
      try {
        window.localStorage.setItem(seenAlertsStorageKey, JSON.stringify(next));
      } catch {
        /* armazenamento indisponível */
      }
      return next;
    });
  }, [openAlertKeys, seenAlertsStorageKey]);

  const globalPendingMessagesCount = useMemo(
    () =>
      allMachines.reduce(
        (acc, m) => acc + Math.max(0, Number(m.pending_messages_count || 0)),
        0
      ),
    [allMachines]
  );

  const seenHwChangeStorageKey = auth.user?.id
    ? `rmm.seenHwChangeId.${auth.user.id}`
    : 'rmm.seenHwChangeId.anon';

  const [seenHwChangeId, setSeenHwChangeId] = useState(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(seenHwChangeStorageKey);
      if (raw === null) {
        setSeenHwChangeId(null);
      } else {
        const parsed = Number(raw);
        setSeenHwChangeId(Number.isFinite(parsed) && parsed >= 0 ? parsed : 0);
      }
    } catch {
      setSeenHwChangeId(0);
    }
  }, [seenHwChangeStorageKey]);

  useEffect(() => {
    if (seenHwChangeId !== null) return;
    if (!hardwareChangesSnapshot || hardwareChangesSnapshot.latestId === undefined) return;
    if (auth.user?.role !== 'ADMIN_N2') return;
    const baseline = Number(hardwareChangesSnapshot.latestId || 0);
    if (baseline === 0 && (hardwareChangesSnapshot.ids || []).length === 0) return;
    setSeenHwChangeId(baseline);
    try {
      window.localStorage.setItem(seenHwChangeStorageKey, String(baseline));
    } catch {
      /* armazenamento indisponível */
    }
  }, [seenHwChangeId, hardwareChangesSnapshot, seenHwChangeStorageKey, auth.user?.role]);

  const unseenHardwareChangesCount = useMemo(() => {
    if (auth.user?.role !== 'ADMIN_N2') return 0;
    if (seenHwChangeId === null) return 0;
    const ids = hardwareChangesSnapshot.ids || [];
    if (ids.length === 0) {
      return Number(hardwareChangesSnapshot.latestId || 0) > seenHwChangeId ? 1 : 0;
    }
    return ids.filter((id) => Number(id) > Number(seenHwChangeId)).length;
  }, [auth.user?.role, seenHwChangeId, hardwareChangesSnapshot]);

  const handleMarkHardwareChangesSeen = useCallback(
    (latestId = 0) => {
      if (auth.user?.role !== 'ADMIN_N2') return;
      const target = Math.max(
        Number(seenHwChangeId || 0),
        Number(latestId || 0),
        Number(hardwareChangesSnapshot.latestId || 0)
      );
      if (seenHwChangeId !== null && target <= seenHwChangeId) return;
      setSeenHwChangeId(target);
      try {
        window.localStorage.setItem(seenHwChangeStorageKey, String(target));
      } catch {
        /* armazenamento indisponível */
      }
    },
    [auth.user?.role, seenHwChangeId, hardwareChangesSnapshot.latestId, seenHwChangeStorageKey]
  );

  useEffect(() => {
    document.title =
      globalPendingMessagesCount > 0
        ? `(${globalPendingMessagesCount}) Pulso RMM — Prefeitura do Ipojuca`
        : 'Pulso RMM — Prefeitura do Ipojuca';
  }, [globalPendingMessagesCount]);

  const minuteBucketMs = mapClockMs;

  const unitOperationalSummary = useMemo(
    () => computeUnitOperationalSummary(machines, minuteBucketMs),
    [machines, minuteBucketMs]
  );

  const filteredMachines = useMemo(() => {
    let list = machines;
    if (statusFilter !== 'ALL') {
      list = list.filter((m) => matchesOperationalFilter(m, statusFilter, minuteBucketMs));
    }
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      (m) =>
        String(m.hostname || '').toLowerCase().includes(q) ||
        String(m.logged_user || '').toLowerCase().includes(q) ||
        fixTextEncoding(String(m.logged_user_display || '')).toLowerCase().includes(q) ||
        String(m.ip_address || '').toLowerCase().includes(q) ||
        String(m.sector_name || '').toLowerCase().includes(q)
    );
  }, [machines, statusFilter, minuteBucketMs, searchQuery]);

  const totalSummary = units.reduce(
    (acc, u) => ({
      total: acc.total + (u.summary?.total || 0),
      NORMAL: acc.NORMAL + (u.summary?.NORMAL || 0),
      WARNING: acc.WARNING + (u.summary?.WARNING || 0),
      CRITICAL: acc.CRITICAL + (u.summary?.CRITICAL || 0),
      OFFLINE: acc.OFFLINE + (u.summary?.OFFLINE || 0),
    }),
    { total: 0, NORMAL: 0, WARNING: 0, CRITICAL: 0, OFFLINE: 0 }
  );

  async function handleDispatchTask(payload) {
    const res = await rmmApi.dispatchAuthorizedTask(auth.token, payload);
    await loadAllData(auth.token, selectedUnitId, payload.machineId);
    return res;
  }

  async function handleLoadPrinters(unitId, machineId) {
    const res = await rmmApi.getApprovedPrinters(auth.token, unitId, machineId);
    return res.printers || [];
  }

  async function handleRefreshTelemetryNow(machineId) {
    const res = await rmmApi.refreshMachineTelemetryNow(auth.token, machineId);
    await loadAllData(auth.token, selectedUnitId, machineId);
    return res;
  }

  async function handleUpdateMachineAgent(machineId) {
    const res = await rmmApi.updateMachineAgent(auth.token, machineId);
    await loadAllData(auth.token, selectedUnitId, machineId);
    return res;
  }

  async function handleRunUpdateAllAgents() {
    const res = await rmmApi.updateAllAgents(auth.token);
    await loadAllData(auth.token, selectedUnitId, selectedMachineId);
    return res;
  }

  async function handleSendMessage(machineId, text) {
    const res = await rmmApi.sendMachineMessage(auth.token, machineId, text);
    await loadAllData(auth.token, selectedUnitId, machineId);
    return res;
  }

  const handleAckMachineMessages = useCallback(
    async (machineId) => {
      if (!auth.token || !machineId) return;
      if (auth.user?.role !== 'TECH_N1' && auth.user?.role !== 'ADMIN_N2') return;
      const mid = Number(machineId);
      setAllMachines((prev) =>
        prev.map((m) => (Number(m.id) === mid ? { ...m, pending_messages_count: 0 } : m))
      );
      setDiagnostics((prev) =>
        prev?.machine && Number(prev.machine.id) === mid
          ? { ...prev, machine: { ...prev.machine, pending_messages_count: 0 } }
          : prev
      );
      try {
        await rmmApi.ackMachineMessages(auth.token, mid);
        rmmApi.getUnits(auth.token).then((uRes) => setUnits(uRes.units || [])).catch(() => {});
      } catch {
        /* mantém estado sincronizado no próximo polling */
      }
    },
    [auth.token, auth.user?.role]
  );

  async function handleUpdateLocation(machineId, { unitId, sectorId }) {
    const res = await rmmApi.updateMachineLocation(auth.token, machineId, { unitId, sectorId });
    const nextUnit = activeModule === 'MAP' ? Number(unitId) : selectedUnitId;
    if (activeModule === 'MAP') {
      setSelectedUnitId(Number(unitId));
    }
    await loadAllData(auth.token, nextUnit, machineId);
    return res;
  }

  async function handleRevokeMachine(machineId, revoked) {
    const res = await rmmApi.revokeMachine(
      auth.token,
      machineId,
      revoked,
      revoked ? 'Revogado pelo painel Pulso RMM' : 'Reativado pelo painel Pulso RMM'
    );
    await loadAllData(auth.token, selectedUnitId, selectedMachineId);
    return res;
  }

  const openDrawerForSelection = useCallback(() => {
    setDrawerOpen(true);
    try {
      if (window.innerWidth <= 1366) {
        setLeftRailCollapsed(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  function handleOpenMachineInMap(machine) {
    if (!machine) return;
    const targetUnit = units.find((u) => Number(u.id) === Number(machine.unit_id));
    if (machine.unit_id) {
      setSelectedUnitId(Number(machine.unit_id));
    }
    if (targetUnit && getUnitFloors(targetUnit.sectors || []).length > 1) {
      const sec = (targetUnit.sectors || []).find(
        (s) => Number(s.id) === Number(machine.sector_id)
      );
      if (sec) {
        setTimeout(() => setActiveFloor(getSectorFloorLevel(sec)), 0);
      }
    }
    setSelectedMachineId(Number(machine.id));
    setSelectedSectorId(null);
    setCameraMode('FOCUS');
    setActiveModule('MAP');
    openDrawerForSelection();
  }

  function handleOpenUnitFromOverview(unit) {
    if (!unit) return;
    setSelectedUnitId(Number(unit.id));
    setNeighborhoodFilter(getUnitNeighborhoodKey(unit));
    setSelectedMachineId(null);
    setSelectedSectorId(null);
    setStatusFilter('ALL');
    setDiagnostics(null);
    setCameraMode('ISO');
    setActiveModule('MAP');
  }

  function handleOpenInventoryFromOverview({
    unit,
    unitId,
    status = 'ALL',
    tab = 'EQUIPMENT',
    ram = 'ALL',
    diskType = 'ALL',
    os = 'ALL',
    chassis = 'ALL',
    version = 'ALL',
    search = '',
  } = {}) {
    const resolvedUnitId = unit?.id ? String(unit.id) : unitId ? String(unitId) : 'ALL';
    setInventoryFilterRequest({
      unitId: resolvedUnitId,
      status: status || 'ALL',
      tab: tab || 'EQUIPMENT',
      ram: ram || 'ALL',
      diskType: diskType || 'ALL',
      os: os || 'ALL',
      chassis: chassis || 'ALL',
      version: version || 'ALL',
      search: search || '',
      nonce: Date.now(),
    });
    setActiveModule('INVENTORY');
  }

  function handleOpenUnitChatFromOverview(unit, machine) {
    if (!unit || !machine) return;
    setSelectedUnitId(Number(unit.id));
    setNeighborhoodFilter(getUnitNeighborhoodKey(unit));
    setSelectedMachineId(Number(machine.id));
    setInboxTargetRequest({ machineId: Number(machine.id), nonce: Date.now() });
    setActiveModule('MESSAGES');
  }

  const handleSelectMapMachine = useCallback(
    (m) => {
      if (!m) return;
      setSelectedMachineId(m.id);
      syncFloorForMachine(m);
      openDrawerForSelection();
      if (cameraModeRef.current !== 'FIRST_PERSON') {
        setSelectedSectorId(null);
        setCameraMode('FOCUS');
      }
    },
    [syncFloorForMachine, openDrawerForSelection]
  );

  const handleOpenMachineChat = useCallback(
    (m) => {
      if (!m) return;
      setSelectedMachineId(m.id);
      syncFloorForMachine(m);
      openDrawerForSelection();
      if (cameraModeRef.current !== 'FIRST_PERSON') {
        setSelectedSectorId(null);
        setCameraMode('FOCUS');
      }
      setDrawerTabRequest({ tab: 'CHAT', nonce: Date.now() });
    },
    [syncFloorForMachine, openDrawerForSelection]
  );

  const handleSelectSector = useCallback((sec) => {
    if (!sec) return;
    if (getUnitFloors(activeUnitRef.current?.sectors || []).length > 1) {
      setActiveFloor(getSectorFloorLevel(sec));
    }
    setSelectedSectorId(Number(sec.id));
    setCameraMode('SECTOR');
  }, []);

  const handleEnterSector = useCallback((sec) => {
    if (sec?.id) {
      setSelectedSectorId(Number(sec.id));
      if (getUnitFloors(activeUnitRef.current?.sectors || []).length > 1) {
        setActiveFloor(getSectorFloorLevel(sec));
      }
    }
    setFpEntryNonce((n) => n + 1);
    setCameraMode('FIRST_PERSON');
  }, []);

  const handleExitToOverview = useCallback(() => {
    setSelectedSectorId(null);
    setCameraMode('ISO');
  }, []);

  const inspectedInventoryMachine = useMemo(
    () =>
      inventoryInspectId
        ? allMachines.find((m) => Number(m.id) === Number(inventoryInspectId)) || null
        : null,
    [allMachines, inventoryInspectId]
  );

  // Limpa inspetor flutuante ao sair da aba Inventário
  useEffect(() => {
    if (activeModule !== 'INVENTORY') {
      setInventoryInspectId(null);
      setInventoryDiagnostics(null);
      setInventoryChatMessages([]);
    }
  }, [activeModule]);

  // Carrega diagnósticos e chat em 0ms no painel lateral do Inventário
  const refreshInventoryInspector = useCallback(
    async (machineId) => {
      if (!auth.token || !machineId || Number(machineId) !== Number(inventoryInspectId)) return;
      const reqId = ++invDiagReqIdRef.current;
      try {
        const [diagRes, msgRes] = await Promise.all([
          rmmApi.getMachineDiagnostics(auth.token, Number(machineId)),
          rmmApi.getMachineMessages(auth.token, Number(machineId)).catch(() => ({ messages: [] })),
        ]);
        if (invDiagReqIdRef.current !== reqId) return;
        setInventoryDiagnostics(diagRes);
        setInventoryChatMessages(msgRes.messages || []);
      } catch {
        /* mantém estado atual */
      }
    },
    [auth.token, inventoryInspectId]
  );

  useEffect(() => {
    if (!auth.token || !inventoryInspectId || activeModule !== 'INVENTORY') {
      return;
    }
    const targetId = Number(inventoryInspectId);
    const liveMachine = allMachines.find((m) => Number(m.id) === targetId) || null;
    if (!liveMachine) return;

    setInventoryDiagnostics((prev) => {
      if (prev?.machine && Number(prev.machine.id) === targetId) return prev;
      setInventoryChatMessages([]);
      return {
        machine: liveMachine,
        telemetry: [],
        alerts: [],
        tasks: [],
      };
    });

    const reqId = ++invDiagReqIdRef.current;
    Promise.all([
      rmmApi.getMachineDiagnostics(auth.token, targetId),
      rmmApi.getMachineMessages(auth.token, targetId).catch(() => ({ messages: [] })),
    ])
      .then(([diagRes, msgRes]) => {
        if (invDiagReqIdRef.current !== reqId) return;
        setInventoryDiagnostics(diagRes);
        setInventoryChatMessages(msgRes.messages || []);
      })
      .catch(() => {});
  }, [auth.token, inventoryInspectId, activeModule]);

  // Sincronização em tempo real do cabeçalho/métricas no inspetor do Inventário
  useEffect(() => {
    if (!inspectedInventoryMachine) return;
    setInventoryDiagnostics((prev) => {
      if (!prev?.machine || Number(prev.machine.id) !== Number(inspectedInventoryMachine.id)) {
        return prev;
      }
      return {
        ...prev,
        machine: { ...prev.machine, ...inspectedInventoryMachine },
      };
    });
  }, [inspectedInventoryMachine]);

  useEffect(() => {
    if (activeModule === 'INVENTORY' && inventoryInspectId) {
      refreshInventoryInspector(inventoryInspectId);
    }
  }, [remoteSyncNonce, policySyncNonce, energySyncNonce, softwareSyncNonce]);

  const isMapFocusMode = activeModule === 'MAP' && Boolean(selectedMachine) && drawerOpen;

  const handleExitFocusMode = useCallback(() => {
    setDrawerOpen(false);
    setSelectedMachineId(null);
    if (cameraModeRef.current !== 'FIRST_PERSON') {
      setSelectedSectorId(null);
      setCameraMode('ISO');
    }
  }, []);

  const handleUserOrbit = useCallback(() => {
    if (cameraModeRef.current !== 'FREE' && cameraModeRef.current !== 'FIRST_PERSON') {
      setCameraMode('FREE');
    }
  }, []);

  // Atalho global Ctrl+K / Cmd+K para busca rápida de estações e ativos de rede
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        if (!auth.token) return;
        e.preventDefault();
        setUserMenuOpen(false);
        setQuickSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        if (quickSearchOpen) {
          e.preventDefault();
          setQuickSearchOpen(false);
        } else if (userMenuOpen) {
          setUserMenuOpen(false);
        } else if (activeModule === 'INVENTORY' && inventoryInspectId) {
          const tag = (document.activeElement?.tagName || '').toUpperCase();
          if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
            e.preventDefault();
            setInventoryInspectId(null);
          }
        } else if (
          isMapFocusMode &&
          cameraModeRef.current !== 'FIRST_PERSON' &&
          !managerModal?.isOpen
        ) {
          const tag = (document.activeElement?.tagName || '').toUpperCase();
          if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
            e.preventDefault();
            handleExitFocusMode();
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    auth.token,
    quickSearchOpen,
    userMenuOpen,
    activeModule,
    inventoryInspectId,
    isMapFocusMode,
    managerModal?.isOpen,
    handleExitFocusMode,
  ]);

  useEffect(() => {
    if (!quickSearchOpen) return;
    setQuickSearchIndex(0);
    const id = requestAnimationFrame(() => quickSearchInputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [quickSearchOpen]);

  useEffect(() => {
    if (!userMenuOpen) return undefined;
    const onDocClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [userMenuOpen]);

  const quickSearchResults = useMemo(() => {
    if (!quickSearchOpen) return [];
    const q = quickSearchQuery.trim().toLowerCase();
    const machineItems = (allMachines || [])
      .filter((m) => !Number(m.is_revoked))
      .filter((m) => {
        if (!q) return true;
        return [
          m.hostname,
          m.logged_user,
          m.logged_user_display,
          m.ip_address,
          m.mac_address,
          m.serial_number,
          m.unit_name,
          m.sector_name,
        ]
          .map((v) => fixTextEncoding(String(v || '')).toLowerCase())
          .join(' ')
          .includes(q);
      })
      .slice(0, 8)
      .map((m) => ({
        kind: 'MACHINE',
        key: `m-${m.id}`,
        title: m.hostname,
        subtitle: [
          m.logged_user ? m.logged_user : null,
          fixTextEncoding(m.unit_name || ''),
          fixTextEncoding(m.sector_name || ''),
        ]
          .filter(Boolean)
          .join(' · '),
        right: m.ip_address || '—',
        dot:
          m.health_status === 'CRITICAL'
            ? '#C81E1E'
            : m.health_status === 'WARNING'
              ? '#B45309'
              : m.health_status === 'OFFLINE'
                ? '#94A3B8'
                : '#2D6A4F',
        machine: m,
      }));

    const netItems = (networkDevices || [])
      .filter((d) => {
        if (!q) return false;
        return [d.name, d.ip_address, d.hostname, d.model, d.vendor, d.unit_name]
          .map((v) => fixTextEncoding(String(v || '')).toLowerCase())
          .join(' ')
          .includes(q);
      })
      .slice(0, 4)
      .map((d) => ({
        kind: 'NETDEV',
        key: `n-${d.id}`,
        title: d.name,
        subtitle: [d.device_type === 'PRINTER' ? 'Impressora' : 'Ativo de Rede', fixTextEncoding(d.unit_name || '')]
          .filter(Boolean)
          .join(' · '),
        right: d.ip_address || d.hostname || '—',
        dot: d.health_status === 'OFFLINE' ? '#C81E1E' : d.health_status === 'WARNING' ? '#B45309' : '#2D6A4F',
        device: d,
      }));

    return [...machineItems, ...netItems].slice(0, 12);
  }, [quickSearchOpen, quickSearchQuery, allMachines, networkDevices]);

  function handleSelectQuickResult(item) {
    if (!item) return;
    setQuickSearchOpen(false);
    setQuickSearchQuery('');
    if (item.kind === 'MACHINE' && item.machine) {
      handleOpenMachineInMap(item.machine);
    } else if (item.kind === 'NETDEV' && item.device) {
      const u = units.find((x) => Number(x.id) === Number(item.device.unit_id));
      if (u) handleOpenUnitFromOverview(u);
      setSelectedNetworkDeviceId(item.device.id);
    }
  }

  // Tecla Esc sai da 1ª Pessoa e retorna suavemente à visão geral isométrica
  useEffect(() => {
    if (activeModule !== 'MAP' || cameraMode !== 'FIRST_PERSON') return undefined;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      const tag = (document.activeElement?.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (managerModal.open || quickSearchOpen) return;
      e.preventDefault();
      handleExitToOverview();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModule, cameraMode, managerModal.open, quickSearchOpen, handleExitToOverview]);

  async function handleDeleteMachine(machineId, { permanent = false } = {}) {
    await rmmApi.deleteMachine(auth.token, machineId, { permanent });
    const isSelected = Number(selectedMachineIdRef.current) === Number(machineId);
    if (isSelected) {
      setSelectedMachineId(null);
      setDrawerOpen(false);
      setDiagnostics(null);
    }
    await loadAllData(auth.token, selectedUnitId, isSelected ? null : selectedMachineId);
  }

  async function handleCreateUnit(payload) {
    const res = await rmmApi.createUnit(auth.token, payload);
    if (Array.isArray(res.units)) setUnits(res.units);
    const nextUnitId = res.unit?.id || selectedUnitId;
    if (res.unit && neighborhoodFilter !== 'ALL') {
      const nextKey = getUnitNeighborhoodKey(res.unit);
      if (nextKey !== neighborhoodFilter) {
        setNeighborhoodFilter(nextKey);
      }
    }
    setSelectedUnitId(nextUnitId);
    setSelectedMachineId(null);
    setSelectedSectorId(null);
    setDiagnostics(null);
    setCameraMode('ISO');
    await loadAllData(auth.token, nextUnitId, null);
    return res;
  }

  async function handleUpdateUnit(unitId, payload) {
    const res = await rmmApi.updateUnit(auth.token, unitId, payload);
    if (Array.isArray(res.units)) setUnits(res.units);
    await loadAllData(auth.token, selectedUnitId, selectedMachineId);
    return res;
  }

  const [reorganizingLayout, setReorganizingLayout] = useState(false);

  const unitLayoutWarning = useMemo(() => {
    const secs = activeUnit?.sectors || [];
    if (secs.length < 2) return { hasWarning: false, reason: '' };
    const fls = getUnitFloors(secs);
    for (const fl of fls) {
      const flSecs = secs.filter((s) => getSectorFloorLevel(s) === fl);
      const topo = computeFloorTopology(flSecs, fl);
      if (topo.hasLayoutWarning) {
        return {
          hasWarning: true,
          reason: topo.layoutWarningReason || 'Planta com salas empilhadas ou desbalanceadas.',
        };
      }
    }
    return { hasWarning: false, reason: '' };
  }, [activeUnit]);

  async function handleApplyCorporateTemplate(unitId) {
    const res = await rmmApi.applyCorporateTemplate(auth.token, unitId);
    if (Array.isArray(res.units)) setUnits(res.units);
    setActiveFloor('ALL');
    setSelectedSectorId(null);
    setCameraMode('ISO');
    await loadAllData(auth.token, Number(unitId), null);
    return res;
  }

  async function handleReorganizeUnitLayout(unitId, floorLevel = null) {
    setReorganizingLayout(true);
    try {
      const res = await rmmApi.reorganizeUnitLayout(auth.token, unitId, { floorLevel });
      if (Array.isArray(res.units)) setUnits(res.units);
      setSelectedSectorId(null);
      if (cameraMode === 'FIRST_PERSON') {
        setCameraMode('ISO');
      }
      await loadAllData(auth.token, Number(unitId), selectedMachineId);
      return res;
    } finally {
      setReorganizingLayout(false);
    }
  }

  async function handleDeleteUnit(unitId, payload) {
    const res = await rmmApi.deleteUnit(auth.token, unitId, payload);
    const remainingUnits = Array.isArray(res.units) ? res.units : [];
    setUnits(remainingUnits);
    const fallbackUnitId = res.target_unit_id || remainingUnits[0]?.id || 1;
    setSelectedUnitId(fallbackUnitId);
    setSelectedMachineId(null);
    setSelectedSectorId(null);
    setDiagnostics(null);
    setCameraMode('ISO');
    await loadAllData(auth.token, fallbackUnitId, null);
    return res;
  }

  async function handleCreateSector(unitId, payload) {
    const res = await rmmApi.createSector(auth.token, unitId, payload);
    if (Array.isArray(res.units)) setUnits(res.units);
    if (res.sector?.id) {
      setSelectedSectorId(res.sector.id);
      setCameraMode('SECTOR');
    }
    await loadAllData(auth.token, selectedUnitId, selectedMachineId);
    return res;
  }

  async function handleUpdateSector(sectorId, payload) {
    const res = await rmmApi.updateSector(auth.token, sectorId, payload);
    if (Array.isArray(res.units)) setUnits(res.units);
    await loadAllData(auth.token, selectedUnitId, selectedMachineId);
    return res;
  }

  async function handleDeleteSector(sectorId, payload) {
    const res = await rmmApi.deleteSector(auth.token, sectorId, payload);
    if (Array.isArray(res.units)) setUnits(res.units);
    if (Number(selectedSectorId) === Number(sectorId)) {
      setSelectedSectorId(null);
      setCameraMode('ISO');
    }
    await loadAllData(auth.token, selectedUnitId, selectedMachineId);
    return res;
  }

  if (auth.checking) {
    return (
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <StageFallback>Validando sessão Pulso RMM...</StageFallback>
      </ThemeProvider>
    );
  }

  if (!auth.token || !auth.user) {
    return (
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <LoginScreen onAuthenticated={handleLoginSubmit} sessionNotice={sessionNotice} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />

      {/* DIGITAL TWIN ARQUITETÔNICO 3D EM TELA CHEIA */}
      {activeModule === 'MAP' && (
        <Suspense fallback={<StageFallback>Carregando Gêmeo Digital 3D...</StageFallback>}>
          <DigitalTwin3D
            activeUnit={activeUnit}
            machines={machines}
            networkDevices={unitNetworkDevices}
            selectedMachine={selectedMachine}
            selectedNetworkDeviceId={selectedNetworkDeviceId}
            selectedSector={selectedSector}
            activeFloor={activeFloor}
            activeFilter={statusFilter}
            nowTimestamp={minuteBucketMs}
            cameraMode={cameraMode}
            fpEntryNonce={fpEntryNonce}
            qualityMode={qualityMode}
            labelMode={mapLabelMode}
            sceneLayers={sceneLayers}
            onUserOrbit={handleUserOrbit}
            onSelectMachine={handleSelectMapMachine}
            onSelectNetworkDevice={(dev) => setSelectedNetworkDeviceId(dev?.id || null)}
            onOpenMachineChat={handleOpenMachineChat}
            onSelectSector={handleSelectSector}
            onEnterSector={handleEnterSector}
            onExitToOverview={handleExitToOverview}
          />
        </Suspense>
      )}

      {/* INTERFACE ADMINISTRATIVA EDITORIAL */}
      <HudOverlay>
        <TopBar>
          <BrandCluster>
            <BrandMark size={26} />
            <div className="brand-copy" data-compact-map={activeModule === 'MAP' ? 'true' : 'false'}>
              <span className="brand-title-row">
                <span className="brand-title">Pulso RMM</span>
                <StatusDot
                  className="brand-dot-inline"
                  $color={socketConnected ? theme.colors.status.NORMAL : theme.colors.status.WARNING}
                  title={
                    socketConnected
                      ? 'Conexão em tempo real ativa (WebSocket)'
                      : 'Reconectando ao servidor em tempo real...'
                  }
                  aria-label={socketConnected ? 'Tempo real ativo' : 'Reconectando'}
                />
              </span>
              <span
                className="brand-status"
                title={
                  socketConnected
                    ? 'Eventos e telemetria sendo atualizados ao vivo'
                    : 'Tentando restabelecer conexão ao vivo'
                }
              >
                <StatusDot $color={socketConnected ? theme.colors.status.NORMAL : theme.colors.status.WARNING} />
                <span>{socketConnected ? 'Tempo real ativo' : 'Reconectando'}</span>
              </span>
            </div>
          </BrandCluster>

          <HairlineV aria-hidden="true" />

          <ModuleNav aria-label="Módulos do Pulso RMM">
            <ModuleTabBtn
              type="button"
              $active={activeModule === 'ANALYTICS'}
              aria-current={activeModule === 'ANALYTICS' ? 'page' : undefined}
              onClick={() => setActiveModule('ANALYTICS')}
              data-testid="nav-analytics-tab"
            >
              <IconPieChart size={13} />
              <span>Dashboard</span>
            </ModuleTabBtn>
            <ModuleTabBtn
              type="button"
              $active={activeModule === 'NETWORK'}
              aria-current={activeModule === 'NETWORK' ? 'page' : undefined}
              onClick={() => setActiveModule('NETWORK')}
            >
              <IconActivity size={13} />
              <span>Rede</span>
            </ModuleTabBtn>
            <ModuleTabBtn
              type="button"
              $active={activeModule === 'MAP'}
              aria-current={activeModule === 'MAP' ? 'page' : undefined}
              onClick={() => setActiveModule('MAP')}
            >
              <IconMap size={13} />
              <span>Mapa</span>
            </ModuleTabBtn>
            <ModuleTabBtn
              type="button"
              $active={activeModule === 'MESSAGES'}
              aria-current={activeModule === 'MESSAGES' ? 'page' : undefined}
              onClick={() => setActiveModule('MESSAGES')}
              data-testid="nav-messages-tab"
            >
              <IconMessage size={13} />
              <span>Mensagens</span>
              {globalPendingMessagesCount > 0 && (
                <span className="m-badge msg" data-testid="nav-messages-badge">
                  {globalPendingMessagesCount}
                </span>
              )}
            </ModuleTabBtn>
            <ModuleTabBtn
              type="button"
              $active={activeModule === 'INVENTORY'}
              aria-current={activeModule === 'INVENTORY' ? 'page' : undefined}
              onClick={() => setActiveModule('INVENTORY')}
            >
              <IconClipboardList size={13} />
              <span>Inventário</span>
              {auth.user?.role === 'ADMIN_N2' && unseenHardwareChangesCount > 0 && (
                <span className="m-badge" data-testid="nav-inventory-badge">
                  {unseenHardwareChangesCount}
                </span>
              )}
            </ModuleTabBtn>
            <ModuleTabBtn
              type="button"
              $active={activeModule === 'MONITORING'}
              aria-current={activeModule === 'MONITORING' ? 'page' : undefined}
              onClick={() => setActiveModule('MONITORING')}
              data-testid="nav-monitoring-tab"
            >
              <IconBell size={13} />
              <span>Monitoramento</span>
              {globalOpenAlertsCount > 0 && (
                <span className="m-badge" data-testid="nav-monitoring-badge">
                  {globalOpenAlertsCount}
                </span>
              )}
            </ModuleTabBtn>
            <ModuleTabBtn
              type="button"
              $active={activeModule === 'SETTINGS'}
              aria-current={activeModule === 'SETTINGS' ? 'page' : undefined}
              onClick={() => setActiveModule('SETTINGS')}
            >
              <IconSettings size={13} />
              <span>Configurações</span>
            </ModuleTabBtn>
          </ModuleNav>

          {activeModule === 'MAP' ? (
            <>
              <HairlineV aria-hidden="true" />
              <UnitNavCluster aria-label="Unidades de Saúde">
                <UnitNeighborhoodPicker
                  units={units}
                  selectedUnitId={selectedUnitId}
                  neighborhoodFilter={neighborhoodFilter}
                  onNeighborhoodFilterChange={setNeighborhoodFilter}
                  onSelectUnit={(nextUnitId) => {
                    setSelectedUnitId(nextUnitId);
                    setSelectedMachineId(null);
                    setSelectedSectorId(null);
                    setStatusFilter('ALL');
                    setDiagnostics(null);
                    setCameraMode('ISO');
                  }}
                />
                {canManageStructure && (
                  <UnitManageGroup>
                    <SubtleIconBtn
                      type="button"
                      $accent
                      $iconOnly
                      onClick={() => openManagerModal('CREATE_UNIT')}
                      title="Cadastrar nova Unidade de Saúde"
                      aria-label="Cadastrar nova Unidade de Saúde"
                    >
                      <IconPlus size={14} />
                    </SubtleIconBtn>
                    {activeUnit && (
                      <SubtleIconBtn
                        type="button"
                        $iconOnly
                        onClick={() => openManagerModal('EDIT_UNIT')}
                        title="Editar ou excluir unidade selecionada"
                        aria-label="Editar unidade selecionada"
                      >
                        <IconEdit size={14} />
                      </SubtleIconBtn>
                    )}
                  </UnitManageGroup>
                )}
              </UnitNavCluster>
            </>
          ) : (
            <div style={{ flex: 1 }} />
          )}

          <TopRightCluster>
            <QuickSearchTrigger
              type="button"
              data-global-search-trigger="true"
              onClick={() => {
                setUserMenuOpen(false);
                setQuickSearchOpen(true);
              }}
              title="Buscar estação, usuário, IP, MAC ou impressora (Ctrl+K)"
              aria-label="Buscar equipamento (Ctrl+K)"
            >
              <IconSearch size={13} />
              <span className="hide-compact">Buscar...</span>
              <kbd>Ctrl K</kbd>
            </QuickSearchTrigger>

            <HairlineV aria-hidden="true" />

            <UserMenuWrap ref={userMenuRef}>
              <UserMenuChip
                type="button"
                $open={userMenuOpen}
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
                data-user-menu-trigger="true"
                title={`${auth.user.name} (${auth.user.email})`}
                onClick={() => setUserMenuOpen((prev) => !prev)}
              >
                <span className="u-avatar">{getInitials(auth.user.name)}</span>
                <div className="u-meta">
                  <span className="u-name">{formatOperatorName(auth.user.name)}</span>
                  <span className="u-role">{ROLE_DISPLAY[auth.user.role] || auth.user.role}</span>
                </div>
                <span className="u-caret">
                  <IconChevronDown size={13} />
                </span>
              </UserMenuChip>

              {userMenuOpen && (
                <UserDropdown role="menu" aria-label="Menu da conta">
                  <div className="ud-head">
                    <span className="ud-name">{formatOperatorName(auth.user.name)}</span>
                    <span className="ud-email">{auth.user.email}</span>
                    <span className="ud-role">{ROLE_DISPLAY[auth.user.role] || auth.user.role}</span>
                  </div>
                  <UserDropdownItem
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setSettingsInitialSection('ACCOUNT');
                      setActiveModule('SETTINGS');
                    }}
                  >
                    <IconSettings size={14} />
                    <span>Minha conta e senha</span>
                  </UserDropdownItem>
                  {auth.user?.role !== 'DEMO' && (
                    <UserDropdownItem
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setUserMenuOpen(false);
                        handleDownloadAgent();
                      }}
                    >
                      <IconDownload size={14} />
                      <span>Baixar instalador (.exe)</span>
                    </UserDropdownItem>
                  )}
                  {auth.user?.role === 'ADMIN_N2' && (
                    <UserDropdownItem
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setUserMenuOpen(false);
                        setSettingsInitialSection('AGENTS');
                        setActiveModule('SETTINGS');
                      }}
                    >
                      <IconUploadCloud size={14} />
                      <span>Atualizar agentes (OTA)</span>
                    </UserDropdownItem>
                  )}
                  <div className="ud-sep" />
                  <UserDropdownItem
                    type="button"
                    role="menuitem"
                    $danger
                    onClick={() => {
                      setUserMenuOpen(false);
                      handleLogout('');
                    }}
                  >
                    <IconLogout size={14} />
                    <span>Sair da conta</span>
                  </UserDropdownItem>
                </UserDropdown>
              )}
            </UserMenuWrap>
          </TopRightCluster>

          <MobileMenuBtn
            type="button"
            data-mobile-menu-btn="true"
            $dotColor={globalOpenAlertsCount > 0 ? '#C81E1E' : '#0F766E'}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={mobileMenuOpen}
          >
            <IconMenu size={19} />
            {(globalOpenAlertsCount > 0 || globalPendingMessagesCount > 0) && (
              <span className="menu-dot" aria-hidden="true" />
            )}
          </MobileMenuBtn>
        </TopBar>

        {activeModule === 'MAP' ? (
        <MapStageRow>
          <MapMainColumn>
          <ViewportToolbarRow>
            {isMapFocusMode ? (
              <ViewportControlPill data-map-focus-bar="true" style={{ maxWidth: '100%' }}>
                <SegmentedBtn
                  type="button"
                  $active
                  data-map-focus-exit="true"
                  onClick={handleExitFocusMode}
                  title="Sair do modo foco e voltar à visão geral da unidade (Esc)"
                >
                  <IconChevronLeft size={14} />
                  <span>Voltar à visão geral</span>
                </SegmentedBtn>
                <HairlineV aria-hidden="true" />
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    padding: '0 8px',
                    fontSize: '0.76rem',
                    minWidth: 0,
                  }}
                >
                  <StatusDot
                    $color={
                      theme.colors.status[selectedMachine.health_status] ||
                      theme.colors.status.NORMAL
                    }
                  />
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontWeight: 700,
                      color: theme.colors.textPrimary,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {fixTextEncoding(selectedMachine.hostname)}
                  </span>
                  {selectedMachine.logged_user &&
                    selectedMachine.health_status !== 'OFFLINE' && (
                      <span
                        style={{
                          color: theme.colors.brandPrimary,
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        · {selectedMachine.logged_user}
                      </span>
                    )}
                  <span
                    style={{
                      color: theme.colors.textSecondary,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      maxWidth: 280,
                    }}
                  >
                    {fixTextEncoding(
                      selectedMachine.sector_name ||
                        selectedMachine.sector_code ||
                        'Sem setor'
                    )}
                    {activeUnit?.name ? ` · ${fixTextEncoding(activeUnit.name)}` : ''}
                  </span>
                </div>
                <HairlineV aria-hidden="true" />
                <SegmentedBtn
                  type="button"
                  $active={cameraMode === 'FOCUS'}
                  onClick={() => setCameraMode('FOCUS')}
                  title="Centralizar câmera no computador selecionado"
                >
                  Foco
                </SegmentedBtn>
                <SegmentedBtn
                  type="button"
                  $active={cameraMode === 'FIRST_PERSON'}
                  data-toolbar-action="toggle-fp"
                  onClick={() => {
                    if (cameraMode === 'FIRST_PERSON') {
                      handleExitToOverview();
                    } else {
                      const targetSec =
                        (activeUnit?.sectors || []).find(
                          (s) => Number(s.id) === Number(selectedMachine?.sector_id)
                        ) ||
                        selectedSector ||
                        (activeUnit?.sectors || [])[0] ||
                        null;
                      handleEnterSector(targetSec);
                    }
                  }}
                  title={
                    cameraMode === 'FIRST_PERSON'
                      ? 'Sair da 1ª pessoa e voltar à visão geral (Esc)'
                      : 'Entrar na sala desta estação em 1ª pessoa'
                  }
                >
                  <IconDoorOpen size={13} />
                  <span>1ª Pessoa</span>
                </SegmentedBtn>
              </ViewportControlPill>
            ) : (
              <>
            <ViewportControlPill>
              {topControlsCollapsed ? (
                <>
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      color: theme.colors.textSecondary,
                      padding: '0 8px',
                    }}
                  >
                    {`3D · ${cameraMode}`}
                  </span>
                  <SegmentedBtn
                    type="button"
                    onClick={() => setTopControlsCollapsed(false)}
                    title="Expandir controles de visualização"
                    aria-expanded="false"
                  >
                    <IconChevronDown size={14} />
                    <span>Visualização</span>
                  </SegmentedBtn>
                </>
              ) : (
                <>
                  <SegmentedBtn
                    type="button"
                    $active={cameraMode === 'ISO'}
                    onClick={() => {
                      setSelectedSectorId(null);
                      setCameraMode('ISO');
                    }}
                    title="Visão geral isométrica da unidade"
                  >
                    Geral
                  </SegmentedBtn>
                  <SegmentedBtn
                    type="button"
                    $active={cameraMode === 'TOP'}
                    onClick={() => setCameraMode('TOP')}
                    title="Vista superior em planta baixa"
                  >
                    Planta
                  </SegmentedBtn>
                  <SegmentedBtn
                    type="button"
                    $active={cameraMode === 'FIRST_PERSON'}
                    data-toolbar-action="toggle-fp"
                    onClick={() => {
                      if (cameraMode === 'FIRST_PERSON') {
                        handleExitToOverview();
                      } else {
                        const targetSec =
                          selectedSector ||
                          (activeUnit?.sectors || []).find(
                            (s) => Number(s.id) === Number(selectedMachine?.sector_id)
                          ) ||
                          (activeUnit?.sectors || [])[0] ||
                          null;
                        handleEnterSector(targetSec);
                      }
                    }}
                    title={
                      cameraMode === 'FIRST_PERSON'
                        ? 'Sair da 1ª pessoa e voltar à visão geral (Esc)'
                        : 'Entrar na sala selecionada e navegar em 1ª pessoa'
                    }
                  >
                    <IconDoorOpen size={13} />
                    <span>{cameraMode === 'FIRST_PERSON' ? '1ª Pessoa' : 'Entrar'}</span>
                  </SegmentedBtn>
                  <SegmentedBtn
                    type="button"
                    $active={cameraMode === 'FOCUS'}
                    onClick={() => setCameraMode('FOCUS')}
                    title="Aproximar no computador selecionado"
                  >
                    Foco
                  </SegmentedBtn>
                  <SegmentedBtn
                    type="button"
                    $active={cameraMode === 'ORBIT'}
                    onClick={() =>
                      setCameraMode((prev) => (prev === 'ORBIT' ? 'ISO' : 'ORBIT'))
                    }
                    title="Giro orbital suave ao redor da unidade"
                  >
                    360°
                  </SegmentedBtn>
                  {isMultiFloorUnit && (
                    <>
                      <HairlineV aria-hidden="true" />
                      <SegmentedBtn
                        type="button"
                        data-floor-btn="ALL"
                        $active={activeFloor === 'ALL'}
                        onClick={() => {
                          setActiveFloor('ALL');
                          setSelectedSectorId(null);
                          if (cameraMode === 'FIRST_PERSON' || cameraMode === 'SECTOR') {
                            setCameraMode('ISO');
                          }
                        }}
                        title="Exibir prédio completo com todos os pavimentos"
                      >
                        Prédio ({unitFloors.length})
                      </SegmentedBtn>
                      {unitFloors.map((fl) => (
                        <SegmentedBtn
                          key={`fl-btn-${fl}`}
                          type="button"
                          data-floor-btn={String(fl)}
                          $active={Number(activeFloor) === fl}
                          onClick={() => {
                            setActiveFloor(fl);
                            setSelectedSectorId(null);
                            if (cameraMode === 'FIRST_PERSON' || cameraMode === 'SECTOR') {
                              setCameraMode('ISO');
                            }
                          }}
                          title={`Exibir ${fl}º andar em corte aberto`}
                        >
                          {fl}º Andar
                        </SegmentedBtn>
                      ))}
                    </>
                  )}
                  <HairlineV aria-hidden="true" />
                  <SegmentedBtn
                    type="button"
                    $active={sceneLayers.furniture}
                    onClick={() => toggleLayer('furniture')}
                    title="Alternar mobiliário 3D"
                  >
                    <IconLayers size={13} />
                    <span>Mobiliário</span>
                  </SegmentedBtn>
                  <SegmentedBtn
                    type="button"
                    $active={sceneLayers.labels}
                    onClick={() => toggleLayer('labels')}
                    title="Alternar rótulos das estações"
                  >
                    <IconTag size={13} />
                    <span>Rótulos</span>
                  </SegmentedBtn>
                  <SegmentedBtn
                    type="button"
                    data-map-label-mode="HOST"
                    $active={mapLabelMode === 'HOST'}
                    onClick={() => handleSetMapLabelMode('HOST')}
                    title="Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)"
                  >
                    <span>PC</span>
                  </SegmentedBtn>
                  <SegmentedBtn
                    type="button"
                    data-map-label-mode="USER"
                    $active={mapLabelMode === 'USER'}
                    onClick={() => handleSetMapLabelMode('USER')}
                    title="Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)"
                  >
                    <span>Usuário</span>
                  </SegmentedBtn>
                  <SegmentedBtn
                    type="button"
                    data-quality-toggle="true"
                    $active={qualityMode === 'HIGH'}
                    onClick={() => {
                      setQualityMode((prev) => {
                        const next =
                          prev === 'HIGH' ? 'BALANCED' : prev === 'BALANCED' ? 'FAST' : 'HIGH';
                        try {
                          window.localStorage.setItem('rmm.twinQuality', next);
                        } catch {
                          // ignore
                        }
                        return next;
                      });
                    }}
                    title="Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)"
                  >
                    <IconSparkles size={13} />
                    <span>
                      {qualityMode === 'HIGH'
                        ? 'Realista'
                        : qualityMode === 'BALANCED'
                          ? 'Equilibrado'
                          : 'Fluido'}
                    </span>
                  </SegmentedBtn>

                  {auth.user?.role === 'ADMIN_N2' &&
                    activeUnit &&
                    unitLayoutWarning.hasWarning && (
                      <>
                        <HairlineV aria-hidden="true" />
                        <SegmentedBtn
                          type="button"
                          data-reorganize-layout="true"
                          disabled={reorganizingLayout}
                          onClick={() => handleReorganizeUnitLayout(activeUnit.id)}
                          title={`${unitLayoutWarning.reason} Clique para balancear corredores sem perder nenhum computador.`}
                          style={{
                            color: '#B45309',
                            background: 'rgba(180, 83, 9, 0.10)',
                          }}
                        >
                          <IconAlertTriangle size={13} />
                          <span>
                            {reorganizingLayout ? 'Organizando...' : 'Organizar corredores'}
                          </span>
                        </SegmentedBtn>
                      </>
                    )}

                  <HairlineV aria-hidden="true" />

                  <SegmentedBtn
                    type="button"
                    onClick={() => setTopControlsCollapsed(true)}
                    title="Recolher barra de visualização"
                    aria-label="Recolher barra de visualização"
                    aria-expanded="true"
                  >
                    <IconChevronDown size={14} style={{ transform: 'rotate(180deg)' }} />
                  </SegmentedBtn>
                </>
              )}
            </ViewportControlPill>

            {(!topControlsCollapsed || statusFilter !== 'ALL') && (
              <OperationalFilterBar role="toolbar" aria-label="Filtros operacionais do mapa">
                {OPERATIONAL_FILTERS.filter(
                  (f) => f.id !== 'IDLE' || unitOperationalSummary.supportsIdleCount > 0 || unitOperationalSummary.idle > 0
                ).map((f) => {
                  const countByFilter = {
                    ALL: unitOperationalSummary.total,
                    ONLINE: unitOperationalSummary.online,
                    WARNING: unitOperationalSummary.warning,
                    CRITICAL: unitOperationalSummary.critical,
                    OFFLINE: unitOperationalSummary.offline,
                    OFFLINE_24H: unitOperationalSummary.offline24h,
                    IDLE: unitOperationalSummary.idle,
                    MESSAGES: unitOperationalSummary.withMessages,
                  };
                  const styleByFilter = {
                    ALL: { dot: theme.colors.textSecondary, tone: theme.colors.textPrimary, bg: 'rgba(30, 36, 32, 0.08)' },
                    ONLINE: { dot: OPERATIONAL_VISUALS.NORMAL.accent, tone: OPERATIONAL_VISUALS.NORMAL.text, bg: OPERATIONAL_VISUALS.NORMAL.pillBg },
                    WARNING: { dot: OPERATIONAL_VISUALS.WARNING.accent, tone: OPERATIONAL_VISUALS.WARNING.text, bg: OPERATIONAL_VISUALS.WARNING.pillBg },
                    CRITICAL: { dot: OPERATIONAL_VISUALS.CRITICAL.accent, tone: OPERATIONAL_VISUALS.CRITICAL.text, bg: OPERATIONAL_VISUALS.CRITICAL.pillBg },
                    OFFLINE: { dot: OPERATIONAL_VISUALS.OFFLINE.accent, tone: OPERATIONAL_VISUALS.OFFLINE.text, bg: OPERATIONAL_VISUALS.OFFLINE.pillBg },
                    OFFLINE_24H: { dot: OPERATIONAL_VISUALS.OFFLINE_24H.accent, tone: OPERATIONAL_VISUALS.OFFLINE_24H.text, bg: OPERATIONAL_VISUALS.OFFLINE_24H.pillBg },
                    IDLE: { dot: '#475569', tone: '#334155', bg: 'rgba(71, 85, 105, 0.12)' },
                    MESSAGES: { dot: MESSAGE_ACCENT, tone: MESSAGE_ACCENT, bg: 'rgba(15, 118, 110, 0.12)' },
                  };
                  const st = styleByFilter[f.id] || styleByFilter.ALL;
                  const count = countByFilter[f.id] ?? 0;
                  const isActive = statusFilter === f.id;
                  return (
                    <FilterChipBtn
                      key={f.id}
                      type="button"
                      data-map-filter={f.id}
                      $active={isActive}
                      $zero={count === 0 && f.id !== 'ALL'}
                      $dot={st.dot}
                      $tone={st.tone}
                      $activeBg={st.bg}
                      aria-pressed={isActive}
                      onClick={() => setStatusFilter((prev) => (prev === f.id && f.id !== 'ALL' ? 'ALL' : f.id))}
                    >
                      {f.id === 'MESSAGES' ? (
                        <IconMessage size={11} />
                      ) : f.id === 'OFFLINE_24H' ? (
                        <IconClock size={11} />
                      ) : f.id === 'IDLE' ? (
                        <IconMoon size={11} />
                      ) : f.id === 'CRITICAL' ? (
                        <IconAlertOctagon size={11} />
                      ) : (
                        <span className="f-dot" />
                      )}
                      <span>{f.label}</span>
                      <span className="f-cnt">{count}</span>
                    </FilterChipBtn>
                  );
                })}
                {statusFilter !== 'ALL' && (
                  <TextActionBtn
                    type="button"
                    onClick={() => setStatusFilter('ALL')}
                    title="Limpar filtro e voltar à visão geral"
                  >
                    <IconRotateCcw size={11} />
                    <span>Limpar</span>
                  </TextActionBtn>
                )}
              </OperationalFilterBar>
            )}
              </>
            )}
          </ViewportToolbarRow>

          <MiddleWorkspace>
            {!isMapFocusMode && (() => {
              const liveInactivityAlerts = machines
                .map((m) => ({ machine: m, info: getInactivityInfo(m, nowTimestamp) }))
                .filter(({ info }) => info.isInactive24h)
                .filter(
                  ({ machine }) =>
                    !alerts.some(
                      (a) =>
                        Number(a.machine_id) === Number(machine.id) &&
                        a.metric_name === 'INACTIVITY_24H' &&
                        a.status !== 'RESOLVED'
                    )
                )
                .map(({ machine, info }) => ({
                  id: `live-inact-${machine.id}`,
                  machine_id: machine.id,
                  hostname: machine.hostname,
                  unit_name: machine.unit_name || activeUnit?.name || '',
                  severity: 'WARNING',
                  metric_name: 'INACTIVITY_24H',
                  status: 'Inativo >24h',
                  message:
                    info.mode === 'OFFLINE'
                      ? `Sem comunicação há ${formatShortDuration(info.seconds)} (>24h).`
                      : `Ligado sem interação há ${formatShortDuration(info.seconds)} (>24h).`,
                }));

              const combinedAlerts = [...liveInactivityAlerts, ...alerts];
              const activeAlertCount = combinedAlerts.filter((a) => a.status !== 'RESOLVED').length;

              if (leftRailCollapsed) {
                return (
                  <LeftRailToggleChip
                    type="button"
                    onClick={() => setLeftRailCollapsed(false)}
                    title="Expandir painel lateral de rede, setores e alertas"
                    aria-expanded="false"
                  >
                    <IconPanelLeft size={15} />
                    <span>Painel</span>
                    {activeAlertCount > 0 && (
                      <span className="alert-pill">{activeAlertCount}</span>
                    )}
                  </LeftRailToggleChip>
                );
              }

              return (
                <LeftRailPanel
                  data-twin-chrome="left-rail"
                  aria-label="Resumo da rede, setores e alertas"
                >
                  <RailSection>
                    <RailSectionHead>
                      <span className="sec-title">Resumo da unidade</span>
                      <div className="sec-actions">
                        <span className="sec-meta" title={`Total global: ${totalSummary.total} PCs`}>
                          {unitOperationalSummary.total} PCs
                        </span>
                        <RailIconBtn
                          type="button"
                          onClick={() => setLeftRailCollapsed(true)}
                          title="Recolher painel lateral"
                          aria-label="Recolher painel lateral"
                        >
                          <IconChevronLeft size={14} />
                        </RailIconBtn>
                      </div>
                    </RailSectionHead>
                    <KpiStrip>
                      <KpiColumn $color={theme.colors.status.NORMAL}>
                        <span className="num">{unitOperationalSummary.online}</span>
                        <span className="lbl">Online</span>
                      </KpiColumn>
                      <KpiColumn $color={theme.colors.status.WARNING}>
                        <span className="num">{unitOperationalSummary.warning}</span>
                        <span className="lbl">Atenção</span>
                      </KpiColumn>
                      <KpiColumn $color={theme.colors.status.CRITICAL}>
                        <span className="num">{unitOperationalSummary.critical}</span>
                        <span className="lbl">Crítico</span>
                      </KpiColumn>
                      <KpiColumn $color={theme.colors.status.OFFLINE}>
                        <span className="num">{unitOperationalSummary.offline}</span>
                        <span className="lbl">Offline</span>
                      </KpiColumn>
                    </KpiStrip>
                    {(unitOperationalSummary.offline24h > 0 ||
                      unitOperationalSummary.totalPendingMessages > 0 ||
                      unitOperationalSummary.idle > 0) && (
                      <UnitMetaAlertsRow>
                        {unitOperationalSummary.offline24h > 0 && (
                          <UnitHighlightChip
                            type="button"
                            $color="#9A3412"
                            $bg="#FFF7ED"
                            $border="rgba(234, 88, 12, 0.42)"
                            onClick={() =>
                              setStatusFilter((prev) =>
                                prev === 'OFFLINE_24H' ? 'ALL' : 'OFFLINE_24H'
                              )
                            }
                            title="Filtrar máquinas offline há mais de 24 horas"
                          >
                            <IconClock size={11} />
                            <span>
                              Offline &gt;24h: <strong>{unitOperationalSummary.offline24h}</strong>
                            </span>
                          </UnitHighlightChip>
                        )}
                        {unitOperationalSummary.totalPendingMessages > 0 && (
                          <UnitHighlightChip
                            type="button"
                            $color={MESSAGE_ACCENT}
                            $bg="#F0FDFA"
                            $border="rgba(15, 118, 110, 0.38)"
                            onClick={() =>
                              setStatusFilter((prev) =>
                                prev === 'MESSAGES' ? 'ALL' : 'MESSAGES'
                              )
                            }
                            title="Filtrar máquinas com mensagens pendentes de usuários"
                          >
                            <IconMessage size={11} />
                            <span>
                              Mensagens: <strong>{unitOperationalSummary.totalPendingMessages}</strong>
                            </span>
                          </UnitHighlightChip>
                        )}
                        {unitOperationalSummary.idle > 0 && (
                          <UnitHighlightChip
                            type="button"
                            $color="#475569"
                            $bg="#F8FAFC"
                            $border="rgba(100, 116, 139, 0.32)"
                            onClick={() =>
                              setStatusFilter((prev) => (prev === 'IDLE' ? 'ALL' : 'IDLE'))
                            }
                            title="Filtrar máquinas online e ociosas"
                          >
                            <IconMoon size={11} />
                            <span>
                              Ociosos: <strong>{unitOperationalSummary.idle}</strong>
                            </span>
                          </UnitHighlightChip>
                        )}
                      </UnitMetaAlertsRow>
                    )}
                  </RailSection>

                  <RailSection>
                    <RailSectionHead>
                      <span className="sec-title">
                        Setores
                        <span className="sec-meta">({(activeUnit?.sectors || []).length})</span>
                      </span>
                      <div className="sec-actions">
                        {selectedSectorId && (
                          <TextActionBtn
                            type="button"
                            onClick={() => {
                              setSelectedSectorId(null);
                              setCameraMode('ISO');
                            }}
                            title="Voltar para a visão geral da maquete"
                          >
                            <IconRotateCcw size={12} />
                            <span>Geral</span>
                          </TextActionBtn>
                        )}
                        {canManageStructure && activeUnit && (
                          <TextActionBtn
                            type="button"
                            onClick={() => openManagerModal('CREATE_SECTOR')}
                            title="Criar novo setor nesta unidade"
                          >
                            <IconPlus size={12} />
                            <span>Setor</span>
                          </TextActionBtn>
                        )}
                      </div>
                    </RailSectionHead>

                    {(activeUnit?.sectors || []).length === 0 ? (
                      <EmptyNote>
                        Nenhum setor cadastrado.{' '}
                        {canManageStructure && 'Use "+ Setor" para adicionar uma sala.'}
                      </EmptyNote>
                    ) : (
                      <SectorRowList>
                        {(isMultiFloorUnit ? unitFloors : [null]).map((floorGroup) => {
                          const rawList =
                            floorGroup === null
                              ? activeUnit?.sectors || []
                              : (activeUnit?.sectors || []).filter(
                                  (s) => getSectorFloorLevel(s) === floorGroup
                                );
                          const list = [...rawList].sort((a, b) =>
                            fixTextEncoding(a.name || '').localeCompare(
                              fixTextEncoding(b.name || ''),
                              'pt-BR',
                              { numeric: true, sensitivity: 'base' }
                            )
                          );
                          return (
                            <React.Fragment key={`rail-fl-${floorGroup ?? 'all'}`}>
                              {floorGroup !== null && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveFloor(floorGroup);
                                    setSelectedSectorId(null);
                                    setCameraMode('ISO');
                                  }}
                                  style={{
                                    border: 'none',
                                    background:
                                      Number(activeFloor) === floorGroup
                                        ? 'rgba(45, 106, 79, 0.08)'
                                        : 'transparent',
                                    color:
                                      Number(activeFloor) === floorGroup
                                        ? theme.colors.brandPrimary
                                        : theme.colors.textMuted,
                                    fontSize: '0.67rem',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    padding: '4px 6px',
                                    marginTop: floorGroup > 1 ? 6 : 0,
                                    borderRadius: 5,
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    width: '100%',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <span>
                                    {floorGroup === 1 ? '1º Andar (Térreo)' : `${floorGroup}º Andar`}
                                  </span>
                                  <span>{list.length} salas</span>
                                </button>
                              )}
                              {list.map((sec) => {
                                const secNodes = machines.filter(
                                  (m) => Number(m.sector_id) === Number(sec.id)
                                );
                                const isSecSelected = selectedSectorId === sec.id;
                                return (
                                  <SectorListRow
                                    key={sec.id}
                                    $selected={isSecSelected}
                                    onClick={() => {
                                      if (isSecSelected) {
                                        setSelectedSectorId(null);
                                        setCameraMode('ISO');
                                      } else {
                                        if (isMultiFloorUnit) {
                                          setActiveFloor(getSectorFloorLevel(sec));
                                        }
                                        setSelectedSectorId(sec.id);
                                        setCameraMode('SECTOR');
                                      }
                                    }}
                                    title={`Filtrar e aproximar no setor ${fixTextEncoding(sec.name)}`}
                                  >
                                    <div className="s-info">
                                      <div className="s-name">{fixTextEncoding(sec.name)}</div>
                                      <div className="s-code">{sec.code}</div>
                                    </div>
                                    <div className="s-right">
                                      <span className="s-count">{secNodes.length}</span>
                                      <div className="s-controls">
                                        <RailIconBtn
                                          type="button"
                                          title={`Entrar em ${fixTextEncoding(sec.name)} (1ª pessoa)`}
                                          aria-label={`Entrar em ${fixTextEncoding(sec.name)} em primeira pessoa`}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleEnterSector(sec);
                                          }}
                                        >
                                          <IconDoorOpen size={13} />
                                        </RailIconBtn>
                                        {canManageStructure && (
                                          <>
                                            <RailIconBtn
                                              type="button"
                                              title={`Editar setor ${fixTextEncoding(sec.name)}`}
                                              aria-label={`Editar setor ${fixTextEncoding(sec.name)}`}
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                openManagerModal('EDIT_SECTOR', sec);
                                              }}
                                            >
                                              <IconEdit size={13} />
                                            </RailIconBtn>
                                            <RailIconBtn
                                              type="button"
                                              $danger
                                              title={`Excluir setor ${fixTextEncoding(sec.name)}`}
                                              aria-label={`Excluir setor ${fixTextEncoding(sec.name)}`}
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                openManagerModal('DELETE_SECTOR', sec);
                                              }}
                                            >
                                              <IconTrash size={13} />
                                            </RailIconBtn>
                                          </>
                                        )}
                                      </div>
                                    </div>
                                  </SectorListRow>
                                );
                              })}
                            </React.Fragment>
                          );
                        })}
                      </SectorRowList>
                    )}
                  </RailSection>

                  <RailSection>
                    <RailSectionHead>
                      <span className="sec-title">Alertas recentes</span>
                      <span className="sec-meta">
                        {activeAlertCount} {activeAlertCount === 1 ? 'ativo' : 'ativos'}
                      </span>
                    </RailSectionHead>
                    {combinedAlerts.length === 0 ? (
                      <EmptyNote>
                        Nenhum alerta crítico ou de inatividade (&gt;24h) no momento.
                      </EmptyNote>
                    ) : (
                      combinedAlerts.slice(0, 5).map((al) => (
                        <AlertRow
                          key={al.id || al.incident_key}
                          type="button"
                          $severity={al.severity}
                          $clickable={Boolean(al.machine_id)}
                          onClick={() => {
                            if (al.machine_id) {
                              setSelectedMachineId(Number(al.machine_id));
                              setCameraMode('FOCUS');
                              openDrawerForSelection();
                            }
                          }}
                          title={al.machine_id ? 'Clique para focar esta estação' : undefined}
                        >
                          <div className="a-top">
                            <span>{fixTextEncoding(al.hostname || `PC #${al.machine_id}`)}</span>
                            <span className="a-tag">
                              {al.metric_name === 'INACTIVITY_24H' && al.status !== 'RESOLVED'
                                ? 'Inativo >24h'
                                : al.status || al.severity}
                            </span>
                          </div>
                          <div className="a-msg">{fixTextEncoding(al.message)}</div>
                          <div className="a-meta">
                            {fixTextEncoding(al.unit_name || '')}
                            {al.external_ticket_id ? ` · #${al.external_ticket_id}` : ''}
                          </div>
                        </AlertRow>
                      ))
                    )}
                  </RailSection>
                </LeftRailPanel>
              );
            })()}

            {!drawerOpen && diagnostics?.machine && (
              <DrawerReopenChip
                type="button"
                data-drawer-reopen="true"
                onClick={() => openDrawerForSelection()}
                title={`Abrir inspetor de ${fixTextEncoding(diagnostics.machine.hostname)}`}
              >
                <IconMonitor size={14} />
                <span>{fixTextEncoding(diagnostics.machine.hostname)}</span>
              </DrawerReopenChip>
            )}
          </MiddleWorkspace>

          {!isMapFocusMode && (
          <DockShell>
            <DockToggleBtn
              type="button"
              $collapsed={dockCollapsed}
              onClick={() => setDockCollapsed((prev) => !prev)}
              aria-expanded={!dockCollapsed}
              aria-controls="rmm-bottom-dock"
              aria-label={dockCollapsed ? 'Expandir lista de computadores' : 'Recolher lista de computadores'}
            >
              <span className="arrow" aria-hidden="true">
                <IconChevronDown size={13} />
              </span>
              <span>
                {dockCollapsed
                  ? `${machines.length} ${machines.length === 1 ? 'estação' : 'estações'} na unidade`
                  : 'Ocultar estações'}
              </span>
            </DockToggleBtn>

            <BottomMatrixDock id="rmm-bottom-dock" $collapsed={dockCollapsed} aria-hidden={dockCollapsed}>
              <DockControlsBlock>
                <div>
                  <div className="dock-title">{fixTextEncoding(activeUnit?.name || 'Unidade')}</div>
                  <div className="dock-sub">
                    {filteredMachines.length} de {machines.length} estações
                  </div>
                </div>
                <div className="search-wrap">
                  <span className="search-icon">
                    <IconSearch size={13} />
                  </span>
                  <input
                    className="dock-search"
                    type="text"
                    aria-label="Filtrar estações por hostname, usuário, IP ou setor"
                    placeholder="Filtrar hostname, usuário, IP..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </DockControlsBlock>

              {filteredMachines.length === 0 && (
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: theme.colors.textSecondary,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <span>Nenhuma estação encontrada nesta unidade.</span>
                  {auth.user?.role !== 'DEMO' && (
                    <button
                      type="button"
                      onClick={handleDownloadAgent}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        color: theme.colors.brandPrimary,
                        textDecoration: 'underline',
                        fontWeight: 600,
                        fontSize: 'inherit',
                      }}
                    >
                      Baixar Agente (.exe)
                    </button>
                  )}
                </div>
              )}

              {filteredMachines.map((m) => {
                const stColor =
                  theme.colors.status[m.health_status] || theme.colors.status.NORMAL;
                const isSel = selectedMachine?.id === m.id;
                const cpu = Math.min(100, Math.max(0, Number(m.cpu_usage_pct || 0)));
                const ram = Math.min(100, Math.max(0, Number(m.ram_usage_pct || 0)));
                const dsk = Math.min(100, Math.max(0, Number(m.disk_usage_pct || 0)));
                const idleSec = Math.max(0, Math.floor(Number(m.idle_seconds || 0)));
                const isLegacy = isAgentOutdated(m.agent_version, '2.3.0');
                const inact = getInactivityInfo(m, nowTimestamp);
                const offSec = m.last_seen_at
                  ? Math.max(0, Math.floor((nowTimestamp - new Date(m.last_seen_at).getTime()) / 1000))
                  : 0;

                const activityLabel = inact.isInactive24h
                  ? `Inativo >24h (${formatShortDuration(inact.seconds)})`
                  : m.health_status === 'OFFLINE'
                    ? `Desligado há ${formatShortDuration(offSec)}`
                    : isLegacy
                      ? `Ativo (${m.agent_version || '2.2.0'})`
                      : idleSec < 180
                        ? `Em uso (${formatShortDuration(idleSec)})`
                        : `Ocioso há ${formatShortDuration(idleSec)}`;

                const activityColor = inact.isInactive24h
                  ? theme.colors.status.CRITICAL
                  : m.health_status === 'OFFLINE'
                    ? theme.colors.status.OFFLINE
                    : idleSec < 180
                      ? theme.colors.status.NORMAL
                      : theme.colors.status.WARNING;

                const statusText =
                  m.health_status === 'NORMAL'
                    ? 'Online'
                    : m.health_status === 'WARNING'
                      ? 'Atenção'
                      : m.health_status === 'CRITICAL'
                        ? 'Crítico'
                        : 'Offline';

                return (
                  <NodeKeycap
                    key={m.id}
                    type="button"
                    $selected={isSel}
                    $inact={inact.isInactive24h}
                    $prnOk={Boolean(m.spooler_running)}
                      onClick={() => {
                        setSelectedMachineId(m.id);
                        syncFloorForMachine(m);
                        setCameraMode('FOCUS');
                        openDrawerForSelection();
                      }}
                  >
                    <div className="n-top">
                      <span className="n-sector">
                        <StatusDot $color={stColor} />
                        {m.sector_code}
                      </span>
                      <span>{statusText}</span>
                    </div>
                    <div
                      className="n-host"
                      title={
                        m.logged_user && m.health_status !== 'OFFLINE'
                          ? `${m.hostname} · ${m.logged_user}`
                          : m.hostname
                      }
                    >
                      <span>
                        {mapLabelMode === 'USER' && m.health_status !== 'OFFLINE' && m.logged_user
                          ? m.logged_user
                          : m.hostname}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        {Number(m.pending_messages_count || 0) > 0 && (
                          <span
                            title={`${m.pending_messages_count} mensagem(ns) pendente(s)`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 2,
                              padding: '0 5px',
                              borderRadius: 999,
                              background: '#F0FDFA',
                              border: '1px solid rgba(15, 118, 110, 0.4)',
                              color: MESSAGE_ACCENT,
                              fontSize: '0.64rem',
                              fontWeight: 700,
                            }}
                          >
                            <IconMessage size={10} />
                            {m.pending_messages_count}
                          </span>
                        )}
                        <span
                          className="n-prn"
                          title={
                            m.spooler_running
                              ? 'Spooler de impressão ativo'
                              : 'Spooler de impressão parado'
                          }
                        >
                          <IconPrinter size={13} />
                        </span>
                      </span>
                    </div>
                    <div className="n-metrics">
                      CPU {cpu.toFixed(0)}% · RAM {ram.toFixed(0)}% · {m.ip_address}
                    </div>
                    <div className="n-activity" style={{ color: activityColor }}>
                      {inact.isInactive24h && <IconAlertTriangle size={12} />}
                      <span>{activityLabel}</span>
                    </div>
                    <div className="n-bars">
                      <div className="bar-track" title={`CPU: ${cpu.toFixed(0)}%`}>
                        <i style={{ width: `${cpu}%`, background: theme.colors.status.NORMAL }} />
                      </div>
                      <div className="bar-track" title={`RAM: ${ram.toFixed(0)}%`}>
                        <i style={{ width: `${ram}%`, background: theme.colors.brandPrimaryLight }} />
                      </div>
                      <div className="bar-track" title={`Disco: ${dsk.toFixed(0)}%`}>
                        <i style={{ width: `${dsk}%`, background: theme.colors.status.OFFLINE }} />
                      </div>
                    </div>
                  </NodeKeycap>
                );
              })}
            </BottomMatrixDock>
          </DockShell>
          )}
          </MapMainColumn>

          {(!leftRailCollapsed || (drawerOpen && diagnostics)) && (
            <FloatingOverlayBackdrop
              onClick={() => {
                setLeftRailCollapsed(true);
                handleExitFocusMode();
              }}
              aria-hidden="true"
            />
          )}

          {drawerOpen && diagnostics && (
            <DiagnosticDrawer
              token={auth.token}
              diagnostics={diagnostics}
              units={units}
              chatMessages={chatMessages}
              taskCatalog={taskCatalog}
              currentUser={auth.user || { name: 'Operador', role: 'VIEWER' }}
              requestedTab={drawerTabRequest}
              policySyncNonce={policySyncNonce}
              remoteSyncNonce={remoteSyncNonce}
              energySyncNonce={energySyncNonce}
              softwareSyncNonce={softwareSyncNonce}
              healthThresholds={healthThresholds}
              onManageMachinePolicies={(targetMachine) => {
                setSettingsInitialSection('POLICIES');
                setPolicyTargetMachine(targetMachine || null);
                setActiveModule('SETTINGS');
              }}
              onOpenRemoteSettings={() => {
                setSettingsInitialSection('REMOTE');
                setActiveModule('SETTINGS');
              }}
              onOpenMachineAudit={
                auth.user?.role === 'ADMIN_N2'
                  ? (targetMachine) => {
                      if (!targetMachine?.id) return;
                      setAuditTargetRequest({
                        machineId: Number(targetMachine.id),
                        hostname: targetMachine.hostname || '',
                        ipAddress: targetMachine.ip_address || '',
                        unitName: targetMachine.unit_name || '',
                        sectorName: targetMachine.sector_name || '',
                        nonce: Date.now(),
                      });
                      setActiveModule('MONITORING');
                    }
                  : null
              }
              onDispatchTask={handleDispatchTask}
              onLoadPrinters={handleLoadPrinters}
              onRefreshTelemetryNow={auth.user?.role === 'DEMO' ? null : handleRefreshTelemetryNow}
              onUpdateMachineAgent={handleUpdateMachineAgent}
              onSendMessage={handleSendMessage}
              onAckMessages={handleAckMachineMessages}
              onUpdateLocation={handleUpdateLocation}
              onDeleteMachine={handleDeleteMachine}
              onFocusCamera={() => setCameraMode('FOCUS')}
              onClose={handleExitFocusMode}
            />
          )}
        </MapStageRow>
        ) : (
          <ModuleStage $lockScroll={activeModule === 'MESSAGES'}>
            <Suspense fallback={<ModuleLoading>Carregando módulo...</ModuleLoading>}>
              {activeModule === 'NETWORK' && (
                <NetworkOverviewView
                  units={units}
                  allMachines={activeMachines}
                  networkDevices={networkDevices}
                  energyByUnit={energyByUnit}
                  nowTimestamp={nowTimestamp}
                  socketConnected={socketConnected}
                  onOpenUnitInMap={handleOpenUnitFromOverview}
                  onOpenInventoryWithFilter={handleOpenInventoryFromOverview}
                  onOpenMachineChatInMap={handleOpenUnitChatFromOverview}
                  onRefreshFleet={() => loadAllData(auth.token, selectedUnitId, selectedMachineId)}
                />
              )}
              {activeModule === 'ANALYTICS' && (
                <AnalyticsDashboardView
                  token={auth.token}
                  units={units}
                  allMachines={activeMachines}
                  networkDevices={networkDevices}
                  alerts={alerts}
                  networkAlerts={networkAlerts}
                  nowTimestamp={nowTimestamp}
                  socketConnected={socketConnected}
                  onOpenInventoryWithFilter={handleOpenInventoryFromOverview}
                  onOpenMachineInMap={handleOpenMachineInMap}
                  onOpenMonitoring={() => setActiveModule('MONITORING')}
                  onOpenEnergy={() => {
                    setMonitoringInitialTab('ENERGY');
                    setActiveModule('MONITORING');
                  }}
                  latestAgentVersion={agentInfo?.latest_version || '2.22.0-native-exe'}
                  onRefreshFleet={() => loadAllData(auth.token, selectedUnitId, selectedMachineId)}
                />
              )}
              {activeModule === 'MESSAGES' && (
                <MessagesInboxView
                  token={auth.token}
                  currentUser={auth.user}
                  units={units}
                  allMachines={allMachines}
                  alerts={alerts}
                  nowTimestamp={nowTimestamp}
                  targetMachineRequest={inboxTargetRequest}
                  latestMessageEvent={latestMessageEvent}
                  latestAckEvent={latestAckEvent}
                  latestDeliveredEvent={latestDeliveredEvent}
                  latestTaskEvent={latestTaskEvent}
                  onOpenMachineInMap={handleOpenMachineInMap}
                  onRefreshUnits={() =>
                    rmmApi.getUnits(auth.token).then((uRes) => setUnits(uRes.units || [])).catch(() => {})
                  }
                />
              )}
              {activeModule === 'INVENTORY' && (
                <InventoryView
                  token={auth.token}
                  units={units}
                  allMachines={allMachines}
                  networkDevices={networkDevices}
                  networkSyncNonce={networkSyncNonce}
                  softwareSyncNonce={softwareSyncNonce}
                  hardwareSyncNonce={hardwareSyncNonce}
                  initialTab={inventoryInitialTab}
                  onConsumeInitialTab={() => setInventoryInitialTab(null)}
                  filterRequest={inventoryFilterRequest}
                  onConsumeFilterRequest={() => setInventoryFilterRequest(null)}
                  unseenHardwareCount={
                    auth.user?.role === 'ADMIN_N2' ? unseenHardwareChangesCount : 0
                  }
                  onMarkHardwareChangesSeen={handleMarkHardwareChangesSeen}
                  latestDiscoveryEvent={latestDiscoveryEvent}
                  currentUser={auth.user}
                  latestAgentVersion={agentInfo?.latest_version || '2.18.0-native-exe'}
                  inspectedMachineId={inventoryInspectId}
                  onInspectMachine={(m) => {
                    if (m?.id) setInventoryInspectId(Number(m.id));
                  }}
                  onOpenMachineInMap={handleOpenMachineInMap}
                  onOpenUnitInMap={(unitId, netDevId) => {
                    const u = units.find((x) => Number(x.id) === Number(unitId));
                    if (u) handleOpenUnitFromOverview(u);
                    if (netDevId) setSelectedNetworkDeviceId(netDevId);
                  }}
                  onUpdateLocation={handleUpdateLocation}
                  onRevokeMachine={handleRevokeMachine}
                  onDeleteMachine={handleDeleteMachine}
                  onRefreshFleet={() => loadAllData(auth.token, selectedUnitId, selectedMachineId)}
                />
              )}
              {activeModule === 'INVENTORY' && inventoryInspectId && inventoryDiagnostics && (
                <>
                  <InventoryMobileBackdrop
                    onClick={() => setInventoryInspectId(null)}
                    aria-hidden="true"
                  />
                  <InventoryDrawerHost data-inventory-inspector-host="true">
                    <DiagnosticDrawer
                      token={auth.token}
                      diagnostics={inventoryDiagnostics}
                      units={units}
                      chatMessages={inventoryChatMessages}
                      taskCatalog={taskCatalog}
                      currentUser={auth.user || { name: 'Operador', role: 'VIEWER' }}
                      policySyncNonce={policySyncNonce}
                      remoteSyncNonce={remoteSyncNonce}
                      energySyncNonce={energySyncNonce}
                      softwareSyncNonce={softwareSyncNonce}
                      healthThresholds={healthThresholds}
                      onManageMachinePolicies={(targetMachine) => {
                        setSettingsInitialSection('POLICIES');
                        setPolicyTargetMachine(targetMachine || null);
                        setActiveModule('SETTINGS');
                      }}
                      onOpenRemoteSettings={() => {
                        setSettingsInitialSection('REMOTE');
                        setActiveModule('SETTINGS');
                      }}
                      onOpenMachineAudit={
                        auth.user?.role === 'ADMIN_N2'
                          ? (targetMachine) => {
                              if (!targetMachine?.id) return;
                              setAuditTargetRequest({
                                machineId: Number(targetMachine.id),
                                hostname: targetMachine.hostname || '',
                                ipAddress: targetMachine.ip_address || '',
                                unitName: targetMachine.unit_name || '',
                                sectorName: targetMachine.sector_name || '',
                                nonce: Date.now(),
                              });
                              setActiveModule('MONITORING');
                            }
                          : null
                      }
                      onDispatchTask={async (machineId, taskCode) => {
                        const res = await handleDispatchTask(machineId, taskCode);
                        refreshInventoryInspector(machineId);
                        return res;
                      }}
                      onLoadPrinters={handleLoadPrinters}
                      onRefreshTelemetryNow={
                        auth.user?.role === 'DEMO'
                          ? null
                          : async (machineId) => {
                              const res = await handleRefreshTelemetryNow(machineId);
                              refreshInventoryInspector(machineId);
                              return res;
                            }
                      }
                      onUpdateMachineAgent={async (machineId) => {
                        const res = await handleUpdateMachineAgent(machineId);
                        refreshInventoryInspector(machineId);
                        return res;
                      }}
                      onSendMessage={async (machineId, text) => {
                        const res = await handleSendMessage(machineId, text);
                        refreshInventoryInspector(machineId);
                        return res;
                      }}
                      onAckMessages={async (machineId) => {
                        await handleAckMachineMessages(machineId);
                        setInventoryDiagnostics((prev) =>
                          prev?.machine && Number(prev.machine.id) === Number(machineId)
                            ? { ...prev, machine: { ...prev.machine, pending_messages_count: 0 } }
                            : prev
                        );
                      }}
                      onUpdateLocation={async (machineId, payload) => {
                        const res = await handleUpdateLocation(machineId, payload);
                        refreshInventoryInspector(machineId);
                        return res;
                      }}
                      onDeleteMachine={async (machineId) => {
                        const res = await handleDeleteMachine(machineId);
                        setInventoryInspectId(null);
                        return res;
                      }}
                      onFocusCamera={() => {
                        if (inspectedInventoryMachine) {
                          handleOpenMachineInMap(inspectedInventoryMachine);
                        }
                      }}
                      onClose={() => setInventoryInspectId(null)}
                    />
                  </InventoryDrawerHost>
                </>
              )}
              {activeModule === 'MONITORING' && (
                <MonitoringAuditView
                  token={auth.token}
                  units={units}
                  allMachines={allMachines}
                  alerts={alerts}
                  networkAlerts={networkAlerts}
                  currentUser={auth.user}
                  latestAuditEvent={latestAuditEvent}
                  auditTargetRequest={auditTargetRequest}
                  onConsumeAuditTarget={() => setAuditTargetRequest(null)}
                  initialTab={monitoringInitialTab}
                  onConsumeInitialTab={() => setMonitoringInitialTab(null)}
                  energySyncNonce={energySyncNonce}
                  unseenAlertsCount={globalOpenAlertsCount}
                  onMarkAlertsSeen={handleMarkAlertsSeen}
                  onOpenMachineInMap={handleOpenMachineInMap}
                  onOpenEnergySettings={() => {
                    setEnergyInitialSubTab('TARIFF');
                    setSettingsInitialSection('ENERGY');
                    setActiveModule('SETTINGS');
                  }}
                  onOpenPowerSchedules={() => {
                    setEnergyInitialSubTab('SHUTDOWN');
                    setSettingsInitialSection('ENERGY');
                    setActiveModule('SETTINGS');
                  }}
                  onRefreshFleet={() => loadAllData(auth.token, selectedUnitId, selectedMachineId)}
                  onAlertResolvedLocally={({ alerts: resolvedMachineAlerts, networkAlerts: resolvedNetAlerts }) => {
                    if (Array.isArray(resolvedMachineAlerts) && resolvedMachineAlerts.length > 0) {
                      setAlerts((prev) => {
                        const map = new Map(prev.map((a) => [Number(a.id), a]));
                        for (const r of resolvedMachineAlerts) {
                          map.set(Number(r.id), { ...(map.get(Number(r.id)) || {}), ...r });
                        }
                        return [...map.values()].sort(
                          (x, y) =>
                            (Date.parse(y.triggered_at || y.created_at || '') || 0) -
                            (Date.parse(x.triggered_at || x.created_at || '') || 0)
                        );
                      });
                    }
                    if (Array.isArray(resolvedNetAlerts) && resolvedNetAlerts.length > 0) {
                      setNetworkAlerts((prev) => {
                        const map = new Map(prev.map((a) => [Number(a.id), a]));
                        for (const r of resolvedNetAlerts) {
                          map.set(Number(r.id), { ...(map.get(Number(r.id)) || {}), ...r, status: 'RESOLVED' });
                        }
                        return [...map.values()];
                      });
                    }
                  }}
                />
              )}
              {activeModule === 'SETTINGS' && (
                <SettingsView
                  token={auth.token}
                  currentUser={auth.user}
                  units={units}
                  allMachines={allMachines}
                  agentInfo={agentInfo}
                  onDownloadAgent={auth.user?.role === 'DEMO' ? null : handleDownloadAgent}
                  onUpdateAllAgents={auth.user?.role === 'ADMIN_N2' ? handleRunUpdateAllAgents : null}
                  onRevokeMachine={handleRevokeMachine}
                  initialSection={settingsInitialSection}
                  energyInitialSubTab={energyInitialSubTab}
                  policySyncNonce={policySyncNonce}
                  remoteSyncNonce={remoteSyncNonce}
                  powerSyncNonce={powerSyncNonce}
                  policyTargetMachine={policyTargetMachine}
                  onClearPolicyTarget={() => setPolicyTargetMachine(null)}
                  healthThresholds={healthThresholds}
                  onHealthThresholdsUpdated={(saved) => {
                    if (saved) setHealthThresholds(saved);
                    loadAllData(auth.token, selectedUnitId, selectedMachineId);
                  }}
                />
              )}
            </Suspense>
          </ModuleStage>
        )}

        <MobileBottomNav aria-label="Navegação rápida móvel" data-mobile-bottom-nav="true">
          <MobileBottomBtn
            type="button"
            $active={activeModule === 'ANALYTICS'}
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModule('ANALYTICS');
            }}
          >
            <IconPieChart size={18} />
            <span>Dashboard</span>
          </MobileBottomBtn>
          <MobileBottomBtn
            type="button"
            $active={activeModule === 'MAP'}
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModule('MAP');
            }}
          >
            <IconMap size={18} />
            <span>Mapa</span>
          </MobileBottomBtn>
          <MobileBottomBtn
            type="button"
            $active={activeModule === 'MESSAGES'}
            $badgeTone="msg"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModule('MESSAGES');
            }}
          >
            <IconMessage size={18} />
            <span>Mensagens</span>
            {globalPendingMessagesCount > 0 && (
              <span className="b-badge">{globalPendingMessagesCount > 99 ? '99+' : globalPendingMessagesCount}</span>
            )}
          </MobileBottomBtn>
          <MobileBottomBtn
            type="button"
            $active={activeModule === 'INVENTORY'}
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveModule('INVENTORY');
            }}
          >
            <IconClipboardList size={18} />
            <span>Inventário</span>
          </MobileBottomBtn>
          <MobileBottomBtn
            type="button"
            $active={
              activeModule === 'NETWORK' ||
              activeModule === 'MONITORING' ||
              activeModule === 'SETTINGS' ||
              mobileMenuOpen
            }
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <IconMenu size={18} />
            <span>Mais</span>
            {globalOpenAlertsCount > 0 && (
              <span className="b-badge">{globalOpenAlertsCount > 99 ? '99+' : globalOpenAlertsCount}</span>
            )}
          </MobileBottomBtn>
        </MobileBottomNav>

        {mobileMenuOpen && (
          <MobileNavBackdrop
            data-mobile-nav-backdrop="true"
            onClick={() => setMobileMenuOpen(false)}
          >
            <MobileNavSheet
              role="dialog"
              aria-modal="true"
              aria-label="Menu de navegação Pulso RMM"
              data-mobile-nav-sheet="true"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="m-sheet-head">
                <BrandCluster>
                  <BrandMark size={24} />
                  <div className="brand-copy">
                    <span className="brand-title">Pulso RMM</span>
                    <span style={{ fontSize: '0.7rem', color: theme.colors.textSecondary }}>
                      {socketConnected ? 'Tempo real ativo' : 'Reconectando'}
                    </span>
                  </div>
                </BrandCluster>
                <SubtleIconBtn
                  type="button"
                  $iconOnly
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Fechar menu"
                  style={{ width: 38, height: 38 }}
                >
                  <IconClose size={18} />
                </SubtleIconBtn>
              </div>

              <div className="m-user-card">
                <span className="m-avatar">{getInitials(auth.user.name)}</span>
                <div className="m-user-meta">
                  <span className="m-user-name">{formatOperatorName(auth.user.name)}</span>
                  <span className="m-user-role">
                    {ROLE_DISPLAY[auth.user.role] || auth.user.role} · {auth.user.email}
                  </span>
                </div>
              </div>

              <div className="m-nav-list">
                <span className="m-nav-section-label">Módulos</span>
                <MobileNavItemBtn
                  type="button"
                  $active={activeModule === 'ANALYTICS'}
                  onClick={() => {
                    setActiveModule('ANALYTICS');
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="item-left">
                    <IconPieChart size={17} />
                    <span>Dashboard</span>
                  </span>
                </MobileNavItemBtn>
                <MobileNavItemBtn
                  type="button"
                  $active={activeModule === 'NETWORK'}
                  onClick={() => {
                    setActiveModule('NETWORK');
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="item-left">
                    <IconActivity size={17} />
                    <span>Rede (NOC)</span>
                  </span>
                </MobileNavItemBtn>
                <MobileNavItemBtn
                  type="button"
                  $active={activeModule === 'MAP'}
                  onClick={() => {
                    setActiveModule('MAP');
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="item-left">
                    <IconMap size={17} />
                    <span>Mapa 3D</span>
                  </span>
                </MobileNavItemBtn>
                <MobileNavItemBtn
                  type="button"
                  $active={activeModule === 'MESSAGES'}
                  onClick={() => {
                    setActiveModule('MESSAGES');
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="item-left">
                    <IconMessage size={17} />
                    <span>Mensagens</span>
                  </span>
                  {globalPendingMessagesCount > 0 && (
                    <span className="item-badge msg">{globalPendingMessagesCount}</span>
                  )}
                </MobileNavItemBtn>
                <MobileNavItemBtn
                  type="button"
                  $active={activeModule === 'INVENTORY'}
                  onClick={() => {
                    setActiveModule('INVENTORY');
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="item-left">
                    <IconClipboardList size={17} />
                    <span>Inventário</span>
                  </span>
                </MobileNavItemBtn>
                <MobileNavItemBtn
                  type="button"
                  $active={activeModule === 'MONITORING'}
                  onClick={() => {
                    setActiveModule('MONITORING');
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="item-left">
                    <IconBell size={17} />
                    <span>Monitoramento</span>
                  </span>
                  {globalOpenAlertsCount > 0 && (
                    <span className="item-badge">{globalOpenAlertsCount}</span>
                  )}
                </MobileNavItemBtn>
                <MobileNavItemBtn
                  type="button"
                  $active={activeModule === 'SETTINGS'}
                  onClick={() => {
                    setActiveModule('SETTINGS');
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="item-left">
                    <IconSettings size={17} />
                    <span>Configurações</span>
                  </span>
                </MobileNavItemBtn>

                {canManageStructure && activeModule === 'MAP' && (
                  <>
                    <span className="m-nav-section-label">Unidade atual</span>
                    <MobileNavItemBtn
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openManagerModal('CREATE_UNIT');
                      }}
                    >
                      <span className="item-left">
                        <IconPlus size={17} />
                        <span>Nova unidade de saúde</span>
                      </span>
                    </MobileNavItemBtn>
                    {activeUnit && (
                      <MobileNavItemBtn
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          openManagerModal('EDIT_UNIT');
                        }}
                      >
                        <span className="item-left">
                          <IconEdit size={17} />
                          <span>Editar unidade selecionada</span>
                        </span>
                      </MobileNavItemBtn>
                    )}
                  </>
                )}
              </div>

              <div className="m-sheet-footer">
                {auth.user?.role !== 'DEMO' && (
                  <MobileNavItemBtn
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleDownloadAgent();
                    }}
                  >
                    <span className="item-left">
                      <IconDownload size={17} />
                      <span>Baixar Agente (.exe)</span>
                    </span>
                  </MobileNavItemBtn>
                )}
                {auth.user?.role === 'ADMIN_N2' && (
                  <MobileNavItemBtn
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSettingsInitialSection('AGENTS');
                      setActiveModule('SETTINGS');
                    }}
                  >
                    <span className="item-left">
                      <IconUploadCloud size={17} />
                      <span>Atualizar agentes (OTA)</span>
                    </span>
                  </MobileNavItemBtn>
                )}
                <MobileNavItemBtn
                  type="button"
                  $danger
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout('');
                  }}
                >
                  <span className="item-left">
                    <IconLogout size={17} />
                    <span>Encerrar sessão</span>
                  </span>
                </MobileNavItemBtn>
              </div>
            </MobileNavSheet>
          </MobileNavBackdrop>
        )}
      </HudOverlay>

      <UnitSectorManagerModal
        isOpen={managerModal.isOpen}
        initialMode={managerModal.mode}
        units={units}
        activeUnit={activeUnit}
        targetSector={managerModal.targetSector}
        machines={machines}
        onClose={closeManagerModal}
        onCreateUnit={handleCreateUnit}
        onUpdateUnit={handleUpdateUnit}
        onDeleteUnit={handleDeleteUnit}
        onCreateSector={handleCreateSector}
        onUpdateSector={handleUpdateSector}
        onDeleteSector={handleDeleteSector}
        onApplyCorporateTemplate={
          auth.user?.role === 'ADMIN_N2' ? handleApplyCorporateTemplate : null
        }
        onReorganizeUnitLayout={
          auth.user?.role === 'ADMIN_N2' ? handleReorganizeUnitLayout : null
        }
        defaultFloorLevel={activeFloor !== 'ALL' ? Number(activeFloor) : 1}
      />

      {selectedNetworkDeviceId && activeModule === 'MAP' && (
        <NetworkDeviceDrawer
          token={auth.token}
          deviceId={selectedNetworkDeviceId}
          currentUser={auth.user}
          syncNonce={networkSyncNonce}
          onClose={() => setSelectedNetworkDeviceId(null)}
          onDeletedDevice={() => {
            setSelectedNetworkDeviceId(null);
            loadAllData(auth.token, selectedUnitId, selectedMachineId);
          }}
          onUpdatedDevice={() => loadAllData(auth.token, selectedUnitId, selectedMachineId)}
          onOpenProbeMachine={(machineId) => {
            setSelectedNetworkDeviceId(null);
            const m = allMachines.find((x) => Number(x.id) === Number(machineId));
            if (m) handleOpenMachineInMap(m);
          }}
        />
      )}

      {quickSearchOpen && (
        <QuickSearchBackdrop onClick={() => setQuickSearchOpen(false)}>
          <QuickSearchCard
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Busca rápida global"
            data-global-search-modal="true"
          >
            <div className="qs-input-row">
              <IconSearch size={16} />
              <input
                ref={quickSearchInputRef}
                type="text"
                placeholder="Buscar estação por hostname, usuário, IP, MAC, serial ou impressora..."
                value={quickSearchQuery}
                onChange={(e) => {
                  setQuickSearchQuery(e.target.value);
                  setQuickSearchIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setQuickSearchIndex((prev) =>
                      quickSearchResults.length === 0 ? 0 : (prev + 1) % quickSearchResults.length
                    );
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setQuickSearchIndex((prev) =>
                      quickSearchResults.length === 0
                        ? 0
                        : (prev - 1 + quickSearchResults.length) % quickSearchResults.length
                    );
                  } else if (e.key === 'Enter' && quickSearchResults[quickSearchIndex]) {
                    e.preventDefault();
                    handleSelectQuickResult(quickSearchResults[quickSearchIndex]);
                  }
                }}
              />
              <kbd>ESC</kbd>
            </div>
            <div className="qs-list">
              {quickSearchResults.length === 0 ? (
                <div className="qs-empty">
                  Nenhuma estação ou ativo de rede encontrado para &ldquo;{quickSearchQuery}&rdquo;.
                </div>
              ) : (
                quickSearchResults.map((item, idx) => (
                  <QuickSearchResultBtn
                    key={item.key}
                    type="button"
                    $dot={item.dot}
                    $active={idx === quickSearchIndex}
                    onMouseEnter={() => setQuickSearchIndex(idx)}
                    onClick={() => handleSelectQuickResult(item)}
                  >
                    <span className="qr-left">
                      <span className="qr-dot" />
                      <span className="qr-copy">
                        <span className="qr-title">{item.title}</span>
                        <span className="qr-sub">{item.subtitle || 'Sem unidade vinculada'}</span>
                      </span>
                    </span>
                    <span className="qr-right">{item.right}</span>
                  </QuickSearchResultBtn>
                ))
              )}
            </div>
            <div className="qs-foot">
              <span>↑↓ navegar · Enter abrir no Mapa 3D</span>
              <span>{quickSearchResults.length} resultado(s)</span>
            </div>
          </QuickSearchCard>
        </QuickSearchBackdrop>
      )}

      {auth.user?.role === 'ADMIN_N2' && hardwareChangeToast && (
        <HardwareAlertToast
          role="status"
          aria-live="polite"
          $downgrade={Boolean(hardwareChangeToast.has_downgrade)}
        >
          <div className="toast-head">
            <span className="toast-badge">
              <IconAlertTriangle size={13} />
              {hardwareChangeToast.has_downgrade
                ? 'REDUÇÃO / REMOÇÃO DE HARDWARE'
                : 'ALTERAÇÃO DE HARDWARE'}
            </span>
            <span className="toast-host">
              {hardwareChangeToast.hostname || `PC #${hardwareChangeToast.machine_id || ''}`}
            </span>
          </div>
          <div className="toast-msg">
            {hardwareChangeToast.summary ||
              'Alteração física de hardware detectada pela telemetria.'}
          </div>
          <div className="toast-actions">
            <button
              type="button"
              className="toast-btn"
              onClick={() => setHardwareChangeToast(null)}
            >
              Fechar
            </button>
            <button
              type="button"
              className="toast-btn primary"
              onClick={() => {
                setInventoryInitialTab('CHANGES');
                setActiveModule('INVENTORY');
                setHardwareChangeToast(null);
              }}
            >
              Ver alterações
            </button>
          </div>
        </HardwareAlertToast>
      )}
    </ThemeProvider>
  );
}
