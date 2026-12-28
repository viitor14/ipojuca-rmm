import React, { useCallback, useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import { formatChassisLabel } from '../utils/machineState';
import { comparePtBr, sortByLabel } from '../utils/sortOptions';
import { rmmApi } from '../services/api';
import {
  IconDownload,
  IconPrinter,
  IconRefresh,
  IconShieldCheck,
  IconPower,
  IconActivity,
  IconMonitor,
  IconClipboardList,
} from './Icons';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ToolbarCard = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (max-width: 639px) {
    padding: 12px;
  }
`;

const ToolbarRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 10px;
  flex-wrap: wrap;

  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 0.71rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  select,
  input[type='date'] {
    height: 34px;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.78rem;
    padding: 0 10px;
    min-width: 148px;
  }

  @media (max-width: 639px) {
    width: 100%;
    label {
      flex: 1 1 calc(50% - 5px);
      min-width: 130px;
    }
    select,
    input[type='date'] {
      min-width: 0;
      width: 100%;
    }
  }
`;

const ExportGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  @media (max-width: 639px) {
    width: 100%;
    button {
      flex: 1;
      justify-content: center;
    }
  }
`;

const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.brandPrimary};
  background: ${({ theme }) => theme.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    opacity: 0.92;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const SecondaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const SectionsBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 10px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  .sec-title {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-right: 4px;
  }
`;

const SectionPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.borderStrong};
  background: ${({ $active }) =>
    $active ? 'rgba(45, 106, 79, 0.11)' : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  cursor: pointer;
`;

const InstitutionalBanner = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-left: 4px solid ${({ theme }) => theme.colors.brandPrimary};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 15px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.77rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .meta-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};

    strong {
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }
`;

const KpiBand = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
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

  @media (max-width: 900px) {
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

    &:nth-child(2n) {
      border-right: none;
    }

    &:nth-last-child(-n + 2) {
      border-bottom: none;
    }
  }

  .k-label {
    font-size: 0.71rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $dot }) => $dot || '#2D6A4F'};
  }

  .k-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.42rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const SectionCard = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
