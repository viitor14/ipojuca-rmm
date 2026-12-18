import React, { useCallback, useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import { comparePtBr, sortByLabel } from '../utils/sortOptions';
import { rmmApi } from '../services/api';
import {
  IconMoon,
  IconShieldCheck,
  IconPlus,
  IconEdit,
  IconTrash,
  IconPause,
  IconPlay,
  IconClose,
  IconCheck,
  IconClock,
  IconPower,
  IconAlertTriangle,
} from './Icons';

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SafetyBanner = styled.div`
  padding: 12px 15px;
  border-radius: 9px;
  background: rgba(45, 106, 79, 0.08);
  border: 1px solid rgba(45, 106, 79, 0.24);
  color: #164e35;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.77rem;
  line-height: 1.45;

  strong {
    color: #123e2a;
  }
`;

const Card = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
`;

const CardHead = styled.div`
  padding: 14px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
    font-size: 0.94rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.brandPrimary};
  background: ${({ theme }) => theme.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.77rem;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const SecondaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.77rem;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const IconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ $danger, theme }) => ($danger ? '#B91C1C' : theme.colors.textPrimary)};
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({ $danger, theme }) =>
      $danger ? 'rgba(200, 30, 30, 0.09)' : theme.colors.bgSurfaceHover};
  }
`;

const Notice = styled.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({ $err }) => ($err ? 'rgba(200,30,30,0.09)' : 'rgba(31,122,84,0.10)')};
  color: ${({ $err }) => ($err ? '#991B1B' : '#166534')};
  border: 1px solid ${({ $err }) => ($err ? 'rgba(200,30,30,0.24)' : 'rgba(31,122,84,0.24)')};
`;

const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.77rem;

  thead th {
    text-align: left;
    padding: 9px 12px;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textSecondary};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 10px 12px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .mono {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
  }
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({ $tone }) =>
    $tone === 'ok'
      ? 'rgba(31, 122, 84, 0.12)'
      : $tone === 'warn'
        ? 'rgba(217, 119, 6, 0.13)'
        : $tone === 'info'
          ? 'rgba(29, 78, 216, 0.11)'
          : 'rgba(100, 116, 139, 0.13)'};
  color: ${({ $tone }) =>
    $tone === 'ok'
      ? '#166534'
      : $tone === 'warn'
        ? '#92400E'
        : $tone === 'info'
          ? '#1E40AF'
          : '#475569'};
