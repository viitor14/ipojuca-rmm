import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding, isAgentOutdated } from '../styles/theme';
import {
  deriveMachineOperationalState,
  formatChassisLabel,
  resolveMachineChassis,
  resolveNominalRamGb,
} from '../utils/machineState';
import { buildPrintingReportPdfHtml } from '../utils/printingReportPdf';
import { comparePtBr, sortByLabel } from '../utils/sortOptions';
import { copyTextToClipboard } from '../utils/clipboard';
import { rmmApi } from '../services/api';
import { NetworkDevicesView } from './NetworkDevicesView';
import { FleetChartsPanel } from './FleetChartsPanel';
import {
  NO_NEIGHBORHOOD_KEY,
  formatNeighborhoodLabel,
  getUnitNeighborhoodKey,
  resolveUnitNeighborhood,
} from './UnitNeighborhoodPicker';
import {
  IconDownload,
  IconRefresh,
  IconSearch,
  IconCopy,
  IconCheck,
  IconMapPin,
  IconEdit,
  IconBan,
  IconShieldCheck,
  IconBuilding,
  IconLayers,
  IconClose,
  IconChevronDown,
  IconChevronRight,
  IconTrash,
  IconPrinter,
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
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({ $primary, theme }) =>
      $primary ? theme.colors.brandPrimaryHover : theme.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const KpiBand = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const KpiCell = styled.div`
  padding: 15px 18px;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 1366px) {
    padding: 12px 14px;
  }

  @media (max-width: 900px) {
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
    background: ${({ $color }) => $color || '#1E2420'};
  }

  .k-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({ theme }) => theme.colors.textPrimary};
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textMuted};
    font-variant-numeric: tabular-nums;
  }
`;

const QuantPanel = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const QuantColumn = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  &:last-child {
    border-right: none;
  }

  @media (max-width: 980px) {
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    &:last-child {
      border-bottom: none;
    }
  }
`;

const QuantHead = styled.div`
  padding: 13px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};

  .q-title {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    min-width: 0;

    span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .q-meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .q-count {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const ResetPill = styled.button`
  border: 1px solid rgba(45, 106, 79, 0.28);
  background: rgba(45, 106, 79, 0.08);
  color: ${({ theme }) => theme.colors.brandPrimary};
  border-radius: 999px;
  padding: 2px 8px;
  font-size: 0.69rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: rgba(45, 106, 79, 0.16);
  }
`;

const QuantList = styled.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`;

const QuantRow = styled.button`
  position: relative;
  width: 100%;
  text-align: left;
  border: none;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  background: ${({ $active }) => ($active ? '#F1F7F4' : 'transparent')};
  padding: 10px 18px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 5px;
  transition: background 140ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 6px;
    bottom: 6px;
    width: 3px;
    border-radius: 0 2px 2px 0;
    background: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : 'transparent'};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({ $active, theme }) =>
      $active ? '#E7F2EC' : theme.colors.bgSurfaceSubtle};
  }

  .qr-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
  }

  .qr-name-wrap {
    min-width: 0;
    display: flex;
    align-items: baseline;
    gap: 6px;
  }

  .qr-name {
    font-size: 0.82rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-sub {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.68rem;
    color: ${({ theme }) => theme.colors.textMuted};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-total {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    flex-shrink: 0;
  }

  .qr-pct {
    font-weight: 500;
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-left: 5px;
  }

  .qr-bar-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .qr-track {
    flex: 1;
    height: 6px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.07);
    overflow: hidden;
    display: flex;
  }

  .qr-seg {
    height: 100%;
    transition: width 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .qr-breakdown {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    flex-shrink: 0;
  }
`;

const TabBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  flex-wrap: wrap;

  .tabs-left {
    display: flex;
    align-items: center;
    gap: 20px;
    max-width: 100%;
    overflow-x: auto;
    white-space: nowrap;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const SoftwareKpiBand = styled(KpiBand)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const SoftwareExpandBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({ $open, theme }) =>
      $open ? theme.colors.brandPrimary : theme.colors.borderStrong};
  background: ${({ $open }) =>
    $open ? 'rgba(45, 106, 79, 0.10)' : 'transparent'};
  color: ${({ $open, theme }) =>
    $open ? theme.colors.brandPrimary : theme.colors.textPrimary};
  font-size: 0.73rem;
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.sans};
  cursor: pointer;
  white-space: nowrap;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
    color: ${({ theme }) => theme.colors.brandPrimary};
  }

  .sw-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 700;
  }
`;

const SoftwareMachinesBox = styled.div`
  padding: 12px 16px;
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border-top: 1px dashed ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 8px;

  .swm-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .swm-tabs {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .swm-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 8px;
  }
`;

const SoftwareMachineCard = styled.div`
  padding: 8px 11px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  .swm-left {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .swm-host {
    background: none;
    border: none;
    padding: 0;
    text-align: left;
    font-size: 0.77rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.brandPrimary};
    cursor: pointer;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    &:hover {
      text-decoration: underline;
    }
  }

  .swm-loc {
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .swm-right {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;
  }

  .swm-ver {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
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

const RevokedFilterBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $active }) =>
      $active ? 'rgba(200, 30, 30, 0.48)' : 'rgba(200, 30, 30, 0.24)'};
  background: ${({ $active }) =>
    $active ? 'rgba(200, 30, 30, 0.13)' : 'rgba(200, 30, 30, 0.04)'};
  color: #b91c1c;
  font-size: 0.76rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  white-space: nowrap;
  transition: all 140ms ease;

  &:hover {
    background: rgba(200, 30, 30, 0.11);
    border-color: rgba(200, 30, 30, 0.44);
  }
`;

const CategoryPillRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`;

const CategoryPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, $warn }) =>
      $active
        ? $warn
          ? 'rgba(185, 28, 28, 0.45)'
          : 'rgba(45, 106, 79, 0.45)'
        : 'rgba(30, 36, 32, 0.12)'};
  background: ${({ $active, $warn }) =>
    $active
      ? $warn
        ? 'rgba(185, 28, 28, 0.1)'
        : 'rgba(45, 106, 79, 0.1)'
      : '#FFFFFF'};
  color: ${({ $active, $warn, theme }) =>
    $active ? ($warn ? '#B91C1C' : theme.colors.brandPrimary) : theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  transition: all 140ms ease;

  .p-count {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    padding: 1px 6px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.06);
    color: inherit;
  }

  &:hover {
    border-color: rgba(45, 106, 79, 0.35);
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const HostLinkBtn = styled.button`
  border: none;
  background: none;
  padding: 0;
  font: inherit;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.brandPrimary};
  cursor: pointer;
  text-align: left;

  &:hover {
    text-decoration: underline;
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
  -webkit-overflow-scrolling: touch;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.78rem;

  thead th {
    text-align: left;
    padding: 9px 10px;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textSecondary};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 10px 10px;
    border-bottom: 1px solid rgba(30, 36, 32, 0.06);
    vertical-align: middle;
  }

  @media (max-width: 1366px) {
    font-size: 0.75rem;
    thead th {
      padding: 8px 7px;
      font-size: 0.65rem;
    }
    tbody td {
      padding: 8px 7px;
    }
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  tbody tr:hover {
    background: #f9faf8;
  }

  .host-btn {
    background: none;
    border: none;
    padding: 0;
    font-size: 0.81rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    text-align: left;
    white-space: nowrap;

    &:hover {
      color: ${({ theme }) => theme.colors.brandPrimary};
      text-decoration: underline;
    }
  }

  .sub-line {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 2px;
    max-width: 190px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mono {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
  }
`;

const StatusBadge = styled.span`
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

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;

const CopyChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 4px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

const RowActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`;

const MoreMenuBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 5px;
  border: 1px solid ${({ $open, theme }) =>
    $open ? theme.colors.brandPrimary : theme.colors.borderSubtle};
  background: ${({ $open, theme }) =>
    $open ? theme.colors.brandPrimarySubtle : theme.colors.bgSurface};
  color: ${({ $open, theme }) =>
    $open ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    border-color: ${({ theme }) => theme.colors.borderStrong};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const FloatingRowMenu = styled.div`
  position: fixed;
  z-index: 120;
  min-width: 196px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: 8px;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.16);
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const FloatingRowMenuItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({ $danger, $accent, theme }) =>
    $danger
      ? theme.colors.status.CRITICAL
      : $accent
        ? theme.colors.brandPrimary
        : theme.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({ $danger, theme }) =>
      $danger ? 'rgba(200, 30, 30, 0.08)' : theme.colors.bgSurfaceSubtle};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const FilterToggleBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.borderSubtle};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimarySubtle : theme.colors.bgSurface};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandPrimary};
  }

  .f-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.67rem;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.brandPrimary};
    color: #ffffff;
  }
`;

const AdvancedFiltersRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};

  select {
    height: 32px;
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.76rem;
    padding: 0 9px;
    flex: 1 1 150px;
    max-width: 215px;

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.1);
    }
  }
`;

const ActiveChipsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  .ac-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 24px;
    padding: 0 8px;
    border-radius: 999px;
    border: 1px solid rgba(45, 106, 79, 0.25);
    background: rgba(45, 106, 79, 0.08);
    color: ${({ theme }) => theme.colors.brandPrimary};
    font-size: 0.7rem;
    font-weight: 600;

    button {
      border: none;
      background: none;
      padding: 0;
      color: inherit;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      opacity: 0.75;

      &:hover {
        opacity: 1;
      }
    }
  }

  .ac-count {
    margin-left: auto;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const ClickableKpiCell = styled(KpiCell).attrs({ as: 'button', type: 'button' })`
  width: 100%;
  text-align: left;
  border-top: none;
  border-left: none;
  border-bottom: none;
  background: ${({ $active, $color }) =>
    $active ? `${$color || '#2D6A4F'}12` : 'transparent'};
  box-shadow: ${({ $active, $color }) =>
    $active ? `inset 0 -3px 0 ${$color || '#2D6A4F'}` : 'none'};
  cursor: pointer;
  transition: background 140ms ease, box-shadow 140ms ease;

  &:hover {
    background: ${({ $active, $color, theme }) =>
      $active ? `${$color || '#2D6A4F'}1A` : theme.colors.bgSurfaceSubtle};
  }

  .k-inline-chip {
    display: inline-flex;
    align-items: center;
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 0.66rem;
    font-weight: 700;
    border: 1px solid ${({ $chipActive }) =>
      $chipActive ? 'rgba(194, 65, 12, 0.45)' : 'rgba(100, 116, 139, 0.25)'};
    background: ${({ $chipActive }) =>
      $chipActive ? 'rgba(234, 88, 12, 0.14)' : 'rgba(100, 116, 139, 0.08)'};
    color: ${({ $chipActive }) => ($chipActive ? '#C2410C' : '#475569')};
    cursor: pointer;
    margin-left: 4px;
  }
`;

const AnalyticsBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .ab-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .ab-filter-note {
    font-size: 0.69rem;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    background: rgba(45, 106, 79, 0.09);
    color: ${({ theme }) => theme.colors.brandPrimary};
  }

  .ab-right {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
`;

const SegmentedToggle = styled.div`
  display: inline-flex;
  padding: 2px;
  border-radius: 7px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  gap: 2px;

  button {
    height: 26px;
    padding: 0 9px;
    border: none;
    border-radius: 5px;
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.71rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;

    &.active {
      background: ${({ theme }) => theme.colors.brandPrimarySubtle};
      color: ${({ theme }) => theme.colors.brandPrimary};
      font-weight: 700;
    }
  }
`;

const StatusStack = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`;

const ReasonHint = styled.span`
  font-weight: 700;
  color: ${({ $critical }) => ($critical ? '#B91C1C' : '#92400E')};
`;

const NeutralRevokedPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  margin-top: 2px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, $hasItems }) =>
      $active
        ? 'rgba(200, 30, 30, 0.5)'
        : $hasItems
          ? 'rgba(200, 30, 30, 0.25)'
          : 'rgba(100, 116, 139, 0.2)'};
  background: ${({ $active, $hasItems }) =>
    $active
      ? 'rgba(200, 30, 30, 0.14)'
      : $hasItems
        ? 'rgba(200, 30, 30, 0.06)'
        : 'rgba(100, 116, 139, 0.06)'};
  color: ${({ $hasItems }) => ($hasItems ? '#B91C1C' : '#64748B')};
  font-size: 0.66rem;
  font-weight: 700;
  cursor: pointer;
  width: fit-content;
`;

const MiniActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ $danger, $accent, theme }) =>
    $danger
      ? theme.colors.status.CRITICAL
      : $accent
        ? theme.colors.brandPrimary
        : theme.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({ $danger, theme }) =>
      $danger ? 'rgba(200, 30, 30, 0.08)' : theme.colors.bgSurfaceHover};
    border-color: ${({ $danger, theme }) =>
      $danger ? 'rgba(200, 30, 30, 0.32)' : theme.colors.borderStrong};
    color: ${({ $danger, theme }) =>
      $danger ? theme.colors.status.CRITICAL : theme.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const EmptyBox = styled.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.82rem;
`;

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const ModalCard = styled.div`
  width: 100%;
  max-width: 440px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  .m-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    h3 {
      font-size: 0.96rem;
      font-weight: 700;
    }
  }

  .m-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    label {
      font-size: 0.74rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.textSecondary};
    }
    select,
    input {
      height: 36px;
      border-radius: 7px;
      border: 1px solid ${({ theme }) => theme.colors.borderStrong};
      background: ${({ theme }) => theme.colors.bgSurface};
      color: ${({ theme }) => theme.colors.textPrimary};
      padding: 0 10px;
      font-size: 0.82rem;
    }
  }

  .m-err {
    padding: 8px 10px;
    border-radius: 6px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    color: #991b1b;
    font-size: 0.76rem;
    font-weight: 600;
  }

  .m-foot {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }
`;

const SoftwareSubTabBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, $warn, theme }) =>
      $active
        ? $warn
          ? 'rgba(180, 83, 9, 0.45)'
          : theme.colors.brandPrimary
        : theme.colors.borderSubtle};
  background: ${({ $active, $warn }) =>
    $active
      ? $warn
        ? 'rgba(180, 83, 9, 0.11)'
        : 'rgba(45, 106, 79, 0.10)'
      : 'transparent'};
  color: ${({ $active, $warn, theme }) =>
    $active
      ? $warn
        ? '#B45309'
        : theme.colors.brandPrimary
      : theme.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({ $warn, theme }) => ($warn ? '#B45309' : theme.colors.brandPrimary)};
    color: ${({ $warn, theme }) => ($warn ? '#B45309' : theme.colors.brandPrimary)};
  }
`;

const ChassisQuickRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`;

const ChassisQuickPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active }) =>
      $active ? 'rgba(45, 106, 79, 0.38)' : 'rgba(30, 36, 32, 0.11)'};
  background: ${({ $active }) => ($active ? 'rgba(45, 106, 79, 0.11)' : '#FFFFFF')};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

  .cq-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 700;
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textPrimary};
  }

  &:hover {
    border-color: rgba(45, 106, 79, 0.36);
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }
`;

const HardwareSummaryGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
  }
`;

const HwMiniCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 13px 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;

  .hw-head {
    display: flex;
    flex-direction: column;
    gap: 1px;

    h4 {
      margin: 0;
      font-size: 0.83rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.textPrimary};
    }

    span {
      font-size: 0.7rem;
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }

  .hw-body {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
  }

  .hw-legend {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
    min-width: 0;
  }

  .hw-row {
    width: 100%;
    border: none;
    background: transparent;
    padding: 3px 6px;
    margin: 0 -6px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    cursor: pointer;
    text-align: left;
    transition: background 120ms ease;

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
      color: ${({ theme }) => theme.colors.textPrimary};
    }

    &[data-active='true'] {
      background: rgba(45, 106, 79, 0.1);
      color: ${({ theme }) => theme.colors.textPrimary};
      font-weight: 700;
    }

    &:disabled {
      cursor: default;
    }

    .lbl {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .val {
      font-family: ${({ theme }) => theme.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.textPrimary};
      white-space: nowrap;
    }
  }
`;

const StatusQuickBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .sq-pills {
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
  }

  .sq-hint {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textMuted};
    white-space: nowrap;
  }
`;

const StatusQuickPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 29px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, $tone }) =>
      $active
        ? $tone === 'danger'
          ? '#B91C1C'
          : $tone === 'warn'
            ? '#B45309'
            : '#1E2420'
        : $tone === 'warn'
          ? 'rgba(180, 83, 9, 0.28)'
          : $tone === 'danger'
            ? 'rgba(185, 28, 28, 0.25)'
            : 'rgba(30, 36, 32, 0.12)'};
  background: ${({ $active, $tone }) =>
    $active
      ? $tone === 'danger'
        ? '#B91C1C'
        : $tone === 'warn'
          ? '#B45309'
          : '#1E2420'
      : $tone === 'warn'
        ? 'rgba(180, 83, 9, 0.08)'
        : $tone === 'danger'
          ? 'rgba(185, 28, 28, 0.06)'
          : '#FFFFFF'};
  color: ${({ $active, $tone, theme }) =>
    $active
      ? '#FFFFFF'
      : $tone === 'warn'
        ? '#92400E'
        : $tone === 'danger'
          ? '#991B1B'
          : theme.colors.textSecondary};
  font-size: 0.73rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

  .sq-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 700;
    opacity: ${({ $active }) => ($active ? 0.92 : 0.85)};
  }

  &:hover {
    border-color: ${({ $tone, theme }) =>
      $tone === 'danger'
        ? 'rgba(185, 28, 28, 0.5)'
        : $tone === 'warn'
          ? 'rgba(180, 83, 9, 0.5)'
          : theme.colors.borderStrong};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }
