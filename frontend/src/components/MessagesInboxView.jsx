import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { rmmApi } from '../services/api';
import { copyTextToClipboard } from '../utils/clipboard';
import { fixTextEncoding, theme } from '../styles/theme';
import {
  MESSAGE_ACCENT,
  OPERATIONAL_VISUALS,
  deriveMachineOperationalState,
  formatCompactDuration,
} from '../utils/machineState';
import {
  NO_NEIGHBORHOOD_KEY,
  formatNeighborhoodLabel,
  getUnitNeighborhoodKey,
  resolveUnitNeighborhood,
} from './UnitNeighborhoodPicker';
import {
  IconActivity,
  IconAlertTriangle,
  IconCheck,
  IconCheckCircle,
  IconCheckDouble,
  IconChevronLeft,
  IconClock,
  IconClose,
  IconCopy,
  IconMap,
  IconMessage,
  IconPanelRight,
  IconPlus,
  IconPrinter,
  IconRefresh,
  IconSearch,
  IconSend,
  IconSparkles,
  IconVolume2,
  IconVolumeX,
  IconWifi,
} from './Icons';

const QUICK_REPLIES = [
  {
    id: 'checking',
    label: 'Verificando agora',
    text: 'Olá! Já estamos verificando sua estação agora. Assim que concluir, aviso por aqui.',
  },
  {
    id: 'spooler',
    label: 'Spooler reiniciado',
    text: 'Reiniciamos o serviço de impressão da sua estação. Pode testar imprimir novamente?',
  },
  {
    id: 'cache',
    label: 'Temporários limpos',
    text: 'Executamos a limpeza de arquivos temporários da estação. O desempenho melhorou?',
  },
  {
    id: 'closing',
    label: 'Encerramento',
    text: 'Atendimento concluído por aqui. Caso volte a ocorrer, pode chamar novamente neste canal.',
  },
];

const QUICK_ACTIONS = [
  {
    code: 'SYNC_TELEMETRY_NOW',
    label: 'Coletar telemetria',
    Icon: IconActivity,
  },
  {
    code: 'RESTART_SPOOLER',
    label: 'Reiniciar spooler',
    Icon: IconPrinter,
  },
  {
    code: 'COLLECT_NETWORK_DIAG',
    label: 'Diagnóstico de rede',
    Icon: IconWifi,
  },
  {
    code: 'CLEAR_TEMP_CACHE',
    label: 'Limpar temporários',
    Icon: IconSparkles,
  },
];

function normalizeSearch(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function playInboxChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [587.33, 880];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.24);
    });
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 500);
  } catch {
    // Web Audio indisponível ou bloqueado pelo navegador
  }
}

function formatRelativeTime(isoString, nowMs) {
  if (!isoString) return '';
  const ts = Date.parse(isoString);
  if (!Number.isFinite(ts)) return '';
  const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
  if (diffSec < 60) return 'agora';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m`;
  const d = new Date(ts);
  const now = new Date(nowMs);
  if (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  ) {
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

function formatDateDivider(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '';
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const sameDay = (a, b) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();
  if (sameDay(d, today)) return 'Hoje';
  if (sameDay(d, yesterday)) return 'Ontem';
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function cleanAgentVersion(raw) {
  const m = String(raw || '').match(/(\d+\.\d+(?:\.\d+)?)/);
  return m ? `v${m[1]}` : raw ? `v${raw}` : '—';
}

/* ======================== STYLED LAYOUT ======================== */

const InboxShell = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  display: flex;
  background: ${({ theme }) => theme.colors.bgCanvas};
  color: ${({ theme }) => theme.colors.textPrimary};
  overflow: hidden;
  min-height: 0;
  min-width: 0;
`;

/* --- COLUNA 1: FILA DE CONVERSAS --- */

const QueueColumn = styled.aside`
  width: 344px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.bgSurface};
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  min-height: 0;

  @media (max-width: 1360px) {
    width: 300px;
  }

  @media (max-width: 899px) {
    width: 100%;
    border-right: none;
    display: ${({ $mobileHidden }) => ($mobileHidden ? 'none' : 'flex')};
  }
`;

const QueueHeader = styled.div`
  padding: 14px 16px 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;

  @media (max-height: 700px) {
    padding: 10px 12px;
    gap: 7px;
  }
`;

const QueueTitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  .q-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  h1 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .q-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`;

const SmallIconBtn = styled.button`
  height: 28px;
  min-width: 28px;
  padding: ${({ $iconOnly }) => ($iconOnly ? '0' : '0 9px')};
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $primary, $active, theme }) =>
      $primary
        ? theme.colors.brandPrimary
        : $active
          ? 'rgba(15, 118, 110, 0.35)'
          : theme.colors.borderSubtle};
  background: ${({ $primary, $active, theme }) =>
    $primary
      ? theme.colors.brandPrimary
      : $active
        ? '#F0FDFA'
        : theme.colors.bgSurface};
  color: ${({ $primary, $active, theme }) =>
    $primary ? '#FFFFFF' : $active ? MESSAGE_ACCENT : theme.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;

  &:hover:not(:disabled) {
    background: ${({ $primary, theme }) =>
      $primary ? theme.colors.brandPrimaryHover : theme.colors.bgSurfaceHover};
    color: ${({ $primary, theme }) => ($primary ? '#FFFFFF' : theme.colors.textPrimary)};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const FilterTabRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 3px;
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.sm};
`;

const FilterTabBtn = styled.button`
  height: 26px;
  border: none;
  border-radius: 4px;
  background: ${({ $active, theme }) => ($active ? theme.colors.bgSurface : 'transparent')};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.textPrimary : theme.colors.textSecondary};
  box-shadow: ${({ $active, theme }) => ($active ? theme.shadows.sm : 'none')};
  font-size: 0.72rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;

  .cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 999px;
    background: ${({ $highlight }) =>
      $highlight ? 'rgba(15, 118, 110, 0.13)' : 'rgba(30, 36, 32, 0.06)'};
    color: ${({ $highlight, theme }) => ($highlight ? MESSAGE_ACCENT : theme.colors.textSecondary)};
  }
`;

const SearchWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  svg {
    position: absolute;
    left: 10px;
    color: ${({ theme }) => theme.colors.textMuted};
    pointer-events: none;
  }

  input {
    width: 100%;
    height: 32px;
    padding: 0 28px 0 30px;
    border-radius: ${({ theme }) => theme.radius.sm};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.78rem;
    outline: none;

    &:focus {
      background: ${({ theme }) => theme.colors.bgSurface};
      border-color: ${({ theme }) => theme.colors.brandPrimary};
    }

    &::placeholder {
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }

  .clear-btn {
    position: absolute;
    right: 6px;
    width: 20px;
    height: 20px;
    border: none;
    background: transparent;
    color: ${({ theme }) => theme.colors.textMuted};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
      background: ${({ theme }) => theme.colors.bgSurfaceHover};
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }
`;

const SelectFiltersRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;

  select {
    width: 100%;
    min-width: 0;
    height: 28px;
    padding: 0 8px;
    border-radius: ${({ theme }) => theme.radius.sm};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.72rem;
    font-weight: 500;
    outline: none;

    &:focus {
      border-color: ${({ theme }) => theme.colors.brandPrimary};
    }
  }
`;

const SortStrip = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.textMuted};

  button {
    border: none;
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.7rem;
    font-weight: 600;
    cursor: pointer;
    padding: 2px 4px;
    border-radius: 4px;

    &:hover {
      background: ${({ theme }) => theme.colors.bgSurfaceHover};
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }
`;

const ConversationList = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(30, 36, 32, 0.14);
    border-radius: 999px;
  }
