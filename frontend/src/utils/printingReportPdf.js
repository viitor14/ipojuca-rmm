import { fixTextEncoding } from '../styles/theme';

function escHtml(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtInt(v) {
  return Number(v || 0).toLocaleString('pt-BR');
}

function fmtBrl(v) {
  return Number(v || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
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

function getSourceLabel(p) {
  const mode = p?.source_mode;
  const snmp = Number(p?.snmp_pages_period || 0);
  const agent = Number(p?.pages_total || 0);
  if (mode === 'SNMP_AND_AGENT' || (snmp > 0 && agent > 0)) return 'Contador + Estações';
  if (mode === 'SNMP' || snmp > 0) return 'Contador físico';
  if (mode === 'AGENT' || agent > 0) return 'Estações';
  return 'Sem movimento';
}

function getSourceBadgeClass(label) {
  if (label === 'Contador + Estações') return 'badge-both';
  if (label === 'Contador físico') return 'badge-snmp';
  if (label === 'Estações') return 'badge-agent';
  return 'badge-none';
}

/**
 * Gera o HTML executivo em padrão A4 para impressão / salvamento em PDF
 * focado em quantidade consolidada de impressões (contador físico + estações sem dupla contagem)
 * e acumulado desde o início do mês.
 */
export function buildPrintingReportPdfHtml(report) {
  const printing = report?.printing || {};
  const period = report?.period || {};
  const byUnitAll = Array.isArray(report?.by_unit_consolidated)
    ? [...report.by_unit_consolidated]
    : [];
  const byPrinter = Array.isArray(printing.by_printer) ? [...printing.by_printer] : [];
  const byUser = Array.isArray(printing.by_user) ? [...printing.by_user] : [];

  const totalAudited = Number(printing.total_pages || 0);
  const totalSnmp = Number(printing.total_snmp_pages || 0);
  const totalConsolidated =
    printing.total_consolidated_pages !== undefined && printing.total_consolidated_pages !== null
      ? Number(printing.total_consolidated_pages)
      : byPrinter.length > 0
      ? byPrinter.reduce(
          (acc, p) => acc + Math.max(Number(p.snmp_pages_period || 0), Number(p.pages_total || 0)),
          0
        )
      : Math.max(totalSnmp, totalAudited);

  const unidentifiedPages =
    printing.unidentified_pages !== undefined && printing.unidentified_pages !== null
      ? Number(printing.unidentified_pages)
      : Math.max(0, totalConsolidated - totalAudited);

  const totalMono = Number(printing.total_snmp_mono_pages || 0);
  const totalColor = Number(printing.total_snmp_color_pages || 0);
  const hasCost = Boolean(printing.has_cost_configured && printing.total_estimated_cost_brl !== null);

  const isCurrentMonth = String(period.preset || '').toUpperCase() === 'CURRENT_MONTH';
  const mtd = printing.month_to_date || null;
  const elapsedDays = Math.max(1, Number(period.days || 1));
  const dailyAvg = Math.round(totalConsolidated / elapsedDays);

  const showUnitsSection = byUnitAll.length > 1;
  let sectionNum = 1;

  // 1. Unidades (somente quando há mais de 1 unidade no escopo)
  const unitsSectionNumber = showUnitsSection ? sectionNum++ : null;
  const maxUnitPages = Math.max(
    1,
    ...byUnitAll.map((u) => {
      if (u.consolidated_printed_pages !== undefined && u.consolidated_printed_pages !== null) {
        return Number(u.consolidated_printed_pages);
      }
      return Math.max(Number(u.snmp_printed_pages || 0), Number(u.printed_pages || 0));
    })
  );

  const unitRows = byUnitAll
    .map((u) => {
      const unitTotal =
        u.consolidated_printed_pages !== undefined && u.consolidated_printed_pages !== null
          ? Number(u.consolidated_printed_pages)
          : Math.max(Number(u.snmp_printed_pages || 0), Number(u.printed_pages || 0));
      const printersCount =
        u.printers_count !== undefined && u.printers_count !== null
          ? Number(u.printers_count)
          : byPrinter.filter((p) => Number(p.unit_id) === Number(u.unit_id)).length;
      const pct = totalConsolidated > 0 ? ((unitTotal / totalConsolidated) * 100).toFixed(1) : '0.0';
      const barPct = totalConsolidated > 0 ? Math.max(unitTotal > 0 ? 3 : 0, Math.round((unitTotal / maxUnitPages) * 100)) : 0;
      return { ...u, unitTotal, printersCount, pct, barPct };
    })
    .sort((a, b) => b.unitTotal - a.unitTotal || String(a.unit_name || a.name || '').localeCompare(String(b.unit_name || b.name || ''), 'pt-BR'))
    .map(
      (u) => `<tr>
        <td><strong>${escHtml(fixTextEncoding(u.unit_name || u.name || '—'))}</strong></td>
        <td>${escHtml(fixTextEncoding(u.neighborhood || 'Ipojuca'))}</td>
        <td class="num">${fmtInt(u.printersCount)}</td>
        <td>
          <div class="bar-wrap">
            <div class="bar-track"><div class="bar-fill" style="width:${u.barPct}%"></div></div>
            <span class="bar-pct">${u.pct}%</span>
          </div>
        </td>
        <td class="num"><strong>${fmtInt(u.unitTotal)}</strong></td>
      </tr>`
    )
    .join('');

  // 2. Impressoras
  const printersSectionNumber = sectionNum++;
  const printerTotalConsolidated = byPrinter.reduce(
    (acc, p) =>
      acc +
      (p.consolidated_pages !== undefined && p.consolidated_pages !== null
        ? Number(p.consolidated_pages)
        : Math.max(Number(p.snmp_pages_period || 0), Number(p.pages_total || 0))),
    0
  );
  const printerTotalCost = byPrinter.reduce((acc, p) => acc + Number(p.estimated_cost_brl || 0), 0);

  const printerRows = byPrinter
    .map((p) => {
      const snmpP = Number(p.snmp_pages_period || 0);
      const agentP = Number(p.pages_total || 0);
      const consolidatedP =
        p.consolidated_pages !== undefined && p.consolidated_pages !== null
          ? Number(p.consolidated_pages)
          : Math.max(snmpP, agentP);
      const srcLabel = getSourceLabel(p);
      const srcClass = getSourceBadgeClass(srcLabel);
      const breakdownParts = [];
      if (agentP > 0) breakdownParts.push(`${fmtInt(agentP)} por usuário`);
      if (snmpP > 0) breakdownParts.push(`${fmtInt(snmpP)} contador`);
      const breakdownLine =
        breakdownParts.length > 0 && consolidatedP > 0
          ? `<div class="cell-sub">${breakdownParts.join(' · ')}</div>`
          : '';
      const tonerVal =
        p.min_toner_pct !== null && p.min_toner_pct !== undefined
          ? `<span class="${Number(p.min_toner_pct) <= 15 ? 'toner-low' : ''}">${p.min_toner_pct}%</span>`
          : '—';

      return `<tr>
        <td>
          <strong>${escHtml(fixTextEncoding(p.name || '—'))}</strong>
          ${p.address && p.address !== '—' ? `<div class="cell-sub">${escHtml(p.address)}</div>` : ''}
        </td>
        <td>
          ${escHtml(fixTextEncoding(p.unit_name || '—'))}
          ${p.sector_name ? `<div class="cell-sub">${escHtml(fixTextEncoding(p.sector_name))}</div>` : ''}
        </td>
        <td class="num">${tonerVal}</td>
        <td><span class="badge ${srcClass}">${escHtml(srcLabel)}</span></td>
        <td class="num">
          <strong class="total-num">${fmtInt(consolidatedP)}</strong>
          ${breakdownLine}
        </td>
        <td class="num">${
          p.lifetime_pages !== null && p.lifetime_pages !== undefined ? fmtInt(p.lifetime_pages) : '—'
        }</td>
        ${
          hasCost
            ? `<td class="num">${p.cost_configured && p.estimated_cost_brl !== null ? fmtBrl(p.estimated_cost_brl) : '—'}</td>`
            : ''
        }
      </tr>`;
    })
    .join('');

  // 3. Usuários (LGPD)
  const usersSectionNumber = sectionNum++;
  const maxUserPages = Math.max(1, ...byUser.map((u) => Number(u.pages_total || 0)));
  const userTotalPages = byUser.reduce((acc, u) => acc + Number(u.pages_total || 0), 0);
  const userTotalJobs = byUser.reduce((acc, u) => acc + Number(u.jobs_count || 0), 0);
  const userTotalErrors = byUser.reduce((acc, u) => acc + Number(u.errors_count || 0), 0);

  const userRows = byUser
    .map((u) => {
      const pages = Number(u.pages_total || 0);
      const barPct = pages > 0 ? Math.max(3, Math.round((pages / maxUserPages) * 100)) : 0;
      return `<tr>
        <td><strong>${escHtml(u.user_name || '—')}</strong></td>
        <td>${escHtml((u.machines || []).join(', ') || '—')}</td>
        <td class="num">${fmtInt(u.jobs_count)}</td>
        <td class="num">${fmtInt(u.errors_count)}</td>
        <td class="num">
          <div class="bar-wrap right">
            <div class="bar-track sm"><div class="bar-fill" style="width:${barPct}%"></div></div>
            <strong>${fmtInt(pages)}</strong>
          </div>
        </td>
      </tr>`;
    })
    .join('');

  const heroSubParts = [
    `${fmtInt(totalAudited)} identificadas por usuário`,
    `${fmtInt(unidentifiedPages)} via contador físico/cópias`,
  ];
  if (totalMono > 0 || totalColor > 0) {
    heroSubParts.push(`P&B: ${fmtInt(totalMono)} · Cor: ${fmtInt(totalColor)}`);
  }

  const heroRightHtml =
    !isCurrentMonth && mtd
      ? `<div class="hero-card hero-mtd">
          <div class="hero-label">No mês atual (desde ${fmtDateBr(mtd.start_iso)})</div>
          <div class="hero-value">${fmtInt(mtd.consolidated_pages)} <span>páginas</span></div>
          <div class="hero-sub">Unificando contador físico + estações monitoradas no mesmo escopo</div>
        </div>`
      : `<div class="hero-card hero-mtd">
          <div class="hero-label">Média diária no mês (desde ${fmtDateBr(period.start_iso)})</div>
          <div class="hero-value">~${fmtInt(dailyAvg)} <span>págs/dia</span></div>
          <div class="hero-sub">Acumulado no mês: ${fmtInt(totalConsolidated)} págs${
            hasCost ? ` · Custo est.: ${fmtBrl(printing.total_estimated_cost_brl)}` : ''
          }</div>
        </div>`;

  const miniCols = hasCost ? 5 : 4;

  const emptyUsersMsg =
    totalConsolidated > 0
      ? 'O volume deste período veio do contador físico da impressora (cópias diretas ou estações sem agente). Para identificar quem imprimiu, mantenha o Pulso RMM instalado nas estações.'
      : 'Nenhuma impressão por usuário identificada no período selecionado.';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Pulso RMM — Relatório de Quantidade de Impressões</title>
  <style>
    @page { size: A4; margin: 13mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", Arial, sans-serif; color: #1E2420; margin: 0; font-size: 10.5px; line-height: 1.42; background: #FFFFFF; }
    header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #2D6A4F; padding-bottom: 10px; margin-bottom: 14px; gap: 12px; }
    .brand-kicker { font-size: 9px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #2D6A4F; }
    .brand-title { font-size: 16px; font-weight: 800; color: #1E2420; letter-spacing: -0.015em; margin-top: 2px; }
    .scope-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
    .scope-pill { font-size: 9.5px; color: #2F4037; background: #F2F6F4; border: 1px solid #D5E0DA; border-radius: 999px; padding: 2px 9px; }
    .meta { text-align: right; font-size: 9.5px; color: #526058; white-space: nowrap; }
    .hero-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 10px; margin-bottom: 10px; }
    .hero-card { border-radius: 8px; padding: 12px 14px; border: 1px solid #D4DFD8; background: #F8FAF9; }
    .hero-primary { background: #F2F8F5; border: 1.5px solid #2D6A4F; }
    .hero-label { font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: #2D6A4F; }
    .hero-mtd .hero-label { color: #4B5D53; }
    .hero-value { font-size: 24px; font-weight: 800; color: #15221B; margin: 3px 0 2px; font-variant-numeric: tabular-nums; line-height: 1.15; }
    .hero-value span { font-size: 12px; font-weight: 600; color: #4B5D53; }
    .hero-sub { font-size: 9.5px; color: #4B5D53; line-height: 1.35; }
    .mini-row { display: grid; grid-template-columns: repeat(${miniCols}, 1fr); gap: 8px; margin-bottom: 8px; }
    .mini { border: 1px solid #DCE5DF; border-radius: 6px; padding: 7px 9px; background: #FFFFFF; }
    .mini span { display: block; font-size: 8.5px; text-transform: uppercase; color: #5C6B61; font-weight: 700; letter-spacing: 0.02em; }
    .mini strong { display: block; font-size: 13px; color: #1E2420; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .note-line { font-size: 9.2px; color: #526058; background: #F6F9F7; border-left: 3px solid #2D6A4F; padding: 5px 9px; margin-bottom: 14px; border-radius: 0 4px 4px 0; }
    .block { margin-bottom: 15px; page-break-inside: avoid; }
    h2 { font-size: 11.8px; color: #1E2420; border-left: 3px solid #2D6A4F; padding-left: 8px; margin: 0 0 7px 0; font-weight: 700; }
    table { width: 100%; border-collapse: collapse; font-size: 9.7px; }
    th, td { border-bottom: 1px solid #E3E9E5; padding: 5px 6px; text-align: left; vertical-align: middle; }
    th { background: #F2F6F4; color: #3A473F; font-weight: 700; text-transform: uppercase; font-size: 8.4px; letter-spacing: 0.02em; }
    tfoot td { background: #F4F7F5; border-top: 1.5px solid #C8D5CE; border-bottom: none; font-weight: 700; color: #15221B; padding: 6px; }
    .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .total-num { font-size: 10.6px; color: #15221B; }
    .cell-sub { font-size: 8.3px; color: #647369; font-weight: 400; margin-top: 1px; }
    .toner-low { color: #B91C1C; font-weight: 700; }
    .badge { display: inline-block; font-size: 8px; font-weight: 700; padding: 2px 6px; border-radius: 999px; white-space: nowrap; border: 1px solid transparent; }
    .badge-both { background: #E7F3EC; color: #1B5E3E; border-color: #B7DEC8; }
    .badge-snmp { background: #EEF2F6; color: #334155; border-color: #CBD5E1; }
    .badge-agent { background: #EFF6FF; color: #1D4ED8; border-color: #BFDBFE; }
    .badge-none { background: #F4F5F4; color: #64748B; border-color: #E2E8F0; }
    .bar-wrap { display: flex; align-items: center; gap: 6px; }
    .bar-wrap.right { justify-content: flex-end; }
    .bar-track { width: 64px; height: 6px; border-radius: 999px; background: #E6ECE8; overflow: hidden; flex-shrink: 0; }
    .bar-track.sm { width: 48px; }
    .bar-fill { height: 100%; background: #2D6A4F; border-radius: 999px; }
    .bar-pct { font-size: 9px; color: #3A473F; font-variant-numeric: tabular-nums; min-width: 32px; }
    .empty-msg { font-size: 9.5px; color: #526058; padding: 8px 6px; font-style: italic; }
    footer { margin-top: 16px; padding-top: 8px; border-top: 1px solid #D9E2DC; font-size: 8.8px; color: #5C6B61; display: flex; justify-content: space-between; gap: 12px; }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <header>
    <div>
      <div class="brand-kicker">Pulso RMM · Prefeitura de Ipojuca</div>
      <div class="brand-title">Relatório de Quantidade de Impressões</div>
      <div class="scope-pills">
        <span class="scope-pill"><strong>Escopo:</strong> ${escHtml(fixTextEncoding(report?.filters?.scope_label || 'Rede completa'))}</span>
        <span class="scope-pill"><strong>Período:</strong> ${escHtml(period.label || '—')} (${fmtDateBr(period.start_iso)} a ${fmtDateBr(period.end_iso)})</span>
      </div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${escHtml(report?.generated_by || 'Pulso RMM')}</strong></div>
      <div>Data: ${fmtDateTimeBr(report?.generated_at)}</div>
    </div>
  </header>

  <section class="hero-grid">
    <div class="hero-card hero-primary">
      <div class="hero-label">Total impresso no período</div>
      <div class="hero-value">${fmtInt(totalConsolidated)} <span>páginas</span></div>
      <div class="hero-sub">${heroSubParts.join(' · ')}</div>
    </div>
    ${heroRightHtml}
  </section>

  <div class="mini-row">
    <div class="mini"><span>Impressoras no Escopo</span><strong>${fmtInt(byPrinter.length)}</strong></div>
    <div class="mini"><span>Trabalhos Identificados</span><strong>${fmtInt(printing.total_jobs || 0)}</strong></div>
    <div class="mini"><span>Usuários Ativos</span><strong>${fmtInt(printing.unique_users || 0)}</strong></div>
    <div class="mini"><span>Falhas de Impressão</span><strong>${fmtInt(printing.total_errors || 0)}</strong></div>
    ${
      hasCost
        ? `<div class="mini"><span>Custo Estimado</span><strong>${fmtBrl(printing.total_estimated_cost_brl)}</strong></div>`
        : ''
    }
  </div>

  <div class="note-line">
    Os totais unificam o contador físico das impressoras e os registros das estações monitoradas, evitando contagem duplicada.
  </div>

  ${
    showUnitsSection
      ? `<section class="block">
          <h2>${unitsSectionNumber}. Impressões por Unidade (${byUnitAll.length})</h2>
          <table>
            <thead>
              <tr>
                <th>Unidade</th>
                <th>Bairro</th>
                <th class="num">Impressoras</th>
                <th>% do Total</th>
                <th class="num">Total de Páginas</th>
              </tr>
            </thead>
            <tbody>${unitRows}</tbody>
          </table>
        </section>`
      : ''
  }

  <section class="block">
    <h2>${printersSectionNumber}. Impressões por Impressora (${byPrinter.length})</h2>
    <table>
      <thead>
        <tr>
          <th>Impressora</th>
          <th>Unidade / Setor</th>
          <th class="num">Toner</th>
          <th>Origem</th>
          <th class="num">Total de Páginas</th>
          <th class="num">Contador Geral</th>
          ${hasCost ? '<th class="num">Custo Est.</th>' : ''}
        </tr>
      </thead>
      <tbody>${
        printerRows ||
        `<tr><td colspan="${hasCost ? 7 : 6}" class="empty-msg">Nenhuma impressora encontrada no escopo selecionado.</td></tr>`
      }</tbody>
      ${
        byPrinter.length > 0
          ? `<tfoot>
              <tr>
                <td colspan="4">TOTAL DO PERÍODO</td>
                <td class="num">${fmtInt(printerTotalConsolidated)}</td>
                <td class="num">—</td>
                ${hasCost ? `<td class="num">${fmtBrl(printerTotalCost)}</td>` : ''}
              </tr>
            </tfoot>`
          : ''
      }
    </table>
  </section>

  <section class="block">
    <h2>${usersSectionNumber}. Impressões por Usuário (${byUser.length})</h2>
    <table>
      <thead>
        <tr>
          <th>Usuário</th>
          <th>Estações</th>
          <th class="num">Trabalhos</th>
          <th class="num">Falhas</th>
          <th class="num">Páginas</th>
        </tr>
      </thead>
      <tbody>${
        userRows || `<tr><td colspan="5" class="empty-msg">${escHtml(emptyUsersMsg)}</td></tr>`
      }</tbody>
      ${
        byUser.length > 0
          ? `<tfoot>
              <tr>
                <td colspan="2">TOTAL IDENTIFICADO POR USUÁRIO</td>
                <td class="num">${fmtInt(userTotalJobs)}</td>
                <td class="num">${fmtInt(userTotalErrors)}</td>
                <td class="num">${fmtInt(userTotalPages)}</td>
              </tr>
            </tfoot>`
          : ''
      }
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos e conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`;
}
