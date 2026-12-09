import React, { useEffect, useMemo, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import {
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconClose,
  IconMapPin,
  IconMessage,
  IconSearch,
} from './Icons';
import { MESSAGE_ACCENT, OPERATIONAL_VISUALS } from '../utils/machineState';

export const NO_NEIGHBORHOOD_KEY = '__NO_NEIGHBORHOOD__';

export const IPOJUCA_NEIGHBORHOOD_SUGGESTIONS = [
  'Ipojuca Centro',
  'Nossa Senhora do Ó',
  'Porto de Galinhas',
  'Camela',
  'Serrambi',
  'Maracaípe',
  'Rurópolis',
  'Muro Alto',
  'Cupe',
  'Engenho Maranhão',
  'Suape',
];

const UNIT_TYPE_SHORT = {
  USF: 'USF',
  POLICLINICA: 'Policlínica',
  CAPS: 'CAPS',
  UPA: 'UPA',
  HOSPITAL: 'Hospital',
  CEO: 'CEO',
  SEDE: 'Sede',
};

export function resolveUnitNeighborhood(unit) {
  return fixTextEncoding(String(unit?.neighborhood || '').trim());
}

export function getUnitNeighborhoodKey(unit) {
  const n = resolveUnitNeighborhood(unit);
  return n || NO_NEIGHBORHOOD_KEY;
}

export function formatNeighborhoodLabel(key) {
  return key === NO_NEIGHBORHOOD_KEY ? 'Sem bairro' : key;
}

function normalizeSearchText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

const popoverDropIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const PickerRoot = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`;

const TriggerBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 9px;
  max-width: min(410px, 100%);
  min-width: 140px;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ $open, $hasFilter, theme }) =>
      $open
        ? theme.colors.brandPrimary
        : $hasFilter
          ? 'rgba(45, 106, 79, 0.34)'
          : theme.colors.borderStrong};
  background: ${({ $open, theme }) =>
    $open ? theme.colors.bgSurfaceSubtle : theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.77rem;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    border-color: ${({ $open, theme }) =>
      $open ? theme.colors.brandPrimary : 'rgba(30, 36, 32, 0.28)'};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  .p-bairro {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.72rem;
    font-weight: ${({ $hasFilter }) => ($hasFilter ? 700 : 500)};
    color: ${({ $hasFilter, theme }) =>
      $hasFilter ? theme.colors.brandPrimary : theme.colors.textSecondary};
    max-width: 124px;
    min-width: 48px;
    flex-shrink: 0;

    svg {
      flex-shrink: 0;
    }

    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .p-sep {
    width: 1px;
    height: 14px;
    background: ${({ theme }) => theme.colors.borderSubtle};
    flex-shrink: 0;
  }

  .p-unit {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
    max-width: 195px;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-shrink: 1;
    min-width: 0;
  }

  .p-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textSecondary};
    flex-shrink: 0;
  }

  .p-alert-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ $dotColor }) => $dotColor || OPERATIONAL_VISUALS.CRITICAL.accent};
    flex-shrink: 0;
  }

  .p-chev {
    display: inline-flex;
    align-items: center;
    color: ${({ theme }) => theme.colors.textSecondary};
    transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
    transition: transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
    flex-shrink: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active {
      transform: none;
    }
    .p-chev {
      transition: none;
    }
  }

  @media (max-width: 1540px) {
    gap: 5px;
    padding: 0 8px;
    min-width: 150px;
    .p-bairro,
    .p-sep {
      display: none;
    }
    .p-unit {
      max-width: none;
      flex: 1;
      text-align: left;
    }
  }

  @media (max-width: 1023px) {
    height: 36px;
    padding: 0 10px;
    min-width: 0;
    width: 100%;
    max-width: 100%;
  }
`;

const StepGroup = styled.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.bgSurface};
  flex-shrink: 0;

  @media (max-width: 1540px) {
    display: none;
  }
  flex-shrink: 0;
`;

const StepBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 30px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:first-child {
    border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    border-radius: 5px 0 0 5px;
  }

  &:last-child {
    border-radius: 0 5px 5px 0;
  }

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
    position: relative;
    z-index: 2;
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active:not(:disabled) {
      transform: none;
    }
  }
`;