`;

const SectionHead = styled.div`
  padding: 13px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  h3 {
    margin: 0;
    font-size: 0.88rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .tag {
    font-size: 0.7rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 999px;
    background: rgba(45, 106, 79, 0.11);
    color: #166534;
  }
`;

const SectionBody = styled.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const MiniGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`;

const MiniStat = styled.div`
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 3px;

  span.ms-lbl {
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  strong.ms-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.05rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  span.ms-hint {
    font-size: 0.69rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const DualGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const TableScroller = styled.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: 8px;
`;

const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.77rem;

  thead th {
    text-align: left;
    padding: 9px 11px;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: ${({ theme }) => theme.colors.textSecondary};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 8px 11px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .num {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    text-align: right;
    white-space: nowrap;
  }
`;

const FlagBadge = styled.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({ $tone }) =>
    $tone === 'crit' ? 'rgba(200, 30, 30, 0.11)' : 'rgba(217, 119, 6, 0.13)'};
  color: ${({ $tone }) => ($tone === 'crit' ? '#991B1B' : '#92400E')};
`;

const NoticeBar = styled.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({ $err }) => ($err ? 'rgba(200,30,30,0.09)' : 'rgba(31,122,84,0.10)')};
  color: ${({ $err }) => ($err ? '#991B1B' : '#166534')};
  border: 1px solid ${({ $err }) => ($err ? 'rgba(200,30,30,0.24)' : 'rgba(31,122,84,0.24)')};
`;

const ALL_SECTIONS = [
  { key: 'SLA', label: '1. SLA & Disponibilidade' },
  { key: 'ENERGY', label: '2. Consumo de Energia' },
  { key: 'PRINTING', label: '3. Auditoria de Impressões (LGPD)' },
  { key: 'INVENTORY', label: '4. Inventário Crítico & Produtividade TI' },
];

function fmtBrl(val, dec = 2) {
  return Number(val || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  });
}

function fmtNum(val, dec = 1) {
  return Number(val || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  });
}

function fmtDateBr(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString('pt-BR', { timeZone: 'America/Recife' });
}

function fmtDateTimeBr(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('pt-BR', { timeZone: 'America/Recife' });
}

function escHtml(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const NET_TYPE_PT = {
  PRINTER: 'Impressora',
  SWITCH: 'Switch',
  ROUTER: 'Roteador',
  ACCESS_POINT: 'Access Point',
  UPS: 'Nobreak',
  OTHER: 'Rede',
};

function fmtAssetType(c) {
  if (c.asset_type === 'MACHINE') {
    return formatChassisLabel(c.inferred_chassis || c.chassis_type || 'DESKTOP');
  }
  return NET_TYPE_PT[String(c.device_type || '').toUpperCase()] || 'Rede';
}

function buildInstitutionalPdfHtml(report, selectedSections) {
  const secSet = new Set(selectedSections);
  const sla = report.sla || {};
  const energy = report.energy || {};
  const printing = report.printing || {};
  const inv = report.inventory_support || {};
  const cb = inv.chassis_breakdown || {};
  const units = report.by_unit_consolidated || [];

  const unitRows = units
    .map(
      (u) => `<tr>
        <td><strong>${escHtml(fixTextEncoding(u.unit_name))}</strong></td>
        <td>${escHtml(fixTextEncoding(u.neighborhood))}</td>
        <td class="num">${u.online_machines}/${u.total_machines}</td>
        <td class="num">${u.desktops_count || 0}D · ${u.laptops_count || 0}NB${u.other_chassis_count ? ` · ${u.other_chassis_count}O` : ''}</td>
        <td class="num">${u.online_network_devices}/${u.total_network_devices}</td>
        <td class="num">${fmtNum(u.availability_pct, 1)}%</td>
        <td class="num">${escHtml(fmtBrl(u.energy_real_brl))}</td>
        <td class="num">${escHtml(fmtBrl(u.energy_installed_month_brl))}</td>
        <td class="num">${Number(u.printed_pages || 0).toLocaleString('pt-BR')}</td>
        <td class="num">${u.open_alerts}</td>
      </tr>`
    )
    .join('');

  const slaBlock = secSet.has('SLA')
    ? `<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${fmtNum(sla.overall_availability_pct, 1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${cb.desktops || 0} Desk · ${cb.laptops || 0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${sla.online_network_devices || 0} / ${sla.total_network_devices || 0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${sla.open_alerts || 0} / ${sla.inactive_24h_count || 0}</strong></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Unidade</th><th>Bairro</th><th class="num">PCs</th><th class="num">Desk/Note</th><th class="num">Rede</th><th class="num">Disp.</th>
              <th class="num">Energia Real</th><th class="num">Frota / Mês</th><th class="num">Páginas</th><th class="num">Alertas</th>
            </tr>
          </thead>
          <tbody>${unitRows || '<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`
    : '';

  const energyTopRows = (energy.top_consumers || [])
    .slice(0, 12)
    .map(
      (c) => `<tr>
        <td><strong>${escHtml(fixTextEncoding(c.name))}</strong></td>
        <td>${escHtml(fixTextEncoding(c.unit_name))}</td>
        <td>${escHtml(fmtAssetType(c))}</td>
        <td class="num">${Math.round(Number(c.live_watts || 0))} W</td>
        <td class="num">${fmtNum(c.period_kwh, 2)} kWh</td>
        <td class="num">${escHtml(fmtBrl(c.period_cost_brl))}</td>
      </tr>`
    )
    .join('');

  const energyBlock = secSet.has('ENERGY')
    ? `<section class="block">
        <h2>2. Consumo de Energia Elétrica (${escHtml(energy.city_name || 'Ipojuca - PE')} · ${escHtml(energy.utility_provider || 'Neoenergia Pernambuco')})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${fmtNum(energy.real_kwh, 2)} kWh (${escHtml(fmtBrl(energy.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${escHtml(fmtBrl(energy.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${escHtml(fmtBrl(energy.installed_day_brl))} / ${escHtml(fmtBrl(energy.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${escHtml(fmtBrl(energy.effective_tariff_brl, 3))}/kWh · ${fmtNum(energy.co2_kg, 2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${energyTopRows || '<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`
    : '';

  const hasPrintCost = Boolean(printing.has_cost_configured);
  const fmtBrlVal = (v) =>
    v !== null && v !== undefined
      ? Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
      : '—';

  const printerRows = (printing.by_printer || [])
    .slice(0, 15)
    .map(
      (p) => {
        const snmpText =
          Number(p.snmp_color_pages_period || 0) > 0
            ? `${Number(p.snmp_pages_period || 0).toLocaleString('pt-BR')} <small style="color:#64748B">(P&amp;B ${Number(p.snmp_mono_pages_period || 0).toLocaleString('pt-BR')} / Cor ${Number(p.snmp_color_pages_period || 0).toLocaleString('pt-BR')})</small>`
            : Number(p.snmp_pages_period || 0).toLocaleString('pt-BR');
        return `<tr>
          <td><strong>${escHtml(fixTextEncoding(p.name))}</strong>${p.is_color_printer ? ' <small style="color:#1D4ED8">[Cor]</small>' : ''}</td>
          <td>${escHtml(fixTextEncoding(p.unit_name))}</td>
          <td>${escHtml(p.address)}</td>
          <td class="num">${p.min_toner_pct !== null && p.min_toner_pct !== undefined ? `${p.min_toner_pct}%` : '—'}</td>
          <td class="num">${p.jobs_count}</td>
          <td class="num">${Number(p.pages_total || 0).toLocaleString('pt-BR')}</td>
          <td class="num"><strong>${snmpText}</strong></td>
          ${hasPrintCost ? `<td class="num">${p.cost_configured ? escHtml(fmtBrlVal(p.estimated_cost_brl)) : '—'}</td>` : ''}
        </tr>`;
      }
    )
    .join('');

  const userRows = (printing.by_user || [])
    .slice(0, 15)
    .map(
      (u) => `<tr>
        <td><strong>${escHtml(u.user_name)}</strong></td>
        <td>${escHtml((u.machines || []).join(', ') || '—')}</td>
        <td class="num">${u.jobs_count}</td>
        <td class="num"><strong>${Number(u.pages_total || 0).toLocaleString('pt-BR')}</strong></td>
      </tr>`
    )
    .join('');

  const printingBlock = secSet.has('PRINTING')
    ? `<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Auditado (Agentes)</span><strong>${Number(printing.total_pages || 0).toLocaleString('pt-BR')}</strong></div>
          <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${Number(printing.total_snmp_pages || 0).toLocaleString('pt-BR')}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(printing.total_jobs || 0).toLocaleString('pt-BR')}</strong></div>
          ${hasPrintCost
            ? `<div class="kpi"><span>Custo Estimado</span><strong>${escHtml(fmtBrlVal(printing.total_estimated_cost_brl))}</strong></div>`
            : `<div class="kpi"><span>Usuários Auditados / Falhas</span><strong>${printing.unique_users || 0} / ${printing.total_errors || 0}</strong></div>`}
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th>${hasPrintCost ? '<th class="num">Custo (R$)</th>' : ''}</tr></thead>
          <tbody>${printerRows || `<tr><td colspan="${hasPrintCost ? 8 : 7}">Sem impressões auditadas no período.</td></tr>`}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${userRows || '<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`
    : '';

  const critRows = (inv.critical_machines || [])
    .slice(0, 20)
    .map(
      (m) => `<tr>
        <td><strong>${escHtml(m.hostname)}</strong></td>
        <td>${escHtml(m.chassis_label || formatChassisLabel(m.chassis_type))}</td>
        <td>${escHtml(fixTextEncoding(m.unit_name))}</td>
        <td class="num">${m.ram_gb} GB</td>
        <td class="num">${m.disk_usage_pct}%</td>
        <td>${escHtml((m.hardware_flags || []).join(' · '))}</td>
      </tr>`
    )
    .join('');

  const invBlock = secSet.has('INVENTORY')
    ? `<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${cb.desktops || 0} Desktops · ${cb.laptops || 0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${inv.remote_sessions_count || 0} / ${inv.remote_tasks_count || 0} / ${inv.chat_messages_count || 0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${inv.auto_shutdowns_count || 0} / ${inv.user_defers_count || 0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${inv.critical_hardware_count || 0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${critRows || '<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
        </table>
      </section>`
    : '';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Relatório Executivo — Pulso RMM Ipojuca</title>
  <style>
    @page { size: A4; margin: 13mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", Arial, sans-serif; color: #1E2420; margin: 0; font-size: 11px; line-height: 1.4; }
    header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 3px solid #2D6A4F; padding-bottom: 10px; margin-bottom: 14px; }
    header h1 { margin: 0; font-size: 17px; color: #1B4332; }
    header .sub { font-size: 11px; color: #526158; margin-top: 2px; }
    header .meta { text-align: right; font-size: 10px; color: #475569; }
    .block { margin-bottom: 16px; page-break-inside: avoid; }
    h2 { font-size: 13px; color: #1B4332; border-left: 3px solid #2D6A4F; padding-left: 8px; margin: 0 0 8px; }
    h3 { font-size: 11px; color: #334155; margin: 10px 0 5px; }
    .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 10px; }
    .kpi { border: 1px solid #D8E2DC; background: #F7FAF8; border-radius: 5px; padding: 7px 9px; }
    .kpi span { display: block; font-size: 9px; text-transform: uppercase; color: #526158; font-weight: 700; }
    .kpi strong { display: block; font-size: 13px; color: #1E2420; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; margin-top: 4px; font-size: 10px; }
    th { background: #2D6A4F; color: #FFFFFF; text-align: left; padding: 5px 7px; font-weight: 700; }
    td { border-bottom: 1px solid #E2E8F0; padding: 5px 7px; }
    tr:nth-child(even) td { background: #FAFBF9; }
    .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
    footer { margin-top: 18px; border-top: 1px solid #CBD5E1; padding-top: 8px; font-size: 9px; color: #64748B; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Pulso RMM · Relatório Executivo de TI &amp; Saúde</h1>
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${escHtml(fixTextEncoding(report.filters?.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${escHtml(report.period?.label)} (${escHtml(fmtDateBr(report.period?.start_iso))} a ${escHtml(fmtDateBr(report.period?.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${escHtml(fmtDateTimeBr(report.generated_at))}</div>
      <div><strong>Responsável:</strong> ${escHtml(report.generated_by)}</div>
    </div>
  </header>
  ${slaBlock}
  ${energyBlock}
  ${printingBlock}
  ${invBlock}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`;
}

export function ExecutiveReportsView({ token, units = [] }) {
  const [preset, setPreset] = useState('30D');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [neighborhood, setNeighborhood] = useState('ALL');
  const [unitId, setUnitId] = useState('ALL');
  const [sectorId, setSectorId] = useState('ALL');
  const [selectedSections, setSelectedSections] = useState(['SLA', 'ENERGY', 'PRINTING', 'INVENTORY']);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exportingXlsx, setExportingXlsx] = useState(false);
  const [notice, setNotice] = useState(null);

  const neighborhoods = useMemo(() => {
    const set = new Set();
    for (const u of units) {
      if (u.neighborhood) set.add(fixTextEncoding(u.neighborhood));
    }
    return [...set].sort(comparePtBr);
  }, [units]);

  const filteredUnits = useMemo(() => {
    const list =
      neighborhood === 'ALL'
        ? units
        : units.filter(
            (u) => fixTextEncoding(u.neighborhood || '').toLowerCase() === neighborhood.toLowerCase()
          );
    return sortByLabel(list, (u) => u.name);
  }, [units, neighborhood]);

  const availableSectors = useMemo(() => {
    const raw =
      unitId === 'ALL'
        ? filteredUnits.flatMap((u) =>
            (u.sectors || []).map((s) => ({ ...s, unitName: fixTextEncoding(u.name) }))
          )
        : (() => {
            const u = filteredUnits.find((item) => Number(item.id) === Number(unitId));
            return (u?.sectors || []).map((s) => ({ ...s, unitName: fixTextEncoding(u.name) }));
          })();
    return sortByLabel(raw, (s) => `${s.name || ''} ${s.unitName || ''}`);
  }, [filteredUnits, unitId]);

  const loadReport = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setNotice(null);
    try {
      const res = await rmmApi.getExecutiveReport(token, {
        preset,
        startDate: preset === 'CUSTOM' ? startDate : null,
        endDate: preset === 'CUSTOM' ? endDate : null,
        unitId,
        sectorId,
        neighborhood,
      });
      setReport(res);
    } catch (err) {
      setNotice({ err: true, text: err.message || 'Falha ao consolidar relatório executivo.' });
    } finally {
      setLoading(false);
    }
  }, [token, preset, startDate, endDate, unitId, sectorId, neighborhood]);

  useEffect(() => {
    if (preset === 'CUSTOM' && (!startDate || !endDate)) return;
    loadReport();
  }, [loadReport, preset, startDate, endDate]);

  function toggleSection(key) {
    setSelectedSections((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev; // mantém ao menos 1 seção ativa
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  }

  async function handleExportXlsx() {
    if (!token || exportingXlsx) return;
    setExportingXlsx(true);
    setNotice(null);
    try {
      const { blob, filename } = await rmmApi.downloadExecutiveReportXlsx(token, {
        preset,
        startDate: preset === 'CUSTOM' ? startDate : null,
        endDate: preset === 'CUSTOM' ? endDate : null,
        unitId,
        sectorId,
        neighborhood,
        sections: selectedSections,
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => window.URL.revokeObjectURL(url), 5000);
      setNotice({ err: false, text: `Planilha Excel (${filename}) gerada e registrada na trilha de auditoria.` });
    } catch (err) {
      setNotice({ err: true, text: err.message || 'Falha ao exportar Excel (.xlsx).' });
    } finally {
      setExportingXlsx(false);
    }
  }

  async function handleExportPdf() {
    if (!report) return;
    setNotice(null);
    try {
      await rmmApi.auditExecutiveReportExport(token, {
        format: 'PDF',
        preset: report.period?.preset || preset,
        scope: report.filters?.scope_label || 'Rede completa',
        sections: selectedSections,
      });
    } catch {
      // não impede impressão caso auditoria falhe transitoriamente
    }
    const html = buildInstitutionalPdfHtml(report, selectedSections);
    const popup = window.open('', '_blank', 'width=960,height=760');
    if (!popup) {
      setNotice({
        err: true,
        text: 'Permita pop-ups no navegador para abrir a visualização de impressão PDF A4.',
      });
      return;
    }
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
    }, 350);
    setNotice({ err: false, text: 'Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria).' });
  }

  const sla = report?.sla || {};
  const energy = report?.energy || {};
  const printing = report?.printing || {};
  const inv = report?.inventory_support || {};
  const chassisBreakdown = inv.chassis_breakdown || {};
  const byUnit = report?.by_unit_consolidated || [];

  return (
    <Wrapper data-executive-reports="true">
      <ToolbarCard>
        <ToolbarRow>
          <FilterGroup>
            <label>
              Período
              <select
                data-report-filter="preset"
                value={preset}
                onChange={(e) => setPreset(e.target.value)}
              >
                <option value="TODAY">Últimas 24 horas</option>
                <option value="7D">Últimos 7 dias</option>
                <option value="30D">Últimos 30 dias</option>
                <option value="CURRENT_MONTH">Mês atual</option>
                <option value="PREVIOUS_MONTH">Mês anterior</option>
                <option value="CUSTOM">Personalizado</option>
              </select>
            </label>

            {preset === 'CUSTOM' && (
              <>
                <label>
                  Data inicial
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </label>
                <label>
                  Data final
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </label>
              </>
            )}

            <label>
              Bairro / Distrito
              <select
                data-report-filter="neighborhood"
                value={neighborhood}
                onChange={(e) => {
                  setNeighborhood(e.target.value);
                  setUnitId('ALL');
                  setSectorId('ALL');
                }}
              >
                <option value="ALL">Todos os bairros</option>
                {neighborhoods.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Unidade de saúde
              <select
                data-report-filter="unit"
                value={unitId}
                onChange={(e) => {
                  setUnitId(e.target.value);
                  setSectorId('ALL');
                }}
              >
                <option value="ALL">Todas as unidades ({filteredUnits.length})</option>
                {filteredUnits.map((u) => (
                  <option key={u.id} value={u.id}>
                    {fixTextEncoding(u.name)}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Setor
              <select
                data-report-filter="sector"
                value={sectorId}
                onChange={(e) => setSectorId(e.target.value)}
              >
                <option value="ALL">
                  {unitId === 'ALL'
                    ? `Todos os setores (${availableSectors.length})`
                    : `Todos os setores da unidade (${availableSectors.length})`}
                </option>
                {availableSectors.map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {unitId === 'ALL'
                      ? `${fixTextEncoding(s.name)} — ${s.unitName}`
                      : fixTextEncoding(s.name)}
                  </option>
                ))}
              </select>
            </label>
          </FilterGroup>

          <ExportGroup>
            <SecondaryBtn type="button" onClick={loadReport} disabled={loading} title="Recarregar relatório">
              <IconRefresh size={14} />
            </SecondaryBtn>
            <SecondaryBtn
              type="button"
              data-report-export="PDF"
              disabled={!report || loading}
              onClick={handleExportPdf}
            >
              <IconPrinter size={14} />
              <span>Exportar PDF (A4)</span>
            </SecondaryBtn>
            <PrimaryBtn
              type="button"
              data-report-export="XLSX"
              disabled={!report || loading || exportingXlsx}
              onClick={handleExportXlsx}
            >
              <IconDownload size={14} />
              <span>{exportingXlsx ? 'Gerando Excel...' : 'Exportar Excel (.xlsx)'}</span>
            </PrimaryBtn>
          </ExportGroup>
        </ToolbarRow>

        <SectionsBar>
          <span className="sec-title">Seções incluídas no relatório:</span>
          {ALL_SECTIONS.map((s) => {
            const active = selectedSections.includes(s.key);
            return (
              <SectionPill
                key={s.key}
                type="button"
                data-report-section={s.key}
                $active={active}
                onClick={() => toggleSection(s.key)}
              >
                <span>{active ? '✓' : '+'}</span>
                <span>{s.label}</span>
              </SectionPill>
            );
          })}
        </SectionsBar>
      </ToolbarCard>

      {notice && <NoticeBar $err={notice.err}>{notice.text}</NoticeBar>}

      {loading && !report ? (
        <SectionCard>
          <SectionBody>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>
              Consolidando indicadores executivos da Secretaria de Saúde...
            </span>
          </SectionBody>
        </SectionCard>
      ) : report ? (
        <>
          <InstitutionalBanner>
            <div>
              <h2>Relatório Executivo — {fixTextEncoding(report.filters?.scope_label)}</h2>
              <p>
                Período: <strong>{report.period?.label}</strong> ({fmtDateBr(report.period?.start_iso)} a{' '}
                {fmtDateBr(report.period?.end_iso)}) · {report.filters?.units_count || 0} unidade(s) consolidada(s)
              </p>
            </div>
            <div className="meta-right">
              <span>
                Emitido por <strong>{fixTextEncoding(report.generated_by)}</strong>
              </span>
              <span>{fmtDateTimeBr(report.generated_at)}</span>
            </div>
          </InstitutionalBanner>

          <KpiBand>
            <KpiCell $dot="#2D6A4F">
              <span className="k-label">
                <span className="k-dot" /> Disponibilidade Geral
              </span>
              <span className="k-val">{fmtNum(sla.overall_availability_pct, 1)}%</span>
              <span className="k-sub">
                {chassisBreakdown.desktops || 0} Desk · {chassisBreakdown.laptops || 0} Note · {sla.online_network_devices || 0}/
                {sla.total_network_devices || 0} Rede
              </span>
            </KpiCell>
            <KpiCell $dot="#1D4ED8">
              <span className="k-label">
                <span className="k-dot" /> Energia Real / Frota Mês
              </span>
              <span className="k-val">{fmtBrl(energy.real_cost_brl)}</span>
              <span className="k-sub">
                {fmtNum(energy.real_kwh, 1)} kWh · Frota: {fmtBrl(energy.installed_month_brl)}/mês
              </span>
            </KpiCell>
            <KpiCell $dot="#7C3AED">
              <span className="k-label">
                <span className="k-dot" /> Páginas Impressas (LGPD)
              </span>
              <span className="k-val">{Number(printing.total_pages || 0).toLocaleString('pt-BR')}</span>
              <span className="k-sub">
                {printing.total_jobs || 0} trabalho(s) · {printing.unique_users || 0} usuário(s)
              </span>
            </KpiCell>
            <KpiCell $dot="#D97706">
              <span className="k-label">
                <span className="k-dot" /> Produtividade TI &amp; Críticos
              </span>
              <span className="k-val">
                {(inv.remote_sessions_count || 0) + (inv.remote_tasks_count || 0) + (inv.chat_messages_count || 0)}
              </span>
              <span className="k-sub">
                {inv.critical_hardware_count || 0} estação(ões) com alerta de hardware
              </span>
            </KpiCell>
          </KpiBand>

          {selectedSections.includes('SLA') && (
            <SectionCard data-report-preview="SLA">
              <SectionHead>
                <h3>
                  <IconActivity size={15} /> 1. SLA, Disponibilidade e Consolidado por Unidade
                </h3>
                <span className="tag">
                  {sla.open_alerts || 0} alerta(s) aberto(s) · {sla.inactive_24h_count || 0} inativo(s) &gt;24h
                </span>
              </SectionHead>
              <SectionBody>
                <TableScroller>
                  <DataTable>
                    <thead>
                      <tr>
                        <th>Unidade de saúde</th>
                        <th>Bairro</th>
                        <th className="num">PCs Online</th>
                        <th className="num">Desk / Note</th>
                        <th className="num">Rede Online</th>
                        <th className="num">Disp.</th>
                        <th className="num">Energia Real</th>
                        <th className="num">Frota / Mês</th>
                        <th className="num">Páginas</th>
                        <th className="num">Alertas</th>
                      </tr>
                    </thead>
                    <tbody>
                      {byUnit.length === 0 ? (
                        <tr>
                          <td colSpan={10} style={{ textAlign: 'center', color: '#64748B', padding: 18 }}>
                            Nenhuma unidade encontrada para o filtro selecionado.
                          </td>
                        </tr>
                      ) : (
                        byUnit.map((u) => (
                          <tr key={u.unit_id}>
                            <td style={{ fontWeight: 700 }}>{fixTextEncoding(u.unit_name)}</td>
                            <td style={{ color: '#64748B' }}>{fixTextEncoding(u.neighborhood)}</td>
                            <td className="num">
                              {u.online_machines}/{u.total_machines}
                            </td>
                            <td className="num">
                              {u.desktops_count || 0}D · {u.laptops_count || 0}NB
                              {u.other_chassis_count ? ` · ${u.other_chassis_count}O` : ''}
                            </td>
                            <td className="num">
                              {u.online_network_devices}/{u.total_network_devices}
                            </td>
                            <td className="num" style={{ fontWeight: 700, color: u.availability_pct >= 90 ? '#166534' : '#B45309' }}>
                              {fmtNum(u.availability_pct, 1)}%
                            </td>
                            <td className="num">{fmtBrl(u.energy_real_brl)}</td>
                            <td className="num">{fmtBrl(u.energy_installed_month_brl)}</td>
                            <td className="num">{Number(u.printed_pages || 0).toLocaleString('pt-BR')}</td>
                            <td className="num">{u.open_alerts}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </DataTable>
                </TableScroller>
              </SectionBody>
            </SectionCard>
          )}

          {selectedSections.includes('ENERGY') && (
            <SectionCard data-report-preview="ENERGY">
              <SectionHead>
                <h3>
                  <IconPower size={15} /> 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)
                </h3>
                <span className="tag">
                  {fixTextEncoding(energy.city_name)} · {fmtBrl(energy.effective_tariff_brl, 3)}/kWh
                </span>
              </SectionHead>
              <SectionBody>
                <MiniGrid>
                  <MiniStat>
                    <span className="ms-lbl">Potência Instantânea</span>
                    <strong className="ms-val">{Math.round(Number(energy.live_watts || 0))} W</strong>
                    <span className="ms-hint">Equipamentos online agora</span>
                  </MiniStat>
                  <MiniStat>
                    <span className="ms-lbl">Consumo Real ({report.period?.label})</span>
                    <strong className="ms-val">{fmtBrl(energy.real_cost_brl)}</strong>
                    <span className="ms-hint">{fmtNum(energy.real_kwh, 2)} kWh · {fmtNum(energy.co2_kg, 2)} kg CO₂</span>
                  </MiniStat>
                  <MiniStat>
                    <span className="ms-lbl">Gasto Fora do Expediente</span>
                    <strong className="ms-val">{fmtBrl(energy.after_hours_cost_brl)}</strong>
                    <span className="ms-hint">Economia potencial: {fmtBrl(energy.estimated_monthly_savings_brl)}/mês</span>
                  </MiniStat>
                  <MiniStat>
                    <span className="ms-lbl">Frota Instalada (Hora / Dia / Mês)</span>
                    <strong className="ms-val">{fmtBrl(energy.installed_month_brl)}/mês</strong>
                    <span className="ms-hint">
                      {fmtBrl(energy.installed_hour_brl)}/h · {fmtBrl(energy.installed_day_brl)}/dia
                    </span>
                  </MiniStat>
                </MiniGrid>

                {(energy.top_consumers || []).length > 0 && (
                  <TableScroller>
                    <DataTable>
                      <thead>
                        <tr>
                          <th>Top Consumidores (PCs e Ativos de Rede)</th>
                          <th>Unidade</th>
                          <th>Categoria</th>
                          <th className="num">Potência</th>
                          <th className="num">kWh Período</th>
                          <th className="num">Custo Real</th>
                        </tr>
                      </thead>
                      <tbody>
                        {energy.top_consumers.slice(0, 10).map((c, idx) => (
                          <tr key={`${c.asset_type}-${c.id || idx}`}>
                            <td style={{ fontWeight: 700 }}>{fixTextEncoding(c.name)}</td>
                            <td style={{ color: '#64748B' }}>{fixTextEncoding(c.unit_name)}</td>
                            <td>{fmtAssetType(c)}</td>
                            <td className="num">{Math.round(Number(c.live_watts || 0))} W</td>
                            <td className="num">{fmtNum(c.period_kwh, 2)}</td>
                            <td className="num" style={{ fontWeight: 700 }}>{fmtBrl(c.period_cost_brl)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </DataTable>
                  </TableScroller>
                )}
              </SectionBody>
            </SectionCard>
          )}

          {selectedSections.includes('PRINTING') && (
            <SectionCard data-report-preview="PRINTING">
              <SectionHead>
                <h3>
                  <IconPrinter size={15} /> 3. Auditoria de Impressões por Impressora e Usuário
                </h3>
                <span className="tag">
                  <IconShieldCheck size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  LGPD · Sem coleta de títulos de documentos
                </span>
              </SectionHead>
              <SectionBody>
                <DualGrid>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: 6, color: '#475569', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Ranking por Impressora ({(printing.by_printer || []).length})</span>
                      {printing.has_cost_configured && (
                        <span style={{ color: '#2D6A4F', fontVariantNumeric: 'tabular-nums' }}>
                          Total estimado: {Number(printing.total_estimated_cost_brl || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      )}
                    </div>
                    <TableScroller>
                      <DataTable>
                        <thead>
                          <tr>
                            <th>Impressora</th>
                            <th>Unidade</th>
                            <th className="num">Toner</th>
                            <th className="num">Agentes</th>
                            <th className="num">Real (SNMP)</th>
                            {printing.has_cost_configured && <th className="num">Custo (R$)</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {(printing.by_printer || []).length === 0 ? (
                            <tr>
                              <td colSpan={printing.has_cost_configured ? 6 : 5} style={{ textAlign: 'center', color: '#64748B', padding: 14 }}>
                                Sem impressões registradas no período.
                              </td>
                            </tr>
                          ) : (
                            printing.by_printer.slice(0, 10).map((p, i) => (
                              <tr key={`${p.device_id || p.name}-${i}`}>
                                <td style={{ fontWeight: 700 }}>
                                  {fixTextEncoding(p.name)}
                                  {p.is_color_printer && (
                                    <span style={{ marginLeft: 5, fontSize: '0.6rem', color: '#1D4ED8', fontWeight: 700 }}>
                                      Cor
                                    </span>
                                  )}
                                </td>
                                <td style={{ color: '#64748B' }}>{fixTextEncoding(p.unit_name)}</td>
                                <td className="num">
                                  {p.min_toner_pct !== null && p.min_toner_pct !== undefined
                                    ? `${p.min_toner_pct}%`
                                    : '—'}
                                </td>
                                <td className="num">
                                  {Number(p.pages_total || 0).toLocaleString('pt-BR')}
                                </td>
                                <td className="num" style={{ fontWeight: 700 }}>
                                  {Number(p.snmp_pages_period || 0).toLocaleString('pt-BR')}
                                  {Number(p.snmp_color_pages_period || 0) > 0 && (
                                    <div style={{ fontSize: '0.62rem', fontWeight: 500, color: '#64748B' }}>
                                      P&amp;B {Number(p.snmp_mono_pages_period || 0).toLocaleString('pt-BR')} · Cor {Number(p.snmp_color_pages_period || 0).toLocaleString('pt-BR')}
                                    </div>
                                  )}
                                </td>
                                {printing.has_cost_configured && (
                                  <td className="num" style={{ fontWeight: 700, color: '#2D6A4F' }}>
                                    {p.cost_configured
                                      ? Number(p.estimated_cost_brl || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                                      : '—'}
                                  </td>
                                )}
                              </tr>
                            ))
                          )}
                        </tbody>
                      </DataTable>
                    </TableScroller>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: 6, color: '#475569' }}>
                      Ranking por Usuário ({(printing.by_user || []).length})
                    </div>
                    <TableScroller>
                      <DataTable>
                        <thead>
                          <tr>
                            <th>Usuário</th>
                            <th>Estações</th>
                            <th className="num">Trab.</th>
                            <th className="num">Páginas</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(printing.by_user || []).length === 0 ? (
                            <tr>
                              <td colSpan={4} style={{ textAlign: 'center', color: '#64748B', padding: 14 }}>
                                Sem usuários auditados no período.
                              </td>
                            </tr>
                          ) : (
                            printing.by_user.slice(0, 10).map((u) => (
                              <tr key={u.user_name}>
                                <td style={{ fontWeight: 700 }}>{u.user_name}</td>
                                <td style={{ color: '#64748B' }}>{(u.machines || []).join(', ') || '—'}</td>
                                <td className="num">{u.jobs_count}</td>
                                <td className="num" style={{ fontWeight: 700 }}>
                                  {Number(u.pages_total || 0).toLocaleString('pt-BR')}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </DataTable>
                    </TableScroller>
                  </div>
                </DualGrid>
              </SectionBody>
            </SectionCard>
          )}

          {selectedSections.includes('INVENTORY') && (
            <SectionCard data-report-preview="INVENTORY">
              <SectionHead>
                <h3>
                  <IconMonitor size={15} /> 4. Inventário Crítico &amp; Produtividade da Equipe de TI
                </h3>
                <span className="tag">
                  <IconClipboardList size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  {chassisBreakdown.desktops || 0} Desktop(s) · {chassisBreakdown.laptops || 0} Notebook(s)
                  {(chassisBreakdown.mini_pcs || 0) + (chassisBreakdown.all_in_ones || 0) + (chassisBreakdown.servers || 0) > 0
                    ? ` · ${(chassisBreakdown.mini_pcs || 0) + (chassisBreakdown.all_in_ones || 0) + (chassisBreakdown.servers || 0)} outro(s)`
                    : ''}
                </span>
              </SectionHead>
              <SectionBody>
                <MiniGrid>
                  <MiniStat>
                    <span className="ms-lbl">Desktops × Notebooks</span>
                    <strong className="ms-val">
                      {chassisBreakdown.desktops || 0} / {chassisBreakdown.laptops || 0}
                    </strong>
                    <span className="ms-hint">
                      Total: {inv.total_machines || 0} estação(ões) no escopo
                    </span>
                  </MiniStat>
                  <MiniStat>
                    <span className="ms-lbl">Acessos Remotos (RustDesk)</span>
                    <strong className="ms-val">{inv.remote_sessions_count || 0}</strong>
                    <span className="ms-hint">Sessões iniciadas no período</span>
                  </MiniStat>
                  <MiniStat>
                    <span className="ms-lbl">Tarefas Remotas / Chat TI</span>
                    <strong className="ms-val">
                      {inv.remote_tasks_count || 0} / {inv.chat_messages_count || 0}
                    </strong>
                    <span className="ms-hint">Ações assinadas e mensagens</span>
                  </MiniStat>
                  <MiniStat>
                    <span className="ms-lbl">Desligamentos Auto / Adiamentos</span>
                    <strong className="ms-val">
                      {inv.auto_shutdowns_count || 0} / {inv.user_defers_count || 0}
                    </strong>
                    <span className="ms-hint">Política fora do expediente</span>
                  </MiniStat>
                </MiniGrid>

                <TableScroller>
                  <DataTable>
                    <thead>
                      <tr>
                        <th>Estações com Pontos de Atenção ({(inv.critical_machines || []).length})</th>
                        <th>Tipo</th>
                        <th>Unidade</th>
                        <th className="num">RAM</th>
                        <th className="num">Disco</th>
                        <th>Alertas de Hardware / Energia</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(inv.critical_machines || []).length === 0 ? (
                        <tr>
                          <td colSpan={6} style={{ textAlign: 'center', color: '#166534', padding: 14, fontWeight: 600 }}>
                            Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo.
                          </td>
                        </tr>
                      ) : (
                        inv.critical_machines.slice(0, 15).map((m) => (
                          <tr key={m.id}>
                            <td style={{ fontWeight: 700 }}>{m.hostname}</td>
                            <td>{m.chassis_label || formatChassisLabel(m.chassis_type)}</td>
                            <td style={{ color: '#64748B' }}>{fixTextEncoding(m.unit_name)}</td>
                            <td className="num">{m.ram_gb} GB</td>
                            <td className="num">{m.disk_usage_pct}%</td>
                            <td>
                              {(m.hardware_flags || []).map((f) => (
                                <FlagBadge
                                  key={f}
                                  $tone={f.includes('Disco') || f.includes('Temperatura') ? 'crit' : 'warn'}
                                >
                                  {f}
                                </FlagBadge>
                              ))}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </DataTable>
                </TableScroller>
              </SectionBody>
            </SectionCard>
          )}
        </>
      ) : null}
    </Wrapper>
  );
}
