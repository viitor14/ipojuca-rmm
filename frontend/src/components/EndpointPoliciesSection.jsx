import React, { useCallback, useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import { sortByLabel } from '../utils/sortOptions';
import { rmmApi } from '../services/api';
import {
  IconBan,
  IconShieldCheck,
  IconPlus,
  IconEdit,
  IconTrash,
  IconClose,
  IconCheck,
  IconCheckCircle,
  IconClock,
  IconAlertTriangle,
  IconRefresh,
  IconEye,
  IconRotateCcw,
} from './Icons';

const SCOPE_LABELS = {
  GLOBAL: 'Global · Toda a rede',
  UNIT: 'Unidade',
  SECTOR: 'Setor',
  MACHINE: 'Estação',
};

const SCOPE_COLORS = {
  GLOBAL: { bg: 'rgba(45, 106, 79, 0.12)', color: '#1F513B' },
  UNIT: { bg: 'rgba(37, 99, 235, 0.10)', color: '#1D4ED8' },
  SECTOR: { bg: 'rgba(180, 83, 9, 0.10)', color: '#B45309' },
  MACHINE: { bg: 'rgba(107, 114, 128, 0.12)', color: '#374151' },
};

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const KpiStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const KpiCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 13px 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;

  .kpi-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  .kpi-val {
    font-size: 1.32rem;
    font-weight: 700;
    font-family: ${({ theme }) => theme.fonts.mono};
    letter-spacing: -0.02em;
    color: ${({ $tone, theme }) => $tone || theme.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const SurfaceCard = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
`;

const CardHead = styled.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  p {
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 2px;
  }
`;

const CardBody = styled.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const ToolbarRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

const FilterPill = styled.button`
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.brandPrimary : theme.colors.borderSubtle)};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimarySubtle : theme.colors.bgSurface};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: ${({ theme }) => theme.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    filter: brightness(0.95);
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const GhostBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 7px;
  border: 1px solid ${({ $danger, theme }) => ($danger ? 'rgba(200, 30, 30, 0.28)' : theme.colors.borderSubtle)};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ $danger, theme }) => ($danger ? '#C81E1E' : theme.colors.textSecondary)};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({ $danger, theme }) => ($danger ? 'rgba(200, 30, 30, 0.06)' : theme.colors.bgSurfaceHover)};
    color: ${({ $danger, theme }) => ($danger ? '#B91C1C' : theme.colors.textPrimary)};
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const NoticeBar = styled.div`
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.78rem;
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ $type }) =>
    $type === 'error'
      ? 'rgba(200, 30, 30, 0.08)'
      : $type === 'success'
        ? 'rgba(45, 106, 79, 0.10)'
        : 'rgba(15, 23, 42, 0.04)'};
  color: ${({ $type, theme }) =>
    $type === 'error'
      ? '#B91C1C'
      : $type === 'success'
        ? '#1F513B'
        : theme.colors.textSecondary};
  border: 1px solid
    ${({ $type, theme }) =>
      $type === 'error'
        ? 'rgba(200, 30, 30, 0.22)'
        : $type === 'success'
          ? 'rgba(45, 106, 79, 0.22)'
          : theme.colors.borderSubtle};
`;

const PolicyList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const PolicyCard = styled.article`
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({ $paused, theme }) => ($paused ? '#F8F9F7' : theme.colors.bgSurface)};
  opacity: ${({ $paused }) => ($paused ? 0.78 : 1)};
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const PolicyTopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const PolicyMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;

  .p-title-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  h3 {
    font-size: 0.88rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
  .p-desc {
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  .p-target {
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({ $bg }) => $bg || 'rgba(15, 23, 42, 0.06)'};
  color: ${({ $color, theme }) => $color || theme.colors.textPrimary};
  white-space: nowrap;
`;

const ChipList = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

const RuleChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({ $tone }) =>
    $tone === 'allow'
      ? 'rgba(45, 106, 79, 0.10)'
      : $tone === 'app'
        ? 'rgba(180, 83, 9, 0.10)'
        : 'rgba(200, 30, 30, 0.08)'};
  color: ${({ $tone }) =>
    $tone === 'allow' ? '#1F513B' : $tone === 'app' ? '#9A3412' : '#991B1B'};
`;

const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

const PolicyFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const EmptyBox = styled.div`
  padding: 28px 20px;
  text-align: center;
  border: 1px dashed ${({ theme }) => theme.colors.borderStrong};
  border-radius: 10px;
  color: ${({ theme }) => theme.colors.textSecondary};

  h3 {
    font-size: 0.9rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    margin-bottom: 4px;
  }
  p {
    font-size: 0.78rem;
    max-width: 480px;
    margin: 0 auto 14px;
    line-height: 1.45;
  }
`;

// --- Modal do Editor ---
const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const ModalCard = styled.div`
  width: min(760px, 100%);
  max-height: calc(100vh - 40px);
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: 12px;
  box-shadow: 0 22px 50px rgba(15, 23, 20, 0.22);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .m-head {
    padding: 15px 20px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    h3 {
      font-size: 0.96rem;
      font-weight: 700;
    }
  }
  .m-body {
    padding: 18px 20px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .m-foot {
    padding: 13px 20px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    background: #f8f9f7;
  }
`;

const FormRow2 = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 0.74rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
  .hint {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
  input,
  select,
  textarea {
    width: 100%;
    padding: 8px 10px;
    border-radius: 7px;
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: #ffffff;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.8rem;
    font-family: inherit;
  }
  textarea {
    min-height: 70px;
    resize: vertical;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.75rem;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.brandPrimary};
  }
`;

const SectionBox = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: 9px;
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: #fbfcfa;

  .sec-title {
    font-size: 0.79rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
`;

const ToggleChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({ $active, $tone, theme }) =>
      $active
        ? $tone === 'app'
          ? '#B45309'
          : theme.colors.brandPrimary
        : theme.colors.borderSubtle};
  background: ${({ $active, $tone, theme }) =>
    $active
      ? $tone === 'app'
        ? 'rgba(180, 83, 9, 0.12)'
        : theme.colors.brandPrimarySubtle
      : '#FFFFFF'};
  color: ${({ $active, $tone, theme }) =>
    $active
      ? $tone === 'app'
        ? '#9A3412'
        : theme.colors.brandPrimary
      : theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }
`;

const CheckRow = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  cursor: pointer;

  input {
    margin-top: 2px;
    accent-color: #2d6a4f;
  }
  span.sub {
    display: block;
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const SubTabBar = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`;

const SubTabBtn = styled.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 11px 12px;
  font-size: 0.8rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: ${({ $active, theme }) => ($active ? theme.colors.brandPrimary : 'transparent')};
  }

  &:hover {
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textPrimary};
  }
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryCard = styled.article`
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({ theme }) => theme.colors.bgSurface};
  display: flex;
  flex-direction: column;
  gap: 10px;

  .cat-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }
  .cat-title-row {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  h3 {
    font-size: 0.88rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
  .cat-desc {
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 2px;
  }
  .cat-meta {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-top: 2px;
  }
`;

const DomainChipWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const DomainTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 5px;
  background: #ffffff;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.69rem;
  color: ${({ theme }) => theme.colors.textPrimary};

  button {
    border: none;
    background: transparent;
    color: #9ca3af;
    cursor: pointer;
    padding: 0 1px;
    display: inline-flex;
    align-items: center;
    line-height: 1;
    &:hover {
      color: #c81e1e;
    }
  }
`;

const CatChipGroup = styled.div`
  display: inline-flex;
  align-items: stretch;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.brandPrimary : theme.colors.borderSubtle)};
  background: ${({ $active, theme }) => ($active ? theme.colors.brandPrimarySubtle : '#FFFFFF')};

  .cat-main-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: none;
    background: transparent;
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
    font-size: 0.74rem;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    cursor: pointer;
  }
  .cat-eye-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 7px;
    border: none;
    border-left: 1px solid
      ${({ $active, theme }) =>
        $active ? 'rgba(45, 106, 79, 0.25)' : theme.colors.borderSubtle};
    background: ${({ $inspected }) => ($inspected ? 'rgba(45, 106, 79, 0.16)' : 'transparent')};
    color: ${({ $inspected, theme }) =>
      $inspected ? theme.colors.brandPrimary : theme.colors.textMuted};
    cursor: pointer;
    &:hover {
      background: rgba(45, 106, 79, 0.12);
      color: ${({ theme }) => theme.colors.brandPrimary};
    }
  }
`;

const InlineCatPreview = styled.div`
  margin-top: 6px;
  padding: 10px 12px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 8px;

  .ip-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
  .ip-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
`;

const MiniLinkBtn = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: #ffffff;
  color: ${({ theme }) => theme.colors.brandPrimary};
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;

  &:hover {
    background: ${({ theme }) => theme.colors.brandPrimarySubtle};
  }
`;

function createEmptyForm(presetMachine = null) {
  if (presetMachine) {
    return {
      mode: 'CREATE',
      id: null,
      name: `Política — ${presetMachine.hostname}`,
      description: '',
      scope_type: 'MACHINE',
      scope_id: String(presetMachine.id),
      is_enabled: true,
      block_categories: [],
      blocked_domains_text: '',
      allowed_domains_text: '',
      blocked_apps_text: '',
      allowed_apps_text: '',
      enforce_browser_policies: true,
      enforce_hosts_file: true,
      enforce_process_guard: true,
      busy: false,
      error: '',
    };
  }
  return {
    mode: 'CREATE',
    id: null,
    name: '',
    description: '',
    scope_type: 'GLOBAL',
    scope_id: '',
    is_enabled: true,
    block_categories: [],
    blocked_domains_text: '',
    allowed_domains_text: '',
    blocked_apps_text: '',
    allowed_apps_text: '',
    enforce_browser_policies: true,
    enforce_hosts_file: true,
    enforce_process_guard: true,
    busy: false,
    error: '',
  };
}