`;

const FormBox = styled.form`
  padding: 16px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
    .span2 {
      grid-column: auto;
    }
  }

  .span2 {
    grid-column: span 2;
  }

  .full {
    grid-column: 1 / -1;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  input[type='text'],
  input[type='date'],
  input[type='time'],
  input[type='number'],
  select {
    height: 34px;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.79rem;
    padding: 0 9px;
  }

  .check-line {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-weight: 600;
  }
`;

const DaysRow = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;

  button {
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textSecondary};
    border-radius: 6px;
    padding: 4px 10px;
    font-size: 0.73rem;
    font-weight: 600;
    cursor: pointer;

    &.active {
      background: ${({ theme }) => theme.colors.brandPrimary};
      border-color: ${({ theme }) => theme.colors.brandPrimary};
      color: #ffffff;
    }
  }
`;

const WEEKDAYS = [
  { id: 1, label: 'Seg' },
  { id: 2, label: 'Ter' },
  { id: 3, label: 'Qua' },
  { id: 4, label: 'Qui' },
  { id: 5, label: 'Sex' },
  { id: 6, label: 'Sáb' },
  { id: 7, label: 'Dom' },
];

const SCOPE_LABELS = {
  GLOBAL: 'Global',
  UNIT: 'Unidade',
  SECTOR: 'Setor',
  MACHINE: 'Estação',
};

const EVENT_LABELS = {
  SCHEDULED_SHUTDOWN: { label: 'Desligamento executado', tone: 'ok' },
  USER_DEFERRED: { label: 'Adiado pelo usuário', tone: 'warn' },
  CANCELLED_ACTIVE_SESSION: { label: 'Cancelado (em uso)', tone: 'info' },
  SKIPPED_PROTECTED: { label: 'Poupado (protegido)', tone: 'muted' },
};

const EMPTY_FORM = {
  id: null,
  name: '',
  scope_type: 'GLOBAL',
  scope_id: '',
  schedule_mode: 'WEEKLY', // 'WEEKLY' | 'ONE_TIME'
  shutdown_time: '18:30',
  days_of_week: [1, 2, 3, 4, 5],
  one_time_date: '',
  action_type: 'SHUTDOWN',
  warning_minutes: 5,
  allow_user_defer: true,
  defer_minutes: 60,
  max_defers_per_day: 2,
  respect_unit_24h: true,
  is_enabled: true,
};

function formatTime24Input(raw, prev = '') {
  const clean = String(raw || '').replace(/[^\d:]/g, '');
  const digits = clean.replace(/:/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}:${digits.slice(2)}`;
  }
  if (digits.length === 2 && clean.endsWith(':') && clean.length >= String(prev).length) {
    return `${digits}:`;
  }
  return digits;
}

function normalizeTime24OnBlur(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 4);
  if (digits.length === 4) return `${digits.slice(0, 2)}:${digits.slice(2)}`;
  if (digits.length === 3) return `0${digits[0]}:${digits.slice(1)}`;
  return String(raw || '').trim();
}

function parseDaysArray(raw) {
  if (Array.isArray(raw)) {
    const nums = [...new Set(raw.map(Number).filter((n) => n >= 1 && n <= 7))].sort((a, b) => a - b);
    return nums.length > 0 ? nums : [1, 2, 3, 4, 5];
  }
  const str = String(raw || '').trim();
  if (!str) return [1, 2, 3, 4, 5];
  const nums = [
    ...new Set(
      str
        .split(',')
        .map((x) => Number(x.trim()))
        .filter((n) => n >= 1 && n <= 7)
    ),
  ].sort((a, b) => a - b);
  return nums.length > 0 ? nums : [1, 2, 3, 4, 5];
}

function formatDays(days) {
  const sorted = parseDaysArray(days);
  if (sorted.join(',') === '1,2,3,4,5') return 'Seg–Sex';
  if (sorted.join(',') === '1,2,3,4,5,6,7') return 'Todos os dias';
  return sorted
    .map((d) => WEEKDAYS.find((w) => w.id === d)?.label || String(d))
    .join(', ');
}

function resolveScopeLabel(s) {
  if (s.scope_type === 'MACHINE') return s.machine_hostname || `Estação #${s.machine_id}`;
  if (s.scope_type === 'SECTOR') return s.sector_name || `Setor #${s.sector_id}`;
  if (s.scope_type === 'UNIT') return s.unit_name || `Unidade #${s.unit_id}`;
  return 'Toda a rede';
}

function fmtDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('pt-BR', { timeZone: 'America/Recife' });
}

