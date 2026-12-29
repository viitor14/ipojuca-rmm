/**
 * Motor de Relatórios Executivos & Prestação de Contas (Ciclo #74)
 * Gera o objeto estruturado das 4 seções aprovadas e constrói o workbook
 * Excel (.xlsx) multi-abas usando o gerador nativo xlsxBuilder.js.
 */
const { buildXlsxBuffer } = require('./xlsxBuilder');

function resolveReportPeriod({ preset = '30D', startDate = null, endDate = null } = {}) {
  const now = new Date();
  const recifeNow = new Date(now.getTime() - 3 * 3600 * 1000);
  const recifeY = recifeNow.getUTCFullYear();
  const recifeM = recifeNow.getUTCMonth();
  const p = String(preset || '30D').toUpperCase();
  let start;
  let end = new Date(now.getTime());
  let label = 'Últimos 30 dias';

  if (p === 'TODAY' || p === '1D') {
    start = new Date(now.getTime() - 24 * 3600 * 1000);
    label = 'Últimas 24 horas';
  } else if (p === '7D') {
    start = new Date(now.getTime() - 7 * 24 * 3600 * 1000);
    label = 'Últimos 7 dias';
  } else if (p === 'CURRENT_MONTH') {
    start = new Date(Date.UTC(recifeY, recifeM, 1, 3, 0, 0));
    label = `Mês atual (${String(recifeM + 1).padStart(2, '0')}/${recifeY})`;
  } else if (p === 'PREVIOUS_MONTH') {
    const prevM = recifeM === 0 ? 11 : recifeM - 1;
    const prevY = recifeM === 0 ? recifeY - 1 : recifeY;
    start = new Date(Date.UTC(prevY, prevM, 1, 3, 0, 0));
    end = new Date(Date.UTC(recifeY, recifeM, 1, 2, 59, 59));
    label = `Mês anterior (${String(prevM + 1).padStart(2, '0')}/${prevY})`;
  } else if (p === 'CUSTOM' && startDate && endDate) {
    const s = new Date(`${String(startDate).slice(0, 10)}T00:00:00-03:00`);
    const e = new Date(`${String(endDate).slice(0, 10)}T23:59:59-03:00`);
    if (!Number.isNaN(s.getTime()) && !Number.isNaN(e.getTime()) && e >= s) {
      start = s;
      end = e;
      label = `${String(startDate).slice(0, 10)} a ${String(endDate).slice(0, 10)}`;
    } else {
      start = new Date(now.getTime() - 30 * 24 * 3600 * 1000);
      label = 'Últimos 30 dias';
    }
  } else {
    start = new Date(now.getTime() - 30 * 24 * 3600 * 1000);
    label = 'Últimos 30 dias';
  }

  const days = Math.max(1, Math.min(365, Math.ceil((end.getTime() - start.getTime()) / (24 * 3600 * 1000))));
  return {
    preset: p,
    label,
    days,
    start_iso: start.toISOString(),
    end_iso: end.toISOString(),
    start_date: start,
    end_date: end,
  };
}

const ASSET_CLASS_PT = {
  DESKTOP: 'Desktop',
  LAPTOP: 'Notebook',
  MINI_PC: 'Mini PC',
  ALL_IN_ONE: 'All-in-One',
  SERVER: 'Servidor',
  PRINTER: 'Impressora',
  SWITCH: 'Switch',
  ROUTER: 'Roteador',
  ACCESS_POINT: 'Access Point',
  UPS: 'Nobreak',
  OTHER: 'Rede',
};

function formatAssetClassPt(raw, fallback = 'Desktop') {
  const key = String(raw || '').trim().toUpperCase();
  return ASSET_CLASS_PT[key] || fallback;
}

