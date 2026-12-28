import { fixTextEncoding } from '../styles/theme';

function escHtml(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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

/**
 * Gera o HTML formatado em padrão A4 para impressão / salvamento em PDF
 * exclusivamente focado em quantidade de impressões (por unidade, impressora e usuário).
 */
export function buildPrintingReportPdfHtml(report) {
  const printing = report?.printing || {};
  const byUnitAll = Array.isArray(report?.by_unit_consolidated)
    ? [...report.by_unit_consolidated]
    : [];
  const totalPages = Number(printing.total_pages || 0);
  const totalSnmpPages = Number(printing.total_snmp_pages || 0);

  const unitRows = byUnitAll
    .sort(
      (a, b) =>
        Math.max(Number(b.snmp_printed_pages || 0), Number(b.printed_pages || 0)) -
        Math.max(Number(a.snmp_printed_pages || 0), Number(a.printed_pages || 0))
    )
    .map((u) => {
      const pages = Number(u.printed_pages || 0);
      const snmpPages = Number(u.snmp_printed_pages || 0);
      const refTotal = totalSnmpPages > 0 ? totalSnmpPages : totalPages;
      const refVal = totalSnmpPages > 0 ? snmpPages : pages;
      const pct = refTotal > 0 ? ((refVal / refTotal) * 100).toFixed(1) : '0.0';
      return `<tr>
        <td><strong>${escHtml(fixTextEncoding(u.unit_name || u.name || '—'))}</strong></td>
        <td>${escHtml(fixTextEncoding(u.neighborhood || 'Ipojuca'))}</td>
        <td class="num">${Number(u.total_network_devices || 0)}</td>
        <td class="num">${pct}%</td>
        <td class="num">${pages.toLocaleString('pt-BR')}</td>
        <td class="num"><strong>${snmpPages.toLocaleString('pt-BR')}</strong></td>
      </tr>`;
    })
    .join('');

  const printerRows = (printing.by_printer || [])
    .map(
      (p) => `<tr>
        <td><strong>${escHtml(fixTextEncoding(p.name || '—'))}</strong></td>
        <td>${escHtml(fixTextEncoding(p.unit_name || '—'))}${p.sector_name ? `<div style="font-size:8.5px;color:#5C6B61;">${escHtml(fixTextEncoding(p.sector_name))}</div>` : ''}</td>
        <td>${escHtml(p.address || '—')}</td>
        <td class="num">${
          p.min_toner_pct !== null && p.min_toner_pct !== undefined
            ? `${p.min_toner_pct}%`
            : '—'
        }</td>
        <td class="num">${Number(p.jobs_count || 0).toLocaleString('pt-BR')}</td>
        <td class="num">${Number(p.pages_total || 0).toLocaleString('pt-BR')}</td>
        <td class="num"><strong>${Number(p.snmp_pages_period || 0).toLocaleString('pt-BR')}</strong></td>
        <td class="num">${
          p.lifetime_pages !== null && p.lifetime_pages !== undefined
            ? Number(p.lifetime_pages).toLocaleString('pt-BR')
            : '—'
        }</td>
      </tr>`
    )
    .join('');

  const userRows = (printing.by_user || [])
    .map(
      (u) => `<tr>
        <td><strong>${escHtml(u.user_name || '—')}</strong></td>
        <td>${escHtml((u.machines || []).join(', ') || '—')}</td>
        <td class="num">${Number(u.jobs_count || 0).toLocaleString('pt-BR')}</td>
        <td class="num">${Number(u.errors_count || 0).toLocaleString('pt-BR')}</td>
        <td class="num"><strong>${Number(u.pages_total || 0).toLocaleString('pt-BR')}</strong></td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Pulso RMM — Relatório de Quantidade de Impressões</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", Arial, sans-serif; color: #1E2420; margin: 0; font-size: 11px; line-height: 1.45; }
    header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #2D6A4F; padding-bottom: 10px; margin-bottom: 14px; }
    .brand { font-size: 15px; font-weight: 800; color: #2D6A4F; letter-spacing: -0.01em; }
    .subtitle { font-size: 11px; color: #526058; margin-top: 2px; }
    .meta { text-align: right; font-size: 10px; color: #526058; }
    .block { margin-bottom: 16px; page-break-inside: avoid; }
    h2 { font-size: 12.5px; color: #1E2420; border-left: 3px solid #2D6A4F; padding-left: 8px; margin: 0 0 8px 0; }
    h3 { font-size: 11px; color: #405046; margin: 10px 0 4px 0; }
    .kpi-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 10px; }
    .kpi { border: 1px solid #D9E2DC; border-radius: 6px; padding: 7px 9px; background: #F8FAF9; }
    .kpi span { display: block; font-size: 9px; text-transform: uppercase; color: #5C6B61; font-weight: 700; }
    .kpi strong { display: block; font-size: 13.5px; color: #1E2420; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; margin-top: 4px; font-size: 10px; }
    th, td { border-bottom: 1px solid #E3E9E5; padding: 5px 6px; text-align: left; }
    th { background: #F2F6F4; color: #3A473F; font-weight: 700; text-transform: uppercase; font-size: 9px; }
    .num { text-align: right; font-variant-numeric: tabular-nums; }
    footer { margin-top: 16px; padding-top: 8px; border-top: 1px solid #D9E2DC; font-size: 9.5px; color: #5C6B61; display: flex; justify-content: space-between; gap: 12px; }
  </style>
</head>
<body>
  <header>
    <div>
      <div class="brand">Pulso RMM · Relatório de Quantidade de Impressões</div>
      <div class="subtitle">Escopo: ${escHtml(fixTextEncoding(report?.filters?.scope_label || 'Rede completa'))} · Período: ${escHtml(report?.period?.label || '')} (${fmtDateBr(report?.period?.start_iso)} a ${fmtDateBr(report?.period?.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${escHtml(report?.generated_by || 'Pulso RMM')}</strong></div>
      <div>Em: ${fmtDateTimeBr(report?.generated_at)}</div>
    </div>
  </header>

  <section class="block">
    <h2>Resumo de Volume Impresso no Período</h2>
    <div class="kpi-row">
      <div class="kpi"><span>Auditado (Agentes)</span><strong>${totalPages.toLocaleString('pt-BR')}</strong></div>
      <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${totalSnmpPages.toLocaleString('pt-BR')}</strong></div>
      <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(printing.total_jobs || 0).toLocaleString('pt-BR')}</strong></div>
      <div class="kpi"><span>Usuários Auditados</span><strong>${Number(printing.unique_users || 0).toLocaleString('pt-BR')}</strong></div>
      <div class="kpi"><span>Falhas de Impressão</span><strong>${Number(printing.total_errors || 0).toLocaleString('pt-BR')}</strong></div>
    </div>
    <div style="font-size:9.5px;color:#526058;background:#F6F9F7;border:1px solid #DCE5DF;border-radius:6px;padding:6px 9px;">
      <strong>Como ler:</strong> <em>Real (SNMP)</em> mede a diferença do contador físico da impressora no período (inclui xerox/cópias e estações ainda sem agente); <em>Auditado (Agentes)</em> soma as impressões rastreadas por usuário nos PCs com Pulso RMM (Event ID 307).
    </div>
  </section>

  <section class="block">
    <h2>1. Quantidade de Impressões por Unidade (${byUnitAll.length})</h2>
    <table>
      <thead><tr><th>Unidade</th><th>Bairro</th><th class="num">Ativos</th><th class="num">% Total</th><th class="num">Agentes</th><th class="num">Real (SNMP)</th></tr></thead>
      <tbody>${unitRows || '<tr><td colspan="6">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(printing.by_printer || []).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade / Setor</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trab.</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th><th class="num">Contador Vida</th></tr></thead>
      <tbody>${printerRows || '<tr><td colspan="8">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(printing.by_user || []).length})</h2>
    <table>
      <thead><tr><th>Usuário</th><th>Estações Utilizadas</th><th class="num">Trabalhos</th><th class="num">Falhas</th><th class="num">Páginas</th></tr></thead>
      <tbody>${userRows || '<tr><td colspan="5">Nenhuma impressão por usuário auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos/conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`;
}