export function PowerSchedulesSection({
  token,
  currentUser,
  units = [],
  allMachines = [],
  powerSyncNonce = 0,
}) {
  const isAdmin = currentUser?.role === 'ADMIN_N2';
  const [schedules, setSchedules] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [bulkForm, setBulkForm] = useState({
    scope_type: 'UNIT',
    scope_id: '',
    delay_seconds: 60,
    skip_active_users: true,
    respect_unit_24h: true,
    reason: '',
    confirmOpen: false,
    busy: false,
  });

  const sectors = useMemo(() => {
    const map = new Map();
    for (const m of allMachines) {
      if (m.sector_id && !map.has(Number(m.sector_id))) {
        map.set(Number(m.sector_id), {
          id: Number(m.sector_id),
          name: fixTextEncoding(m.sector_name || `Setor #${m.sector_id}`),
          unitName: fixTextEncoding(m.unit_name || ''),
        });
      }
    }
    return [...map.values()].sort((a, b) => comparePtBr(a.name, b.name));
  }, [allMachines]);

  const loadSchedules = useCallback(async () => {
    if (!token) return;
    try {
      const res = await rmmApi.getPowerSchedules(token);
      setSchedules(Array.isArray(res.schedules) ? res.schedules : []);
      setEvents(Array.isArray(res.recent_events) ? res.recent_events : []);
    } catch (err) {
      setNotice({ err: true, text: err.message || 'Falha ao carregar agendas de desligamento.' });
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadSchedules();
  }, [loadSchedules, powerSyncNonce]);

  function openNewForm() {
    setNotice(null);
    setForm({ ...EMPTY_FORM });
    setShowForm(true);
  }

  function openEditForm(s) {
    setNotice(null);
    const targetId =
      s.scope_type === 'UNIT'
        ? s.unit_id
        : s.scope_type === 'SECTOR'
          ? s.sector_id
          : s.scope_type === 'MACHINE'
            ? s.machine_id
            : '';
    const hasOneTimeDate = Boolean(s.one_time_date);
    setForm({
      id: s.id,
      name: s.name || '',
      scope_type: s.scope_type || 'GLOBAL',
      scope_id: targetId ? String(targetId) : '',
      schedule_mode: hasOneTimeDate ? 'ONE_TIME' : 'WEEKLY',
      shutdown_time: s.shutdown_time || '18:30',
      days_of_week: parseDaysArray(s.days_of_week),
      one_time_date: s.one_time_date || '',
      action_type: s.action_type || 'SHUTDOWN',
      warning_minutes: Number(s.warning_minutes ?? 5),
      allow_user_defer: Boolean(s.allow_user_defer),
      defer_minutes: Number(s.defer_minutes ?? 60),
      max_defers_per_day: Number(s.max_defers_per_day ?? 2),
      respect_unit_24h: Boolean(s.respect_unit_24h),
      is_enabled: Boolean(s.is_enabled),
    });
    setShowForm(true);
  }

  function toggleDay(dayId) {
    setForm((prev) => {
      const has = prev.days_of_week.includes(dayId);
      const next = has
        ? prev.days_of_week.filter((d) => d !== dayId)
        : [...prev.days_of_week, dayId].sort((a, b) => a - b);
      return { ...prev, days_of_week: next.length > 0 ? next : prev.days_of_week };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isAdmin || saving) return;
    const normalizedTime = normalizeTime24OnBlur(form.shutdown_time);
    if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(normalizedTime)) {
      setNotice({
        err: true,
        text: 'Horário inválido. Informe no formato 24 horas entre 00:00 e 23:59 (ex.: 11:20 ou 18:30).',
      });
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      const targetNum = form.scope_id ? Number(form.scope_id) : null;
      const payload = {
        name: form.name.trim(),
        scope_type: form.scope_type,
        unit_id: form.scope_type === 'UNIT' ? targetNum : null,
        sector_id: form.scope_type === 'SECTOR' ? targetNum : null,
        machine_id: form.scope_type === 'MACHINE' ? targetNum : null,
        shutdown_time: normalizedTime,
        days_of_week: form.days_of_week,
        one_time_date:
          form.schedule_mode === 'ONE_TIME' && form.one_time_date
            ? form.one_time_date
            : null,
        action_type: form.action_type,
        warning_minutes: Number(form.warning_minutes),
        allow_user_defer: Boolean(form.allow_user_defer),
        defer_minutes: Number(form.defer_minutes),
        max_defers_per_day: Number(form.max_defers_per_day),
        respect_unit_24h: Boolean(form.respect_unit_24h),
        is_enabled: Boolean(form.is_enabled),
      };
      if (form.id) {
        await rmmApi.updatePowerShutdownSchedule(token, form.id, payload);
        setNotice({ err: false, text: 'Agenda de desligamento atualizada e sincronizada com os agentes.' });
      } else {
        await rmmApi.createPowerShutdownSchedule(token, payload);
        setNotice({ err: false, text: 'Agenda de desligamento criada. Agentes v2.12+ sincronizam automaticamente.' });
      }
      setShowForm(false);
      await loadSchedules();
    } catch (err) {
      setNotice({ err: true, text: err.message || 'Não foi possível salvar a agenda.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleEnabled(s) {
    if (!isAdmin) return;
    setNotice(null);
    try {
      await rmmApi.updatePowerShutdownSchedule(token, s.id, { is_enabled: !s.is_enabled });
      await loadSchedules();
    } catch (err) {
      setNotice({ err: true, text: err.message || 'Falha ao alternar status da agenda.' });
    }
  }

  async function handleDelete(s) {
    if (!isAdmin) return;
    setNotice(null);
    try {
      await rmmApi.deletePowerShutdownSchedule(token, s.id);
      setNotice({ err: false, text: `Agenda "${s.name}" removida com sucesso.` });
      await loadSchedules();
    } catch (err) {
      setNotice({ err: true, text: err.message || 'Falha ao excluir agenda.' });
    }
  }

  async function handleBulkShutdownSubmit(e) {
    e.preventDefault();
    if (!isAdmin || bulkForm.busy) return;
    setNotice(null);
    if (String(bulkForm.reason || '').trim().length < 3) {
      setNotice({ err: true, text: 'Informe um motivo com ao menos 3 caracteres para o desligamento em lote.' });
      return;
    }
    if (!bulkForm.confirmOpen) {
      setBulkForm((prev) => ({ ...prev, confirmOpen: true }));
      return;
    }
    setBulkForm((prev) => ({ ...prev, busy: true }));
    try {
      const targetNum = bulkForm.scope_id ? Number(bulkForm.scope_id) : null;
      const res = await rmmApi.bulkShutdownPower(token, {
        scope_type: bulkForm.scope_type,
        unit_id: bulkForm.scope_type === 'UNIT' ? targetNum : null,
        sector_id: bulkForm.scope_type === 'SECTOR' ? targetNum : null,
        delay_seconds: Number(bulkForm.delay_seconds || 60),
        skip_active_users: Boolean(bulkForm.skip_active_users),
        respect_unit_24h: Boolean(bulkForm.respect_unit_24h),
        reason: bulkForm.reason.trim(),
      });
      setNotice({
        err: false,
        text: `Desligamento em lote enviado para ${res.dispatched_count} estação(ões) online. Poupadas: ${res.skipped_count} (offline: ${res.skipped_reasons?.offline || 0}, servidor: ${res.skipped_reasons?.server_protected || 0}, 24h: ${res.skipped_reasons?.unit_24h || 0}, em uso: ${res.skipped_reasons?.active_user || 0}).`,
      });
      setBulkForm((prev) => ({ ...prev, busy: false, confirmOpen: false, reason: '' }));
    } catch (err) {
      setNotice({ err: true, text: err.message || 'Falha ao executar desligamento em lote.' });
      setBulkForm((prev) => ({ ...prev, busy: false, confirmOpen: false }));
    }
  }

  return (
    <Wrap data-power-schedules-section="true">
      <SafetyBanner>
        <IconShieldCheck size={18} style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          <strong>Proteção automática ativa:</strong> unidades marcadas como <strong>24 horas (UPA/Hospital)</strong>{' '}
          e equipamentos com chassi <strong>Servidor</strong> nunca são desligados automaticamente. Antes de executar, o
          agente exibe um <strong>aviso com contagem regressiva</strong> na tela e permite ao profissional clicar em{' '}
          <strong>“Adiar”</strong> caso ainda esteja em atendimento. Precedência:{' '}
          <strong>Estação &gt; Setor &gt; Unidade &gt; Global</strong>.
        </div>
      </SafetyBanner>

      {notice && <Notice $err={notice.err}>{notice.text}</Notice>}

      <Card>
        <CardHead>
          <div>
            <h2>
              <IconMoon size={16} /> Agendas de Desligamento Automático
            </h2>
            <p>
              Programe horários fora do expediente para desligar ou hibernar estações automaticamente e reduzir a conta de luz.
            </p>
          </div>
          {isAdmin && (
            <PrimaryBtn type="button" onClick={openNewForm} data-power-new-btn="true">
              <IconPlus size={14} />
              <span>Nova agenda</span>
            </PrimaryBtn>
          )}
        </CardHead>

        {showForm && isAdmin && (
          <FormBox onSubmit={handleSubmit} data-power-schedule-form="true">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '0.84rem' }}>
                {form.id ? 'Editar agenda de desligamento' : 'Criar nova agenda de desligamento'}
              </strong>
              <IconBtn type="button" onClick={() => setShowForm(false)} title="Fechar formulário">
                <IconClose size={13} />
              </IconBtn>
            </div>

            <FormGrid>
              <label className="span2">
                Nome da agenda
                <input
                  type="text"
                  required
                  data-power-input="name"
                  placeholder="Ex.: Desligamento Noturno USFs (18:30)"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label>
                Horário local (formato 24h)
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    required
                    data-power-input="time"
                    placeholder="18:30"
                    title="Informe no formato 24 horas (ex.: 11:20 para manhã, 18:30 para noite)"
                    value={form.shutdown_time}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        shutdown_time: formatTime24Input(e.target.value, prev.shutdown_time),
                      }))
                    }
                    onBlur={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        shutdown_time: normalizeTime24OnBlur(e.target.value),
                      }))
                    }
                    style={{ width: '100%', paddingRight: 42, fontVariantNumeric: 'tabular-nums' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      right: 8,
                      fontSize: '0.66rem',
                      fontWeight: 700,
                      color: '#64748B',
                      background: '#F1F5F2',
                      borderRadius: 4,
                      padding: '2px 5px',
                      pointerEvents: 'none',
                    }}
                  >
                    24h
                  </span>
                </div>
              </label>

              <label>
                Escopo
                <select
                  data-power-input="scope_type"
                  value={form.scope_type}
                  onChange={(e) => setForm({ ...form, scope_type: e.target.value, scope_id: '' })}
                >
                  <option value="GLOBAL">Global (toda a rede)</option>
                  <option value="UNIT">Unidade específica</option>
                  <option value="SECTOR">Setor específico</option>
                  <option value="MACHINE">Estação específica</option>
                </select>
              </label>

              {form.scope_type !== 'GLOBAL' && (
                <label className="span2">
                  Alvo ({SCOPE_LABELS[form.scope_type]})
                  <select
                    required
                    data-power-input="scope_id"
                    value={form.scope_id}
                    onChange={(e) => setForm({ ...form, scope_id: e.target.value })}
                  >
                    <option value="">Selecione...</option>
                    {form.scope_type === 'UNIT' &&
                      sortByLabel(units, (u) => u.name).map((u) => (
                        <option key={u.id} value={u.id}>
                          {fixTextEncoding(u.name)} ({fixTextEncoding(u.neighborhood || 'Ipojuca')})
                        </option>
                      ))}
                    {form.scope_type === 'SECTOR' &&
                      sectors.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.unitName}
                        </option>
                      ))}
                    {form.scope_type === 'MACHINE' &&
                      sortByLabel(
                        allMachines.filter((m) => Number(m.is_revoked || 0) !== 1),
                        (m) => m.hostname
                      ).map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.hostname} ({fixTextEncoding(m.unit_name || '')})
                          </option>
                        ))}
                  </select>
                </label>
              )}

              <label>
                Ação no Windows
                <select
                  value={form.action_type}
                  onChange={(e) => setForm({ ...form, action_type: e.target.value })}
                >
                  <option value="SHUTDOWN">Desligar (economia total)</option>
                  <option value="HIBERNATE">Hibernar (preserva abas)</option>
                </select>
              </label>

              <label>
                Aviso prévio na tela (min)
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={form.warning_minutes}
                  onChange={(e) => setForm({ ...form, warning_minutes: Number(e.target.value) })}
                />
              </label>

              <label>
                Adiamento (min) / Máx. por dia
                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    type="number"
                    min={15}
                    max={180}
                    disabled={!form.allow_user_defer}
                    value={form.defer_minutes}
                    onChange={(e) => setForm({ ...form, defer_minutes: Number(e.target.value) })}
                    style={{ width: '55%' }}
                  />
                  <input
                    type="number"
                    min={0}
                    max={5}
                    disabled={!form.allow_user_defer}
                    value={form.max_defers_per_day}
                    onChange={(e) => setForm({ ...form, max_defers_per_day: Number(e.target.value) })}
                    style={{ width: '45%' }}
                  />
                </div>
              </label>

              <label className="full">
                Frequência da programação
                <DaysRow style={{ marginBottom: 8 }}>
                  <button
                    type="button"
                    data-power-mode="WEEKLY"
                    className={form.schedule_mode === 'WEEKLY' ? 'active' : ''}
                    onClick={() => setForm({ ...form, schedule_mode: 'WEEKLY', one_time_date: '' })}
                  >
                    Semanal (recorrente)
                  </button>
                  <button
                    type="button"
                    data-power-mode="ONE_TIME"
                    className={form.schedule_mode === 'ONE_TIME' ? 'active' : ''}
                    onClick={() =>
                      setForm({
                        ...form,
                        schedule_mode: 'ONE_TIME',
                        one_time_date: form.one_time_date || new Date().toISOString().slice(0, 10),
                      })
                    }
                  >
                    Data única (pontual)
                  </button>
                </DaysRow>

                {form.schedule_mode === 'ONE_TIME' ? (
                  <input
                    type="date"
                    required
                    data-power-input="one_time_date"
                    min={new Date().toISOString().slice(0, 10)}
                    value={form.one_time_date}
                    onChange={(e) => setForm({ ...form, one_time_date: e.target.value })}
                    style={{ maxWidth: 220 }}
                  />
                ) : (
                  <DaysRow>
                    {WEEKDAYS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={form.days_of_week.includes(d.id) ? 'active' : ''}
                        onClick={() => toggleDay(d.id)}
                      >
                        {d.label}
                      </button>
                    ))}
                  </DaysRow>
                )}
              </label>

              <label className="check-line full">
                <input
                  type="checkbox"
                  checked={form.allow_user_defer}
                  onChange={(e) => setForm({ ...form, allow_user_defer: e.target.checked })}
                />
                Permitir que o profissional clique em “Adiar” na bandeja se estiver em atendimento
              </label>

              <label className="check-line full">
                <input
                  type="checkbox"
                  checked={form.respect_unit_24h}
                  onChange={(e) => setForm({ ...form, respect_unit_24h: e.target.checked })}
                />
                Poupar automaticamente unidades 24h (UPA / Hospital / Maternidade)
              </label>
            </FormGrid>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <PrimaryBtn type="submit" disabled={saving} data-power-save-btn="true">
                <IconCheck size={14} />
                <span>{saving ? 'Salvando...' : form.id ? 'Salvar alterações' : 'Criar agenda'}</span>
              </PrimaryBtn>
            </div>
          </FormBox>
        )}

        <div style={{ overflowX: 'auto' }}>
          <DataTable>
            <thead>
              <tr>
                <th>Agenda</th>
                <th>Escopo</th>
                <th>Horário &amp; Dias</th>
                <th>Aviso &amp; Adiamento</th>
                <th style={{ textAlign: 'right' }}>PCs Alvo</th>
                <th>Status</th>
                {isAdmin && <th style={{ textAlign: 'right' }}>Ações</th>}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} style={{ textAlign: 'center', padding: 18, color: '#64748B' }}>
                    Carregando agendas de desligamento...
                  </td>
                </tr>
              ) : schedules.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} style={{ textAlign: 'center', padding: 20, color: '#64748B' }}>
                    Nenhuma agenda de desligamento cadastrada. {isAdmin ? 'Clique em “Nova agenda” para programar o desligamento fora do expediente.' : ''}
                  </td>
                </tr>
              ) : (
                schedules.map((s) => (
                  <tr key={s.id} data-power-schedule-row={s.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{fixTextEncoding(s.name)}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748B' }}>
                        {s.action_type === 'HIBERNATE' ? 'Hibernar' : 'Desligar'}
                        {s.respect_unit_24h ? ' · Poupa 24h/UPA' : ''}
                      </div>
                    </td>
                    <td>
                      <Pill $tone="info">{SCOPE_LABELS[s.scope_type] || s.scope_type}</Pill>
                      <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: 2 }}>
                        {fixTextEncoding(resolveScopeLabel(s))}
                      </div>
                    </td>
                    <td>
                      <span className="mono" style={{ fontWeight: 700, fontSize: '0.84rem' }}>
                        {s.shutdown_time}
                      </span>
                      <div style={{ fontSize: '0.71rem', color: '#64748B' }}>
                        {s.one_time_date
                          ? `Pontual · ${s.one_time_date.split('-').reverse().join('/')}`
                          : formatDays(s.days_of_week)}
                      </div>
                    </td>
                    <td style={{ fontSize: '0.73rem', color: '#475569' }}>
                      Aviso {s.warning_minutes} min
                      <div>
                        {s.allow_user_defer
                          ? `Adiar ${s.defer_minutes} min (até ${s.max_defers_per_day}×/dia)`
                          : 'Sem adiamento'}
                      </div>
                    </td>
                    <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                      {Number(s.affected_machines_count || 0)}
                    </td>
                    <td>
                      <Pill $tone={s.is_enabled ? 'ok' : 'muted'}>
                        {s.is_enabled ? 'Ativa' : 'Pausada'}
                      </Pill>
                    </td>
                    {isAdmin && (
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <div style={{ display: 'inline-flex', gap: 5 }}>
                          <IconBtn
                            type="button"
                            data-power-toggle={s.id}
                            title={s.is_enabled ? 'Pausar agenda' : 'Reativar agenda'}
                            onClick={() => handleToggleEnabled(s)}
                          >
                            {s.is_enabled ? <IconPause size={12} /> : <IconPlay size={12} />}
                          </IconBtn>
                          <IconBtn type="button" title="Editar agenda" onClick={() => openEditForm(s)}>
                            <IconEdit size={12} />
                          </IconBtn>
                          <IconBtn
                            type="button"
                            $danger
                            title="Excluir agenda"
                            onClick={() => handleDelete(s)}
                          >
                            <IconTrash size={12} />
                          </IconBtn>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </DataTable>
        </div>
      </Card>

      {isAdmin && (
        <Card data-power-bulk-card="true">
          <CardHead>
            <div>
              <h2>
                <IconPower size={16} /> Desligamento Imediato em Lote (Ação Pontual · Admin N2)
              </h2>
              <p>
                Desliga agora todas as estações online do escopo escolhido com contagem regressiva na tela, pulando automaticamente Servidores e unidades 24h.
              </p>
            </div>
          </CardHead>

          <FormBox onSubmit={handleBulkShutdownSubmit} style={{ borderBottom: 'none' }}>
            <FormGrid>
              <label>
                Escopo
                <select
                  data-bulk-power-input="scope_type"
                  value={bulkForm.scope_type}
                  onChange={(e) =>
                    setBulkForm({ ...bulkForm, scope_type: e.target.value, scope_id: '', confirmOpen: false })
                  }
                >
                  <option value="UNIT">Unidade específica</option>
                  <option value="SECTOR">Setor específico</option>
                  <option value="GLOBAL">Toda a rede (exceto 24h/Servidores)</option>
                </select>
              </label>

              {bulkForm.scope_type !== 'GLOBAL' && (
                <label className="span2">
                  Alvo ({SCOPE_LABELS[bulkForm.scope_type]})
                  <select
                    required
                    data-bulk-power-input="scope_id"
                    value={bulkForm.scope_id}
                    onChange={(e) =>
                      setBulkForm({ ...bulkForm, scope_id: e.target.value, confirmOpen: false })
                    }
                  >
                    <option value="">Selecione...</option>
                    {bulkForm.scope_type === 'UNIT' &&
                      sortByLabel(units, (u) => u.name).map((u) => (
                        <option key={u.id} value={u.id}>
                          {fixTextEncoding(u.name)} ({fixTextEncoding(u.neighborhood || 'Ipojuca')})
                        </option>
                      ))}
                    {bulkForm.scope_type === 'SECTOR' &&
                      sectors.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.unitName}
                        </option>
                      ))}
                  </select>
                </label>
              )}

              <label>
                Contagem na tela
                <select
                  value={bulkForm.delay_seconds}
                  onChange={(e) =>
                    setBulkForm({ ...bulkForm, delay_seconds: Number(e.target.value), confirmOpen: false })
                  }
                >
                  <option value={30}>30 segundos</option>
                  <option value={60}>60 segundos</option>
                  <option value={120}>120 segundos</option>
                </select>
              </label>

              <label className="span2">
                Motivo do desligamento (obrigatório · Auditoria)
                <input
                  type="text"
                  required
                  data-bulk-power-input="reason"
                  placeholder="Ex.: Manutenção elétrica programada na unidade..."
                  value={bulkForm.reason}
                  onChange={(e) =>
                    setBulkForm({ ...bulkForm, reason: e.target.value, confirmOpen: false })
                  }
                />
              </label>

              <label className="check-line full">
                <input
                  type="checkbox"
                  checked={bulkForm.skip_active_users}
                  onChange={(e) =>
                    setBulkForm({ ...bulkForm, skip_active_users: e.target.checked, confirmOpen: false })
                  }
                />
                Poupar estações com usuário usando o computador agora (recomendado)
              </label>

              <label className="check-line full">
                <input
                  type="checkbox"
                  checked={bulkForm.respect_unit_24h}
                  onChange={(e) =>
                    setBulkForm({ ...bulkForm, respect_unit_24h: e.target.checked, confirmOpen: false })
                  }
                />
                Poupar unidades 24h (UPA / Hospital / Maternidade) e Servidores
              </label>
            </FormGrid>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.74rem', color: bulkForm.confirmOpen ? '#991B1B' : '#526056', display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: bulkForm.confirmOpen ? 700 : 500 }}>
                <IconAlertTriangle size={14} />
                {bulkForm.confirmOpen
                  ? 'Clique novamente em Confirmar desligamento em lote para enviar a ordem agora.'
                  : 'Servidores nunca são incluídos no desligamento em lote.'}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                {bulkForm.confirmOpen && (
                  <SecondaryBtn
                    type="button"
                    onClick={() => setBulkForm((prev) => ({ ...prev, confirmOpen: false }))}
                  >
                    Cancelar
                  </SecondaryBtn>
                )}
                <PrimaryBtn
                  type="submit"
                  disabled={bulkForm.busy}
                  data-bulk-power-submit="true"
                  style={bulkForm.confirmOpen ? { background: '#C81E1E', borderColor: '#C81E1E' } : undefined}
                >
                  <IconPower size={14} />
                  <span>
                    {bulkForm.busy
                      ? 'Enviando...'
                      : bulkForm.confirmOpen
                        ? 'Confirmar desligamento em lote'
                        : 'Desligar estações online'}
                  </span>
                </PrimaryBtn>
              </div>
            </div>
          </FormBox>
        </Card>
      )}

      <Card>
        <CardHead>
          <div>
            <h2>
              <IconClock size={16} /> Histórico de Desligamentos &amp; Adiamentos
            </h2>
            <p>
              Registro auditável das execuções automáticas e adiamentos solicitados pelos usuários nas unidades.
            </p>
          </div>
        </CardHead>
        <div style={{ overflowX: 'auto' }}>
          <DataTable>
            <thead>
              <tr>
                <th>Data / Hora</th>
                <th>Estação</th>
                <th>Unidade</th>
                <th>Evento</th>
                <th>Agenda</th>
                <th>Usuário / Detalhes</th>
              </tr>
            </thead>
            <tbody>
              {events.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 18, color: '#64748B' }}>
                    Nenhum desligamento automático ou adiamento registrado até o momento.
                  </td>
                </tr>
              ) : (
                events.slice(0, 30).map((ev) => {
                  const meta = EVENT_LABELS[ev.event_type] || { label: ev.event_type, tone: 'muted' };
                  return (
                    <tr key={ev.id}>
                      <td className="mono" style={{ whiteSpace: 'nowrap', fontSize: '0.73rem' }}>
                        {fmtDateTime(ev.occurred_at || ev.created_at)}
                      </td>
                      <td style={{ fontWeight: 700 }}>{ev.machine_hostname || ev.hostname || `PC #${ev.machine_id}`}</td>
                      <td style={{ color: '#64748B' }}>{fixTextEncoding(ev.unit_name || '—')}</td>
                      <td>
                        <Pill $tone={meta.tone}>{meta.label}</Pill>
                      </td>
                      <td>{fixTextEncoding(ev.schedule_name || '—')}</td>
                      <td style={{ color: '#475569', fontSize: '0.73rem' }}>
                        {[ev.user_name ? `Usuário: ${ev.user_name}` : null, ev.details]
                          .filter(Boolean)
                          .join(' · ') || '—'}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </DataTable>
        </div>
      </Card>
    </Wrap>
  );
}
