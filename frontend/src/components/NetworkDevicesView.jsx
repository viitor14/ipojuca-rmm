import React, { useEffect, useMemo, useState, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import { rmmApi } from '../services/api';
import { comparePtBr, sortByLabel } from '../utils/sortOptions';
import { isDeviceColorPrinter, resolveTonerColorKey } from '../utils/tonerColor';
import {
  DEVICE_TYPE_META,
  DEVICE_STATUS_META,
  renderDeviceTypeIcon,
  NetworkDeviceDrawer,
} from './NetworkDeviceDrawer';
import {
  IconPlus,
  IconRefresh,
  IconSearch,
  IconSettings,
  IconClose,
  IconMapPin,
  IconWifi,
  IconCheck,
  IconAlertTriangle,
} from './Icons';

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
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
  padding: 13px 16px;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 3px;

  &:last-child {
    border-right: none;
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
    font-size: 0.71rem;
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
    background: ${({ $dot }) => $dot || '#1E2420'};
  }

  .k-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.42rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .k-sub {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .filters {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    flex: 1;
    min-width: 260px;
  }

  .actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .search-box {
    position: relative;
    min-width: 220px;
    flex: 1;
    max-width: 300px;

    .ico {
      position: absolute;
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
      color: ${({ theme }) => theme.colors.textMuted};
      display: inline-flex;
    }

    input {
      width: 100%;
      height: 34px;
      padding: 0 10px 0 30px;
      border-radius: ${({ theme }) => theme.radius.sm};
      border: 1px solid ${({ theme }) => theme.colors.borderStrong};
      background: ${({ theme }) => theme.colors.bgSurface};
      color: ${({ theme }) => theme.colors.textPrimary};
      font-size: 0.78rem;
    }
  }

  select {
    height: 34px;
    padding: 0 10px;
    border-radius: ${({ theme }) => theme.radius.sm};
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.78rem;
  }

  @media (max-width: 639px) {
    .filters {
      min-width: 0;
      width: 100%;
    }
    .search-box {
      min-width: 100%;
      max-width: none;
    }
    select {
      flex: 1 1 calc(50% - 4px);
      min-width: 130px;
    }
    .actions {
      width: 100%;
    }
  }
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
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

  &:hover:not(:disabled) {
    background: ${({ $primary, theme }) =>
      $primary ? theme.colors.brandPrimaryHover : theme.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const TableCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.79rem;

  thead th {
    text-align: left;
    padding: 11px 14px;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.colors.textMuted};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    white-space: nowrap;
  }

  tbody tr {
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    cursor: pointer;
    transition: background 120ms ease;

    &:hover {
      background: ${({ theme }) => theme.colors.bgSurfaceHover};
    }

    &:last-child {
      border-bottom: none;
    }
  }

  tbody td {
    padding: 11px 14px;
    vertical-align: middle;
  }
`;

const DevCell = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  .ico-box {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: ${({ $tint }) => `${$tint}14`};
    color: ${({ $tint }) => $tint};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .name {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .meta {
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};
  white-space: nowrap;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ $dot }) => $dot};
  }
`;

const MiniTonerBar = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  .track {
    width: 72px;
    height: 6px;
    border-radius: 999px;
    background: #e2e8f0;
    overflow: hidden;
  }

  .fill {
    height: 100%;
    border-radius: 999px;
    background: ${({ $color }) => $color};
  }

  .txt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const CmykDotsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
  margin-top: 3px;

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.63rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }
`;

const PrinterDiagGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const DiagCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 13px 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;

  .dc-head {
    display: flex;
    flex-direction: column;
    gap: 1px;

    h4 {
      margin: 0;
      font-size: 0.84rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.textPrimary};
    }

    span {
      font-size: 0.71rem;
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }

  .dc-body {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
  }

  .dc-legend {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
    min-width: 0;
  }

  .dc-row {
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

  .dc-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-top: 7px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};

    strong {
      font-family: ${({ theme }) => theme.fonts.mono};
      font-variant-numeric: tabular-nums;
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }
`;

const QuickFilterBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;

  .qf-pills {
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
  }
`;

const QuickPill = styled.button`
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
            : $tone === 'color'
              ? '#1D4ED8'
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
          : $tone === 'color'
            ? '#1D4ED8'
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

  .qp-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 700;
    opacity: 0.88;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }
`;

function MiniRingSvg({ segments = [], size = 72, stroke = 10, centerLabel = '0' }) {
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
        fontSize="15"
        fontWeight="700"
        fontFamily="'JetBrains Mono', monospace"
      >
        {centerLabel}
      </text>
    </svg>
  );
}

const CMYK_DOT_COLORS = {
  black: { hex: '#1F2937', short: 'K' },
  cyan: { hex: '#0284C7', short: 'C' },
  magenta: { hex: '#BE185D', short: 'M' },
  yellow: { hex: '#CA8A04', short: 'Y' },
  drum: { hex: '#64748B', short: 'D' },
};

function getTonerBand(device) {
  const pct = device?.metrics?.min_toner_pct;
  if (pct === null || pct === undefined || !Number.isFinite(Number(pct))) return 'NONE';
  const n = Number(pct);
  if (n < 15) return 'LOW';
  if (n <= 50) return 'MID';
  return 'HIGH';
}

const shimmer = keyframes`
  0% { background-position: -220px 0; }
  100% { background-position: 220px 0; }
`;

const SkeletonBar = styled.span`
  display: inline-block;
  width: ${({ $w }) => $w || '56px'};
  height: ${({ $h }) => $h || '22px'};
  border-radius: 5px;
  background: linear-gradient(90deg, #e7ebe8 25%, #f3f5f3 50%, #e7ebe8 75%);
  background-size: 440px 100%;
  animation: ${shimmer} 1.3s ease-in-out infinite;
`;

const EmptyBox = styled.div`
  padding: 42px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.textSecondary};

  h3 {
    margin: 0;
    font-size: 0.96rem;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  p {
    margin: 0;
    max-width: 480px;
    font-size: 0.8rem;
    line-height: 1.45;
  }
`;

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`;

const ModalCard = styled.div`
  width: ${({ $wide }) => ($wide ? 'min(820px, 95vw)' : 'min(640px, 96vw)')};
  max-height: 88vh;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  > form {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
    overflow: hidden;
  }

  .m-head {
    flex-shrink: 0;
    padding: 15px 18px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};

    h3 {
      margin: 0;
      font-size: 0.96rem;
      font-weight: 700;
    }
  }

  .m-body {
    flex: 1 1 auto;
    min-height: 0;
    padding: 16px 18px;
    overflow-y: auto;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .m-foot {
    flex-shrink: 0;
    padding: 12px 18px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurface};
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 12px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }

  .full {
    grid-column: 1 / -1;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 0.73rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  input,
  select {
    height: 34px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.8rem;
  }

  .check-line {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    cursor: pointer;

    input {
      width: 15px;
      height: 15px;
    }
  }
`;

const InlineBanner = styled.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({ $err }) => ($err ? 'rgba(200,30,30,0.09)' : 'rgba(31,122,84,0.1)')};
  color: ${({ $err }) => ($err ? '#991B1B' : '#166534')};
  border: 1px solid ${({ $err }) => ($err ? 'rgba(200,30,30,0.24)' : 'rgba(31,122,84,0.24)')};
`;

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
  color: ${({ $active }) => ($active ? '#2D6A4F' : 'inherit')};
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    color: ${({ $active }) => ($active ? '#1B4332' : '#1E2420')};
  }

  &:focus-visible {
    outline: 2px solid #2d6a4f;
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

const discSpin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const discSweep = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`;

const discShimmer = keyframes`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;

const ScanRing = styled.span`
  width: 13px;
  height: 13px;
  border-radius: 999px;
  border: 2px solid ${({ $dark }) => ($dark ? 'rgba(45, 106, 79, 0.22)' : 'rgba(255, 255, 255, 0.35)')};
  border-top-color: ${({ $dark }) => ($dark ? '#2D6A4F' : '#FFFFFF')};
  display: inline-block;
  flex-shrink: 0;
  animation: ${discSpin} 0.72s linear infinite;
`;

const DiscoveryScanCard = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid rgba(45, 106, 79, 0.25);
  background: #F4F5F2;
  padding: 11px 13px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .scan-track {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: rgba(45, 106, 79, 0.14);
    overflow: hidden;
  }

  .scan-bar {
    width: 38%;
    height: 100%;
    background: linear-gradient(90deg, transparent, #2D6A4F, transparent);
    animation: ${discSweep} 1.35s ease-in-out infinite;
  }

  .scan-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  .scan-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.78rem;
    font-weight: 700;
    color: #1B4332;
  }

  .scan-time {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.72rem;
    font-weight: 700;
    color: #2D6A4F;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .scan-sub {
    font-size: 0.72rem;
    color: #475569;
    line-height: 1.35;
  }

  .scan-skeletons {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 2px;
  }

  .skel-row {
    height: 30px;
    border-radius: 6px;
    background: linear-gradient(90deg, #E7ECE9 25%, #F0F3F1 50%, #E7ECE9 75%);
    background-size: 200% 100%;
    animation: ${discShimmer} 1.4s linear infinite;
  }
`;

const DiscoveryControlBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};

  .dcb-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.25fr) minmax(0, 0.95fr);
    gap: 10px 12px;

    @media (max-width: 720px) {
      grid-template-columns: 1fr;
    }
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
    min-width: 0;
  }

  input,
  select {
    height: 34px;
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    border-radius: ${({ theme }) => theme.radius.sm};
    padding: 0 9px;
    font-size: 0.79rem;
    color: ${({ theme }) => theme.colors.textPrimary};
    background: ${({ theme }) => theme.colors.bgSurface};
    min-width: 0;
  }

  input:focus,
  select:focus {
    outline: none;
    border-color: #2D6A4F;
    box-shadow: 0 0 0 2px rgba(45, 106, 79, 0.14);
  }

  .dcb-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 8px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    flex-wrap: wrap;
  }

  .probe-line {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    min-width: 0;
    flex: 1 1 240px;
    line-height: 1.35;

    strong {
      color: ${({ theme }) => theme.colors.textPrimary};
      font-weight: 700;
    }
  }

  .probe-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({ $err }) => ($err ? '#DC2626' : '#1F7A54')};
    box-shadow: 0 0 0 3px ${({ $err }) => ($err ? 'rgba(220,38,38,0.14)' : 'rgba(31,122,84,0.14)')};
  }
`;

const DiscoveryFilterBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  flex-wrap: wrap;

  .df-pills {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .df-search {
    position: relative;
    flex: 0 1 240px;
    min-width: 180px;

    .ico {
      position: absolute;
      left: 9px;
      top: 50%;
      transform: translateY(-50%);
      color: ${({ theme }) => theme.colors.textMuted};
      display: inline-flex;
      pointer-events: none;
    }

    input {
      width: 100%;
      height: 30px;
      border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
      border-radius: 999px;
      padding: 0 11px 0 29px;
      font-size: 0.75rem;
      color: ${({ theme }) => theme.colors.textPrimary};
      background: ${({ theme }) => theme.colors.bgSurface};
    }

    input:focus {
      outline: none;
      border-color: #2D6A4F;
      box-shadow: 0 0 0 2px rgba(45, 106, 79, 0.14);
    }
  }
`;

const DiscoveryFilterPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, theme }) => ($active ? '#1B4332' : theme.colors.borderSubtle)};
  background: ${({ $active, theme }) => ($active ? '#1B4332' : theme.colors.bgSurface)};
  color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.colors.textSecondary)};
  font-size: 0.73rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 120ms ease;

  &:hover {
    border-color: #2D6A4F;
    color: ${({ $active }) => ($active ? '#FFFFFF' : '#1B4332')};
  }

  .cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    opacity: ${({ $active }) => ($active ? 0.88 : 0.72)};
  }
