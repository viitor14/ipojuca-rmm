import React, { useCallback, useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import { sortByLabel } from '../utils/sortOptions';
import { rmmApi } from '../services/api';
import {
  IconPower,
  IconRefresh,
  IconSearch,
  IconSettings,
  IconDownload,
  IconMonitor,
  IconPrinter,
  IconWifi,
  IconHardDrive,
  IconActivity,
  IconClock,
  IconAlertTriangle,
  IconMapPin,
  IconMoon,
} from './Icons';

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const ModeSwitch = styled.div`
  display: inline-flex;
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: 9px;
  padding: 3px;
  gap: 3px;
  max-width: 100%;

  button {
    border: none;
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.78rem;
    font-weight: 600;
    padding: 7px 12px;
    border-radius: 6px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: background 140ms ease, color 140ms ease;

    &.active {
      background: ${({ theme }) => theme.colors.bgSurface};
      color: ${({ theme }) => theme.colors.brandPrimary};
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
      font-weight: 700;
    }
  }

  @media (max-width: 639px) {
    width: 100%;
    button {
      flex: 1;
      justify-content: center;
      padding: 7px 8px;
      font-size: 0.73rem;
    }
  }
`;

const ControlsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  select {
    height: 34px;
    padding: 0 10px;
    border-radius: ${({ theme }) => theme.radius.sm};
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.77rem;
  }

  @media (max-width: 639px) {
    width: 100%;
    select {
      flex: 1 1 100%;
    }
  }
`;

const PeriodPills = styled.div`
  display: inline-flex;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radius.sm};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.bgSurface};

  button {
    height: 32px;
    padding: 0 10px;
    border: none;
    border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;

    &:last-child {
      border-right: none;
    }

    &.active {
      background: ${({ theme }) => theme.colors.brandPrimarySubtle};
      color: ${({ theme }) => theme.colors.brandPrimary};
      font-weight: 700;
    }
  }
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
  }
`;

const KpiBand = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const KpiCell = styled.div`
  padding: 14px 16px;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 960px) {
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
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .k-sub {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.3;
  }
`;

const InsightBanner = styled.div`
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ $tone }) => ($tone === 'warn' ? 'rgba(217,119,6,0.28)' : 'rgba(45,106,79,0.24)')};
  background: ${({ $tone }) => ($tone === 'warn' ? 'rgba(217,119,6,0.08)' : 'rgba(45,106,79,0.07)')};
  color: ${({ $tone }) => ($tone === 'warn' ? '#92400E' : '#166534')};
  font-size: 0.78rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  line-height: 1.4;