const PopoverPanel = styled.div`
  position: absolute;
  top: calc(100% + 7px);
  left: 0;
  width: min(448px, calc(100vw - 32px));
  max-height: min(520px, calc(100dvh - 88px));
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  z-index: 90;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  pointer-events: auto;
  animation: ${popoverDropIn} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (max-width: 767px) {
    position: fixed;
    top: 58px;
    left: 10px;
    right: 10px;
    width: auto;
    max-height: calc(100dvh - 134px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const SearchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};

  .s-ico {
    color: ${({ theme }) => theme.colors.textSecondary};
    display: inline-flex;
    flex-shrink: 0;
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 0.82rem;

    &::placeholder {
      color: ${({ theme }) => theme.colors.textSecondary};
      opacity: 0.85;
    }
  }
`;

const ClearIconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 5px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }
`;

const NeighborhoodStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
`;

const NeighborhoodChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? 'rgba(45, 106, 79, 0.48)' : theme.colors.borderSubtle};
  background: ${({ $active, theme }) =>
    $active ? 'rgba(45, 106, 79, 0.11)' : theme.colors.bgSurface};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({ $active, theme }) =>
      $active ? 'rgba(45, 106, 79, 0.15)' : theme.colors.bgSurfaceHover};
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: 2px;
  }

  .n-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${OPERATIONAL_VISUALS.CRITICAL.accent};
    flex-shrink: 0;
  }

  .n-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.67rem;
    font-weight: 600;
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active {
      transform: none;
    }
  }
`;

const UnitsList = styled.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`;

const GroupHeader = styled.div`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px 5px;
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  font-size: 0.69rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSecondary};

  .g-left {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .g-cnt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const UnitRowBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 40px;
  padding: 7px 12px;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ $highlighted, $selected, theme }) =>
    $selected
      ? 'rgba(45, 106, 79, 0.08)'
      : $highlighted
        ? theme.colors.bgSurfaceHover
        : theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  text-align: left;
  cursor: pointer;
  transition: background 120ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({ $selected, theme }) =>
      $selected ? 'rgba(45, 106, 79, 0.12)' : theme.colors.bgSurfaceHover};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
    outline-offset: -2px;
  }

  .u-main {
    display: flex;
    flex-direction: column;
    min-width: 0;
    gap: 1px;
  }

  .u-title {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-weight: ${({ $selected }) => ($selected ? 700 : 600)};
    color: ${({ $selected, theme }) =>
      $selected ? theme.colors.brandPrimary : theme.colors.textPrimary};
    min-width: 0;
  }

  .u-name-txt {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .u-sub {
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .u-right {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
  }

  .u-stat {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 700;
  }

  .u-stat-crit {
    color: ${OPERATIONAL_VISUALS.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${OPERATIONAL_VISUALS.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${MESSAGE_ACCENT};
  }

  .u-pcs {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
    min-width: 44px;
    text-align: right;
  }

  .u-check {
    width: 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

const EmptyBox = styled.div`
  padding: 24px 16px;
  text-align: center;
  font-size: 0.79rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  button {
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.brandPrimary};
    font-size: 0.75rem;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 6px;
    cursor: pointer;
    transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

    &:hover {
      background: ${({ theme }) => theme.colors.bgSurfaceHover};
    }

    &:active {
      transform: scale(0.985);
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.brandPrimary};
      outline-offset: 2px;
    }
  }
`;

const PopoverFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  font-size: 0.68rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-variant-numeric: tabular-nums;
`;

/**
 * Seletor escalável de Unidades de Saúde com filtro por Bairro/Distrito e busca instantânea.
 * Mantém a TopBar limpa com 2 ou 60+ unidades, atalho Ctrl+K, navegação por teclado e troca rápida ‹ ›.
 */