function splitTokens(text) {
  return String(text || '')
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function EndpointPoliciesSection({
  token,
  isAdmin,
  units = [],
  allMachines = [],
  policySyncNonce = 0,
  presetMachine = null,
  onClearPresetMachine = null,
}) {
  const [catalog, setCatalog] = useState({
    categories: [],
    suggested_apps: [],
    protected_system_apps: [],
  });
  const [overview, setOverview] = useState({
    summary: {
      total_policies: 0,
      active_policies: 0,
      total_machines: 0,
      protected_machines: 0,
      synced_machines: 0,
      pending_machines: 0,
      error_machines: 0,
      total_blocked_events: 0,
    },
    policies: [],
  });
  const [loading, setLoading] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState('POLICIES'); // 'POLICIES' | 'CATEGORIES'
  const [scopeFilter, setScopeFilter] = useState('ALL');
  const [notice, setNotice] = useState({ type: '', text: '' });
  const [toggleBusyId, setToggleBusyId] = useState(null);
  const [editor, setEditor] = useState(null);
  const [inspectedCatKey, setInspectedCatKey] = useState(null); // null | '__SELECTED__' | category.key
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  // Estado de gestão de categorias (Ciclo #70.2)
  const [catEditor, setCatEditor] = useState(null);
  const [catDeleteTarget, setCatDeleteTarget] = useState(null);
  const [catBusyKey, setCatBusyKey] = useState(null);

  const loadData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [catRes, polRes] = await Promise.all([
        rmmApi.getPolicyCatalog(token),
        rmmApi.getPolicies(token),
      ]);
      if (catRes) setCatalog(catRes);
      if (polRes) setOverview(polRes);
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Falha ao carregar políticas de bloqueio.' });
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadData();
  }, [loadData, policySyncNonce]);

  // Se veio do DiagnosticDrawer com estação pré-selecionada, abre editor focado nela (ADMIN_N2)
  useEffect(() => {
    if (presetMachine && isAdmin) {
      setEditor(createEmptyForm(presetMachine));
      if (onClearPresetMachine) onClearPresetMachine();
    }
  }, [presetMachine, isAdmin, onClearPresetMachine]);

  const allSectorsFlat = useMemo(() => {
    const out = [];
    for (const u of units || []) {
      for (const s of u.sectors || []) {
        out.push({
          id: s.id,
          name: fixTextEncoding(s.name),
          unitName: fixTextEncoding(u.name),
          floorLevel: Number(s.floor_level || 1),
        });
      }
    }
    return sortByLabel(out, (s) => `${s.unitName} ${s.name}`);
  }, [units]);

  const categoryLabelMap = useMemo(() => {
    const map = new Map();
    for (const c of catalog.categories || []) {
      map.set(c.key, c.label);
    }
    return map;
  }, [catalog.categories]);

  const filteredPolicies = useMemo(() => {
    const list = overview.policies || [];
    if (scopeFilter === 'ALL') return list;
    return list.filter((p) => p.scope_type === scopeFilter);
  }, [overview.policies, scopeFilter]);

  function openCreateModal() {
    setNotice({ type: '', text: '' });
    setInspectedCatKey(null);
    setEditor(createEmptyForm());
  }

  function openEditModal(policy) {
    setNotice({ type: '', text: '' });
    setInspectedCatKey(null);
    setEditor({
      mode: 'EDIT',
      id: policy.id,
      name: policy.name || '',
      description: policy.description || '',
      scope_type: policy.scope_type || 'GLOBAL',
      scope_id: policy.scope_id ? String(policy.scope_id) : '',
      is_enabled: Number(policy.is_enabled) === 1,
      block_categories: Array.isArray(policy.block_categories) ? [...policy.block_categories] : [],
      blocked_domains_text: (policy.blocked_domains || []).join('\n'),
      allowed_domains_text: (policy.allowed_domains || []).join('\n'),
      blocked_apps_text: (policy.blocked_apps || []).join('\n'),
      allowed_apps_text: (policy.allowed_apps || []).join('\n'),
      enforce_browser_policies: Number(policy.enforce_browser_policies ?? 1) === 1,
      enforce_hosts_file: Number(policy.enforce_hosts_file ?? 1) === 1,
      enforce_process_guard: Number(policy.enforce_process_guard ?? 1) === 1,
      busy: false,
      error: '',
    });
  }

  function selectAllCategoriesInEditor() {
    setEditor((prev) => {
      if (!prev) return prev;
      const allKeys = (catalog.categories || []).map((c) => c.key);
      return { ...prev, block_categories: allKeys };
    });
  }

  function clearCategoriesInEditor() {
    setEditor((prev) => (prev ? { ...prev, block_categories: [] } : prev));
  }

  function openCreateCategoryModal() {
    setNotice({ type: '', text: '' });
    setCatEditor({
      mode: 'CREATE',
      key: '',
      label: '',
      description: '',
      domains: [],
      addInput: '',
      is_system: false,
      busy: false,
      error: '',
    });
  }

  function openEditCategoryModal(cat) {
    setNotice({ type: '', text: '' });
    setCatEditor({
      mode: 'EDIT',
      key: cat.key,
      label: cat.label || '',
      description: cat.description || '',
      domains: Array.isArray(cat.domains) ? [...cat.domains] : [],
      addInput: '',
      is_system: Boolean(cat.is_system),
      busy: false,
      error: '',
    });
  }

  function addDomainsToCatEditor() {
    setCatEditor((prev) => {
      if (!prev) return prev;
      const incoming = splitTokens(prev.addInput).map((d) =>
        d
          .toLowerCase()
          .replace(/^https?:\/\//, '')
          .replace(/^\*\./, '')
          .split('/')[0]
          .replace(/^www\./, '')
          .trim()
      );
      const merged = [...new Set([...prev.domains, ...incoming.filter(Boolean)])].sort();
      return { ...prev, domains: merged, addInput: '', error: '' };
    });
  }

  function removeDomainFromCatEditor(dom) {
    setCatEditor((prev) =>
      prev ? { ...prev, domains: prev.domains.filter((d) => d !== dom) } : prev
    );
  }

  async function handleSaveCategory(e) {
    e.preventDefault();
    if (!catEditor || !isAdmin) return;
    const pendingExtra = splitTokens(catEditor.addInput);
    const combinedDomains = [...new Set([...catEditor.domains, ...pendingExtra])];
    setCatEditor((p) => ({ ...p, busy: true, error: '' }));

    try {
      const payload = {
        label: catEditor.label.trim(),
        description: catEditor.description.trim(),
        domains: combinedDomains,
      };
      const res =
        catEditor.mode === 'EDIT'
          ? await rmmApi.updatePolicyCategory(token, catEditor.key, payload)
          : await rmmApi.createPolicyCategory(token, payload);
      if (res?.catalog) setCatalog(res.catalog);
      if (res?.overview) setOverview(res.overview);
      setNotice({
        type: 'success',
        text:
          catEditor.mode === 'EDIT'
            ? `Categoria "${payload.label}" atualizada (${res?.category?.domains?.length || combinedDomains.length} sites). Estações vinculadas sincronizam automaticamente.`
            : `Categoria "${payload.label}" criada com ${res?.category?.domains?.length || combinedDomains.length} sites.`,
      });
      setCatEditor(null);
    } catch (err) {
      setCatEditor((p) => ({ ...p, busy: false, error: err.message || 'Erro ao salvar categoria.' }));
    }
  }

  async function handleResetCategory(cat) {
    if (!isAdmin) return;
    setCatBusyKey(cat.key);
    setNotice({ type: '', text: '' });
    try {
      const res = await rmmApi.resetPolicyCategory(token, cat.key);
      if (res?.catalog) setCatalog(res.catalog);
      if (res?.overview) setOverview(res.overview);
      setNotice({
        type: 'success',
        text: `Categoria "${cat.label}" restaurada para os sites padrão de fábrica.`,
      });
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Falha ao restaurar categoria.' });
    } finally {
      setCatBusyKey(null);
    }
  }

  async function handleConfirmDeleteCategory() {
    if (!catDeleteTarget || !isAdmin) return;
    setCatBusyKey(catDeleteTarget.key);
    try {
      const res = await rmmApi.deletePolicyCategory(token, catDeleteTarget.key);
      if (res?.catalog) setCatalog(res.catalog);
      if (res?.overview) setOverview(res.overview);
      setNotice({
        type: 'success',
        text: `Categoria personalizada "${catDeleteTarget.label}" excluída.`,
      });
      setCatDeleteTarget(null);
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Não foi possível excluir a categoria.' });
      setCatDeleteTarget(null);
    } finally {
      setCatBusyKey(null);
    }
  }

  function toggleCategoryInEditor(key) {
    setEditor((prev) => {
      if (!prev) return prev;
      const exists = prev.block_categories.includes(key);
      return {
        ...prev,
        block_categories: exists
          ? prev.block_categories.filter((k) => k !== key)
          : [...prev.block_categories, key],
      };
    });
  }

  function toggleSuggestedAppInEditor(exe) {
    setEditor((prev) => {
      if (!prev) return prev;
      const current = splitTokens(prev.blocked_apps_text).map((v) => v.toLowerCase());
      const norm = exe.toLowerCase();
      const next = current.includes(norm)
        ? current.filter((v) => v !== norm)
        : [...current, norm];
      return {
        ...prev,
        blocked_apps_text: next.join('\n'),
      };
    });
  }

  async function handleTogglePolicyEnabled(policy) {
    if (!isAdmin) return;
    setToggleBusyId(policy.id);
    setNotice({ type: '', text: '' });
    try {
      const nextEnabled = Number(policy.is_enabled) !== 1;
      const res = await rmmApi.updatePolicy(token, policy.id, { is_enabled: nextEnabled });
      if (res?.overview) setOverview(res.overview);
      setNotice({
        type: 'success',
        text: nextEnabled
          ? `Política "${policy.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`
          : `Política "${policy.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`,
      });
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Falha ao alternar status da política.' });
    } finally {
      setToggleBusyId(null);
    }
  }

  async function handleSavePolicy(e) {
    e.preventDefault();
    if (!editor || !isAdmin) return;
    setEditor((p) => ({ ...p, busy: true, error: '' }));

    const payload = {
      name: editor.name.trim(),
      description: editor.description.trim() || null,
      scope_type: editor.scope_type,
      scope_id: editor.scope_type === 'GLOBAL' ? null : Number(editor.scope_id || 0),
      is_enabled: editor.is_enabled,
      block_categories: editor.block_categories,
      blocked_domains: splitTokens(editor.blocked_domains_text),
      allowed_domains: splitTokens(editor.allowed_domains_text),
      blocked_apps: splitTokens(editor.blocked_apps_text),
      allowed_apps: splitTokens(editor.allowed_apps_text),
      enforce_browser_policies: editor.enforce_browser_policies,
      enforce_hosts_file: editor.enforce_hosts_file,
      enforce_process_guard: editor.enforce_process_guard,
    };

    try {
      const res =
        editor.mode === 'EDIT' && editor.id
          ? await rmmApi.updatePolicy(token, editor.id, payload)
          : await rmmApi.createPolicy(token, payload);
      if (res?.overview) setOverview(res.overview);
      else await loadData();
      setNotice({
        type: 'success',
        text:
          editor.mode === 'EDIT'
            ? `Política "${payload.name}" atualizada e enfileirada para sincronização.`
            : `Política "${payload.name}" criada. Os agentes Windows aplicarão automaticamente.`,
      });
      setEditor(null);
    } catch (err) {
      setEditor((p) => ({ ...p, busy: false, error: err.message || 'Erro ao salvar política.' }));
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || !isAdmin) return;
    setDeleteBusy(true);
    try {
      const res = await rmmApi.deletePolicy(token, deleteTarget.id);
      if (res?.overview) setOverview(res.overview);
      else await loadData();
      setNotice({
        type: 'success',
        text: `Política "${deleteTarget.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`,
      });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Erro ao excluir política.' });
    } finally {
      setDeleteBusy(false);
    }
  }

  const summary = overview.summary || {};
  const editorAppsLower = useMemo(
    () => new Set(splitTokens(editor?.blocked_apps_text).map((s) => s.toLowerCase())),
    [editor?.blocked_apps_text]
  );

  return (
    <Stack data-policies-section="true">
      <KpiStrip>
        <KpiCard>
          <span className="kpi-label">Políticas ativas</span>
          <span className="kpi-val">{summary.active_policies ?? 0}</span>
          <span className="kpi-sub">de {summary.total_policies ?? 0} cadastradas</span>
        </KpiCard>
        <KpiCard $tone="#2D6A4F">
          <span className="kpi-label">Estações sincronizadas</span>
          <span className="kpi-val">{summary.synced_machines ?? 0}</span>
          <span className="kpi-sub">de {summary.protected_machines ?? 0} com regras ativas</span>
        </KpiCard>
        <KpiCard $tone={(summary.pending_machines ?? 0) > 0 ? '#B45309' : undefined}>
          <span className="kpi-label">Aguardando agente</span>
          <span className="kpi-val">{summary.pending_machines ?? 0}</span>
          <span className="kpi-sub">aplicam no próximo contato</span>
        </KpiCard>
        <KpiCard $tone={(summary.total_blocked_events ?? 0) > 0 ? '#B91C1C' : undefined}>
          <span className="kpi-label">Tentativas bloqueadas</span>
          <span className="kpi-val">{summary.total_blocked_events ?? 0}</span>
          <span className="kpi-sub">apps encerrados pelo agente</span>
        </KpiCard>
      </KpiStrip>

      <SurfaceCard>
        <CardHead>
          <div>
            <h2>Bloqueio de sites e programas</h2>
            <p>
              Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo
              PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos).
            </p>
          </div>
          <ActionGroup>
            <GhostBtn type="button" onClick={loadData} disabled={loading}>
              <IconRefresh size={13} />
              <span>Atualizar</span>
            </GhostBtn>
            {isAdmin && activeSubTab === 'POLICIES' && (
              <PrimaryBtn type="button" data-new-policy-btn="true" onClick={openCreateModal}>
                <IconPlus size={14} />
                <span>Nova política</span>
              </PrimaryBtn>
            )}
            {isAdmin && activeSubTab === 'CATEGORIES' && (
              <PrimaryBtn type="button" data-new-category-btn="true" onClick={openCreateCategoryModal}>
                <IconPlus size={14} />
                <span>Nova categoria</span>
              </PrimaryBtn>
            )}
          </ActionGroup>
        </CardHead>

        <SubTabBar role="tablist" aria-label="Visões de bloqueios">
          <SubTabBtn
            type="button"
            role="tab"
            data-policies-tab="POLICIES"
            aria-selected={activeSubTab === 'POLICIES'}
            $active={activeSubTab === 'POLICIES'}
            onClick={() => setActiveSubTab('POLICIES')}
          >
            <span>Políticas</span>
            <Badge>{(overview.policies || []).length}</Badge>
          </SubTabBtn>
          <SubTabBtn
            type="button"
            role="tab"
            data-policies-tab="CATEGORIES"
            aria-selected={activeSubTab === 'CATEGORIES'}
            $active={activeSubTab === 'CATEGORIES'}
            onClick={() => setActiveSubTab('CATEGORIES')}
          >
            <span>Categorias de sites</span>
            <Badge>{(catalog.categories || []).length}</Badge>
          </SubTabBtn>
        </SubTabBar>

        <CardBody>
          {!isAdmin && (
            <NoticeBar $type="info" data-policies-readonly="true">
              <IconShieldCheck size={15} />
              <span>
                Visualização somente leitura. Apenas contas <strong>Admin N2</strong> podem criar,
                editar ou remover políticas e categorias de bloqueio.
              </span>
            </NoticeBar>
          )}

          {(summary.error_machines ?? 0) > 0 && (
            <NoticeBar $type="error">
              <IconAlertTriangle size={15} />
              <span>
                <strong>
                  {summary.error_machines}{' '}
                  {summary.error_machines === 1 ? 'estação reportou erro' : 'estações reportaram erro'}
                </strong>{' '}
                ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço{' '}
                <code>PulsoRMMService</code>). Abra a estação no Mapa → aba <strong>Ações</strong>{' '}
                para ver o detalhe e execute <code>IpojucaRMM-Setup.exe</code> como Administrador.
              </span>
            </NoticeBar>
          )}

          {notice.text && (
            <NoticeBar $type={notice.type}>
              {notice.type === 'error' ? <IconAlertTriangle size={15} /> : <IconCheckCircle size={15} />}
              <span>{notice.text}</span>
            </NoticeBar>
          )}

          {activeSubTab === 'CATEGORIES' ? (
            <CategoryGrid data-categories-view="true">
              {(catalog.categories || []).map((cat) => (
                <CategoryCard key={cat.key} data-category-card={cat.key}>
                  <div className="cat-head">
                    <div>
                      <div className="cat-title-row">
                        <h3>{fixTextEncoding(cat.label)}</h3>
                        <Badge
                          $bg={
                            cat.is_system
                              ? cat.is_customized
                                ? 'rgba(180, 83, 9, 0.12)'
                                : 'rgba(45, 106, 79, 0.10)'
                              : 'rgba(37, 99, 235, 0.10)'
                          }
                          $color={
                            cat.is_system
                              ? cat.is_customized
                                ? '#B45309'
                                : '#1F513B'
                              : '#1D4ED8'
                          }
                        >
                          {cat.is_system
                            ? cat.is_customized
                              ? 'Padrão (editada)'
                              : 'Padrão'
                            : 'Personalizada'}
                        </Badge>
                      </div>
                      {cat.description && (
                        <p className="cat-desc">{fixTextEncoding(cat.description)}</p>
                      )}
                      <p className="cat-meta">
                        <strong>{(cat.domains || []).length}</strong>{' '}
                        {(cat.domains || []).length === 1 ? 'site incluído' : 'sites incluídos'} ·{' '}
                        {cat.policies_using_count ?? 0}{' '}
                        {(cat.policies_using_count ?? 0) === 1 ? 'política usando' : 'políticas usando'}
                      </p>
                    </div>

                    {isAdmin && (
                      <ActionGroup>
                        <GhostBtn
                          type="button"
                          data-category-edit={cat.key}
                          onClick={() => openEditCategoryModal(cat)}
                        >
                          <IconEdit size={13} />
                          <span>Editar sites</span>
                        </GhostBtn>
                        {cat.is_system && cat.is_customized && (
                          <GhostBtn
                            type="button"
                            data-category-reset={cat.key}
                            disabled={catBusyKey === cat.key}
                            title="Restaurar lista de sites padrão de fábrica"
                            onClick={() => handleResetCategory(cat)}
                          >
                            <IconRotateCcw size={13} />
                            <span>Restaurar</span>
                          </GhostBtn>
                        )}
                        {!cat.is_system && (
                          <GhostBtn
                            type="button"
                            $danger
                            data-category-delete={cat.key}
                            disabled={catBusyKey === cat.key}
                            onClick={() => setCatDeleteTarget(cat)}
                          >
                            <IconTrash size={13} />
                          </GhostBtn>
                        )}
                      </ActionGroup>
                    )}
                  </div>

                  <DomainChipWrap>
                    {(cat.domains || []).map((dom) => (
                      <DomainTag key={`${cat.key}-${dom}`}>{dom}</DomainTag>
                    ))}
                  </DomainChipWrap>
                </CategoryCard>
              ))}
            </CategoryGrid>
          ) : (
            <>
              <ToolbarRow>
            <FilterGroup>
              {[
                { key: 'ALL', label: `Todas (${(overview.policies || []).length})` },
                { key: 'GLOBAL', label: 'Global' },
                { key: 'UNIT', label: 'Unidade' },
                { key: 'SECTOR', label: 'Setor' },
                { key: 'MACHINE', label: 'Estação' },
              ].map((f) => (
                <FilterPill
                  key={f.key}
                  type="button"
                  $active={scopeFilter === f.key}
                  onClick={() => setScopeFilter(f.key)}
                >
                  {f.label}
                </FilterPill>
              ))}
            </FilterGroup>
          </ToolbarRow>

          {filteredPolicies.length === 0 ? (
            <EmptyBox>
              <h3>Nenhuma política de bloqueio configurada neste filtro</h3>
              <p>
                Crie uma política global ou específica por unidade/setor para bloquear redes
                sociais, casas de apostas, streaming ou executáveis indesejados — com exceções
                liberadas onde a equipe precisar.
              </p>
              {isAdmin && (
                <PrimaryBtn type="button" onClick={openCreateModal}>
                  <IconPlus size={14} />
                  <span>Criar primeira política</span>
                </PrimaryBtn>
              )}
            </EmptyBox>
          ) : (
            <PolicyList>
              {filteredPolicies.map((pol) => {
                const enabled = Number(pol.is_enabled) === 1;
                const sc = SCOPE_COLORS[pol.scope_type] || SCOPE_COLORS.GLOBAL;
                return (
                  <PolicyCard key={pol.id} $paused={!enabled} data-policy-card={pol.id}>
                    <PolicyTopRow>
                      <PolicyMeta>
                        <div className="p-title-row">
                          <h3>{fixTextEncoding(pol.name)}</h3>
                          <Badge $bg={sc.bg} $color={sc.color}>
                            {SCOPE_LABELS[pol.scope_type] || pol.scope_type}
                          </Badge>
                          <Badge
                            $bg={enabled ? 'rgba(45, 106, 79, 0.12)' : 'rgba(107, 114, 128, 0.14)'}
                            $color={enabled ? '#1F513B' : '#4B5563'}
                          >
                            {enabled ? 'Ativa' : 'Pausada'}
                          </Badge>
                        </div>
                        <span className="p-target">
                          Alvo: <strong>{fixTextEncoding(pol.scope_label)}</strong>
                          {pol.scope_sublabel ? ` · ${fixTextEncoding(pol.scope_sublabel)}` : ''}
                        </span>
                        {pol.description && (
                          <span className="p-desc">{fixTextEncoding(pol.description)}</span>
                        )}
                      </PolicyMeta>

                      {isAdmin && (
                        <ActionGroup>
                          <GhostBtn
                            type="button"
                            data-policy-toggle={pol.id}
                            disabled={toggleBusyId === pol.id}
                            onClick={() => handleTogglePolicyEnabled(pol)}
                          >
                            <span>{enabled ? 'Pausar' : 'Ativar'}</span>
                          </GhostBtn>
                          <GhostBtn
                            type="button"
                            data-policy-edit={pol.id}
                            onClick={() => openEditModal(pol)}
                          >
                            <IconEdit size={13} />
                            <span>Editar</span>
                          </GhostBtn>
                          <GhostBtn
                            type="button"
                            $danger
                            data-policy-delete={pol.id}
                            onClick={() => setDeleteTarget(pol)}
                          >
                            <IconTrash size={13} />
                            <span>Excluir</span>
                          </GhostBtn>
                        </ActionGroup>
                      )}
                    </PolicyTopRow>

                    <ChipList>
                      {(pol.block_categories || []).map((catKey) => (
                        <RuleChip key={`cat-${catKey}`}>
                          <IconBan size={11} />
                          <span>{categoryLabelMap.get(catKey) || catKey}</span>
                        </RuleChip>
                      ))}
                      {(pol.blocked_domains || []).length > 0 && (
                        <RuleChip>
                          <span>
                            +{pol.blocked_domains.length}{' '}
                            {pol.blocked_domains.length === 1 ? 'site personalizado' : 'sites personalizados'}
                          </span>
                        </RuleChip>
                      )}
                      {(pol.blocked_apps || []).length > 0 && (
                        <RuleChip $tone="app">
                          <span>
                            {pol.blocked_apps.length}{' '}
                            {pol.blocked_apps.length === 1 ? 'programa bloqueado' : 'programas bloqueados'} (
                            {pol.blocked_apps.slice(0, 3).join(', ')}
                            {pol.blocked_apps.length > 3 ? '…' : ''})
                          </span>
                        </RuleChip>
                      )}
                      {(pol.allowed_domains || []).length > 0 && (
                        <RuleChip $tone="allow">
                          <IconCheck size={11} />
                          <span>
                            Libera {pol.allowed_domains.join(', ')}
                          </span>
                        </RuleChip>
                      )}
                      {(pol.allowed_apps || []).length > 0 && (
                        <RuleChip $tone="allow">
                          <IconCheck size={11} />
                          <span>Libera apps: {pol.allowed_apps.join(', ')}</span>
                        </RuleChip>
                      )}
                    </ChipList>

                    <PolicyFoot>
                      <span>
                        Camadas:{' '}
                        {[
                          Number(pol.enforce_browser_policies) ? 'Navegadores (HKLM)' : null,
                          Number(pol.enforce_hosts_file) ? 'Arquivo hosts' : null,
                          Number(pol.enforce_process_guard) ? 'Guarda de processos' : null,
                        ]
                          .filter(Boolean)
                          .join(' · ') || 'Apenas exceção'}
                      </span>
                      <span>
                        <IconClock size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                        Conformidade: <strong>{pol.synced_machines_count ?? 0}</strong> de{' '}
                        <strong>{pol.affected_machines_count ?? 0}</strong> estações sincronizadas
                      </span>
                    </PolicyFoot>
                  </PolicyCard>
                );
              })}
            </PolicyList>
          )}
            </>
          )}
        </CardBody>
      </SurfaceCard>

      {/* MODAL CRIAR / EDITAR POLÍTICA */}
      {editor && (
        <ModalBackdrop onClick={() => !editor.busy && setEditor(null)}>
          <ModalCard
            data-policy-modal="true"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="m-head">
              <h3>{editor.mode === 'EDIT' ? 'Editar política de bloqueio' : 'Nova política de bloqueio'}</h3>
              <GhostBtn type="button" onClick={() => !editor.busy && setEditor(null)}>
                <IconClose size={14} />
              </GhostBtn>
            </div>

            <form onSubmit={handleSavePolicy} style={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1 }}>
              <div className="m-body">
                {editor.error && (
                  <NoticeBar $type="error">
                    <IconAlertTriangle size={15} />
                    <span>{editor.error}</span>
                  </NoticeBar>
                )}

                <FormRow2>
                  <Field>
                    <label htmlFor="pol-name">Nome da política</label>
                    <input
                      id="pol-name"
                      type="text"
                      required
                      maxLength={120}
                      placeholder="Ex.: Padrão Rede — Redes Sociais e Jogos"
                      value={editor.name}
                      onChange={(e) => setEditor((p) => ({ ...p, name: e.target.value }))}
                    />
                  </Field>
                  <Field>
                    <label htmlFor="pol-desc">Descrição (opcional)</label>
                    <input
                      id="pol-desc"
                      type="text"
                      maxLength={255}
                      placeholder="Motivo operacional ou setor abrangido"
                      value={editor.description}
                      onChange={(e) => setEditor((p) => ({ ...p, description: e.target.value }))}
                    />
                  </Field>
                </FormRow2>

                <FormRow2>
                  <Field>
                    <label htmlFor="pol-scope-type">Escopo de aplicação</label>
                    <select
                      id="pol-scope-type"
                      value={editor.scope_type}
                      onChange={(e) =>
                        setEditor((p) => ({ ...p, scope_type: e.target.value, scope_id: '' }))
                      }
                    >
                      <option value="GLOBAL">Global — Todos os computadores da rede</option>
                      <option value="UNIT">Unidade específica</option>
                      <option value="SECTOR">Setor / Sala específica</option>
                      <option value="MACHINE">Computador específico</option>
                    </select>
                  </Field>

                  {editor.scope_type !== 'GLOBAL' && (
                    <Field>
                      <label htmlFor="pol-scope-id">
                        {editor.scope_type === 'UNIT'
                          ? 'Selecione a unidade'
                          : editor.scope_type === 'SECTOR'
                            ? 'Selecione o setor'
                            : 'Selecione o computador'}
                      </label>
                      <select
                        id="pol-scope-id"
                        required
                        value={editor.scope_id}
                        onChange={(e) => setEditor((p) => ({ ...p, scope_id: e.target.value }))}
                      >
                        <option value="">Escolha…</option>
                        {editor.scope_type === 'UNIT' &&
                          sortByLabel(units, (u) => u.name).map((u) => (
                            <option key={u.id} value={u.id}>
                              {fixTextEncoding(u.name)} ({u.code})
                            </option>
                          ))}
                        {editor.scope_type === 'SECTOR' &&
                          allSectorsFlat.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.unitName} · {s.name}
                            </option>
                          ))}
                        {editor.scope_type === 'MACHINE' &&
                          sortByLabel(allMachines, (m) => m.hostname).map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.hostname} ({fixTextEncoding(m.unit_name || '')} ·{' '}
                              {fixTextEncoding(m.sector_name || '')})
                            </option>
                          ))}
                      </select>
                    </Field>
                  )}
                </FormRow2>

                {/* BLOCO 1: SITES */}
                <SectionBox>
                  <div className="sec-title">
                    <span>Bloqueio de sites (Web)</span>
                    <span style={{ fontSize: '0.7rem', color: '#5B655F', fontWeight: 500 }}>
                      Exceções em escopo menor sempre vencem bloqueios globais
                    </span>
                  </div>

                  <Field>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <label style={{ margin: 0 }}>Categorias prontas (1 clique)</label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <MiniLinkBtn
                          type="button"
                          data-select-all-cats="true"
                          onClick={
                            editor.block_categories.length === (catalog.categories || []).length &&
                            (catalog.categories || []).length > 0
                              ? clearCategoriesInEditor
                              : selectAllCategoriesInEditor
                          }
                        >
                          {editor.block_categories.length === (catalog.categories || []).length &&
                          (catalog.categories || []).length > 0
                            ? 'Limpar seleção'
                            : 'Selecionar todas'}
                        </MiniLinkBtn>
                        {editor.block_categories.length > 0 && (
                          <MiniLinkBtn
                            type="button"
                            data-preview-selected-cats="true"
                            onClick={() =>
                              setInspectedCatKey((cur) => (cur === '__SELECTED__' ? null : '__SELECTED__'))
                            }
                          >
                            <IconEye size={12} />
                            <span>
                              {inspectedCatKey === '__SELECTED__'
                                ? 'Ocultar sites'
                                : `Ver sites selecionados (${
                                    new Set(
                                      (catalog.categories || [])
                                        .filter((c) => editor.block_categories.includes(c.key))
                                        .flatMap((c) => c.domains || [])
                                    ).size
                                  })`}
                            </span>
                          </MiniLinkBtn>
                        )}
                      </div>
                    </div>
                    <ChipList>
                      {(catalog.categories || []).map((cat) => {
                        const active = editor.block_categories.includes(cat.key);
                        const inspected = inspectedCatKey === cat.key;
                        return (
                          <CatChipGroup key={cat.key} $active={active} $inspected={inspected}>
                            <button
                              type="button"
                              className="cat-main-btn"
                              data-cat-chip={cat.key}
                              title={cat.description}
                              onClick={() => toggleCategoryInEditor(cat.key)}
                            >
                              {active ? <IconCheck size={12} /> : <IconBan size={12} />}
                              <span>
                                {fixTextEncoding(cat.label)} ({(cat.domains || []).length})
                              </span>
                            </button>
                            <button
                              type="button"
                              className="cat-eye-btn"
                              data-inspect-cat={cat.key}
                              title={`Ver os ${(cat.domains || []).length} sites dentro de ${fixTextEncoding(cat.label)}`}
                              aria-label={`Ver sites de ${fixTextEncoding(cat.label)}`}
                              onClick={() =>
                                setInspectedCatKey((cur) => (cur === cat.key ? null : cat.key))
                              }
                            >
                              <IconEye size={12} />
                            </button>
                          </CatChipGroup>
                        );
                      })}
                    </ChipList>

                    {inspectedCatKey && (() => {
                      const isAllSel = inspectedCatKey === '__SELECTED__';
                      const targetCat = isAllSel
                        ? null
                        : (catalog.categories || []).find((c) => c.key === inspectedCatKey);
                      const previewDomains = isAllSel
                        ? [
                            ...new Set(
                              (catalog.categories || [])
                                .filter((c) => editor.block_categories.includes(c.key))
                                .flatMap((c) => c.domains || [])
                            ),
                          ].sort()
                        : targetCat?.domains || [];
                      const previewTitle = isAllSel
                        ? `Sites incluídos nas ${editor.block_categories.length} categoria(s) selecionadas (${previewDomains.length})`
                        : `${fixTextEncoding(targetCat?.label || '')} — ${previewDomains.length} sites incluídos`;
                      if (!isAllSel && !targetCat) return null;
                      return (
                        <InlineCatPreview data-inline-cat-preview="true">
                          <div className="ip-head">
                            <strong>{previewTitle}</strong>
                            <div className="ip-actions">
                              {isAdmin && targetCat && (
                                <MiniLinkBtn
                                  type="button"
                                  onClick={() => openEditCategoryModal(targetCat)}
                                >
                                  <IconEdit size={11} />
                                  <span>Editar esta categoria</span>
                                </MiniLinkBtn>
                              )}
                              <MiniLinkBtn type="button" onClick={() => setInspectedCatKey(null)}>
                                Fechar
                              </MiniLinkBtn>
                            </div>
                          </div>
                          <DomainChipWrap>
                            {previewDomains.map((d) => (
                              <DomainTag key={`prev-${d}`}>{d}</DomainTag>
                            ))}
                          </DomainChipWrap>
                        </InlineCatPreview>
                      );
                    })()}
                  </Field>

                  <FormRow2>
                    <Field>
                      <label htmlFor="pol-blocked-domains">Domínios bloqueados personalizados</label>
                      <textarea
                        id="pol-blocked-domains"
                        placeholder={'tiktok.com\nbet365.com'}
                        value={editor.blocked_domains_text}
                        onChange={(e) =>
                          setEditor((p) => ({ ...p, blocked_domains_text: e.target.value }))
                        }
                      />
                      <span className="hint">Um por linha ou separados por vírgula.</span>
                    </Field>
                    <Field>
                      <label htmlFor="pol-allowed-domains">Exceções liberadas (Allowlist)</label>
                      <textarea
                        id="pol-allowed-domains"
                        placeholder={'youtube.com\nweb.whatsapp.com'}
                        value={editor.allowed_domains_text}
                        onChange={(e) =>
                          setEditor((p) => ({ ...p, allowed_domains_text: e.target.value }))
                        }
                      />
                      <span className="hint">
                        Libera estes domínios mesmo se bloqueados em política global/unidade.
                      </span>
                    </Field>
                  </FormRow2>
                </SectionBox>

                {/* BLOCO 2: PROGRAMAS */}
                <SectionBox>
                  <div className="sec-title">
                    <span>Bloqueio de programas (Windows .exe)</span>
                    <span style={{ fontSize: '0.7rem', color: '#1F513B', fontWeight: 600 }}>
                      Processos críticos do Windows e Pulso RMM são sempre protegidos
                    </span>
                  </div>

                  <Field>
                    <label>Atalhos rápidos de aplicativos</label>
                    <ChipList>
                      {(catalog.suggested_apps || []).map((app) => {
                        const active = editorAppsLower.has(app.exe.toLowerCase());
                        return (
                          <ToggleChip
                            key={app.exe}
                            type="button"
                            data-app-chip={app.exe}
                            $active={active}
                            $tone="app"
                            onClick={() => toggleSuggestedAppInEditor(app.exe)}
                          >
                            {active ? <IconCheck size={12} /> : <IconPlus size={12} />}
                            <span>{app.label}</span>
                          </ToggleChip>
                        );
                      })}
                    </ChipList>
                  </Field>

                  <FormRow2>
                    <Field>
                      <label htmlFor="pol-blocked-apps">Executáveis bloqueados</label>
                      <textarea
                        id="pol-blocked-apps"
                        placeholder={'steam.exe\ndiscord.exe'}
                        value={editor.blocked_apps_text}
                        onChange={(e) =>
                          setEditor((p) => ({ ...p, blocked_apps_text: e.target.value }))
                        }
                      />
                      <span className="hint">
                        O agente verifica o nome do processo e o OriginalFilename (anti-renomeação).
                      </span>
                    </Field>
                    <Field>
                      <label htmlFor="pol-allowed-apps">Exceções de programas liberados</label>
                      <textarea
                        id="pol-allowed-apps"
                        placeholder={'whatsapp.exe'}
                        value={editor.allowed_apps_text}
                        onChange={(e) =>
                          setEditor((p) => ({ ...p, allowed_apps_text: e.target.value }))
                        }
                      />
                      <span className="hint">Libera o programa neste escopo específico.</span>
                    </Field>
                  </FormRow2>
                </SectionBox>

                {/* BLOCO 3: CAMADAS DE ENFORCEMENT */}
                <SectionBox>
                  <div className="sec-title">
                    <span>Camadas de aplicação no agente Windows (v2.8.0+)</span>
                  </div>
                  <CheckRow>
                    <input
                      type="checkbox"
                      checked={editor.enforce_browser_policies}
                      onChange={(e) =>
                        setEditor((p) => ({ ...p, enforce_browser_policies: e.target.checked }))
                      }
                    />
                    <div>
                      <strong>Políticas nativas de Chrome, Edge e Firefox (HKLM)</strong>
                      <span className="sub">
                        Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin.
                      </span>
                    </div>
                  </CheckRow>
                  <CheckRow>
                    <input
                      type="checkbox"
                      checked={editor.enforce_hosts_file}
                      onChange={(e) =>
                        setEditor((p) => ({ ...p, enforce_hosts_file: e.target.checked }))
                      }
                    />
                    <div>
                      <strong>Bloco gerenciado no arquivo hosts do Windows</strong>
                      <span className="sub">
                        Cobre aplicativos fora do navegador preservando entradas manuais existentes.
                      </span>
                    </div>
                  </CheckRow>
                  <CheckRow>
                    <input
                      type="checkbox"
                      checked={editor.enforce_process_guard}
                      onChange={(e) =>
                        setEditor((p) => ({ ...p, enforce_process_guard: e.target.checked }))
                      }
                    />
                    <div>
                      <strong>Bloqueio ativo de processos + aviso transparente na bandeja</strong>
                      <span className="sub">
                        Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD).
                      </span>
                    </div>
                  </CheckRow>
                </SectionBox>
              </div>

              <div className="m-foot">
                <GhostBtn type="button" disabled={editor.busy} onClick={() => setEditor(null)}>
                  Cancelar
                </GhostBtn>
                <PrimaryBtn type="submit" data-policy-save-btn="true" disabled={editor.busy}>
                  {editor.busy ? 'Salvando…' : editor.mode === 'EDIT' ? 'Salvar alterações' : 'Criar e aplicar'}
                </PrimaryBtn>
              </div>
            </form>
          </ModalCard>
        </ModalBackdrop>
      )}

      {/* MODAL CRIAR / EDITAR CATEGORIA DE SITES (Ciclo #70.2) */}
      {catEditor && (
        <ModalBackdrop style={{ zIndex: 980 }} onClick={() => !catEditor.busy && setCatEditor(null)}>
          <ModalCard
            style={{ width: 'min(620px, 100%)' }}
            data-category-modal="true"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="m-head">
              <h3>
                {catEditor.mode === 'EDIT'
                  ? `Editar categoria — ${fixTextEncoding(catEditor.label)}`
                  : 'Nova categoria de sites'}
              </h3>
              <GhostBtn type="button" onClick={() => !catEditor.busy && setCatEditor(null)}>
                <IconClose size={14} />
              </GhostBtn>
            </div>
            <form
              onSubmit={handleSaveCategory}
              style={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1 }}
            >
              <div className="m-body">
                {catEditor.error && (
                  <NoticeBar $type="error">
                    <IconAlertTriangle size={15} />
                    <span>{catEditor.error}</span>
                  </NoticeBar>
                )}

                <FormRow2>
                  <Field>
                    <label htmlFor="cat-label">Nome da categoria</label>
                    <input
                      id="cat-label"
                      type="text"
                      required
                      maxLength={80}
                      placeholder="Ex.: Compras Online"
                      value={catEditor.label}
                      onChange={(e) => setCatEditor((p) => ({ ...p, label: e.target.value }))}
                    />
                  </Field>
                  <Field>
                    <label htmlFor="cat-desc">Descrição (opcional)</label>
                    <input
                      id="cat-desc"
                      type="text"
                      maxLength={255}
                      placeholder="Ex.: Marketplaces e lojas virtuais"
                      value={catEditor.description}
                      onChange={(e) => setCatEditor((p) => ({ ...p, description: e.target.value }))}
                    />
                  </Field>
                </FormRow2>

                <Field>
                  <label>
                    Sites nesta categoria ({catEditor.domains.length}) — clique no × para remover
                  </label>
                  {catEditor.domains.length === 0 ? (
                    <span className="hint">
                      Nenhum domínio adicionado ainda. Informe os domínios abaixo.
                    </span>
                  ) : (
                    <DomainChipWrap>
                      {catEditor.domains.map((dom) => (
                        <DomainTag key={`ed-${dom}`}>
                          <span>{dom}</span>
                          <button
                            type="button"
                            data-remove-cat-domain={dom}
                            aria-label={`Remover ${dom}`}
                            onClick={() => removeDomainFromCatEditor(dom)}
                          >
                            ×
                          </button>
                        </DomainTag>
                      ))}
                    </DomainChipWrap>
                  )}
                </Field>

                <Field>
                  <label htmlFor="cat-add-domains">Adicionar novos sites</label>
                  <textarea
                    id="cat-add-domains"
                    placeholder={'mercadolivre.com.br\nshopee.com.br, shein.com'}
                    value={catEditor.addInput}
                    onChange={(e) => setCatEditor((p) => ({ ...p, addInput: e.target.value }))}
                  />
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span className="hint">
                      Um por linha ou vírgula (também entram automaticamente ao salvar).
                    </span>
                    <MiniLinkBtn
                      type="button"
                      data-cat-add-btn="true"
                      onClick={addDomainsToCatEditor}
                    >
                      <IconPlus size={11} />
                      <span>Incluir na lista</span>
                    </MiniLinkBtn>
                  </div>
                </Field>
              </div>
              <div className="m-foot">
                <GhostBtn type="button" disabled={catEditor.busy} onClick={() => setCatEditor(null)}>
                  Cancelar
                </GhostBtn>
                <PrimaryBtn type="submit" data-category-save-btn="true" disabled={catEditor.busy}>
                  {catEditor.busy ? 'Salvando…' : 'Salvar categoria'}
                </PrimaryBtn>
              </div>
            </form>
          </ModalCard>
        </ModalBackdrop>
      )}

      {/* MODAL CONFIRMAR EXCLUSÃO DE CATEGORIA PERSONALIZADA */}
      {catDeleteTarget && (
        <ModalBackdrop onClick={() => !catBusyKey && setCatDeleteTarget(null)}>
          <ModalCard
            style={{ width: 'min(440px, 100%)' }}
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="m-head">
              <h3>Excluir categoria personalizada</h3>
              <GhostBtn type="button" onClick={() => !catBusyKey && setCatDeleteTarget(null)}>
                <IconClose size={14} />
              </GhostBtn>
            </div>
            <div className="m-body">
              <p style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                Deseja excluir a categoria{' '}
                <strong>{fixTextEncoding(catDeleteTarget.label)}</strong>? Ela só poderá ser
                removida se não estiver vinculada a nenhuma política.
              </p>
            </div>
            <div className="m-foot">
              <GhostBtn type="button" disabled={Boolean(catBusyKey)} onClick={() => setCatDeleteTarget(null)}>
                Cancelar
              </GhostBtn>
              <PrimaryBtn
                type="button"
                data-category-confirm-delete="true"
                style={{ background: '#C81E1E' }}
                disabled={Boolean(catBusyKey)}
                onClick={handleConfirmDeleteCategory}
              >
                Excluir categoria
              </PrimaryBtn>
            </div>
          </ModalCard>
        </ModalBackdrop>
      )}

      {/* MODAL CONFIRMAR EXCLUSÃO */}
      {deleteTarget && (
        <ModalBackdrop onClick={() => !deleteBusy && setDeleteTarget(null)}>
          <ModalCard
            style={{ width: 'min(440px, 100%)' }}
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="m-head">
              <h3>Excluir política de bloqueio</h3>
              <GhostBtn type="button" onClick={() => !deleteBusy && setDeleteTarget(null)}>
                <IconClose size={14} />
              </GhostBtn>
            </div>
            <div className="m-body">
              <p style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                Deseja excluir a política <strong>{fixTextEncoding(deleteTarget.name)}</strong>?
                Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos
                desta regra no próximo polling.
              </p>
            </div>
            <div className="m-foot">
              <GhostBtn type="button" disabled={deleteBusy} onClick={() => setDeleteTarget(null)}>
                Cancelar
              </GhostBtn>
              <PrimaryBtn
                type="button"
                data-policy-confirm-delete="true"
                style={{ background: '#C81E1E' }}
                disabled={deleteBusy}
                onClick={handleConfirmDelete}
              >
                {deleteBusy ? 'Excluindo…' : 'Excluir política'}
              </PrimaryBtn>
            </div>
          </ModalCard>
        </ModalBackdrop>
      )}
    </Stack>
  );
}