`;

function formatDiscoveredModel(vendor, model, hostnameHint) {
  const v = String(vendor || '').trim();
  const m = String(model || '').trim();
  const h = String(hostnameHint || '').trim();
  const primary = m || h;

  if (!v && !primary) return '—';
  if (!v) return primary;
  if (!primary) return v;

  const vLow = v.toLowerCase();
  const pLow = primary.toLowerCase();
  if (pLow === vLow) return primary;
  if (pLow.startsWith(vLow)) return primary;
  if (vLow.startsWith(pLow)) return v;
  return `${v} ${primary}`;
}

function parseIpv4Number(ip) {
  const clean = String(ip || '').trim();
  const match = clean.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!match) return null;
  const parts = [match[1], match[2], match[3], match[4]].map(Number);
  if (parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return ((parts[0] * 256 + parts[1]) * 256 + parts[2]) * 256 + parts[3];
}

function getDeviceStatusRank(d) {
  if (d?.maintenance_mode) return 0;
  const st = d?.health_status;
  if (st === 'OFFLINE') return 4;
  if (st === 'CRITICAL') return 3;
  if (st === 'WARNING') return 2;
  if (st === 'ONLINE' || st === 'NORMAL') return 1;
  return 0;
}

function formatCleanAgentVersion(version) {
  return String(version || '').trim().replace(/^v/i, '').split('-')[0];
}

function isProbeVersionCapable(version) {
  const clean = formatCleanAgentVersion(version);
  const parts = clean.split('.').map(Number);
  if (parts.length < 2 || parts.some((n) => !Number.isFinite(n))) return false;
  return parts[0] > 2 || (parts[0] === 2 && parts[1] >= 10);
}

const DEFAULT_FORM = {
  unit_id: '',
  sector_id: '',
  name: '',
  device_type: 'PRINTER',
  ip_address: '',
  hostname: '',
  vendor: '',
  model: '',
  mac_address: '',
  check_mode: 'AUTO',
  snmp_enabled: true,
  snmp_version: '2c',
  snmp_community: 'public',
  poll_interval_sec: 300,
  toner_warn_pct: 15,
  toner_crit_pct: 5,
  is_color_printer_mode: 'AUTO',
  cost_per_page_mono: '',
  cost_per_page_color: '',
  monthly_franchise_pages: '',
  monthly_fixed_cost: '',
  sync_approved_printer: true,
};

export function NetworkDevicesView({
  token,
  units = [],
  currentUser,
  scope = 'ALL', // 'ALL' | 'PRINTERS' | 'NETWORK'
  networkSyncNonce = 0,
  latestDiscoveryEvent = null,
  onOpenUnitInMap,
  onOpenMachineInMap,
}) {
  const isPrintersOnly = scope === 'PRINTERS';
  const isNetworkOnly = scope === 'NETWORK';
  const [devices, setDevices] = useState([]);
  const [summary, setSummary] = useState(null);
  const [unitProbes, setUnitProbes] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [colorFilter, setColorFilter] = useState('ALL');
  const [tonerBandFilter, setTonerBandFilter] = useState('ALL');
  const [sortState, setSortState] = useState({ key: 'name', dir: 'asc' });
  const [selectedDeviceId, setSelectedDeviceId] = useState(null);
  const [banner, setBanner] = useState(null);

  // Modal Cadastro/Edição
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState(null);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [formErr, setFormErr] = useState('');

  // Modal Descoberta LAN
  const [discoveryOpen, setDiscoveryOpen] = useState(false);
  const [discUnitId, setDiscUnitId] = useState('');
  const [discProbeMachineId, setDiscProbeMachineId] = useState('AUTO');
  const [discSubnet, setDiscSubnet] = useState('');
  const [discLoading, setDiscLoading] = useState(false);
  const [discRunning, setDiscRunning] = useState(false);
  const [discElapsedSec, setDiscElapsedSec] = useState(0);
  const [discActiveProbe, setDiscActiveProbe] = useState(null);
  const [discList, setDiscList] = useState([]);
  const [discProbe, setDiscProbe] = useState(null);
  const [discMsg, setDiscMsg] = useState(null);
  const [discFilter, setDiscFilter] = useState('ALL');
  const [discSearch, setDiscSearch] = useState('');

  // Modal Configuração de Sondas (ADMIN_N2)
  const [probeModalOpen, setProbeModalOpen] = useState(false);
  const [probeUnitId, setProbeUnitId] = useState('');
  const [probeDetail, setProbeDetail] = useState(null);
  const [probeForm, setProbeForm] = useState({
    probe_mode: 'AUTO',
    preferred_machine_id: '',
    subnet_cidr: '',
    default_snmp_community: '',
  });
  const [probeSaving, setProbeSaving] = useState(false);
  const [probeMsg, setProbeMsg] = useState(null);

  const canOperate = currentUser?.role === 'TECH_N1' || currentUser?.role === 'ADMIN_N2';
  const isAdmin = currentUser?.role === 'ADMIN_N2';

  const loadDevices = useCallback(async () => {
    if (!token) return;
    try {
      const res = await rmmApi.getNetworkDevices(token);
      setDevices(res.devices || []);
      setSummary(res.summary || null);
      setUnitProbes(res.unit_probes || {});
    } catch (err) {
      setBanner({ err: true, text: err.message || 'Erro ao carregar ativos de rede.' });
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadDevices();
  }, [loadDevices, networkSyncNonce]);

  useEffect(() => {
    if (!latestDiscoveryEvent || !discoveryOpen) return;
    if (Number(latestDiscoveryEvent.unit_id) === Number(discUnitId)) {
      setDiscList(latestDiscoveryEvent.discovered || []);
      setDiscRunning(false);
      setDiscElapsedSec(0);
      setDiscActiveProbe(null);
      setDiscMsg({
        err: false,
        text: `Varredura concluída pela sonda ${latestDiscoveryEvent.probe_hostname}: ${(latestDiscoveryEvent.discovered || []).length} ativo(s) encontrado(s).`,
      });
    }
  }, [latestDiscoveryEvent, discoveryOpen, discUnitId]);

  useEffect(() => {
    if (!discRunning || !discoveryOpen) {
      setDiscElapsedSec(0);
      return undefined;
    }
    const startMs = Date.now();
    const tick = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startMs) / 1000);
      setDiscElapsedSec(elapsed);
      // Fallback silencioso caso o evento em tempo real se perca
      if ((elapsed === 25 || elapsed === 45) && discUnitId) {
        rmmApi
          .getDiscoveredNetworkDevices(token, discUnitId)
          .then((res) => {
            if (Array.isArray(res?.discovered)) {
              setDiscList(res.discovered);
            }
          })
          .catch(() => {});
      }
      if (elapsed >= 60) {
        setDiscRunning(false);
        setDiscActiveProbe(null);
        setDiscMsg({
          err: true,
          text: 'A varredura está demorando mais que o esperado. Verifique se a sonda está online ou tente novamente.',
        });
      }
    }, 1000);
    return () => clearInterval(tick);
  }, [discRunning, discoveryOpen, discUnitId, token]);

  const sortedUnits = useMemo(() => sortByLabel(units, (u) => u.name), [units]);

  const sectorsForFormUnit = useMemo(() => {
    const u = sortedUnits.find((x) => Number(x.id) === Number(form.unit_id));
    return sortByLabel(u?.sectors || [], (s) => s.name);
  }, [sortedUnits, form.unit_id]);

  useEffect(() => {
    setTypeFilter('ALL');
    setColorFilter('ALL');
    setTonerBandFilter('ALL');
    setSelectedDeviceId(null);
  }, [scope]);

  const scopedDevices = useMemo(() => {
    if (isPrintersOnly) return devices.filter((d) => d.device_type === 'PRINTER');
    if (isNetworkOnly) return devices.filter((d) => d.device_type !== 'PRINTER');
    return devices;
  }, [devices, isPrintersOnly, isNetworkOnly]);

  const scopedStats = useMemo(() => {
    let online = 0;
    let warning = 0;
    let critical = 0;
    let offline = 0;
    let lowTonerCount = 0;
    const byType = {
      PRINTER: 0,
      SWITCH: 0,
      ROUTER: 0,
      ACCESS_POINT: 0,
      UPS: 0,
      OTHER: 0,
    };
    for (const d of scopedDevices) {
      const tk = byType[d.device_type] !== undefined ? d.device_type : 'OTHER';
      byType[tk] += 1;
      if (d.device_type === 'PRINTER') {
        const pct = d.metrics?.min_toner_pct;
        if (pct !== null && pct !== undefined && Number(pct) <= Number(d.toner_warn_pct ?? 15)) {
          lowTonerCount += 1;
        }
      }
      if (d.maintenance_mode) continue;
      if (d.health_status === 'ONLINE' || d.health_status === 'NORMAL') online += 1;
      else if (d.health_status === 'WARNING') warning += 1;
      else if (d.health_status === 'CRITICAL') critical += 1;
      else if (d.health_status === 'OFFLINE') offline += 1;
    }
    return {
      total: scopedDevices.length,
      online,
      warning,
      critical,
      offline,
      lowTonerCount,
      byType,
    };
  }, [scopedDevices]);

  const toggleSort = (key, defaultDir = 'asc') => {
    setSortState((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { key, dir: defaultDir }
    );
  };

  const printerDiagStats = useMemo(() => {
    const q = search.trim().toLowerCase();
    const ctx = scopedDevices.filter((d) => {
      if (unitFilter !== 'ALL' && Number(d.unit_id) !== Number(unitFilter)) return false;
      if (!q) return true;
      return (
        String(d.name || '').toLowerCase().includes(q) ||
        String(d.ip_address || '').toLowerCase().includes(q) ||
        String(d.hostname || '').toLowerCase().includes(q) ||
        String(d.mac_address || '').toLowerCase().includes(q) ||
        String(d.vendor || '').toLowerCase().includes(q) ||
        String(d.model || '').toLowerCase().includes(q) ||
        String(d.unit_name || '').toLowerCase().includes(q) ||
        String(d.sector_name || '').toLowerCase().includes(q)
      );
    });
    let high = 0;
    let mid = 0;
    let low = 0;
    let none = 0;
    let online = 0;
    let attention = 0;
    let offline = 0;
    let colorCount = 0;
    let monoCount = 0;
    let pagesToday = 0;
    let totalPages = 0;

    for (const d of ctx) {
      const band = getTonerBand(d);
      if (band === 'HIGH') high += 1;
      else if (band === 'MID') mid += 1;
      else if (band === 'LOW') low += 1;
      else none += 1;

      if (d.health_status === 'OFFLINE') offline += 1;
      else if (d.health_status === 'WARNING' || d.health_status === 'CRITICAL') {
        attention += 1;
      } else if (d.health_status === 'ONLINE' || d.health_status === 'NORMAL') {
        online += 1;
      }

      if (isDeviceColorPrinter(d)) colorCount += 1;
      else monoCount += 1;

      pagesToday += Number(d.pages_today || 0);
      totalPages += Number(d.metrics?.page_count || 0);
    }

    return {
      total: ctx.length,
      high,
      mid,
      low,
      none,
      online,
      attention,
      offline,
      colorCount,
      monoCount,
      pagesToday,
      totalPages,
    };
  }, [scopedDevices, unitFilter, search]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = scopedDevices.filter((d) => {
      if (unitFilter !== 'ALL' && Number(d.unit_id) !== Number(unitFilter)) return false;
      if (typeFilter !== 'ALL' && d.device_type !== typeFilter) return false;
      if (isPrintersOnly && colorFilter !== 'ALL') {
        if (colorFilter === 'COLOR' && !isDeviceColorPrinter(d)) return false;
        if (colorFilter === 'MONO' && isDeviceColorPrinter(d)) return false;
      }
      if (isPrintersOnly && tonerBandFilter !== 'ALL') {
        if (getTonerBand(d) !== tonerBandFilter) return false;
      }
      if (statusFilter !== 'ALL') {
        if (statusFilter === 'ATTENTION') {
          if (d.health_status !== 'WARNING' && d.health_status !== 'CRITICAL') return false;
        } else if (d.health_status !== statusFilter) {
          return false;
        }
      }
      if (!q) return true;
      return (
        String(d.name || '').toLowerCase().includes(q) ||
        String(d.ip_address || '').toLowerCase().includes(q) ||
        String(d.hostname || '').toLowerCase().includes(q) ||
        String(d.mac_address || '').toLowerCase().includes(q) ||
        String(d.vendor || '').toLowerCase().includes(q) ||
        String(d.model || '').toLowerCase().includes(q) ||
        String(d.unit_name || '').toLowerCase().includes(q) ||
        String(d.sector_name || '').toLowerCase().includes(q)
      );
    });

    const mult = sortState.dir === 'asc' ? 1 : -1;
    return [...base].sort((a, b) => {
      switch (sortState.key) {
        case 'unit':
          return (
            (comparePtBr(a.unit_name || '', b.unit_name || '') ||
              comparePtBr(a.sector_name || '', b.sector_name || '') ||
              comparePtBr(a.name || '', b.name || '')) *
            mult
          );
        case 'ip': {
          const ia = parseIpv4Number(a.ip_address);
          const ib = parseIpv4Number(b.ip_address);
          if (ia === null && ib === null) {
            return comparePtBr(a.ip_address || a.hostname || '', b.ip_address || b.hostname || '') * mult;
          }
          if (ia === null) return 1;
          if (ib === null) return -1;
          if (ia !== ib) return (ia - ib) * mult;
          return comparePtBr(a.name || '', b.name || '');
        }
        case 'metric': {
          if (a.device_type === 'PRINTER' && b.device_type === 'PRINTER') {
            const ta = a.metrics?.min_toner_pct;
            const tb = b.metrics?.min_toner_pct;
            const na = ta !== null && ta !== undefined && Number.isFinite(Number(ta)) ? Number(ta) : null;
            const nb = tb !== null && tb !== undefined && Number.isFinite(Number(tb)) ? Number(tb) : null;
            if (na === null && nb === null) return comparePtBr(a.name || '', b.name || '');
            if (na === null) return 1;
            if (nb === null) return -1;
            if (na !== nb) return (na - nb) * mult;
          }
          const pa = a.metrics?.ports_up;
          const pb = b.metrics?.ports_up;
          const va = pa !== null && pa !== undefined && Number.isFinite(Number(pa)) ? Number(pa) : null;
          const vb = pb !== null && pb !== undefined && Number.isFinite(Number(pb)) ? Number(pb) : null;
          if (va === null && vb === null) return comparePtBr(a.name || '', b.name || '');
          if (va === null) return 1;
          if (vb === null) return -1;
          return (va - vb) * mult;
        }
        case 'latency': {
          const la = a.last_latency_ms ?? a.metrics?.latency_ms;
          const lb = b.last_latency_ms ?? b.metrics?.latency_ms;
          const va = la !== null && la !== undefined && Number.isFinite(Number(la)) ? Number(la) : null;
          const vb = lb !== null && lb !== undefined && Number.isFinite(Number(lb)) ? Number(lb) : null;
          if (va === null && vb === null) return comparePtBr(a.name || '', b.name || '');
          if (va === null) return 1;
          if (vb === null) return -1;
          return (va - vb) * mult;
        }
        case 'status': {
          const ra = getDeviceStatusRank(a);
          const rb = getDeviceStatusRank(b);
          if (ra !== rb) return (ra - rb) * mult;
          const ta = a.last_seen_at ? Date.parse(a.last_seen_at) : null;
          const tb = b.last_seen_at ? Date.parse(b.last_seen_at) : null;
          if (ta !== null && tb !== null && ta !== tb) {
            return (tb - ta) * mult;
          }
          return comparePtBr(a.name || '', b.name || '');
        }
        case 'name':
        default:
          return comparePtBr(a.name || a.ip_address || '', b.name || b.ip_address || '') * mult;
      }
    });
  }, [scopedDevices, search, unitFilter, typeFilter, statusFilter, colorFilter, tonerBandFilter, isPrintersOnly, sortState]);

  const openCreateModal = (prefill = null) => {
    const defaultUnitId =
      prefill?.unit_id ||
      (unitFilter !== 'ALL' ? Number(unitFilter) : units[0]?.id || '');
    const targetType = prefill?.device_type || (isNetworkOnly ? 'SWITCH' : 'PRINTER');
    setEditingDevice(null);
    setFormErr('');
    setForm({
      ...DEFAULT_FORM,
      unit_id: String(defaultUnitId),
      sector_id: '',
      name: prefill?.name || '',
      device_type: targetType,
      poll_interval_sec: targetType === 'PRINTER' ? 300 : 60,
      ip_address: prefill?.ip_address || '',
      hostname: prefill?.hostname || '',
      vendor: prefill?.vendor || '',
      model: prefill?.model || '',
      mac_address: prefill?.mac_address || '',
      snmp_community: 'public',
    });
    setEditorOpen(true);
  };

  const openEditModal = (dev) => {
    setEditingDevice(dev);
    setFormErr('');
    setForm({
      unit_id: String(dev.unit_id),
      sector_id: dev.sector_id ? String(dev.sector_id) : '',
      name: dev.name || '',
      device_type: dev.device_type || 'PRINTER',
      ip_address: dev.ip_address || '',
      hostname: dev.hostname || '',
      vendor: dev.vendor || '',
      model: dev.model || '',
      mac_address: dev.mac_address || '',
      check_mode: dev.check_mode || 'AUTO',
      snmp_enabled: Boolean(dev.snmp_enabled),
      snmp_version: dev.snmp_version || '2c',
      snmp_community: '',
      poll_interval_sec: Number(dev.poll_interval_sec || 60),
      toner_warn_pct: Number(dev.toner_warn_pct ?? 15),
      toner_crit_pct: Number(dev.toner_crit_pct ?? 5),
      is_color_printer_mode: dev.is_color_printer_mode || 'AUTO',
      cost_per_page_mono:
        dev.cost_per_page_mono !== null && dev.cost_per_page_mono !== undefined
          ? String(dev.cost_per_page_mono)
          : '',
      cost_per_page_color:
        dev.cost_per_page_color !== null && dev.cost_per_page_color !== undefined
          ? String(dev.cost_per_page_color)
          : '',
      monthly_franchise_pages:
        dev.monthly_franchise_pages !== null && dev.monthly_franchise_pages !== undefined
          ? String(dev.monthly_franchise_pages)
          : '',
      monthly_fixed_cost:
        dev.monthly_fixed_cost !== null && dev.monthly_fixed_cost !== undefined
          ? String(dev.monthly_fixed_cost)
          : '',
      sync_approved_printer: Boolean(dev.sync_approved_printer),
    });
    setEditorOpen(true);
  };

  const handleSaveDevice = async (e) => {
    e.preventDefault();
    const trimmedIp = form.ip_address.trim();
    const trimmedHost = form.hostname.trim();
    if (!trimmedIp && !trimmedHost) {
      setFormErr('Informe o Hostname/Hostport ou um endereço IP privado da rede local.');
      return;
    }
    setSaving(true);
    setFormErr('');
    try {
      const payload = {
        unit_id: Number(form.unit_id),
        sector_id: form.sector_id ? Number(form.sector_id) : null,
        name: form.name.trim(),
        device_type: form.device_type,
        ip_address: trimmedIp || null,
        hostname: trimmedHost || null,
        vendor: form.vendor.trim() || null,
        model: form.model.trim() || null,
        mac_address: form.mac_address.trim() || null,
        check_mode: form.check_mode,
        snmp_enabled: form.snmp_enabled,
        snmp_version: form.snmp_version,
        poll_interval_sec: Number(
          form.poll_interval_sec || (form.device_type === 'PRINTER' ? 300 : 60)
        ),
        toner_warn_pct: Number(form.toner_warn_pct || 15),
        toner_crit_pct: Number(form.toner_crit_pct || 5),
        sync_approved_printer: form.sync_approved_printer,
      };
      if (form.device_type === 'PRINTER') {
        payload.is_color_printer =
          form.is_color_printer_mode === 'COLOR'
            ? 1
            : form.is_color_printer_mode === 'MONO'
            ? 0
            : null;
        payload.cost_per_page_mono =
          String(form.cost_per_page_mono ?? '').trim() === ''
            ? null
            : Number(String(form.cost_per_page_mono).replace(',', '.'));
        payload.cost_per_page_color =
          String(form.cost_per_page_color ?? '').trim() === ''
            ? null
            : Number(String(form.cost_per_page_color).replace(',', '.'));
        payload.monthly_franchise_pages =
          String(form.monthly_franchise_pages ?? '').trim() === ''
            ? null
            : Number(form.monthly_franchise_pages);
        payload.monthly_fixed_cost =
          String(form.monthly_fixed_cost ?? '').trim() === ''
            ? null
            : Number(String(form.monthly_fixed_cost).replace(',', '.'));
      }
      if (form.snmp_community.trim()) {
        payload.snmp_community = form.snmp_community.trim();
      }
      if (editingDevice) {
        await rmmApi.updateNetworkDevice(token, editingDevice.id, payload);
        setBanner({ err: false, text: `Ativo "${payload.name}" atualizado com sucesso.` });
      } else {
        await rmmApi.createNetworkDevice(token, payload);
        setBanner({
          err: false,
          text: `Ativo "${payload.name}" cadastrado e agendado para 1ª sondagem imediata.`,
        });
      }
      setEditorOpen(false);
      await loadDevices();
    } catch (err) {
      setFormErr(err.message || 'Falha ao salvar ativo de rede.');
    } finally {
      setSaving(false);
    }
  };

  const loadDiscoveredForUnit = useCallback(
    async (uId) => {
      if (!uId) return;
      setDiscLoading(true);
      try {
        const res = await rmmApi.getDiscoveredNetworkDevices(token, uId);
        setDiscList(res.discovered || []);
        setDiscProbe(res.probe || null);
      } catch (err) {
        setDiscMsg({ err: true, text: err.message });
      } finally {
        setDiscLoading(false);
      }
    },
    [token]
  );

  const selectedDiscProbe = useMemo(() => {
    if (!discProbe) return null;
    if (discProbeMachineId !== 'AUTO') {
      const found = (discProbe.candidates || []).find(
        (c) => String(c.id) === String(discProbeMachineId)
      );
      if (found) return found;
    }
    return discProbe.elected_machine || null;
  }, [discProbe, discProbeMachineId]);

  const isManualDiscProbe = Boolean(
    discProbeMachineId !== 'AUTO' &&
      selectedDiscProbe &&
      String(selectedDiscProbe.id) === String(discProbeMachineId)
  );
  const selectedDiscProbeCapable = isManualDiscProbe
    ? isProbeVersionCapable(selectedDiscProbe.agent_version)
    : Boolean(discProbe?.capable);
  const selectedDiscProbeCleanVersion = formatCleanAgentVersion(
    selectedDiscProbe?.agent_version
  );

  const discStats = useMemo(() => {
    let newCount = 0;
    let printers = 0;
    let network = 0;
    let monitored = 0;
    for (const item of discList) {
      if (item.already_monitored) monitored += 1;
      else newCount += 1;
      if (item.suggested_type === 'PRINTER') printers += 1;
      else network += 1;
    }
    return {
      all: discList.length,
      newCount,
      printers,
      network,
      monitored,
    };
  }, [discList]);

  const filteredDiscList = useMemo(() => {
    const q = discSearch.trim().toLowerCase();
    const list = discList.filter((item) => {
      if (discFilter === 'NEW' && item.already_monitored) return false;
      if (discFilter === 'MONITORED' && !item.already_monitored) return false;
      if (discFilter === 'PRINTER' && item.suggested_type !== 'PRINTER') return false;
      if (discFilter === 'NETWORK' && item.suggested_type === 'PRINTER') return false;
      if (!q) return true;
      const meta = DEVICE_TYPE_META[item.suggested_type] || DEVICE_TYPE_META.OTHER;
      const hay = [
        item.ip_address,
        item.mac_address,
        item.vendor,
        item.model,
        item.hostname_hint,
        meta.label,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    return list.slice().sort((a, b) => {
      const aMon = a.already_monitored ? 1 : 0;
      const bMon = b.already_monitored ? 1 : 0;
      if (aMon !== bMon) return aMon - bMon;

      if (isPrintersOnly) {
        const aPr = a.suggested_type === 'PRINTER' ? 0 : 1;
        const bPr = b.suggested_type === 'PRINTER' ? 0 : 1;
        if (aPr !== bPr) return aPr - bPr;
      }

      const aIp = parseIpv4Number(a.ip_address);
      const bIp = parseIpv4Number(b.ip_address);
      if (aIp !== null && bIp !== null && aIp !== bIp) return aIp - bIp;
      return comparePtBr(a.ip_address, b.ip_address);
    });
  }, [discList, discFilter, discSearch, isPrintersOnly]);

  const openDiscoveryModal = () => {
    const uid = unitFilter !== 'ALL' ? String(unitFilter) : String(units[0]?.id || '');
    setDiscUnitId(uid);
    setDiscProbeMachineId('AUTO');
    setDiscSubnet('');
    setDiscMsg(null);
    setDiscFilter('ALL');
    setDiscSearch('');
    setDiscRunning(false);
    setDiscElapsedSec(0);
    setDiscActiveProbe(null);
    setDiscoveryOpen(true);
    if (uid) loadDiscoveredForUnit(uid);
  };

  const handleRunDiscovery = async () => {
    if (!discUnitId) return;
    setDiscRunning(true);
    setDiscElapsedSec(0);
    setDiscActiveProbe(null);
    setDiscMsg(null);
    try {
      const res = await rmmApi.triggerUnitNetworkDiscovery(token, discUnitId, {
        subnet_cidr: discSubnet.trim() || null,
        probe_machine_id: discProbeMachineId !== 'AUTO' ? Number(discProbeMachineId) : null,
      });
      setDiscActiveProbe(res.probe_machine || discProbe?.elected_machine || null);
      setDiscMsg({
        err: false,
        text: `Descoberta enviada para a sonda ${res.probe_machine?.hostname || ''} (${res.probe_machine?.ip_address || 'LAN'}). Aguardando retorno da LAN...`,
      });
    } catch (err) {
      setDiscRunning(false);
      setDiscElapsedSec(0);
      setDiscActiveProbe(null);
      setDiscMsg({ err: true, text: err.message });
    }
  };

  const loadProbeUnit = useCallback(
    async (uId) => {
      if (!uId) return;
      setProbeMsg(null);
      try {
        const info = await rmmApi.getUnitProbeSettings(token, uId);
        setProbeDetail(info);
        setProbeForm({
          probe_mode: info.settings?.probe_mode || 'AUTO',
          preferred_machine_id: info.settings?.preferred_machine_id
            ? String(info.settings.preferred_machine_id)
            : '',
          subnet_cidr: info.settings?.subnet_cidr || '',
          default_snmp_community: '',
        });
      } catch (err) {
        setProbeMsg({ err: true, text: err.message });
      }
    },
    [token]
  );

  const openProbeConfigModal = () => {
    const uid = unitFilter !== 'ALL' ? String(unitFilter) : String(units[0]?.id || '');
    setProbeUnitId(uid);
    setProbeModalOpen(true);
    if (uid) loadProbeUnit(uid);
  };

  const handleSaveProbeSettings = async (e) => {
    e.preventDefault();
    if (!probeUnitId) return;
    setProbeSaving(true);
    setProbeMsg(null);
    try {
      const payload = {
        probe_mode: probeForm.probe_mode,
        preferred_machine_id: probeForm.preferred_machine_id
          ? Number(probeForm.preferred_machine_id)
          : null,
        subnet_cidr: probeForm.subnet_cidr.trim() || null,
      };
      if (probeForm.default_snmp_community.trim()) {
        payload.default_snmp_community = probeForm.default_snmp_community.trim();
      }
      const updated = await rmmApi.updateUnitProbeSettings(token, probeUnitId, payload);
      setProbeDetail(updated);
      setProbeMsg({ err: false, text: 'Configuração da Sonda Local salva com sucesso.' });
      await loadDevices();
    } catch (err) {
      setProbeMsg({ err: true, text: err.message });
    } finally {
      setProbeSaving(false);
    }
  };

  const handleQuickProbe = async (e, devId) => {
    e.stopPropagation();
    try {
      const res = await rmmApi.probeNetworkDeviceNow(token, devId);
      setBanner({
        err: false,
        text: `Sondagem imediata agendada na sonda ${res.probe_machine?.hostname || 'da unidade'}.`,
      });
    } catch (err) {
      setBanner({ err: true, text: err.message });
    }
  };

  const renderMetricSummary = (d) => {
    const m = d.metrics || {};
    if (d.device_type === 'PRINTER') {
      const queueBadge =
        Number(d.queue_count || 0) > 0 ? (
          <span
            style={{
              display: 'inline-block',
              marginLeft: 6,
              padding: '1px 6px',
              borderRadius: 999,
              fontSize: '0.66rem',
              fontWeight: 700,
              background: 'rgba(29, 78, 216, 0.12)',
              color: '#1D4ED8',
            }}
          >
            {d.queue_count} na fila
          </span>
        ) : null;
      const pagesTodayTitle =
        Number(d.audited_pages_today || 0) === 0 && Number(d.snmp_pages_today || 0) > 0
          ? `${d.snmp_pages_today} página(s) registradas hoje via sonda SNMP (sem agente nas estações do setor)`
          : Number(d.snmp_pages_today || 0) > Number(d.audited_pages_today || 0)
          ? `${d.snmp_pages_today} via SNMP (${d.audited_pages_today} auditada(s) por usuário)`
          : undefined;
      const pagesLine = (
        <div style={{ fontSize: '0.69rem', color: '#64748B', marginTop: 2 }}>
          {m.page_count ? `${Number(m.page_count).toLocaleString('pt-BR')} págs` : ''}
          {m.page_count && Number(d.pages_today || 0) > 0 ? ' · ' : ''}
          {Number(d.pages_today || 0) > 0 ? (
            <span title={pagesTodayTitle}>{d.pages_today} hoje</span>
          ) : (
            ''
          )}
          {isDeviceColorPrinter(d) ? (
            <span
              title="Impressora colorida (CMYK)"
              style={{
                display: 'inline-block',
                marginLeft: 5,
                padding: '0 5px',
                borderRadius: 4,
                background: 'rgba(37, 99, 235, 0.1)',
                color: '#1D4ED8',
                fontSize: '0.59rem',
                fontWeight: 700,
              }}
            >
              Colorida
            </span>
          ) : (
            <span
              title="Impressora monocromática (P&B)"
              style={{
                display: 'inline-block',
                marginLeft: 5,
                padding: '0 5px',
                borderRadius: 4,
                background: 'rgba(100, 116, 139, 0.1)',
                color: '#475569',
                fontSize: '0.59rem',
                fontWeight: 700,
              }}
            >
              P&amp;B
            </span>
          )}
          {queueBadge}
        </div>
      );
      const numericToners = Array.isArray(m.toners)
        ? m.toners.filter((t) => t && t.level_pct !== null && t.level_pct !== undefined && Number.isFinite(Number(t.level_pct)))
        : [];
      const cmykRow =
        numericToners.length > 1 ? (
          <CmykDotsRow title={m.toners_stale ? 'Última leitura válida de tinta (impressora em repouso/offline)' : 'Níveis individuais por cartucho'}>
            {numericToners.slice(0, 5).map((t, i) => {
              const colorKey = resolveTonerColorKey(t.color, t.name);
              const info = CMYK_DOT_COLORS[colorKey] || {
                hex: colorKey && String(colorKey).startsWith('#') ? colorKey : '#1F2937',
                short: String(t.name || '?').slice(0, 1).toUpperCase(),
              };
              return (
                <span className="chip" key={`${t.name}-${i}`}>
                  <span className="dot" style={{ background: info.hex }} />
                  {info.short} {Number(t.level_pct)}%
                </span>
              );
            })}
          </CmykDotsRow>
        ) : null;
      if (m.min_toner_pct !== null && m.min_toner_pct !== undefined) {
        const pct = Number(m.min_toner_pct);
        const col =
          pct <= Number(d.toner_crit_pct ?? 5)
            ? '#C81E1E'
            : pct <= Number(d.toner_warn_pct ?? 15)
            ? '#D97706'
            : '#1F7A54';
        const daysLeft =
          d.toner_days_remaining !== null && d.toner_days_remaining !== undefined
            ? Number(d.toner_days_remaining)
            : null;
        return (
          <div>
            <MiniTonerBar $color={col}>
              <div className="track">
                <div className="fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="txt">{pct}%</span>
              {daysLeft !== null && daysLeft > 0 && (
                <span
                  title={`Estimativa de autonomia com base no consumo médio diário (~${daysLeft} dia(s))`}
                  style={{
                    fontSize: '0.64rem',
                    fontWeight: 700,
                    color: daysLeft <= 3 ? '#C81E1E' : daysLeft <= 7 ? '#B45309' : '#64748B',
                    fontVariantNumeric: 'tabular-nums',
                    whiteSpace: 'nowrap',
                  }}
                >
                  · ~{daysLeft}d
                </span>
              )}
            </MiniTonerBar>
            {cmykRow}
            {pagesLine}
          </div>
        );
      }
      const hasTonerOk =
        Array.isArray(m.toners) &&
        m.toners.some((t) => String(t?.status || '').toUpperCase() === 'OK' || Boolean(t?.label));
      return (
        <div>
          <span style={{ color: hasTonerOk ? '#1F7A54' : '#64748B', fontSize: '0.73rem', fontWeight: hasTonerOk ? 600 : 400 }}>
            {hasTonerOk ? 'Toner OK' : m.ipp_ok ? 'IPP ativo' : 'Ping / Porta'}
          </span>
          {(Number(m.page_count || 0) > 0 || Number(d.pages_today || 0) > 0 || Number(d.queue_count || 0) > 0) && pagesLine}
        </div>
      );
    }

    if (d.device_type === 'SWITCH' || d.device_type === 'ROUTER' || d.device_type === 'ACCESS_POINT') {
      if (m.ports_total) {
        return (
          <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.76rem' }}>
            {m.ports_up ?? 0}/{m.ports_total} portas UP
          </span>
        );
      }
      return <span style={{ color: '#64748B', fontSize: '0.73rem' }}>ICMP / TCP</span>;
    }

    if (d.device_type === 'UPS') {
      return (
        <div style={{ fontSize: '0.74rem' }}>
          <strong style={{ color: m.on_battery ? '#C81E1E' : '#166534' }}>
            {m.on_battery ? 'Em bateria' : 'Rede elétrica'}
          </strong>
          {m.battery_pct !== null && m.battery_pct !== undefined ? ` · ${m.battery_pct}%` : ''}
        </div>
      );
    }

    return (
      <span style={{ color: '#64748B', fontSize: '0.73rem' }}>
        {Array.isArray(m.open_ports) && m.open_ports.length > 0
          ? `Portas ${m.open_ports.slice(0, 3).join(', ')}`
          : 'Ping ICMP'}
      </span>
    );
  };

  return (
    <Wrap data-network-devices-view="true">
      <KpiBand>
        <KpiCell $dot="#1E2420">
          <span className="k-label">
            <span className="k-dot" />{' '}
            {isPrintersOnly
              ? 'Impressoras monitoradas'
              : isNetworkOnly
                ? 'Ativos de rede'
                : 'Ativos monitorados'}
          </span>
          {loading && !summary ? (
            <>
              <span className="k-val"><SkeletonBar $w="48px" $h="26px" /></span>
              <span className="k-sub"><SkeletonBar $w="126px" $h="11px" /></span>
            </>
          ) : isPrintersOnly ? (
            <>
              <span className="k-val">{scopedStats.total}</span>
              <span className="k-sub">
                {scopedStats.lowTonerCount > 0
                  ? `${scopedStats.lowTonerCount} com toner baixo`
                  : 'Todas com suprimento OK'}
              </span>
            </>
          ) : isNetworkOnly ? (
            <>
              <span className="k-val">{scopedStats.total}</span>
              <span className="k-sub">
                {scopedStats.byType.SWITCH +
                  scopedStats.byType.ROUTER +
                  scopedStats.byType.ACCESS_POINT}{' '}
                rede · {scopedStats.byType.UPS} nobreak
                {scopedStats.byType.OTHER > 0
                  ? ` · ${scopedStats.byType.OTHER} outro(s)`
                  : ''}
              </span>
            </>
          ) : (
            <>
              <span className="k-val">{summary?.total ?? devices.length}</span>
              <span className="k-sub">
                {summary?.by_type?.PRINTER || 0} imp ·{' '}
                {(summary?.by_type?.SWITCH || 0) +
                  (summary?.by_type?.ROUTER || 0) +
                  (summary?.by_type?.ACCESS_POINT || 0)}{' '}
                rede · {summary?.by_type?.UPS || 0} nobreak
                {Number(summary?.by_type?.OTHER || 0) > 0
                  ? ` · ${summary.by_type.OTHER} outro(s)`
                  : ''}
              </span>
            </>
          )}
        </KpiCell>
        <KpiCell $dot="#1F7A54">
          <span className="k-label">
            <span className="k-dot" /> Online
          </span>
          {loading && !summary ? (
            <>
              <span className="k-val"><SkeletonBar $w="44px" $h="26px" /></span>
              <span className="k-sub"><SkeletonBar $w="104px" $h="11px" /></span>
            </>
          ) : (
            <>
              <span className="k-val">
                {scope === 'ALL' ? (summary?.online ?? scopedStats.online) : scopedStats.online}
              </span>
              <span className="k-sub">Operacionais na LAN</span>
            </>
          )}
        </KpiCell>
        <KpiCell $dot="#D97706">
          <span className="k-label">
            <span className="k-dot" /> {isNetworkOnly ? 'Alertas ativos' : 'Alertas / Toner'}
          </span>
          {loading && !summary ? (
            <>
              <span className="k-val"><SkeletonBar $w="40px" $h="26px" /></span>
              <span className="k-sub"><SkeletonBar $w="120px" $h="11px" /></span>
            </>
          ) : (
            <>
              <span className="k-val">
                {scope === 'ALL'
                  ? (summary?.open_alerts ?? scopedStats.warning + scopedStats.critical)
                  : scopedStats.warning + scopedStats.critical}
              </span>
              <span className="k-sub">
                {scopedStats.warning + scopedStats.critical}{' '}
                {isPrintersOnly ? 'impressora(s)' : 'ativo(s)'} em atenção/crítico
              </span>
            </>
          )}
        </KpiCell>
        <KpiCell $dot="#C81E1E">
          <span className="k-label">
            <span className="k-dot" /> Offline
          </span>
          {loading && !summary ? (
            <>
              <span className="k-val"><SkeletonBar $w="40px" $h="26px" /></span>
              <span className="k-sub"><SkeletonBar $w="116px" $h="11px" /></span>
            </>
          ) : (
            <>
              <span className="k-val">
                {scope === 'ALL' ? (summary?.offline ?? scopedStats.offline) : scopedStats.offline}
              </span>
              <span className="k-sub">Após 2 falhas consecutivas</span>
            </>
          )}
        </KpiCell>
        <KpiCell $dot="#2D6A4F">
          <span className="k-label">
            <span className="k-dot" /> Sondas ativas
          </span>
          {loading && !summary ? (
            <>
              <span className="k-val"><SkeletonBar $w="40px" $h="26px" /></span>
              <span className="k-sub"><SkeletonBar $w="92px" $h="11px" /></span>
            </>
          ) : (
            <>
              <span className="k-val">{summary?.active_probes ?? 0}</span>
              <span className="k-sub">De {units.length} unidade(s)</span>
            </>
          )}
        </KpiCell>
      </KpiBand>

      {isPrintersOnly && !loading && (
        <PrinterDiagGrid aria-label="Resumo executivo de impressoras">
          <DiagCard>
            <div className="dc-head">
              <h4>Toner / Tinta</h4>
              <span>Menor nível reportado ({printerDiagStats.total} impressoras)</span>
            </div>
            <div className="dc-body">
              <MiniRingSvg
                centerLabel={String(printerDiagStats.total)}
                segments={[
                  { value: printerDiagStats.high, color: '#2D6A4F' },
                  { value: printerDiagStats.mid, color: '#92400E' },
                  { value: printerDiagStats.low, color: '#B91C1C' },
                  { value: printerDiagStats.none, color: '#CBD5D1' },
                ]}
              />
              <div className="dc-legend">
                <button
                  type="button"
                  className="dc-row"
                  data-active={tonerBandFilter === 'HIGH'}
                  onClick={() => setTonerBandFilter((p) => (p === 'HIGH' ? 'ALL' : 'HIGH'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#2D6A4F' }} />Acima de 50%</span>
                  <span className="val">{printerDiagStats.high}</span>
                </button>
                <button
                  type="button"
                  className="dc-row"
                  data-active={tonerBandFilter === 'MID'}
                  onClick={() => setTonerBandFilter((p) => (p === 'MID' ? 'ALL' : 'MID'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#92400E' }} />15% a 50%</span>
                  <span className="val">{printerDiagStats.mid}</span>
                </button>
                <button
                  type="button"
                  className="dc-row"
                  data-active={tonerBandFilter === 'LOW'}
                  onClick={() => setTonerBandFilter((p) => (p === 'LOW' ? 'ALL' : 'LOW'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#B91C1C' }} />Abaixo de 15%</span>
                  <span className="val">{printerDiagStats.low}</span>
                </button>
                <button
                  type="button"
                  className="dc-row"
                  data-active={tonerBandFilter === 'NONE'}
                  onClick={() => setTonerBandFilter((p) => (p === 'NONE' ? 'ALL' : 'NONE'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#CBD5D1' }} />Sem % numérico</span>
                  <span className="val">{printerDiagStats.none}</span>
                </button>
              </div>
            </div>
          </DiagCard>

          <DiagCard>
            <div className="dc-head">
              <h4>Disponibilidade</h4>
              <span>Situação atual na rede</span>
            </div>
            <div className="dc-body">
              <MiniRingSvg
                centerLabel={String(printerDiagStats.total)}
                segments={[
                  { value: printerDiagStats.online, color: '#2D6A4F' },
                  { value: printerDiagStats.attention, color: '#B45309' },
                  { value: printerDiagStats.offline, color: '#B91C1C' },
                ]}
              />
              <div className="dc-legend">
                <button
                  type="button"
                  className="dc-row"
                  data-active={statusFilter === 'ONLINE'}
                  onClick={() => setStatusFilter((p) => (p === 'ONLINE' ? 'ALL' : 'ONLINE'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#2D6A4F' }} />Online</span>
                  <span className="val">{printerDiagStats.online}</span>
                </button>
                <button
                  type="button"
                  className="dc-row"
                  data-active={statusFilter === 'ATTENTION'}
                  onClick={() => setStatusFilter((p) => (p === 'ATTENTION' ? 'ALL' : 'ATTENTION'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#B45309' }} />Atenção / Crítico</span>
                  <span className="val">{printerDiagStats.attention}</span>
                </button>
                <button
                  type="button"
                  className="dc-row"
                  data-active={statusFilter === 'OFFLINE'}
                  onClick={() => setStatusFilter((p) => (p === 'OFFLINE' ? 'ALL' : 'OFFLINE'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#B91C1C' }} />Offline</span>
                  <span className="val">{printerDiagStats.offline}</span>
                </button>
              </div>
            </div>
          </DiagCard>

          <DiagCard>
            <div className="dc-head">
              <h4>Perfil de cor &amp; Volume</h4>
              <span>Coloridas × monocromáticas (clique para filtrar)</span>
            </div>
            <div className="dc-body">
              <MiniRingSvg
                centerLabel={String(printerDiagStats.total)}
                segments={[
                  { value: printerDiagStats.monoCount, color: '#334155' },
                  { value: printerDiagStats.colorCount, color: '#1D4ED8' },
                ]}
              />
              <div className="dc-legend">
                <button
                  type="button"
                  className="dc-row"
                  data-active={colorFilter === 'MONO'}
                  onClick={() => setColorFilter((p) => (p === 'MONO' ? 'ALL' : 'MONO'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#334155' }} />Monocromáticas</span>
                  <span className="val">{printerDiagStats.monoCount}</span>
                </button>
                <button
                  type="button"
                  className="dc-row"
                  data-active={colorFilter === 'COLOR'}
                  onClick={() => setColorFilter((p) => (p === 'COLOR' ? 'ALL' : 'COLOR'))}
                >
                  <span className="lbl"><span className="dot" style={{ background: '#1D4ED8' }} />Coloridas</span>
                  <span className="val">{printerDiagStats.colorCount}</span>
                </button>
              </div>
            </div>
            <div className="dc-foot">
              <span>Hoje: <strong>{printerDiagStats.pagesToday.toLocaleString('pt-BR')}</strong> págs</span>
              <span>Total: <strong>{printerDiagStats.totalPages.toLocaleString('pt-BR')}</strong></span>
            </div>
          </DiagCard>
        </PrinterDiagGrid>
      )}

      {banner && <InlineBanner $err={banner.err}>{banner.text}</InlineBanner>}

      <Toolbar>
        <div className="filters">
          <div className="search-box">
            <span className="ico">
              <IconSearch size={14} />
            </span>
            <input
              type="text"
              aria-label={
                isPrintersOnly
                  ? 'Buscar impressora por nome, IP, hostname, modelo ou unidade'
                  : 'Buscar ativo de rede por nome, IP, hostname, modelo ou unidade'
              }
              placeholder={
                isPrintersOnly
                  ? 'Buscar impressora por nome, IP, modelo, MAC ou setor...'
                  : 'Buscar nome, IP, hostname, MAC, modelo ou setor...'
              }
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            aria-label="Filtrar por unidade"
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value)}
          >
            <option value="ALL">Todas as unidades ({sortedUnits.length})</option>
            {sortedUnits.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>

          {isPrintersOnly && (
            <select
              aria-label="Filtrar por tipo de cor"
              data-printers-color-filter="true"
              value={colorFilter}
              onChange={(e) => setColorFilter(e.target.value)}
            >
              <option value="ALL">Todas as cores ({printerDiagStats.total})</option>
              <option value="COLOR">Coloridas ({printerDiagStats.colorCount})</option>
              <option value="MONO">Monocromáticas ({printerDiagStats.monoCount})</option>
            </select>
          )}

          {!isPrintersOnly && (
            <select
              aria-label="Filtrar por tipo de equipamento"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="ALL">Todos os tipos</option>
              {sortByLabel(
                Object.entries(DEVICE_TYPE_META).filter(([k]) => !isNetworkOnly || k !== 'PRINTER'),
                ([, meta]) => meta.label
              ).map(([k, meta]) => (
                <option key={k} value={k}>
                  {meta.label}
                </option>
              ))}
            </select>
          )}

          <select
            aria-label="Filtrar por status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">Todos os status</option>
            <option value="ONLINE">Online</option>
            <option value="ATTENTION">Atenção / Crítico</option>
            <option value="OFFLINE">Offline</option>
            <option value="UNKNOWN">Aguardando</option>
          </select>
        </div>

        <div className="actions">
          <ActionBtn type="button" onClick={loadDevices} title="Atualizar lista">
            <IconRefresh size={14} /> Atualizar
          </ActionBtn>
          {canOperate && (
            <ActionBtn type="button" onClick={openDiscoveryModal} data-netdev-action="discover">
              <IconWifi size={14} /> Descobrir na LAN
            </ActionBtn>
          )}
          {isAdmin && (
            <ActionBtn type="button" onClick={openProbeConfigModal} data-netdev-action="probes">
              <IconSettings size={14} /> Sondas
            </ActionBtn>
          )}
          {canOperate && (
            <ActionBtn type="button" $primary onClick={() => openCreateModal()} data-netdev-action="create">
              <IconPlus size={14} /> {isPrintersOnly ? 'Cadastrar impressora' : 'Cadastrar ativo'}
            </ActionBtn>
          )}
        </div>
      </Toolbar>

      {isPrintersOnly && (
        <QuickFilterBar aria-label="Filtros rápidos de impressoras">
          <div className="qf-pills">
            <QuickPill
              type="button"
              $active={statusFilter === 'ALL' && colorFilter === 'ALL' && tonerBandFilter === 'ALL'}
              onClick={() => {
                setStatusFilter('ALL');
                setColorFilter('ALL');
                setTonerBandFilter('ALL');
              }}
            >
              <span>Todas</span>
              <span className="qp-cnt">{printerDiagStats.total}</span>
            </QuickPill>
            <QuickPill
              type="button"
              $tone="danger"
              $active={statusFilter === 'ATTENTION'}
              onClick={() => setStatusFilter((p) => (p === 'ATTENTION' ? 'ALL' : 'ATTENTION'))}
            >
              <span>Críticos / Atenção</span>
              <span className="qp-cnt">{printerDiagStats.attention}</span>
            </QuickPill>
            <QuickPill
              type="button"
              $active={statusFilter === 'ONLINE'}
              onClick={() => setStatusFilter((p) => (p === 'ONLINE' ? 'ALL' : 'ONLINE'))}
            >
              <span>Online</span>
              <span className="qp-cnt">{printerDiagStats.online}</span>
            </QuickPill>
            <QuickPill
              type="button"
              $active={statusFilter === 'OFFLINE'}
              onClick={() => setStatusFilter((p) => (p === 'OFFLINE' ? 'ALL' : 'OFFLINE'))}
            >
              <span>Offline</span>
              <span className="qp-cnt">{printerDiagStats.offline}</span>
            </QuickPill>
            <QuickPill
              type="button"
              $tone="warn"
              $active={tonerBandFilter === 'LOW'}
              onClick={() => setTonerBandFilter((p) => (p === 'LOW' ? 'ALL' : 'LOW'))}
            >
              <span>Toner &lt; 15%</span>
              <span className="qp-cnt">{printerDiagStats.low}</span>
            </QuickPill>
            <QuickPill
              type="button"
              $tone="color"
              $active={colorFilter === 'COLOR'}
              onClick={() => setColorFilter((p) => (p === 'COLOR' ? 'ALL' : 'COLOR'))}
            >
              <span>Coloridas</span>
              <span className="qp-cnt">{printerDiagStats.colorCount}</span>
            </QuickPill>
            <QuickPill
              type="button"
              $active={colorFilter === 'MONO'}
              onClick={() => setColorFilter((p) => (p === 'MONO' ? 'ALL' : 'MONO'))}
            >
              <span>Monocromáticas</span>
              <span className="qp-cnt">{printerDiagStats.monoCount}</span>
            </QuickPill>
          </div>
          {(statusFilter !== 'ALL' || colorFilter !== 'ALL' || tonerBandFilter !== 'ALL' || unitFilter !== 'ALL' || search.trim()) && (
            <ActionBtn
              type="button"
              style={{ height: 28, padding: '0 10px', fontSize: '0.72rem' }}
              onClick={() => {
                setStatusFilter('ALL');
                setColorFilter('ALL');
                setTonerBandFilter('ALL');
                setUnitFilter('ALL');
                setSearch('');
              }}
            >
              Limpar filtros
            </ActionBtn>
          )}
        </QuickFilterBar>
      )}

      <TableCard>
        {loading ? (
          <StyledTable aria-busy="true" aria-label="Carregando ativos de rede">
            <thead>
              <tr>
                <th
                  aria-sort={
                    sortState.key === 'name'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'name'}
                    onClick={() => toggleSort('name', 'asc')}
                    title="Ordenar por nome do equipamento"
                  >
                    <span>Equipamento</span>
                    <SortArrows active={sortState.key === 'name'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'unit'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'unit'}
                    onClick={() => toggleSort('unit', 'asc')}
                    title="Ordenar por unidade e setor"
                  >
                    <span>Unidade & Setor</span>
                    <SortArrows active={sortState.key === 'unit'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'ip'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'ip'}
                    onClick={() => toggleSort('ip', 'asc')}
                    title="Ordenar numericamente por endereço IPv4"
                  >
                    <span>Endereço (IP / Hostname)</span>
                    <SortArrows active={sortState.key === 'ip'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'metric'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'metric'}
                    onClick={() => toggleSort('metric', 'asc')}
                    title={isPrintersOnly ? 'Ordenar por nível de toner (menor primeiro)' : 'Ordenar por portas UP'}
                  >
                    <span>Saúde & Métricas</span>
                    <SortArrows active={sortState.key === 'metric'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'latency'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'latency'}
                    onClick={() => toggleSort('latency', 'desc')}
                    title="Ordenar por latência"
                  >
                    <span>Latência / Sonda</span>
                    <SortArrows active={sortState.key === 'latency'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'status'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'status'}
                    onClick={() => toggleSort('status', 'desc')}
                    title="Ordenar por status e tempo offline"
                  >
                    <span>Status</span>
                    <SortArrows active={sortState.key === 'status'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th style={{ textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4].map((row) => (
                <tr key={row} style={{ cursor: 'default' }}>
                  <td><SkeletonBar $w="150px" $h="16px" /></td>
                  <td><SkeletonBar $w="118px" $h="15px" /></td>
                  <td><SkeletonBar $w="96px" $h="15px" /></td>
                  <td><SkeletonBar $w="84px" $h="15px" /></td>
                  <td><SkeletonBar $w="64px" $h="15px" /></td>
                  <td><SkeletonBar $w="58px" $h="18px" /></td>
                  <td style={{ textAlign: 'right' }}><SkeletonBar $w="56px" $h="22px" /></td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        ) : filtered.length === 0 ? (
          <EmptyBox>
            <h3>
              {isPrintersOnly
                ? 'Nenhuma impressora encontrada neste filtro'
                : 'Nenhum ativo de rede cadastrado neste filtro'}
            </h3>
            <p>
              {isPrintersOnly
                ? 'Use Descobrir na LAN para encontrar impressoras SNMP/IPP na rede da unidade ou cadastre manualmente pelo IP ou hostname.'
                : 'Use Descobrir na LAN para varrer automaticamente switches, roteadores, access points e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo hostname ou IP privado.'}
            </p>
            {canOperate && (
              <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                <ActionBtn type="button" onClick={openDiscoveryModal}>
                  <IconWifi size={14} /> Descobrir na LAN
                </ActionBtn>
                <ActionBtn type="button" $primary onClick={() => openCreateModal()}>
                  <IconPlus size={14} /> {isPrintersOnly ? 'Cadastrar impressora' : 'Cadastrar ativo'}
                </ActionBtn>
              </div>
            )}
          </EmptyBox>
        ) : (
          <StyledTable>
            <thead>
              <tr>
                <th
                  aria-sort={
                    sortState.key === 'name'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'name'}
                    onClick={() => toggleSort('name', 'asc')}
                    title="Ordenar por nome do equipamento"
                  >
                    <span>Equipamento</span>
                    <SortArrows active={sortState.key === 'name'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'unit'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'unit'}
                    onClick={() => toggleSort('unit', 'asc')}
                    title="Ordenar por unidade e setor"
                  >
                    <span>Unidade & Setor</span>
                    <SortArrows active={sortState.key === 'unit'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'ip'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'ip'}
                    onClick={() => toggleSort('ip', 'asc')}
                    title="Ordenar numericamente por endereço IPv4"
                  >
                    <span>Endereço (IP / Hostname)</span>
                    <SortArrows active={sortState.key === 'ip'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'metric'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'metric'}
                    onClick={() => toggleSort('metric', 'asc')}
                    title={isPrintersOnly ? 'Ordenar por nível de toner (menor primeiro)' : 'Ordenar por portas UP'}
                  >
                    <span>Saúde & Métricas</span>
                    <SortArrows active={sortState.key === 'metric'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'latency'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'latency'}
                    onClick={() => toggleSort('latency', 'desc')}
                    title="Ordenar por latência"
                  >
                    <span>Latência / Sonda</span>
                    <SortArrows active={sortState.key === 'latency'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th
                  aria-sort={
                    sortState.key === 'status'
                      ? sortState.dir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <SortHeaderBtn
                    type="button"
                    $active={sortState.key === 'status'}
                    onClick={() => toggleSort('status', 'desc')}
                    title="Ordenar por status e tempo offline"
                  >
                    <span>Status</span>
                    <SortArrows active={sortState.key === 'status'} dir={sortState.dir} />
                  </SortHeaderBtn>
                </th>
                <th style={{ textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => {
                const tMeta = DEVICE_TYPE_META[d.device_type] || DEVICE_TYPE_META.OTHER;
                const sMeta = d.maintenance_mode
                  ? { label: 'Manutenção', bg: 'rgba(100,116,139,0.14)', fg: '#334155', dot: '#64748B' }
                  : DEVICE_STATUS_META[d.health_status] || DEVICE_STATUS_META.UNKNOWN;
                const probeInfo = unitProbes[d.unit_id];
                return (
                  <tr key={d.id} onClick={() => setSelectedDeviceId(d.id)} data-netdev-row={d.id}>
                    <td>
                      <DevCell $tint={tMeta.color}>
                        <span className="ico-box">{renderDeviceTypeIcon(d.device_type, 16)}</span>
                        <div>
                          <div className="name">{d.name}</div>
                          <div className="meta">
                            {tMeta.short}
                            {d.vendor || d.model
                              ? ` · ${[d.vendor, d.model].filter(Boolean).join(' ')}`
                              : ''}
                          </div>
                        </div>
                      </DevCell>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{d.unit_name}</div>
                      <div style={{ fontSize: '0.71rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: 4 }}>
                        {d.sector_name ? (
                          <>
                            <IconMapPin size={11} /> {d.sector_name}
                          </>
                        ) : (
                          'Sem setor 3D vinculado'
                        )}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>
                          {d.ip_address || d.hostname || 'Aguardando DHCP'}
                        </span>
                        {d.hostname && (
                          <span
                            title="A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address"
                            style={{
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              padding: '1px 5px',
                              borderRadius: 4,
                              background: 'rgba(31, 122, 84, 0.1)',
                              color: '#166534',
                              letterSpacing: '0.02em',
                            }}
                          >
                            DHCP
                          </span>
                        )}
                      </div>
                      <div style={{ fontFamily: 'monospace', fontSize: '0.69rem', color: '#64748B' }}>
                        {d.hostname && d.ip_address
                          ? `${d.hostname}${d.mac_address ? ` · ${d.mac_address}` : ''}`
                          : d.mac_address || (d.hostname ? 'Resolvendo IP via DNS/DHCP' : '—')}
                      </div>
                    </td>
                    <td>{renderMetricSummary(d)}</td>
                    <td>
                      <div style={{ fontFamily: 'monospace', fontWeight: 600 }}>
                        {d.latency_ms !== null && d.latency_ms !== undefined ? `${d.latency_ms} ms` : '—'}
                      </div>
                      <div style={{ fontSize: '0.69rem', color: '#64748B' }}>
                        {probeInfo?.elected_machine
                          ? `Sonda: ${probeInfo.elected_machine.hostname}`
                          : 'Sem sonda online'}
                      </div>
                    </td>
                    <td>
                      <Pill $bg={sMeta.bg} $fg={sMeta.fg} $dot={sMeta.dot}>
                        <span className="dot" />
                        {sMeta.label}
                      </Pill>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      {canOperate && (
                        <ActionBtn
                          type="button"
                          style={{ height: 28, padding: '0 9px', fontSize: '0.72rem' }}
                          onClick={(e) => handleQuickProbe(e, d.id)}
                        >
                          <IconRefresh size={12} /> Testar
                        </ActionBtn>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </StyledTable>
        )}
      </TableCard>

      {/* DRAWER DE DIAGNÓSTICO DO ATIVO */}
      {selectedDeviceId && (
        <NetworkDeviceDrawer
          token={token}
          deviceId={selectedDeviceId}
          currentUser={currentUser}
          syncNonce={networkSyncNonce}
          onClose={() => setSelectedDeviceId(null)}
          onEditDevice={(dev) => {
            setSelectedDeviceId(null);
            openEditModal(dev);
          }}
          onDeletedDevice={() => {
            setSelectedDeviceId(null);
            loadDevices();
          }}
          onUpdatedDevice={() => loadDevices()}
          onOpenUnitInMap={onOpenUnitInMap}
          onOpenProbeMachine={onOpenMachineInMap}
        />
      )}

      {/* MODAL CADASTRO / EDIÇÃO */}
      {editorOpen && (
        <ModalBackdrop onClick={() => setEditorOpen(false)}>
          <ModalCard onClick={(e) => e.stopPropagation()} data-netdev-modal="editor">
            <div className="m-head">
              <h3>{editingDevice ? `Editar ativo: ${editingDevice.name}` : 'Cadastrar ativo de rede'}</h3>
              <ActionBtn type="button" style={{ height: 28, padding: '0 8px' }} onClick={() => setEditorOpen(false)}>
                <IconClose size={14} />
              </ActionBtn>
            </div>
            <form onSubmit={handleSaveDevice}>
              <div className="m-body">
                {formErr && <InlineBanner $err>{formErr}</InlineBanner>}
                <FormGrid>
                  <label>
                    Unidade de saúde *
                    <select
                      required
                      value={form.unit_id}
                      onChange={(e) => setForm({ ...form, unit_id: e.target.value, sector_id: '' })}
                    >
                      <option value="">Selecione...</option>
                      {sortedUnits.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Setor no Mapa 3D (opcional)
                    <select
                      value={form.sector_id}
                      onChange={(e) => setForm({ ...form, sector_id: e.target.value })}
                    >
                      <option value="">Sem vínculo 3D</option>
                      {sectorsForFormUnit.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Tipo de equipamento *
                    <select
                      value={form.device_type}
                      onChange={(e) => {
                        const nextType = e.target.value;
                        const curPoll = Number(form.poll_interval_sec);
                        const nextPoll =
                          !editingDevice && (curPoll === 60 || curPoll === 300 || !curPoll)
                            ? nextType === 'PRINTER'
                              ? 300
                              : 60
                            : form.poll_interval_sec;
                        setForm({ ...form, device_type: nextType, poll_interval_sec: nextPoll });
                      }}
                    >
                      {sortByLabel(Object.entries(DEVICE_TYPE_META), ([, meta]) => meta.label).map(([k, meta]) => (
                        <option key={k} value={k}>
                          {meta.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Nome do equipamento *
                    <input
                      required
                      placeholder="Ex.: HP LaserJet Recepção ou Switch Core 24P"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>

                  <label>
                    Hostname / Hostport (recomendado p/ DHCP)
                    <input
                      data-netdev-field="hostname"
                      placeholder="Ex.: NPI112250 ou BRN30055C"
                      value={form.hostname}
                      onChange={(e) => setForm({ ...form, hostname: e.target.value })}
                    />
                  </label>

                  <label>
                    Endereço IP privado {form.hostname.trim() ? '(opcional)' : '*'}
                    <input
                      data-netdev-field="ip_address"
                      required={!form.hostname.trim()}
                      placeholder="Ex.: 10.200.33.50"
                      value={form.ip_address}
                      onChange={(e) => setForm({ ...form, ip_address: e.target.value })}
                    />
                  </label>

                  <div
                    className="full"
                    style={{
                      fontSize: '0.71rem',
                      color: '#475569',
                      background: 'rgba(31, 122, 84, 0.06)',
                      border: '1px solid rgba(31, 122, 84, 0.16)',
                      borderRadius: 6,
                      padding: '7px 10px',
                      lineHeight: 1.4,
                    }}
                  >
                    <strong>Resiliência a DHCP:</strong> informe o <strong>Hostname/Hostport</strong> usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico.
                  </div>

                  <label>
                    Modo de monitoramento
                    <select
                      value={form.check_mode}
                      onChange={(e) => setForm({ ...form, check_mode: e.target.value })}
                    >
                      <option value="AUTO">Automático (Ping + TCP + SNMP)</option>
                      <option value="PING_SNMP">Ping + SNMP</option>
                      <option value="PING_TCP">Ping + Portas TCP</option>
                      <option value="PING_ONLY">Somente Ping ICMP</option>
                    </select>
                  </label>

                  <label>
                    MAC Address (auto-detectado / rastreamento DHCP)
                    <input
                      placeholder="Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)"
                      value={form.mac_address}
                      onChange={(e) => setForm({ ...form, mac_address: e.target.value })}
                    />
                  </label>

                  <label>
                    Fabricante (opcional)
                    <input
                      placeholder="HP, Brother, TP-Link, Intelbras, APC..."
                      value={form.vendor}
                      onChange={(e) => setForm({ ...form, vendor: e.target.value })}
                    />
                  </label>

                  <label>
                    Modelo (opcional)
                    <input
                      placeholder="Ex.: LaserJet Pro M404dn / TL-SG1024DE"
                      value={form.model}
                      onChange={(e) => setForm({ ...form, model: e.target.value })}
                    />
                  </label>

                  <label>
                    Community SNMP (somente leitura)
                    <input
                      type="password"
                      placeholder={editingDevice ? '(deixe vazio para manter atual)' : 'public'}
                      value={form.snmp_community}
                      onChange={(e) => setForm({ ...form, snmp_community: e.target.value })}
                    />
                  </label>

                  <label>
                    Intervalo de sondagem (segundos)
                    <input
                      type="number"
                      min={30}
                      max={3600}
                      value={form.poll_interval_sec}
                      onWheel={(e) => e.currentTarget.blur()}
                      onChange={(e) => setForm({ ...form, poll_interval_sec: e.target.value })}
                    />
                  </label>

                  {form.device_type === 'PRINTER' && (
                    <>
                      <label>
                        Alerta Toner Baixo (%)
                        <input
                          type="number"
                          min={2}
                          max={90}
                          value={form.toner_warn_pct}
                          onWheel={(e) => e.currentTarget.blur()}
                          onChange={(e) => setForm({ ...form, toner_warn_pct: e.target.value })}
                        />
                      </label>
                      <label>
                        Alerta Toner Crítico (%)
                        <input
                          type="number"
                          min={1}
                          max={80}
                          value={form.toner_crit_pct}
                          onWheel={(e) => e.currentTarget.blur()}
                          onChange={(e) => setForm({ ...form, toner_crit_pct: e.target.value })}
                        />
                      </label>
                      <label>
                        Tipo de Impressora (Cor)
                        <select
                          value={form.is_color_printer_mode || 'AUTO'}
                          onChange={(e) => setForm({ ...form, is_color_printer_mode: e.target.value })}
                        >
                          <option value="AUTO">Automático (detecta CMYK)</option>
                          <option value="MONO">Monocromática (P&amp;B)</option>
                          <option value="COLOR">Colorida (P&amp;B + Cor)</option>
                        </select>
                      </label>
                      <label>
                        Franquia Mensal (págs, opcional)
                        <input
                          type="number"
                          min={0}
                          max={10000000}
                          placeholder="Ex: 5000"
                          value={form.monthly_franchise_pages}
                          onWheel={(e) => e.currentTarget.blur()}
                          onChange={(e) => setForm({ ...form, monthly_franchise_pages: e.target.value })}
                        />
                      </label>
                      <label>
                        Custo por Página P&amp;B (R$, opcional)
                        <input
                          type="number"
                          step="0.0001"
                          min={0}
                          max={50}
                          placeholder="Ex: 0.08"
                          value={form.cost_per_page_mono}
                          onWheel={(e) => e.currentTarget.blur()}
                          onChange={(e) => setForm({ ...form, cost_per_page_mono: e.target.value })}
                        />
                      </label>
                      <label>
                        Custo por Página Colorida (R$, opcional)
                        <input
                          type="number"
                          step="0.0001"
                          min={0}
                          max={100}
                          placeholder="Ex: 0.45"
                          value={form.cost_per_page_color}
                          onWheel={(e) => e.currentTarget.blur()}
                          onChange={(e) => setForm({ ...form, cost_per_page_color: e.target.value })}
                        />
                      </label>
                      <label className="full">
                        Custo Fixo Mensal / Locação (R$, opcional)
                        <input
                          type="number"
                          step="0.01"
                          min={0}
                          max={100000}
                          placeholder="Ex: 350.00"
                          value={form.monthly_fixed_cost}
                          onWheel={(e) => e.currentTarget.blur()}
                          onChange={(e) => setForm({ ...form, monthly_fixed_cost: e.target.value })}
                        />
                      </label>
                      <label className="full check-line">
                        <input
                          type="checkbox"
                          checked={form.sync_approved_printer}
                          onChange={(e) => setForm({ ...form, sync_approved_printer: e.target.checked })}
                        />
                        Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade
                      </label>
                    </>
                  )}
                </FormGrid>
              </div>
              <div className="m-foot">
                <ActionBtn type="button" onClick={() => setEditorOpen(false)}>
                  Cancelar
                </ActionBtn>
                <ActionBtn type="submit" $primary disabled={saving}>
                  {saving ? 'Salvando...' : editingDevice ? 'Salvar alterações' : 'Cadastrar e sondar'}
                </ActionBtn>
              </div>
            </form>
          </ModalCard>
        </ModalBackdrop>
      )}

      {/* MODAL DESCOBERTA ASSISTIDA NA LAN */}
      {discoveryOpen && (
        <ModalBackdrop onClick={() => setDiscoveryOpen(false)}>
          <ModalCard $wide onClick={(e) => e.stopPropagation()} data-netdev-modal="discovery">
            <div className="m-head">
              <h3>Descobrir equipamentos na LAN da unidade</h3>
              <ActionBtn type="button" style={{ height: 28, padding: '0 8px' }} onClick={() => setDiscoveryOpen(false)}>
                <IconClose size={14} />
              </ActionBtn>
            </div>
            <div className="m-body">
              <DiscoveryControlBar $err={Boolean(discProbe && !selectedDiscProbe)}>
                <div className="dcb-grid">
                  <label>
                    Unidade de saúde
                    <select
                      value={discUnitId}
                      onChange={(e) => {
                        setDiscUnitId(e.target.value);
                        setDiscProbeMachineId('AUTO');
                        setDiscFilter('ALL');
                        setDiscSearch('');
                        loadDiscoveredForUnit(e.target.value);
                      }}
                    >
                      {sortedUnits.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Computador Sonda
                    <select
                      value={discProbeMachineId}
                      onChange={(e) => setDiscProbeMachineId(e.target.value)}
                    >
                      <option value="AUTO">
                        Automático (
                        {discProbe?.elected_machine
                          ? `${discProbe.elected_machine.hostname} · ${discProbe.elected_machine.ip_address || 'LAN'}`
                          : 'Sonda eleita'}
                        )
                      </option>
                      {sortByLabel(
                        (discProbe?.candidates || []).filter(
                          (c) => String(c.health_status || '').toUpperCase() !== 'OFFLINE'
                        ),
                        (c) => c.hostname
                      ).map((c) => {
                        const parts = String(c.ip_address || '').trim().split('.');
                        const subHint =
                          parts.length === 4 ? ` · ${parts[0]}.${parts[1]}.${parts[2]}.0/24` : '';
                        return (
                          <option key={c.id} value={String(c.id)}>
                            {c.hostname} ({c.ip_address || 'sem IP'}
                            {subHint})
                          </option>
                        );
                      })}
                    </select>
                  </label>

                  <label>
                    Sub-rede /24 (opcional)
                    <input
                      placeholder="Vazio usa a rede da sonda"
                      value={discSubnet}
                      onChange={(e) => setDiscSubnet(e.target.value)}
                    />
                  </label>
                </div>

                <div className="dcb-foot">
                  <div
                    className="probe-line"
                    title="Após cadastrar, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline em unidades com múltiplas redes."
                  >
                    {discProbe ? (
                      selectedDiscProbe ? (
                        <>
                          <span className="probe-dot" aria-hidden="true" />
                          <span>
                            <strong>
                              {isManualDiscProbe ? 'Sonda selecionada:' : 'Sonda automática:'}
                            </strong>{' '}
                            {selectedDiscProbe.hostname}
                            {selectedDiscProbe.ip_address ? ` · ${selectedDiscProbe.ip_address}` : ''}
                            {selectedDiscProbeCleanVersion
                              ? ` · v${selectedDiscProbeCleanVersion}`
                              : ''}
                            {!selectedDiscProbeCapable && (
                              <span style={{ color: '#B45309', fontWeight: 600 }}>
                                {' '}
                                — requer agente v2.10.0+ para varrer
                              </span>
                            )}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="probe-dot" aria-hidden="true" />
                          <span style={{ color: '#B91C1C', fontWeight: 600 }}>
                            Nenhuma estação ONLINE nesta unidade para executar a varredura.
                          </span>
                        </>
                      )
                    ) : (
                      <span style={{ color: '#64748B', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <ScanRing $dark aria-hidden="true" />
                        Consultando sonda local da unidade…
                      </span>
                    )}
                  </div>

                  <ActionBtn
                    type="button"
                    $primary
                    disabled={discRunning || !selectedDiscProbe}
                    onClick={handleRunDiscovery}
                  >
                    {discRunning ? (
                      <>
                        <ScanRing aria-hidden="true" />
                        <span>Varrendo LAN… {discElapsedSec}s</span>
                      </>
                    ) : (
                      <>
                        <IconWifi size={14} /> Iniciar varredura
                      </>
                    )}
                  </ActionBtn>
                </div>
              </DiscoveryControlBar>

              {!discRunning && discMsg && <InlineBanner $err={discMsg.err}>{discMsg.text}</InlineBanner>}

              {discRunning && (
                <DiscoveryScanCard role="status" aria-live="polite">
                  <div className="scan-track" aria-hidden="true">
                    <div className="scan-bar" />
                  </div>
                  <div className="scan-top">
                    <span className="scan-title">
                      <ScanRing $dark aria-hidden="true" />
                      {discElapsedSec < 4
                        ? 'Acionando sonda na rede local…'
                        : discElapsedSec < 13
                        ? 'Varrendo endereços IP, portas e SNMP…'
                        : 'Consolidando modelos, fabricantes e endereços MAC…'}
                    </span>
                    {discSubnet.trim() && (
                      <span className="scan-time">{discSubnet.trim()}</span>
                    )}
                  </div>
                  {discList.length === 0 && (
                    <div className="scan-skeletons" aria-hidden="true">
                      <div className="skel-row" />
                      <div className="skel-row" />
                      <div className="skel-row" />
                    </div>
                  )}
                </DiscoveryScanCard>
              )}

              {discLoading && !discRunning && discList.length === 0 && (
                <div
                  style={{
                    fontSize: '0.77rem',
                    color: '#64748B',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 2px',
                  }}
                >
                  <ScanRing $dark aria-hidden="true" />
                  Carregando últimos equipamentos descobertos…
                </div>
              )}

              {!discLoading && !discRunning && discList.length === 0 && !discMsg && (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '26px 16px',
                    borderRadius: 8,
                    border: '1px dashed #CBD5E1',
                    color: '#64748B',
                    fontSize: '0.8rem',
                  }}
                >
                  Nenhum equipamento descoberto ainda nesta unidade. Clique em{' '}
                  <strong>Iniciar varredura</strong> para escanear a rede local.
                </div>
              )}

              {discList.length > 0 && (
                <>
                  <DiscoveryFilterBar>
                    <div className="df-pills" role="tablist" aria-label="Filtrar equipamentos descobertos">
                      {[
                        { key: 'ALL', label: 'Todos', count: discStats.all },
                        { key: 'NEW', label: 'Novos', count: discStats.newCount },
                        { key: 'PRINTER', label: 'Impressoras', count: discStats.printers },
                        { key: 'NETWORK', label: 'Rede', count: discStats.network },
                        { key: 'MONITORED', label: 'Monitorados', count: discStats.monitored },
                      ].map((tab) => (
                        <DiscoveryFilterPill
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={discFilter === tab.key}
                          $active={discFilter === tab.key}
                          onClick={() => setDiscFilter(tab.key)}
                        >
                          <span>{tab.label}</span>
                          <span className="cnt">{tab.count}</span>
                        </DiscoveryFilterPill>
                      ))}
                    </div>

                    <div className="df-search">
                      <span className="ico" aria-hidden="true">
                        <IconSearch size={13} />
                      </span>
                      <input
                        type="search"
                        aria-label="Buscar equipamento descoberto"
                        placeholder="Buscar IP, modelo ou MAC…"
                        value={discSearch}
                        onChange={(e) => setDiscSearch(e.target.value)}
                      />
                    </div>
                  </DiscoveryFilterBar>

                  {filteredDiscList.length > 0 ? (
                    <TableCard style={{ opacity: discRunning ? 0.52 : 1, transition: 'opacity 180ms ease' }}>
                      <StyledTable>
                        <thead>
                          <tr>
                            <th>Equipamento / Modelo</th>
                            <th>IP &amp; MAC</th>
                            <th>Protocolos</th>
                            <th style={{ textAlign: 'right' }}>Ação</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredDiscList.map((item) => {
                            const meta = DEVICE_TYPE_META[item.suggested_type] || DEVICE_TYPE_META.OTHER;
                            const modelText = formatDiscoveredModel(
                              item.vendor,
                              item.model,
                              item.hostname_hint
                            );
                            const rawHint = String(item.hostname_hint || '').trim();
                            const showDistinctHint =
                              rawHint &&
                              !modelText.toLowerCase().includes(rawHint.toLowerCase()) &&
                              rawHint !== item.ip_address;
                            const ports = Array.isArray(item.open_ports) ? item.open_ports : [];
                            return (
                              <tr key={item.ip_address} style={{ cursor: 'default' }}>
                                <td>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: 7,
                                        background: `${meta.color}18`,
                                        color: meta.color,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                      }}
                                    >
                                      {renderDeviceTypeIcon(item.suggested_type, 14)}
                                    </span>
                                    <div style={{ minWidth: 0 }}>
                                      <div style={{ fontWeight: 700, fontSize: '0.79rem', color: '#1E2420' }}>
                                        {meta.label}
                                      </div>
                                      <div
                                        style={{
                                          fontSize: '0.72rem',
                                          color: '#64748B',
                                          whiteSpace: 'nowrap',
                                          overflow: 'hidden',
                                          textOverflow: 'ellipsis',
                                          maxWidth: 260,
                                        }}
                                        title={modelText}
                                      >
                                        {modelText}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td style={{ fontFamily: 'monospace' }}>
                                  <div style={{ fontWeight: 700, fontSize: '0.78rem', color: '#1E2420' }}>
                                    {item.ip_address}
                                  </div>
                                  <div style={{ fontSize: '0.67rem', color: '#64748B' }}>
                                    {item.mac_address || 'MAC indisponível'}
                                    {showDistinctHint ? ` · ${rawHint}` : ''}
                                  </div>
                                </td>
                                <td>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
                                    {item.snmp_responsive && (
                                      <span
                                        style={{
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          padding: '1px 6px',
                                          borderRadius: 999,
                                          fontSize: '0.64rem',
                                          fontWeight: 700,
                                          background: 'rgba(31,122,84,0.12)',
                                          color: '#166534',
                                        }}
                                      >
                                        SNMP
                                      </span>
                                    )}
                                    <span style={{ fontFamily: 'monospace', fontSize: '0.7rem', color: '#475569' }}>
                                      {ports.length > 0 ? ports.join(', ') : '—'}
                                    </span>
                                  </div>
                                </td>
                                <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                                  {item.already_monitored ? (
                                    <Pill $bg="rgba(31,122,84,0.12)" $fg="#166534" $dot="#1F7A54">
                                      <IconCheck size={11} /> Monitorado
                                    </Pill>
                                  ) : (
                                    <ActionBtn
                                      type="button"
                                      $primary
                                      style={{ height: 28, padding: '0 10px', fontSize: '0.72rem' }}
                                      onClick={() => {
                                        setDiscoveryOpen(false);
                                        const validHost =
                                          /^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(rawHint) &&
                                          !/^\d{1,3}(\.\d{1,3}){3}$/.test(rawHint)
                                            ? rawHint
                                            : '';
                                        openCreateModal({
                                          unit_id: Number(discUnitId),
                                          device_type: item.suggested_type,
                                          ip_address: item.ip_address,
                                          hostname: validHost,
                                          mac_address: item.mac_address || '',
                                          vendor: item.vendor || '',
                                          model: item.model || '',
                                          name:
                                            rawHint ||
                                            `${meta.short} ${modelText !== '—' ? modelText : item.ip_address}`.trim(),
                                        });
                                      }}
                                    >
                                      <IconPlus size={12} /> Monitorar
                                    </ActionBtn>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </StyledTable>
                    </TableCard>
                  ) : (
                    <div
                      style={{
                        textAlign: 'center',
                        padding: '20px 14px',
                        borderRadius: 8,
                        border: '1px dashed #CBD5E1',
                        color: '#64748B',
                        fontSize: '0.78rem',
                      }}
                    >
                      Nenhum equipamento corresponde ao filtro atual.{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setDiscFilter('ALL');
                          setDiscSearch('');
                        }}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#2D6A4F',
                          fontWeight: 700,
                          cursor: 'pointer',
                          padding: 0,
                          textDecoration: 'underline',
                        }}
                      >
                        Limpar filtros
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="m-foot" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                {discList.length > 0
                  ? `Exibindo ${filteredDiscList.length} de ${discList.length} equipamento(s) descoberto(s)`
                  : '0 equipamento(s) descoberto(s)'}
              </span>
              <ActionBtn type="button" onClick={() => setDiscoveryOpen(false)}>
                Fechar
              </ActionBtn>
            </div>
          </ModalCard>
        </ModalBackdrop>
      )}

      {/* MODAL CONFIGURAR SONDA LOCAL POR UNIDADE (ADMIN_N2) */}
      {probeModalOpen && (
        <ModalBackdrop onClick={() => setProbeModalOpen(false)}>
          <ModalCard onClick={(e) => e.stopPropagation()} data-netdev-modal="probe-config">
            <div className="m-head">
              <h3>Configurar Sonda Local por unidade</h3>
              <ActionBtn type="button" style={{ height: 28, padding: '0 8px' }} onClick={() => setProbeModalOpen(false)}>
                <IconClose size={14} />
              </ActionBtn>
            </div>
            <form onSubmit={handleSaveProbeSettings}>
              <div className="m-body">
                {probeMsg && <InlineBanner $err={probeMsg.err}>{probeMsg.text}</InlineBanner>}
                <FormGrid>
                  <label className="full">
                    Unidade de saúde
                    <select
                      value={probeUnitId}
                      onChange={(e) => {
                        setProbeUnitId(e.target.value);
                        loadProbeUnit(e.target.value);
                      }}
                    >
                      {sortedUnits.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Modo de eleição da sonda
                    <select
                      value={probeForm.probe_mode}
                      onChange={(e) => setProbeForm({ ...probeForm, probe_mode: e.target.value })}
                    >
                      <option value="AUTO">Automático (Failover entre PCs online)</option>
                      <option value="PINNED">Estação preferencial (com failover)</option>
                    </select>
                  </label>

                  <label>
                    Estação preferencial
                    <select
                      value={probeForm.preferred_machine_id}
                      onChange={(e) => setProbeForm({ ...probeForm, preferred_machine_id: e.target.value })}
                      disabled={probeForm.probe_mode !== 'PINNED'}
                    >
                      <option value="">Automática</option>
                      {sortByLabel(probeDetail?.candidates || [], (c) => c.hostname).map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.hostname} ({c.ip_address} · {c.health_status})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Sub-rede padrão /24 (opcional)
                    <input
                      placeholder="Ex.: 10.200.33.0/24"
                      value={probeForm.subnet_cidr}
                      onChange={(e) => setProbeForm({ ...probeForm, subnet_cidr: e.target.value })}
                    />
                  </label>

                  <label>
                    Community SNMP padrão (AES-256-GCM)
                    <input
                      type="password"
                      placeholder={
                        probeDetail?.settings?.has_default_snmp_community
                          ? '(configurada — vazio mantém atual)'
                          : 'public'
                      }
                      value={probeForm.default_snmp_community}
                      onChange={(e) =>
                        setProbeForm({ ...probeForm, default_snmp_community: e.target.value })
                      }
                    />
                  </label>
                </FormGrid>

                {probeDetail && (
                  <InlineBanner $err={!probeDetail.elected_machine}>
                    {probeDetail.elected_machine ? (
                      <>
                        <strong>Sonda ativa agora:</strong> {probeDetail.elected_machine.hostname} (
                        {probeDetail.elected_machine.ip_address}) · {probeDetail.online_candidates}{' '}
                        estação(ões) online disponível(is) para failover.
                      </>
                    ) : (
                      'Nenhuma estação ONLINE nesta unidade no momento.'
                    )}
                  </InlineBanner>
                )}
              </div>
              <div className="m-foot">
                <ActionBtn type="button" onClick={() => setProbeModalOpen(false)}>
                  Fechar
                </ActionBtn>
                <ActionBtn type="submit" $primary disabled={probeSaving}>
                  {probeSaving ? 'Salvando...' : 'Salvar configuração'}
                </ActionBtn>
              </div>
            </form>
          </ModalCard>
        </ModalBackdrop>
      )}
    </Wrap>
  );
}