`;

const ConversationCard = styled.button`
  width: 100%;
  text-align: left;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-left: 3px solid
    ${({ $pending, $selected, theme }) =>
      $pending
        ? MESSAGE_ACCENT
        : $selected
          ? theme.colors.brandPrimary
          : 'transparent'};
  background: ${({ $selected, theme }) =>
    $selected ? theme.colors.brandPrimarySubtle : theme.colors.bgSurface};
  padding: 11px 14px 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
  transition: background 130ms ease;

  &:hover {
    background: ${({ $selected, theme }) =>
      $selected ? theme.colors.brandPrimarySubtle : theme.colors.bgSurfaceHover};
  }

  .c-row-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .c-host-wrap {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .c-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({ $statusColor }) => $statusColor || '#2D6A4F'};
  }

  .c-host {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .c-time-wrap {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  .c-time {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.67rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .c-badge {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${MESSAGE_ACCENT};
    color: #ffffff;
  }

  .c-meta {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    strong {
      color: ${({ theme }) => theme.colors.textPrimary};
      font-weight: 600;
    }
  }

  .c-preview {
    font-size: 0.75rem;
    color: ${({ $pending, theme }) =>
      $pending ? theme.colors.textPrimary : theme.colors.textSecondary};
    font-weight: ${({ $pending }) => ($pending ? 500 : 400)};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const QueueEmpty = styled.div`
  padding: 36px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.textSecondary};

  strong {
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.86rem;
  }

  p {
    margin: 0;
    font-size: 0.76rem;
    line-height: 1.45;
    max-width: 240px;
  }
`;

/* --- COLUNA 2: THREAD DE ATENDIMENTO --- */

const ThreadColumn = styled.section`
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.bgCanvas};

  @media (max-width: 899px) {
    width: 100%;
    display: ${({ $mobileHidden }) => ($mobileHidden ? 'none' : 'flex')};
  }
`;

const MobileBackBtn = styled.button`
  display: none;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding: 0 9px 0 6px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;

  @media (max-width: 899px) {
    display: inline-flex;
  }
`;

const ThreadHeader = styled.header`
  min-height: 60px;
  padding: 10px 20px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;

  @media (max-width: 639px) {
    padding: 8px 12px;
    gap: 8px;
    min-height: 54px;
  }

  .th-left {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    flex: 1;
  }

  .th-id {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .th-title-row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    flex-wrap: wrap;
  }

  .th-host {
    margin: 0;
    font-size: 0.98rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    letter-spacing: -0.015em;
  }

  .th-sender-pill {
    display: inline-flex;
    align-items: center;
    padding: 1px 8px;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .th-sub {
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .th-mono {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .th-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  @media (max-width: 639px) {
    .th-host {
      font-size: 0.88rem;
    }
    .th-mono,
    .th-hide-sm {
      display: none;
    }
  }
`;

const OfflineNoticeBar = styled.div`
  padding: 8px 20px;
  background: #fffbeb;
  border-bottom: 1px solid rgba(180, 83, 9, 0.22);
  color: #92400e;
  font-size: 0.75rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

const MessageStream = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(30, 36, 32, 0.14);
    border-radius: 999px;
  }
`;

const DateDivider = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 6px 0 4px;

  span {
    padding: 2px 10px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.06);
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.68rem;
    font-weight: 600;
  }
`;

const BubbleRow = styled.div`
  display: flex;
  justify-content: ${({ $fromTi }) => ($fromTi ? 'flex-end' : 'flex-start')};
`;

const Bubble = styled.div`
  max-width: min(74%, 560px);
  padding: 9px 13px;
  border-radius: ${({ $fromTi }) => ($fromTi ? '12px 12px 3px 12px' : '12px 12px 12px 3px')};
  background: ${({ $fromTi, theme }) =>
    $fromTi ? theme.colors.brandPrimary : theme.colors.bgSurface};
  color: ${({ $fromTi, theme }) => ($fromTi ? '#FFFFFF' : theme.colors.textPrimary)};
  border: 1px solid
    ${({ $fromTi, theme }) => ($fromTi ? 'transparent' : theme.colors.borderSubtle)};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  display: flex;
  flex-direction: column;
  gap: 4px;
  word-break: break-word;

  .b-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-size: 0.69rem;
    opacity: ${({ $fromTi }) => ($fromTi ? 0.88 : 1)};
  }

  .b-sender {
    font-weight: 700;
    color: ${({ $fromTi, theme }) => ($fromTi ? '#FFFFFF' : theme.colors.textPrimary)};
  }

  .b-time {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    color: ${({ $fromTi, theme }) =>
      $fromTi ? 'rgba(255,255,255,0.82)' : theme.colors.textMuted};
  }

  .b-text {
    font-size: 0.83rem;
    line-height: 1.45;
    white-space: pre-wrap;
  }

  .b-delivery {
    margin-top: 2px;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    font-size: 0.65rem;
    color: rgba(255, 255, 255, 0.84);
  }
`;

const ComposerSection = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  padding: 10px 18px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;

  @media (max-height: 700px) {
    padding: 8px 14px 10px;
    gap: 6px;
  }

  @media (max-width: 639px) {
    padding: 8px 12px 10px;
  }
`;

const QuickRepliesRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding-bottom: 1px;

  &::-webkit-scrollbar {
    display: none;
  }

  .qr-label {
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-right: 2px;
    white-space: nowrap;
    flex-shrink: 0;
  }
`;

const QuickReplyChip = styled.button`
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 130ms ease, color 130ms ease, border-color 130ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.brandPrimarySubtle};
    border-color: rgba(45, 106, 79, 0.35);
    color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

const ComposerForm = styled.form`
  display: flex;
  align-items: flex-end;
  gap: 10px;

  .textarea-box {
    flex: 1;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  textarea {
    width: 100%;
    min-height: 44px;
    max-height: 112px;
    resize: none;
    padding: 10px 54px 10px 12px;
    border-radius: ${({ theme }) => theme.radius.md};
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.83rem;
    line-height: 1.4;
    outline: none;

    &:focus {
      background: ${({ theme }) => theme.colors.bgSurface};
      border-color: ${({ theme }) => theme.colors.brandPrimary};
    }
  }

  .char-count {
    position: absolute;
    right: 10px;
    bottom: 8px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.65rem;
    color: ${({ theme }) => theme.colors.textMuted};
    pointer-events: none;
  }

  .send-btn {
    height: 44px;
    padding: 0 16px;
    border-radius: ${({ theme }) => theme.radius.md};
    border: none;
    background: ${({ theme }) => theme.colors.brandPrimary};
    color: #ffffff;
    font-size: 0.8rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 140ms ease;

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.brandPrimaryHover};
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
`;

const ReadOnlyBanner = styled.div`
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const EmptyThreadStage = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  text-align: center;
  gap: 10px;
  color: ${({ theme }) => theme.colors.textSecondary};

  .et-icon {
    width: 46px;
    height: 46px;
    border-radius: 12px;
    background: ${({ theme }) => theme.colors.bgSurface};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    color: ${MESSAGE_ACCENT};
    display: flex;
    align-items: center;
    justify-content: center;
  }

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  p {
    margin: 0;
    font-size: 0.8rem;
    max-width: 340px;
    line-height: 1.5;
  }
`;

/* --- COLUNA 3: CONTEXTO DA ESTAÇÃO --- */

const ContextOverlayBackdrop = styled.div`
  display: none;

  @media (max-width: 1339px) {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 24;
    background: rgba(15, 23, 42, 0.22);
  }
`;

const ContextColumn = styled.aside`
  width: 292px;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.bgSurface};
  border-left: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 16px 20px;
  gap: 14px;

  .ctx-overlay-head {
    display: none;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 10px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    font-size: 0.8rem;
    font-weight: 700;
  }

  @media (max-width: 1339px) {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(312px, 90vw);
    z-index: 25;
    box-shadow: -8px 0 28px rgba(15, 23, 42, 0.16);

    .ctx-overlay-head {
      display: flex;
    }
  }

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(30, 36, 32, 0.14);
    border-radius: 999px;
  }
`;

const ContextBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .cb-title {
    font-size: 0.69rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const StatusPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  color: ${({ $color }) => $color};
  background: ${({ $bg }) => $bg};
  width: fit-content;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 7px;

  .m-tile {
    padding: 8px 10px;
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .m-lbl {
    font-size: 0.66rem;
    color: ${({ theme }) => theme.colors.textMuted};
    font-weight: 600;
  }

  .m-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.86rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.75rem;

  .lbl {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.73rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
`;

const QuickActionBtn = styled.button`
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
  transition: background 130ms ease, border-color 130ms ease;

  .qa-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.colors.brandPrimary};
    span {
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }

  .qa-state {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.66rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const ActionFeedbackCard = styled.div`
  padding: 9px 10px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  font-size: 0.72rem;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textPrimary};

  .af-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 700;
    margin-bottom: 3px;
  }

  .af-body {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.68rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    white-space: pre-wrap;
    max-height: 110px;
    overflow-y: auto;
  }
`;

/* --- MODAL NOVA CONVERSA --- */

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(18, 24, 21, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const ModalCard = styled.div`
  width: 100%;
  max-width: 520px;
  max-height: 78vh;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .m-head {
    padding: 14px 18px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;

    h3 {
      margin: 0;
      font-size: 0.94rem;
      font-weight: 700;
    }
  }

  .m-search {
    padding: 12px 18px 8px;
  }

  .m-list {
    flex: 1;
    overflow-y: auto;
    padding: 4px 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;

const PickerRow = styled.button`
  width: 100%;
  text-align: left;
  border: 1px solid transparent;
  background: transparent;
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 9px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    border-color: ${({ theme }) => theme.colors.borderSubtle};
  }

  .pr-left {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .pr-host {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .pr-meta {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .pr-right {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textMuted};
    flex-shrink: 0;
  }
`;

/* ======================== COMPONENT ======================== */

export default function MessagesInboxView({
  token,
  currentUser,
  units = [],
  allMachines = [],
  alerts = [],
  nowTimestamp = Date.now(),
  targetMachineRequest = null,
  latestMessageEvent = null,
  latestAckEvent = null,
  latestDeliveredEvent = null,
  latestTaskEvent = null,
  onOpenMachineInMap,
  onRefreshUnits,
}) {
  const canOperate = currentUser?.role === 'TECH_N1' || currentUser?.role === 'ADMIN_N2';

  const [conversations, setConversations] = useState([]);
  const [summary, setSummary] = useState({
    total_conversations: 0,
    pending_conversations: 0,
    pending_messages: 0,
    answered_conversations: 0,
  });
  const [loadingInbox, setLoadingInbox] = useState(true);

  const [statusFilter, setStatusFilter] = useState('ALL'); // ALL | PENDING | ANSWERED
  const [neighborhoodFilter, setNeighborhoodFilter] = useState('ALL');
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [sortMode, setSortMode] = useState('RECENT'); // RECENT | OLDEST_PENDING
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedMachineId, setSelectedMachineId] = useState(null);
  const [threadMessages, setThreadMessages] = useState([]);
  const [loadingThread, setLoadingThread] = useState(false);

  const [draftText, setDraftText] = useState('');
  const [sending, setSending] = useState(false);
  const [acking, setAcking] = useState(false);
  const [sendError, setSendError] = useState('');

  const [showContext, setShowContext] = useState(() => {
    try {
      return typeof window !== 'undefined' ? window.innerWidth >= 1340 : true;
    } catch {
      return true;
    }
  });
  const [mobileShowThread, setMobileShowThread] = useState(() => Boolean(targetMachineRequest?.machineId));
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return window.localStorage.getItem('rmm.inboxSound') === '1';
    } catch {
      return false;
    }
  });
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [newChatSearch, setNewChatSearch] = useState('');
  const [copiedIp, setCopiedIp] = useState(false);

  const [runningTaskCode, setRunningTaskCode] = useState(null);
  const [lastTaskFeedback, setLastTaskFeedback] = useState(null);

  const streamRef = useRef(null);
  const composerRef = useRef(null);
  const initialFilterPickedRef = useRef(false);
  const lastAutoAckKeyRef = useRef('');
  const onRefreshUnitsRef = useRef(onRefreshUnits);
  onRefreshUnitsRef.current = onRefreshUnits;
  const selectedMachineIdRef = useRef(selectedMachineId);
  selectedMachineIdRef.current = selectedMachineId;
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  // Persistência do toggle de som
  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('rmm.inboxSound', next ? '1' : '0');
      } catch {
        // ignore
      }
      if (next) playInboxChime();
      return next;
    });
  };

  // Carrega a fila completa de conversas da rede (com busca opcional no servidor para histórico completo)
  const fetchInbox = useCallback(
    async ({ qOverride } = {}) => {
      if (!token) return;
      try {
        const res = await rmmApi.getMessagesInbox(token, {
          sort: sortMode,
          q: qOverride !== undefined ? qOverride : searchQuery.trim() || undefined,
          limit: 200,
        });
        const list = Array.isArray(res?.conversations) ? res.conversations : [];
        setConversations(list);
        if (res?.summary) {
          setSummary(res.summary);
        }
        if (!initialFilterPickedRef.current) {
          initialFilterPickedRef.current = true;
          if (!selectedMachineIdRef.current && list.length > 0) {
            setSelectedMachineId(Number(list[0].machine_id));
          }
        }
      } catch {
        // Mantém último estado conhecido em caso de falha transitória
      } finally {
        setLoadingInbox(false);
      }
    },
    [token, sortMode, searchQuery]
  );

  // Carga inicial e quando muda ordenação ou busca (com debounce leve)
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchInbox();
    }, searchQuery ? 180 : 0);
    return () => clearTimeout(timer);
  }, [fetchInbox, searchQuery]);

  // Navegação externa (ex.: Rede -> Chat (N))
  useEffect(() => {
    if (!targetMachineRequest?.machineId) return;
    const targetId = Number(targetMachineRequest.machineId);
    setSelectedMachineId(targetId);
    setMobileShowThread(true);
    setStatusFilter('ALL');
    setNeighborhoodFilter('ALL');
    setUnitFilter('ALL');
    setSearchQuery('');
  }, [targetMachineRequest]);

  // Carrega histórico da conversa selecionada
  const loadThread = useCallback(
    async (machineId) => {
      if (!token || !machineId) {
        setThreadMessages([]);
        return;
      }
      setLoadingThread(true);
      setSendError('');
      try {
        const res = await rmmApi.getMachineMessages(token, machineId);
        if (Number(selectedMachineIdRef.current) === Number(machineId)) {
          setThreadMessages(Array.isArray(res?.messages) ? res.messages : []);
        }
      } catch {
        if (Number(selectedMachineIdRef.current) === Number(machineId)) {
          setThreadMessages([]);
        }
      } finally {
        if (Number(selectedMachineIdRef.current) === Number(machineId)) {
          setLoadingThread(false);
        }
      }
    },
    [token]
  );

  useEffect(() => {
    setLastTaskFeedback(null);
    setSendError('');
    if (selectedMachineId) {
      loadThread(selectedMachineId);
    } else {
      setThreadMessages([]);
    }
  }, [selectedMachineId, loadThread]);

  // Auto-scroll para última mensagem
  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.scrollTop = streamRef.current.scrollHeight;
    }
  }, [threadMessages.length, selectedMachineId]);

  // Sincronização em tempo real: nova mensagem (agent:message)
  useEffect(() => {
    const msg = latestMessageEvent?.event;
    if (!msg || !msg.machine_id) return;
    const mid = Number(msg.machine_id);

    if (msg.direction === 'CLIENT_TO_SERVER' && soundEnabledRef.current) {
      playInboxChime();
    }

    if (Number(selectedMachineIdRef.current) === mid) {
      setThreadMessages((prev) => {
        if (msg.id !== undefined && prev.some((m) => Number(m.id) === Number(msg.id))) {
          return prev;
        }
        return [...prev, msg];
      });
    }

    // Atualiza fila localmente e revalida com o servidor para manter resumo exato
    fetchInbox();
  }, [latestMessageEvent, fetchInbox]);

  // Sincronização em tempo real: reconhecimento/leitura (agent:messages_ack)
  useEffect(() => {
    const ack = latestAckEvent?.event;
    if (!ack || !ack.machine_id) return;
    const mid = Number(ack.machine_id);

    setConversations((prev) =>
      prev.map((c) =>
        Number(c.machine_id) === mid
          ? { ...c, pending_messages_count: 0, oldest_pending_at: null }
          : c
      )
    );
    fetchInbox();
  }, [latestAckEvent, fetchInbox]);

  // Sincronização em tempo real: confirmação de entrega no agente Windows (agent:messages_delivered)
  useEffect(() => {
    const delivered = latestDeliveredEvent?.event;
    if (!delivered || !delivered.machine_id || !Array.isArray(delivered.message_ids)) return;
    const mid = Number(delivered.machine_id);
    const idSet = new Set(delivered.message_ids.map((x) => Number(x)));

    if (Number(selectedMachineIdRef.current) === mid) {
      setThreadMessages((prev) =>
        prev.map((m) => (idSet.has(Number(m.id)) ? { ...m, delivered_to_agent: 1 } : m))
      );
    }

    setConversations((prev) =>
      prev.map((c) => {
        if (Number(c.machine_id) !== mid || !c.last_message) return c;
        if (!idSet.has(Number(c.last_message.id))) return c;
        return {
          ...c,
          last_message: { ...c.last_message, delivered_to_agent: 1 },
        };
      })
    );
  }, [latestDeliveredEvent]);

  // Atualização em tempo real do retorno de tarefa rápida executada na coluna de contexto
  useEffect(() => {
    const updatedTask = latestTaskEvent?.event;
    if (!updatedTask || !updatedTask.machine_id) return;
    if (Number(updatedTask.machine_id) !== Number(selectedMachineIdRef.current)) return;
    setLastTaskFeedback((prev) => {
      if (!prev || (prev.taskId && prev.taskId !== updatedTask.task_id)) return prev;
      return {
        ...prev,
        status: updatedTask.status || prev.status,
        summary: fixTextEncoding(
          updatedTask.output_summary ||
            (updatedTask.status === 'COMPLETED'
              ? 'Ação concluída no agente.'
              : 'Execução atualizada.')
        ),
      };
    });
  }, [latestTaskEvent]);

  // Map rápido de máquinas vivas (telemetria em tempo real do App.jsx)
  const machineById = useMemo(() => {
    const map = new Map();
    for (const m of allMachines) {
      map.set(Number(m.id), m);
    }
    return map;
  }, [allMachines]);

  // Bairros disponíveis para filtro
  const neighborhoodOptions = useMemo(() => {
    const set = new Set();
    for (const u of units) {
      const key = getUnitNeighborhoodKey(u);
      if (key) set.add(key);
    }
    return Array.from(set).sort((a, b) => {
      if (a === NO_NEIGHBORHOOD_KEY) return 1;
      if (b === NO_NEIGHBORHOOD_KEY) return -1;
      return formatNeighborhoodLabel(a).localeCompare(formatNeighborhoodLabel(b), 'pt-BR');
    });
  }, [units]);

  // Unidades filtradas pelo bairro selecionado
  const unitOptions = useMemo(() => {
    return units
      .filter((u) => {
        if (neighborhoodFilter === 'ALL') return true;
        return getUnitNeighborhoodKey(u) === neighborhoodFilter;
      })
      .sort((a, b) => fixTextEncoding(a.name).localeCompare(fixTextEncoding(b.name), 'pt-BR'));
  }, [units, neighborhoodFilter]);

  // Lista enriquecida e filtrada na coluna esquerda
  const filteredConversations = useMemo(() => {
    const normQ = normalizeSearch(searchQuery.trim());
    const list = conversations
      .map((conv) => {
        const live = machineById.get(Number(conv.machine_id));
        if (!live) return conv;
        return {
          ...conv,
          hostname: live.hostname || conv.hostname,
          ip_address: live.ip_address || conv.ip_address,
          health_status: live.health_status || conv.health_status,
          last_seen_at: live.last_seen_at || conv.last_seen_at,
          idle_seconds: live.idle_seconds ?? conv.idle_seconds,
          cpu_usage_pct: live.cpu_usage_pct ?? conv.cpu_usage_pct,
          ram_usage_pct: live.ram_usage_pct ?? conv.ram_usage_pct,
          disk_usage_pct: live.disk_usage_pct ?? conv.disk_usage_pct,
          temperature_c: live.temperature_c ?? conv.temperature_c,
          spooler_running: live.spooler_running ?? conv.spooler_running,
          agent_version: live.agent_version || conv.agent_version,
        };
      })
      .filter((c) => {
        if (statusFilter === 'PENDING' && Number(c.pending_messages_count || 0) <= 0) return false;
        if (statusFilter === 'ANSWERED' && Number(c.pending_messages_count || 0) > 0) return false;
        if (neighborhoodFilter !== 'ALL') {
          const nKey = c.unit_neighborhood ? c.unit_neighborhood : NO_NEIGHBORHOOD_KEY;
          if (nKey !== neighborhoodFilter) return false;
        }
        if (unitFilter !== 'ALL' && Number(c.unit_id) !== Number(unitFilter)) return false;
        // O servidor já filtrou por histórico completo quando searchQuery está ativo;
        // mantemos matching local apenas se o usuário digitar antes do debounce voltar.
        if (normQ && conversations.length > 0) {
          return true;
        }
        return true;
      });
    return list;
  }, [conversations, machineById, statusFilter, neighborhoodFilter, unitFilter, searchQuery]);

  // Conversa selecionada (ou objeto sintético quando aberta via "+ Nova conversa" sem histórico ainda)
  const selectedConversation = useMemo(() => {
    if (!selectedMachineId) return null;
    const found = conversations.find((c) => Number(c.machine_id) === Number(selectedMachineId));
    const live = machineById.get(Number(selectedMachineId));
    if (found) {
      return live
        ? {
            ...found,
            hostname: live.hostname || found.hostname,
            ip_address: live.ip_address || found.ip_address,
            health_status: live.health_status || found.health_status,
            last_seen_at: live.last_seen_at || found.last_seen_at,
            idle_seconds: live.idle_seconds ?? found.idle_seconds,
            cpu_usage_pct: live.cpu_usage_pct ?? found.cpu_usage_pct,
            ram_usage_pct: live.ram_usage_pct ?? found.ram_usage_pct,
            disk_usage_pct: live.disk_usage_pct ?? found.disk_usage_pct,
            temperature_c: live.temperature_c ?? found.temperature_c,
            spooler_running: live.spooler_running ?? found.spooler_running,
            agent_version: live.agent_version || found.agent_version,
            unit_name: live.unit_name || found.unit_name,
            unit_neighborhood:
              live.unit_neighborhood !== undefined
                ? live.unit_neighborhood
                : found.unit_neighborhood,
            sector_name: live.sector_name || found.sector_name,
            sector_code: live.sector_code || found.sector_code,
          }
        : found;
    }
    if (!live) return null;
    const unitObj = units.find((u) => Number(u.id) === Number(live.unit_id));
    return {
      machine_id: Number(live.id),
      hostname: live.hostname,
      ip_address: live.ip_address,
      health_status: live.health_status,
      is_revoked: Number(live.is_revoked || 0),
      last_seen_at: live.last_seen_at || null,
      idle_seconds: Number(live.idle_seconds || 0),
      agent_version: live.agent_version || null,
      cpu_usage_pct: Number(live.cpu_usage_pct || 0),
      ram_usage_pct: Number(live.ram_usage_pct || 0),
      disk_usage_pct: Number(live.disk_usage_pct || 0),
      temperature_c: live.temperature_c ?? null,
      spooler_running: Number(live.spooler_running || 0),
      unit_id: Number(live.unit_id),
      unit_name: live.unit_name || unitObj?.name || 'Unidade',
      unit_code: live.unit_code || unitObj?.code || 'UNI',
      unit_neighborhood: resolveUnitNeighborhood(unitObj || { neighborhood: live.unit_neighborhood }),
      sector_id: Number(live.sector_id),
      sector_name: live.sector_name || 'Setor',
      sector_code: live.sector_code || 'SET',
      pending_messages_count: Number(live.pending_messages_count || 0),
      total_messages_count: 0,
      last_client_sender: null,
      last_message: null,
      last_activity_at: null,
    };
  }, [selectedMachineId, conversations, machineById, units]);

  const selectedMachineLive = selectedMachineId
    ? machineById.get(Number(selectedMachineId)) || selectedConversation
    : null;

  const selectedOpState = useMemo(
    () => (selectedMachineLive ? deriveMachineOperationalState(selectedMachineLive, nowTimestamp) : null),
    [selectedMachineLive, nowTimestamp]
  );

  const selectedMachineAlerts = useMemo(() => {
    if (!selectedMachineId) return [];
    return alerts.filter(
      (a) => Number(a.machine_id) === Number(selectedMachineId) && a.status === 'OPEN'
    );
  }, [alerts, selectedMachineId]);

  // Envio de resposta pela Inbox
  const handleSendReply = async (e) => {
    if (e) e.preventDefault();
    const clean = draftText.trim();
    if (!clean || !selectedMachineId || !canOperate || sending) return;
    setSending(true);
    setSendError('');
    try {
      const res = await rmmApi.sendMachineMessage(token, selectedMachineId, clean);
      setDraftText('');
      if (res?.message) {
        setThreadMessages((prev) =>
          prev.some((m) => Number(m.id) === Number(res.message.id)) ? prev : [...prev, res.message]
        );
      }
      await fetchInbox();
      if (onRefreshUnits) onRefreshUnits();
    } catch (err) {
      setSendError(err?.message || 'Falha ao enviar mensagem.');
    } finally {
      setSending(false);
    }
  };

  // Marcar conversa como atendida sem enviar nova mensagem
  const handleAckConversation = async () => {
    if (!selectedMachineId || !canOperate || acking) return;
    setAcking(true);
    setSendError('');
    try {
      await rmmApi.ackMachineMessages(token, selectedMachineId);
      setConversations((prev) =>
        prev.map((c) =>
          Number(c.machine_id) === Number(selectedMachineId)
            ? { ...c, pending_messages_count: 0, oldest_pending_at: null }
            : c
        )
      );
      await fetchInbox();
      if (onRefreshUnits) onRefreshUnits();
    } catch (err) {
      setSendError(err?.message || 'Não foi possível marcar a conversa como atendida.');
    } finally {
      setAcking(false);
    }
  };

  // Marca automaticamente como visualizada quando o operador abre e lê a conversa na tela
  const selectedPendingCount = Number(selectedConversation?.pending_messages_count || 0);
  const fetchInboxRef = useRef(fetchInbox);
  fetchInboxRef.current = fetchInbox;

  useEffect(() => {
    if (!token || !canOperate || !selectedMachineId || loadingThread) return undefined;
    if (selectedPendingCount <= 0) return undefined;
    const threadVisibleOnScreen =
      mobileShowThread || (typeof window !== 'undefined' && window.innerWidth >= 900);
    if (!threadVisibleOnScreen) return undefined;
    const ackKey = `${selectedMachineId}:${selectedPendingCount}:${threadMessages.length}`;
    if (lastAutoAckKeyRef.current === ackKey) return undefined;

    lastAutoAckKeyRef.current = ackKey;
    const targetId = Number(selectedMachineId);
    setConversations((prev) =>
      prev.map((c) =>
        Number(c.machine_id) === targetId
          ? { ...c, pending_messages_count: 0, oldest_pending_at: null }
          : c
      )
    );
    rmmApi
      .ackMachineMessages(token, targetId)
      .then(() => {
        if (fetchInboxRef.current) fetchInboxRef.current();
        if (onRefreshUnitsRef.current) onRefreshUnitsRef.current();
      })
      .catch(() => {
        lastAutoAckKeyRef.current = '';
      });
    return undefined;
  }, [
    token,
    canOperate,
    selectedMachineId,
    loadingThread,
    selectedPendingCount,
    mobileShowThread,
    threadMessages.length,
  ]);

  // Execução de ação rápida a partir da coluna de contexto
  const handleRunQuickAction = async (actionDef) => {
    if (!selectedMachineId || !canOperate || runningTaskCode) return;
    setRunningTaskCode(actionDef.code);
    setLastTaskFeedback({
      taskId: null,
      label: actionDef.label,
      status: 'DISPATCHED',
      summary: 'Enviando comando homologado para a estação...',
    });
    try {
      if (actionDef.code === 'SYNC_TELEMETRY_NOW') {
        const res = await rmmApi.refreshMachineTelemetryNow(token, selectedMachineId);
        setLastTaskFeedback({
          taskId: null,
          label: actionDef.label,
          status: res?.refreshed_live ? 'COMPLETED' : 'DISPATCHED',
          summary: fixTextEncoding(
            res?.message ||
              (res?.refreshed_live
                ? 'Telemetria atualizada em tempo real.'
                : 'Solicitação enfileirada para o próximo ciclo do agente.')
          ),
        });
      } else {
        const res = await rmmApi.dispatchAuthorizedTask(token, {
          machineId: selectedMachineId,
          taskCode: actionDef.code,
          parameters: {},
          reason: `Ação rápida via Central de Mensagens (${actionDef.label})`,
        });
        const task = res?.task || null;
        setLastTaskFeedback({
          taskId: task?.task_id || null,
          label: actionDef.label,
          status: task?.status || 'DISPATCHED',
          summary: fixTextEncoding(
            task?.output_summary ||
              res?.message ||
              'Comando na fila do agente Windows aguardando retorno.'
          ),
        });
      }
    } catch (err) {
      setLastTaskFeedback({
        taskId: null,
        label: actionDef.label,
        status: 'FAILED',
        summary: err?.message || 'Falha ao enviar ação remota.',
      });
    } finally {
      setRunningTaskCode(null);
    }
  };

  // Máquinas filtradas para modal "+ Nova conversa"
  const pickerMachines = useMemo(() => {
    const q = normalizeSearch(newChatSearch.trim());
    return allMachines
      .filter((m) => {
        if (!q) return true;
        const unitObj = units.find((u) => Number(u.id) === Number(m.unit_id));
        const hay = normalizeSearch(
          [
            m.hostname,
            m.ip_address,
            m.unit_name,
            m.sector_name,
            m.sector_code,
            unitObj?.neighborhood,
          ].join(' ')
        );
        return hay.includes(q);
      })
      .sort((a, b) => String(a.hostname || '').localeCompare(String(b.hostname || ''), 'pt-BR'));
  }, [allMachines, units, newChatSearch]);

  const handleCopyIp = async () => {
    const ip = selectedConversation?.ip_address;
    if (!ip) return;
    const ok = await copyTextToClipboard(ip);
    if (!ok) return;
    setCopiedIp(true);
    setTimeout(() => setCopiedIp(false), 1600);
  };

  const applyQuickReply = (text) => {
    setDraftText(text);
    setTimeout(() => {
      composerRef.current?.focus();
    }, 0);
  };

  // Agrupa mensagens por data para separadores limpos
  const timelineItems = useMemo(() => {
    const items = [];
    let lastDateKey = '';
    for (const m of threadMessages) {
      const dateLabel = formatDateDivider(m.created_at);
      if (dateLabel && dateLabel !== lastDateKey) {
        items.push({ type: 'date', key: `date-${m.id}-${dateLabel}`, label: dateLabel });
        lastDateKey = dateLabel;
      }
      items.push({ type: 'msg', key: `msg-${m.id}`, data: m });
    }
    return items;
  }, [threadMessages]);

  const hasInboxFilters =
    statusFilter !== 'ALL' ||
    neighborhoodFilter !== 'ALL' ||
    unitFilter !== 'ALL' ||
    Boolean(searchQuery.trim());

  const handleClearInboxFilters = () => {
    setStatusFilter('ALL');
    setNeighborhoodFilter('ALL');
    setUnitFilter('ALL');
    setSearchQuery('');
  };

  return (
    <InboxShell data-testid="messages-inbox-view">
      {/* COLUNA 1: FILA UNIFICADA DE CONVERSAS */}
      <QueueColumn $mobileHidden={mobileShowThread} aria-label="Fila de conversas da rede">
        <QueueHeader>
          <QueueTitleRow>
            <div className="q-title-wrap">
              <h1>Mensagens</h1>
            </div>
            <div className="q-actions">
              <SmallIconBtn
                type="button"
                $iconOnly
                $active={soundEnabled}
                onClick={toggleSound}
                title={soundEnabled ? 'Desativar alerta sonoro' : 'Ativar alerta sonoro discreto'}
                aria-label={soundEnabled ? 'Desativar alerta sonoro' : 'Ativar alerta sonoro'}
              >
                {soundEnabled ? <IconVolume2 size={14} /> : <IconVolumeX size={14} />}
              </SmallIconBtn>
              <SmallIconBtn
                type="button"
                $iconOnly
                onClick={() => fetchInbox()}
                title="Atualizar fila de mensagens"
                aria-label="Atualizar fila de mensagens"
              >
                <IconRefresh size={13} />
              </SmallIconBtn>
              {canOperate && (
                <SmallIconBtn
                  type="button"
                  $primary
                  onClick={() => {
                    setNewChatSearch('');
                    setNewChatOpen(true);
                  }}
                  title="Iniciar conversa proativa com qualquer estação"
                >
                  <IconPlus size={13} />
                  <span>Nova</span>
                </SmallIconBtn>
              )}
            </div>
          </QueueTitleRow>

          <FilterTabRow role="tablist" aria-label="Filtro de atendimento">
            <FilterTabBtn
              type="button"
              role="tab"
              aria-selected={statusFilter === 'ALL'}
              $active={statusFilter === 'ALL'}
              onClick={() => setStatusFilter('ALL')}
            >
              <span>Todas</span>
              <span className="cnt">{summary.total_conversations}</span>
            </FilterTabBtn>
            <FilterTabBtn
              type="button"
              role="tab"
              aria-selected={statusFilter === 'PENDING'}
              $active={statusFilter === 'PENDING'}
              $highlight={summary.pending_conversations > 0}
              onClick={() => setStatusFilter('PENDING')}
            >
              <span>Pendentes</span>
              <span className="cnt">{summary.pending_conversations}</span>
            </FilterTabBtn>
            <FilterTabBtn
              type="button"
              role="tab"
              aria-selected={statusFilter === 'ANSWERED'}
              $active={statusFilter === 'ANSWERED'}
              onClick={() => setStatusFilter('ANSWERED')}
            >
              <span>Atendidas</span>
              <span className="cnt">{summary.answered_conversations}</span>
            </FilterTabBtn>
          </FilterTabRow>

          <SearchWrap>
            <IconSearch size={13} />
            <input
              type="text"
              aria-label="Buscar conversa por estação, usuário, setor ou texto"
              placeholder="Buscar usuário, estação, setor ou texto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
              >
                <IconClose size={12} />
              </button>
            )}
          </SearchWrap>

          <SelectFiltersRow>
            <select
              aria-label="Filtrar conversas por bairro"
              value={neighborhoodFilter}
              onChange={(e) => {
                setNeighborhoodFilter(e.target.value);
                setUnitFilter('ALL');
              }}
            >
              <option value="ALL">Todos os bairros</option>
              {neighborhoodOptions.map((nk) => (
                <option key={nk} value={nk}>
                  {formatNeighborhoodLabel(nk)}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar conversas por unidade"
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
            >
              <option value="ALL">Todas as unidades</option>
              {unitOptions.map((u) => (
                <option key={u.id} value={u.id}>
                  {fixTextEncoding(u.name)}
                </option>
              ))}
            </select>
          </SelectFiltersRow>

          <SortStrip>
            <span>
              {summary.pending_messages > 0
                ? `${summary.pending_messages} mensagem(ns) aguardando`
                : 'Fila em dia'}
              {hasInboxFilters && (
                <>
                  {' · '}
                  <button
                    type="button"
                    onClick={handleClearInboxFilters}
                    style={{ textDecoration: 'underline', fontWeight: 600 }}
                  >
                    Limpar filtros
                  </button>
                </>
              )}
            </span>
            <button
              type="button"
              onClick={() =>
                setSortMode((prev) => (prev === 'RECENT' ? 'OLDEST_PENDING' : 'RECENT'))
              }
              title="Alternar ordenação da fila"
            >
              {sortMode === 'RECENT' ? 'Ordem: Recentes' : 'Ordem: Maior espera'}
            </button>
          </SortStrip>
        </QueueHeader>

        <ConversationList>
          {loadingInbox ? (
            <QueueEmpty>
              <strong>Carregando fila...</strong>
              <p>Buscando conversas em tempo real de todas as unidades.</p>
            </QueueEmpty>
          ) : filteredConversations.length === 0 ? (
            <QueueEmpty>
              <IconCheckCircle size={24} color={theme.colors.brandPrimary} />
              <strong>
                {statusFilter === 'PENDING'
                  ? 'Nenhuma mensagem pendente'
                  : 'Nenhuma conversa encontrada'}
              </strong>
              <p>
                {statusFilter === 'PENDING'
                  ? 'Todas as estações da rede já foram respondidas ou marcadas como atendidas.'
                  : 'Ajuste os filtros ou clique em "+ Nova" para iniciar um chat com qualquer estação.'}
              </p>
              {hasInboxFilters && (
                <SmallIconBtn type="button" onClick={handleClearInboxFilters}>
                  Limpar filtros
                </SmallIconBtn>
              )}
            </QueueEmpty>
          ) : (
            filteredConversations.map((c) => {
              const isSelected = Number(selectedMachineId) === Number(c.machine_id);
              const pending = Number(c.pending_messages_count || 0);
              const opState = deriveMachineOperationalState(c, nowTimestamp);
              const visual = opState.visual || OPERATIONAL_VISUALS.NORMAL;
              const lastMsg = c.last_message;
              const previewPrefix =
                lastMsg?.direction === 'SERVER_TO_CLIENT' ? 'TI: ' : '';
              const previewText = lastMsg?.message
                ? `${previewPrefix}${fixTextEncoding(lastMsg.message)}`
                : 'Sem mensagens registradas';

              return (
                <ConversationCard
                  key={c.machine_id}
                  type="button"
                  $selected={isSelected}
                  $pending={pending > 0}
                  $statusColor={visual.accent}
                  onClick={() => {
                    setSelectedMachineId(Number(c.machine_id));
                    setMobileShowThread(true);
                  }}
                  data-testid={`inbox-conv-${c.machine_id}`}
                >
                  <div className="c-row-top">
                    <span className="c-host-wrap">
                      <span className="c-dot" title={opState.statusLabel} />
                      <span className="c-host">{fixTextEncoding(c.hostname)}</span>
                    </span>
                    <span className="c-time-wrap">
                      <span className="c-time">
                        {formatRelativeTime(c.last_activity_at, nowTimestamp)}
                      </span>
                      {pending > 0 && <span className="c-badge">{pending}</span>}
                    </span>
                  </div>
                  <div className="c-meta">
                    {(() => {
                      const liveM = machineById.get(Number(c.machine_id));
                      const activeUser =
                        c.last_client_sender ||
                        (c.health_status !== 'OFFLINE'
                          ? c.logged_user || liveM?.logged_user
                          : null);
                      return activeUser ? (
                        <>
                          <strong>{fixTextEncoding(activeUser)}</strong>
                          <span>·</span>
                        </>
                      ) : null;
                    })()}
                    <span>
                      {fixTextEncoding(c.unit_name)} · {fixTextEncoding(c.sector_code || c.sector_name)}
                    </span>
                  </div>
                  <div className="c-preview">{previewText}</div>
                </ConversationCard>
              );
            })
          )}
        </ConversationList>
      </QueueColumn>

      {/* COLUNA 2: THREAD DE ATENDIMENTO EM TEMPO REAL */}
      <ThreadColumn $mobileHidden={!mobileShowThread} aria-label="Conversa selecionada">
        {!selectedConversation ? (
          <EmptyThreadStage>
            <div className="et-icon">
              <IconMessage size={22} />
            </div>
            <h2>Central Unificada de Atendimento</h2>
            <p>
              Selecione uma conversa na fila ao lado para responder em tempo real ou inicie um novo
              chamado direto com qualquer computador da rede de saúde.
            </p>
            {canOperate && (
              <SmallIconBtn
                type="button"
                $primary
                onClick={() => {
                  setNewChatSearch('');
                  setNewChatOpen(true);
                }}
              >
                <IconPlus size={14} />
                <span>Iniciar nova conversa</span>
              </SmallIconBtn>
            )}
          </EmptyThreadStage>
        ) : (
          <>
            <ThreadHeader>
              <div className="th-left">
                <MobileBackBtn
                  type="button"
                  data-inbox-mobile-back="true"
                  onClick={() => setMobileShowThread(false)}
                  aria-label="Voltar para a fila de conversas"
                >
                  <IconChevronLeft size={15} />
                  <span>Conversas</span>
                </MobileBackBtn>
                <div className="th-id">
                  <div className="th-title-row">
                    <h2 className="th-host">{fixTextEncoding(selectedConversation.hostname)}</h2>
                    {selectedConversation.last_client_sender && (
                      <span className="th-sender-pill">
                        {fixTextEncoding(selectedConversation.last_client_sender)}
                      </span>
                    )}
                    <span className="th-mono">{selectedConversation.ip_address}</span>
                  </div>
                  <div className="th-sub">
                    <span>
                      {selectedConversation.unit_neighborhood
                        ? `${fixTextEncoding(selectedConversation.unit_neighborhood)} · `
                        : ''}
                      {fixTextEncoding(selectedConversation.unit_name)} ·{' '}
                      {fixTextEncoding(selectedConversation.sector_name)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="th-actions">
                {canOperate && Number(selectedConversation.pending_messages_count || 0) > 0 && (
                  <SmallIconBtn
                    type="button"
                    $active
                    disabled={acking}
                    onClick={handleAckConversation}
                    title="Zera a pendência sem precisar enviar nova resposta"
                    data-testid="inbox-ack-btn"
                  >
                    <IconCheck size={13} />
                    <span className="th-hide-sm">{acking ? 'Salvando...' : 'Marcar atendida'}</span>
                  </SmallIconBtn>
                )}

                {selectedMachineLive && onOpenMachineInMap && (
                  <SmallIconBtn
                    type="button"
                    onClick={() => onOpenMachineInMap(selectedMachineLive)}
                    title="Abrir esta estação no Digital Twin 3D"
                    data-testid="inbox-open-map-btn"
                  >
                    <IconMap size={13} />
                    <span className="th-hide-sm">Mapa 3D</span>
                  </SmallIconBtn>
                )}

                <SmallIconBtn
                  type="button"
                  $iconOnly
                  $active={showContext}
                  onClick={() => setShowContext((v) => !v)}
                  title={showContext ? 'Ocultar painel de contexto' : 'Exibir painel de contexto'}
                  aria-label="Alternar painel de contexto da estação"
                >
                  <IconPanelRight size={14} />
                </SmallIconBtn>
              </div>
            </ThreadHeader>

            {selectedConversation.health_status === 'OFFLINE' && (
              <OfflineNoticeBar role="status">
                <IconAlertTriangle size={14} />
                <span>
                  Estação offline no momento — sua mensagem ficará na fila e aparecerá na tela do
                  usuário assim que o computador reconectar.
                </span>
              </OfflineNoticeBar>
            )}

            <MessageStream ref={streamRef} data-testid="inbox-message-stream">
              {loadingThread ? (
                <QueueEmpty>
                  <strong>Carregando histórico...</strong>
                </QueueEmpty>
              ) : timelineItems.length === 0 ? (
                <QueueEmpty>
                  <IconMessage size={22} color={MESSAGE_ACCENT} />
                  <strong>Inicie o atendimento com {fixTextEncoding(selectedConversation.hostname)}</strong>
                  <p>
                    Envie uma mensagem abaixo para abrir o balão de chat diretamente na área de
                    trabalho do usuário conectado.
                  </p>
                </QueueEmpty>
              ) : (
                timelineItems.map((item) => {
                  if (item.type === 'date') {
                    return (
                      <DateDivider key={item.key}>
                        <span>{item.label}</span>
                      </DateDivider>
                    );
                  }
                  const m = item.data;
                  const fromTi = m.direction === 'SERVER_TO_CLIENT';
                  const timeStr = m.created_at
                    ? new Date(m.created_at).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : '';
                  const delivered = Number(m.delivered_to_agent) === 1;
                  return (
                    <BubbleRow key={item.key} $fromTi={fromTi}>
                      <Bubble $fromTi={fromTi}>
                        <div className="b-head">
                          <span className="b-sender">{fixTextEncoding(m.sender)}</span>
                          {timeStr && <span className="b-time">{timeStr}</span>}
                        </div>
                        <div className="b-text">{fixTextEncoding(m.message)}</div>
                        {fromTi && (
                          <div
                            className="b-delivery"
                            data-delivery-state={delivered ? 'delivered' : 'queued'}
                          >
                            {delivered ? (
                              <>
                                <IconCheckDouble size={12} />
                                <span>Entregue no PC</span>
                              </>
                            ) : (
                              <>
                                <IconClock size={11} />
                                <span>Na fila do agente</span>
                              </>
                            )}
                          </div>
                        )}
                      </Bubble>
                    </BubbleRow>
                  );
                })
              )}
            </MessageStream>

            <ComposerSection>
              {canOperate ? (
                <>
                  <QuickRepliesRow aria-label="Respostas rápidas homologadas">
                    <span className="qr-label">Respostas rápidas:</span>
                    {QUICK_REPLIES.map((qr) => (
                      <QuickReplyChip
                        key={qr.id}
                        type="button"
                        onClick={() => applyQuickReply(qr.text)}
                      >
                        {qr.label}
                      </QuickReplyChip>
                    ))}
                  </QuickRepliesRow>

                  {sendError && (
                    <div
                      role="alert"
                      style={{
                        fontSize: '0.74rem',
                        color: theme.colors.status.CRITICAL,
                        fontWeight: 600,
                      }}
                    >
                      {sendError}
                    </div>
                  )}

                  <ComposerForm onSubmit={handleSendReply}>
                    <div className="textarea-box">
                      <textarea
                        ref={composerRef}
                        rows={2}
                        maxLength={500}
                        aria-label={`Responder para ${selectedConversation.hostname}`}
                        placeholder={`Responder para ${fixTextEncoding(selectedConversation.hostname)}...`}
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendReply();
                          }
                        }}
                      />
                      <span className="char-count">{draftText.length}/500</span>
                    </div>
                    <button
                      type="submit"
                      className="send-btn"
                      disabled={sending || !draftText.trim()}
                      data-testid="inbox-send-btn"
                    >
                      <IconSend size={14} />
                      <span>{sending ? 'Enviando...' : 'Enviar'}</span>
                    </button>
                  </ComposerForm>
                </>
              ) : (
                <ReadOnlyBanner data-testid="inbox-readonly-banner">
                  Modo somente leitura ({currentUser?.role === 'DEMO' ? 'Teste (Demo)' : currentUser?.role === 'VIEWER' ? 'Gestão' : currentUser?.role || 'Gestão'}): apenas Suporte N1 ou Admin
                  N2 pode responder mensagens ou marcar conversas como atendidas.
                </ReadOnlyBanner>
              )}
            </ComposerSection>
          </>
        )}
      </ThreadColumn>

      {/* COLUNA 3: CONTEXTO OPERACIONAL & AÇÕES RÁPIDAS */}
      {showContext && selectedConversation && selectedOpState && (
        <>
          <ContextOverlayBackdrop onClick={() => setShowContext(false)} aria-hidden="true" />
          <ContextColumn aria-label="Contexto técnico da estação">
            <div className="ctx-overlay-head">
              <span>Detalhes da estação</span>
              <SmallIconBtn
                type="button"
                $iconOnly
                onClick={() => setShowContext(false)}
                aria-label="Fechar detalhes da estação"
              >
                <IconClose size={14} />
              </SmallIconBtn>
            </div>
          <ContextBlock>
            <span className="cb-title">Estado operacional</span>
            <StatusPill
              $color={selectedOpState.visual?.text || theme.colors.textPrimary}
              $bg={selectedOpState.visual?.pillBg || 'rgba(30,36,32,0.08)'}
            >
              <span className="dot" />
              <span>{selectedOpState.statusLabel}</span>
            </StatusPill>

            <InfoRow>
              <span className="lbl">IPv4</span>
              <span className="val">
                {selectedConversation.ip_address || '—'}
                {selectedConversation.ip_address && (
                  <button
                    type="button"
                    onClick={handleCopyIp}
                    title="Copiar IPv4"
                    style={{
                      border: 'none',
                      background: 'transparent',
                      padding: 2,
                      cursor: 'pointer',
                      color: copiedIp ? theme.colors.brandPrimary : theme.colors.textMuted,
                      display: 'inline-flex',
                    }}
                  >
                    {copiedIp ? <IconCheck size={12} /> : <IconCopy size={12} />}
                  </button>
                )}
              </span>
            </InfoRow>

            <InfoRow>
              <span className="lbl">Agente</span>
              <span className="val">{cleanAgentVersion(selectedConversation.agent_version)}</span>
            </InfoRow>

            <InfoRow>
              <span className="lbl">Spooler</span>
              <span
                className="val"
                style={{
                  color: Number(selectedConversation.spooler_running)
                    ? theme.colors.status.NORMAL
                    : theme.colors.status.CRITICAL,
                }}
              >
                {Number(selectedConversation.spooler_running) ? 'Ativo' : 'Parado'}
              </span>
            </InfoRow>

            {selectedConversation.health_status === 'OFFLINE' && selectedConversation.last_seen_at && (
              <InfoRow>
                <span className="lbl">Desligado há</span>
                <span className="val">
                  {formatCompactDuration(
                    Math.max(
                      0,
                      Math.floor(
                        (nowTimestamp - Date.parse(selectedConversation.last_seen_at)) / 1000
                      )
                    )
                  )}
                </span>
              </InfoRow>
            )}
          </ContextBlock>

          <ContextBlock>
            <span className="cb-title">Telemetria ao vivo</span>
            <MetricsGrid>
              <div className="m-tile">
                <span className="m-lbl">CPU</span>
                <span className="m-val">
                  {Number(selectedConversation.cpu_usage_pct || 0).toFixed(0)}%
                </span>
              </div>
              <div className="m-tile">
                <span className="m-lbl">RAM</span>
                <span className="m-val">
                  {Number(selectedConversation.ram_usage_pct || 0).toFixed(0)}%
                </span>
              </div>
              <div className="m-tile">
                <span className="m-lbl">Disco C:</span>
                <span className="m-val">
                  {Number(selectedConversation.disk_usage_pct || 0).toFixed(0)}%
                </span>
              </div>
              <div className="m-tile">
                <span className="m-lbl">Temp.</span>
                <span className="m-val">
                  {selectedConversation.temperature_c !== null &&
                  selectedConversation.temperature_c !== undefined
                    ? `${Number(selectedConversation.temperature_c).toFixed(0)}°C`
                    : '—'}
                </span>
              </div>
            </MetricsGrid>
          </ContextBlock>

          {selectedMachineAlerts.length > 0 && (
            <ContextBlock>
              <span className="cb-title">Alertas abertos ({selectedMachineAlerts.length})</span>
              {selectedMachineAlerts.slice(0, 3).map((al) => (
                <div
                  key={al.id}
                  style={{
                    padding: '7px 9px',
                    borderRadius: theme.radius.sm,
                    background:
                      al.severity === 'CRITICAL'
                        ? theme.colors.statusBg.CRITICAL
                        : theme.colors.statusBg.WARNING,
                    color:
                      al.severity === 'CRITICAL'
                        ? theme.colors.status.CRITICAL
                        : theme.colors.status.WARNING,
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    lineHeight: 1.35,
                  }}
                >
                  {fixTextEncoding(al.message || al.title || al.alert_type)}
                </div>
              ))}
            </ContextBlock>
          )}

          {canOperate && (
            <ContextBlock>
              <span className="cb-title">Ações rápidas de suporte</span>
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.Icon;
                const isRunning = runningTaskCode === action.code;
                return (
                  <QuickActionBtn
                    key={action.code}
                    type="button"
                    disabled={Boolean(runningTaskCode)}
                    onClick={() => handleRunQuickAction(action)}
                    data-testid={`inbox-action-${action.code}`}
                  >
                    <span className="qa-left">
                      <Icon size={14} />
                      <span>{action.label}</span>
                    </span>
                    <span className="qa-state">{isRunning ? 'Enviando...' : 'Executar'}</span>
                  </QuickActionBtn>
                );
              })}

              {lastTaskFeedback && (
                <ActionFeedbackCard data-testid="inbox-action-feedback">
                  <div className="af-head">
                    <span>{lastTaskFeedback.label}</span>
                    <span
                      style={{
                        color:
                          lastTaskFeedback.status === 'COMPLETED'
                            ? theme.colors.status.NORMAL
                            : lastTaskFeedback.status === 'FAILED'
                              ? theme.colors.status.CRITICAL
                              : theme.colors.status.WARNING,
                      }}
                    >
                      {lastTaskFeedback.status === 'COMPLETED'
                        ? 'Concluído'
                        : lastTaskFeedback.status === 'FAILED'
                          ? 'Falha'
                          : 'Na fila'}
                    </span>
                  </div>
                  <div className="af-body">{lastTaskFeedback.summary}</div>
                </ActionFeedbackCard>
              )}
            </ContextBlock>
          )}
        </ContextColumn>
        </>
      )}

      {/* MODAL: INICIAR NOVA CONVERSA */}
      {newChatOpen && (
        <ModalBackdrop onClick={() => setNewChatOpen(false)}>
          <ModalCard
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Iniciar nova conversa com estação"
          >
            <div className="m-head">
              <h3>Iniciar nova conversa</h3>
              <SmallIconBtn
                type="button"
                $iconOnly
                onClick={() => setNewChatOpen(false)}
                aria-label="Fechar"
              >
                <IconClose size={14} />
              </SmallIconBtn>
            </div>
            <div className="m-search">
              <SearchWrap>
                <IconSearch size={13} />
                <input
                  type="text"
                  autoFocus
                  placeholder="Filtrar por hostname, IP, unidade ou setor..."
                  value={newChatSearch}
                  onChange={(e) => setNewChatSearch(e.target.value)}
                />
              </SearchWrap>
            </div>
            <div className="m-list">
              {pickerMachines.length === 0 ? (
                <QueueEmpty>
                  <strong>Nenhuma estação encontrada</strong>
                </QueueEmpty>
              ) : (
                pickerMachines.map((m) => (
                  <PickerRow
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSelectedMachineId(Number(m.id));
                      setMobileShowThread(true);
                      setNewChatOpen(false);
                      setTimeout(() => composerRef.current?.focus(), 60);
                    }}
                  >
                    <div className="pr-left">
                      <span className="pr-host">{fixTextEncoding(m.hostname)}</span>
                      <span className="pr-meta">
                        {fixTextEncoding(m.unit_name)} · {fixTextEncoding(m.sector_name)}
                      </span>
                    </div>
                    <span className="pr-right">{m.ip_address}</span>
                  </PickerRow>
                ))
              )}
            </div>
          </ModalCard>
        </ModalBackdrop>
      )}
    </InboxShell>
  );
}