`;

function MiniRingSvg({ segments = [], size = 68, stroke = 9, centerLabel = '0' }) {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const total = segments.reduce((acc, s) => acc + Math.max(0, Number(s.value || 0)), 0);
  let offset = 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ flexShrink: 0 }}
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#E4E8E5"
        strokeWidth={stroke}
      />
      {total > 0 &&
        segments.map((seg, i) => {
          const val = Math.max(0, Number(seg.value || 0));
          if (val <= 0) return null;
          const dash = (val / total) * circ;
          const el = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={-offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              strokeLinecap="butt"
            />
          );
          offset += dash;
          return el;
        })}
      <text
        x="50%"
        y="52%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#1E2420"
        fontSize="14"
        fontWeight="700"
        fontFamily="'JetBrains Mono', monospace"
      >
        {centerLabel}
      </text>
    </svg>
  );
}

function matchesRamFilter(machine, ramFilter) {
  if (!ramFilter || ramFilter === 'ALL') return true;
  const ramGb = resolveNominalRamGb(machine);
  if (ramFilter === 'UNKNOWN') return ramGb <= 0;
  const target = Number(ramFilter);
  if (!Number.isFinite(target) || target <= 0) return true;
  return ramGb === target;
}

function matchesDiskFilter(machine, diskFilter) {
  if (!diskFilter || diskFilter === 'ALL') return true;
  const dt = String(machine?.disk_type || '').toLowerCase();
  if (diskFilter === 'HDD') return /\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(dt);
  if (diskFilter === 'NVME') return dt.includes('nvme');
  if (diskFilter === 'SSD') return dt.includes('ssd') || dt.includes('nvme');
  return true;
}

function matchesOsFilter(machine, osFilter) {
  if (!osFilter || osFilter === 'ALL') return true;
  const os = String(machine?.os_version || '').toLowerCase();
  if (osFilter === 'WIN11') return /windows\s*11/.test(os);
  if (osFilter === 'WIN10') return /windows\s*10/.test(os);
  if (osFilter === 'SERVER') return /server/.test(os);
  if (osFilter === 'OTHER') {
    return !/windows\s*11/.test(os) && !/windows\s*10/.test(os) && !/server/.test(os);
  }
  return true;
}

const STATUS_META = {
  NORMAL: { label: 'Online', color: '#2D6A4F', bg: 'rgba(45, 106, 79, 0.11)' },
  WARNING: { label: 'Atenção', color: '#B45309', bg: 'rgba(180, 83, 9, 0.11)' },
  CRITICAL: { label: 'Crítico', color: '#C81E1E', bg: 'rgba(200, 30, 30, 0.10)' },
  OFFLINE: { label: 'Offline', color: '#64748B', bg: 'rgba(100, 116, 139, 0.12)' },
};

const FIELD_LABELS = {
  hostname: 'Hostname',
  ram_total_mb: 'Memória RAM',
  ram_total_gb: 'Memória RAM',
  ram_gb: 'Memória RAM',
  disk_total_gb: 'Disco total',
  disk_gb: 'Disco total',
  disk_type: 'Tipo de disco',
  cpu_model: 'Processador',
  manufacturer: 'Fabricante',
  model: 'Modelo do equipamento',
  hardware_model: 'Modelo do equipamento',
  serial_number: 'Número de série',
  mac_address: 'Endereço MAC',
  ip_address: 'Endereço IP',
  os_version: 'Sistema Operacional',
  agent_uuid: 'Rebind de agente',
};

const OEM_JUNK_RE =
  /^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|chassis|sku|invalid|n\/a|-+|0+|system manufacturer)$/i;

function cleanHardwareModel(model, hardwareModel, cpuModel) {
  const candidates = [model, hardwareModel];
  for (const raw of candidates) {
    const trimmed = fixTextEncoding(String(raw || '')).trim();
    if (trimmed && !OEM_JUNK_RE.test(trimmed)) return trimmed;
  }
  const cpu = fixTextEncoding(String(cpuModel || '')).trim();
  if (cpu && !OEM_JUNK_RE.test(cpu)) return cpu;
  return 'Modelo não informado';
}

function formatOfflineAgo(machine) {
  const st = deriveMachineOperationalState(machine);
  if (!st.hasValidLastSeen || st.offlineSeconds === null) {
    return 'Sem comunicação registrada';
  }
  const secs = st.offlineSeconds;
  if (secs < 60) return 'Desligado agora';
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `Desligado há ${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `Desligado há ${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `Sem comunicação há ${days} ${days === 1 ? 'dia' : 'dias'}`;
}

function parseIpv4Number(ip) {
  const clean = String(ip || '').trim();
  const match = clean.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!match) return null;
  const parts = [match[1], match[2], match[3], match[4]].map(Number);
  if (parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return ((parts[0] * 256 + parts[1]) * 256 + parts[2]) * 256 + parts[3];
}

function getLastSeenTimestamp(m) {
  if (!m?.last_seen_at) return null;
  const ts = Date.parse(m.last_seen_at);
  return Number.isFinite(ts) ? ts : null;
}

function getMachineStatusSortScore(m) {
  const st = m?.health_status;
  if (st === 'CRITICAL') {
    const peak = Math.max(
      Number(m?.cpu_usage_pct || 0),
      Number(m?.ram_usage_pct || 0),
      Number(m?.disk_usage_pct || 0)
    );
    return { rank: 4, detail: peak };
  }
  if (st === 'WARNING') {
    const peak = Math.max(
      Number(m?.cpu_usage_pct || 0),
      Number(m?.ram_usage_pct || 0),
      Number(m?.disk_usage_pct || 0)
    );
    return { rank: 3, detail: peak };
  }
  if (st === 'OFFLINE') {
    const offSec = deriveMachineOperationalState(m).offlineSeconds;
    return { rank: 2, detail: offSec === null ? Number.MAX_SAFE_INTEGER : offSec };
  }
  const peak = Math.max(
    Number(m?.cpu_usage_pct || 0),
    Number(m?.ram_usage_pct || 0),
    Number(m?.disk_usage_pct || 0)
  );
  return { rank: 1, detail: peak };
}

const SortHeaderBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  padding: 0;
  margin: 0;
  font: inherit;
  text-transform: inherit;
  letter-spacing: inherit;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textMuted};
  cursor: pointer;
  white-space: nowrap;
  transition: color 120ms ease;

  &:hover {
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
    border-radius: 3px;
  }

  svg {
    flex-shrink: 0;
  }
`;

function SortArrows({ active, dir }) {
  const upColor = active && dir === 'asc' ? '#2D6A4F' : 'currentColor';
  const downColor = active && dir === 'desc' ? '#2D6A4F' : 'currentColor';
  return (
    <svg width="9" height="12" viewBox="0 0 9 12" aria-hidden="true">
      <path
        d="M4.5 1L8 4.8H1L4.5 1Z"
        fill={upColor}
        opacity={active && dir === 'asc' ? 1 : 0.28}
      />
      <path
        d="M4.5 11L1 7.2H8L4.5 11Z"
        fill={downColor}
        opacity={active && dir === 'desc' ? 1 : 0.28}
      />
    </svg>
  );
}

function getAlertHighlights(machine) {
  const result = { cpu: false, ram: false, disk: false, extraLabel: null };
  const status = machine?.health_status;
  if (status !== 'WARNING' && status !== 'CRITICAL') return result;

  const cpu = Number(machine?.cpu_usage_pct || 0);
  const ram = Number(machine?.ram_usage_pct || 0);
  const dsk = Number(machine?.disk_usage_pct || 0);
  const temp = Number(machine?.cpu_temp_c || 0);
  const rawReason = String(machine?.health_reason || '').trim();

  if (cpu >= 80) result.cpu = true;
  if (ram >= 80) result.ram = true;
  if (dsk >= 80) result.disk = true;

  if (/cpu|processador/i.test(rawReason)) result.cpu = true;
  if (/ram|mem[oó]ria/i.test(rawReason)) result.ram = true;
  if (/disco|disk|armazen/i.test(rawReason)) result.disk = true;

  if (temp >= 75 || /temp/i.test(rawReason)) {
    result.extraLabel = temp > 0 ? `Temp ${Math.round(temp)}°C` : 'Temp';
  } else if (/spooler/i.test(rawReason)) {
    result.extraLabel = 'Spooler';
  }

  if (!result.cpu && !result.ram && !result.disk && !result.extraLabel) {
    const maxVal = Math.max(cpu, ram, dsk);
    if (maxVal > 0) {
      if (dsk === maxVal) result.disk = true;
      else if (ram === maxVal) result.ram = true;
      else result.cpu = true;
    } else if (rawReason && !/normal/i.test(rawReason)) {
      result.extraLabel = rawReason.length > 22 ? `${rawReason.slice(0, 21)}…` : rawReason;
    }
  }

  return result;
}

const CHANGE_CATEGORY_OPTIONS = [
  { key: 'HARDWARE', label: 'Peças físicas' },
  { key: 'MEMORY', label: 'Memória RAM' },
  { key: 'STORAGE', label: 'Disco / SSD' },
  { key: 'CPU', label: 'Processador' },
  { key: 'IDENTITY', label: 'Modelo / Serial' },
  { key: 'NETWORK', label: 'IP / Rede' },
  { key: 'SYSTEM', label: 'Sistema / Host' },
  { key: 'ALL', label: 'Todas' },
];

function formatChangeValue(fieldName, val) {
  if (val === null || val === undefined || val === '') return '—';
  const f = String(fieldName || '').toLowerCase();
  if (f === 'ram_total_mb') {
    const mb = Number(val);
    if (Number.isFinite(mb) && mb > 0) {
      const gb = resolveNominalRamGb({ ram_total_mb: mb });
      return gb ? `${gb} GB (${mb} MB)` : `${mb} MB`;
    }
  }
  if (f === 'ram_total_gb' || f === 'disk_total_gb') {
    const num = Number(val);
    if (Number.isFinite(num) && num > 0) return `${num} GB`;
  }
  return String(val);
}

function getDirectionBadge(row) {
  if (!row) return { label: 'Troca', bg: 'rgba(180, 83, 9, 0.1)', color: '#B45309' };
  if (row.is_hardware === false) {
    return { label: 'Rotina', bg: 'rgba(100, 116, 139, 0.1)', color: '#475569' };
  }
  if (row.direction === 'DOWNGRADE') {
    return { label: 'Redução / Remoção', bg: 'rgba(185, 28, 28, 0.12)', color: '#B91C1C' };
  }
  if (row.direction === 'UPGRADE') {
    return { label: 'Upgrade', bg: 'rgba(45, 106, 79, 0.11)', color: '#2D6A4F' };
  }
  return { label: 'Troca física', bg: 'rgba(180, 83, 9, 0.1)', color: '#B45309' };
}

function sanitizeCsvCell(value) {
  let str = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  // Proteção @security contra CSV Formula Injection (Excel / LibreOffice)
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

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
  });
}