export function UnitNeighborhoodPicker({
  units = [],
  selectedUnitId = null,
  neighborhoodFilter = 'ALL',
  onNeighborhoodFilterChange,
  onSelectUnit,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIdx, setHighlightIdx] = useState(0);
  const rootRef = useRef(null);
  const searchInputRef = useRef(null);

  const activeUnit = useMemo(
    () => units.find((u) => Number(u.id) === Number(selectedUnitId)) || units[0] || null,
    [units, selectedUnitId]
  );

  // Agregação real dos bairros existentes nas unidades cadastradas
  const neighborhoods = useMemo(() => {
    const map = new Map();
    for (const u of units) {
      const key = getUnitNeighborhoodKey(u);
      const entry = map.get(key) || {
        key,
        label: formatNeighborhoodLabel(key),
        count: 0,
        criticalCount: 0,
        totalMachines: 0,
      };
      entry.count += 1;
      entry.criticalCount += Number(u.summary?.CRITICAL || 0);
      entry.totalMachines += Number(u.summary?.total || 0);
      map.set(key, entry);
    }
    return [...map.values()].sort((a, b) => {
      if (a.key === NO_NEIGHBORHOOD_KEY) return 1;
      if (b.key === NO_NEIGHBORHOOD_KEY) return -1;
      return a.label.localeCompare(b.label, 'pt-BR');
    });
  }, [units]);

  // Se o filtro salvo não existe mais nas unidades atuais, normaliza para 'ALL'
  const effectiveFilter = useMemo(() => {
    if (neighborhoodFilter === 'ALL') return 'ALL';
    return neighborhoods.some((n) => n.key === neighborhoodFilter)
      ? neighborhoodFilter
      : 'ALL';
  }, [neighborhoodFilter, neighborhoods]);

  // Unidades dentro do bairro selecionado (usadas pelas setas ‹ › e pelo popover)
  const unitsInNeighborhood = useMemo(() => {
    if (effectiveFilter === 'ALL') return units;
    return units.filter((u) => getUnitNeighborhoodKey(u) === effectiveFilter);
  }, [units, effectiveFilter]);

  // Unidades filtradas também pela busca textual dentro do popover
  const filteredUnits = useMemo(() => {
    const q = normalizeSearchText(query.trim());
    if (!q) return unitsInNeighborhood;
    return unitsInNeighborhood.filter((u) => {
      const hay = normalizeSearchText(
        `${fixTextEncoding(u.name)} ${u.code || ''} ${resolveUnitNeighborhood(u)} ${
          UNIT_TYPE_SHORT[u.unit_type] || u.unit_type || ''
        }`
      );
      return hay.includes(q);
    });
  }, [unitsInNeighborhood, query]);

  // Agrupamento por bairro quando exibindo todos os bairros sem busca textual
  const groupedUnits = useMemo(() => {
    const shouldGroup = effectiveFilter === 'ALL' && !query.trim() && neighborhoods.length > 1;
    if (!shouldGroup) {
      return [{ key: 'FLAT', label: null, items: filteredUnits }];
    }
    const groups = new Map();
    for (const u of filteredUnits) {
      const key = getUnitNeighborhoodKey(u);
      if (!groups.has(key)) {
        groups.set(key, { key, label: formatNeighborhoodLabel(key), items: [] });
      }
      groups.get(key).items.push(u);
    }
    return [...groups.values()].sort((a, b) => {
      if (a.key === NO_NEIGHBORHOOD_KEY) return 1;
      if (b.key === NO_NEIGHBORHOOD_KEY) return -1;
      return a.label.localeCompare(b.label, 'pt-BR');
    });
  }, [filteredUnits, effectiveFilter, query, neighborhoods.length]);

  const flatVisibleOrder = useMemo(
    () => groupedUnits.flatMap((g) => g.items),
    [groupedUnits]
  );

  // Fechar ao clicar fora
  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  // Atalho global Ctrl+K / Cmd+K para abrir o seletor de unidades/bairros
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        const tag = String(document.activeElement?.tagName || '').toLowerCase();
        const inModal = Boolean(document.activeElement?.closest('[role="dialog"]'));
        if (inModal && (tag === 'input' || tag === 'textarea' || tag === 'select')) return;
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [open]);

  // Foco automático na busca ao abrir
  useEffect(() => {
    if (open) {
      const activeIdx = flatVisibleOrder.findIndex(
        (u) => Number(u.id) === Number(selectedUnitId)
      );
      setHighlightIdx(activeIdx >= 0 ? activeIdx : 0);
      setTimeout(() => searchInputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setHighlightIdx(0);
  }, [effectiveFilter, query]);

  const handleChooseUnit = (unit) => {
    if (!unit) return;
    if (onSelectUnit) onSelectUnit(unit.id);
    setOpen(false);
  };

  const handleStepUnit = (delta) => {
    if (unitsInNeighborhood.length <= 1) return;
    const idx = unitsInNeighborhood.findIndex(
      (u) => Number(u.id) === Number(selectedUnitId)
    );
    const nextIdx =
      idx < 0
        ? 0
        : (idx + delta + unitsInNeighborhood.length) % unitsInNeighborhood.length;
    if (onSelectUnit) onSelectUnit(unitsInNeighborhood[nextIdx].id);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (flatVisibleOrder.length > 0) {
        setHighlightIdx((prev) => (prev + 1) % flatVisibleOrder.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (flatVisibleOrder.length > 0) {
        setHighlightIdx(
          (prev) => (prev - 1 + flatVisibleOrder.length) % flatVisibleOrder.length
        );
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = flatVisibleOrder[highlightIdx];
      if (target) handleChooseUnit(target);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    }
  };

  const activeNeighborhoodText =
    effectiveFilter !== 'ALL'
      ? formatNeighborhoodLabel(effectiveFilter)
      : resolveUnitNeighborhood(activeUnit) || 'Todas';
  const activeUnitName = fixTextEncoding(activeUnit?.name || 'Selecionar unidade');
  const activeCount = Number(activeUnit?.summary?.total || 0);
  const activeHasCrit = Number(activeUnit?.summary?.CRITICAL || 0) > 0;
  const activeHasOff24 = Number(activeUnit?.summary?.OFFLINE_24H || 0) > 0;
  const activeDotColor = activeHasCrit
    ? OPERATIONAL_VISUALS.CRITICAL.accent
    : activeHasOff24
      ? OPERATIONAL_VISUALS.OFFLINE_24H.accent
      : null;

  const currentIdxInScope = unitsInNeighborhood.findIndex(
    (u) => Number(u.id) === Number(selectedUnitId)
  );
  const scopeLabel =
    effectiveFilter === 'ALL'
      ? 'todas as unidades'
      : `bairro ${formatNeighborhoodLabel(effectiveFilter)}`;

  return (
    <PickerRoot ref={rootRef} data-unit-picker="root">
      <TriggerBtn
        type="button"
        data-unit-picker="trigger"
        $open={open}
        $hasFilter={effectiveFilter !== 'ALL'}
        $dotColor={activeDotColor}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={`Unidade ativa: ${activeUnitName} · ${activeNeighborhoodText} (${activeCount} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="p-bairro">
          <IconMapPin size={12} />
          <span>{activeNeighborhoodText}</span>
        </span>
        <span className="p-sep" aria-hidden="true" />
        <span className="p-unit">{activeUnitName}</span>
        <span className="p-cnt">{activeCount}</span>
        {activeDotColor && <span className="p-alert-dot" aria-hidden="true" />}
        <span className="p-chev" aria-hidden="true">
          <IconChevronDown size={13} />
        </span>
      </TriggerBtn>

      {unitsInNeighborhood.length > 1 && (
        <StepGroup aria-label="Alternar rapidamente entre unidades">
          <StepBtn
            type="button"
            data-unit-picker="prev"
            onClick={() => handleStepUnit(-1)}
            title={`Unidade anterior em ${scopeLabel} (${
              currentIdxInScope >= 0 ? `${currentIdxInScope + 1}/${unitsInNeighborhood.length}` : unitsInNeighborhood.length
            })`}
            aria-label={`Unidade anterior em ${scopeLabel}`}
          >
            <IconChevronLeft size={13} />
          </StepBtn>
          <StepBtn
            type="button"
            data-unit-picker="next"
            onClick={() => handleStepUnit(1)}
            title={`Próxima unidade em ${scopeLabel} (${
              currentIdxInScope >= 0 ? `${currentIdxInScope + 1}/${unitsInNeighborhood.length}` : unitsInNeighborhood.length
            })`}
            aria-label={`Próxima unidade em ${scopeLabel}`}
          >
            <IconChevronRight size={13} />
          </StepBtn>
        </StepGroup>
      )}

      {open && (
        <PopoverPanel
          role="dialog"
          aria-label="Selecionar unidade de saúde por bairro"
          data-unit-picker="popover"
        >
          <SearchRow>
            <span className="s-ico" aria-hidden="true">
              <IconSearch size={14} />
            </span>
            <input
              ref={searchInputRef}
              type="text"
              data-unit-picker="search"
              placeholder="Buscar unidade, sigla ou bairro..."
              aria-label="Buscar unidade, sigla ou bairro"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
            {query && (
              <ClearIconBtn
                type="button"
                onClick={() => setQuery('')}
                title="Limpar busca"
                aria-label="Limpar busca"
              >
                <IconClose size={13} />
              </ClearIconBtn>
            )}
          </SearchRow>

          <NeighborhoodStrip role="tablist" aria-label="Filtrar unidades por bairro">
            <NeighborhoodChip
              type="button"
              role="tab"
              aria-selected={effectiveFilter === 'ALL'}
              data-neighborhood-chip="ALL"
              $active={effectiveFilter === 'ALL'}
              onClick={() => onNeighborhoodFilterChange && onNeighborhoodFilterChange('ALL')}
            >
              <span>Todos</span>
              <span className="n-cnt">{units.length}</span>
            </NeighborhoodChip>
            {neighborhoods.map((nb) => {
              const isActive = effectiveFilter === nb.key;
              return (
                <NeighborhoodChip
                  key={nb.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-neighborhood-chip={nb.key}
                  $active={isActive}
                  onClick={() =>
                    onNeighborhoodFilterChange &&
                    onNeighborhoodFilterChange(isActive ? 'ALL' : nb.key)
                  }
                  title={`${nb.label}: ${nb.count} ${
                    nb.count === 1 ? 'unidade' : 'unidades'
                  } (${nb.totalMachines} PCs)`}
                >
                  {nb.criticalCount > 0 && <span className="n-dot" aria-hidden="true" />}
                  <span>{nb.label}</span>
                  <span className="n-cnt">{nb.count}</span>
                </NeighborhoodChip>
              );
            })}
          </NeighborhoodStrip>

          <UnitsList role="listbox" aria-label="Lista de unidades de saúde">
            {flatVisibleOrder.length === 0 ? (
              <EmptyBox>
                <span>Nenhuma unidade encontrada para esse filtro.</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    if (onNeighborhoodFilterChange) onNeighborhoodFilterChange('ALL');
                  }}
                >
                  Mostrar todas as unidades
                </button>
              </EmptyBox>
            ) : (
              groupedUnits.map((group) => (
                <React.Fragment key={group.key}>
                  {group.label && (
                    <GroupHeader>
                      <span className="g-left">
                        <IconMapPin size={11} />
                        <span>{group.label}</span>
                      </span>
                      <span className="g-cnt">
                        {group.items.length} {group.items.length === 1 ? 'unidade' : 'unidades'}
                      </span>
                    </GroupHeader>
                  )}
                  {group.items.map((u) => {
                    const flatIndex = flatVisibleOrder.findIndex(
                      (item) => Number(item.id) === Number(u.id)
                    );
                    const isSel = Number(u.id) === Number(selectedUnitId);
                    const isHi = flatIndex === highlightIdx;
                    const uName = fixTextEncoding(u.name);
                    const uBairro = resolveUnitNeighborhood(u);
                    const uType = UNIT_TYPE_SHORT[u.unit_type] || u.unit_type || 'USF';
                    const totalPcs = Number(u.summary?.total || 0);
                    const crit = Number(u.summary?.CRITICAL || 0);
                    const off24 = Number(u.summary?.OFFLINE_24H || 0);
                    const msgs = Number(u.summary?.pending_messages || 0);

                    return (
                      <UnitRowBtn
                        key={u.id}
                        type="button"
                        role="option"
                        aria-selected={isSel}
                        data-unit-option={u.id}
                        $selected={isSel}
                        $highlighted={isHi}
                        onMouseEnter={() => setHighlightIdx(flatIndex)}
                        onClick={() => handleChooseUnit(u)}
                      >
                        <div className="u-main">
                          <div className="u-title">
                            <span className="u-name-txt">{uName}</span>
                          </div>
                          <div className="u-sub">
                            <span>{uType}</span>
                            {u.code && <span>· {u.code}</span>}
                            {!group.label && uBairro && <span>· {uBairro}</span>}
                          </div>
                        </div>

                        <div className="u-right">
                          {crit > 0 && (
                            <span
                              className="u-stat u-stat-crit"
                              title={`${crit} em estado crítico`}
                            >
                              ● {crit}
                            </span>
                          )}
                          {off24 > 0 && (
                            <span
                              className="u-stat u-stat-off24"
                              title={`${off24} offline há mais de 24h`}
                            >
                              <IconClock size={10} />
                              {off24}
                            </span>
                          )}
                          {msgs > 0 && (
                            <span
                              className="u-stat u-stat-msg"
                              title={`${msgs} mensagem(ns) pendente(s)`}
                            >
                              <IconMessage size={10} />
                              {msgs}
                            </span>
                          )}
                          <span className="u-pcs">
                            {totalPcs} {totalPcs === 1 ? 'PC' : 'PCs'}
                          </span>
                          <span className="u-check" aria-hidden="true">
                            {isSel && <IconCheck size={13} strokeWidth={2.4} />}
                          </span>
                        </div>
                      </UnitRowBtn>
                    );
                  })}
                </React.Fragment>
              ))
            )}
          </UnitsList>

          <PopoverFooter>
            <span>
              {flatVisibleOrder.length} de {units.length}{' '}
              {units.length === 1 ? 'unidade' : 'unidades'} · {neighborhoods.length}{' '}
              {neighborhoods.length === 1 ? 'bairro' : 'bairros'}
            </span>
            <span>↑↓ navegar · Enter abrir · Esc</span>
          </PopoverFooter>
        </PopoverPanel>
      )}
    </PickerRoot>
  );
}