function buildExecutiveReportWorkbook(report, selectedSections = null) {
  const secSet = new Set(
    Array.isArray(selectedSections) && selectedSections.length > 0
      ? selectedSections.map((s) => String(s).toUpperCase())
      : ['SLA', 'ENERGY', 'PRINTING', 'INVENTORY']
  );

  const cb = report.inventory_support?.chassis_breakdown || {};
  const metaSub = `Período: ${report.period.label} · Escopo: ${report.filters.scope_label} · Frota: ${cb.desktops || 0} Desktop(s), ${cb.laptops || 0} Notebook(s) · Gerado em: ${new Date(
    report.generated_at
  ).toLocaleString('pt-BR')} · Emissor: ${report.generated_by || 'Pulso RMM'}`;

  const sheets = [];

  // Aba 1: Resumo Executivo Consolidado
  sheets.push({
    name: 'Resumo Executivo',
    title: 'PULSO RMM — RELATÓRIO EXECUTIVO DE TI E INFRAESTRUTURA (SECRETARIA DE SAÚDE DE IPOJUCA)',
    subtitle: metaSub,
    headers: [
      'Unidade',
      'Bairro',
      'PCs Online/Total',
      'Desktops',
      'Notebooks',
      'Disponibilidade (%)',
      'Ativos Rede Online/Total',
      'Energia Real (kWh)',
      'Energia Real (R$)',
      'Energia Fora Exped. (R$)',
      'Projeção Frota (R$/mês)',
      'Páginas Impressas',
      'Alertas Abertos',
      'Atendimentos TI',
    ],
    rows: (report.by_unit_consolidated || []).map((u) => [
      u.unit_name,
      u.neighborhood,
      `${u.online_machines}/${u.total_machines}`,
      u.desktops_count || 0,
      u.laptops_count || 0,
      u.availability_pct,
      `${u.online_network_devices}/${u.total_network_devices}`,
      u.energy_real_kwh,
      u.energy_real_brl,
      u.energy_after_hours_brl,
      u.energy_installed_month_brl,
      u.printed_pages,
      u.open_alerts,
      u.support_actions,
    ]),
  });

  // Aba 2: SLA e Disponibilidade
  if (secSet.has('SLA')) {
    sheets.push({
      name: 'SLA e Disponibilidade',
      title: 'SEÇÃO 1 — SLA DE DISPONIBILIDADE E INCIDENTES DA REDE',
      subtitle: `Disponibilidade geral: ${report.sla.overall_availability_pct}% · Alertas abertos: ${report.sla.open_alerts} · Resolvidos no período: ${report.sla.resolved_alerts} · Inativos >24h: ${report.sla.inactive_24h_count}`,
      headers: ['Severidade', 'Tipo / Origem', 'Equipamento', 'Unidade', 'Mensagem', 'Situação', 'Data/Hora'],
      rows: (report.sla.incidents || []).map((inc) => [
        inc.severity,
        inc.source,
        inc.asset_name,
        inc.unit_name,
        inc.message,
        inc.status,
        inc.created_at ? new Date(inc.created_at).toLocaleString('pt-BR') : '—',
      ]),
    });
  }

  // Aba 3: Consumo de Energia
  if (secSet.has('ENERGY')) {
    sheets.push({
      name: 'Consumo de Energia',
      title: 'SEÇÃO 2 — CONSUMO DE ENERGIA ELÉTRICA E PROJEÇÃO ORÇAMENTÁRIA',
      subtitle: `Tarifa: R$ ${Number(report.energy.effective_tariff_brl || 0).toFixed(5)}/kWh (${report.energy.city_name} · ${report.energy.utility_provider}) · Real: ${report.energy.real_kwh} kWh (R$ ${report.energy.real_cost_brl}) · Fora Expediente: R$ ${report.energy.after_hours_cost_brl} · Projeção Frota: R$ ${report.energy.installed_month_brl}/mês`,
      headers: [
        'Equipamento',
        'Tipo',
        'Unidade',
        'Status',
        'Potência Agora (W)',
        'Potência Instalada (W)',
        'Consumo Real (kWh)',
        'Custo Real (R$)',
        'Fora Expediente (R$)',
        'Projeção Hora (R$)',
        'Projeção Dia (R$)',
        'Projeção Mês (R$)',
      ],
      rows: (report.energy.top_consumers || []).map((c) => [
        c.name,
        c.asset_type === 'MACHINE'
          ? formatAssetClassPt(c.inferred_chassis || c.chassis_type, 'Desktop')
          : formatAssetClassPt(c.device_type, 'Rede'),
        c.unit_name,
        c.is_online ? 'Ligado' : 'Desligado',
        c.live_watts,
        c.installed_watts,
        c.period_kwh,
        c.period_cost_brl,
        c.after_hours_cost_brl,
        c.installed_hour_brl,
        c.installed_day_brl,
        c.installed_month_brl,
      ]),
    });
  }

  // Aba 4: Auditoria de Impressões (LGPD — sem títulos de documentos)
  if (secSet.has('PRINTING')) {
    sheets.push({
      name: 'Impressoes por Impressora',
      title: 'SEÇÃO 3A — AUDITORIA DE IMPRESSÕES POR IMPRESSORA (LGPD: SEM TÍTULOS DE DOCUMENTOS)',
      subtitle: `Total no período: ${report.printing.total_pages} páginas em ${report.printing.total_jobs} trabalho(s) · Erros: ${report.printing.total_errors}`,
      headers: ['Impressora', 'Unidade', 'Setor', 'IP / Hostname', 'Modelo', 'Menor Toner (%)', 'Contador Vitalício', 'Trabalhos', 'Páginas no Período', 'Erros'],
      rows: (report.printing.by_printer || []).map((p) => [
        p.name,
        p.unit_name,
        p.sector_name || '—',
        p.address,
        p.model || '—',
        p.min_toner_pct !== null && p.min_toner_pct !== undefined ? p.min_toner_pct : '—',
        p.lifetime_pages !== null && p.lifetime_pages !== undefined ? p.lifetime_pages : '—',
        p.jobs_count,
        p.pages_total,
        p.errors_count,
      ]),
    });

    sheets.push({
      name: 'Impressoes por Usuario',
      title: 'SEÇÃO 3B — RANKING DE IMPRESSÕES POR USUÁRIO (LGPD)',
      subtitle: metaSub,
      headers: ['Usuário', 'Unidades / Estações', 'Trabalhos', 'Total de Páginas', 'Erros'],
      rows: (report.printing.by_user || []).map((u) => [
        u.user_name,
        (u.machines || []).join(', ') || '—',
        u.jobs_count,
        u.pages_total,
        u.errors_count,
      ]),
    });
  }

  // Aba 5: Inventário Crítico e Produtividade TI
  if (secSet.has('INVENTORY')) {
    sheets.push({
      name: 'Inventario e Atendimentos',
      title: 'SEÇÃO 4 — INVENTÁRIO CRÍTICO DE HARDWARE E PRODUTIVIDADE DA EQUIPE DE TI',
      subtitle: `Desktops: ${cb.desktops || 0} · Notebooks: ${cb.laptops || 0} · Mini PCs/AIO/Servidores: ${(cb.mini_pcs || 0) + (cb.all_in_ones || 0) + (cb.servers || 0)} · Sessões RustDesk: ${report.inventory_support.remote_sessions_count} · Ações Remotas: ${report.inventory_support.remote_tasks_count} · Chat TI: ${report.inventory_support.chat_messages_count} · Desligamentos Auto: ${report.inventory_support.auto_shutdowns_count}`,
      headers: [
        'Estação',
        'Tipo',
        'Unidade',
        'Setor',
        'Status',
        'CPU',
        'RAM (GB)',
        'Disco (%)',
        'Temp. (°C)',
        'Versão Agente',
        'Alertas de Hardware',
      ],
      rows: (report.inventory_support.machines_summary || []).map((m) => [
        m.hostname,
        m.chassis_label || formatAssetClassPt(m.chassis_type, 'Desktop'),
        m.unit_name,
        m.sector_name || '—',
        m.health_status,
        m.cpu_model || '—',
        m.ram_gb,
        m.disk_usage_pct,
        m.temperature_c || '—',
        m.agent_version,
        (m.hardware_flags || []).join('; ') || 'Normal',
      ]),
    });
  }

  return buildXlsxBuffer(sheets);
}

module.exports = {
  resolveReportPeriod,
  buildExecutiveReportWorkbook,
};