export function InventoryView({
  token,
  units = [],
  allMachines = [],
  networkDevices = [],
  networkSyncNonce = 0,
  softwareSyncNonce = 0,
  hardwareSyncNonce = 0,
  initialTab = null,
  onConsumeInitialTab = null,
  filterRequest = null,
  onConsumeFilterRequest = null,
  unseenHardwareCount = 0,
  onMarkHardwareChangesSeen = null,
  latestDiscoveryEvent = null,
  currentUser,
  latestAgentVersion = '2.10.0-native-exe',
  inspectedMachineId = null,
  onInspectMachine = null,
  onOpenMachineInMap,
  onOpenUnitInMap,
  onUpdateLocation,
  onRevokeMachine,
  onDeleteMachine,
  onRefreshFleet,
}) {
  const [activeTab, setActiveTab] = useState('EQUIPMENT');
  const [search, setSearch] = useState('');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState('ALL');
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [chassisFilter, setChassisFilter] = useState('ALL');
  const [ramFilter, setRamFilter] = useState('ALL');
  const [diskTypeFilter, setDiskTypeFilter] = useState('ALL');
  const [osFilter, setOsFilter] = useState('ALL');
  const [versionFilter, setVersionFilter] = useState('ALL');
  const [machineSort, setMachineSort] = useState({ key: 'hostname', dir: 'asc' });
  const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(() => {
    try {
      const saved = window.localStorage.getItem('pulso_inv_charts_open');
      return saved === null ? true : saved === '1';
    } catch {
      return true;
    }
  });
  const [analyticsView, setAnalyticsView] = useState('CHARTS'); // 'CHARTS' | 'LIST'
  const [openRowMenu, setOpenRowMenu] = useState(null); // { id, top, right }
  const [copiedKey, setCopiedKey] = useState('');
  const [changes, setChanges] = useState([]);
  const [changeCategory, setChangeCategory] = useState('HARDWARE');
  const [changeCounts, setChangeCounts] = useState({
    ALL: 0,
    HARDWARE: 0,
    MEMORY: 0,
    STORAGE: 0,
    CPU: 0,
    IDENTITY: 0,
    NETWORK: 0,
    SYSTEM: 0,
    DOWNGRADE: 0,
  });
  const [latestHwChangeId, setLatestHwChangeId] = useState(0);
  const [changesLoading, setChangesLoading] = useState(false);
  const [changeSearch, setChangeSearch] = useState('');
  const [softwareCatalog, setSoftwareCatalog] = useState([]);
  const [inventoriedMachinesList, setInventoriedMachinesList] = useState([]);
  const [softwareSummary, setSoftwareSummary] = useState({
    distinct_titles: 0,
    total_installations: 0,
    inventoried_machines: 0,
    total_machines: 0,
    user_scope_installations: 0,
  });
  const [softwareLoading, setSoftwareLoading] = useState(false);
  const [softwareSearch, setSoftwareSearch] = useState('');
  const [softwareUnitFilter, setSoftwareUnitFilter] = useState('ALL');
  const [softwareScopeFilter, setSoftwareScopeFilter] = useState('ALL');
  const [softwareSort, setSoftwareSort] = useState('ALPHA'); // 'ALPHA' | 'COUNT'
  const [expandedSoftwareKey, setExpandedSoftwareKey] = useState(null);
  const [expandedSoftwareView, setExpandedSoftwareView] = useState('INSTALLED'); // 'INSTALLED' | 'MISSING'
  const [expandedSoftwareSearch, setExpandedSoftwareSearch] = useState('');
  const [moveModal, setMoveModal] = useState({
    open: false,
    machine: null,
    unitId: '',
    sectorId: '',
    busy: false,
    error: '',
  });
  const [revokeBusyId, setRevokeBusyId] = useState(null);
  const [permDeleteModal, setPermDeleteModal] = useState({
    open: false,
    machine: null,
    busy: false,
    error: '',
  });
  const [printReportModal, setPrintReportModal] = useState({
    open: false,
    preset: 'CURRENT_MONTH',
    startDate: '',
    endDate: '',
    unitId: 'ALL',
    sectorId: 'ALL',
    busy: false,
    error: '',
  });

  const isAdmin = currentUser?.role === 'ADMIN_N2';
  const isDemo = currentUser?.role === 'DEMO';
  const canMove = isAdmin || currentUser?.role === 'TECH_N1';
  const printersCount = useMemo(
    () => networkDevices.filter((d) => d.device_type === 'PRINTER').length,
    [networkDevices]
  );
  const nonPrinterNetworkCount = useMemo(
    () => networkDevices.filter((d) => d.device_type !== 'PRINTER').length,
    [networkDevices]
  );

  const loadChanges = async () => {
    if (!token) return;
    setChangesLoading(true);
    try {
      const res = await rmmApi.getInventoryChanges(token, {
        category: changeCategory,
        limit: 200,
      });
      setChanges(res.changes || []);
      if (res.counts) {
        setChangeCounts((prev) => ({ ...prev, ...res.counts }));
      }
      if (typeof res.latest_hardware_change_id === 'number') {
        setLatestHwChangeId(res.latest_hardware_change_id);
      }
    } catch {
      setChanges([]);
    } finally {
      setChangesLoading(false);
    }
  };

  useEffect(() => {
    loadChanges();
  }, [token, changeCategory, hardwareSyncNonce]);

  useEffect(() => {
    if (initialTab === 'CHANGES') {
      setActiveTab('CHANGES');
      onConsumeInitialTab?.();
    }
  }, [initialTab, onConsumeInitialTab]);

  useEffect(() => {
    if (!filterRequest?.nonce) return;
    setActiveTab(filterRequest.tab || 'EQUIPMENT');
    setSearch(filterRequest.search || '');
    setNeighborhoodFilter('ALL');
    setUnitFilter(filterRequest.unitId ? String(filterRequest.unitId) : 'ALL');
    setSectorFilter('ALL');
    setStatusFilter(filterRequest.status || 'ALL');
    setChassisFilter(filterRequest.chassis || 'ALL');
    setRamFilter(filterRequest.ram || 'ALL');
    setDiskTypeFilter(filterRequest.diskType || 'ALL');
    setOsFilter(filterRequest.os || 'ALL');
    setVersionFilter(filterRequest.version || 'ALL');
    if (
      (filterRequest.ram && filterRequest.ram !== 'ALL') ||
      (filterRequest.diskType && filterRequest.diskType !== 'ALL') ||
      (filterRequest.os && filterRequest.os !== 'ALL') ||
      (filterRequest.chassis && filterRequest.chassis !== 'ALL') ||
      (filterRequest.version && filterRequest.version !== 'ALL')
    ) {
      setAdvancedFiltersOpen(true);
    }
    onConsumeFilterRequest?.();
  }, [filterRequest, onConsumeFilterRequest]);

  useEffect(() => {
    try {
      window.localStorage.setItem('pulso_inv_charts_open', analyticsOpen ? '1' : '0');
    } catch {
      // ignore
    }
  }, [analyticsOpen]);

  useEffect(() => {
    if (!openRowMenu) return undefined;
    const onClose = () => setOpenRowMenu(null);
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenRowMenu(null);
    };
    window.addEventListener('click', onClose);
    window.addEventListener('scroll', onClose, true);
    window.addEventListener('resize', onClose);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', onClose);
      window.removeEventListener('scroll', onClose, true);
      window.removeEventListener('resize', onClose);
      window.removeEventListener('keydown', onKey);
    };
  }, [openRowMenu]);

  useEffect(() => {
    if (activeTab === 'CHANGES' && onMarkHardwareChangesSeen) {
      onMarkHardwareChangesSeen(latestHwChangeId);
    }
  }, [activeTab, latestHwChangeId, onMarkHardwareChangesSeen]);

  const loadFleetSoftware = async () => {
    if (!token) return;
    setSoftwareLoading(true);
    try {
      const res = await rmmApi.getFleetSoftware(token, {
        unitId: softwareUnitFilter !== 'ALL' ? softwareUnitFilter : null,
        scope: softwareScopeFilter !== 'ALL' ? softwareScopeFilter : null,
      });
      setSoftwareCatalog(Array.isArray(res?.catalog) ? res.catalog : []);
      setInventoriedMachinesList(
        Array.isArray(res?.inventoried_machines_list) ? res.inventoried_machines_list : []
      );
      if (res?.summary) {
        setSoftwareSummary(res.summary);
      }
    } catch {
      setSoftwareCatalog([]);
      setInventoriedMachinesList([]);
    } finally {
      setSoftwareLoading(false);
    }
  };

  useEffect(() => {
    loadFleetSoftware();
  }, [token, softwareUnitFilter, softwareScopeFilter, softwareSyncNonce]);

  const filteredSoftwareCatalog = useMemo(() => {
    const q = softwareSearch.trim().toLowerCase();
    const list = !q
      ? softwareCatalog
      : softwareCatalog.filter((item) => {
          const versionsText = (item.versions || []).join(' ');
          const hostsText = (item.machines || []).map((m) => m.hostname).join(' ');
          const hay = `${item.software_name || ''} ${item.publisher || ''} ${versionsText} ${hostsText}`.toLowerCase();
          return hay.includes(q);
        });
    return [...list].sort((a, b) => {
      if (softwareSort === 'COUNT') {
        const diff = Number(b.machine_count || 0) - Number(a.machine_count || 0);
        if (diff !== 0) return diff;
      }
      return fixTextEncoding(a.software_name || '').localeCompare(
        fixTextEncoding(b.software_name || ''),
        'pt-BR',
        { numeric: true, sensitivity: 'base' }
      );
    });
  }, [softwareCatalog, softwareSearch, softwareSort]);

  // Bairros disponíveis para filtragem no Inventário
  const availableNeighborhoods = useMemo(() => {
    const map = new Map();
    for (const u of units) {
      const key = getUnitNeighborhoodKey(u);
      const entry = map.get(key) || { key, label: formatNeighborhoodLabel(key), count: 0 };
      entry.count += 1;
      map.set(key, entry);
    }
    return [...map.values()].sort((a, b) => {
      if (a.key === NO_NEIGHBORHOOD_KEY) return 1;
      if (b.key === NO_NEIGHBORHOOD_KEY) return -1;
      return comparePtBr(a.label, b.label);
    });
  }, [units]);

  const sortedUnits = useMemo(() => sortByLabel(units, (u) => u.name), [units]);

  const unitsInSelectedNeighborhood = useMemo(() => {
    if (neighborhoodFilter === 'ALL') return sortedUnits;
    return sortedUnits.filter((u) => getUnitNeighborhoodKey(u) === neighborhoodFilter);
  }, [sortedUnits, neighborhoodFilter]);

  const allowedUnitIdSet = useMemo(
    () => new Set(unitsInSelectedNeighborhood.map((u) => Number(u.id))),
    [unitsInSelectedNeighborhood]
  );

  const activeMachines = useMemo(
    () => allMachines.filter((m) => !Number(m.is_revoked)),
    [allMachines]
  );

  const revokedMachines = useMemo(
    () => allMachines.filter((m) => Number(m.is_revoked)),
    [allMachines]
  );

  const matchesBaseContextFilters = (
    m,
    { ignoreUnit = false, ignoreSector = false, ignoreChassis = false } = {}
  ) => {
    if (neighborhoodFilter !== 'ALL' && !allowedUnitIdSet.has(Number(m.unit_id))) return false;
    if (!ignoreUnit && unitFilter !== 'ALL' && Number(m.unit_id) !== Number(unitFilter)) return false;
    if (!ignoreSector && sectorFilter !== 'ALL' && Number(m.sector_id) !== Number(sectorFilter)) return false;
    if (!ignoreChassis && chassisFilter !== 'ALL' && resolveMachineChassis(m) !== chassisFilter) return false;
    if (!matchesRamFilter(m, ramFilter)) return false;
    if (!matchesDiskFilter(m, diskTypeFilter)) return false;
    if (!matchesOsFilter(m, osFilter)) return false;
    const q = search.trim().toLowerCase();
    if (q) {
      const hay = [
        m.hostname,
        m.logged_user,
        m.logged_user_display,
        formatChassisLabel(m),
        m.ip_address,
        m.mac_address,
        m.serial_number,
        m.cpu_model,
        m.model,
        m.hardware_model,
        m.disk_type,
        m.os_version,
        m.unit_name,
        m.unit_neighborhood,
        m.sector_name,
        m.sector_code,
      ]
        .map((v) => fixTextEncoding(String(v || '')).toLowerCase())
        .join(' ');
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  // Máquinas ativas filtradas pelo contexto (exclui statusFilter para KPIs clicáveis permanecerem consistentes)
  const contextFilteredMachines = useMemo(
    () => activeMachines.filter((m) => matchesBaseContextFilters(m)),
    [
      activeMachines,
      neighborhoodFilter,
      allowedUnitIdSet,
      unitFilter,
      sectorFilter,
      chassisFilter,
      ramFilter,
      diskTypeFilter,
      osFilter,
      versionFilter,
      search,
      latestAgentVersion,
    ]
  );

  // Quantitativo por Unidade (reativo aos filtros de bairro/hardware/busca, mantendo todas as unidades clicáveis)
  const unitCounts = useMemo(() => {
    const map = new Map();
    for (const u of unitsInSelectedNeighborhood) {
      map.set(Number(u.id), {
        id: Number(u.id),
        name: fixTextEncoding(u.name),
        code: u.code || '',
        neighborhood: resolveUnitNeighborhood(u),
        total: 0,
        normal: 0,
        warning: 0,
        critical: 0,
        offline: 0,
      });
    }
    for (const m of activeMachines) {
      if (!matchesBaseContextFilters(m, { ignoreUnit: true, ignoreSector: true })) continue;
      const uid = Number(m.unit_id);
      if (!map.has(uid)) {
        map.set(uid, {
          id: uid,
          name: fixTextEncoding(m.unit_name || `Unidade #${uid}`),
          code: '',
          neighborhood: fixTextEncoding(m.unit_neighborhood || ''),
          total: 0,
          normal: 0,
          warning: 0,
          critical: 0,
          offline: 0,
        });
      }
      const row = map.get(uid);
      row.total += 1;
      if (m.health_status === 'CRITICAL') row.critical += 1;
      else if (m.health_status === 'WARNING') row.warning += 1;
      else if (m.health_status === 'OFFLINE') row.offline += 1;
      else row.normal += 1;
    }
    return Array.from(map.values()).sort(
      (a, b) => b.total - a.total || a.name.localeCompare(b.name)
    );
  }, [
    unitsInSelectedNeighborhood,
    activeMachines,
    neighborhoodFilter,
    allowedUnitIdSet,
    chassisFilter,
    ramFilter,
    diskTypeFilter,
    osFilter,
    versionFilter,
    search,
    latestAgentVersion,
  ]);

  // Quantitativo por Setor (reativo aos filtros de bairro/unidade/hardware/busca, mantendo setores irmãos clicáveis)
  const sectorCounts = useMemo(() => {
    const map = new Map();
    const targetUnits =
      unitFilter === 'ALL'
        ? unitsInSelectedNeighborhood
        : unitsInSelectedNeighborhood.filter((u) => Number(u.id) === Number(unitFilter));

    for (const u of targetUnits) {
      for (const s of u.sectors || []) {
        map.set(Number(s.id), {
          id: Number(s.id),
          unitId: Number(u.id),
          unitName: fixTextEncoding(u.name),
          name: fixTextEncoding(s.name),
          code: s.code || '',
          total: 0,
          normal: 0,
          warning: 0,
          critical: 0,
          offline: 0,
        });
      }
    }

    for (const m of activeMachines) {
      if (!matchesBaseContextFilters(m, { ignoreSector: true })) continue;
      const sid = Number(m.sector_id);
      if (!map.has(sid)) {
        map.set(sid, {
          id: sid,
          unitId: Number(m.unit_id),
          unitName: fixTextEncoding(m.unit_name || ''),
          name: fixTextEncoding(m.sector_name || `Setor #${sid}`),
          code: m.sector_code || '',
          total: 0,
          normal: 0,
          warning: 0,
          critical: 0,
          offline: 0,
        });
      }
      const row = map.get(sid);
      row.total += 1;
      if (m.health_status === 'CRITICAL') row.critical += 1;
      else if (m.health_status === 'WARNING') row.warning += 1;
      else if (m.health_status === 'OFFLINE') row.offline += 1;
      else row.normal += 1;
    }

    return Array.from(map.values()).sort(
      (a, b) => b.total - a.total || a.name.localeCompare(b.name)
    );
  }, [
    unitsInSelectedNeighborhood,
    activeMachines,
    unitFilter,
    neighborhoodFilter,
    allowedUnitIdSet,
    chassisFilter,
    ramFilter,
    diskTypeFilter,
    osFilter,
    versionFilter,
    search,
    latestAgentVersion,
  ]);

  const maxUnitTotal = Math.max(1, ...unitCounts.map((u) => u.total));
  const maxSectorTotal = Math.max(1, ...sectorCounts.map((s) => s.total));

  const kpis = useMemo(() => {
    let online = 0;
    let normal = 0;
    let warning = 0;
    let critical = 0;
    let offline = 0;
    let offline24h = 0;
    let outdated = 0;
    let desktops = 0;
    let laptops = 0;
    for (const m of contextFilteredMachines) {
      const ch = resolveMachineChassis(m);
      if (ch === 'LAPTOP') laptops += 1;
      else if (ch === 'DESKTOP') desktops += 1;
      if (m.health_status === 'OFFLINE') {
        offline += 1;
        if (deriveMachineOperationalState(m).isOffline24h) offline24h += 1;
      } else {
        online += 1;
        if (m.health_status === 'CRITICAL') critical += 1;
        else if (m.health_status === 'WARNING') warning += 1;
        else normal += 1;
      }
      if (m.agent_version && isAgentOutdated(m.agent_version, latestAgentVersion)) {
        outdated += 1;
      }
    }
    return {
      total: contextFilteredMachines.length,
      online,
      normal,
      warning,
      critical,
      attention: warning + critical,
      offline,
      offline24h,
      outdated,
      desktops,
      laptops,
    };
  }, [contextFilteredMachines, latestAgentVersion]);

  const chassisCounts = useMemo(() => {
    const counts = {
      ALL: 0,
      LAPTOP: 0,
      DESKTOP: 0,
      MINI_PC: 0,
      ALL_IN_ONE: 0,
      SERVER: 0,
    };
    for (const m of activeMachines) {
      if (!matchesBaseContextFilters(m, { ignoreChassis: true })) continue;
      counts.ALL += 1;
      const ch = resolveMachineChassis(m);
      if (counts[ch] !== undefined) counts[ch] += 1;
    }
    return counts;
  }, [
    activeMachines,
    neighborhoodFilter,
    allowedUnitIdSet,
    unitFilter,
    sectorFilter,
    ramFilter,
    diskTypeFilter,
    osFilter,
    search,
  ]);

  const hardwareSummary = useMemo(() => {
    const ram = { gb4: 0, gb8: 0, gb16Plus: 0, unknown: 0, total: 0 };
    const os = { win11: 0, win10: 0, other: 0, total: 0 };
    const disk = { ssd: 0, hdd: 0, unknown: 0, total: 0 };
    for (const m of contextFilteredMachines) {
      const gb = resolveNominalRamGb(m);
      ram.total += 1;
      if (gb <= 0) ram.unknown += 1;
      else if (gb <= 4) ram.gb4 += 1;
      else if (gb <= 8) ram.gb8 += 1;
      else ram.gb16Plus += 1;

      const osStr = String(m?.os_version || '').toLowerCase();
      os.total += 1;
      if (/windows\s*11/.test(osStr)) os.win11 += 1;
      else if (/windows\s*10/.test(osStr)) os.win10 += 1;
      else os.other += 1;

      const dt = String(m?.disk_type || '').toLowerCase();
      disk.total += 1;
      if (/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(dt)) disk.hdd += 1;
      else if (dt.includes('ssd') || dt.includes('nvme')) disk.ssd += 1;
      else disk.unknown += 1;
    }
    return { ram, os, disk };
  }, [contextFilteredMachines]);

  const availableSectorsForDropdown = useMemo(() => {
    const rawSectors =
      unitFilter === 'ALL'
        ? unitsInSelectedNeighborhood.flatMap((u) =>
            (u.sectors || []).map((s) => ({
              ...s,
              unitName: fixTextEncoding(u.name),
            }))
          )
        : (() => {
            const u = unitsInSelectedNeighborhood.find(
              (item) => Number(item.id) === Number(unitFilter)
            );
            return (u?.sectors || []).map((s) => ({
              ...s,
              unitName: fixTextEncoding(u.name),
            }));
          })();
    return sortByLabel(rawSectors, (s) => `${s.name || ''} ${s.unitName || ''}`);
  }, [unitsInSelectedNeighborhood, unitFilter]);

  const sectorsForPrintModal = useMemo(() => {
    const baseUnits =
      neighborhoodFilter !== 'ALL' ? unitsInSelectedNeighborhood : sortedUnits;
    const rawSectors =
      printReportModal.unitId === 'ALL'
        ? baseUnits.flatMap((u) =>
            (u.sectors || []).map((s) => ({
              ...s,
              unitName: fixTextEncoding(u.name),
            }))
          )
        : (() => {
            const u = baseUnits.find(
              (item) => Number(item.id) === Number(printReportModal.unitId)
            );
            return (u?.sectors || []).map((s) => ({
              ...s,
              unitName: fixTextEncoding(u.name),
            }));
          })();
    return sortByLabel(rawSectors, (s) => `${s.name || ''} ${s.unitName || ''}`);
  }, [neighborhoodFilter, unitsInSelectedNeighborhood, sortedUnits, printReportModal.unitId]);

  const { availableRamOptions, hasUnknownRam } = useMemo(() => {
    const pool = statusFilter === 'REVOKED' ? revokedMachines : activeMachines;
    const counts = new Map();
    let unknown = false;
    for (const m of pool) {
      const gb = resolveNominalRamGb(m);
      if (gb > 0) {
        counts.set(gb, (counts.get(gb) || 0) + 1);
      } else {
        unknown = true;
      }
    }
    const options = Array.from(counts.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([gb, count]) => ({ gb, count }));
    return { availableRamOptions: options, hasUnknownRam: unknown };
  }, [activeMachines, revokedMachines, statusFilter]);

  const offline24hCount = useMemo(
    () => activeMachines.filter((m) => deriveMachineOperationalState(m).isOffline24h).length,
    [activeMachines]
  );

  const toggleMachineSort = (key, defaultDir = 'asc') => {
    setMachineSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { key, dir: defaultDir }
    );
  };

  const filteredMachines = useMemo(() => {
    const matchesVersion = (m) => {
      if (versionFilter === 'OUTDATED') return isAgentOutdated(m.agent_version, latestAgentVersion);
      if (versionFilter === 'CURRENT') return !isAgentOutdated(m.agent_version, latestAgentVersion);
      return true;
    };
    const base =
      statusFilter === 'REVOKED'
        ? revokedMachines.filter((m) => matchesBaseContextFilters(m) && matchesVersion(m))
        : contextFilteredMachines.filter((m) => {
            if (!matchesVersion(m)) return false;
            if (statusFilter === 'ONLINE') return m.health_status !== 'OFFLINE';
            if (statusFilter === 'ATTENTION') {
              return m.health_status === 'WARNING' || m.health_status === 'CRITICAL';
            }
            if (statusFilter === 'OFFLINE_24H') {
              return deriveMachineOperationalState(m).isOffline24h;
            }
            if (statusFilter !== 'ALL') return m.health_status === statusFilter;
            return true;
          });

    const mult = machineSort.dir === 'asc' ? 1 : -1;
    return [...base].sort((a, b) => {
      switch (machineSort.key) {
        case 'unit':
          return (
            (comparePtBr(a.unit_name || '', b.unit_name || '') ||
              comparePtBr(a.sector_name || '', b.sector_name || '') ||
              comparePtBr(a.hostname || '', b.hostname || '')) *
            mult
          );
        case 'status': {
          const sa = getMachineStatusSortScore(a);
          const sb = getMachineStatusSortScore(b);
          if (sa.rank !== sb.rank) return (sa.rank - sb.rank) * mult;
          if (sa.detail !== sb.detail) return (sa.detail - sb.detail) * mult;
          return comparePtBr(a.hostname || '', b.hostname || '');
        }
        case 'ip': {
          const ia = parseIpv4Number(a.ip_address);
          const ib = parseIpv4Number(b.ip_address);
          if (ia === null && ib === null) return comparePtBr(a.hostname || '', b.hostname || '');
          if (ia === null) return 1;
          if (ib === null) return -1;
          if (ia !== ib) return (ia - ib) * mult;
          return comparePtBr(a.hostname || '', b.hostname || '');
        }
        case 'hardware': {
          const ra = resolveNominalRamGb(a) || 0;
          const rb = resolveNominalRamGb(b) || 0;
          if (ra !== rb) return (ra - rb) * mult;
          const da = Number(a.disk_total_gb || 0);
          const db = Number(b.disk_total_gb || 0);
          if (da !== db) return (da - db) * mult;
          return comparePtBr(a.hostname || '', b.hostname || '');
        }
        case 'last_seen': {
          const ta = getLastSeenTimestamp(a);
          const tb = getLastSeenTimestamp(b);
          if (ta === null && tb === null) return comparePtBr(a.hostname || '', b.hostname || '');
          if (ta === null) return 1;
          if (tb === null) return -1;
          if (ta !== tb) return (ta - tb) * mult;
          return comparePtBr(a.hostname || '', b.hostname || '');
        }
        case 'hostname':
        default:
          return comparePtBr(a.hostname || '', b.hostname || '') * mult;
      }
    });
  }, [
    contextFilteredMachines,
    revokedMachines,
    statusFilter,
    neighborhoodFilter,
    allowedUnitIdSet,
    unitFilter,
    sectorFilter,
    chassisFilter,
    ramFilter,
    diskTypeFilter,
    osFilter,
    versionFilter,
    search,
    latestAgentVersion,
    machineSort,
  ]);

  const filteredChanges = useMemo(() => {
    const q = changeSearch.trim().toLowerCase();
    if (!q) return changes;
    return changes.filter((c) =>
      [
        c.hostname,
        c.unit_name,
        c.sector_name,
        c.field_name,
        FIELD_LABELS[c.field_name],
        c.category_label,
        c.old_value,
        c.new_value,
        formatChangeValue(c.field_name, c.old_value),
        formatChangeValue(c.field_name, c.new_value),
      ]
        .map((v) => fixTextEncoding(String(v || '')).toLowerCase())
        .join(' ')
        .includes(q)
    );
  }, [changes, changeSearch]);

  const hasActiveContextFilter =
    neighborhoodFilter !== 'ALL' ||
    unitFilter !== 'ALL' ||
    sectorFilter !== 'ALL' ||
    chassisFilter !== 'ALL' ||
    ramFilter !== 'ALL' ||
    diskTypeFilter !== 'ALL' ||
    osFilter !== 'ALL' ||
    versionFilter !== 'ALL' ||
    search.trim().length > 0;

  const hasActiveFilter = hasActiveContextFilter || statusFilter !== 'ALL';

  const advancedFilterCount = [
    statusFilter !== 'ALL',
    chassisFilter !== 'ALL',
    ramFilter !== 'ALL',
    diskTypeFilter !== 'ALL',
    osFilter !== 'ALL',
    versionFilter !== 'ALL',
  ].filter(Boolean).length;

  function clearAllEquipmentFilters() {
    setSearch('');
    setNeighborhoodFilter('ALL');
    setUnitFilter('ALL');
    setSectorFilter('ALL');
    setStatusFilter('ALL');
    setChassisFilter('ALL');
    setRamFilter('ALL');
    setDiskTypeFilter('ALL');
    setOsFilter('ALL');
    setVersionFilter('ALL');
  }

  const selectedUnitObj =
    unitFilter !== 'ALL'
      ? units.find((u) => Number(u.id) === Number(unitFilter))
      : null;

  async function handleCopy(key, value) {
    if (!value) return;
    const ok = await copyTextToClipboard(value);
    if (!ok) return;
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? '' : prev)), 1400);
  }

  function handleExportCsv() {
    const headers = [
      'Hostname',
      'Usuario Logado',
      'Tipo',
      'Unidade',
      'Setor',
      'Codigo Setor',
      'Status',
      'Revogado',
      'IPv4',
      'MAC',
      'Sistema Operacional',
      'Modelo',
      'Numero de Serie',
      'Processador',
      'RAM Total (GB)',
      'Disco Total (GB)',
      'CPU (%)',
      'RAM (%)',
      'Disco (%)',
      'Versao Agente',
      'Ultima Comunicacao',
    ];
    const rows = filteredMachines.map((m) => [
      m.hostname,
      m.health_status === 'OFFLINE' ? '' : m.logged_user || '',
      formatChassisLabel(m),
      fixTextEncoding(m.unit_name || ''),
      fixTextEncoding(m.sector_name || ''),
      m.sector_code || '',
      STATUS_META[m.health_status]?.label || m.health_status,
      Number(m.is_revoked) ? 'Sim' : 'Nao',
      m.ip_address || '',
      m.mac_address || '',
      m.os_version || '',
      m.model || m.hardware_model || '',
      m.serial_number || '',
      m.cpu_model || '',
      resolveNominalRamGb(m) || '',
      m.disk_total_gb || '',
      Number(m.cpu_usage_pct || 0).toFixed(1),
      Number(m.ram_usage_pct || 0).toFixed(1),
      Number(m.disk_usage_pct || 0).toFixed(1),
      m.agent_version || '',
      formatDateTime(m.last_seen_at),
    ]);

    const csvLines = [
      headers.map(sanitizeCsvCell).join(';'),
      ...rows.map((r) => r.map(sanitizeCsvCell).join(';')),
    ];
    const blob = new Blob([`\uFEFF${csvLines.join('\r\n')}`], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `pulso-rmm-inventario-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => window.URL.revokeObjectURL(url), 4000);
  }

  function handleExportSoftwareCsv() {
    const headers = [
      'Programa',
      'Fabricante',
      'Versoes Detectadas',
      'Escopo',
      'Qtd Estacoes',
      'Tamanho Medio (MB)',
      'Estacoes Instaladas',
    ];
    const rows = filteredSoftwareCatalog.map((sw) => [
      fixTextEncoding(sw.software_name || ''),
      fixTextEncoding(sw.publisher || 'Nao informado'),
      (sw.versions || []).join(' | ') || '—',
      (sw.scopes || [])
        .map((sc) => (sc === 'USER' ? 'Usuario' : 'Sistema'))
        .join(' + ') || 'Sistema',
      sw.machine_count || 0,
      Number(sw.avg_size_kb) > 0 ? (Number(sw.avg_size_kb) / 1024).toFixed(1) : '',
      (sw.machines || [])
        .map((m) => `${m.hostname}${m.version ? ` [v${m.version}]` : ''}`)
        .join(', '),
    ]);
    const csvLines = [
      headers.map(sanitizeCsvCell).join(';'),
      ...rows.map((r) => r.map(sanitizeCsvCell).join(';')),
    ];
    const blob = new Blob([`\uFEFF${csvLines.join('\r\n')}`], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `pulso-rmm-softwares-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => window.URL.revokeObjectURL(url), 4000);
  }

  function handleExportChangesCsv() {
    const headers = [
      'Data / Hora',
      'Estacao',
      'Unidade',
      'Setor',
      'Campo',
      'Classificacao',
      'Antes',
      'Depois',
    ];
    const rows = filteredChanges.map((c) => {
      const dir = getDirectionBadge(c);
      return [
        formatDateTime(c.changed_at),
        c.hostname || `PC #${c.machine_id}`,
        fixTextEncoding(c.unit_name || ''),
        fixTextEncoding(c.sector_name || ''),
        FIELD_LABELS[c.field_name] || c.field_name,
        dir.label,
        formatChangeValue(c.field_name, c.old_value),
        formatChangeValue(c.field_name, c.new_value),
      ];
    });
    const csvLines = [
      headers.map(sanitizeCsvCell).join(';'),
      ...rows.map((r) => r.map(sanitizeCsvCell).join(';')),
    ];
    const blob = new Blob([`\uFEFF${csvLines.join('\r\n')}`], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `pulso-rmm-alteracoes-hardware-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => window.URL.revokeObjectURL(url), 4000);
  }

  function handleExportMissingSoftwareCsv(sw, missingList) {
    const headers = ['Programa Ausente', 'Estacao', 'Unidade', 'Setor', 'IPv4', 'Status'];
    const rows = (missingList || []).map((m) => [
      fixTextEncoding(sw.software_name || ''),
      m.hostname || '',
      fixTextEncoding(m.unit_name || ''),
      fixTextEncoding(m.sector_name || ''),
      m.ip_address || '',
      STATUS_META[m.health_status]?.label || m.health_status || '',
    ]);
    const csvLines = [
      headers.map(sanitizeCsvCell).join(';'),
      ...rows.map((r) => r.map(sanitizeCsvCell).join(';')),
    ];
    const blob = new Blob([`\uFEFF${csvLines.join('\r\n')}`], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeSw = String(sw.software_name || 'software')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 32);
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `pulso-rmm-sem-${safeSw || 'programa'}-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => window.URL.revokeObjectURL(url), 4000);
  }

  function openMoveModal(machine) {
    setMoveModal({
      open: true,
      machine,
      unitId: String(machine.unit_id || units[0]?.id || ''),
      sectorId: String(machine.sector_id || ''),
      busy: false,
      error: '',
    });
  }

  async function handleConfirmMove() {
    if (!moveModal.machine || !moveModal.unitId || !moveModal.sectorId) {
      setMoveModal((p) => ({ ...p, error: 'Selecione a unidade e o setor de destino.' }));
      return;
    }
    setMoveModal((p) => ({ ...p, busy: true, error: '' }));
    try {
      await onUpdateLocation(moveModal.machine.id, {
        unitId: Number(moveModal.unitId),
        sectorId: Number(moveModal.sectorId),
      });
      setMoveModal({ open: false, machine: null, unitId: '', sectorId: '', busy: false, error: '' });
    } catch (err) {
      setMoveModal((p) => ({
        ...p,
        busy: false,
        error: err.message || 'Não foi possível mover a estação.',
      }));
    }
  }

  async function handleConfirmPermanentDelete() {
    if (!permDeleteModal.machine || !onDeleteMachine) return;
    setPermDeleteModal((p) => ({ ...p, busy: true, error: '' }));
    try {
      await onDeleteMachine(permDeleteModal.machine.id, { permanent: true });
      setPermDeleteModal({ open: false, machine: null, busy: false, error: '' });
    } catch (err) {
      setPermDeleteModal((p) => ({
        ...p,
        busy: false,
        error: err.message || 'Não foi possível excluir definitivamente a estação.',
      }));
    }
  }

  async function handleToggleRevoke(machine) {
    if (!onRevokeMachine) return;
    setRevokeBusyId(machine.id);
    try {
      await onRevokeMachine(machine.id, !Number(machine.is_revoked));
    } finally {
      setRevokeBusyId(null);
    }
  }

  function openPrintReportModal() {
    if (isDemo) return;
    const end = new Date();
    const start = new Date(end.getTime() - 29 * 86400000);
    setPrintReportModal({
      open: true,
      preset: 'CURRENT_MONTH',
      startDate: start.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
      unitId: unitFilter !== 'ALL' ? String(unitFilter) : 'ALL',
      sectorId: sectorFilter !== 'ALL' ? String(sectorFilter) : 'ALL',
      busy: false,
      error: '',
    });
  }

  async function handleGeneratePrintingPdf() {
    if (!token || printReportModal.busy) return;
    const { preset, startDate, endDate, unitId, sectorId } = printReportModal;
    if (preset === 'CUSTOM' && (!startDate || !endDate || startDate > endDate)) {
      setPrintReportModal((p) => ({
        ...p,
        error: 'Informe uma data inicial e final válida.',
      }));
      return;
    }

    const popup = window.open('', '_blank', 'width=960,height=760');
    if (!popup) {
      setPrintReportModal((p) => ({
        ...p,
        error: 'Permita pop-ups no navegador para abrir a visualização de impressão PDF A4.',
      }));
      return;
    }
    try {
      popup.document.open();
      popup.document.write(
        '<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'
      );
      popup.document.close();
    } catch {
      // ignore
    }

    setPrintReportModal((p) => ({ ...p, busy: true, error: '' }));
    try {
      const report = await rmmApi.getExecutiveReport(token, {
        preset,
        startDate: preset === 'CUSTOM' ? startDate : null,
        endDate: preset === 'CUSTOM' ? endDate : null,
        unitId: unitId && unitId !== 'ALL' ? unitId : null,
        sectorId: sectorId && sectorId !== 'ALL' ? sectorId : null,
        neighborhood: (!unitId || unitId === 'ALL') && neighborhoodFilter !== 'ALL' ? neighborhoodFilter : null,
      });

      rmmApi
        .auditExecutiveReportExport(token, {
          format: 'PDF',
          preset: report.period?.preset || preset,
          scope: report.filters?.scope_label || 'Rede completa',
          sections: ['PRINTING'],
        })
        .catch(() => {});

      const html = buildPrintingReportPdfHtml(report);
      popup.document.open();
      popup.document.write(html);
      popup.document.close();
      popup.focus();
      setTimeout(() => {
        try {
          popup.print();
        } catch {
          // ignore
        }
      }, 250);
      setPrintReportModal((p) => ({ ...p, open: false, busy: false, error: '' }));
    } catch (err) {
      try {
        popup.close();
      } catch {
        // ignore
      }
      setPrintReportModal((p) => ({
        ...p,
        busy: false,
        error: err.message || 'Não foi possível gerar o relatório de impressões.',
      }));
    }
  }

  const moveTargetUnit = units.find((u) => Number(u.id) === Number(moveModal.unitId));

  return (
    <PageContainer>
      <PageHeader>
        <div className="head-copy">
          <h1>Inventário da frota</h1>
          <p>
            Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações.
          </p>
        </div>
        <div className="head-actions">
          <ActionBtn
            type="button"
            onClick={() => {
              onRefreshFleet?.();
              loadChanges();
              loadFleetSoftware();
            }}
            title="Sincronizar inventário, softwares e histórico agora"
          >
            <IconRefresh size={14} />
            <span>Atualizar</span>
          </ActionBtn>
          {!isDemo && (
            <>
              <ActionBtn
                type="button"
                onClick={openPrintReportModal}
                data-inventory-printing-pdf="true"
                title="Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário"
              >
                <IconPrinter size={14} />
                <span>Relatório de Impressões (PDF)</span>
              </ActionBtn>
              {activeTab !== 'NETWORK_DEVICES' && activeTab !== 'PRINTERS' && (
                <ActionBtn
                  type="button"
                  $primary
                  onClick={
                    activeTab === 'SOFTWARE'
                      ? handleExportSoftwareCsv
                      : activeTab === 'CHANGES'
                        ? handleExportChangesCsv
                        : handleExportCsv
                  }
                  disabled={
                    activeTab === 'SOFTWARE'
                      ? filteredSoftwareCatalog.length === 0
                      : activeTab === 'CHANGES'
                        ? filteredChanges.length === 0
                        : filteredMachines.length === 0
                  }
                  title={
                    activeTab === 'SOFTWARE'
                      ? 'Exportar catálogo de softwares filtrados em CSV (compatível com Excel)'
                      : activeTab === 'CHANGES'
                        ? 'Exportar histórico de alterações de hardware filtrado em CSV'
                        : 'Exportar estações filtradas em CSV (compatível com Excel)'
                  }
                >
                  <IconDownload size={14} />
                  <span>
                    Exportar CSV (
                    {activeTab === 'SOFTWARE'
                      ? filteredSoftwareCatalog.length
                      : activeTab === 'CHANGES'
                        ? filteredChanges.length
                        : filteredMachines.length}
                    )
                  </span>
                </ActionBtn>
              )}
            </>
          )}
        </div>
      </PageHeader>

      {/* SUB-ABAS: COMPUTADORES, IMPRESSORAS, ATIVOS DE REDE, SOFTWARES E ALTERAÇÕES */}
      <TabBar>
        <div className="tabs-left">
          <TabBtn
            type="button"
            data-inventory-tab="EQUIPMENT"
            $active={activeTab === 'EQUIPMENT'}
            onClick={() => setActiveTab('EQUIPMENT')}
          >
            <span>Computadores</span>
            <span className="t-badge">{filteredMachines.length}</span>
          </TabBtn>
          <TabBtn
            type="button"
            data-inventory-tab="PRINTERS"
            $active={activeTab === 'PRINTERS'}
            onClick={() => setActiveTab('PRINTERS')}
          >
            <span>Impressoras</span>
            <span className="t-badge">{printersCount}</span>
          </TabBtn>
          <TabBtn
            type="button"
            data-inventory-tab="NETWORK_DEVICES"
            $active={activeTab === 'NETWORK_DEVICES'}
            onClick={() => setActiveTab('NETWORK_DEVICES')}
          >
            <span>Ativos de Rede</span>
            <span className="t-badge">{nonPrinterNetworkCount}</span>
          </TabBtn>
          <TabBtn
            type="button"
            data-inventory-tab="SOFTWARE"
            $active={activeTab === 'SOFTWARE'}
            onClick={() => setActiveTab('SOFTWARE')}
          >
            <span>Softwares</span>
            <span className="t-badge">{softwareSummary.distinct_titles}</span>
          </TabBtn>
          <TabBtn
            type="button"
            data-inventory-tab="CHANGES"
            $active={activeTab === 'CHANGES'}
            onClick={() => setActiveTab('CHANGES')}
          >
            <span>Alterações de hardware</span>
            {unseenHardwareCount > 0 && <span className="t-badge">{unseenHardwareCount}</span>}
          </TabBtn>
        </div>
      </TabBar>

      {activeTab === 'PRINTERS' ? (
        <NetworkDevicesView
          key="printers"
          scope="PRINTERS"
          token={token}
          units={units}
          currentUser={currentUser}
          networkSyncNonce={networkSyncNonce}
          latestDiscoveryEvent={latestDiscoveryEvent}
          onOpenUnitInMap={onOpenUnitInMap}
          onOpenMachineInMap={(machineId) => {
            const m = allMachines.find((x) => Number(x.id) === Number(machineId));
            if (m && onOpenMachineInMap) onOpenMachineInMap(m);
          }}
        />
      ) : activeTab === 'NETWORK_DEVICES' ? (
        <NetworkDevicesView
          key="network"
          scope="NETWORK"
          token={token}
          units={units}
          currentUser={currentUser}
          networkSyncNonce={networkSyncNonce}
          latestDiscoveryEvent={latestDiscoveryEvent}
          onOpenUnitInMap={onOpenUnitInMap}
          onOpenMachineInMap={(machineId) => {
            const m = allMachines.find((x) => Number(x.id) === Number(machineId));
            if (m && onOpenMachineInMap) onOpenMachineInMap(m);
          }}
        />
      ) : activeTab === 'SOFTWARE' ? (
        <>
          <FilterBar>
            <div className="search-box">
              <span className="search-ico">
                <IconSearch size={14} />
              </span>
              <input
                type="text"
                data-fleet-software-search="true"
                aria-label="Buscar software instalado na frota"
                placeholder="Buscar por nome do programa, fabricante, versão ou hostname..."
                value={softwareSearch}
                onChange={(e) => setSoftwareSearch(e.target.value)}
              />
            </div>

            <select
              aria-label="Filtrar softwares por unidade"
              data-fleet-software-unit="true"
              value={softwareUnitFilter}
              onChange={(e) => {
                setSoftwareUnitFilter(e.target.value);
                setExpandedSoftwareKey(null);
                setExpandedSoftwareSearch('');
              }}
            >
              <option value="ALL">Todas as unidades ({sortedUnits.length})</option>
              {sortedUnits.map((u) => (
                <option key={u.id} value={String(u.id)}>
                  {fixTextEncoding(u.name)}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar softwares por escopo de instalação"
              data-fleet-software-scope="true"
              value={softwareScopeFilter}
              onChange={(e) => {
                setSoftwareScopeFilter(e.target.value);
                setExpandedSoftwareKey(null);
                setExpandedSoftwareSearch('');
              }}
            >
              <option value="ALL">Todos os escopos</option>
              <option value="MACHINE">Sistema (HKLM 64/32-bit)</option>
              <option value="USER">Perfil do usuário (AppData)</option>
            </select>

            <select
              aria-label="Ordenar lista de softwares"
              data-fleet-software-sort="true"
              value={softwareSort}
              onChange={(e) => setSoftwareSort(e.target.value)}
            >
              <option value="ALPHA">Ordem alfabética (A → Z)</option>
              <option value="COUNT">Mais instalados primeiro</option>
            </select>

            {(softwareSearch.trim() ||
              softwareUnitFilter !== 'ALL' ||
              softwareScopeFilter !== 'ALL') && (
              <ActionBtn
                type="button"
                onClick={() => {
                  setSoftwareSearch('');
                  setSoftwareUnitFilter('ALL');
                  setSoftwareScopeFilter('ALL');
                  setExpandedSoftwareKey(null);
                  setExpandedSoftwareSearch('');
                }}
              >
                <IconClose size={13} />
                <span>Limpar filtros</span>
              </ActionBtn>
            )}
          </FilterBar>

          <SoftwareKpiBand aria-label="Resumo de softwares instalados na frota">
            <KpiCell
              $color="#1E2420"
              role="button"
              tabIndex={0}
              title="Mostrar todos os escopos"
              onClick={() => {
                setSoftwareScopeFilter('ALL');
                setExpandedSoftwareKey(null);
                setExpandedSoftwareSearch('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSoftwareScopeFilter('ALL');
                  setExpandedSoftwareKey(null);
                  setExpandedSoftwareSearch('');
                }
              }}
              style={{
                cursor: 'pointer',
                background:
                  softwareScopeFilter === 'ALL' ? 'rgba(30, 36, 32, 0.03)' : undefined,
              }}
            >
              <span className="k-label">
                <span className="k-dot" />
                Programas distintos
              </span>
              <span className="k-val">{filteredSoftwareCatalog.length}</span>
              <span className="k-sub">
                Catálogo consolidado por título e fabricante
              </span>
            </KpiCell>
            <KpiCell $color="#2D6A4F">
              <span className="k-label">
                <span className="k-dot" />
                Total de instalações
              </span>
              <span className="k-val">{softwareSummary.total_installations}</span>
              <span className="k-sub">
                Ocorrências somadas nas estações filtradas
              </span>
            </KpiCell>
            <KpiCell $color="#0F766E">
              <span className="k-label">
                <span className="k-dot" />
                Estações sincronizadas
              </span>
              <span className="k-val">
                {softwareSummary.inventoried_machines}/{softwareSummary.total_machines}
              </span>
              <span className="k-sub">
                Máquinas com coleta de softwares ativa (v2.15+)
              </span>
            </KpiCell>
            <KpiCell
              $color="#B45309"
              role="button"
              tabIndex={0}
              title="Filtrar apenas softwares instalados no perfil do usuário"
              onClick={() => {
                setSoftwareScopeFilter((prev) => (prev === 'USER' ? 'ALL' : 'USER'));
                setExpandedSoftwareKey(null);
                setExpandedSoftwareSearch('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSoftwareScopeFilter((prev) => (prev === 'USER' ? 'ALL' : 'USER'));
                  setExpandedSoftwareKey(null);
                  setExpandedSoftwareSearch('');
                }
              }}
              style={{
                cursor: 'pointer',
                background:
                  softwareScopeFilter === 'USER' ? 'rgba(180, 83, 9, 0.08)' : undefined,
                boxShadow:
                  softwareScopeFilter === 'USER' ? 'inset 0 -2px 0 #B45309' : undefined,
              }}
            >
              <span className="k-label">
                <span className="k-dot" />
                Perfil do usuário
              </span>
              <span className="k-val">{softwareSummary.user_scope_installations}</span>
              <span className="k-sub">
                {softwareScopeFilter === 'USER'
                  ? 'Filtro ativo · clique para limpar'
                  : 'Instalados em AppData / perfil local (HKU)'}
              </span>
            </KpiCell>
          </SoftwareKpiBand>

          <TableCard data-fleet-software-table="true">
            <TableScroller>
              {softwareLoading ? (
                <EmptyBox>Carregando catálogo de softwares instalados na frota...</EmptyBox>
              ) : filteredSoftwareCatalog.length === 0 ? (
                <EmptyBox>
                  {softwareCatalog.length === 0
                    ? 'Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.'
                    : 'Nenhum software corresponde aos filtros selecionados.'}
                </EmptyBox>
              ) : (
                <StyledTable>
                  <thead>
                    <tr>
                      <th>Programa</th>
                      <th>Fabricante</th>
                      <th>Versões detectadas</th>
                      <th>Escopo</th>
                      <th>Tamanho médio</th>
                      <th style={{ textAlign: 'right' }}>Estações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSoftwareCatalog.map((sw) => {
                      const isOpen = expandedSoftwareKey === sw.key;
                      const versions = sw.versions || [];
                      const versionSummary =
                        versions.length === 0
                          ? '—'
                          : versions.length <= 2
                          ? versions.map((v) => `v${v}`).join(', ')
                          : `v${versions[0]} (+${versions.length - 1} versões)`;
                      const hasUser = (sw.scopes || []).includes('USER');
                      const hasMachine = (sw.scopes || []).includes('MACHINE');
                      const avgMb =
                        Number(sw.avg_size_kb) > 0
                          ? `${(Number(sw.avg_size_kb) / 1024).toFixed(
                              Number(sw.avg_size_kb) >= 10240 ? 0 : 1
                            )} MB`
                          : '—';
                      const installedIdSet = new Set(
                        (sw.machines || []).map((inst) => Number(inst.machine_id))
                      );
                      const missingMachines = inventoriedMachinesList.filter(
                        (im) => !installedIdSet.has(Number(im.machine_id))
                      );
                      const totalInv = Math.max(
                        0,
                        Number(softwareSummary.inventoried_machines || inventoriedMachinesList.length || 0)
                      );
                      const coveragePct =
                        totalInv > 0
                          ? Math.min(100, Math.round((Number(sw.machine_count || 0) / totalInv) * 100))
                          : 0;
                      const expQ = expandedSoftwareSearch.trim().toLowerCase();
                      const matchExpMachine = (item) => {
                        if (!expQ) return true;
                        return [item.hostname, item.unit_name, item.sector_name, item.version]
                          .map((v) => fixTextEncoding(String(v || '')).toLowerCase())
                          .join(' ')
                          .includes(expQ);
                      };
                      const visibleInstalledMachines = (sw.machines || []).filter(matchExpMachine);
                      const visibleMissingMachines = missingMachines.filter(matchExpMachine);

                      const toggleExpandRow = () => {
                        setExpandedSoftwareKey((prev) => {
                          setExpandedSoftwareSearch('');
                          if (prev === sw.key) return null;
                          setExpandedSoftwareView('INSTALLED');
                          return sw.key;
                        });
                      };

                      return (
                        <React.Fragment key={sw.key}>
                          <tr
                            data-fleet-software-row="true"
                            onClick={toggleExpandRow}
                            style={{ cursor: 'pointer' }}
                          >
                            <td style={{ fontWeight: 700, color: '#1E2420' }}>
                              {fixTextEncoding(sw.software_name)}
                            </td>
                            <td style={{ color: '#526058' }}>
                              {fixTextEncoding(sw.publisher || 'Não informado')}
                            </td>
                            <td className="mono" title={versions.join(', ')}>
                              {versionSummary}
                            </td>
                            <td>
                              <div style={{ display: 'inline-flex', gap: 5, flexWrap: 'wrap' }}>
                                {hasMachine && (
                                  <StatusBadge $bg="rgba(45,106,79,0.09)" $color="#2D6A4F">
                                    Sistema
                                  </StatusBadge>
                                )}
                                {hasUser && (
                                  <StatusBadge $bg="rgba(180,83,9,0.10)" $color="#B45309">
                                    Usuário
                                  </StatusBadge>
                                )}
                              </div>
                            </td>
                            <td className="mono">{avgMb}</td>
                            <td style={{ textAlign: 'right' }}>
                              <SoftwareExpandBtn
                                type="button"
                                data-software-expand-btn="true"
                                $open={isOpen}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleExpandRow();
                                }}
                              >
                                {isOpen ? (
                                  <IconChevronDown size={13} />
                                ) : (
                                  <IconChevronRight size={13} />
                                )}
                                <span className="sw-cnt">{sw.machine_count}</span>
                                <span>{sw.machine_count === 1 ? 'estação' : 'estações'}</span>
                              </SoftwareExpandBtn>
                              <div
                                aria-hidden="true"
                                style={{
                                  width: 96,
                                  height: 4,
                                  borderRadius: 999,
                                  background: 'rgba(30, 36, 32, 0.08)',
                                  marginLeft: 'auto',
                                  marginTop: 5,
                                  overflow: 'hidden',
                                }}
                              >
                                <div
                                  style={{
                                    width: `${coveragePct}%`,
                                    height: '100%',
                                    background: '#2D6A4F',
                                    borderRadius: 999,
                                  }}
                                />
                              </div>
                              <div className="sub-line" style={{ maxWidth: 'none', textAlign: 'right', marginTop: 3 }}>
                                {coveragePct}% da frota
                                {missingMachines.length > 0
                                  ? ` · falta em ${missingMachines.length}`
                                  : ' · completo'}
                              </div>
                            </td>
                          </tr>
                          {isOpen && (
                            <tr data-fleet-software-expanded="true">
                              <td colSpan={6} style={{ padding: 0 }}>
                                <SoftwareMachinesBox>
                                  <div className="swm-head">
                                    <div className="swm-tabs">
                                      <SoftwareSubTabBtn
                                        type="button"
                                        data-software-view-installed="true"
                                        $active={expandedSoftwareView === 'INSTALLED'}
                                        onClick={() => setExpandedSoftwareView('INSTALLED')}
                                      >
                                        Instalado em ({sw.machines.length})
                                      </SoftwareSubTabBtn>
                                      <SoftwareSubTabBtn
                                        type="button"
                                        data-software-view-missing="true"
                                        $warn
                                        $active={expandedSoftwareView === 'MISSING'}
                                        onClick={() => setExpandedSoftwareView('MISSING')}
                                      >
                                        Não instalado em ({missingMachines.length})
                                      </SoftwareSubTabBtn>
                                    </div>
                                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                                      {(expandedSoftwareView === 'INSTALLED'
                                        ? sw.machines.length
                                        : missingMachines.length) > 0 && (
                                        <input
                                          type="text"
                                          aria-label="Filtrar estações neste programa"
                                          placeholder="Filtrar estação, unidade ou setor..."
                                          value={expandedSoftwareSearch}
                                          onChange={(e) => setExpandedSoftwareSearch(e.target.value)}
                                          style={{
                                            height: 28,
                                            minWidth: 210,
                                            padding: '0 9px',
                                            borderRadius: 6,
                                            border: '1px solid rgba(30, 36, 32, 0.16)',
                                            background: '#FFFFFF',
                                            fontSize: '0.73rem',
                                            color: '#1E2420',
                                          }}
                                        />
                                      )}
                                      {!isDemo && expandedSoftwareView === 'MISSING' && missingMachines.length > 0 && (
                                        <MiniActionBtn
                                          type="button"
                                          onClick={() => handleExportMissingSoftwareCsv(sw, missingMachines)}
                                          title="Exportar estações sem este programa em CSV"
                                        >
                                          <IconDownload size={12} />
                                          <span>Exportar ausentes</span>
                                        </MiniActionBtn>
                                      )}
                                    </div>
                                  </div>
                                  {expandedSoftwareView === 'INSTALLED' ? (
                                    visibleInstalledMachines.length === 0 ? (
                                      <div style={{ fontSize: '0.76rem', color: '#5B655F' }}>
                                        Nenhuma estação corresponde ao filtro “{expandedSoftwareSearch.trim()}”.
                                      </div>
                                    ) : (
                                    <div className="swm-grid">
                                      {visibleInstalledMachines.map((inst, idx) => {
                                        const stMeta =
                                          STATUS_META[inst.health_status] || STATUS_META.OFFLINE;
                                        return (
                                          <SoftwareMachineCard
                                            key={`${inst.machine_id}-${idx}`}
                                            data-software-machine-card="true"
                                          >
                                            <div className="swm-left">
                                              <button
                                                type="button"
                                                className="swm-host"
                                                onClick={() => {
                                                  const fullM =
                                                    allMachines.find(
                                                      (m) => Number(m.id) === Number(inst.machine_id)
                                                    ) || {
                                                      id: inst.machine_id,
                                                      unit_id: inst.unit_id,
                                                      sector_id: inst.sector_id,
                                                      hostname: inst.hostname,
                                                    };
                                                  onOpenMachineInMap?.(fullM);
                                                }}
                                                title={`Abrir ${inst.hostname} no Mapa 3D`}
                                              >
                                                {inst.hostname}
                                              </button>
                                              <span className="swm-loc">
                                                {fixTextEncoding(inst.unit_name || 'Unidade')} ·{' '}
                                                {fixTextEncoding(inst.sector_name || 'Setor')}
                                              </span>
                                            </div>
                                            <div className="swm-right">
                                              <span className="swm-ver">
                                                {inst.version ? `v${inst.version}` : 'Sem versão'}
                                              </span>
                                              <StatusBadge $bg={stMeta.bg} $color={stMeta.color}>
                                                {stMeta.label}
                                              </StatusBadge>
                                            </div>
                                          </SoftwareMachineCard>
                                        );
                                      })}
                                    </div>
                                    )
                                  ) : missingMachines.length === 0 ? (
                                    <div style={{ fontSize: '0.76rem', color: '#2D6A4F', fontWeight: 600 }}>
                                      Todas as {inventoriedMachinesList.length} estações sincronizadas já possuem este programa instalado.
                                    </div>
                                  ) : visibleMissingMachines.length === 0 ? (
                                    <div style={{ fontSize: '0.76rem', color: '#5B655F' }}>
                                      Nenhuma estação ausente corresponde ao filtro “{expandedSoftwareSearch.trim()}”.
                                    </div>
                                  ) : (
                                    <div className="swm-grid">
                                      {visibleMissingMachines.map((m) => {
                                        const stMeta =
                                          STATUS_META[m.health_status] || STATUS_META.OFFLINE;
                                        return (
                                          <SoftwareMachineCard
                                            key={`miss-${m.machine_id}`}
                                            data-software-missing-card="true"
                                          >
                                            <div className="swm-left">
                                              <button
                                                type="button"
                                                className="swm-host"
                                                onClick={() => {
                                                  const fullM =
                                                    allMachines.find(
                                                      (x) => Number(x.id) === Number(m.machine_id)
                                                    ) || {
                                                      id: m.machine_id,
                                                      unit_id: m.unit_id,
                                                      sector_id: m.sector_id,
                                                      hostname: m.hostname,
                                                    };
                                                  onOpenMachineInMap?.(fullM);
                                                }}
                                                title={`Abrir ${m.hostname} no Mapa 3D`}
                                              >
                                                {m.hostname}
                                              </button>
                                              <span className="swm-loc">
                                                {fixTextEncoding(m.unit_name || 'Unidade')} ·{' '}
                                                {fixTextEncoding(m.sector_name || 'Setor')}
                                              </span>
                                            </div>
                                            <div className="swm-right">
                                              <span className="swm-ver" style={{ color: '#B45309' }}>
                                                Ausente
                                              </span>
                                              <StatusBadge $bg={stMeta.bg} $color={stMeta.color}>
                                                {stMeta.label}
                                              </StatusBadge>
                                            </div>
                                          </SoftwareMachineCard>
                                        );
                                      })}
                                    </div>
                                  )}
                                </SoftwareMachinesBox>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </StyledTable>
              )}
            </TableScroller>
          </TableCard>
        </>
      ) : activeTab === 'EQUIPMENT' ? (
        <>
          {/* 0) ATALHOS RÁPIDOS DE CATEGORIA (Print 4 — 100% dados reais) */}
          <ChassisQuickRow aria-label="Categorias rápidas do parque">
            <ChassisQuickPill
              type="button"
              $active={chassisFilter === 'ALL'}
              onClick={() => setChassisFilter('ALL')}
            >
              <span>Todos</span>
              <span className="cq-cnt">{chassisCounts.ALL}</span>
            </ChassisQuickPill>
            <ChassisQuickPill
              type="button"
              $active={chassisFilter === 'LAPTOP'}
              onClick={() => setChassisFilter((p) => (p === 'LAPTOP' ? 'ALL' : 'LAPTOP'))}
            >
              <span>Notebooks</span>
              <span className="cq-cnt">{chassisCounts.LAPTOP}</span>
            </ChassisQuickPill>
            <ChassisQuickPill
              type="button"
              $active={chassisFilter === 'DESKTOP'}
              onClick={() => setChassisFilter((p) => (p === 'DESKTOP' ? 'ALL' : 'DESKTOP'))}
            >
              <span>Desktops</span>
              <span className="cq-cnt">{chassisCounts.DESKTOP}</span>
            </ChassisQuickPill>
            {chassisCounts.MINI_PC > 0 && (
              <ChassisQuickPill
                type="button"
                $active={chassisFilter === 'MINI_PC'}
                onClick={() => setChassisFilter((p) => (p === 'MINI_PC' ? 'ALL' : 'MINI_PC'))}
              >
                <span>Mini PC</span>
                <span className="cq-cnt">{chassisCounts.MINI_PC}</span>
              </ChassisQuickPill>
            )}
            {chassisCounts.ALL_IN_ONE > 0 && (
              <ChassisQuickPill
                type="button"
                $active={chassisFilter === 'ALL_IN_ONE'}
                onClick={() => setChassisFilter((p) => (p === 'ALL_IN_ONE' ? 'ALL' : 'ALL_IN_ONE'))}
              >
                <span>All-in-One</span>
                <span className="cq-cnt">{chassisCounts.ALL_IN_ONE}</span>
              </ChassisQuickPill>
            )}
            {chassisCounts.SERVER > 0 && (
              <ChassisQuickPill
                type="button"
                $active={chassisFilter === 'SERVER'}
                onClick={() => setChassisFilter((p) => (p === 'SERVER' ? 'ALL' : 'SERVER'))}
              >
                <span>Servidores</span>
                <span className="cq-cnt">{chassisCounts.SERVER}</span>
              </ChassisQuickPill>
            )}
            <ChassisQuickPill
              type="button"
              $active={false}
              onClick={() => setActiveTab('PRINTERS')}
              title="Abrir aba de Impressoras"
            >
              <span>Impressoras</span>
              <span className="cq-cnt">{printersCount}</span>
            </ChassisQuickPill>
            <ChassisQuickPill
              type="button"
              $active={false}
              onClick={() => setActiveTab('NETWORK_DEVICES')}
              title="Abrir aba de Ativos de Rede"
            >
              <span>Ativos de Rede</span>
              <span className="cq-cnt">{nonPrinterNetworkCount}</span>
            </ChassisQuickPill>
          </ChassisQuickRow>

          {/* A) FILTROS NO TOPO */}
          <FilterBar>
            <div className="search-box">
              <span className="search-ico">
                <IconSearch size={14} />
              </span>
              <input
                type="text"
                aria-label="Buscar estação por hostname, usuário, IP, MAC, serial ou CPU"
                placeholder="Buscar hostname, usuário, IP, MAC, serial ou CPU..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              aria-label="Filtrar por bairro"
              data-inventory-filter="neighborhood"
              value={neighborhoodFilter}
              onChange={(e) => {
                setNeighborhoodFilter(e.target.value);
                setUnitFilter('ALL');
                setSectorFilter('ALL');
              }}
            >
              <option value="ALL">Todos os bairros ({availableNeighborhoods.length})</option>
              {availableNeighborhoods.map((nb) => (
                <option key={nb.key} value={nb.key}>
                  {nb.label} ({nb.count})
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar por unidade"
              value={unitFilter}
              onChange={(e) => {
                setUnitFilter(e.target.value);
                setSectorFilter('ALL');
              }}
            >
              <option value="ALL">Todas as unidades</option>
              {unitsInSelectedNeighborhood.map((u) => (
                <option key={u.id} value={String(u.id)}>
                  {fixTextEncoding(u.name)}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar por setor"
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value)}
            >
              <option value="ALL">Todos os setores</option>
              {availableSectorsForDropdown.map((s) => (
                <option key={s.id} value={String(s.id)}>
                  {fixTextEncoding(s.name)}
                  {unitFilter === 'ALL' ? ` (${s.unitName})` : ''}
                </option>
              ))}
            </select>

            <FilterToggleBtn
              type="button"
              data-inventory-advanced-toggle="true"
              $active={advancedFiltersOpen || advancedFilterCount > 0}
              onClick={() => setAdvancedFiltersOpen((prev) => !prev)}
            >
              <span>Filtros avançados</span>
              {advancedFilterCount > 0 && <span className="f-cnt">{advancedFilterCount}</span>}
              {advancedFiltersOpen ? <IconChevronDown size={13} /> : <IconChevronRight size={13} />}
            </FilterToggleBtn>
          </FilterBar>

          {advancedFiltersOpen && (
            <AdvancedFiltersRow aria-label="Filtros avançados de hardware e status">
              <select
                aria-label="Filtrar por status"
                data-inventory-filter="status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">Todos os status</option>
                <option value="ONLINE">Online (todos ligados)</option>
                <option value="NORMAL">Online saudável</option>
                <option value="ATTENTION">Atenção / Crítico (online)</option>
                <option value="WARNING">Somente Atenção</option>
                <option value="CRITICAL">Somente Crítico</option>
                <option value="OFFLINE">Offline</option>
                <option value="OFFLINE_24H">Offline &gt;24h ({offline24hCount})</option>
                <option value="REVOKED">Revogados ({revokedMachines.length})</option>
              </select>

              <select
                aria-label="Filtrar por tipo de equipamento"
                data-inventory-filter="chassis"
                value={chassisFilter}
                onChange={(e) => setChassisFilter(e.target.value)}
              >
                <option value="ALL">Todos os tipos</option>
                <option value="DESKTOP">Desktop</option>
                <option value="LAPTOP">Notebook</option>
                <option value="MINI_PC">Mini PC</option>
                <option value="ALL_IN_ONE">All-in-One</option>
                <option value="SERVER">Servidor</option>
              </select>

              <select
                aria-label="Filtrar por memória RAM"
                data-inventory-filter="ram"
                value={ramFilter}
                onChange={(e) => setRamFilter(e.target.value)}
              >
                <option value="ALL">Todas as RAMs</option>
                {availableRamOptions.map((opt) => (
                  <option key={opt.gb} value={String(opt.gb)}>
                    {opt.gb} GB RAM ({opt.count})
                  </option>
                ))}
                {hasUnknownRam && (
                  <option value="UNKNOWN">RAM não informada</option>
                )}
              </select>

              <select
                aria-label="Filtrar por tipo de disco"
                data-inventory-filter="disk"
                value={diskTypeFilter}
                onChange={(e) => setDiskTypeFilter(e.target.value)}
              >
                <option value="ALL">Todos os discos</option>
                <option value="HDD">HD / HDD</option>
                <option value="SSD">SSD (todos)</option>
                <option value="NVME">NVMe</option>
              </select>

              <select
                aria-label="Filtrar por sistema operacional"
                data-inventory-filter="os"
                value={osFilter}
                onChange={(e) => setOsFilter(e.target.value)}
              >
                <option value="ALL">Todos os sistemas</option>
                <option value="WIN11">Windows 11</option>
                <option value="WIN10">Windows 10</option>
                <option value="SERVER">Windows Server</option>
                <option value="OTHER">Legado / Outros</option>
              </select>

              <select
                aria-label="Filtrar por versão do agente"
                value={versionFilter}
                onChange={(e) => setVersionFilter(e.target.value)}
              >
                <option value="ALL">Todas as versões</option>
                <option value="CURRENT">Agente atualizado</option>
                <option value="OUTDATED">Agente desatualizado</option>
              </select>
            </AdvancedFiltersRow>
          )}

          {hasActiveFilter && (
            <ActiveChipsRow aria-label="Filtros ativos">
              {search.trim() && (
                <span className="ac-chip">
                  Busca: &ldquo;{search.trim()}&rdquo;
                  <button type="button" onClick={() => setSearch('')} aria-label="Remover busca">
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {neighborhoodFilter !== 'ALL' && (
                <span className="ac-chip">
                  Bairro: {formatNeighborhoodLabel(neighborhoodFilter)}
                  <button
                    type="button"
                    onClick={() => {
                      setNeighborhoodFilter('ALL');
                      setUnitFilter('ALL');
                      setSectorFilter('ALL');
                    }}
                    aria-label="Remover filtro de bairro"
                  >
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {unitFilter !== 'ALL' && (
                <span className="ac-chip">
                  Unidade: {selectedUnitObj ? fixTextEncoding(selectedUnitObj.name) : unitFilter}
                  <button
                    type="button"
                    onClick={() => {
                      setUnitFilter('ALL');
                      setSectorFilter('ALL');
                    }}
                    aria-label="Remover filtro de unidade"
                  >
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {sectorFilter !== 'ALL' && (
                <span className="ac-chip">
                  Setor:{' '}
                  {fixTextEncoding(
                    availableSectorsForDropdown.find((s) => String(s.id) === String(sectorFilter))?.name ||
                      sectorFilter
                  )}
                  <button type="button" onClick={() => setSectorFilter('ALL')} aria-label="Remover filtro de setor">
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {statusFilter !== 'ALL' && (
                <span className="ac-chip">
                  Status:{' '}
                  {statusFilter === 'ONLINE'
                    ? 'Online'
                    : statusFilter === 'ATTENTION'
                      ? 'Atenção / Crítico'
                      : statusFilter === 'OFFLINE_24H'
                        ? 'Offline >24h'
                        : statusFilter === 'REVOKED'
                          ? 'Revogados'
                          : STATUS_META[statusFilter]?.label || statusFilter}
                  <button type="button" onClick={() => setStatusFilter('ALL')} aria-label="Remover filtro de status">
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {chassisFilter !== 'ALL' && (
                <span className="ac-chip">
                  Tipo: {formatChassisLabel(chassisFilter)}
                  <button type="button" onClick={() => setChassisFilter('ALL')} aria-label="Remover filtro de tipo">
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {ramFilter !== 'ALL' && (
                <span className="ac-chip">
                  RAM: {ramFilter === 'UNKNOWN' ? 'Não informada' : `${ramFilter} GB`}
                  <button type="button" onClick={() => setRamFilter('ALL')} aria-label="Remover filtro de RAM">
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {diskTypeFilter !== 'ALL' && (
                <span className="ac-chip">
                  Disco: {diskTypeFilter}
                  <button type="button" onClick={() => setDiskTypeFilter('ALL')} aria-label="Remover filtro de disco">
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {osFilter !== 'ALL' && (
                <span className="ac-chip">
                  Sistema: {osFilter}
                  <button type="button" onClick={() => setOsFilter('ALL')} aria-label="Remover filtro de sistema">
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              {versionFilter !== 'ALL' && (
                <span className="ac-chip">
                  Agente: {versionFilter === 'OUTDATED' ? 'Desatualizado' : 'Atualizado'}
                  <button type="button" onClick={() => setVersionFilter('ALL')} aria-label="Remover filtro de versão">
                    <IconClose size={11} />
                  </button>
                </span>
              )}
              <ResetPill type="button" onClick={clearAllEquipmentFilters}>
                Limpar tudo
              </ResetPill>
              <span className="ac-count">
                Exibindo {filteredMachines.length} de{' '}
                {statusFilter === 'REVOKED' ? revokedMachines.length : activeMachines.length} estações
              </span>
            </ActiveChipsRow>
          )}

          {/* B) FAIXA DE QUANTITATIVOS REATIVOS E CLICÁVEIS */}
          <KpiBand aria-label="Resumo quantitativo da frota filtrado">
            <ClickableKpiCell
              $color="#1E2420"
              $active={statusFilter === 'ALL' && versionFilter === 'ALL'}
              onClick={() => {
                setStatusFilter('ALL');
                setVersionFilter('ALL');
              }}
              title="Exibir todas as estações deste filtro"
            >
              <span className="k-label">
                <span className="k-dot" />
                Total {hasActiveContextFilter ? '(filtrado)' : 'de estações'}
              </span>
              <span className="k-val">{kpis.total}</span>
              <span className="k-sub">
                {kpis.desktops} Desk · {kpis.laptops} Note
              </span>
            </ClickableKpiCell>

            <ClickableKpiCell
              $color="#2D6A4F"
              $active={statusFilter === 'ONLINE' && versionFilter === 'ALL'}
              onClick={() => {
                setVersionFilter('ALL');
                setStatusFilter((prev) =>
                  prev === 'ONLINE' && versionFilter === 'ALL' ? 'ALL' : 'ONLINE'
                );
              }}
              title="Filtrar estações online (inclui saudáveis, atenção e críticos)"
            >
              <span className="k-label">
                <span className="k-dot" />
                Online
              </span>
              <span className="k-val">{kpis.online}</span>
              <span className="k-sub">
                {kpis.normal} saudáveis · {kpis.warning} atenção · {kpis.critical} críticos
              </span>
            </ClickableKpiCell>

            <ClickableKpiCell
              $color="#B45309"
              $active={
                versionFilter === 'ALL' &&
                (statusFilter === 'ATTENTION' ||
                  statusFilter === 'WARNING' ||
                  statusFilter === 'CRITICAL')
              }
              onClick={() => {
                setVersionFilter('ALL');
                setStatusFilter((prev) =>
                  prev === 'ATTENTION' && versionFilter === 'ALL' ? 'ALL' : 'ATTENTION'
                );
              }}
              title="Filtrar estações online que estão em atenção ou estado crítico"
            >
              <span className="k-label">
                <span className="k-dot" />
                Atenção / Crítico
              </span>
              <span className="k-val">{kpis.attention}</span>
              <span className="k-sub">
                {kpis.warning} atenção · {kpis.critical} críticos (online)
              </span>
            </ClickableKpiCell>

            <ClickableKpiCell
              $color="#64748B"
              $active={
                versionFilter === 'ALL' &&
                (statusFilter === 'OFFLINE' || statusFilter === 'OFFLINE_24H')
              }
              $chipActive={versionFilter === 'ALL' && statusFilter === 'OFFLINE_24H'}
              onClick={() => {
                setVersionFilter('ALL');
                setStatusFilter((prev) =>
                  prev === 'OFFLINE' && versionFilter === 'ALL' ? 'ALL' : 'OFFLINE'
                );
              }}
              title="Filtrar estações desligadas ou sem heartbeat recente"
            >
              <span className="k-label">
                <span className="k-dot" />
                Offline
              </span>
              <span className="k-val">{kpis.offline}</span>
              <span className="k-sub">
                Sem comunicação
                <span
                  role="button"
                  tabIndex={0}
                  className="k-inline-chip"
                  onClick={(e) => {
                    e.stopPropagation();
                    setVersionFilter('ALL');
                    setStatusFilter((prev) =>
                      prev === 'OFFLINE_24H' && versionFilter === 'ALL' ? 'ALL' : 'OFFLINE_24H'
                    );
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      setVersionFilter('ALL');
                      setStatusFilter((prev) =>
                        prev === 'OFFLINE_24H' && versionFilter === 'ALL' ? 'ALL' : 'OFFLINE_24H'
                      );
                    }
                  }}
                  title="Filtrar somente estações offline há mais de 24 horas"
                >
                  {kpis.offline24h} &gt;24h
                </span>
              </span>
            </ClickableKpiCell>

            <ClickableKpiCell
              $color="#B45309"
              $active={versionFilter === 'OUTDATED'}
              onClick={() => {
                setStatusFilter('ALL');
                setVersionFilter((prev) =>
                  prev === 'OUTDATED' && statusFilter === 'ALL' ? 'ALL' : 'OUTDATED'
                );
              }}
              title="Filtrar estações com agente desatualizado"
            >
              <span className="k-label">
                <span className="k-dot" />
                Agentes desatualizados
              </span>
              <span className="k-val">{kpis.outdated}</span>
              <NeutralRevokedPill
                as="span"
                role="button"
                tabIndex={0}
                data-inventory-revoked-btn="true"
                $hasItems={revokedMachines.length > 0}
                $active={statusFilter === 'REVOKED' && versionFilter === 'ALL'}
                onClick={(e) => {
                  e.stopPropagation();
                  setVersionFilter('ALL');
                  setStatusFilter((prev) =>
                    prev === 'REVOKED' && versionFilter === 'ALL' ? 'ALL' : 'REVOKED'
                  );
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    setVersionFilter('ALL');
                    setStatusFilter((prev) =>
                      prev === 'REVOKED' && versionFilter === 'ALL' ? 'ALL' : 'REVOKED'
                    );
                  }
                }}
                title="Exibir estações removidas do painel ou com credencial revogada"
              >
                <IconBan size={10} />
                Revogados ({revokedMachines.length})
              </NeutralRevokedPill>
            </ClickableKpiCell>
          </KpiBand>

          {/* B2) RESUMO RÁPIDO DE HARDWARE (Print 4 — mini-donuts clicáveis) */}
          <HardwareSummaryGrid aria-label="Distribuição rápida de hardware do grupo filtrado">
            <HwMiniCard>
              <div className="hw-head">
                <h4>Memória RAM instalada</h4>
                <span>Clique em uma faixa para filtrar</span>
              </div>
              <div className="hw-body">
                <MiniRingSvg
                  centerLabel={String(hardwareSummary.ram.total)}
                  segments={[
                    { value: hardwareSummary.ram.gb4, color: '#92400E' },
                    { value: hardwareSummary.ram.gb8, color: '#2D6A4F' },
                    { value: hardwareSummary.ram.gb16Plus, color: '#1E2420' },
                    { value: hardwareSummary.ram.unknown, color: '#CBD5D1' },
                  ]}
                />
                <div className="hw-legend">
                  <button
                    type="button"
                    className="hw-row"
                    data-active={ramFilter === '4'}
                    onClick={() => setRamFilter((p) => (p === '4' ? 'ALL' : '4'))}
                  >
                    <span className="lbl"><span className="dot" style={{ background: '#92400E' }} />4 GB</span>
                    <span className="val">{hardwareSummary.ram.gb4}</span>
                  </button>
                  <button
                    type="button"
                    className="hw-row"
                    data-active={ramFilter === '8'}
                    onClick={() => setRamFilter((p) => (p === '8' ? 'ALL' : '8'))}
                  >
                    <span className="lbl"><span className="dot" style={{ background: '#2D6A4F' }} />8 GB</span>
                    <span className="val">{hardwareSummary.ram.gb8}</span>
                  </button>
                  <button
                    type="button"
                    className="hw-row"
                    data-active={ramFilter === '16'}
                    disabled={hardwareSummary.ram.gb16Plus === 0}
                    onClick={() => setRamFilter((p) => (p === '16' ? 'ALL' : '16'))}
                  >
                    <span className="lbl"><span className="dot" style={{ background: '#1E2420' }} />16+ GB</span>
                    <span className="val">{hardwareSummary.ram.gb16Plus}</span>
                  </button>
                  {hardwareSummary.ram.unknown > 0 && (
                    <button
                      type="button"
                      className="hw-row"
                      data-active={ramFilter === 'UNKNOWN'}
                      onClick={() => setRamFilter((p) => (p === 'UNKNOWN' ? 'ALL' : 'UNKNOWN'))}
                    >
                      <span className="lbl"><span className="dot" style={{ background: '#CBD5D1' }} />Não informada</span>
                      <span className="val">{hardwareSummary.ram.unknown}</span>
                    </button>
                  )}
                </div>
              </div>
            </HwMiniCard>

            <HwMiniCard>
              <div className="hw-head">
                <h4>Sistema operacional</h4>
                <span>Windows reportado pelo agente</span>
              </div>
              <div className="hw-body">
                <MiniRingSvg
                  centerLabel={String(hardwareSummary.os.total)}
                  segments={[
                    { value: hardwareSummary.os.win10, color: '#92400E' },
                    { value: hardwareSummary.os.win11, color: '#2D6A4F' },
                    { value: hardwareSummary.os.other, color: '#64748B' },
                  ]}
                />
                <div className="hw-legend">
                  <button
                    type="button"
                    className="hw-row"
                    data-active={osFilter === 'WIN10'}
                    onClick={() => setOsFilter((p) => (p === 'WIN10' ? 'ALL' : 'WIN10'))}
                  >
                    <span className="lbl"><span className="dot" style={{ background: '#92400E' }} />Windows 10</span>
                    <span className="val">{hardwareSummary.os.win10}</span>
                  </button>
                  <button
                    type="button"
                    className="hw-row"
                    data-active={osFilter === 'WIN11'}
                    onClick={() => setOsFilter((p) => (p === 'WIN11' ? 'ALL' : 'WIN11'))}
                  >
                    <span className="lbl"><span className="dot" style={{ background: '#2D6A4F' }} />Windows 11</span>
                    <span className="val">{hardwareSummary.os.win11}</span>
                  </button>
                  <button
                    type="button"
                    className="hw-row"
                    data-active={osFilter === 'OTHER'}
                    disabled={hardwareSummary.os.other === 0}
                    onClick={() => setOsFilter((p) => (p === 'OTHER' ? 'ALL' : 'OTHER'))}
                  >
                    <span className="lbl"><span className="dot" style={{ background: '#64748B' }} />Server / Outros</span>
                    <span className="val">{hardwareSummary.os.other}</span>
                  </button>
                </div>
              </div>
            </HwMiniCard>

            <HwMiniCard>
              <div className="hw-head">
                <h4>Armazenamento</h4>
                <span>Tipo de disco principal</span>
              </div>
              <div className="hw-body">
                <MiniRingSvg
                  centerLabel={String(hardwareSummary.disk.total)}
                  segments={[
                    { value: hardwareSummary.disk.ssd, color: '#2D6A4F' },
                    { value: hardwareSummary.disk.hdd, color: '#B45309' },
                    { value: hardwareSummary.disk.unknown, color: '#CBD5D1' },
                  ]}
                />
                <div className="hw-legend">
                  <button
                    type="button"
                    className="hw-row"
                    data-active={diskTypeFilter === 'SSD'}
                    onClick={() => setDiskTypeFilter((p) => (p === 'SSD' ? 'ALL' : 'SSD'))}
                  >
                    <span className="lbl"><span className="dot" style={{ background: '#2D6A4F' }} />SSD / NVMe</span>
                    <span className="val">{hardwareSummary.disk.ssd}</span>
                  </button>
                  <button
                    type="button"
                    className="hw-row"
                    data-active={diskTypeFilter === 'HDD'}
                    onClick={() => setDiskTypeFilter((p) => (p === 'HDD' ? 'ALL' : 'HDD'))}
                  >
                    <span className="lbl"><span className="dot" style={{ background: '#B45309' }} />HD mecânico</span>
                    <span className="val">{hardwareSummary.disk.hdd}</span>
                  </button>
                  {hardwareSummary.disk.unknown > 0 && (
                    <button type="button" className="hw-row" disabled>
                      <span className="lbl"><span className="dot" style={{ background: '#CBD5D1' }} />Não informado</span>
                      <span className="val">{hardwareSummary.disk.unknown}</span>
                    </button>
                  )}
                </div>
              </div>
            </HwMiniCard>
          </HardwareSummaryGrid>

          {/* C) ANALYTICS COLAPSÁVEL (GRÁFICOS PIZZA & TORRE / LISTA) */}
          <AnalyticsBar>
            <div className="ab-left">
              <span>Gráficos &amp; distribuição</span>
              {hasActiveContextFilter && (
                <span className="ab-filter-note">
                  Filtro ativo · {contextFilteredMachines.length} de {activeMachines.length} estações
                </span>
              )}
            </div>
            <div className="ab-right">
              {analyticsOpen && (
                <SegmentedToggle role="tablist" aria-label="Visualização da distribuição">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={analyticsView === 'CHARTS'}
                    className={analyticsView === 'CHARTS' ? 'active' : ''}
                    onClick={() => setAnalyticsView('CHARTS')}
                  >
                    Gráficos (Pizza &amp; Torre)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={analyticsView === 'LIST'}
                    className={analyticsView === 'LIST' ? 'active' : ''}
                    onClick={() => setAnalyticsView('LIST')}
                  >
                    Lista por unidade / setor
                  </button>
                </SegmentedToggle>
              )}
              <MiniActionBtn
                type="button"
                onClick={() => setAnalyticsOpen((prev) => !prev)}
                aria-expanded={analyticsOpen}
              >
                {analyticsOpen ? <IconChevronDown size={12} /> : <IconChevronRight size={12} />}
                <span>{analyticsOpen ? 'Recolher' : 'Mostrar gráficos'}</span>
              </MiniActionBtn>
            </div>
          </AnalyticsBar>

          {analyticsOpen &&
            (analyticsView === 'CHARTS' ? (
              <FleetChartsPanel
                machines={contextFilteredMachines}
                unitCounts={unitCounts}
                sectorCounts={sectorCounts}
                unitFilter={unitFilter}
                sectorFilter={sectorFilter}
                statusFilter={statusFilter}
                selectedUnitName={selectedUnitObj ? fixTextEncoding(selectedUnitObj.name) : null}
                onSelectStatus={(nextStatus) => setStatusFilter(nextStatus)}
                onSelectUnit={(nextUnitId) => {
                  if (String(unitFilter) === String(nextUnitId)) {
                    setUnitFilter('ALL');
                    setSectorFilter('ALL');
                  } else {
                    setUnitFilter(String(nextUnitId));
                    setSectorFilter('ALL');
                  }
                }}
                onSelectSector={(nextSectorId, nextUnitId) => {
                  if (String(sectorFilter) === String(nextSectorId)) {
                    setSectorFilter('ALL');
                  } else {
                    setUnitFilter(String(nextUnitId));
                    setSectorFilter(String(nextSectorId));
                  }
                }}
              />
            ) : (
              <QuantPanel aria-label="Quantitativo de computadores por unidade e setor">
                <QuantColumn>
                  <QuantHead>
                    <div className="q-title">
                      <IconBuilding size={14} />
                      <span>Quantitativo por unidade</span>
                    </div>
                    <div className="q-meta">
                      {unitFilter !== 'ALL' && (
                        <ResetPill
                          type="button"
                          onClick={() => {
                            setUnitFilter('ALL');
                            setSectorFilter('ALL');
                          }}
                        >
                          Todas
                        </ResetPill>
                      )}
                      <span className="q-count">{unitCounts.length} unidades</span>
                    </div>
                  </QuantHead>
                  <QuantList>
                    {unitCounts.map((u) => {
                      const isSelected = String(u.id) === String(unitFilter);
                      const denom = unitCounts.reduce((acc, item) => acc + item.total, 0);
                      const share = denom > 0 ? Math.round((u.total / denom) * 100) : 0;
                      const onlineCount = u.normal + u.warning + u.critical;
                      return (
                        <QuantRow
                          key={u.id}
                          type="button"
                          $active={isSelected}
                          onClick={() => {
                            if (isSelected) {
                              setUnitFilter('ALL');
                              setSectorFilter('ALL');
                            } else {
                              setUnitFilter(String(u.id));
                              setSectorFilter('ALL');
                            }
                          }}
                          title={`Clique para filtrar estações de ${u.name}`}
                        >
                          <div className="qr-top">
                            <div className="qr-name-wrap">
                              <span className="qr-name">{u.name}</span>
                              {(u.neighborhood || u.code) && (
                                <span className="qr-sub">
                                  {u.neighborhood || u.code}
                                  {u.neighborhood && u.code ? ` · ${u.code}` : ''}
                                </span>
                              )}
                            </div>
                            <span className="qr-total">
                              {u.total} {u.total === 1 ? 'PC' : 'PCs'}
                              <span className="qr-pct">{share}%</span>
                            </span>
                          </div>
                          <div className="qr-bar-row">
                            <div className="qr-track">
                              <div className="qr-seg" style={{ width: `${(u.normal / maxUnitTotal) * 100}%`, background: '#2D6A4F' }} />
                              <div className="qr-seg" style={{ width: `${(u.warning / maxUnitTotal) * 100}%`, background: '#B45309' }} />
                              <div className="qr-seg" style={{ width: `${(u.critical / maxUnitTotal) * 100}%`, background: '#C81E1E' }} />
                              <div className="qr-seg" style={{ width: `${(u.offline / maxUnitTotal) * 100}%`, background: '#94A3B8' }} />
                            </div>
                            <span className="qr-breakdown">
                              {u.total === 0
                                ? 'Sem estações'
                                : `${onlineCount} ${onlineCount === 1 ? 'ligado' : 'ligados'} · ${u.offline} ${u.offline === 1 ? 'desligado' : 'desligados'}`}
                            </span>
                          </div>
                        </QuantRow>
                      );
                    })}
                  </QuantList>
                </QuantColumn>

                <QuantColumn>
                  <QuantHead>
                    <div className="q-title">
                      <IconLayers size={14} />
                      <span>
                        {selectedUnitObj
                          ? `Setores — ${fixTextEncoding(selectedUnitObj.name)}`
                          : 'Quantitativo por setor'}
                      </span>
                    </div>
                    <div className="q-meta">
                      {sectorFilter !== 'ALL' && (
                        <ResetPill type="button" onClick={() => setSectorFilter('ALL')}>
                          Limpar setor
                        </ResetPill>
                      )}
                      <span className="q-count">{sectorCounts.length} setores</span>
                    </div>
                  </QuantHead>
                  <QuantList>
                    {sectorCounts.length === 0 ? (
                      <EmptyBox>Nenhum setor cadastrado nesta unidade.</EmptyBox>
                    ) : (
                      sectorCounts.map((s) => {
                        const isSelected = String(s.id) === String(sectorFilter);
                        const onlineCount = s.normal + s.warning + s.critical;
                        return (
                          <QuantRow
                            key={s.id}
                            type="button"
                            $active={isSelected}
                            onClick={() => {
                              if (isSelected) {
                                setSectorFilter('ALL');
                              } else {
                                setUnitFilter(String(s.unitId));
                                setSectorFilter(String(s.id));
                              }
                            }}
                            title={`Clique para filtrar estações do setor ${s.name}`}
                          >
                            <div className="qr-top">
                              <div className="qr-name-wrap">
                                <span className="qr-name">{s.name}</span>
                                <span className="qr-sub">
                                  {s.code}
                                  {unitFilter === 'ALL' && s.unitName ? ` · ${s.unitName}` : ''}
                                </span>
                              </div>
                              <span className="qr-total">
                                {s.total} {s.total === 1 ? 'PC' : 'PCs'}
                              </span>
                            </div>
                            <div className="qr-bar-row">
                              <div className="qr-track">
                                <div className="qr-seg" style={{ width: `${(s.normal / maxSectorTotal) * 100}%`, background: '#2D6A4F' }} />
                                <div className="qr-seg" style={{ width: `${(s.warning / maxSectorTotal) * 100}%`, background: '#B45309' }} />
                                <div className="qr-seg" style={{ width: `${(s.critical / maxSectorTotal) * 100}%`, background: '#C81E1E' }} />
                                <div className="qr-seg" style={{ width: `${(s.offline / maxSectorTotal) * 100}%`, background: '#94A3B8' }} />
                              </div>
                              <span className="qr-breakdown">
                                {s.total === 0
                                  ? 'Vazio'
                                  : `${onlineCount} ${onlineCount === 1 ? 'ligado' : 'ligados'} · ${s.offline} ${s.offline === 1 ? 'desligado' : 'desligados'}`}
                              </span>
                            </div>
                          </QuantRow>
                        );
                      })
                    )}
                  </QuantList>
                </QuantColumn>
              </QuantPanel>
            ))}

          {/* C2) PILLS RÁPIDOS DE SITUAÇÃO ACIMA DA TABELA (Print 4) */}
          <StatusQuickBar aria-label="Atalhos de situação da lista">
            <div className="sq-pills">
              <StatusQuickPill
                type="button"
                $active={statusFilter === 'ALL' && versionFilter === 'ALL'}
                onClick={() => {
                  setVersionFilter('ALL');
                  setStatusFilter('ALL');
                }}
              >
                <span>Todos</span>
                <span className="sq-cnt">{kpis.total}</span>
              </StatusQuickPill>
              <StatusQuickPill
                type="button"
                $tone="danger"
                $active={statusFilter === 'CRITICAL' && versionFilter === 'ALL'}
                onClick={() => {
                  setVersionFilter('ALL');
                  setStatusFilter((p) => (p === 'CRITICAL' && versionFilter === 'ALL' ? 'ALL' : 'CRITICAL'));
                }}
              >
                <span>Críticos</span>
                <span className="sq-cnt">{kpis.critical}</span>
              </StatusQuickPill>
              <StatusQuickPill
                type="button"
                $tone="warn"
                $active={statusFilter === 'WARNING' && versionFilter === 'ALL'}
                onClick={() => {
                  setVersionFilter('ALL');
                  setStatusFilter((p) => (p === 'WARNING' && versionFilter === 'ALL' ? 'ALL' : 'WARNING'));
                }}
              >
                <span>Atenção</span>
                <span className="sq-cnt">{kpis.warning}</span>
              </StatusQuickPill>
              <StatusQuickPill
                type="button"
                $active={statusFilter === 'ONLINE' && versionFilter === 'ALL'}
                onClick={() => {
                  setVersionFilter('ALL');
                  setStatusFilter((p) => (p === 'ONLINE' && versionFilter === 'ALL' ? 'ALL' : 'ONLINE'));
                }}
              >
                <span>Online</span>
                <span className="sq-cnt">{kpis.online}</span>
              </StatusQuickPill>
              <StatusQuickPill
                type="button"
                $active={statusFilter === 'OFFLINE' && versionFilter === 'ALL'}
                onClick={() => {
                  setVersionFilter('ALL');
                  setStatusFilter((p) => (p === 'OFFLINE' && versionFilter === 'ALL' ? 'ALL' : 'OFFLINE'));
                }}
              >
                <span>Offline</span>
                <span className="sq-cnt">{kpis.offline}</span>
              </StatusQuickPill>
              <StatusQuickPill
                type="button"
                $tone="warn"
                $active={statusFilter === 'OFFLINE_24H' && versionFilter === 'ALL'}
                onClick={() => {
                  setVersionFilter('ALL');
                  setStatusFilter((p) =>
                    p === 'OFFLINE_24H' && versionFilter === 'ALL' ? 'ALL' : 'OFFLINE_24H'
                  );
                }}
              >
                <span>Offline &gt;24h</span>
                <span className="sq-cnt">{kpis.offline24h}</span>
              </StatusQuickPill>
            </div>
            <span className="sq-hint">Clique em uma estação para abrir a ficha lateral</span>
          </StatusQuickBar>

          {/* D) TABELA LIMPA DE ESTAÇÕES */}
          <TableCard>
            <TableScroller>
              {filteredMachines.length === 0 ? (
                <EmptyBox>
                  {statusFilter === 'REVOKED' && revokedMachines.length === 0
                    ? 'Nenhuma estação removida ou revogada no momento.'
                    : 'Nenhuma estação corresponde aos filtros atuais.'}
                </EmptyBox>
              ) : (
                <StyledTable>
                  <thead>
                    <tr>
                      <th
                        aria-sort={
                          machineSort.key === 'hostname'
                            ? machineSort.dir === 'asc'
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                      >
                        <SortHeaderBtn
                          type="button"
                          $active={machineSort.key === 'hostname'}
                          onClick={() => toggleMachineSort('hostname', 'asc')}
                          title="Ordenar por nome da estação (A–Z / Z–A)"
                        >
                          <span>Estação</span>
                          <SortArrows active={machineSort.key === 'hostname'} dir={machineSort.dir} />
                        </SortHeaderBtn>
                      </th>
                      <th
                        aria-sort={
                          machineSort.key === 'unit'
                            ? machineSort.dir === 'asc'
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                      >
                        <SortHeaderBtn
                          type="button"
                          $active={machineSort.key === 'unit'}
                          onClick={() => toggleMachineSort('unit', 'asc')}
                          title="Ordenar por unidade e setor"
                        >
                          <span>Unidade / Setor</span>
                          <SortArrows active={machineSort.key === 'unit'} dir={machineSort.dir} />
                        </SortHeaderBtn>
                      </th>
                      <th
                        aria-sort={
                          machineSort.key === 'status'
                            ? machineSort.dir === 'asc'
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                      >
                        <SortHeaderBtn
                          type="button"
                          $active={machineSort.key === 'status'}
                          onClick={() => toggleMachineSort('status', 'desc')}
                          title="Ordenar por gravidade e tempo offline"
                        >
                          <span>Status & Recursos</span>
                          <SortArrows active={machineSort.key === 'status'} dir={machineSort.dir} />
                        </SortHeaderBtn>
                      </th>
                      <th
                        aria-sort={
                          machineSort.key === 'ip'
                            ? machineSort.dir === 'asc'
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                      >
                        <SortHeaderBtn
                          type="button"
                          $active={machineSort.key === 'ip'}
                          onClick={() => toggleMachineSort('ip', 'asc')}
                          title="Ordenar numericamente por endereço IPv4"
                        >
                          <span>IPv4 / MAC</span>
                          <SortArrows active={machineSort.key === 'ip'} dir={machineSort.dir} />
                        </SortHeaderBtn>
                      </th>
                      <th
                        aria-sort={
                          machineSort.key === 'hardware'
                            ? machineSort.dir === 'asc'
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                      >
                        <SortHeaderBtn
                          type="button"
                          $active={machineSort.key === 'hardware'}
                          onClick={() => toggleMachineSort('hardware', 'desc')}
                          title="Ordenar por memória RAM e capacidade de disco"
                        >
                          <span>Hardware</span>
                          <SortArrows active={machineSort.key === 'hardware'} dir={machineSort.dir} />
                        </SortHeaderBtn>
                      </th>
                      <th
                        aria-sort={
                          machineSort.key === 'last_seen'
                            ? machineSort.dir === 'asc'
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                      >
                        <SortHeaderBtn
                          type="button"
                          $active={machineSort.key === 'last_seen'}
                          onClick={() => toggleMachineSort('last_seen', 'asc')}
                          title="Ordenar por última comunicação (mais tempo offline primeiro)"
                        >
                          <span>Agente / Sinal</span>
                          <SortArrows active={machineSort.key === 'last_seen'} dir={machineSort.dir} />
                        </SortHeaderBtn>
                      </th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMachines.map((m) => {
                      const st = STATUS_META[m.health_status] || STATUS_META.OFFLINE;
                      const outdated =
                        m.agent_version && isAgentOutdated(m.agent_version, latestAgentVersion);
                      const revoked = Boolean(Number(m.is_revoked));
                      const chassisKey = resolveMachineChassis(m);
                      const chassisLabel = formatChassisLabel(chassisKey);
                      const ipCopyId = `ip-${m.id}`;
                      const isInspected = Number(inspectedMachineId) === Number(m.id);
                      const handleRowInspect = () => {
                        if (revoked) return;
                        if (onInspectMachine) onInspectMachine(m);
                        else onOpenMachineInMap?.(m);
                      };
                      return (
                        <tr
                          key={m.id}
                          data-inventory-machine-row={m.id}
                          onClick={handleRowInspect}
                          style={{
                            cursor: revoked ? 'default' : 'pointer',
                            background: isInspected ? 'rgba(45, 106, 79, 0.08)' : undefined,
                            boxShadow: isInspected ? 'inset 3px 0 0 #2D6A4F' : undefined,
                          }}
                        >
                          <td>
                            <button
                              type="button"
                              className="host-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRowInspect();
                              }}
                              style={revoked ? { cursor: 'default' } : undefined}
                              title={
                                revoked
                                  ? 'Estação revogada (clique em Reativar para voltar ao Mapa 3D)'
                                  : 'Abrir detalhes desta estação no painel lateral'
                              }
                            >
                              <span>{m.hostname}</span>
                              <StatusBadge
                                $bg={
                                  chassisKey === 'LAPTOP'
                                    ? 'rgba(37, 99, 235, 0.11)'
                                    : chassisKey === 'SERVER'
                                      ? 'rgba(124, 58, 237, 0.11)'
                                      : 'rgba(100, 116, 139, 0.11)'
                                }
                                $color={
                                  chassisKey === 'LAPTOP'
                                    ? '#1D4ED8'
                                    : chassisKey === 'SERVER'
                                      ? '#6D28D9'
                                      : '#475569'
                                }
                              >
                                {chassisLabel}
                              </StatusBadge>
                              {revoked && (
                                <StatusBadge $bg="rgba(200,30,30,0.10)" $color="#C81E1E">
                                  Revogado
                                </StatusBadge>
                              )}
                            </button>
                            <div className="sub-line" title={m.os_version || ''}>
                              {m.health_status !== 'OFFLINE' && m.logged_user
                                ? `${m.logged_user} · ${m.os_version || 'Windows'}`
                                : m.os_version || 'Windows'}
                            </div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 600 }}>
                              {fixTextEncoding(m.unit_name || '—')}
                            </div>
                            <div className="sub-line">
                              {fixTextEncoding(m.sector_name || '—')}
                              {m.sector_code ? ` · ${m.sector_code}` : ''}
                            </div>
                          </td>
                          <td>
                            {(() => {
                              const opState = deriveMachineOperationalState(m);
                              const isOffline = m.health_status === 'OFFLINE';
                              const isAlert =
                                m.health_status === 'WARNING' || m.health_status === 'CRITICAL';
                              const isCrit = m.health_status === 'CRITICAL';
                              const hl = getAlertHighlights(m);
                              const cpuText = `CPU ${Number(m.cpu_usage_pct || 0).toFixed(0)}%`;
                              const ramText = `RAM ${Number(m.ram_usage_pct || 0).toFixed(0)}%`;
                              const dskText = `DSK ${Number(m.disk_usage_pct || 0).toFixed(0)}%`;
                              return (
                                <>
                                  <StatusStack>
                                    {isOffline ? (
                                      <StatusBadge
                                        $bg={
                                          opState.isOffline24h
                                            ? 'rgba(234, 88, 12, 0.12)'
                                            : STATUS_META.OFFLINE.bg
                                        }
                                        $color={
                                          opState.isOffline24h ? '#C2410C' : STATUS_META.OFFLINE.color
                                        }
                                      >
                                        <i />
                                        {opState.isOffline24h ? 'Offline >24h' : 'Offline'}
                                      </StatusBadge>
                                    ) : (
                                      <>
                                        <StatusBadge
                                          $bg={STATUS_META.NORMAL.bg}
                                          $color={STATUS_META.NORMAL.color}
                                        >
                                          <i />
                                          Online
                                        </StatusBadge>
                                        {isAlert && (
                                          <StatusBadge $bg={st.bg} $color={st.color}>
                                            <i />
                                            {st.label}
                                          </StatusBadge>
                                        )}
                                      </>
                                    )}
                                  </StatusStack>
                                  {isOffline ? (
                                    <div className="sub-line">{formatOfflineAgo(m)}</div>
                                  ) : (
                                    <div className="sub-line mono">
                                      {hl.cpu ? <ReasonHint $critical={isCrit}>{cpuText}</ReasonHint> : cpuText}
                                      {' · '}
                                      {hl.ram ? <ReasonHint $critical={isCrit}>{ramText}</ReasonHint> : ramText}
                                      {' · '}
                                      {hl.disk ? <ReasonHint $critical={isCrit}>{dskText}</ReasonHint> : dskText}
                                      {hl.extraLabel && (
                                        <>
                                          {' · '}
                                          <ReasonHint $critical={isCrit}>{hl.extraLabel}</ReasonHint>
                                        </>
                                      )}
                                    </div>
                                  )}
                                </>
                              );
                            })()}
                          </td>
                          <td>
                            <CopyChip
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopy(ipCopyId, m.ip_address);
                              }}
                              title="Copiar endereço IPv4"
                            >
                              <span>{m.ip_address || '—'}</span>
                              {copiedKey === ipCopyId ? (
                                <IconCheck size={12} />
                              ) : (
                                <IconCopy size={12} />
                              )}
                            </CopyChip>
                            <div className="sub-line mono">{m.mac_address || '—'}</div>
                          </td>
                          <td>
                            {(() => {
                              const ramGb = resolveNominalRamGb(m) || null;
                              const hwMain = cleanHardwareModel(
                                m.model,
                                m.hardware_model,
                                m.cpu_model
                              );
                              const hwSub = [
                                ramGb ? `${ramGb}GB RAM` : null,
                                m.disk_total_gb
                                  ? `${m.disk_total_gb}GB${m.disk_type && m.disk_type !== 'UNKNOWN' ? ` ${m.disk_type}` : ''}`
                                  : null,
                                m.serial_number && !OEM_JUNK_RE.test(String(m.serial_number).trim())
                                  ? m.serial_number
                                  : null,
                              ]
                                .filter(Boolean)
                                .join(' · ');
                              return (
                                <>
                                  <div
                                    style={{
                                      maxWidth: '175px',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                      fontWeight: 500,
                                    }}
                                    title={`${hwMain}${m.cpu_model && hwMain !== m.cpu_model ? ` · ${m.cpu_model}` : ''}`}
                                  >
                                    {hwMain}
                                  </div>
                                  <div className="sub-line mono" title={hwSub}>
                                    {hwSub || '—'}
                                  </div>
                                </>
                              );
                            })()}
                          </td>
                          <td>
                            <StatusBadge
                              $bg={outdated ? 'rgba(180,83,9,0.11)' : 'rgba(45,106,79,0.09)'}
                              $color={outdated ? '#B45309' : '#2D6A4F'}
                            >
                              <span className="mono" style={{ fontSize: '0.68rem' }}>
                                {String(m.agent_version || '—').replace(/-native-exe$/i, '')}
                              </span>
                            </StatusBadge>
                            <div className="sub-line">{formatDateTime(m.last_seen_at)}</div>
                          </td>
                          <td>
                            {(() => {
                              const hasSecondary = (!revoked && canMove) || isAdmin;
                              const isMenuOpen = openRowMenu?.id === m.id;
                              return (
                                <RowActions>
                                  {!revoked && (
                                    <MiniActionBtn
                                      type="button"
                                      $accent
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onOpenMachineInMap?.(m);
                                      }}
                                      title="Focar estação no mapa"
                                    >
                                      <IconMapPin size={12} />
                                      <span>Mapa</span>
                                    </MiniActionBtn>
                                  )}
                                  {hasSecondary && (
                                    <MoreMenuBtn
                                      type="button"
                                      $open={isMenuOpen}
                                      aria-label={`Mais ações para ${m.hostname}`}
                                      aria-expanded={isMenuOpen}
                                      data-inventory-reactivate-btn={revoked ? 'true' : undefined}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (isMenuOpen) {
                                          setOpenRowMenu(null);
                                          return;
                                        }
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        const menuHeight = revoked ? 92 : 96;
                                        const openUp =
                                          window.innerHeight - rect.bottom < menuHeight + 16;
                                        setOpenRowMenu({
                                          id: m.id,
                                          machine: m,
                                          top: openUp ? rect.top - menuHeight : rect.bottom + 4,
                                          right: Math.max(8, window.innerWidth - rect.right),
                                        });
                                      }}
                                    >
                                      ⋯
                                    </MoreMenuBtn>
                                  )}
                                </RowActions>
                              );
                            })()}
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
          <CategoryPillRow role="tablist" aria-label="Categorias de alterações de hardware">
            {CHANGE_CATEGORY_OPTIONS.map((opt) => (
              <CategoryPill
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={changeCategory === opt.key}
                $active={changeCategory === opt.key}
                $warn={opt.key === 'HARDWARE' && Number(changeCounts.DOWNGRADE || 0) > 0}
                onClick={() => setChangeCategory(opt.key)}
              >
                <span>{opt.label}</span>
                <span className="p-count">{Number(changeCounts[opt.key] || 0)}</span>
              </CategoryPill>
            ))}
          </CategoryPillRow>

          <FilterBar>
            <div className="search-box">
              <span className="search-ico">
                <IconSearch size={14} />
              </span>
              <input
                type="text"
                aria-label="Filtrar alterações de hardware"
                placeholder="Filtrar por hostname, unidade, campo ou valor..."
                value={changeSearch}
                onChange={(e) => setChangeSearch(e.target.value)}
              />
            </div>
          </FilterBar>

          <TableCard>
            <TableScroller>
              {changesLoading ? (
                <EmptyBox>Carregando histórico de alterações de hardware...</EmptyBox>
              ) : filteredChanges.length === 0 ? (
                <EmptyBox>
                  Nenhuma alteração encontrada nesta categoria até o momento.
                </EmptyBox>
              ) : (
                <StyledTable>
                  <thead>
                    <tr>
                      <th>Data / Hora</th>
                      <th>Estação</th>
                      <th>Unidade / Setor</th>
                      <th>Componente / Campo</th>
                      <th>Classificação</th>
                      <th>Antes → Depois</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredChanges.map((c) => {
                      const dir = getDirectionBadge(c);
                      const targetMachine = allMachines.find(
                        (m) => Number(m.id) === Number(c.machine_id)
                      );
                      return (
                        <tr key={c.id}>
                          <td className="mono">{formatDateTime(c.changed_at)}</td>
                          <td>
                            {targetMachine && onOpenMachineInMap ? (
                              <HostLinkBtn
                                type="button"
                                title="Abrir estação no mapa 3D"
                                onClick={() => onOpenMachineInMap(targetMachine)}
                              >
                                {c.hostname || `PC #${c.machine_id}`}
                              </HostLinkBtn>
                            ) : (
                              <span style={{ fontWeight: 700 }}>
                                {c.hostname || `PC #${c.machine_id}`}
                              </span>
                            )}
                          </td>
                          <td>
                            {fixTextEncoding(c.unit_name || '—')}
                            {c.sector_name ? ` · ${fixTextEncoding(c.sector_name)}` : ''}
                          </td>
                          <td>
                            <StatusBadge $bg="rgba(45,106,79,0.09)" $color="#2D6A4F">
                              {FIELD_LABELS[c.field_name] || c.field_name}
                            </StatusBadge>
                          </td>
                          <td>
                            <StatusBadge $bg={dir.bg} $color={dir.color}>
                              {dir.label}
                            </StatusBadge>
                          </td>
                          <td className="mono">
                            <span style={{ color: '#64748B' }}>
                              {formatChangeValue(c.field_name, c.old_value)}
                            </span>
                            {' → '}
                            <span style={{ color: '#1E2420', fontWeight: 700 }}>
                              {formatChangeValue(c.field_name, c.new_value)}
                            </span>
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
      )}

      {openRowMenu?.machine && (() => {
        const m = openRowMenu.machine;
        const revoked = Boolean(Number(m.is_revoked));
        return (
          <FloatingRowMenu
            role="menu"
            style={{ top: openRowMenu.top, right: openRowMenu.right }}
            onClick={(e) => e.stopPropagation()}
          >
            {!revoked && canMove && (
              <FloatingRowMenuItem
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenRowMenu(null);
                  openMoveModal(m);
                }}
              >
                <IconEdit size={13} />
                <span>Mover unidade / setor</span>
              </FloatingRowMenuItem>
            )}
            {isAdmin && (
              <FloatingRowMenuItem
                type="button"
                role="menuitem"
                $danger={!revoked}
                $accent={revoked}
                disabled={revokeBusyId === m.id}
                onClick={() => {
                  setOpenRowMenu(null);
                  handleToggleRevoke(m);
                }}
              >
                {revoked ? <IconShieldCheck size={13} /> : <IconBan size={13} />}
                <span>{revoked ? 'Reativar acesso' : 'Revogar agente'}</span>
              </FloatingRowMenuItem>
            )}
            {revoked && isAdmin && onDeleteMachine && (
              <FloatingRowMenuItem
                type="button"
                role="menuitem"
                data-inventory-perm-delete-btn="true"
                $danger
                onClick={() => {
                  setOpenRowMenu(null);
                  setPermDeleteModal({
                    open: true,
                    machine: m,
                    busy: false,
                    error: '',
                  });
                }}
              >
                <IconTrash size={13} />
                <span>Excluir definitivamente</span>
              </FloatingRowMenuItem>
            )}
          </FloatingRowMenu>
        );
      })()}

      {moveModal.open && moveModal.machine && (
        <ModalBackdrop
          onClick={() =>
            !moveModal.busy &&
            setMoveModal({ open: false, machine: null, unitId: '', sectorId: '', busy: false, error: '' })
          }
        >
          <ModalCard onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="m-head">
              <h3>Mover {moveModal.machine.hostname}</h3>
              <MiniActionBtn
                type="button"
                onClick={() =>
                  setMoveModal({ open: false, machine: null, unitId: '', sectorId: '', busy: false, error: '' })
                }
                aria-label="Fechar"
              >
                <IconClose size={13} />
              </MiniActionBtn>
            </div>
            <div className="m-field">
              <label htmlFor="inv-move-unit">Unidade de destino</label>
              <select
                id="inv-move-unit"
                value={moveModal.unitId}
                onChange={(e) => {
                  const nextUid = e.target.value;
                  const nextUnit = sortedUnits.find((u) => Number(u.id) === Number(nextUid));
                  const nextSectors = sortByLabel(nextUnit?.sectors || [], (s) => s.name);
                  setMoveModal((p) => ({
                    ...p,
                    unitId: nextUid,
                    sectorId: String(nextSectors[0]?.id || ''),
                  }));
                }}
              >
                {sortedUnits.map((u) => (
                  <option key={u.id} value={String(u.id)}>
                    {fixTextEncoding(u.name)}
                  </option>
                ))}
              </select>
            </div>
            <div className="m-field">
              <label htmlFor="inv-move-sector">Setor de destino</label>
              <select
                id="inv-move-sector"
                value={moveModal.sectorId}
                onChange={(e) => setMoveModal((p) => ({ ...p, sectorId: e.target.value }))}
              >
                {sortByLabel(moveTargetUnit?.sectors || [], (s) => s.name).map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {fixTextEncoding(s.name)} ({s.code})
                  </option>
                ))}
              </select>
            </div>
            {moveModal.error && <div className="m-err">{moveModal.error}</div>}
            <div className="m-foot">
              <ActionBtn
                type="button"
                disabled={moveModal.busy}
                onClick={() =>
                  setMoveModal({ open: false, machine: null, unitId: '', sectorId: '', busy: false, error: '' })
                }
              >
                Cancelar
              </ActionBtn>
              <ActionBtn
                type="button"
                $primary
                disabled={moveModal.busy}
                onClick={handleConfirmMove}
              >
                {moveModal.busy ? 'Movendo...' : 'Salvar localização'}
              </ActionBtn>
            </div>
          </ModalCard>
        </ModalBackdrop>
      )}

      {permDeleteModal.open && permDeleteModal.machine && (
        <ModalBackdrop
          onClick={() =>
            !permDeleteModal.busy &&
            setPermDeleteModal({ open: false, machine: null, busy: false, error: '' })
          }
        >
          <ModalCard
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Confirmar exclusão definitiva de estação"
          >
            <div className="m-head">
              <h3>Excluir definitivamente {permDeleteModal.machine.hostname}?</h3>
              <MiniActionBtn
                type="button"
                onClick={() =>
                  !permDeleteModal.busy &&
                  setPermDeleteModal({ open: false, machine: null, busy: false, error: '' })
                }
                aria-label="Fechar"
              >
                <IconClose size={13} />
              </MiniActionBtn>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#526058', lineHeight: 1.45 }}>
              Esta ação apaga permanentemente o cadastro de{' '}
              <strong>{permDeleteModal.machine.hostname}</strong>, telemetria, mensagens e lista de
              softwares do banco de dados. Se não tiver certeza, clique em <strong>Reativar</strong>{' '}
              para restaurar a estação.
            </p>
            {permDeleteModal.error && <div className="m-err">{permDeleteModal.error}</div>}
            <div className="m-foot">
              <ActionBtn
                type="button"
                disabled={permDeleteModal.busy}
                onClick={() =>
                  setPermDeleteModal({ open: false, machine: null, busy: false, error: '' })
                }
              >
                Cancelar
              </ActionBtn>
              <ActionBtn
                type="button"
                data-inventory-confirm-perm-delete="true"
                style={{
                  background: '#C81E1E',
                  borderColor: '#C81E1E',
                  color: '#FFFFFF',
                }}
                disabled={permDeleteModal.busy}
                onClick={handleConfirmPermanentDelete}
              >
                {permDeleteModal.busy ? 'Excluindo...' : 'Excluir definitivamente'}
              </ActionBtn>
            </div>
          </ModalCard>
        </ModalBackdrop>
      )}

      {!isDemo && printReportModal.open && (
        <ModalBackdrop
          onClick={() =>
            !printReportModal.busy &&
            setPrintReportModal((p) => ({ ...p, open: false, error: '' }))
          }
        >
          <ModalCard
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Gerar Relatório de Quantidade de Impressões em PDF"
          >
            <div className="m-head">
              <h3>Relatório de Impressões (PDF)</h3>
              <MiniActionBtn
                type="button"
                onClick={() =>
                  !printReportModal.busy &&
                  setPrintReportModal((p) => ({ ...p, open: false, error: '' }))
                }
                aria-label="Fechar"
              >
                <IconClose size={13} />
              </MiniActionBtn>
            </div>
            <p style={{ fontSize: '0.78rem', color: '#526058', lineHeight: 1.45, margin: 0 }}>
              Gera o resumo em PDF (A4) com o total consolidado de páginas impressas — unificando automaticamente o contador físico das impressoras e os registros por usuário — além do acumulado desde o início do mês.
            </p>
            <div className="m-field">
              <label htmlFor="inv-print-preset">Período</label>
              <select
                id="inv-print-preset"
                value={printReportModal.preset}
                onChange={(e) =>
                  setPrintReportModal((p) => ({ ...p, preset: e.target.value, error: '' }))
                }
              >
                <option value="CURRENT_MONTH">Mês atual (desde dia 01)</option>
                <option value="TODAY">Últimas 24 horas</option>
                <option value="7D">Últimos 7 dias</option>
                <option value="30D">Últimos 30 dias</option>
                <option value="PREVIOUS_MONTH">Mês anterior</option>
                <option value="CUSTOM">Personalizado</option>
              </select>
            </div>
            {printReportModal.preset === 'CUSTOM' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="m-field">
                  <label htmlFor="inv-print-start">Data inicial</label>
                  <input
                    id="inv-print-start"
                    type="date"
                    value={printReportModal.startDate}
                    onChange={(e) =>
                      setPrintReportModal((p) => ({ ...p, startDate: e.target.value, error: '' }))
                    }
                  />
                </div>
                <div className="m-field">
                  <label htmlFor="inv-print-end">Data final</label>
                  <input
                    id="inv-print-end"
                    type="date"
                    value={printReportModal.endDate}
                    onChange={(e) =>
                      setPrintReportModal((p) => ({ ...p, endDate: e.target.value, error: '' }))
                    }
                  />
                </div>
              </div>
            )}
            <div className="m-field">
              <label htmlFor="inv-print-unit">Unidade de saúde</label>
              <select
                id="inv-print-unit"
                value={printReportModal.unitId}
                onChange={(e) =>
                  setPrintReportModal((p) => ({
                    ...p,
                    unitId: e.target.value,
                    sectorId: 'ALL',
                    error: '',
                  }))
                }
              >
                <option value="ALL">
                  {neighborhoodFilter !== 'ALL'
                    ? `Todas do bairro ${neighborhoodFilter} (${unitsInSelectedNeighborhood.length})`
                    : `Todas as unidades (${sortedUnits.length})`}
                </option>
                {(neighborhoodFilter !== 'ALL' ? unitsInSelectedNeighborhood : sortedUnits).map((u) => (
                  <option key={u.id} value={String(u.id)}>
                    {fixTextEncoding(u.name)}
                  </option>
                ))}
              </select>
            </div>
            <div className="m-field">
              <label htmlFor="inv-print-sector">Setor</label>
              <select
                id="inv-print-sector"
                value={printReportModal.sectorId}
                onChange={(e) =>
                  setPrintReportModal((p) => ({ ...p, sectorId: e.target.value, error: '' }))
                }
              >
                <option value="ALL">
                  {printReportModal.unitId === 'ALL'
                    ? `Todos os setores (${sectorsForPrintModal.length})`
                    : `Todos os setores da unidade (${sectorsForPrintModal.length})`}
                </option>
                {sectorsForPrintModal.map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {printReportModal.unitId === 'ALL'
                      ? `${fixTextEncoding(s.name)} — ${s.unitName}`
                      : fixTextEncoding(s.name)}
                  </option>
                ))}
              </select>
            </div>
            {printReportModal.error && <div className="m-err">{printReportModal.error}</div>}
            <div className="m-foot">
              <ActionBtn
                type="button"
                disabled={printReportModal.busy}
                onClick={() =>
                  setPrintReportModal((p) => ({ ...p, open: false, error: '' }))
                }
              >
                Cancelar
              </ActionBtn>
              <ActionBtn
                type="button"
                $primary
                disabled={printReportModal.busy}
                onClick={handleGeneratePrintingPdf}
              >
                <IconPrinter size={14} />
                <span>{printReportModal.busy ? 'Gerando PDF...' : 'Gerar Relatório PDF'}</span>
              </ActionBtn>
            </div>
          </ModalCard>
        </ModalBackdrop>
      )}
    </PageContainer>
  );
}