`;

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const CardHead = styled.div`
  padding: 13px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  h3 {
    margin: 0;
    font-size: 0.86rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .sub {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const CardBody = styled.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ChartBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .bars {
    display: flex;
    align-items: flex-end;
    gap: 5px;
    height: 150px;
    padding: 8px 4px 2px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .col {
    flex: 1;
    min-width: 14px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    gap: 1px;
  }

  .seg-after {
    width: 100%;
    max-width: 24px;
    background: #d97706;
    border-radius: 3px 3px 0 0;
  }

  .seg-work {
    width: 100%;
    max-width: 24px;
    background: #2d6a4f;
    border-radius: 2px 2px 0 0;
  }

  .labels {
    display: flex;
    gap: 5px;
    padding: 0 4px;
  }

  .lbl {
    flex: 1;
    text-align: center;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.64rem;
    color: ${({ theme }) => theme.colors.textMuted};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .legend {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 0.71rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    margin-right: 5px;
  }
`;

const UnitBarRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    font-size: 0.77rem;
  }

  .u-name {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .u-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    white-space: nowrap;
  }

  .track {
    height: 7px;
    border-radius: 999px;
    background: #e7ebe8;
    overflow: hidden;
    display: flex;
  }

  .fill-work {
    height: 100%;
    background: #2d6a4f;
  }

  .fill-after {
    height: 100%;
    background: #d97706;
  }

  .meta {
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textMuted};
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }
`;

const TableScroller = styled.div`
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.78rem;

  thead th {
    text-align: left;
    padding: 10px 13px;
    font-size: 0.69rem;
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
    transition: background 120ms ease;

    &.clickable {
      cursor: pointer;
    }

    &:hover {
      background: ${({ theme }) => theme.colors.bgSurfaceHover};
    }

    &:last-child {
      border-bottom: none;
    }
  }

  tbody td {
    padding: 10px 13px;
    vertical-align: middle;
  }

  .num {
    text-align: right;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.67rem;
  font-weight: 700;
  background: ${({ $bg }) => $bg || 'rgba(100,116,139,0.12)'};
  color: ${({ $fg }) => $fg || '#475569'};
  white-space: nowrap;
`;

const SearchInput = styled.div`
  position: relative;
  min-width: 220px;

  .ico {
    position: absolute;
    left: 9px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.colors.textMuted};
    display: inline-flex;
  }

  input {
    width: 100%;
    height: 31px;
    padding: 0 10px 0 28px;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.76rem;
  }
`;

const CHASSIS_LABELS = {
  DESKTOP: 'Desktop',
  MINI_PC: 'Mini PC',
  ALL_IN_ONE: 'All-in-One',
  LAPTOP: 'Notebook',
  SERVER: 'Servidor',
  PRINTER: 'Impressora',
  SWITCH: 'Switch',
  ROUTER: 'Roteador',
  ACCESS_POINT: 'Wi-Fi AP',
  UPS: 'Nobreak',
  OTHER: 'Rede',
};

const SOURCE_LABELS = {
  SENSOR_BATTERY: 'Sensor bateria',
  CALIBRATED: 'Calibrado',
  HARDWARE_MODEL: 'Modelo hardware',
  OFFLINE: 'Desligado',
};

const PLAN_LABELS = {
  BALANCED: 'Equilibrado',
  HIGH_PERFORMANCE: 'Alto Desempenho',
  POWER_SAVER: 'Economia',
  ULTIMATE: 'Desempenho Máx.',
  UNKNOWN: '—',
};

function fmtBrl(val, decimals = 2) {
  return Number(val || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function fmtNum(val, decimals = 1) {
  return Number(val || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function fmtWatts(w) {
  const n = Number(w || 0);
  if (n >= 1000) return `${fmtNum(n / 1000, 2)} kW`;
  return `${fmtNum(n, 0)} W`;
}

function sanitizeCsvCell(value) {
  let str = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  if (/^[=+\-@\t\r]/.test(str)) str = `'${str}`;
  return `"${str.replace(/"/g, '""')}"`;
}

function renderAssetIcon(item) {
  if (item.asset_type === 'MACHINE') return <IconMonitor size={14} />;
  if (item.device_type === 'PRINTER') return <IconPrinter size={14} />;
  if (item.device_type === 'SWITCH') return <IconHardDrive size={14} />;
  if (item.device_type === 'ROUTER' || item.device_type === 'ACCESS_POINT') return <IconWifi size={14} />;
  if (item.device_type === 'UPS') return <IconPower size={14} />;
  return <IconActivity size={14} />;
}

export function EnergyMonitoringView({
  token,
  units = [],
  currentUser,
  energySyncNonce = 0,
  onOpenMachineInMap,
  onOpenEnergySettings,
  onOpenPowerSchedules,
}) {
  const [viewMode, setViewMode] = useState('REAL'); // 'REAL' | 'INSTALLED'
  const [days, setDays] = useState(30);
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [assetScope, setAssetScope] = useState('ALL');
  const [consumerSearch, setConsumerSearch] = useState('');
  const [consumerSort, setConsumerSort] = useState('COST'); // 'COST' | 'WATTS'
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isAdmin = currentUser?.role === 'ADMIN_N2';
  const isDemo = currentUser?.role === 'DEMO';

  const loadEnergy = useCallback(async () => {
    if (!token) return;
    setError('');
    try {
      const res = await rmmApi.getEnergyOverview(token, {
        days,
        unitId: unitFilter !== 'ALL' ? Number(unitFilter) : null,
        assetScope,
      });
      setData(res);
    } catch (err) {
      setError(err.message || 'Falha ao carregar telemetria de energia.');
    } finally {
      setLoading(false);
    }
  }, [token, days, unitFilter, assetScope]);

  useEffect(() => {
    loadEnergy();
  }, [loadEnergy, energySyncNonce]);

  const real = data?.real_consumption || {};
  const installed = data?.installed_capacity || {};
  const settings = data?.settings || {};
  const byUnit = data?.by_unit || [];
  const timeSeries = data?.time_series || [];

  const activeScheduleLabel = useMemo(() => {
    if (unitFilter !== 'ALL') {
      const selected = byUnit.find((u) => Number(u.unit_id) === Number(unitFilter));
      if (selected?.is_24h) return 'regime 24h';
      if (selected?.schedule?.work_start_hour !== undefined && selected?.schedule?.work_end_hour !== undefined) {
        return `${selected.schedule.work_start_hour}h–${selected.schedule.work_end_hour}h`;
      }
    }
    const startH = settings.work_start_hour ?? 7;
    const endH = settings.work_end_hour ?? 17;
    return `${startH}h–${endH}h padrão`;
  }, [unitFilter, byUnit, settings.work_start_hour, settings.work_end_hour]);

  const sortedUnits = useMemo(() => {
    const arr = [...byUnit];
    if (viewMode === 'INSTALLED') {
      return arr.sort((a, b) => b.installed_month_brl - a.installed_month_brl || b.installed_watts - a.installed_watts);
    }
    return arr.sort((a, b) => b.period_cost_brl - a.period_cost_brl || b.live_watts - a.live_watts);
  }, [byUnit, viewMode]);

  const filteredConsumers = useMemo(() => {
    const list = [...(data?.top_consumers || [])];
    const q = consumerSearch.trim().toLowerCase();
    const matched = q
      ? list.filter((c) =>
          [c.name, c.subtitle, c.unit_name, c.sector_name, c.cpu_model, c.inferred_chassis]
            .map((v) => String(v || '').toLowerCase())
            .join(' ')
            .includes(q)
        )
      : list;

    if (viewMode === 'INSTALLED') {
      return matched.sort((a, b) =>
        consumerSort === 'WATTS'
          ? b.installed_watts - a.installed_watts
          : b.installed_month_brl - a.installed_month_brl || b.installed_watts - a.installed_watts
      );
    }
    return matched.sort((a, b) =>
      consumerSort === 'WATTS'
        ? b.live_watts - a.live_watts || b.period_cost_brl - a.period_cost_brl
        : b.period_cost_brl - a.period_cost_brl || b.live_watts - a.live_watts
    );
  }, [data, consumerSearch, consumerSort, viewMode]);

  const handleExportCsv = () => {
    if (!data) return;
    const headers =
      viewMode === 'INSTALLED'
        ? ['Unidade', 'Bairro', 'Regime', 'PCs', 'Ativos Rede', 'Potencia Instalada (W)', 'kWh/Hora', 'R$/Hora', 'kWh/Dia', 'R$/Dia', 'kWh/Mes', 'R$/Mes']
        : ['Unidade', 'Bairro', 'Regime', 'Online/Total PCs', 'Potencia Agora (W)', `Consumo ${days}d (kWh)`, `Custo ${days}d (R$)`, 'Fora Expediente (kWh)', 'Fora Expediente (R$)'];
    const rows = sortedUnits.map((u) =>
      viewMode === 'INSTALLED'
        ? [
            fixTextEncoding(u.unit_name),
            fixTextEncoding(u.neighborhood),
            u.is_24h ? '24h' : `${u.schedule?.work_start_hour}h-${u.schedule?.work_end_hour}h`,
            u.total_machines,
            u.total_network_devices,
            u.installed_watts,
            u.installed_hour_kwh,
            u.installed_hour_brl,
            u.installed_day_kwh,
            u.installed_day_brl,
            u.installed_month_kwh,
            u.installed_month_brl,
          ]
        : [
            fixTextEncoding(u.unit_name),
            fixTextEncoding(u.neighborhood),
            u.is_24h ? '24h' : `${u.schedule?.work_start_hour}h-${u.schedule?.work_end_hour}h`,
            `${u.online_machines}/${u.total_machines}`,
            u.live_watts,
            u.period_kwh,
            u.period_cost_brl,
            u.after_hours_kwh,
            u.after_hours_cost_brl,
          ]
    );
    const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(sanitizeCsvCell).join(';')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pulso-energia-${viewMode.toLowerCase()}-${days}d.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const maxSeriesKwh = Math.max(0.01, ...timeSeries.map((s) => Number(s.total_kwh || 0)));
  const maxUnitVal = Math.max(
    0.01,
    ...sortedUnits.map((u) =>
      viewMode === 'INSTALLED'
        ? Number(u.installed_month_brl || 0)
        : Number(u.period_cost_brl || 0) || Number(u.live_watts || 0)
    )
  );

  return (
    <Wrap data-energy-view="true">
      <TopRow>
        <ModeSwitch role="tablist" aria-label="Modo de cálculo de energia">
          <button
            type="button"
            data-energy-mode="REAL"
            className={viewMode === 'REAL' ? 'active' : ''}
            onClick={() => setViewMode('REAL')}
            title="Soma kWh real apenas enquanto cada equipamento permanece ligado (ONLINE)"
          >
            <IconActivity size={14} /> Consumo real (ligados)
          </button>
          <button
            type="button"
            data-energy-mode="INSTALLED"
            className={viewMode === 'INSTALLED' ? 'active' : ''}
            onClick={() => setViewMode('INSTALLED')}
            title="Estima orçamento de energia considerando toda a frota cadastrada (mesmo desligados)"
          >
            <IconPower size={14} /> Projeção por frota (hora / dia / mês)
          </button>
        </ModeSwitch>

        <ControlsGroup>
          {viewMode === 'REAL' && (
            <PeriodPills>
              {[
                { d: 1, label: '24h' },
                { d: 7, label: '7 dias' },
                { d: 30, label: '30 dias' },
              ].map((p) => (
                <button
                  key={p.d}
                  type="button"
                  className={days === p.d ? 'active' : ''}
                  onClick={() => setDays(p.d)}
                >
                  {p.label}
                </button>
              ))}
            </PeriodPills>
          )}

          <select
            aria-label="Filtrar consumo por unidade"
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value)}
          >
            <option value="ALL">Todas as unidades ({units.length})</option>
            {sortByLabel(units, (u) => u.name).map((u) => (
              <option key={u.id} value={String(u.id)}>
                {fixTextEncoding(u.name)}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar tipo de equipamento"
            data-energy-scope-select="true"
            value={assetScope}
            onChange={(e) => setAssetScope(e.target.value)}
          >
            <option value="ALL">PCs + Ativos de Rede</option>
            <option value="MACHINES">Somente PCs (com agente)</option>
            <option value="NETWORK">Somente Impressoras e Rede</option>
          </select>

          {!isDemo && (
            <ActionBtn type="button" onClick={handleExportCsv} disabled={!data}>
              <IconDownload size={13} /> CSV
            </ActionBtn>
          )}

          {isAdmin && onOpenEnergySettings && (
            <ActionBtn type="button" onClick={onOpenEnergySettings} data-energy-open-settings="true">
              <IconSettings size={13} /> Tarifa ({fmtBrl(settings.effective_tariff_brl || 1.125, 3)}/kWh)
            </ActionBtn>
          )}

          {isAdmin && onOpenPowerSchedules && (
            <ActionBtn type="button" onClick={onOpenPowerSchedules} data-energy-open-shutdown="true">
              <IconMoon size={13} /> Desligamento auto
            </ActionBtn>
          )}

          <ActionBtn type="button" onClick={loadEnergy} title="Atualizar dados de energia">
            <IconRefresh size={13} />
          </ActionBtn>
        </ControlsGroup>
      </TopRow>

      {error && (
        <InsightBanner $tone="warn">
          <span>{error}</span>
        </InsightBanner>
      )}

      {loading && !data ? (
        <Card>
          <CardBody>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>
              Calculando telemetria energética das unidades...
            </span>
          </CardBody>
        </Card>
      ) : (
        <>
          {/* FAIXA DE KPIs ADAPTADA AO MODO SELECIONADO */}
          {viewMode === 'REAL' ? (
            <KpiBand data-energy-kpis="REAL">
              <KpiCell $dot="#2D6A4F">
                <span className="k-label">
                  <span className="k-dot" /> Potência agora
                </span>
                <span className="k-val">{fmtWatts(real.live_watts)}</span>
                <span className="k-sub">
                  {real.online_assets_count || 0} ativo(s) ligado(s) · PCs {fmtWatts(real.live_machines_watts)} · Rede {fmtWatts(real.live_network_watts)}
                </span>
              </KpiCell>
              <KpiCell $dot="#1D4ED8">
                <span className="k-label">
                  <span className="k-dot" /> Consumo real ({days === 1 ? '24h' : `${days}d`})
                </span>
                <span className="k-val">{fmtNum(real.period_kwh, 2)} kWh</span>
                <span className="k-sub">
                  Projeção mensal: ~{fmtNum(real.projected_month_kwh, 1)} kWh/mês
                </span>
              </KpiCell>
              <KpiCell $dot="#1F7A54">
                <span className="k-label">
                  <span className="k-dot" /> Custo estimado ({days === 1 ? '24h' : `${days}d`})
                </span>
                <span className="k-val">{fmtBrl(real.period_cost_brl)}</span>
                <span className="k-sub">
                  {settings.city_name || 'Ipojuca - PE'} · {fmtBrl(settings.effective_tariff_brl || 1.125, 3)}/kWh
                </span>
              </KpiCell>
              <KpiCell $dot="#D97706">
                <span className="k-label">
                  <span className="k-dot" /> Fora do expediente
                </span>
                <span className="k-val">{fmtBrl(real.after_hours_cost_brl)}</span>
                <span className="k-sub">
                  {fmtNum(real.after_hours_kwh, 2)} kWh ({fmtNum(real.after_hours_pct, 1)}% do consumo)
                </span>
              </KpiCell>
              <KpiCell $dot="#475569">
                <span className="k-label">
                  <span className="k-dot" /> CO₂ & Eficiência
                </span>
                <span className="k-val">{fmtNum(real.co2_kg, 2)} kg</span>
                <span className="k-sub">
                  {real.high_performance_count > 0
                    ? `${real.high_performance_count} PC(s) em Alto Desempenho`
                    : 'Planos de energia monitorados'}
                </span>
              </KpiCell>
            </KpiBand>
          ) : (
            <KpiBand data-energy-kpis="INSTALLED">
              <KpiCell $dot="#1E2420">
                <span className="k-label">
                  <span className="k-dot" /> Potência da frota
                </span>
                <span className="k-val">{fmtWatts(installed.total_installed_watts)}</span>
                <span className="k-sub">
                  {installed.total_assets || 0} equipamento(s) ({installed.machines_count || 0} PCs · {installed.network_devices_count || 0} rede)
                </span>
              </KpiCell>
              <KpiCell $dot="#1D4ED8">
                <span className="k-label">
                  <span className="k-dot" /> Custo por hora
                </span>
                <span className="k-val">{fmtBrl(installed.per_hour?.cost_brl, 3)}</span>
                <span className="k-sub">
                  {fmtNum(installed.per_hour?.kwh, 3)} kWh/hora (todos em operação)
                </span>
              </KpiCell>
              <KpiCell $dot="#2D6A4F">
                <span className="k-label">
                  <span className="k-dot" /> Custo por dia
                </span>
                <span className="k-val">{fmtBrl(installed.per_day?.cost_brl)}</span>
                <span className="k-sub">
                  {fmtNum(installed.per_day?.kwh, 2)} kWh/dia (conforme expediente de cada unidade)
                </span>
              </KpiCell>
              <KpiCell $dot="#0F766E">
                <span className="k-label">
                  <span className="k-dot" /> Custo por mês
                </span>
                <span className="k-val">{fmtBrl(installed.per_month?.cost_brl)}</span>
                <span className="k-sub">
                  {fmtNum(installed.per_month?.kwh, 1)} kWh/mês · {settings.utility_provider || 'Neoenergia PE'}
                </span>
              </KpiCell>
              <KpiCell $dot="#475569">
                <span className="k-label">
                  <span className="k-dot" /> Pegada mensal estimada
                </span>
                <span className="k-val">{fmtNum(installed.per_month?.co2_kg, 1)} kg</span>
                <span className="k-sub">
                  CO₂ eq./mês (matriz elétrica Brasil · SIN)
                </span>
              </KpiCell>
            </KpiBand>
          )}

          {/* BANNER INFORMATIVO / SIMULADOR DE ECONOMIA */}
          {viewMode === 'REAL' ? (
            real.after_hours_cost_brl > 0 ? (
              <InsightBanner $tone="warn">
                <span>
                  <IconAlertTriangle size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  <strong>Oportunidade de economia:</strong> desligando estações ociosas fora do expediente ({activeScheduleLabel}), a rede pode economizar aproximadamente{' '}
                  <strong>{fmtBrl(real.estimated_monthly_savings_brl)}/mês</strong> ({fmtNum((real.after_hours_kwh * (days === 30 ? 1 : 30 / days)), 1)} kWh/mês).
                </span>
                <span style={{ fontSize: '0.71rem', opacity: 0.9 }}>
                  Unidades 24h e switches/roteadores não entram como desperdício.
                </span>
              </InsightBanner>
            ) : (
              <InsightBanner $tone="ok">
                <span>
                  <IconClock size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  <strong>Medição real ativa (amostragem minuto a minuto):</strong> soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para{' '}
                  <strong>Projeção por frota (hora / dia / mês)</strong> acima.
                </span>
              </InsightBanner>
            )
          ) : (
            <InsightBanner $tone="ok">
              <span>
                <strong>Modo Projeção por Frota Cadastrada:</strong> calcula o consumo por <strong>hora, dia e mês</strong> considerando todos os equipamentos cadastrados em cada unidade — <strong>mesmo que estejam desligados agora</strong> (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h).
              </span>
            </InsightBanner>
          )}

          {/* GRÁFICOS: SÉRIE TEMPORAL / COMPARATIVO POR UNIDADE */}
          <TwoCol>
            <Card>
              <CardHead>
                <div>
                  <h3>
                    {viewMode === 'REAL'
                      ? `Curva de consumo real (${days === 1 ? 'últimas 24h' : `últimos ${days} dias`})`
                      : 'Custo mensal projetado por unidade (R$/mês)'}
                  </h3>
                  <span className="sub">
                    {viewMode === 'REAL'
                      ? 'Separação automática entre expediente e consumo fora do horário'
                      : 'Baseado na quantidade e perfil de hardware cadastrado em cada unidade'}
                  </span>
                </div>
              </CardHead>
              <CardBody>
                {viewMode === 'REAL' ? (
                  timeSeries.length === 0 ? (
                    <span style={{ fontSize: '0.78rem', color: '#64748B', padding: '18px 0' }}>
                      Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente.
                    </span>
                  ) : (
                    <ChartBox>
                      <div className="bars">
                        {timeSeries.slice(-24).map((b) => {
                          const totalH = Math.max(4, Math.round((b.total_kwh / maxSeriesKwh) * 100));
                          const afterPct = b.total_kwh > 0 ? (b.after_hours_kwh / b.total_kwh) * totalH : 0;
                          const workPct = Math.max(0, totalH - afterPct);
                          return (
                            <div
                              key={b.key}
                              className="col"
                              title={`${b.label}: ${fmtNum(b.total_kwh, 3)} kWh (${fmtBrl(b.cost_brl)}) · Expediente: ${fmtNum(b.work_kwh, 3)} kWh · Fora: ${fmtNum(b.after_hours_kwh, 3)} kWh`}
                            >
                              {afterPct > 0.5 && <div className="seg-after" style={{ height: `${afterPct}%` }} />}
                              {workPct > 0.5 && <div className="seg-work" style={{ height: `${workPct}%` }} />}
                            </div>
                          );
                        })}
                      </div>
                      <div className="labels">
                        {timeSeries.slice(-24).map((b, idx, arr) => (
                          <span key={b.key} className="lbl">
                            {arr.length <= 12 || idx % 2 === 0 ? b.label : ''}
                          </span>
                        ))}
                      </div>
                      <div className="legend">
                        <span>
                          <span className="dot" style={{ background: '#2D6A4F' }} />
                          Horário de expediente
                        </span>
                        <span>
                          <span className="dot" style={{ background: '#D97706' }} />
                          Fora do expediente
                        </span>
                      </div>
                    </ChartBox>
                  )
                ) : sortedUnits.length === 0 ? (
                  <span style={{ fontSize: '0.78rem', color: '#64748B' }}>Nenhuma unidade cadastrada.</span>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                    {sortedUnits.slice(0, 8).map((u) => {
                      const pct = Math.max(4, Math.round((u.installed_month_brl / maxUnitVal) * 100));
                      return (
                        <UnitBarRow key={u.unit_id}>
                          <div className="top">
                            <span className="u-name">
                              {fixTextEncoding(u.unit_name)}
                              {u.is_24h ? ' (24h)' : ''}
                            </span>
                            <span className="u-val">{fmtBrl(u.installed_month_brl)}/mês</span>
                          </div>
                          <div className="track">
                            <div className="fill-work" style={{ width: `${pct}%` }} />
                          </div>
                          <div className="meta">
                            <span>
                              {u.total_machines} PC(s) · {u.total_network_devices} rede · {fmtWatts(u.installed_watts)}
                            </span>
                            <span>
                              {fmtBrl(u.installed_hour_brl, 3)}/h · {fmtBrl(u.installed_day_brl)}/dia
                            </span>
                          </div>
                        </UnitBarRow>
                      );
                    })}
                  </div>
                )}
              </CardBody>
            </Card>

            <Card>
              <CardHead>
                <div>
                  <h3>
                    {viewMode === 'REAL'
                      ? 'Unidades que mais consomem (real)'
                      : 'Distribuição por unidade (hora / dia / mês)'}
                  </h3>
                  <span className="sub">
                    Tarifa base: {fmtBrl(settings.effective_tariff_brl || 1.125, 3)}/kWh ({settings.city_name || 'Ipojuca - PE'})
                  </span>
                </div>
              </CardHead>
              <CardBody>
                {sortedUnits.length === 0 ? (
                  <span style={{ fontSize: '0.78rem', color: '#64748B' }}>Nenhuma unidade encontrada.</span>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                    {sortedUnits.slice(0, 7).map((u) => {
                      const val =
                        viewMode === 'INSTALLED'
                          ? u.installed_month_brl
                          : u.period_cost_brl > 0
                          ? u.period_cost_brl
                          : u.live_watts;
                      const pctTotal = Math.max(3, Math.round((val / maxUnitVal) * 100));
                      const afterRatio =
                        viewMode === 'REAL' && u.period_kwh > 0 ? u.after_hours_kwh / u.period_kwh : 0;
                      const workW = Math.max(0, pctTotal * (1 - afterRatio));
                      const afterW = Math.max(0, pctTotal * afterRatio);
                      const champ = viewMode === 'INSTALLED' ? u.top_installed_consumer : u.top_consumer;
                      return (
                        <UnitBarRow key={u.unit_id}>
                          <div className="top">
                            <span className="u-name">
                              {fixTextEncoding(u.unit_name)}
                              {u.is_24h && (
                                <Pill $bg="rgba(29,78,216,0.1)" $fg="#1D4ED8" style={{ marginLeft: 6 }}>
                                  24h
                                </Pill>
                              )}
                            </span>
                            <span className="u-val">
                              {viewMode === 'INSTALLED'
                                ? `${fmtNum(u.installed_month_kwh, 1)} kWh/mês`
                                : u.period_cost_brl > 0
                                ? `${fmtBrl(u.period_cost_brl)} (${fmtNum(u.period_kwh, 2)} kWh)`
                                : `${fmtWatts(u.live_watts)} agora`}
                            </span>
                          </div>
                          <div className="track">
                            <div className="fill-work" style={{ width: `${workW}%` }} />
                            {afterW > 0.5 && <div className="fill-after" style={{ width: `${afterW}%` }} />}
                          </div>
                          <div className="meta">
                            <span>
                              {fixTextEncoding(u.neighborhood)} ·{' '}
                              {viewMode === 'INSTALLED'
                                ? `${u.total_machines} PC(s) + ${u.total_network_devices} rede`
                                : `${u.online_machines}/${u.total_machines} PCs ligados · ${fmtWatts(u.live_watts)}`}
                            </span>
                            <span>
                              {champ ? `Maior: ${champ.name}` : 'Sem equipamentos'}
                            </span>
                          </div>
                        </UnitBarRow>
                      );
                    })}
                  </div>
                )}
              </CardBody>
            </Card>
          </TwoCol>

          {/* TABELA DETALHADA POR UNIDADE */}
          <Card data-energy-units-table="true">
            <CardHead>
              <div>
                <h3>Detalhamento energético por unidade</h3>
                <span className="sub">
                  {viewMode === 'INSTALLED'
                    ? 'Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade'
                    : `Medição real acumulada nos últimos ${days === 1 ? '24h' : `${days} dias`} + potência atual ligada`}
                </span>
              </div>
            </CardHead>
            <TableScroller>
              <StyledTable>
                <thead>
                  {viewMode === 'INSTALLED' ? (
                    <tr>
                      <th>Unidade / Bairro</th>
                      <th>Frota cadastrada</th>
                      <th>Regime</th>
                      <th className="num">Potência instalada</th>
                      <th className="num">Por hora</th>
                      <th className="num">Por dia</th>
                      <th className="num">Por mês</th>
                      <th>Maior consumidor</th>
                    </tr>
                  ) : (
                    <tr>
                      <th>Unidade / Bairro</th>
                      <th>Ligados agora</th>
                      <th className="num">Potência agora</th>
                      <th className="num">Consumo ({days === 1 ? '24h' : `${days}d`})</th>
                      <th className="num">Custo ({days === 1 ? '24h' : `${days}d`})</th>
                      <th className="num">Fora expediente</th>
                      <th>Maior consumidor</th>
                    </tr>
                  )}
                </thead>
                <tbody>
                  {sortedUnits.map((u) => {
                    const champ = viewMode === 'INSTALLED' ? u.top_installed_consumer : u.top_consumer;
                    return (
                      <tr key={u.unit_id}>
                        <td>
                          <div style={{ fontWeight: 700 }}>{fixTextEncoding(u.unit_name)}</div>
                          <div style={{ fontSize: '0.7rem', color: '#64748B' }}>
                            {fixTextEncoding(u.neighborhood)}
                          </div>
                        </td>
                        {viewMode === 'INSTALLED' ? (
                          <>
                            <td>
                              <strong>{u.total_machines}</strong> PC(s) · <strong>{u.total_network_devices}</strong> rede
                            </td>
                            <td>
                              <Pill $bg={u.is_24h ? 'rgba(29,78,216,0.1)' : 'rgba(45,106,79,0.1)'} $fg={u.is_24h ? '#1D4ED8' : '#166534'}>
                                {u.is_24h
                                  ? '24h · 30d/mês'
                                  : `${u.schedule?.work_start_hour}h–${u.schedule?.work_end_hour}h (${u.schedule?.days_per_month}d/mês)`}
                              </Pill>
                            </td>
                            <td className="num">
                              <strong>{fmtWatts(u.installed_watts)}</strong>
                            </td>
                            <td className="num">
                              <div>{fmtBrl(u.installed_hour_brl, 3)}</div>
                              <div style={{ fontSize: '0.67rem', color: '#64748B' }}>
                                {fmtNum(u.installed_hour_kwh, 3)} kWh
                              </div>
                            </td>
                            <td className="num">
                              <div>{fmtBrl(u.installed_day_brl)}</div>
                              <div style={{ fontSize: '0.67rem', color: '#64748B' }}>
                                {fmtNum(u.installed_day_kwh, 2)} kWh
                              </div>
                            </td>
                            <td className="num">
                              <strong style={{ color: '#166534' }}>{fmtBrl(u.installed_month_brl)}</strong>
                              <div style={{ fontSize: '0.67rem', color: '#64748B' }}>
                                {fmtNum(u.installed_month_kwh, 1)} kWh
                              </div>
                            </td>
                          </>
                        ) : (
                          <>
                            <td>
                              <strong>{u.online_machines}</strong>/{u.total_machines} PCs ·{' '}
                              <strong>{u.online_network_devices}</strong>/{u.total_network_devices} rede
                            </td>
                            <td className="num">
                              <strong>{fmtWatts(u.live_watts)}</strong>
                            </td>
                            <td className="num">{fmtNum(u.period_kwh, 2)} kWh</td>
                            <td className="num">
                              <strong>{fmtBrl(u.period_cost_brl)}</strong>
                            </td>
                            <td className="num">
                              <span style={{ color: u.after_hours_cost_brl > 0 ? '#B45309' : '#64748B', fontWeight: 600 }}>
                                {fmtBrl(u.after_hours_cost_brl)}
                              </span>
                              {u.after_hours_pct > 0 && (
                                <div style={{ fontSize: '0.67rem', color: '#B45309' }}>
                                  {fmtNum(u.after_hours_pct, 1)}%
                                </div>
                              )}
                            </td>
                          </>
                        )}
                        <td>
                          {champ ? (
                            <span style={{ fontSize: '0.74rem', fontWeight: 600 }}>
                              {champ.name}{' '}
                              <span style={{ fontFamily: 'monospace', color: '#64748B', fontWeight: 500 }}>
                                ({fmtWatts(viewMode === 'INSTALLED' ? champ.installed_watts : champ.live_watts)})
                              </span>
                            </span>
                          ) : (
                            <span style={{ color: '#94A3B8' }}>—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </StyledTable>
            </TableScroller>
          </Card>

          {/* RANKING DE EQUIPAMENTOS QUE MAIS CONSOMEM */}
          <Card data-energy-consumers-table="true">
            <CardHead>
              <div>
                <h3>Equipamentos que mais consomem energia ({filteredConsumers.length})</h3>
                <span className="sub">
                  Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <SearchInput>
                  <span className="ico">
                    <IconSearch size={13} />
                  </span>
                  <input
                    type="text"
                    placeholder="Buscar máquina, CPU, unidade ou ativo..."
                    value={consumerSearch}
                    onChange={(e) => setConsumerSearch(e.target.value)}
                  />
                </SearchInput>
                <PeriodPills>
                  <button
                    type="button"
                    className={consumerSort === 'COST' ? 'active' : ''}
                    onClick={() => setConsumerSort('COST')}
                  >
                    Maior custo
                  </button>
                  <button
                    type="button"
                    className={consumerSort === 'WATTS' ? 'active' : ''}
                    onClick={() => setConsumerSort('WATTS')}
                  >
                    Maior potência (W)
                  </button>
                </PeriodPills>
              </div>
            </CardHead>
            <TableScroller>
              {filteredConsumers.length === 0 ? (
                <div style={{ padding: 28, textAlign: 'center', fontSize: '0.8rem', color: '#64748B' }}>
                  Nenhum equipamento encontrado para os filtros aplicados.
                </div>
              ) : (
                <StyledTable>
                  <thead>
                    <tr>
                      <th>Equipamento / Hardware</th>
                      <th>Unidade & Setor</th>
                      <th>Perfil & Origem</th>
                      <th className="num">{viewMode === 'INSTALLED' ? 'Potência típica' : 'Potência agora'}</th>
                      {viewMode === 'INSTALLED' ? (
                        <>
                          <th className="num">Por hora</th>
                          <th className="num">Por dia</th>
                          <th className="num">Por mês</th>
                        </>
                      ) : (
                        <>
                          <th className="num">Consumo ({days === 1 ? '24h' : `${days}d`})</th>
                          <th className="num">Custo ({days === 1 ? '24h' : `${days}d`})</th>
                          <th className="num">Fora expediente</th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredConsumers.slice(0, 40).map((c) => {
                      const canOpen = c.asset_type === 'MACHINE' && onOpenMachineInMap;
                      const isHighPerf = c.power_plan === 'HIGH_PERFORMANCE' || c.power_plan === 'ULTIMATE';
                      return (
                        <tr
                          key={`${c.asset_type}-${c.asset_id}`}
                          className={canOpen ? 'clickable' : ''}
                          onClick={() => {
                            if (canOpen) onOpenMachineInMap(c.asset_id);
                          }}
                        >
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                              <span
                                style={{
                                  width: 28,
                                  height: 28,
                                  borderRadius: 7,
                                  background: c.is_online ? 'rgba(45,106,79,0.1)' : 'rgba(100,116,139,0.1)',
                                  color: c.is_online ? '#2D6A4F' : '#64748B',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                {renderAssetIcon(c)}
                              </span>
                              <div>
                                <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                                  <span>{c.name}</span>
                                  <Pill
                                    $bg={c.is_online ? 'rgba(31,122,84,0.11)' : 'rgba(100,116,139,0.12)'}
                                    $fg={c.is_online ? '#166534' : '#475569'}
                                  >
                                    {c.is_online ? 'Ligado' : 'Desligado'}
                                  </Pill>
                                </div>
                                <div style={{ fontSize: '0.7rem', color: '#64748B' }}>
                                  {c.subtitle || '—'}
                                  {c.cpu_tdp_watts ? ` · TDP ${c.cpu_tdp_watts}W` : ''}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 600 }}>{fixTextEncoding(c.unit_name)}</div>
                            <div style={{ fontSize: '0.69rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: 3 }}>
                              {c.sector_name ? (
                                <>
                                  <IconMapPin size={10} /> {fixTextEncoding(c.sector_name)}
                                </>
                              ) : (
                                '—'
                              )}
                            </div>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                              <Pill $bg="rgba(30,36,32,0.06)" $fg="#334155">
                                {CHASSIS_LABELS[c.inferred_chassis] || c.inferred_chassis}
                              </Pill>
                              {isHighPerf && (
                                <Pill $bg="rgba(217,119,6,0.14)" $fg="#92400E" title="Plano Windows em Alto Desempenho consome mais em ociosidade">
                                  {PLAN_LABELS[c.power_plan]}
                                </Pill>
                              )}
                            </div>
                            <div style={{ fontSize: '0.68rem', color: '#64748B', marginTop: 2 }}>
                              {SOURCE_LABELS[c.estimation_source] || c.estimation_source}
                            </div>
                          </td>
                          <td className="num">
                            <strong>{fmtWatts(viewMode === 'INSTALLED' ? c.installed_watts : c.live_watts)}</strong>
                          </td>
                          {viewMode === 'INSTALLED' ? (
                            <>
                              <td className="num">{fmtBrl(c.installed_hour_brl, 3)}</td>
                              <td className="num">{fmtBrl(c.installed_day_brl)}</td>
                              <td className="num">
                                <strong style={{ color: '#166534' }}>{fmtBrl(c.installed_month_brl)}</strong>
                                <div style={{ fontSize: '0.67rem', color: '#64748B' }}>
                                  {fmtNum(c.installed_month_kwh, 1)} kWh
                                </div>
                              </td>
                            </>
                          ) : (
                            <>
                              <td className="num">
                                <div>{fmtNum(c.period_kwh, 2)} kWh</div>
                                <div style={{ fontSize: '0.67rem', color: '#64748B' }}>
                                  {fmtNum(c.online_hours, 1)}h ligado
                                </div>
                              </td>
                              <td className="num">
                                <strong>{fmtBrl(c.period_cost_brl)}</strong>
                              </td>
                              <td className="num">
                                <span style={{ color: c.after_hours_cost_brl > 0 ? '#B45309' : '#64748B', fontWeight: 600 }}>
                                  {fmtBrl(c.after_hours_cost_brl)}
                                </span>
                              </td>
                            </>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </StyledTable>
              )}
            </TableScroller>
          </Card>
        </>
      )}
    </Wrap>
  );
}
