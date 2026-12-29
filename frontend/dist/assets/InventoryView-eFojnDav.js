import{f as L,r as i,A as We,B as nt,C as $s,E as ie,G as kt,j as e,H as _s,J as lr,K as Us,L as Jr,N as Hs,O as ur,P as mr,Q as Rr,T as Xr,U as we,V as Dr,h as b,X as ea,Y as Rs,Z as hr,_ as xr,$ as ta,a as ks,d as rs,a0 as As,a1 as Et,a2 as gr,a3 as br,R as sa,a4 as Ws,a5 as qs,a6 as fr,a7 as Cs,a8 as vr,a9 as ra,aa,ab as na,ac as oa,ad as ia,ae as la,af as da}from"./index-Erwiw5SE.js";import{F as ca}from"./FleetChartsPanel-CNPRcdcn.js";function Ue(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ee(t){return Number(t||0).toLocaleString("pt-BR")}function Es(t){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function Fs(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):a.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function pa(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):a.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function ua(t){const a=t==null?void 0:t.source_mode,l=Number((t==null?void 0:t.snmp_pages_period)||0),g=Number((t==null?void 0:t.pages_total)||0);return a==="SNMP_AND_AGENT"||l>0&&g>0?"Contador + Estações":a==="SNMP"||l>0?"Contador físico":a==="AGENT"||g>0?"Estações":"Sem movimento"}function ma(t){return t==="Contador + Estações"?"badge-both":t==="Contador físico"?"badge-snmp":t==="Estações"?"badge-agent":"badge-none"}function ha(t){var ne;const a=(t==null?void 0:t.printing)||{},l=(t==null?void 0:t.period)||{},g=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],$=Array.isArray(a.by_printer)?[...a.by_printer]:[],M=Array.isArray(a.by_user)?[...a.by_user]:[],H=Number(a.total_pages||0),K=Number(a.total_snmp_pages||0),w=a.total_consolidated_pages!==void 0&&a.total_consolidated_pages!==null?Number(a.total_consolidated_pages):$.length>0?$.reduce((x,_)=>x+Math.max(Number(_.snmp_pages_period||0),Number(_.pages_total||0)),0):Math.max(K,H),E=a.unidentified_pages!==void 0&&a.unidentified_pages!==null?Number(a.unidentified_pages):Math.max(0,w-H),me=Number(a.total_snmp_mono_pages||0),ke=Number(a.total_snmp_color_pages||0),N=!!(a.has_cost_configured&&a.total_estimated_cost_brl!==null),Wt=String(l.preset||"").toUpperCase()==="CURRENT_MONTH",ve=a.month_to_date||null,Re=Math.max(1,Number(l.days||1)),Xe=Math.round(w/Re),Ft=g.length>1;let W=1;const It=Ft?W++:null,xe=Math.max(1,...g.map(x=>x.consolidated_printed_pages!==void 0&&x.consolidated_printed_pages!==null?Number(x.consolidated_printed_pages):Math.max(Number(x.snmp_printed_pages||0),Number(x.printed_pages||0)))),Pt=g.map(x=>{const _=x.consolidated_printed_pages!==void 0&&x.consolidated_printed_pages!==null?Number(x.consolidated_printed_pages):Math.max(Number(x.snmp_printed_pages||0),Number(x.printed_pages||0)),he=x.printers_count!==void 0&&x.printers_count!==null?Number(x.printers_count):$.filter(de=>Number(de.unit_id)===Number(x.unit_id)).length,m=w>0?(_/w*100).toFixed(1):"0.0",R=w>0?Math.max(_>0?3:0,Math.round(_/xe*100)):0;return{...x,unitTotal:_,printersCount:he,pct:m,barPct:R}}).sort((x,_)=>_.unitTotal-x.unitTotal||String(x.unit_name||x.name||"").localeCompare(String(_.unit_name||_.name||""),"pt-BR")).map(x=>`<tr>
        <td><strong>${Ue(L(x.unit_name||x.name||"—"))}</strong></td>
        <td>${Ue(L(x.neighborhood||"Ipojuca"))}</td>
        <td class="num">${ee(x.printersCount)}</td>
        <td>
          <div class="bar-wrap">
            <div class="bar-track"><div class="bar-fill" style="width:${x.barPct}%"></div></div>
            <span class="bar-pct">${x.pct}%</span>
          </div>
        </td>
        <td class="num"><strong>${ee(x.unitTotal)}</strong></td>
      </tr>`).join(""),ot=W++,gt=$.reduce((x,_)=>x+(_.consolidated_pages!==void 0&&_.consolidated_pages!==null?Number(_.consolidated_pages):Math.max(Number(_.snmp_pages_period||0),Number(_.pages_total||0))),0),T=$.reduce((x,_)=>x+Number(_.estimated_cost_brl||0),0),le=$.map(x=>{const _=Number(x.snmp_pages_period||0),he=Number(x.pages_total||0),m=x.consolidated_pages!==void 0&&x.consolidated_pages!==null?Number(x.consolidated_pages):Math.max(_,he),R=ua(x),de=ma(R),Ee=[];he>0&&Ee.push(`${ee(he)} por usuário`),_>0&&Ee.push(`${ee(_)} contador`);const I=Ee.length>0&&m>0?`<div class="cell-sub">${Ee.join(" · ")}</div>`:"",V=x.min_toner_pct!==null&&x.min_toner_pct!==void 0?`<span class="${Number(x.min_toner_pct)<=15?"toner-low":""}">${x.min_toner_pct}%</span>`:"—";return`<tr>
        <td>
          <strong>${Ue(L(x.name||"—"))}</strong>
          ${x.address&&x.address!=="—"?`<div class="cell-sub">${Ue(x.address)}</div>`:""}
        </td>
        <td>
          ${Ue(L(x.unit_name||"—"))}
          ${x.sector_name?`<div class="cell-sub">${Ue(L(x.sector_name))}</div>`:""}
        </td>
        <td class="num">${V}</td>
        <td><span class="badge ${de}">${Ue(R)}</span></td>
        <td class="num">
          <strong class="total-num">${ee(m)}</strong>
          ${I}
        </td>
        <td class="num">${x.lifetime_pages!==null&&x.lifetime_pages!==void 0?ee(x.lifetime_pages):"—"}</td>
        ${N?`<td class="num">${x.cost_configured&&x.estimated_cost_brl!==null?Es(x.estimated_cost_brl):"—"}</td>`:""}
      </tr>`}).join(""),te=W++,Ae=Math.max(1,...M.map(x=>Number(x.pages_total||0))),z=M.reduce((x,_)=>x+Number(_.pages_total||0),0),Ce=M.reduce((x,_)=>x+Number(_.jobs_count||0),0),h=M.reduce((x,_)=>x+Number(_.errors_count||0),0),je=M.map(x=>{const _=Number(x.pages_total||0),he=_>0?Math.max(3,Math.round(_/Ae*100)):0;return`<tr>
        <td><strong>${Ue(x.user_name||"—")}</strong></td>
        <td>${Ue((x.machines||[]).join(", ")||"—")}</td>
        <td class="num">${ee(x.jobs_count)}</td>
        <td class="num">${ee(x.errors_count)}</td>
        <td class="num">
          <div class="bar-wrap right">
            <div class="bar-track sm"><div class="bar-fill" style="width:${he}%"></div></div>
            <strong>${ee(_)}</strong>
          </div>
        </td>
      </tr>`}).join(""),ae=[`${ee(H)} identificadas por usuário`,`${ee(E)} via contador físico/cópias`];(me>0||ke>0)&&ae.push(`P&B: ${ee(me)} · Cor: ${ee(ke)}`);const Z=!Wt&&ve?`<div class="hero-card hero-mtd">
          <div class="hero-label">No mês atual (desde ${Fs(ve.start_iso)})</div>
          <div class="hero-value">${ee(ve.consolidated_pages)} <span>páginas</span></div>
          <div class="hero-sub">Unificando contador físico + estações monitoradas no mesmo escopo</div>
        </div>`:`<div class="hero-card hero-mtd">
          <div class="hero-label">Média diária no mês (desde ${Fs(l.start_iso)})</div>
          <div class="hero-value">~${ee(Xe)} <span>págs/dia</span></div>
          <div class="hero-sub">Acumulado no mês: ${ee(w)} págs${N?` · Custo est.: ${Es(a.total_estimated_cost_brl)}`:""}</div>
        </div>`,C=N?5:4,G=w>0?"O volume deste período veio do contador físico da impressora (cópias diretas ou estações sem agente). Para identificar quem imprimiu, mantenha o Pulso RMM instalado nas estações.":"Nenhuma impressão por usuário identificada no período selecionado.";return`<!DOCTYPE html>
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
    .mini-row { display: grid; grid-template-columns: repeat(${C}, 1fr); gap: 8px; margin-bottom: 8px; }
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
        <span class="scope-pill"><strong>Escopo:</strong> ${Ue(L(((ne=t==null?void 0:t.filters)==null?void 0:ne.scope_label)||"Rede completa"))}</span>
        <span class="scope-pill"><strong>Período:</strong> ${Ue(l.label||"—")} (${Fs(l.start_iso)} a ${Fs(l.end_iso)})</span>
      </div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${Ue((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Data: ${pa(t==null?void 0:t.generated_at)}</div>
    </div>
  </header>

  <section class="hero-grid">
    <div class="hero-card hero-primary">
      <div class="hero-label">Total impresso no período</div>
      <div class="hero-value">${ee(w)} <span>páginas</span></div>
      <div class="hero-sub">${ae.join(" · ")}</div>
    </div>
    ${Z}
  </section>

  <div class="mini-row">
    <div class="mini"><span>Impressoras no Escopo</span><strong>${ee($.length)}</strong></div>
    <div class="mini"><span>Trabalhos Identificados</span><strong>${ee(a.total_jobs||0)}</strong></div>
    <div class="mini"><span>Usuários Ativos</span><strong>${ee(a.unique_users||0)}</strong></div>
    <div class="mini"><span>Falhas de Impressão</span><strong>${ee(a.total_errors||0)}</strong></div>
    ${N?`<div class="mini"><span>Custo Estimado</span><strong>${Es(a.total_estimated_cost_brl)}</strong></div>`:""}
  </div>

  <div class="note-line">
    Os totais unificam o contador físico das impressoras e os registros das estações monitoradas, evitando contagem duplicada.
  </div>

  ${Ft?`<section class="block">
          <h2>${It}. Impressões por Unidade (${g.length})</h2>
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
            <tbody>${Pt}</tbody>
          </table>
        </section>`:""}

  <section class="block">
    <h2>${ot}. Impressões por Impressora (${$.length})</h2>
    <table>
      <thead>
        <tr>
          <th>Impressora</th>
          <th>Unidade / Setor</th>
          <th class="num">Toner</th>
          <th>Origem</th>
          <th class="num">Total de Páginas</th>
          <th class="num">Contador Geral</th>
          ${N?'<th class="num">Custo Est.</th>':""}
        </tr>
      </thead>
      <tbody>${le||`<tr><td colspan="${N?7:6}" class="empty-msg">Nenhuma impressora encontrada no escopo selecionado.</td></tr>`}</tbody>
      ${$.length>0?`<tfoot>
              <tr>
                <td colspan="4">TOTAL DO PERÍODO</td>
                <td class="num">${ee(gt)}</td>
                <td class="num">—</td>
                ${N?`<td class="num">${Es(T)}</td>`:""}
              </tr>
            </tfoot>`:""}
    </table>
  </section>

  <section class="block">
    <h2>${te}. Impressões por Usuário (${M.length})</h2>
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
      <tbody>${je||`<tr><td colspan="5" class="empty-msg">${Ue(G)}</td></tr>`}</tbody>
      ${M.length>0?`<tfoot>
              <tr>
                <td colspan="2">TOTAL IDENTIFICADO POR USUÁRIO</td>
                <td class="num">${ee(Ce)}</td>
                <td class="num">${ee(h)}</td>
                <td class="num">${ee(z)}</td>
              </tr>
            </tfoot>`:""}
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos e conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`}const xa=b.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ga=b.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,bs=b.div`
  padding: 13px 16px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 3px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 900px) {
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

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
    color: ${({theme:t})=>t.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$dot:t})=>t||"#1E2420"};
  }

  .k-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.42rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .k-sub {
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textMuted};
  }
`,ba=b.div`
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
      color: ${({theme:t})=>t.colors.textMuted};
      display: inline-flex;
    }

    input {
      width: 100%;
      height: 34px;
      padding: 0 10px 0 30px;
      border-radius: ${({theme:t})=>t.radius.sm};
      border: 1px solid ${({theme:t})=>t.colors.borderStrong};
      background: ${({theme:t})=>t.colors.bgSurface};
      color: ${({theme:t})=>t.colors.textPrimary};
      font-size: 0.78rem;
    }
  }

  select {
    height: 34px;
    padding: 0 10px;
    border-radius: ${({theme:t})=>t.radius.sm};
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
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
`,fe=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:a})=>t?a.colors.brandPrimary:a.colors.borderStrong};
  background: ${({$primary:t,theme:a})=>t?a.colors.brandPrimary:a.colors.bgSurface};
  color: ${({$primary:t,theme:a})=>t?"#FFFFFF":a.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:a})=>t?a.colors.brandPrimaryHover:a.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,jr=b.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,Gs=b.table`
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
    color: ${({theme:t})=>t.colors.textMuted};
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    white-space: nowrap;
  }

  tbody tr {
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    cursor: pointer;
    transition: background 120ms ease;

    &:hover {
      background: ${({theme:t})=>t.colors.bgSurfaceHover};
    }

    &:last-child {
      border-bottom: none;
    }
  }

  tbody td {
    padding: 11px 14px;
    vertical-align: middle;
  }
`,fa=b.div`
  display: flex;
  align-items: center;
  gap: 10px;

  .ico-box {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: ${({$tint:t})=>`${t}14`};
    color: ${({$tint:t})=>t};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .name {
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .meta {
    font-size: 0.71rem;
    color: ${({theme:t})=>t.colors.textMuted};
  }
`,yr=b.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  background: ${({$bg:t})=>t};
  color: ${({$fg:t})=>t};
  white-space: nowrap;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$dot:t})=>t};
  }
`,va=b.div`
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
    background: ${({$color:t})=>t};
  }

  .txt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,ja=b.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
  margin-top: 3px;

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.63rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }
`,ya=b.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Ks=b.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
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
      color: ${({theme:t})=>t.colors.textPrimary};
    }

    span {
      font-size: 0.71rem;
      color: ${({theme:t})=>t.colors.textMuted};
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
    color: ${({theme:t})=>t.colors.textSecondary};
    cursor: pointer;
    text-align: left;
    transition: background 120ms ease;

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
      color: ${({theme:t})=>t.colors.textPrimary};
    }

    &[data-active='true'] {
      background: rgba(45, 106, 79, 0.1);
      color: ${({theme:t})=>t.colors.textPrimary};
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
      font-family: ${({theme:t})=>t.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      color: ${({theme:t})=>t.colors.textPrimary};
      white-space: nowrap;
    }
  }

  .dc-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-top: 7px;
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    font-size: 0.72rem;
    color: ${({theme:t})=>t.colors.textSecondary};

    strong {
      font-family: ${({theme:t})=>t.fonts.mono};
      font-variant-numeric: tabular-nums;
      color: ${({theme:t})=>t.colors.textPrimary};
    }
  }
`,_a=b.div`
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
`,Ht=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 29px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$tone:a})=>t?a==="danger"?"#B91C1C":a==="warn"?"#B45309":a==="color"?"#1D4ED8":"#1E2420":a==="warn"?"rgba(180, 83, 9, 0.28)":a==="danger"?"rgba(185, 28, 28, 0.25)":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$tone:a})=>t?a==="danger"?"#B91C1C":a==="warn"?"#B45309":a==="color"?"#1D4ED8":"#1E2420":a==="warn"?"rgba(180, 83, 9, 0.08)":a==="danger"?"rgba(185, 28, 28, 0.06)":"#FFFFFF"};
  color: ${({$active:t,$tone:a,theme:l})=>t?"#FFFFFF":a==="warn"?"#92400E":a==="danger"?"#991B1B":l.colors.textSecondary};
  font-size: 0.73rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

  .qp-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 700;
    opacity: 0.88;
  }

  &:hover {
    border-color: ${({theme:t})=>t.colors.borderStrong};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
  }
`;function Vs({segments:t=[],size:a=72,stroke:l=10,centerLabel:g="0"}){const $=(a-l)/2,M=2*Math.PI*$,H=t.reduce((w,E)=>w+Math.max(0,Number(E.value||0)),0);let K=0;return e.jsxs("svg",{width:a,height:a,viewBox:`0 0 ${a} ${a}`,style:{flexShrink:0},"aria-hidden":"true",children:[e.jsx("circle",{cx:a/2,cy:a/2,r:$,fill:"none",stroke:"#E4E8E5",strokeWidth:l}),H>0&&t.map((w,E)=>{const me=Math.max(0,Number(w.value||0));if(me<=0)return null;const ke=me/H*M,N=e.jsx("circle",{cx:a/2,cy:a/2,r:$,fill:"none",stroke:w.color,strokeWidth:l,strokeDasharray:`${ke} ${M-ke}`,strokeDashoffset:-K,transform:`rotate(-90 ${a/2} ${a/2})`,strokeLinecap:"butt"},E);return K+=ke,N}),e.jsx("text",{x:"50%",y:"52%",textAnchor:"middle",dominantBaseline:"middle",fill:"#1E2420",fontSize:"15",fontWeight:"700",fontFamily:"'JetBrains Mono', monospace",children:g})]})}const Na={black:{hex:"#1F2937",short:"K"},cyan:{hex:"#0284C7",short:"C"},magenta:{hex:"#BE185D",short:"M"},yellow:{hex:"#CA8A04",short:"Y"},drum:{hex:"#64748B",short:"D"}};function _r(t){var g;const a=(g=t==null?void 0:t.metrics)==null?void 0:g.min_toner_pct;if(a==null||!Number.isFinite(Number(a)))return"NONE";const l=Number(a);return l<15?"LOW":l<=50?"MID":"HIGH"}const La=Rs`
  0% { background-position: -220px 0; }
  100% { background-position: 220px 0; }
`,Le=b.span`
  display: inline-block;
  width: ${({$w:t})=>t||"56px"};
  height: ${({$h:t})=>t||"22px"};
  border-radius: 5px;
  background: linear-gradient(90deg, #e7ebe8 25%, #f3f5f3 50%, #e7ebe8 75%);
  background-size: 440px 100%;
  animation: ${La} 1.3s ease-in-out infinite;
`,wa=b.div`
  padding: 42px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: ${({theme:t})=>t.colors.textSecondary};

  h3 {
    margin: 0;
    font-size: 0.96rem;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  p {
    margin: 0;
    max-width: 480px;
    font-size: 0.8rem;
    line-height: 1.45;
  }
`,Qs=b.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,Ys=b.div`
  width: ${({$wide:t})=>t?"min(820px, 95vw)":"min(640px, 96vw)"};
  max-height: 88vh;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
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
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};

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
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    background: ${({theme:t})=>t.colors.bgSurface};
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
`,Nr=b.div`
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
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  input,
  select {
    height: 34px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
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
`,fs=b.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ye=b.button`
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
  color: ${({$active:t})=>t?"#2D6A4F":"inherit"};
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    color: ${({$active:t})=>t?"#1B4332":"#1E2420"};
  }

  &:focus-visible {
    outline: 2px solid #2d6a4f;
    outline-offset: 2px;
    border-radius: 3px;
  }

  svg {
    flex-shrink: 0;
  }
`;function Ze({active:t,dir:a}){const l=t&&a==="asc"?"#2D6A4F":"currentColor",g=t&&a==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:l,opacity:t&&a==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:g,opacity:t&&a==="desc"?1:.28})]})}const Sa=Rs`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,$a=Rs`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,ka=Rs`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`,Is=b.span`
  width: 13px;
  height: 13px;
  border-radius: 999px;
  border: 2px solid ${({$dark:t})=>t?"rgba(45, 106, 79, 0.22)":"rgba(255, 255, 255, 0.35)"};
  border-top-color: ${({$dark:t})=>t?"#2D6A4F":"#FFFFFF"};
  display: inline-block;
  flex-shrink: 0;
  animation: ${Sa} 0.72s linear infinite;
`,Aa=b.div`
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
    animation: ${$a} 1.35s ease-in-out infinite;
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
    font-family: ${({theme:t})=>t.fonts.mono};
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
    animation: ${ka} 1.4s linear infinite;
  }
`,Ca=b.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};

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
    color: ${({theme:t})=>t.colors.textSecondary};
    min-width: 0;
  }

  input,
  select {
    height: 34px;
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    border-radius: ${({theme:t})=>t.radius.sm};
    padding: 0 9px;
    font-size: 0.79rem;
    color: ${({theme:t})=>t.colors.textPrimary};
    background: ${({theme:t})=>t.colors.bgSurface};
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
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    flex-wrap: wrap;
  }

  .probe-line {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.75rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    min-width: 0;
    flex: 1 1 240px;
    line-height: 1.35;

    strong {
      color: ${({theme:t})=>t.colors.textPrimary};
      font-weight: 700;
    }
  }

  .probe-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({$err:t})=>t?"#DC2626":"#1F7A54"};
    box-shadow: 0 0 0 3px ${({$err:t})=>t?"rgba(220,38,38,0.14)":"rgba(31,122,84,0.14)"};
  }
`,Ea=b.div`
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
      color: ${({theme:t})=>t.colors.textMuted};
      display: inline-flex;
      pointer-events: none;
    }

    input {
      width: 100%;
      height: 30px;
      border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
      border-radius: 999px;
      padding: 0 11px 0 29px;
      font-size: 0.75rem;
      color: ${({theme:t})=>t.colors.textPrimary};
      background: ${({theme:t})=>t.colors.bgSurface};
    }

    input:focus {
      outline: none;
      border-color: #2D6A4F;
      box-shadow: 0 0 0 2px rgba(45, 106, 79, 0.14);
    }
  }
`,Fa=b.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,theme:a})=>t?"#1B4332":a.colors.borderSubtle};
  background: ${({$active:t,theme:a})=>t?"#1B4332":a.colors.bgSurface};
  color: ${({$active:t,theme:a})=>t?"#FFFFFF":a.colors.textSecondary};
  font-size: 0.73rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 120ms ease;

  &:hover {
    border-color: #2D6A4F;
    color: ${({$active:t})=>t?"#FFFFFF":"#1B4332"};
  }

  .cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    opacity: ${({$active:t})=>t?.88:.72};
  }
`;function Ia(t,a,l){const g=String(t||"").trim(),$=String(a||"").trim(),M=String(l||"").trim(),H=$||M;if(!g&&!H)return"—";if(!g)return H;if(!H)return g;const K=g.toLowerCase(),w=H.toLowerCase();return w===K||w.startsWith(K)?H:K.startsWith(w)?g:`${g} ${H}`}function Ps(t){const l=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!l)return null;const g=[l[1],l[2],l[3],l[4]].map(Number);return g.some($=>!Number.isInteger($)||$<0||$>255)?null:((g[0]*256+g[1])*256+g[2])*256+g[3]}function Lr(t){if(t!=null&&t.maintenance_mode)return 0;const a=t==null?void 0:t.health_status;return a==="OFFLINE"?4:a==="CRITICAL"?3:a==="WARNING"?2:a==="ONLINE"||a==="NORMAL"?1:0}function Mr(t){return String(t||"").trim().replace(/^v/i,"").split("-")[0]}function Pa(t){const l=Mr(t).split(".").map(Number);return l.length<2||l.some(g=>!Number.isFinite(g))?!1:l[0]>2||l[0]===2&&l[1]>=10}const wr={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:300,toner_warn_pct:15,toner_crit_pct:5,is_color_printer_mode:"AUTO",cost_per_page_mono:"",cost_per_page_color:"",monthly_franchise_pages:"",monthly_fixed_cost:"",sync_approved_printer:!0};function Sr({token:t,units:a=[],currentUser:l,scope:g="ALL",networkSyncNonce:$=0,latestDiscoveryEvent:M=null,onOpenUnitInMap:H,onOpenMachineInMap:K}){var xt,Ne,Ge,wt,Ke,St,$t;const w=g==="PRINTERS",E=g==="NETWORK",[me,ke]=i.useState([]),[N,Wt]=i.useState(null),[ve,Re]=i.useState({}),[Xe,Ft]=i.useState(!0),[W,It]=i.useState(""),[xe,Pt]=i.useState("ALL"),[ot,gt]=i.useState("ALL"),[T,le]=i.useState("ALL"),[te,Ae]=i.useState("ALL"),[z,Ce]=i.useState("ALL"),[h,je]=i.useState({key:"name",dir:"asc"}),[ae,Z]=i.useState(null),[C,G]=i.useState(null),[ne,x]=i.useState(!1),[_,he]=i.useState(null),[m,R]=i.useState(wr),[de,Ee]=i.useState(!1),[I,V]=i.useState(""),[P,Tt]=i.useState(!1),[De,as]=i.useState(""),[Se,ns]=i.useState("AUTO"),[it,os]=i.useState(""),[Pe,lt]=i.useState(!1),[et,bt]=i.useState(!1),[Ot,mt]=i.useState(0),[is,ft]=i.useState(null),[Te,ls]=i.useState([]),[re,Ds]=i.useState(null),[qt,dt]=i.useState(null),[tt,Gt]=i.useState("ALL"),[vt,Rt]=i.useState(""),[ds,Dt]=i.useState(!1),[ct,Ns]=i.useState(""),[Oe,cs]=i.useState(null),[pe,jt]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[yt,ps]=i.useState(!1),[Me,qe]=i.useState(null),_t=(l==null?void 0:l.role)==="TECH_N1"||(l==null?void 0:l.role)==="ADMIN_N2",Ms=(l==null?void 0:l.role)==="ADMIN_N2",ht=i.useCallback(async()=>{if(t)try{const r=await We.getNetworkDevices(t);ke(r.devices||[]),Wt(r.summary||null),Re(r.unit_probes||{})}catch(r){G({err:!0,text:r.message||"Erro ao carregar ativos de rede."})}finally{Ft(!1)}},[t]);i.useEffect(()=>{ht()},[ht,$]),i.useEffect(()=>{!M||!P||Number(M.unit_id)===Number(De)&&(ls(M.discovered||[]),bt(!1),mt(0),ft(null),dt({err:!1,text:`Varredura concluída pela sonda ${M.probe_hostname}: ${(M.discovered||[]).length} ativo(s) encontrado(s).`}))},[M,P,De]),i.useEffect(()=>{if(!et||!P){mt(0);return}const r=Date.now(),u=setInterval(()=>{const p=Math.floor((Date.now()-r)/1e3);mt(p),(p===25||p===45)&&De&&We.getDiscoveredNetworkDevices(t,De).then(c=>{Array.isArray(c==null?void 0:c.discovered)&&ls(c.discovered)}).catch(()=>{}),p>=60&&(bt(!1),ft(null),dt({err:!0,text:"A varredura está demorando mais que o esperado. Verifique se a sonda está online ou tente novamente."}))},1e3);return()=>clearInterval(u)},[et,P,De,t]);const $e=i.useMemo(()=>nt(a,r=>r.name),[a]),Mt=i.useMemo(()=>{const r=$e.find(u=>Number(u.id)===Number(m.unit_id));return nt((r==null?void 0:r.sectors)||[],u=>u.name)},[$e,m.unit_id]);i.useEffect(()=>{gt("ALL"),Ae("ALL"),Ce("ALL"),Z(null)},[g]);const st=i.useMemo(()=>w?me.filter(r=>r.device_type==="PRINTER"):E?me.filter(r=>r.device_type!=="PRINTER"):me,[me,w,E]),X=i.useMemo(()=>{var ue;let r=0,u=0,p=0,c=0,f=0;const ce={PRINTER:0,SWITCH:0,ROUTER:0,ACCESS_POINT:0,UPS:0,OTHER:0};for(const Q of st){const O=ce[Q.device_type]!==void 0?Q.device_type:"OTHER";if(ce[O]+=1,Q.device_type==="PRINTER"){const ge=(ue=Q.metrics)==null?void 0:ue.min_toner_pct;ge!=null&&Number(ge)<=Number(Q.toner_warn_pct??15)&&(f+=1)}Q.maintenance_mode||(Q.health_status==="ONLINE"||Q.health_status==="NORMAL"?r+=1:Q.health_status==="WARNING"?u+=1:Q.health_status==="CRITICAL"?p+=1:Q.health_status==="OFFLINE"&&(c+=1))}return{total:st.length,online:r,warning:u,critical:p,offline:c,lowTonerCount:f,byType:ce}},[st]),oe=(r,u="asc")=>{je(p=>p.key===r?{key:r,dir:p.dir==="asc"?"desc":"asc"}:{key:r,dir:u})},S=i.useMemo(()=>{var be;const r=W.trim().toLowerCase(),u=st.filter(B=>xe!=="ALL"&&Number(B.unit_id)!==Number(xe)?!1:r?String(B.name||"").toLowerCase().includes(r)||String(B.ip_address||"").toLowerCase().includes(r)||String(B.hostname||"").toLowerCase().includes(r)||String(B.mac_address||"").toLowerCase().includes(r)||String(B.vendor||"").toLowerCase().includes(r)||String(B.model||"").toLowerCase().includes(r)||String(B.unit_name||"").toLowerCase().includes(r)||String(B.sector_name||"").toLowerCase().includes(r):!0);let p=0,c=0,f=0,ce=0,ue=0,Q=0,O=0,ge=0,se=0,U=0,J=0;for(const B of u){const Ve=_r(B);Ve==="HIGH"?p+=1:Ve==="MID"?c+=1:Ve==="LOW"?f+=1:ce+=1,B.health_status==="OFFLINE"?O+=1:B.health_status==="WARNING"||B.health_status==="CRITICAL"?Q+=1:(B.health_status==="ONLINE"||B.health_status==="NORMAL")&&(ue+=1),$s(B)?ge+=1:se+=1,U+=Number(B.pages_today||0),J+=Number(((be=B.metrics)==null?void 0:be.page_count)||0)}return{total:u.length,high:p,mid:c,low:f,none:ce,online:ue,attention:Q,offline:O,colorCount:ge,monoCount:se,pagesToday:U,totalPages:J}},[st,xe,W]),ze=i.useMemo(()=>{const r=W.trim().toLowerCase(),u=st.filter(c=>{if(xe!=="ALL"&&Number(c.unit_id)!==Number(xe)||ot!=="ALL"&&c.device_type!==ot||w&&te!=="ALL"&&(te==="COLOR"&&!$s(c)||te==="MONO"&&$s(c))||w&&z!=="ALL"&&_r(c)!==z)return!1;if(T!=="ALL"){if(T==="ATTENTION"){if(c.health_status!=="WARNING"&&c.health_status!=="CRITICAL")return!1}else if(c.health_status!==T)return!1}return r?String(c.name||"").toLowerCase().includes(r)||String(c.ip_address||"").toLowerCase().includes(r)||String(c.hostname||"").toLowerCase().includes(r)||String(c.mac_address||"").toLowerCase().includes(r)||String(c.vendor||"").toLowerCase().includes(r)||String(c.model||"").toLowerCase().includes(r)||String(c.unit_name||"").toLowerCase().includes(r)||String(c.sector_name||"").toLowerCase().includes(r):!0}),p=h.dir==="asc"?1:-1;return[...u].sort((c,f)=>{var ce,ue,Q,O,ge,se;switch(h.key){case"unit":return(ie(c.unit_name||"",f.unit_name||"")||ie(c.sector_name||"",f.sector_name||"")||ie(c.name||"",f.name||""))*p;case"ip":{const U=Ps(c.ip_address),J=Ps(f.ip_address);return U===null&&J===null?ie(c.ip_address||c.hostname||"",f.ip_address||f.hostname||"")*p:U===null?1:J===null?-1:U!==J?(U-J)*p:ie(c.name||"",f.name||"")}case"metric":{if(c.device_type==="PRINTER"&&f.device_type==="PRINTER"){const Ve=(ce=c.metrics)==null?void 0:ce.min_toner_pct,Qt=(ue=f.metrics)==null?void 0:ue.min_toner_pct,rt=Ve!=null&&Number.isFinite(Number(Ve))?Number(Ve):null,Yt=Qt!=null&&Number.isFinite(Number(Qt))?Number(Qt):null;if(rt===null&&Yt===null)return ie(c.name||"",f.name||"");if(rt===null)return 1;if(Yt===null)return-1;if(rt!==Yt)return(rt-Yt)*p}const U=(Q=c.metrics)==null?void 0:Q.ports_up,J=(O=f.metrics)==null?void 0:O.ports_up,be=U!=null&&Number.isFinite(Number(U))?Number(U):null,B=J!=null&&Number.isFinite(Number(J))?Number(J):null;return be===null&&B===null?ie(c.name||"",f.name||""):be===null?1:B===null?-1:(be-B)*p}case"latency":{const U=c.last_latency_ms??((ge=c.metrics)==null?void 0:ge.latency_ms),J=f.last_latency_ms??((se=f.metrics)==null?void 0:se.latency_ms),be=U!=null&&Number.isFinite(Number(U))?Number(U):null,B=J!=null&&Number.isFinite(Number(J))?Number(J):null;return be===null&&B===null?ie(c.name||"",f.name||""):be===null?1:B===null?-1:(be-B)*p}case"status":{const U=Lr(c),J=Lr(f);if(U!==J)return(U-J)*p;const be=c.last_seen_at?Date.parse(c.last_seen_at):null,B=f.last_seen_at?Date.parse(f.last_seen_at):null;return be!==null&&B!==null&&be!==B?(B-be)*p:ie(c.name||"",f.name||"")}case"name":default:return ie(c.name||c.ip_address||"",f.name||f.ip_address||"")*p}})},[st,W,xe,ot,T,te,z,w,h]),us=(r=null)=>{var c;const u=(r==null?void 0:r.unit_id)||(xe!=="ALL"?Number(xe):((c=a[0])==null?void 0:c.id)||""),p=(r==null?void 0:r.device_type)||(E?"SWITCH":"PRINTER");he(null),V(""),R({...wr,unit_id:String(u),sector_id:"",name:(r==null?void 0:r.name)||"",device_type:p,poll_interval_sec:p==="PRINTER"?300:60,ip_address:(r==null?void 0:r.ip_address)||"",hostname:(r==null?void 0:r.hostname)||"",vendor:(r==null?void 0:r.vendor)||"",model:(r==null?void 0:r.model)||"",mac_address:(r==null?void 0:r.mac_address)||"",snmp_community:"public"}),x(!0)},Ls=r=>{he(r),V(""),R({unit_id:String(r.unit_id),sector_id:r.sector_id?String(r.sector_id):"",name:r.name||"",device_type:r.device_type||"PRINTER",ip_address:r.ip_address||"",hostname:r.hostname||"",vendor:r.vendor||"",model:r.model||"",mac_address:r.mac_address||"",check_mode:r.check_mode||"AUTO",snmp_enabled:!!r.snmp_enabled,snmp_version:r.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(r.poll_interval_sec||60),toner_warn_pct:Number(r.toner_warn_pct??15),toner_crit_pct:Number(r.toner_crit_pct??5),is_color_printer_mode:r.is_color_printer_mode||"AUTO",cost_per_page_mono:r.cost_per_page_mono!==null&&r.cost_per_page_mono!==void 0?String(r.cost_per_page_mono):"",cost_per_page_color:r.cost_per_page_color!==null&&r.cost_per_page_color!==void 0?String(r.cost_per_page_color):"",monthly_franchise_pages:r.monthly_franchise_pages!==null&&r.monthly_franchise_pages!==void 0?String(r.monthly_franchise_pages):"",monthly_fixed_cost:r.monthly_fixed_cost!==null&&r.monthly_fixed_cost!==void 0?String(r.monthly_fixed_cost):"",sync_approved_printer:!!r.sync_approved_printer}),x(!0)},Fe=async r=>{r.preventDefault();const u=m.ip_address.trim(),p=m.hostname.trim();if(!u&&!p){V("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}Ee(!0),V("");try{const c={unit_id:Number(m.unit_id),sector_id:m.sector_id?Number(m.sector_id):null,name:m.name.trim(),device_type:m.device_type,ip_address:u||null,hostname:p||null,vendor:m.vendor.trim()||null,model:m.model.trim()||null,mac_address:m.mac_address.trim()||null,check_mode:m.check_mode,snmp_enabled:m.snmp_enabled,snmp_version:m.snmp_version,poll_interval_sec:Number(m.poll_interval_sec||(m.device_type==="PRINTER"?300:60)),toner_warn_pct:Number(m.toner_warn_pct||15),toner_crit_pct:Number(m.toner_crit_pct||5),sync_approved_printer:m.sync_approved_printer};m.device_type==="PRINTER"&&(c.is_color_printer=m.is_color_printer_mode==="COLOR"?1:m.is_color_printer_mode==="MONO"?0:null,c.cost_per_page_mono=String(m.cost_per_page_mono??"").trim()===""?null:Number(String(m.cost_per_page_mono).replace(",",".")),c.cost_per_page_color=String(m.cost_per_page_color??"").trim()===""?null:Number(String(m.cost_per_page_color).replace(",",".")),c.monthly_franchise_pages=String(m.monthly_franchise_pages??"").trim()===""?null:Number(m.monthly_franchise_pages),c.monthly_fixed_cost=String(m.monthly_fixed_cost??"").trim()===""?null:Number(String(m.monthly_fixed_cost).replace(",","."))),m.snmp_community.trim()&&(c.snmp_community=m.snmp_community.trim()),_?(await We.updateNetworkDevice(t,_.id,c),G({err:!1,text:`Ativo "${c.name}" atualizado com sucesso.`})):(await We.createNetworkDevice(t,c),G({err:!1,text:`Ativo "${c.name}" cadastrado e agendado para 1ª sondagem imediata.`})),x(!1),await ht()}catch(c){V(c.message||"Falha ao salvar ativo de rede.")}finally{Ee(!1)}},pt=i.useCallback(async r=>{if(r){lt(!0);try{const u=await We.getDiscoveredNetworkDevices(t,r);ls(u.discovered||[]),Ds(u.probe||null)}catch(u){dt({err:!0,text:u.message})}finally{lt(!1)}}},[t]),D=i.useMemo(()=>{if(!re)return null;if(Se!=="AUTO"){const r=(re.candidates||[]).find(u=>String(u.id)===String(Se));if(r)return r}return re.elected_machine||null},[re,Se]),ye=!!(Se!=="AUTO"&&D&&String(D.id)===String(Se)),Kt=ye?Pa(D.agent_version):!!(re!=null&&re.capable),zt=Mr(D==null?void 0:D.agent_version),Nt=i.useMemo(()=>{let r=0,u=0,p=0,c=0;for(const f of Te)f.already_monitored?c+=1:r+=1,f.suggested_type==="PRINTER"?u+=1:p+=1;return{all:Te.length,newCount:r,printers:u,network:p,monitored:c}},[Te]),Vt=i.useMemo(()=>{const r=vt.trim().toLowerCase();return Te.filter(p=>{if(tt==="NEW"&&p.already_monitored||tt==="MONITORED"&&!p.already_monitored||tt==="PRINTER"&&p.suggested_type!=="PRINTER"||tt==="NETWORK"&&p.suggested_type==="PRINTER")return!1;if(!r)return!0;const c=kt[p.suggested_type]||kt.OTHER;return[p.ip_address,p.mac_address,p.vendor,p.model,p.hostname_hint,c.label].filter(Boolean).join(" ").toLowerCase().includes(r)}).slice().sort((p,c)=>{const f=p.already_monitored?1:0,ce=c.already_monitored?1:0;if(f!==ce)return f-ce;if(w){const O=p.suggested_type==="PRINTER"?0:1,ge=c.suggested_type==="PRINTER"?0:1;if(O!==ge)return O-ge}const ue=Ps(p.ip_address),Q=Ps(c.ip_address);return ue!==null&&Q!==null&&ue!==Q?ue-Q:ie(p.ip_address,c.ip_address)})},[Te,tt,vt,w]),ms=()=>{var u;const r=String(xe!=="ALL"?xe:((u=a[0])==null?void 0:u.id)||"");as(r),ns("AUTO"),os(""),dt(null),Gt("ALL"),Rt(""),bt(!1),mt(0),ft(null),Tt(!0),r&&pt(r)},ws=async()=>{var r,u;if(De){bt(!0),mt(0),ft(null),dt(null);try{const p=await We.triggerUnitNetworkDiscovery(t,De,{subnet_cidr:it.trim()||null,probe_machine_id:Se!=="AUTO"?Number(Se):null});ft(p.probe_machine||(re==null?void 0:re.elected_machine)||null),dt({err:!1,text:`Descoberta enviada para a sonda ${((r=p.probe_machine)==null?void 0:r.hostname)||""} (${((u=p.probe_machine)==null?void 0:u.ip_address)||"LAN"}). Aguardando retorno da LAN...`})}catch(p){bt(!1),mt(0),ft(null),dt({err:!0,text:p.message})}}},hs=i.useCallback(async r=>{var u,p,c;if(r){qe(null);try{const f=await We.getUnitProbeSettings(t,r);cs(f),jt({probe_mode:((u=f.settings)==null?void 0:u.probe_mode)||"AUTO",preferred_machine_id:(p=f.settings)!=null&&p.preferred_machine_id?String(f.settings.preferred_machine_id):"",subnet_cidr:((c=f.settings)==null?void 0:c.subnet_cidr)||"",default_snmp_community:""})}catch(f){qe({err:!0,text:f.message})}}},[t]),Lt=()=>{var u;const r=String(xe!=="ALL"?xe:((u=a[0])==null?void 0:u.id)||"");Ns(r),Dt(!0),r&&hs(r)},Ss=async r=>{if(r.preventDefault(),!!ct){ps(!0),qe(null);try{const u={probe_mode:pe.probe_mode,preferred_machine_id:pe.preferred_machine_id?Number(pe.preferred_machine_id):null,subnet_cidr:pe.subnet_cidr.trim()||null};pe.default_snmp_community.trim()&&(u.default_snmp_community=pe.default_snmp_community.trim());const p=await We.updateUnitProbeSettings(t,ct,u);cs(p),qe({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await ht()}catch(u){qe({err:!0,text:u.message})}finally{ps(!1)}}},Be=async(r,u)=>{var p;r.stopPropagation();try{const c=await We.probeNetworkDeviceNow(t,u);G({err:!1,text:`Sondagem imediata agendada na sonda ${((p=c.probe_machine)==null?void 0:p.hostname)||"da unidade"}.`})}catch(c){G({err:!0,text:c.message})}},_e=r=>{const u=r.metrics||{};if(r.device_type==="PRINTER"){const p=Number(r.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[r.queue_count," na fila"]}):null,c=Number(r.audited_pages_today||0)===0&&Number(r.snmp_pages_today||0)>0?`${r.snmp_pages_today} página(s) registradas hoje via sonda SNMP (sem agente nas estações do setor)`:Number(r.snmp_pages_today||0)>Number(r.audited_pages_today||0)?`${r.snmp_pages_today} via SNMP (${r.audited_pages_today} auditada(s) por usuário)`:void 0,f=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[u.page_count?`${Number(u.page_count).toLocaleString("pt-BR")} págs`:"",u.page_count&&Number(r.pages_today||0)>0?" · ":"",Number(r.pages_today||0)>0?e.jsxs("span",{title:c,children:[r.pages_today," hoje"]}):"",$s(r)?e.jsx("span",{title:"Impressora colorida (CMYK)",style:{display:"inline-block",marginLeft:5,padding:"0 5px",borderRadius:4,background:"rgba(37, 99, 235, 0.1)",color:"#1D4ED8",fontSize:"0.59rem",fontWeight:700},children:"Colorida"}):e.jsx("span",{title:"Impressora monocromática (P&B)",style:{display:"inline-block",marginLeft:5,padding:"0 5px",borderRadius:4,background:"rgba(100, 116, 139, 0.1)",color:"#475569",fontSize:"0.59rem",fontWeight:700},children:"P&B"}),p]}),ce=Array.isArray(u.toners)?u.toners.filter(O=>O&&O.level_pct!==null&&O.level_pct!==void 0&&Number.isFinite(Number(O.level_pct))):[],ue=ce.length>1?e.jsx(ja,{title:u.toners_stale?"Última leitura válida de tinta (impressora em repouso/offline)":"Níveis individuais por cartucho",children:ce.slice(0,5).map((O,ge)=>{const se=ea(O.color,O.name),U=Na[se]||{hex:se&&String(se).startsWith("#")?se:"#1F2937",short:String(O.name||"?").slice(0,1).toUpperCase()};return e.jsxs("span",{className:"chip",children:[e.jsx("span",{className:"dot",style:{background:U.hex}}),U.short," ",Number(O.level_pct),"%"]},`${O.name}-${ge}`)})}):null;if(u.min_toner_pct!==null&&u.min_toner_pct!==void 0){const O=Number(u.min_toner_pct),ge=O<=Number(r.toner_crit_pct??5)?"#C81E1E":O<=Number(r.toner_warn_pct??15)?"#D97706":"#1F7A54",se=r.toner_days_remaining!==null&&r.toner_days_remaining!==void 0?Number(r.toner_days_remaining):null;return e.jsxs("div",{children:[e.jsxs(va,{$color:ge,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${O}%`}})}),e.jsxs("span",{className:"txt",children:[O,"%"]}),se!==null&&se>0&&e.jsxs("span",{title:`Estimativa de autonomia com base no consumo médio diário (~${se} dia(s))`,style:{fontSize:"0.64rem",fontWeight:700,color:se<=3?"#C81E1E":se<=7?"#B45309":"#64748B",fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:["· ~",se,"d"]})]}),ue,f]})}const Q=Array.isArray(u.toners)&&u.toners.some(O=>String((O==null?void 0:O.status)||"").toUpperCase()==="OK"||!!(O!=null&&O.label));return e.jsxs("div",{children:[e.jsx("span",{style:{color:Q?"#1F7A54":"#64748B",fontSize:"0.73rem",fontWeight:Q?600:400},children:Q?"Toner OK":u.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(u.page_count||0)>0||Number(r.pages_today||0)>0||Number(r.queue_count||0)>0)&&f]})}return r.device_type==="SWITCH"||r.device_type==="ROUTER"||r.device_type==="ACCESS_POINT"?u.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[u.ports_up??0,"/",u.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):r.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:u.on_battery?"#C81E1E":"#166534"},children:u.on_battery?"Em bateria":"Rede elétrica"}),u.battery_pct!==null&&u.battery_pct!==void 0?` · ${u.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(u.open_ports)&&u.open_ports.length>0?`Portas ${u.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(xa,{"data-network-devices-view":"true",children:[e.jsxs(ga,{children:[e.jsxs(bs,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",w?"Impressoras monitoradas":E?"Ativos de rede":"Ativos monitorados"]}),Xe&&!N?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(Le,{$w:"48px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(Le,{$w:"126px",$h:"11px"})})]}):w?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:X.total}),e.jsx("span",{className:"k-sub",children:X.lowTonerCount>0?`${X.lowTonerCount} com toner baixo`:"Todas com suprimento OK"})]}):E?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:X.total}),e.jsxs("span",{className:"k-sub",children:[X.byType.SWITCH+X.byType.ROUTER+X.byType.ACCESS_POINT," ","rede · ",X.byType.UPS," nobreak",X.byType.OTHER>0?` · ${X.byType.OTHER} outro(s)`:""]})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(N==null?void 0:N.total)??me.length}),e.jsxs("span",{className:"k-sub",children:[((xt=N==null?void 0:N.by_type)==null?void 0:xt.PRINTER)||0," imp ·"," ",(((Ne=N==null?void 0:N.by_type)==null?void 0:Ne.SWITCH)||0)+(((Ge=N==null?void 0:N.by_type)==null?void 0:Ge.ROUTER)||0)+(((wt=N==null?void 0:N.by_type)==null?void 0:wt.ACCESS_POINT)||0)," ","rede · ",((Ke=N==null?void 0:N.by_type)==null?void 0:Ke.UPS)||0," nobreak",Number(((St=N==null?void 0:N.by_type)==null?void 0:St.OTHER)||0)>0?` · ${N.by_type.OTHER} outro(s)`:""]})]})]}),e.jsxs(bs,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),Xe&&!N?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(Le,{$w:"44px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(Le,{$w:"104px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:g==="ALL"?(N==null?void 0:N.online)??X.online:X.online}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]})]}),e.jsxs(bs,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",E?"Alertas ativos":"Alertas / Toner"]}),Xe&&!N?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(Le,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(Le,{$w:"120px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:g==="ALL"?(N==null?void 0:N.open_alerts)??X.warning+X.critical:X.warning+X.critical}),e.jsxs("span",{className:"k-sub",children:[X.warning+X.critical," ",w?"impressora(s)":"ativo(s)"," em atenção/crítico"]})]})]}),e.jsxs(bs,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),Xe&&!N?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(Le,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(Le,{$w:"116px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:g==="ALL"?(N==null?void 0:N.offline)??X.offline:X.offline}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]})]}),e.jsxs(bs,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),Xe&&!N?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(Le,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(Le,{$w:"92px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(N==null?void 0:N.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",a.length," unidade(s)"]})]})]})]}),w&&!Xe&&e.jsxs(ya,{"aria-label":"Resumo executivo de impressoras",children:[e.jsxs(Ks,{children:[e.jsxs("div",{className:"dc-head",children:[e.jsx("h4",{children:"Toner / Tinta"}),e.jsxs("span",{children:["Menor nível reportado (",S.total," impressoras)"]})]}),e.jsxs("div",{className:"dc-body",children:[e.jsx(Vs,{centerLabel:String(S.total),segments:[{value:S.high,color:"#2D6A4F"},{value:S.mid,color:"#92400E"},{value:S.low,color:"#B91C1C"},{value:S.none,color:"#CBD5D1"}]}),e.jsxs("div",{className:"dc-legend",children:[e.jsxs("button",{type:"button",className:"dc-row","data-active":z==="HIGH",onClick:()=>Ce(r=>r==="HIGH"?"ALL":"HIGH"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Acima de 50%"]}),e.jsx("span",{className:"val",children:S.high})]}),e.jsxs("button",{type:"button",className:"dc-row","data-active":z==="MID",onClick:()=>Ce(r=>r==="MID"?"ALL":"MID"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#92400E"}}),"15% a 50%"]}),e.jsx("span",{className:"val",children:S.mid})]}),e.jsxs("button",{type:"button",className:"dc-row","data-active":z==="LOW",onClick:()=>Ce(r=>r==="LOW"?"ALL":"LOW"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#B91C1C"}}),"Abaixo de 15%"]}),e.jsx("span",{className:"val",children:S.low})]}),e.jsxs("button",{type:"button",className:"dc-row","data-active":z==="NONE",onClick:()=>Ce(r=>r==="NONE"?"ALL":"NONE"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#CBD5D1"}}),"Sem % numérico"]}),e.jsx("span",{className:"val",children:S.none})]})]})]})]}),e.jsxs(Ks,{children:[e.jsxs("div",{className:"dc-head",children:[e.jsx("h4",{children:"Disponibilidade"}),e.jsx("span",{children:"Situação atual na rede"})]}),e.jsxs("div",{className:"dc-body",children:[e.jsx(Vs,{centerLabel:String(S.total),segments:[{value:S.online,color:"#2D6A4F"},{value:S.attention,color:"#B45309"},{value:S.offline,color:"#B91C1C"}]}),e.jsxs("div",{className:"dc-legend",children:[e.jsxs("button",{type:"button",className:"dc-row","data-active":T==="ONLINE",onClick:()=>le(r=>r==="ONLINE"?"ALL":"ONLINE"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Online"]}),e.jsx("span",{className:"val",children:S.online})]}),e.jsxs("button",{type:"button",className:"dc-row","data-active":T==="ATTENTION",onClick:()=>le(r=>r==="ATTENTION"?"ALL":"ATTENTION"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#B45309"}}),"Atenção / Crítico"]}),e.jsx("span",{className:"val",children:S.attention})]}),e.jsxs("button",{type:"button",className:"dc-row","data-active":T==="OFFLINE",onClick:()=>le(r=>r==="OFFLINE"?"ALL":"OFFLINE"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#B91C1C"}}),"Offline"]}),e.jsx("span",{className:"val",children:S.offline})]})]})]})]}),e.jsxs(Ks,{children:[e.jsxs("div",{className:"dc-head",children:[e.jsx("h4",{children:"Perfil de cor & Volume"}),e.jsx("span",{children:"Coloridas × monocromáticas (clique para filtrar)"})]}),e.jsxs("div",{className:"dc-body",children:[e.jsx(Vs,{centerLabel:String(S.total),segments:[{value:S.monoCount,color:"#334155"},{value:S.colorCount,color:"#1D4ED8"}]}),e.jsxs("div",{className:"dc-legend",children:[e.jsxs("button",{type:"button",className:"dc-row","data-active":te==="MONO",onClick:()=>Ae(r=>r==="MONO"?"ALL":"MONO"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#334155"}}),"Monocromáticas"]}),e.jsx("span",{className:"val",children:S.monoCount})]}),e.jsxs("button",{type:"button",className:"dc-row","data-active":te==="COLOR",onClick:()=>Ae(r=>r==="COLOR"?"ALL":"COLOR"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#1D4ED8"}}),"Coloridas"]}),e.jsx("span",{className:"val",children:S.colorCount})]})]})]}),e.jsxs("div",{className:"dc-foot",children:[e.jsxs("span",{children:["Hoje: ",e.jsx("strong",{children:S.pagesToday.toLocaleString("pt-BR")})," págs"]}),e.jsxs("span",{children:["Total: ",e.jsx("strong",{children:S.totalPages.toLocaleString("pt-BR")})]})]})]})]}),C&&e.jsx(fs,{$err:C.err,children:C.text}),e.jsxs(ba,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(_s,{size:14})}),e.jsx("input",{type:"text","aria-label":w?"Buscar impressora por nome, IP, hostname, modelo ou unidade":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:w?"Buscar impressora por nome, IP, modelo, MAC ou setor...":"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:W,onChange:r=>It(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:xe,onChange:r=>Pt(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",$e.length,")"]}),$e.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]}),w&&e.jsxs("select",{"aria-label":"Filtrar por tipo de cor","data-printers-color-filter":"true",value:te,onChange:r=>Ae(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as cores (",S.total,")"]}),e.jsxs("option",{value:"COLOR",children:["Coloridas (",S.colorCount,")"]}),e.jsxs("option",{value:"MONO",children:["Monocromáticas (",S.monoCount,")"]})]}),!w&&e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:ot,onChange:r=>gt(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),nt(Object.entries(kt).filter(([r])=>!E||r!=="PRINTER"),([,r])=>r.label).map(([r,u])=>e.jsx("option",{value:r,children:u.label},r))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:T,onChange:r=>le(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(fe,{type:"button",onClick:ht,title:"Atualizar lista",children:[e.jsx(lr,{size:14})," Atualizar"]}),_t&&e.jsxs(fe,{type:"button",onClick:ms,"data-netdev-action":"discover",children:[e.jsx(Us,{size:14})," Descobrir na LAN"]}),Ms&&e.jsxs(fe,{type:"button",onClick:Lt,"data-netdev-action":"probes",children:[e.jsx(Jr,{size:14})," Sondas"]}),_t&&e.jsxs(fe,{type:"button",$primary:!0,onClick:()=>us(),"data-netdev-action":"create",children:[e.jsx(Hs,{size:14})," ",w?"Cadastrar impressora":"Cadastrar ativo"]})]})]}),w&&e.jsxs(_a,{"aria-label":"Filtros rápidos de impressoras",children:[e.jsxs("div",{className:"qf-pills",children:[e.jsxs(Ht,{type:"button",$active:T==="ALL"&&te==="ALL"&&z==="ALL",onClick:()=>{le("ALL"),Ae("ALL"),Ce("ALL")},children:[e.jsx("span",{children:"Todas"}),e.jsx("span",{className:"qp-cnt",children:S.total})]}),e.jsxs(Ht,{type:"button",$tone:"danger",$active:T==="ATTENTION",onClick:()=>le(r=>r==="ATTENTION"?"ALL":"ATTENTION"),children:[e.jsx("span",{children:"Críticos / Atenção"}),e.jsx("span",{className:"qp-cnt",children:S.attention})]}),e.jsxs(Ht,{type:"button",$active:T==="ONLINE",onClick:()=>le(r=>r==="ONLINE"?"ALL":"ONLINE"),children:[e.jsx("span",{children:"Online"}),e.jsx("span",{className:"qp-cnt",children:S.online})]}),e.jsxs(Ht,{type:"button",$active:T==="OFFLINE",onClick:()=>le(r=>r==="OFFLINE"?"ALL":"OFFLINE"),children:[e.jsx("span",{children:"Offline"}),e.jsx("span",{className:"qp-cnt",children:S.offline})]}),e.jsxs(Ht,{type:"button",$tone:"warn",$active:z==="LOW",onClick:()=>Ce(r=>r==="LOW"?"ALL":"LOW"),children:[e.jsx("span",{children:"Toner < 15%"}),e.jsx("span",{className:"qp-cnt",children:S.low})]}),e.jsxs(Ht,{type:"button",$tone:"color",$active:te==="COLOR",onClick:()=>Ae(r=>r==="COLOR"?"ALL":"COLOR"),children:[e.jsx("span",{children:"Coloridas"}),e.jsx("span",{className:"qp-cnt",children:S.colorCount})]}),e.jsxs(Ht,{type:"button",$active:te==="MONO",onClick:()=>Ae(r=>r==="MONO"?"ALL":"MONO"),children:[e.jsx("span",{children:"Monocromáticas"}),e.jsx("span",{className:"qp-cnt",children:S.monoCount})]})]}),(T!=="ALL"||te!=="ALL"||z!=="ALL"||xe!=="ALL"||W.trim())&&e.jsx(fe,{type:"button",style:{height:28,padding:"0 10px",fontSize:"0.72rem"},onClick:()=>{le("ALL"),Ae("ALL"),Ce("ALL"),Pt("ALL"),It("")},children:"Limpar filtros"})]}),e.jsx(jr,{children:Xe?e.jsxs(Gs,{"aria-busy":"true","aria-label":"Carregando ativos de rede",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":h.key==="name"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="name",onClick:()=>oe("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Ze,{active:h.key==="name",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="unit"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="unit",onClick:()=>oe("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Ze,{active:h.key==="unit",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="ip"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="ip",onClick:()=>oe("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Ze,{active:h.key==="ip",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="metric"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="metric",onClick:()=>oe("metric","asc"),title:w?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Ze,{active:h.key==="metric",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="latency"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="latency",onClick:()=>oe("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Ze,{active:h.key==="latency",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="status"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="status",onClick:()=>oe("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Ze,{active:h.key==="status",dir:h.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:[1,2,3,4].map(r=>e.jsxs("tr",{style:{cursor:"default"},children:[e.jsx("td",{children:e.jsx(Le,{$w:"150px",$h:"16px"})}),e.jsx("td",{children:e.jsx(Le,{$w:"118px",$h:"15px"})}),e.jsx("td",{children:e.jsx(Le,{$w:"96px",$h:"15px"})}),e.jsx("td",{children:e.jsx(Le,{$w:"84px",$h:"15px"})}),e.jsx("td",{children:e.jsx(Le,{$w:"64px",$h:"15px"})}),e.jsx("td",{children:e.jsx(Le,{$w:"58px",$h:"18px"})}),e.jsx("td",{style:{textAlign:"right"},children:e.jsx(Le,{$w:"56px",$h:"22px"})})]},r))})]}):ze.length===0?e.jsxs(wa,{children:[e.jsx("h3",{children:w?"Nenhuma impressora encontrada neste filtro":"Nenhum ativo de rede cadastrado neste filtro"}),e.jsx("p",{children:w?"Use Descobrir na LAN para encontrar impressoras SNMP/IPP na rede da unidade ou cadastre manualmente pelo IP ou hostname.":"Use Descobrir na LAN para varrer automaticamente switches, roteadores, access points e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo hostname ou IP privado."}),_t&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(fe,{type:"button",onClick:ms,children:[e.jsx(Us,{size:14})," Descobrir na LAN"]}),e.jsxs(fe,{type:"button",$primary:!0,onClick:()=>us(),children:[e.jsx(Hs,{size:14})," ",w?"Cadastrar impressora":"Cadastrar ativo"]})]})]}):e.jsxs(Gs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":h.key==="name"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="name",onClick:()=>oe("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Ze,{active:h.key==="name",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="unit"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="unit",onClick:()=>oe("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Ze,{active:h.key==="unit",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="ip"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="ip",onClick:()=>oe("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Ze,{active:h.key==="ip",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="metric"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="metric",onClick:()=>oe("metric","asc"),title:w?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Ze,{active:h.key==="metric",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="latency"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="latency",onClick:()=>oe("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Ze,{active:h.key==="latency",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="status"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ye,{type:"button",$active:h.key==="status",onClick:()=>oe("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Ze,{active:h.key==="status",dir:h.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:ze.map(r=>{const u=kt[r.device_type]||kt.OTHER,p=r.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:ur[r.health_status]||ur.UNKNOWN,c=ve[r.unit_id];return e.jsxs("tr",{onClick:()=>Z(r.id),"data-netdev-row":r.id,children:[e.jsx("td",{children:e.jsxs(fa,{$tint:u.color,children:[e.jsx("span",{className:"ico-box",children:mr(r.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:r.name}),e.jsxs("div",{className:"meta",children:[u.short,r.vendor||r.model?` · ${[r.vendor,r.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:r.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:r.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Rr,{size:11})," ",r.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:r.ip_address||r.hostname||"Aguardando DHCP"}),r.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:r.hostname&&r.ip_address?`${r.hostname}${r.mac_address?` · ${r.mac_address}`:""}`:r.mac_address||(r.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:_e(r)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:r.latency_ms!==null&&r.latency_ms!==void 0?`${r.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:c!=null&&c.elected_machine?`Sonda: ${c.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(yr,{$bg:p.bg,$fg:p.fg,$dot:p.dot,children:[e.jsx("span",{className:"dot"}),p.label]})}),e.jsx("td",{style:{textAlign:"right"},children:_t&&e.jsxs(fe,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:f=>Be(f,r.id),children:[e.jsx(lr,{size:12})," Testar"]})})]},r.id)})})]})}),ae&&e.jsx(Xr,{token:t,deviceId:ae,currentUser:l,syncNonce:$,onClose:()=>Z(null),onEditDevice:r=>{Z(null),Ls(r)},onDeletedDevice:()=>{Z(null),ht()},onUpdatedDevice:()=>ht(),onOpenUnitInMap:H,onOpenProbeMachine:K}),ne&&e.jsx(Qs,{onClick:()=>x(!1),children:e.jsxs(Ys,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:_?`Editar ativo: ${_.name}`:"Cadastrar ativo de rede"}),e.jsx(fe,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>x(!1),children:e.jsx(we,{size:14})})]}),e.jsxs("form",{onSubmit:Fe,children:[e.jsxs("div",{className:"m-body",children:[I&&e.jsx(fs,{$err:!0,children:I}),e.jsxs(Nr,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:m.unit_id,onChange:r=>R({...m,unit_id:r.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),$e.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:m.sector_id,onChange:r=>R({...m,sector_id:r.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),Mt.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:m.device_type,onChange:r=>{const u=r.target.value,p=Number(m.poll_interval_sec),c=!_&&(p===60||p===300||!p)?u==="PRINTER"?300:60:m.poll_interval_sec;R({...m,device_type:u,poll_interval_sec:c})},children:nt(Object.entries(kt),([,r])=>r.label).map(([r,u])=>e.jsx("option",{value:r,children:u.label},r))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:m.name,onChange:r=>R({...m,name:r.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:m.hostname,onChange:r=>R({...m,hostname:r.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",m.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!m.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:m.ip_address,onChange:r=>R({...m,ip_address:r.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:m.check_mode,onChange:r=>R({...m,check_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:m.mac_address,onChange:r=>R({...m,mac_address:r.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:m.vendor,onChange:r=>R({...m,vendor:r.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:m.model,onChange:r=>R({...m,model:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:_?"(deixe vazio para manter atual)":"public",value:m.snmp_community,onChange:r=>R({...m,snmp_community:r.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:m.poll_interval_sec,onWheel:r=>r.currentTarget.blur(),onChange:r=>R({...m,poll_interval_sec:r.target.value})})]}),m.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:m.toner_warn_pct,onWheel:r=>r.currentTarget.blur(),onChange:r=>R({...m,toner_warn_pct:r.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:m.toner_crit_pct,onWheel:r=>r.currentTarget.blur(),onChange:r=>R({...m,toner_crit_pct:r.target.value})})]}),e.jsxs("label",{children:["Tipo de Impressora (Cor)",e.jsxs("select",{value:m.is_color_printer_mode||"AUTO",onChange:r=>R({...m,is_color_printer_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (detecta CMYK)"}),e.jsx("option",{value:"MONO",children:"Monocromática (P&B)"}),e.jsx("option",{value:"COLOR",children:"Colorida (P&B + Cor)"})]})]}),e.jsxs("label",{children:["Franquia Mensal (págs, opcional)",e.jsx("input",{type:"number",min:0,max:1e7,placeholder:"Ex: 5000",value:m.monthly_franchise_pages,onWheel:r=>r.currentTarget.blur(),onChange:r=>R({...m,monthly_franchise_pages:r.target.value})})]}),e.jsxs("label",{children:["Custo por Página P&B (R$, opcional)",e.jsx("input",{type:"number",step:"0.0001",min:0,max:50,placeholder:"Ex: 0.08",value:m.cost_per_page_mono,onWheel:r=>r.currentTarget.blur(),onChange:r=>R({...m,cost_per_page_mono:r.target.value})})]}),e.jsxs("label",{children:["Custo por Página Colorida (R$, opcional)",e.jsx("input",{type:"number",step:"0.0001",min:0,max:100,placeholder:"Ex: 0.45",value:m.cost_per_page_color,onWheel:r=>r.currentTarget.blur(),onChange:r=>R({...m,cost_per_page_color:r.target.value})})]}),e.jsxs("label",{className:"full",children:["Custo Fixo Mensal / Locação (R$, opcional)",e.jsx("input",{type:"number",step:"0.01",min:0,max:1e5,placeholder:"Ex: 350.00",value:m.monthly_fixed_cost,onWheel:r=>r.currentTarget.blur(),onChange:r=>R({...m,monthly_fixed_cost:r.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:m.sync_approved_printer,onChange:r=>R({...m,sync_approved_printer:r.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(fe,{type:"button",onClick:()=>x(!1),children:"Cancelar"}),e.jsx(fe,{type:"submit",$primary:!0,disabled:de,children:de?"Salvando...":_?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),P&&e.jsx(Qs,{onClick:()=>Tt(!1),children:e.jsxs(Ys,{$wide:!0,onClick:r=>r.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(fe,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Tt(!1),children:e.jsx(we,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Ca,{$err:!!(re&&!D),children:[e.jsxs("div",{className:"dcb-grid",children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:De,onChange:r=>{as(r.target.value),ns("AUTO"),Gt("ALL"),Rt(""),pt(r.target.value)},children:$e.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Computador Sonda",e.jsxs("select",{value:Se,onChange:r=>ns(r.target.value),children:[e.jsxs("option",{value:"AUTO",children:["Automático (",re!=null&&re.elected_machine?`${re.elected_machine.hostname} · ${re.elected_machine.ip_address||"LAN"}`:"Sonda eleita",")"]}),nt(((re==null?void 0:re.candidates)||[]).filter(r=>String(r.health_status||"").toUpperCase()!=="OFFLINE"),r=>r.hostname).map(r=>{const u=String(r.ip_address||"").trim().split("."),p=u.length===4?` · ${u[0]}.${u[1]}.${u[2]}.0/24`:"";return e.jsxs("option",{value:String(r.id),children:[r.hostname," (",r.ip_address||"sem IP",p,")"]},r.id)})]})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional)",e.jsx("input",{placeholder:"Vazio usa a rede da sonda",value:it,onChange:r=>os(r.target.value)})]})]}),e.jsxs("div",{className:"dcb-foot",children:[e.jsx("div",{className:"probe-line",title:"Após cadastrar, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline em unidades com múltiplas redes.",children:re?D?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"probe-dot","aria-hidden":"true"}),e.jsxs("span",{children:[e.jsx("strong",{children:ye?"Sonda selecionada:":"Sonda automática:"})," ",D.hostname,D.ip_address?` · ${D.ip_address}`:"",zt?` · v${zt}`:"",!Kt&&e.jsxs("span",{style:{color:"#B45309",fontWeight:600},children:[" ","— requer agente v2.10.0+ para varrer"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"probe-dot","aria-hidden":"true"}),e.jsx("span",{style:{color:"#B91C1C",fontWeight:600},children:"Nenhuma estação ONLINE nesta unidade para executar a varredura."})]}):e.jsxs("span",{style:{color:"#64748B",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Is,{$dark:!0,"aria-hidden":"true"}),"Consultando sonda local da unidade…"]})}),e.jsx(fe,{type:"button",$primary:!0,disabled:et||!D,onClick:ws,children:et?e.jsxs(e.Fragment,{children:[e.jsx(Is,{"aria-hidden":"true"}),e.jsxs("span",{children:["Varrendo LAN… ",Ot,"s"]})]}):e.jsxs(e.Fragment,{children:[e.jsx(Us,{size:14})," Iniciar varredura"]})})]})]}),!et&&qt&&e.jsx(fs,{$err:qt.err,children:qt.text}),et&&e.jsxs(Aa,{role:"status","aria-live":"polite",children:[e.jsx("div",{className:"scan-track","aria-hidden":"true",children:e.jsx("div",{className:"scan-bar"})}),e.jsxs("div",{className:"scan-top",children:[e.jsxs("span",{className:"scan-title",children:[e.jsx(Is,{$dark:!0,"aria-hidden":"true"}),Ot<4?"Acionando sonda na rede local…":Ot<13?"Varrendo endereços IP, portas e SNMP…":"Consolidando modelos, fabricantes e endereços MAC…"]}),it.trim()&&e.jsx("span",{className:"scan-time",children:it.trim()})]}),Te.length===0&&e.jsxs("div",{className:"scan-skeletons","aria-hidden":"true",children:[e.jsx("div",{className:"skel-row"}),e.jsx("div",{className:"skel-row"}),e.jsx("div",{className:"skel-row"})]})]}),Pe&&!et&&Te.length===0&&e.jsxs("div",{style:{fontSize:"0.77rem",color:"#64748B",display:"inline-flex",alignItems:"center",gap:8,padding:"6px 2px"},children:[e.jsx(Is,{$dark:!0,"aria-hidden":"true"}),"Carregando últimos equipamentos descobertos…"]}),!Pe&&!et&&Te.length===0&&!qt&&e.jsxs("div",{style:{textAlign:"center",padding:"26px 16px",borderRadius:8,border:"1px dashed #CBD5E1",color:"#64748B",fontSize:"0.8rem"},children:["Nenhum equipamento descoberto ainda nesta unidade. Clique em"," ",e.jsx("strong",{children:"Iniciar varredura"})," para escanear a rede local."]}),Te.length>0&&e.jsxs(e.Fragment,{children:[e.jsxs(Ea,{children:[e.jsx("div",{className:"df-pills",role:"tablist","aria-label":"Filtrar equipamentos descobertos",children:[{key:"ALL",label:"Todos",count:Nt.all},{key:"NEW",label:"Novos",count:Nt.newCount},{key:"PRINTER",label:"Impressoras",count:Nt.printers},{key:"NETWORK",label:"Rede",count:Nt.network},{key:"MONITORED",label:"Monitorados",count:Nt.monitored}].map(r=>e.jsxs(Fa,{type:"button",role:"tab","aria-selected":tt===r.key,$active:tt===r.key,onClick:()=>Gt(r.key),children:[e.jsx("span",{children:r.label}),e.jsx("span",{className:"cnt",children:r.count})]},r.key))}),e.jsxs("div",{className:"df-search",children:[e.jsx("span",{className:"ico","aria-hidden":"true",children:e.jsx(_s,{size:13})}),e.jsx("input",{type:"search","aria-label":"Buscar equipamento descoberto",placeholder:"Buscar IP, modelo ou MAC…",value:vt,onChange:r=>Rt(r.target.value)})]})]}),Vt.length>0?e.jsx(jr,{style:{opacity:et?.52:1,transition:"opacity 180ms ease"},children:e.jsxs(Gs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Modelo"}),e.jsx("th",{children:"IP & MAC"}),e.jsx("th",{children:"Protocolos"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:Vt.map(r=>{const u=kt[r.suggested_type]||kt.OTHER,p=Ia(r.vendor,r.model,r.hostname_hint),c=String(r.hostname_hint||"").trim(),f=c&&!p.toLowerCase().includes(c.toLowerCase())&&c!==r.ip_address,ce=Array.isArray(r.open_ports)?r.open_ports:[];return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9,minWidth:0},children:[e.jsx("span",{"aria-hidden":"true",style:{width:28,height:28,borderRadius:7,background:`${u.color}18`,color:u.color,display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:mr(r.suggested_type,14)}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{style:{fontWeight:700,fontSize:"0.79rem",color:"#1E2420"},children:u.label}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",maxWidth:260},title:p,children:p})]})]})}),e.jsxs("td",{style:{fontFamily:"monospace"},children:[e.jsx("div",{style:{fontWeight:700,fontSize:"0.78rem",color:"#1E2420"},children:r.ip_address}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[r.mac_address||"MAC indisponível",f?` · ${c}`:""]})]}),e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap"},children:[r.snmp_responsive&&e.jsx("span",{style:{display:"inline-flex",alignItems:"center",padding:"1px 6px",borderRadius:999,fontSize:"0.64rem",fontWeight:700,background:"rgba(31,122,84,0.12)",color:"#166534"},children:"SNMP"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.7rem",color:"#475569"},children:ce.length>0?ce.join(", "):"—"})]})}),e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:r.already_monitored?e.jsxs(yr,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(Dr,{size:11})," Monitorado"]}):e.jsxs(fe,{type:"button",$primary:!0,style:{height:28,padding:"0 10px",fontSize:"0.72rem"},onClick:()=>{Tt(!1);const ue=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(c)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(c)?c:"";us({unit_id:Number(De),device_type:r.suggested_type,ip_address:r.ip_address,hostname:ue,mac_address:r.mac_address||"",vendor:r.vendor||"",model:r.model||"",name:c||`${u.short} ${p!=="—"?p:r.ip_address}`.trim()})},children:[e.jsx(Hs,{size:12})," Monitorar"]})})]},r.ip_address)})})]})}):e.jsxs("div",{style:{textAlign:"center",padding:"20px 14px",borderRadius:8,border:"1px dashed #CBD5E1",color:"#64748B",fontSize:"0.78rem"},children:["Nenhum equipamento corresponde ao filtro atual."," ",e.jsx("button",{type:"button",onClick:()=>{Gt("ALL"),Rt("")},style:{border:"none",background:"transparent",color:"#2D6A4F",fontWeight:700,cursor:"pointer",padding:0,textDecoration:"underline"},children:"Limpar filtros"})]})]})]}),e.jsxs("div",{className:"m-foot",style:{justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.75rem",color:"#64748B"},children:Te.length>0?`Exibindo ${Vt.length} de ${Te.length} equipamento(s) descoberto(s)`:"0 equipamento(s) descoberto(s)"}),e.jsx(fe,{type:"button",onClick:()=>Tt(!1),children:"Fechar"})]})]})}),ds&&e.jsx(Qs,{onClick:()=>Dt(!1),children:e.jsxs(Ys,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(fe,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Dt(!1),children:e.jsx(we,{size:14})})]}),e.jsxs("form",{onSubmit:Ss,children:[e.jsxs("div",{className:"m-body",children:[Me&&e.jsx(fs,{$err:Me.err,children:Me.text}),e.jsxs(Nr,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:ct,onChange:r=>{Ns(r.target.value),hs(r.target.value)},children:$e.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:pe.probe_mode,onChange:r=>jt({...pe,probe_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:pe.preferred_machine_id,onChange:r=>jt({...pe,preferred_machine_id:r.target.value}),disabled:pe.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),nt((Oe==null?void 0:Oe.candidates)||[],r=>r.hostname).map(r=>e.jsxs("option",{value:r.id,children:[r.hostname," (",r.ip_address," · ",r.health_status,")"]},r.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:pe.subnet_cidr,onChange:r=>jt({...pe,subnet_cidr:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:($t=Oe==null?void 0:Oe.settings)!=null&&$t.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:pe.default_snmp_community,onChange:r=>jt({...pe,default_snmp_community:r.target.value})})]})]}),Oe&&e.jsx(fs,{$err:!Oe.elected_machine,children:Oe.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",Oe.elected_machine.hostname," (",Oe.elected_machine.ip_address,") · ",Oe.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(fe,{type:"button",onClick:()=>Dt(!1),children:"Fechar"}),e.jsx(fe,{type:"submit",$primary:!0,disabled:yt,children:yt?"Salvando...":"Salvar configuração"})]})]})]})})]})}const Ta=b.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:t})=>t.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 16px 20px 32px;
    gap: 14px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 28px;
    gap: 12px;
  }
`,Oa=b.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  .head-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  h1 {
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  p {
    font-size: 0.82rem;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .head-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`,ut=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:a})=>t?a.colors.brandPrimary:a.colors.borderStrong};
  background: ${({$primary:t,theme:a})=>t?a.colors.brandPrimary:a.colors.bgSurface};
  color: ${({$primary:t,theme:a})=>t?"#FFFFFF":a.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:a})=>t?a.colors.brandPrimaryHover:a.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,zr=b.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ys=b.div`
  padding: 15px 18px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 1366px) {
    padding: 12px 14px;
  }

  @media (max-width: 900px) {
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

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
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$color:t})=>t||"#1E2420"};
  }

  .k-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:t})=>t.colors.textPrimary};
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.71rem;
    color: ${({theme:t})=>t.colors.textMuted};
    font-variant-numeric: tabular-nums;
  }
`,Ra=b.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,$r=b.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  &:last-child {
    border-right: none;
  }

  @media (max-width: 980px) {
    border-right: none;
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    &:last-child {
      border-bottom: none;
    }
  }
`,kr=b.div`
  padding: 13px 18px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};

  .q-title {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    min-width: 0;

    span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .q-meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .q-count {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }
`,Zs=b.button`
  border: 1px solid rgba(45, 106, 79, 0.28);
  background: rgba(45, 106, 79, 0.08);
  color: ${({theme:t})=>t.colors.brandPrimary};
  border-radius: 999px;
  padding: 2px 8px;
  font-size: 0.69rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: rgba(45, 106, 79, 0.16);
  }
`,Ar=b.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,Cr=b.button`
  position: relative;
  width: 100%;
  text-align: left;
  border: none;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  background: ${({$active:t})=>t?"#F1F7F4":"transparent"};
  padding: 10px 18px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 5px;
  transition: background 140ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 6px;
    bottom: 6px;
    width: 3px;
    border-radius: 0 2px 2px 0;
    background: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$active:t,theme:a})=>t?"#E7F2EC":a.colors.bgSurfaceSubtle};
  }

  .qr-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
  }

  .qr-name-wrap {
    min-width: 0;
    display: flex;
    align-items: baseline;
    gap: 6px;
  }

  .qr-name {
    font-size: 0.82rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-sub {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.68rem;
    color: ${({theme:t})=>t.colors.textMuted};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-total {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    flex-shrink: 0;
  }

  .qr-pct {
    font-weight: 500;
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textMuted};
    margin-left: 5px;
  }

  .qr-bar-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .qr-track {
    flex: 1;
    height: 6px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.07);
    overflow: hidden;
    display: flex;
  }

  .qr-seg {
    height: 100%;
    transition: width 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .qr-breakdown {
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    flex-shrink: 0;
  }
`,Da=b.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  flex-wrap: wrap;

  .tabs-left {
    display: flex;
    align-items: center;
    gap: 20px;
    max-width: 100%;
    overflow-x: auto;
    white-space: nowrap;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`,Ma=b(zr)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,za=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$open:t,theme:a})=>t?a.colors.brandPrimary:a.colors.borderStrong};
  background: ${({$open:t})=>t?"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$open:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textPrimary};
  font-size: 0.73rem;
  font-weight: 600;
  font-family: ${({theme:t})=>t.fonts.sans};
  cursor: pointer;
  white-space: nowrap;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({theme:t})=>t.colors.brandPrimary};
    color: ${({theme:t})=>t.colors.brandPrimary};
  }

  .sw-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 700;
  }
`,Ba=b.div`
  padding: 12px 16px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border-top: 1px dashed ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 8px;

  .swm-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .swm-tabs {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .swm-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 8px;
  }
`,Er=b.div`
  padding: 8px 11px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  .swm-left {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .swm-host {
    background: none;
    border: none;
    padding: 0;
    text-align: left;
    font-size: 0.77rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.brandPrimary};
    cursor: pointer;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    &:hover {
      text-decoration: underline;
    }
  }

  .swm-loc {
    font-size: 0.69rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .swm-right {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;
  }

  .swm-ver {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,vs=b.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:a})=>t?a.colors.textPrimary:a.colors.textSecondary};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:"transparent"};
    border-radius: 2px 2px 0 0;
  }

  .t-badge {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:t})=>t?"rgba(45, 106, 79, 0.12)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textSecondary};
  }
`,Js=b.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  .search-box {
    position: relative;
    flex: 1;
    min-width: 240px;
    display: flex;
    align-items: center;
    color: ${({theme:t})=>t.colors.textMuted};
  }

  .search-ico {
    position: absolute;
    left: 10px;
    pointer-events: none;
    display: inline-flex;
  }

  input,
  select {
    height: 34px;
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    border-radius: ${({theme:t})=>t.radius.sm};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.78rem;
    padding: 0 10px;

    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.1);
    }
  }

  input {
    width: 100%;
    padding-left: 32px;
  }

  @media (max-width: 639px) {
    .search-box {
      min-width: 100%;
    }
    select {
      flex: 1 1 calc(50% - 4px);
      min-width: 130px;
    }
  }
`;b.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$active:t})=>t?"rgba(200, 30, 30, 0.48)":"rgba(200, 30, 30, 0.24)"};
  background: ${({$active:t})=>t?"rgba(200, 30, 30, 0.13)":"rgba(200, 30, 30, 0.04)"};
  color: #b91c1c;
  font-size: 0.76rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  white-space: nowrap;
  transition: all 140ms ease;

  &:hover {
    background: rgba(200, 30, 30, 0.11);
    border-color: rgba(200, 30, 30, 0.44);
  }
`;const Ua=b.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,Ha=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:a})=>t?a?"rgba(185, 28, 28, 0.45)":"rgba(45, 106, 79, 0.45)":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$warn:a})=>t?a?"rgba(185, 28, 28, 0.1)":"rgba(45, 106, 79, 0.1)":"#FFFFFF"};
  color: ${({$active:t,$warn:a,theme:l})=>t?a?"#B91C1C":l.colors.brandPrimary:l.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  transition: all 140ms ease;

  .p-count {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    padding: 1px 6px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.06);
    color: inherit;
  }

  &:hover {
    border-color: rgba(45, 106, 79, 0.35);
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,Wa=b.button`
  border: none;
  background: none;
  padding: 0;
  font: inherit;
  font-weight: 700;
  color: ${({theme:t})=>t.colors.brandPrimary};
  cursor: pointer;
  text-align: left;

  &:hover {
    text-decoration: underline;
  }
`,Xs=b.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,er=b.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,tr=b.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.78rem;

  thead th {
    text-align: left;
    padding: 9px 10px;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: ${({theme:t})=>t.colors.textSecondary};
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 10px 10px;
    border-bottom: 1px solid rgba(30, 36, 32, 0.06);
    vertical-align: middle;
  }

  @media (max-width: 1366px) {
    font-size: 0.75rem;
    thead th {
      padding: 8px 7px;
      font-size: 0.65rem;
    }
    tbody td {
      padding: 8px 7px;
    }
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  tbody tr:hover {
    background: #f9faf8;
  }

  .host-btn {
    background: none;
    border: none;
    padding: 0;
    font-size: 0.81rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    text-align: left;
    white-space: nowrap;

    &:hover {
      color: ${({theme:t})=>t.colors.brandPrimary};
      text-decoration: underline;
    }
  }

  .sub-line {
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-top: 2px;
    max-width: 190px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mono {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
  }
`,Je=b.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({$bg:t})=>t};
  color: ${({$color:t})=>t};

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`,qa=b.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 4px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.75rem;
  color: ${({theme:t})=>t.colors.textPrimary};
  cursor: pointer;

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    color: ${({theme:t})=>t.colors.brandPrimary};
  }
`,Ga=b.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,Ka=b.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 5px;
  border: 1px solid ${({$open:t,theme:a})=>t?a.colors.brandPrimary:a.colors.borderSubtle};
  background: ${({$open:t,theme:a})=>t?a.colors.brandPrimarySubtle:a.colors.bgSurface};
  color: ${({$open:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    border-color: ${({theme:t})=>t.colors.borderStrong};
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,Va=b.div`
  position: fixed;
  z-index: 120;
  min-width: 196px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  border-radius: 8px;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.16);
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,sr=b.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$danger:t,$accent:a,theme:l})=>t?l.colors.status.CRITICAL:a?l.colors.brandPrimary:l.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:t,theme:a})=>t?"rgba(200, 30, 30, 0.08)":a.colors.bgSurfaceSubtle};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,Qa=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.borderSubtle};
  background: ${({$active:t,theme:a})=>t?a.colors.brandPrimarySubtle:a.colors.bgSurface};
  color: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    border-color: ${({theme:t})=>t.colors.brandPrimary};
  }

  .f-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.67rem;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 999px;
    background: ${({theme:t})=>t.colors.brandPrimary};
    color: #ffffff;
  }
`,Ya=b.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};

  select {
    height: 32px;
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    border-radius: ${({theme:t})=>t.radius.sm};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.76rem;
    padding: 0 9px;
    flex: 1 1 150px;
    max-width: 215px;

    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.1);
    }
  }
`,Za=b.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 0.72rem;
  color: ${({theme:t})=>t.colors.textSecondary};

  .ac-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 24px;
    padding: 0 8px;
    border-radius: 999px;
    border: 1px solid rgba(45, 106, 79, 0.25);
    background: rgba(45, 106, 79, 0.08);
    color: ${({theme:t})=>t.colors.brandPrimary};
    font-size: 0.7rem;
    font-weight: 600;

    button {
      border: none;
      background: none;
      padding: 0;
      color: inherit;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      opacity: 0.75;

      &:hover {
        opacity: 1;
      }
    }
  }

  .ac-count {
    margin-left: auto;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    color: ${({theme:t})=>t.colors.textSecondary};
  }
`,js=b(ys).attrs({as:"button",type:"button"})`
  width: 100%;
  text-align: left;
  border-top: none;
  border-left: none;
  border-bottom: none;
  background: ${({$active:t,$color:a})=>t?`${a||"#2D6A4F"}12`:"transparent"};
  box-shadow: ${({$active:t,$color:a})=>t?`inset 0 -3px 0 ${a||"#2D6A4F"}`:"none"};
  cursor: pointer;
  transition: background 140ms ease, box-shadow 140ms ease;

  &:hover {
    background: ${({$active:t,$color:a,theme:l})=>t?`${a||"#2D6A4F"}1A`:l.colors.bgSurfaceSubtle};
  }

  .k-inline-chip {
    display: inline-flex;
    align-items: center;
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 0.66rem;
    font-weight: 700;
    border: 1px solid ${({$chipActive:t})=>t?"rgba(194, 65, 12, 0.45)":"rgba(100, 116, 139, 0.25)"};
    background: ${({$chipActive:t})=>t?"rgba(234, 88, 12, 0.14)":"rgba(100, 116, 139, 0.08)"};
    color: ${({$chipActive:t})=>t?"#C2410C":"#475569"};
    cursor: pointer;
    margin-left: 4px;
  }
`,Ja=b.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .ab-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .ab-filter-note {
    font-size: 0.69rem;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    background: rgba(45, 106, 79, 0.09);
    color: ${({theme:t})=>t.colors.brandPrimary};
  }

  .ab-right {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
`,Xa=b.div`
  display: inline-flex;
  padding: 2px;
  border-radius: 7px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  gap: 2px;

  button {
    height: 26px;
    padding: 0 9px;
    border: none;
    border-radius: 5px;
    background: transparent;
    color: ${({theme:t})=>t.colors.textSecondary};
    font-size: 0.71rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;

    &.active {
      background: ${({theme:t})=>t.colors.brandPrimarySubtle};
      color: ${({theme:t})=>t.colors.brandPrimary};
      font-weight: 700;
    }
  }
`,en=b.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`,Ts=b.span`
  font-weight: 700;
  color: ${({$critical:t})=>t?"#B91C1C":"#92400E"};
`,tn=b.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  margin-top: 2px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$hasItems:a})=>t?"rgba(200, 30, 30, 0.5)":a?"rgba(200, 30, 30, 0.25)":"rgba(100, 116, 139, 0.2)"};
  background: ${({$active:t,$hasItems:a})=>t?"rgba(200, 30, 30, 0.14)":a?"rgba(200, 30, 30, 0.06)":"rgba(100, 116, 139, 0.06)"};
  color: ${({$hasItems:t})=>t?"#B91C1C":"#64748B"};
  font-size: 0.66rem;
  font-weight: 700;
  cursor: pointer;
  width: fit-content;
`,Zt=b.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:a,theme:l})=>t?l.colors.status.CRITICAL:a?l.colors.brandPrimary:l.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:t,theme:a})=>t?"rgba(200, 30, 30, 0.08)":a.colors.bgSurfaceHover};
    border-color: ${({$danger:t,theme:a})=>t?"rgba(200, 30, 30, 0.32)":a.colors.borderStrong};
    color: ${({$danger:t,theme:a})=>t?a.colors.status.CRITICAL:a.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,Jt=b.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,rr=b.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,ar=b.div`
  width: 100%;
  max-width: 440px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: ${({theme:t})=>t.shadows.lg};
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  .m-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    h3 {
      font-size: 0.96rem;
      font-weight: 700;
    }
  }

  .m-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    label {
      font-size: 0.74rem;
      font-weight: 600;
      color: ${({theme:t})=>t.colors.textSecondary};
    }
    select,
    input {
      height: 36px;
      border-radius: 7px;
      border: 1px solid ${({theme:t})=>t.colors.borderStrong};
      background: ${({theme:t})=>t.colors.bgSurface};
      color: ${({theme:t})=>t.colors.textPrimary};
      padding: 0 10px;
      font-size: 0.82rem;
    }
  }

  .m-err {
    padding: 8px 10px;
    border-radius: 6px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    color: #991b1b;
    font-size: 0.76rem;
    font-weight: 600;
  }

  .m-foot {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  }
`,Fr=b.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:a,theme:l})=>t?a?"rgba(180, 83, 9, 0.45)":l.colors.brandPrimary:l.colors.borderSubtle};
  background: ${({$active:t,$warn:a})=>t?a?"rgba(180, 83, 9, 0.11)":"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$active:t,$warn:a,theme:l})=>t?a?"#B45309":l.colors.brandPrimary:l.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({$warn:t,theme:a})=>t?"#B45309":a.colors.brandPrimary};
    color: ${({$warn:t,theme:a})=>t?"#B45309":a.colors.brandPrimary};
  }
`,sn=b.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,At=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t})=>t?"rgba(45, 106, 79, 0.38)":"rgba(30, 36, 32, 0.11)"};
  background: ${({$active:t})=>t?"rgba(45, 106, 79, 0.11)":"#FFFFFF"};
  color: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

  .cq-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 700;
    color: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textPrimary};
  }

  &:hover {
    border-color: rgba(45, 106, 79, 0.36);
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
  }
`,rn=b.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
  }
`,nr=b.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  padding: 13px 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;

  .hw-head {
    display: flex;
    flex-direction: column;
    gap: 1px;

    h4 {
      margin: 0;
      font-size: 0.83rem;
      font-weight: 700;
      color: ${({theme:t})=>t.colors.textPrimary};
    }

    span {
      font-size: 0.7rem;
      color: ${({theme:t})=>t.colors.textMuted};
    }
  }

  .hw-body {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
  }

  .hw-legend {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
    min-width: 0;
  }

  .hw-row {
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
    color: ${({theme:t})=>t.colors.textSecondary};
    cursor: pointer;
    text-align: left;
    transition: background 120ms ease;

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
      color: ${({theme:t})=>t.colors.textPrimary};
    }

    &[data-active='true'] {
      background: rgba(45, 106, 79, 0.1);
      color: ${({theme:t})=>t.colors.textPrimary};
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
      font-family: ${({theme:t})=>t.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      color: ${({theme:t})=>t.colors.textPrimary};
      white-space: nowrap;
    }
  }
`,an=b.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .sq-pills {
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
  }

  .sq-hint {
    font-size: 0.72rem;
    color: ${({theme:t})=>t.colors.textMuted};
    white-space: nowrap;
  }
`,Xt=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 29px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$tone:a})=>t?a==="danger"?"#B91C1C":a==="warn"?"#B45309":"#1E2420":a==="warn"?"rgba(180, 83, 9, 0.28)":a==="danger"?"rgba(185, 28, 28, 0.25)":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$tone:a})=>t?a==="danger"?"#B91C1C":a==="warn"?"#B45309":"#1E2420":a==="warn"?"rgba(180, 83, 9, 0.08)":a==="danger"?"rgba(185, 28, 28, 0.06)":"#FFFFFF"};
  color: ${({$active:t,$tone:a,theme:l})=>t?"#FFFFFF":a==="warn"?"#92400E":a==="danger"?"#991B1B":l.colors.textSecondary};
  font-size: 0.73rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

  .sq-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 700;
    opacity: ${({$active:t})=>t?.92:.85};
  }

  &:hover {
    border-color: ${({$tone:t,theme:a})=>t==="danger"?"rgba(185, 28, 28, 0.5)":t==="warn"?"rgba(180, 83, 9, 0.5)":a.colors.borderStrong};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
  }
`;function or({segments:t=[],size:a=68,stroke:l=9,centerLabel:g="0"}){const $=(a-l)/2,M=2*Math.PI*$,H=t.reduce((w,E)=>w+Math.max(0,Number(E.value||0)),0);let K=0;return e.jsxs("svg",{width:a,height:a,viewBox:`0 0 ${a} ${a}`,style:{flexShrink:0},"aria-hidden":"true",children:[e.jsx("circle",{cx:a/2,cy:a/2,r:$,fill:"none",stroke:"#E4E8E5",strokeWidth:l}),H>0&&t.map((w,E)=>{const me=Math.max(0,Number(w.value||0));if(me<=0)return null;const ke=me/H*M,N=e.jsx("circle",{cx:a/2,cy:a/2,r:$,fill:"none",stroke:w.color,strokeWidth:l,strokeDasharray:`${ke} ${M-ke}`,strokeDashoffset:-K,transform:`rotate(-90 ${a/2} ${a/2})`,strokeLinecap:"butt"},E);return K+=ke,N}),e.jsx("text",{x:"50%",y:"52%",textAnchor:"middle",dominantBaseline:"middle",fill:"#1E2420",fontSize:"14",fontWeight:"700",fontFamily:"'JetBrains Mono', monospace",children:g})]})}function nn(t,a){if(!a||a==="ALL")return!0;const l=Et(t);if(a==="UNKNOWN")return l<=0;const g=Number(a);return!Number.isFinite(g)||g<=0?!0:l===g}function on(t,a){if(!a||a==="ALL")return!0;const l=String((t==null?void 0:t.disk_type)||"").toLowerCase();return a==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(l):a==="NVME"?l.includes("nvme"):a==="SSD"?l.includes("ssd")||l.includes("nvme"):!0}function ln(t,a){if(!a||a==="ALL")return!0;const l=String((t==null?void 0:t.os_version)||"").toLowerCase();return a==="WIN11"?/windows\s*11/.test(l):a==="WIN10"?/windows\s*10/.test(l):a==="SERVER"?/server/.test(l):a==="OTHER"?!/windows\s*11/.test(l)&&!/windows\s*10/.test(l)&&!/server/.test(l):!0}const He={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},ir={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",ram_gb:"Memória RAM",disk_total_gb:"Disco total",disk_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},dr=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|chassis|sku|invalid|n\/a|-+|0+|system manufacturer)$/i;function dn(t,a,l){const g=[t,a];for(const M of g){const H=L(String(M||"")).trim();if(H&&!dr.test(H))return H}const $=L(String(l||"")).trim();return $&&!dr.test($)?$:"Modelo não informado"}function cn(t){const a=rs(t);if(!a.hasValidLastSeen||a.offlineSeconds===null)return"Sem comunicação registrada";const l=a.offlineSeconds;if(l<60)return"Desligado agora";const g=Math.floor(l/60);if(g<60)return`Desligado há ${g}m`;const $=Math.floor(g/60);if($<24)return`Desligado há ${$}h`;const M=Math.floor($/24);return`Sem comunicação há ${M} ${M===1?"dia":"dias"}`}function Ir(t){const l=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!l)return null;const g=[l[1],l[2],l[3],l[4]].map(Number);return g.some($=>!Number.isInteger($)||$<0||$>255)?null:((g[0]*256+g[1])*256+g[2])*256+g[3]}function Pr(t){if(!(t!=null&&t.last_seen_at))return null;const a=Date.parse(t.last_seen_at);return Number.isFinite(a)?a:null}function Tr(t){const a=t==null?void 0:t.health_status;if(a==="CRITICAL")return{rank:4,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(a==="WARNING")return{rank:3,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(a==="OFFLINE"){const g=rs(t).offlineSeconds;return{rank:2,detail:g===null?Number.MAX_SAFE_INTEGER:g}}return{rank:1,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))}}const es=b.button`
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
  color: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textMuted};
  cursor: pointer;
  white-space: nowrap;
  transition: color 120ms ease;

  &:hover {
    color: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
    border-radius: 3px;
  }

  svg {
    flex-shrink: 0;
  }
`;function ts({active:t,dir:a}){const l=t&&a==="asc"?"#2D6A4F":"currentColor",g=t&&a==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:l,opacity:t&&a==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:g,opacity:t&&a==="desc"?1:.28})]})}function pn(t){const a={cpu:!1,ram:!1,disk:!1,extraLabel:null},l=t==null?void 0:t.health_status;if(l!=="WARNING"&&l!=="CRITICAL")return a;const g=Number((t==null?void 0:t.cpu_usage_pct)||0),$=Number((t==null?void 0:t.ram_usage_pct)||0),M=Number((t==null?void 0:t.disk_usage_pct)||0),H=Number((t==null?void 0:t.cpu_temp_c)||0),K=String((t==null?void 0:t.health_reason)||"").trim();if(g>=80&&(a.cpu=!0),$>=80&&(a.ram=!0),M>=80&&(a.disk=!0),/cpu|processador/i.test(K)&&(a.cpu=!0),/ram|mem[oó]ria/i.test(K)&&(a.ram=!0),/disco|disk|armazen/i.test(K)&&(a.disk=!0),H>=75||/temp/i.test(K)?a.extraLabel=H>0?`Temp ${Math.round(H)}°C`:"Temp":/spooler/i.test(K)&&(a.extraLabel="Spooler"),!a.cpu&&!a.ram&&!a.disk&&!a.extraLabel){const w=Math.max(g,$,M);w>0?M===w?a.disk=!0:$===w?a.ram=!0:a.cpu=!0:K&&!/normal/i.test(K)&&(a.extraLabel=K.length>22?`${K.slice(0,21)}…`:K)}return a}const un=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function ss(t,a){if(a==null||a==="")return"—";const l=String(t||"").toLowerCase();if(l==="ram_total_mb"){const g=Number(a);if(Number.isFinite(g)&&g>0){const $=Et({ram_total_mb:g});return $?`${$} GB (${g} MB)`:`${g} MB`}}if(l==="ram_total_gb"||l==="disk_total_gb"){const g=Number(a);if(Number.isFinite(g)&&g>0)return`${g} GB`}return String(a)}function Or(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function Ct(t){let a=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(a)&&(a=`'${a}`),`"${a.replace(/"/g,'""')}"`}function Os(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?"—":a.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function xn({token:t,units:a=[],allMachines:l=[],networkDevices:g=[],networkSyncNonce:$=0,softwareSyncNonce:M=0,hardwareSyncNonce:H=0,initialTab:K=null,onConsumeInitialTab:w=null,filterRequest:E=null,onConsumeFilterRequest:me=null,unseenHardwareCount:ke=0,onMarkHardwareChangesSeen:N=null,latestDiscoveryEvent:Wt=null,currentUser:ve,latestAgentVersion:Re="2.10.0-native-exe",inspectedMachineId:Xe=null,onInspectMachine:Ft=null,onOpenMachineInMap:W,onOpenUnitInMap:It,onUpdateLocation:xe,onRevokeMachine:Pt,onDeleteMachine:ot,onRefreshFleet:gt}){var cr,pr;const[T,le]=i.useState("EQUIPMENT"),[te,Ae]=i.useState(""),[z,Ce]=i.useState("ALL"),[h,je]=i.useState("ALL"),[ae,Z]=i.useState("ALL"),[C,G]=i.useState("ALL"),[ne,x]=i.useState("ALL"),[_,he]=i.useState("ALL"),[m,R]=i.useState("ALL"),[de,Ee]=i.useState("ALL"),[I,V]=i.useState("ALL"),[P,Tt]=i.useState({key:"hostname",dir:"asc"}),[De,as]=i.useState(!1),[Se,ns]=i.useState(()=>{try{const s=window.localStorage.getItem("pulso_inv_charts_open");return s===null?!0:s==="1"}catch{return!0}}),[it,os]=i.useState("CHARTS"),[Pe,lt]=i.useState(null),[et,bt]=i.useState(""),[Ot,mt]=i.useState([]),[is,ft]=i.useState("HARDWARE"),[Te,ls]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[re,Ds]=i.useState(0),[qt,dt]=i.useState(!1),[tt,Gt]=i.useState(""),[vt,Rt]=i.useState([]),[ds,Dt]=i.useState([]),[ct,Ns]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[Oe,cs]=i.useState(!1),[pe,jt]=i.useState(""),[yt,ps]=i.useState("ALL"),[Me,qe]=i.useState("ALL"),[_t,Ms]=i.useState("ALPHA"),[ht,$e]=i.useState(null),[Mt,st]=i.useState("INSTALLED"),[X,oe]=i.useState(""),[S,ze]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[us,Ls]=i.useState(null),[Fe,pt]=i.useState({open:!1,machine:null,busy:!1,error:""}),[D,ye]=i.useState({open:!1,preset:"CURRENT_MONTH",startDate:"",endDate:"",unitId:"ALL",sectorId:"ALL",busy:!1,error:""}),Kt=(ve==null?void 0:ve.role)==="ADMIN_N2",zt=(ve==null?void 0:ve.role)==="DEMO",Nt=Kt||(ve==null?void 0:ve.role)==="TECH_N1",Vt=i.useMemo(()=>g.filter(s=>s.device_type==="PRINTER").length,[g]),ms=i.useMemo(()=>g.filter(s=>s.device_type!=="PRINTER").length,[g]),ws=async()=>{if(t){dt(!0);try{const s=await We.getInventoryChanges(t,{category:is,limit:200});mt(s.changes||[]),s.counts&&ls(n=>({...n,...s.counts})),typeof s.latest_hardware_change_id=="number"&&Ds(s.latest_hardware_change_id)}catch{mt([])}finally{dt(!1)}}};i.useEffect(()=>{ws()},[t,is,H]),i.useEffect(()=>{K==="CHANGES"&&(le("CHANGES"),w==null||w())},[K,w]),i.useEffect(()=>{E!=null&&E.nonce&&(le(E.tab||"EQUIPMENT"),Ae(E.search||""),Ce("ALL"),je(E.unitId?String(E.unitId):"ALL"),Z("ALL"),G(E.status||"ALL"),x(E.chassis||"ALL"),he(E.ram||"ALL"),R(E.diskType||"ALL"),Ee(E.os||"ALL"),V(E.version||"ALL"),(E.ram&&E.ram!=="ALL"||E.diskType&&E.diskType!=="ALL"||E.os&&E.os!=="ALL"||E.chassis&&E.chassis!=="ALL"||E.version&&E.version!=="ALL")&&as(!0),me==null||me())},[E,me]),i.useEffect(()=>{try{window.localStorage.setItem("pulso_inv_charts_open",Se?"1":"0")}catch{}},[Se]),i.useEffect(()=>{if(!Pe)return;const s=()=>lt(null),n=o=>{o.key==="Escape"&&lt(null)};return window.addEventListener("click",s),window.addEventListener("scroll",s,!0),window.addEventListener("resize",s),window.addEventListener("keydown",n),()=>{window.removeEventListener("click",s),window.removeEventListener("scroll",s,!0),window.removeEventListener("resize",s),window.removeEventListener("keydown",n)}},[Pe]),i.useEffect(()=>{T==="CHANGES"&&N&&N(re)},[T,re,N]);const hs=async()=>{if(t){cs(!0);try{const s=await We.getFleetSoftware(t,{unitId:yt!=="ALL"?yt:null,scope:Me!=="ALL"?Me:null});Rt(Array.isArray(s==null?void 0:s.catalog)?s.catalog:[]),Dt(Array.isArray(s==null?void 0:s.inventoried_machines_list)?s.inventoried_machines_list:[]),s!=null&&s.summary&&Ns(s.summary)}catch{Rt([]),Dt([])}finally{cs(!1)}}};i.useEffect(()=>{hs()},[t,yt,Me,M]);const Lt=i.useMemo(()=>{const s=pe.trim().toLowerCase();return[...s?vt.filter(o=>{const d=(o.versions||[]).join(" "),v=(o.machines||[]).map(k=>k.hostname).join(" ");return`${o.software_name||""} ${o.publisher||""} ${d} ${v}`.toLowerCase().includes(s)}):vt].sort((o,d)=>{if(_t==="COUNT"){const v=Number(d.machine_count||0)-Number(o.machine_count||0);if(v!==0)return v}return L(o.software_name||"").localeCompare(L(d.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[vt,pe,_t]),Ss=i.useMemo(()=>{const s=new Map;for(const n of a){const o=hr(n),d=s.get(o)||{key:o,label:fr(o),count:0};d.count+=1,s.set(o,d)}return[...s.values()].sort((n,o)=>n.key===xr?1:o.key===xr?-1:ie(n.label,o.label))},[a]),Be=i.useMemo(()=>nt(a,s=>s.name),[a]),_e=i.useMemo(()=>z==="ALL"?Be:Be.filter(s=>hr(s)===z),[Be,z]),xt=i.useMemo(()=>new Set(_e.map(s=>Number(s.id))),[_e]),Ne=i.useMemo(()=>l.filter(s=>!Number(s.is_revoked)),[l]),Ge=i.useMemo(()=>l.filter(s=>Number(s.is_revoked)),[l]),wt=(s,{ignoreUnit:n=!1,ignoreSector:o=!1,ignoreChassis:d=!1}={})=>{if(z!=="ALL"&&!xt.has(Number(s.unit_id))||!n&&h!=="ALL"&&Number(s.unit_id)!==Number(h)||!o&&ae!=="ALL"&&Number(s.sector_id)!==Number(ae)||!d&&ne!=="ALL"&&ks(s)!==ne||!nn(s,_)||!on(s,m)||!ln(s,de))return!1;const v=te.trim().toLowerCase();return!(v&&![s.hostname,s.logged_user,s.logged_user_display,Cs(s),s.ip_address,s.mac_address,s.serial_number,s.cpu_model,s.model,s.hardware_model,s.disk_type,s.os_version,s.unit_name,s.unit_neighborhood,s.sector_name,s.sector_code].map(k=>L(String(k||"")).toLowerCase()).join(" ").includes(v))},Ke=i.useMemo(()=>Ne.filter(s=>wt(s)),[Ne,z,xt,h,ae,ne,_,m,de,I,te,Re]),St=i.useMemo(()=>{const s=new Map;for(const n of _e)s.set(Number(n.id),{id:Number(n.id),name:L(n.name),code:n.code||"",neighborhood:ta(n),total:0,normal:0,warning:0,critical:0,offline:0});for(const n of Ne){if(!wt(n,{ignoreUnit:!0,ignoreSector:!0}))continue;const o=Number(n.unit_id);s.has(o)||s.set(o,{id:o,name:L(n.unit_name||`Unidade #${o}`),code:"",neighborhood:L(n.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const d=s.get(o);d.total+=1,n.health_status==="CRITICAL"?d.critical+=1:n.health_status==="WARNING"?d.warning+=1:n.health_status==="OFFLINE"?d.offline+=1:d.normal+=1}return Array.from(s.values()).sort((n,o)=>o.total-n.total||n.name.localeCompare(o.name))},[_e,Ne,z,xt,ne,_,m,de,I,te,Re]),$t=i.useMemo(()=>{const s=new Map,n=h==="ALL"?_e:_e.filter(o=>Number(o.id)===Number(h));for(const o of n)for(const d of o.sectors||[])s.set(Number(d.id),{id:Number(d.id),unitId:Number(o.id),unitName:L(o.name),name:L(d.name),code:d.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const o of Ne){if(!wt(o,{ignoreSector:!0}))continue;const d=Number(o.sector_id);s.has(d)||s.set(d,{id:d,unitId:Number(o.unit_id),unitName:L(o.unit_name||""),name:L(o.sector_name||`Setor #${d}`),code:o.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const v=s.get(d);v.total+=1,o.health_status==="CRITICAL"?v.critical+=1:o.health_status==="WARNING"?v.warning+=1:o.health_status==="OFFLINE"?v.offline+=1:v.normal+=1}return Array.from(s.values()).sort((o,d)=>d.total-o.total||o.name.localeCompare(d.name))},[_e,Ne,h,z,xt,ne,_,m,de,I,te,Re]),r=Math.max(1,...St.map(s=>s.total)),u=Math.max(1,...$t.map(s=>s.total)),p=i.useMemo(()=>{let s=0,n=0,o=0,d=0,v=0,j=0,k=0,y=0,F=0;for(const q of Ke){const Y=ks(q);Y==="LAPTOP"?F+=1:Y==="DESKTOP"&&(y+=1),q.health_status==="OFFLINE"?(v+=1,rs(q).isOffline24h&&(j+=1)):(s+=1,q.health_status==="CRITICAL"?d+=1:q.health_status==="WARNING"?o+=1:n+=1),q.agent_version&&As(q.agent_version,Re)&&(k+=1)}return{total:Ke.length,online:s,normal:n,warning:o,critical:d,attention:o+d,offline:v,offline24h:j,outdated:k,desktops:y,laptops:F}},[Ke,Re]),c=i.useMemo(()=>{const s={ALL:0,LAPTOP:0,DESKTOP:0,MINI_PC:0,ALL_IN_ONE:0,SERVER:0};for(const n of Ne){if(!wt(n,{ignoreChassis:!0}))continue;s.ALL+=1;const o=ks(n);s[o]!==void 0&&(s[o]+=1)}return s},[Ne,z,xt,h,ae,_,m,de,te]),f=i.useMemo(()=>{const s={gb4:0,gb8:0,gb16Plus:0,unknown:0,total:0},n={win11:0,win10:0,other:0,total:0},o={ssd:0,hdd:0,unknown:0,total:0};for(const d of Ke){const v=Et(d);s.total+=1,v<=0?s.unknown+=1:v<=4?s.gb4+=1:v<=8?s.gb8+=1:s.gb16Plus+=1;const j=String((d==null?void 0:d.os_version)||"").toLowerCase();n.total+=1,/windows\s*11/.test(j)?n.win11+=1:/windows\s*10/.test(j)?n.win10+=1:n.other+=1;const k=String((d==null?void 0:d.disk_type)||"").toLowerCase();o.total+=1,/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(k)?o.hdd+=1:k.includes("ssd")||k.includes("nvme")?o.ssd+=1:o.unknown+=1}return{ram:s,os:n,disk:o}},[Ke]),ce=i.useMemo(()=>{const s=h==="ALL"?_e.flatMap(n=>(n.sectors||[]).map(o=>({...o,unitName:L(n.name)}))):(()=>{const n=_e.find(o=>Number(o.id)===Number(h));return((n==null?void 0:n.sectors)||[]).map(o=>({...o,unitName:L(n.name)}))})();return nt(s,n=>`${n.name||""} ${n.unitName||""}`)},[_e,h]),ue=i.useMemo(()=>{const s=z!=="ALL"?_e:Be,n=D.unitId==="ALL"?s.flatMap(o=>(o.sectors||[]).map(d=>({...d,unitName:L(o.name)}))):(()=>{const o=s.find(d=>Number(d.id)===Number(D.unitId));return((o==null?void 0:o.sectors)||[]).map(d=>({...d,unitName:L(o.name)}))})();return nt(n,o=>`${o.name||""} ${o.unitName||""}`)},[z,_e,Be,D.unitId]),{availableRamOptions:Q,hasUnknownRam:O}=i.useMemo(()=>{const s=C==="REVOKED"?Ge:Ne,n=new Map;let o=!1;for(const v of s){const j=Et(v);j>0?n.set(j,(n.get(j)||0)+1):o=!0}return{availableRamOptions:Array.from(n.entries()).sort((v,j)=>v[0]-j[0]).map(([v,j])=>({gb:v,count:j})),hasUnknownRam:o}},[Ne,Ge,C]),ge=i.useMemo(()=>Ne.filter(s=>rs(s).isOffline24h).length,[Ne]),se=(s,n="asc")=>{Tt(o=>o.key===s?{key:s,dir:o.dir==="asc"?"desc":"asc"}:{key:s,dir:n})},U=i.useMemo(()=>{const s=d=>I==="OUTDATED"?As(d.agent_version,Re):I==="CURRENT"?!As(d.agent_version,Re):!0,n=C==="REVOKED"?Ge.filter(d=>wt(d)&&s(d)):Ke.filter(d=>s(d)?C==="ONLINE"?d.health_status!=="OFFLINE":C==="ATTENTION"?d.health_status==="WARNING"||d.health_status==="CRITICAL":C==="OFFLINE_24H"?rs(d).isOffline24h:C!=="ALL"?d.health_status===C:!0:!1),o=P.dir==="asc"?1:-1;return[...n].sort((d,v)=>{switch(P.key){case"unit":return(ie(d.unit_name||"",v.unit_name||"")||ie(d.sector_name||"",v.sector_name||"")||ie(d.hostname||"",v.hostname||""))*o;case"status":{const j=Tr(d),k=Tr(v);return j.rank!==k.rank?(j.rank-k.rank)*o:j.detail!==k.detail?(j.detail-k.detail)*o:ie(d.hostname||"",v.hostname||"")}case"ip":{const j=Ir(d.ip_address),k=Ir(v.ip_address);return j===null&&k===null?ie(d.hostname||"",v.hostname||""):j===null?1:k===null?-1:j!==k?(j-k)*o:ie(d.hostname||"",v.hostname||"")}case"hardware":{const j=Et(d)||0,k=Et(v)||0;if(j!==k)return(j-k)*o;const y=Number(d.disk_total_gb||0),F=Number(v.disk_total_gb||0);return y!==F?(y-F)*o:ie(d.hostname||"",v.hostname||"")}case"last_seen":{const j=Pr(d),k=Pr(v);return j===null&&k===null?ie(d.hostname||"",v.hostname||""):j===null?1:k===null?-1:j!==k?(j-k)*o:ie(d.hostname||"",v.hostname||"")}case"hostname":default:return ie(d.hostname||"",v.hostname||"")*o}})},[Ke,Ge,C,z,xt,h,ae,ne,_,m,de,I,te,Re,P]),J=i.useMemo(()=>{const s=tt.trim().toLowerCase();return s?Ot.filter(n=>[n.hostname,n.unit_name,n.sector_name,n.field_name,ir[n.field_name],n.category_label,n.old_value,n.new_value,ss(n.field_name,n.old_value),ss(n.field_name,n.new_value)].map(o=>L(String(o||"")).toLowerCase()).join(" ").includes(s)):Ot},[Ot,tt]),be=z!=="ALL"||h!=="ALL"||ae!=="ALL"||ne!=="ALL"||_!=="ALL"||m!=="ALL"||de!=="ALL"||I!=="ALL"||te.trim().length>0,B=be||C!=="ALL",Ve=[C!=="ALL",ne!=="ALL",_!=="ALL",m!=="ALL",de!=="ALL",I!=="ALL"].filter(Boolean).length;function Qt(){Ae(""),Ce("ALL"),je("ALL"),Z("ALL"),G("ALL"),x("ALL"),he("ALL"),R("ALL"),Ee("ALL"),V("ALL")}const rt=h!=="ALL"?a.find(s=>Number(s.id)===Number(h)):null;async function Yt(s,n){!n||!await da(n)||(bt(s),setTimeout(()=>bt(d=>d===s?"":d),1400))}function Br(){const s=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],n=U.map(y=>{var F;return[y.hostname,y.health_status==="OFFLINE"?"":y.logged_user||"",Cs(y),L(y.unit_name||""),L(y.sector_name||""),y.sector_code||"",((F=He[y.health_status])==null?void 0:F.label)||y.health_status,Number(y.is_revoked)?"Sim":"Nao",y.ip_address||"",y.mac_address||"",y.os_version||"",y.model||y.hardware_model||"",y.serial_number||"",y.cpu_model||"",Et(y)||"",y.disk_total_gb||"",Number(y.cpu_usage_pct||0).toFixed(1),Number(y.ram_usage_pct||0).toFixed(1),Number(y.disk_usage_pct||0).toFixed(1),y.agent_version||"",Os(y.last_seen_at)]}),o=[s.map(Ct).join(";"),...n.map(y=>y.map(Ct).join(";"))],d=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),v=window.URL.createObjectURL(d),j=document.createElement("a");j.href=v;const k=new Date().toISOString().slice(0,10);j.download=`pulso-rmm-inventario-${k}.csv`,document.body.appendChild(j),j.click(),j.remove(),setTimeout(()=>window.URL.revokeObjectURL(v),4e3)}function Ur(){const s=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],n=Lt.map(y=>[L(y.software_name||""),L(y.publisher||"Nao informado"),(y.versions||[]).join(" | ")||"—",(y.scopes||[]).map(F=>F==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",y.machine_count||0,Number(y.avg_size_kb)>0?(Number(y.avg_size_kb)/1024).toFixed(1):"",(y.machines||[]).map(F=>`${F.hostname}${F.version?` [v${F.version}]`:""}`).join(", ")]),o=[s.map(Ct).join(";"),...n.map(y=>y.map(Ct).join(";"))],d=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),v=window.URL.createObjectURL(d),j=document.createElement("a");j.href=v;const k=new Date().toISOString().slice(0,10);j.download=`pulso-rmm-softwares-${k}.csv`,document.body.appendChild(j),j.click(),j.remove(),setTimeout(()=>window.URL.revokeObjectURL(v),4e3)}function Hr(){const s=["Data / Hora","Estacao","Unidade","Setor","Campo","Classificacao","Antes","Depois"],n=J.map(y=>{const F=Or(y);return[Os(y.changed_at),y.hostname||`PC #${y.machine_id}`,L(y.unit_name||""),L(y.sector_name||""),ir[y.field_name]||y.field_name,F.label,ss(y.field_name,y.old_value),ss(y.field_name,y.new_value)]}),o=[s.map(Ct).join(";"),...n.map(y=>y.map(Ct).join(";"))],d=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),v=window.URL.createObjectURL(d),j=document.createElement("a");j.href=v;const k=new Date().toISOString().slice(0,10);j.download=`pulso-rmm-alteracoes-hardware-${k}.csv`,document.body.appendChild(j),j.click(),j.remove(),setTimeout(()=>window.URL.revokeObjectURL(v),4e3)}function Wr(s,n){const o=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],d=(n||[]).map(Y=>{var Ie;return[L(s.software_name||""),Y.hostname||"",L(Y.unit_name||""),L(Y.sector_name||""),Y.ip_address||"",((Ie=He[Y.health_status])==null?void 0:Ie.label)||Y.health_status||""]}),v=[o.map(Ct).join(";"),...d.map(Y=>Y.map(Ct).join(";"))],j=new Blob([`\uFEFF${v.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),k=window.URL.createObjectURL(j),y=document.createElement("a");y.href=k;const F=String(s.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),q=new Date().toISOString().slice(0,10);y.download=`pulso-rmm-sem-${F||"programa"}-${q}.csv`,document.body.appendChild(y),y.click(),y.remove(),setTimeout(()=>window.URL.revokeObjectURL(k),4e3)}function qr(s){var n;ze({open:!0,machine:s,unitId:String(s.unit_id||((n=a[0])==null?void 0:n.id)||""),sectorId:String(s.sector_id||""),busy:!1,error:""})}async function Gr(){if(!S.machine||!S.unitId||!S.sectorId){ze(s=>({...s,error:"Selecione a unidade e o setor de destino."}));return}ze(s=>({...s,busy:!0,error:""}));try{await xe(S.machine.id,{unitId:Number(S.unitId),sectorId:Number(S.sectorId)}),ze({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(s){ze(n=>({...n,busy:!1,error:s.message||"Não foi possível mover a estação."}))}}async function Kr(){if(!(!Fe.machine||!ot)){pt(s=>({...s,busy:!0,error:""}));try{await ot(Fe.machine.id,{permanent:!0}),pt({open:!1,machine:null,busy:!1,error:""})}catch(s){pt(n=>({...n,busy:!1,error:s.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Vr(s){if(Pt){Ls(s.id);try{await Pt(s.id,!Number(s.is_revoked))}finally{Ls(null)}}}function Qr(){if(zt)return;const s=new Date,n=new Date(s.getTime()-29*864e5);ye({open:!0,preset:"CURRENT_MONTH",startDate:n.toISOString().slice(0,10),endDate:s.toISOString().slice(0,10),unitId:h!=="ALL"?String(h):"ALL",sectorId:ae!=="ALL"?String(ae):"ALL",busy:!1,error:""})}async function Yr(){var k,y;if(!t||D.busy)return;const{preset:s,startDate:n,endDate:o,unitId:d,sectorId:v}=D;if(s==="CUSTOM"&&(!n||!o||n>o)){ye(F=>({...F,error:"Informe uma data inicial e final válida."}));return}const j=window.open("","_blank","width=960,height=760");if(!j){ye(F=>({...F,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{j.document.open(),j.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),j.document.close()}catch{}ye(F=>({...F,busy:!0,error:""}));try{const F=await We.getExecutiveReport(t,{preset:s,startDate:s==="CUSTOM"?n:null,endDate:s==="CUSTOM"?o:null,unitId:d&&d!=="ALL"?d:null,sectorId:v&&v!=="ALL"?v:null,neighborhood:(!d||d==="ALL")&&z!=="ALL"?z:null});We.auditExecutiveReportExport(t,{format:"PDF",preset:((k=F.period)==null?void 0:k.preset)||s,scope:((y=F.filters)==null?void 0:y.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const q=ha(F);j.document.open(),j.document.write(q),j.document.close(),j.focus(),setTimeout(()=>{try{j.print()}catch{}},250),ye(Y=>({...Y,open:!1,busy:!1,error:""}))}catch(F){try{j.close()}catch{}ye(q=>({...q,busy:!1,error:F.message||"Não foi possível gerar o relatório de impressões."}))}}const zs=a.find(s=>Number(s.id)===Number(S.unitId));return e.jsxs(Ta,{children:[e.jsxs(Oa,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(ut,{type:"button",onClick:()=>{gt==null||gt(),ws(),hs()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(lr,{size:14}),e.jsx("span",{children:"Atualizar"})]}),!zt&&e.jsxs(e.Fragment,{children:[e.jsxs(ut,{type:"button",onClick:Qr,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(gr,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),T!=="NETWORK_DEVICES"&&T!=="PRINTERS"&&e.jsxs(ut,{type:"button",$primary:!0,onClick:T==="SOFTWARE"?Ur:T==="CHANGES"?Hr:Br,disabled:T==="SOFTWARE"?Lt.length===0:T==="CHANGES"?J.length===0:U.length===0,title:T==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":T==="CHANGES"?"Exportar histórico de alterações de hardware filtrado em CSV":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(br,{size:14}),e.jsxs("span",{children:["Exportar CSV (",T==="SOFTWARE"?Lt.length:T==="CHANGES"?J.length:U.length,")"]})]})]})]})]}),e.jsx(Da,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(vs,{type:"button","data-inventory-tab":"EQUIPMENT",$active:T==="EQUIPMENT",onClick:()=>le("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:U.length})]}),e.jsxs(vs,{type:"button","data-inventory-tab":"PRINTERS",$active:T==="PRINTERS",onClick:()=>le("PRINTERS"),children:[e.jsx("span",{children:"Impressoras"}),e.jsx("span",{className:"t-badge",children:Vt})]}),e.jsxs(vs,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:T==="NETWORK_DEVICES",onClick:()=>le("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:ms})]}),e.jsxs(vs,{type:"button","data-inventory-tab":"SOFTWARE",$active:T==="SOFTWARE",onClick:()=>le("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:ct.distinct_titles})]}),e.jsxs(vs,{type:"button","data-inventory-tab":"CHANGES",$active:T==="CHANGES",onClick:()=>le("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),ke>0&&e.jsx("span",{className:"t-badge",children:ke})]})]})}),T==="PRINTERS"?e.jsx(Sr,{scope:"PRINTERS",token:t,units:a,currentUser:ve,networkSyncNonce:$,latestDiscoveryEvent:Wt,onOpenUnitInMap:It,onOpenMachineInMap:s=>{const n=l.find(o=>Number(o.id)===Number(s));n&&W&&W(n)}},"printers"):T==="NETWORK_DEVICES"?e.jsx(Sr,{scope:"NETWORK",token:t,units:a,currentUser:ve,networkSyncNonce:$,latestDiscoveryEvent:Wt,onOpenUnitInMap:It,onOpenMachineInMap:s=>{const n=l.find(o=>Number(o.id)===Number(s));n&&W&&W(n)}},"network"):T==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(Js,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(_s,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:pe,onChange:s=>jt(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:yt,onChange:s=>{ps(s.target.value),$e(null),oe("")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Be.length,")"]}),Be.map(s=>e.jsx("option",{value:String(s.id),children:L(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:Me,onChange:s=>{qe(s.target.value),$e(null),oe("")},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:_t,onChange:s=>Ms(s.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(pe.trim()||yt!=="ALL"||Me!=="ALL")&&e.jsxs(ut,{type:"button",onClick:()=>{jt(""),ps("ALL"),qe("ALL"),$e(null),oe("")},children:[e.jsx(we,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsxs(Ma,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(ys,{$color:"#1E2420",role:"button",tabIndex:0,title:"Mostrar todos os escopos",onClick:()=>{qe("ALL"),$e(null),oe("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),qe("ALL"),$e(null),oe(""))},style:{cursor:"pointer",background:Me==="ALL"?"rgba(30, 36, 32, 0.03)":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:Lt.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(ys,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:ct.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(ys,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[ct.inventoried_machines,"/",ct.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(ys,{$color:"#B45309",role:"button",tabIndex:0,title:"Filtrar apenas softwares instalados no perfil do usuário",onClick:()=>{qe(s=>s==="USER"?"ALL":"USER"),$e(null),oe("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),qe(n=>n==="USER"?"ALL":"USER"),$e(null),oe(""))},style:{cursor:"pointer",background:Me==="USER"?"rgba(180, 83, 9, 0.08)":void 0,boxShadow:Me==="USER"?"inset 0 -2px 0 #B45309":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:ct.user_scope_installations}),e.jsx("span",{className:"k-sub",children:Me==="USER"?"Filtro ativo · clique para limpar":"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsx(Xs,{"data-fleet-software-table":"true",children:e.jsx(er,{children:Oe?e.jsx(Jt,{children:"Carregando catálogo de softwares instalados na frota..."}):Lt.length===0?e.jsx(Jt,{children:vt.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(tr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:Lt.map(s=>{const n=ht===s.key,o=s.versions||[],d=o.length===0?"—":o.length<=2?o.map(A=>`v${A}`).join(", "):`v${o[0]} (+${o.length-1} versões)`,v=(s.scopes||[]).includes("USER"),j=(s.scopes||[]).includes("MACHINE"),k=Number(s.avg_size_kb)>0?`${(Number(s.avg_size_kb)/1024).toFixed(Number(s.avg_size_kb)>=10240?0:1)} MB`:"—",y=new Set((s.machines||[]).map(A=>Number(A.machine_id))),F=ds.filter(A=>!y.has(Number(A.machine_id))),q=Math.max(0,Number(ct.inventoried_machines||ds.length||0)),Y=q>0?Math.min(100,Math.round(Number(s.machine_count||0)/q*100)):0,Ie=X.trim().toLowerCase(),Qe=A=>Ie?[A.hostname,A.unit_name,A.sector_name,A.version].map(Ut=>L(String(Ut||"")).toLowerCase()).join(" ").includes(Ie):!0,at=(s.machines||[]).filter(Qe),Bt=F.filter(Qe),xs=()=>{$e(A=>(oe(""),A===s.key?null:(st("INSTALLED"),s.key)))};return e.jsxs(sa.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:xs,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:L(s.software_name)}),e.jsx("td",{style:{color:"#526058"},children:L(s.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:o.join(", "),children:d}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[j&&e.jsx(Je,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),v&&e.jsx(Je,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:k}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(za,{type:"button","data-software-expand-btn":"true",$open:n,onClick:A=>{A.stopPropagation(),xs()},children:[n?e.jsx(Ws,{size:13}):e.jsx(qs,{size:13}),e.jsx("span",{className:"sw-cnt",children:s.machine_count}),e.jsx("span",{children:s.machine_count===1?"estação":"estações"})]}),e.jsx("div",{"aria-hidden":"true",style:{width:96,height:4,borderRadius:999,background:"rgba(30, 36, 32, 0.08)",marginLeft:"auto",marginTop:5,overflow:"hidden"},children:e.jsx("div",{style:{width:`${Y}%`,height:"100%",background:"#2D6A4F",borderRadius:999}})}),e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right",marginTop:3},children:[Y,"% da frota",F.length>0?` · falta em ${F.length}`:" · completo"]})]})]}),n&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(Ba,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(Fr,{type:"button","data-software-view-installed":"true",$active:Mt==="INSTALLED",onClick:()=>st("INSTALLED"),children:["Instalado em (",s.machines.length,")"]}),e.jsxs(Fr,{type:"button","data-software-view-missing":"true",$warn:!0,$active:Mt==="MISSING",onClick:()=>st("MISSING"),children:["Não instalado em (",F.length,")"]})]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(Mt==="INSTALLED"?s.machines.length:F.length)>0&&e.jsx("input",{type:"text","aria-label":"Filtrar estações neste programa",placeholder:"Filtrar estação, unidade ou setor...",value:X,onChange:A=>oe(A.target.value),style:{height:28,minWidth:210,padding:"0 9px",borderRadius:6,border:"1px solid rgba(30, 36, 32, 0.16)",background:"#FFFFFF",fontSize:"0.73rem",color:"#1E2420"}}),!zt&&Mt==="MISSING"&&F.length>0&&e.jsxs(Zt,{type:"button",onClick:()=>Wr(s,F),title:"Exportar estações sem este programa em CSV",children:[e.jsx(br,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]})]}),Mt==="INSTALLED"?at.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação corresponde ao filtro “",X.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:at.map((A,Ut)=>{const gs=He[A.health_status]||He.OFFLINE;return e.jsxs(Er,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Bs=l.find(Zr=>Number(Zr.id)===Number(A.machine_id))||{id:A.machine_id,unit_id:A.unit_id,sector_id:A.sector_id,hostname:A.hostname};W==null||W(Bs)},title:`Abrir ${A.hostname} no Mapa 3D`,children:A.hostname}),e.jsxs("span",{className:"swm-loc",children:[L(A.unit_name||"Unidade")," ·"," ",L(A.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:A.version?`v${A.version}`:"Sem versão"}),e.jsx(Je,{$bg:gs.bg,$color:gs.color,children:gs.label})]})]},`${A.machine_id}-${Ut}`)})}):F.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",ds.length," estações sincronizadas já possuem este programa instalado."]}):Bt.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação ausente corresponde ao filtro “",X.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:Bt.map(A=>{const Ut=He[A.health_status]||He.OFFLINE;return e.jsxs(Er,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const gs=l.find(Bs=>Number(Bs.id)===Number(A.machine_id))||{id:A.machine_id,unit_id:A.unit_id,sector_id:A.sector_id,hostname:A.hostname};W==null||W(gs)},title:`Abrir ${A.hostname} no Mapa 3D`,children:A.hostname}),e.jsxs("span",{className:"swm-loc",children:[L(A.unit_name||"Unidade")," ·"," ",L(A.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(Je,{$bg:Ut.bg,$color:Ut.color,children:Ut.label})]})]},`miss-${A.machine_id}`)})})]})})})]},s.key)})})]})})})]}):T==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(sn,{"aria-label":"Categorias rápidas do parque",children:[e.jsxs(At,{type:"button",$active:ne==="ALL",onClick:()=>x("ALL"),children:[e.jsx("span",{children:"Todos"}),e.jsx("span",{className:"cq-cnt",children:c.ALL})]}),e.jsxs(At,{type:"button",$active:ne==="LAPTOP",onClick:()=>x(s=>s==="LAPTOP"?"ALL":"LAPTOP"),children:[e.jsx("span",{children:"Notebooks"}),e.jsx("span",{className:"cq-cnt",children:c.LAPTOP})]}),e.jsxs(At,{type:"button",$active:ne==="DESKTOP",onClick:()=>x(s=>s==="DESKTOP"?"ALL":"DESKTOP"),children:[e.jsx("span",{children:"Desktops"}),e.jsx("span",{className:"cq-cnt",children:c.DESKTOP})]}),c.MINI_PC>0&&e.jsxs(At,{type:"button",$active:ne==="MINI_PC",onClick:()=>x(s=>s==="MINI_PC"?"ALL":"MINI_PC"),children:[e.jsx("span",{children:"Mini PC"}),e.jsx("span",{className:"cq-cnt",children:c.MINI_PC})]}),c.ALL_IN_ONE>0&&e.jsxs(At,{type:"button",$active:ne==="ALL_IN_ONE",onClick:()=>x(s=>s==="ALL_IN_ONE"?"ALL":"ALL_IN_ONE"),children:[e.jsx("span",{children:"All-in-One"}),e.jsx("span",{className:"cq-cnt",children:c.ALL_IN_ONE})]}),c.SERVER>0&&e.jsxs(At,{type:"button",$active:ne==="SERVER",onClick:()=>x(s=>s==="SERVER"?"ALL":"SERVER"),children:[e.jsx("span",{children:"Servidores"}),e.jsx("span",{className:"cq-cnt",children:c.SERVER})]}),e.jsxs(At,{type:"button",$active:!1,onClick:()=>le("PRINTERS"),title:"Abrir aba de Impressoras",children:[e.jsx("span",{children:"Impressoras"}),e.jsx("span",{className:"cq-cnt",children:Vt})]}),e.jsxs(At,{type:"button",$active:!1,onClick:()=>le("NETWORK_DEVICES"),title:"Abrir aba de Ativos de Rede",children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"cq-cnt",children:ms})]})]}),e.jsxs(Js,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(_s,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:te,onChange:s=>Ae(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:z,onChange:s=>{Ce(s.target.value),je("ALL"),Z("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",Ss.length,")"]}),Ss.map(s=>e.jsxs("option",{value:s.key,children:[s.label," (",s.count,")"]},s.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:h,onChange:s=>{je(s.target.value),Z("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),_e.map(s=>e.jsx("option",{value:String(s.id),children:L(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:ae,onChange:s=>Z(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),ce.map(s=>e.jsxs("option",{value:String(s.id),children:[L(s.name),h==="ALL"?` (${s.unitName})`:""]},s.id))]}),e.jsxs(Qa,{type:"button","data-inventory-advanced-toggle":"true",$active:De||Ve>0,onClick:()=>as(s=>!s),children:[e.jsx("span",{children:"Filtros avançados"}),Ve>0&&e.jsx("span",{className:"f-cnt",children:Ve}),De?e.jsx(Ws,{size:13}):e.jsx(qs,{size:13})]})]}),De&&e.jsxs(Ya,{"aria-label":"Filtros avançados de hardware e status",children:[e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:C,onChange:s=>G(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online (todos ligados)"}),e.jsx("option",{value:"NORMAL",children:"Online saudável"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico (online)"}),e.jsx("option",{value:"WARNING",children:"Somente Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Somente Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"OFFLINE_24H",children:["Offline >24h (",ge,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",Ge.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:ne,onChange:s=>x(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:_,onChange:s=>he(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),Q.map(s=>e.jsxs("option",{value:String(s.gb),children:[s.gb," GB RAM (",s.count,")"]},s.gb)),O&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:m,onChange:s=>R(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:de,onChange:s=>Ee(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:I,onChange:s=>V(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]})]}),B&&e.jsxs(Za,{"aria-label":"Filtros ativos",children:[te.trim()&&e.jsxs("span",{className:"ac-chip",children:["Busca: “",te.trim(),"”",e.jsx("button",{type:"button",onClick:()=>Ae(""),"aria-label":"Remover busca",children:e.jsx(we,{size:11})})]}),z!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Bairro: ",fr(z),e.jsx("button",{type:"button",onClick:()=>{Ce("ALL"),je("ALL"),Z("ALL")},"aria-label":"Remover filtro de bairro",children:e.jsx(we,{size:11})})]}),h!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Unidade: ",rt?L(rt.name):h,e.jsx("button",{type:"button",onClick:()=>{je("ALL"),Z("ALL")},"aria-label":"Remover filtro de unidade",children:e.jsx(we,{size:11})})]}),ae!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Setor:"," ",L(((cr=ce.find(s=>String(s.id)===String(ae)))==null?void 0:cr.name)||ae),e.jsx("button",{type:"button",onClick:()=>Z("ALL"),"aria-label":"Remover filtro de setor",children:e.jsx(we,{size:11})})]}),C!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Status:"," ",C==="ONLINE"?"Online":C==="ATTENTION"?"Atenção / Crítico":C==="OFFLINE_24H"?"Offline >24h":C==="REVOKED"?"Revogados":((pr=He[C])==null?void 0:pr.label)||C,e.jsx("button",{type:"button",onClick:()=>G("ALL"),"aria-label":"Remover filtro de status",children:e.jsx(we,{size:11})})]}),ne!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Tipo: ",Cs(ne),e.jsx("button",{type:"button",onClick:()=>x("ALL"),"aria-label":"Remover filtro de tipo",children:e.jsx(we,{size:11})})]}),_!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["RAM: ",_==="UNKNOWN"?"Não informada":`${_} GB`,e.jsx("button",{type:"button",onClick:()=>he("ALL"),"aria-label":"Remover filtro de RAM",children:e.jsx(we,{size:11})})]}),m!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Disco: ",m,e.jsx("button",{type:"button",onClick:()=>R("ALL"),"aria-label":"Remover filtro de disco",children:e.jsx(we,{size:11})})]}),de!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Sistema: ",de,e.jsx("button",{type:"button",onClick:()=>Ee("ALL"),"aria-label":"Remover filtro de sistema",children:e.jsx(we,{size:11})})]}),I!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Agente: ",I==="OUTDATED"?"Desatualizado":"Atualizado",e.jsx("button",{type:"button",onClick:()=>V("ALL"),"aria-label":"Remover filtro de versão",children:e.jsx(we,{size:11})})]}),e.jsx(Zs,{type:"button",onClick:Qt,children:"Limpar tudo"}),e.jsxs("span",{className:"ac-count",children:["Exibindo ",U.length," de"," ",C==="REVOKED"?Ge.length:Ne.length," estações"]})]}),e.jsxs(zr,{"aria-label":"Resumo quantitativo da frota filtrado",children:[e.jsxs(js,{$color:"#1E2420",$active:C==="ALL"&&I==="ALL",onClick:()=>{G("ALL"),V("ALL")},title:"Exibir todas as estações deste filtro",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total ",be?"(filtrado)":"de estações"]}),e.jsx("span",{className:"k-val",children:p.total}),e.jsxs("span",{className:"k-sub",children:[p.desktops," Desk · ",p.laptops," Note"]})]}),e.jsxs(js,{$color:"#2D6A4F",$active:C==="ONLINE"&&I==="ALL",onClick:()=>{V("ALL"),G(s=>s==="ONLINE"&&I==="ALL"?"ALL":"ONLINE")},title:"Filtrar estações online (inclui saudáveis, atenção e críticos)",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:p.online}),e.jsxs("span",{className:"k-sub",children:[p.normal," saudáveis · ",p.warning," atenção · ",p.critical," críticos"]})]}),e.jsxs(js,{$color:"#B45309",$active:I==="ALL"&&(C==="ATTENTION"||C==="WARNING"||C==="CRITICAL"),onClick:()=>{V("ALL"),G(s=>s==="ATTENTION"&&I==="ALL"?"ALL":"ATTENTION")},title:"Filtrar estações online que estão em atenção ou estado crítico",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:p.attention}),e.jsxs("span",{className:"k-sub",children:[p.warning," atenção · ",p.critical," críticos (online)"]})]}),e.jsxs(js,{$color:"#64748B",$active:I==="ALL"&&(C==="OFFLINE"||C==="OFFLINE_24H"),$chipActive:I==="ALL"&&C==="OFFLINE_24H",onClick:()=>{V("ALL"),G(s=>s==="OFFLINE"&&I==="ALL"?"ALL":"OFFLINE")},title:"Filtrar estações desligadas ou sem heartbeat recente",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:p.offline}),e.jsxs("span",{className:"k-sub",children:["Sem comunicação",e.jsxs("span",{role:"button",tabIndex:0,className:"k-inline-chip",onClick:s=>{s.stopPropagation(),V("ALL"),G(n=>n==="OFFLINE_24H"&&I==="ALL"?"ALL":"OFFLINE_24H")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),V("ALL"),G(n=>n==="OFFLINE_24H"&&I==="ALL"?"ALL":"OFFLINE_24H"))},title:"Filtrar somente estações offline há mais de 24 horas",children:[p.offline24h," >24h"]})]})]}),e.jsxs(js,{$color:"#B45309",$active:I==="OUTDATED",onClick:()=>{G("ALL"),V(s=>s==="OUTDATED"&&C==="ALL"?"ALL":"OUTDATED")},title:"Filtrar estações com agente desatualizado",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:p.outdated}),e.jsxs(tn,{as:"span",role:"button",tabIndex:0,"data-inventory-revoked-btn":"true",$hasItems:Ge.length>0,$active:C==="REVOKED"&&I==="ALL",onClick:s=>{s.stopPropagation(),V("ALL"),G(n=>n==="REVOKED"&&I==="ALL"?"ALL":"REVOKED")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),V("ALL"),G(n=>n==="REVOKED"&&I==="ALL"?"ALL":"REVOKED"))},title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(vr,{size:10}),"Revogados (",Ge.length,")"]})]})]}),e.jsxs(rn,{"aria-label":"Distribuição rápida de hardware do grupo filtrado",children:[e.jsxs(nr,{children:[e.jsxs("div",{className:"hw-head",children:[e.jsx("h4",{children:"Memória RAM instalada"}),e.jsx("span",{children:"Clique em uma faixa para filtrar"})]}),e.jsxs("div",{className:"hw-body",children:[e.jsx(or,{centerLabel:String(f.ram.total),segments:[{value:f.ram.gb4,color:"#92400E"},{value:f.ram.gb8,color:"#2D6A4F"},{value:f.ram.gb16Plus,color:"#1E2420"},{value:f.ram.unknown,color:"#CBD5D1"}]}),e.jsxs("div",{className:"hw-legend",children:[e.jsxs("button",{type:"button",className:"hw-row","data-active":_==="4",onClick:()=>he(s=>s==="4"?"ALL":"4"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#92400E"}}),"4 GB"]}),e.jsx("span",{className:"val",children:f.ram.gb4})]}),e.jsxs("button",{type:"button",className:"hw-row","data-active":_==="8",onClick:()=>he(s=>s==="8"?"ALL":"8"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"8 GB"]}),e.jsx("span",{className:"val",children:f.ram.gb8})]}),e.jsxs("button",{type:"button",className:"hw-row","data-active":_==="16",disabled:f.ram.gb16Plus===0,onClick:()=>he(s=>s==="16"?"ALL":"16"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#1E2420"}}),"16+ GB"]}),e.jsx("span",{className:"val",children:f.ram.gb16Plus})]}),f.ram.unknown>0&&e.jsxs("button",{type:"button",className:"hw-row","data-active":_==="UNKNOWN",onClick:()=>he(s=>s==="UNKNOWN"?"ALL":"UNKNOWN"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#CBD5D1"}}),"Não informada"]}),e.jsx("span",{className:"val",children:f.ram.unknown})]})]})]})]}),e.jsxs(nr,{children:[e.jsxs("div",{className:"hw-head",children:[e.jsx("h4",{children:"Sistema operacional"}),e.jsx("span",{children:"Windows reportado pelo agente"})]}),e.jsxs("div",{className:"hw-body",children:[e.jsx(or,{centerLabel:String(f.os.total),segments:[{value:f.os.win10,color:"#92400E"},{value:f.os.win11,color:"#2D6A4F"},{value:f.os.other,color:"#64748B"}]}),e.jsxs("div",{className:"hw-legend",children:[e.jsxs("button",{type:"button",className:"hw-row","data-active":de==="WIN10",onClick:()=>Ee(s=>s==="WIN10"?"ALL":"WIN10"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#92400E"}}),"Windows 10"]}),e.jsx("span",{className:"val",children:f.os.win10})]}),e.jsxs("button",{type:"button",className:"hw-row","data-active":de==="WIN11",onClick:()=>Ee(s=>s==="WIN11"?"ALL":"WIN11"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Windows 11"]}),e.jsx("span",{className:"val",children:f.os.win11})]}),e.jsxs("button",{type:"button",className:"hw-row","data-active":de==="OTHER",disabled:f.os.other===0,onClick:()=>Ee(s=>s==="OTHER"?"ALL":"OTHER"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#64748B"}}),"Server / Outros"]}),e.jsx("span",{className:"val",children:f.os.other})]})]})]})]}),e.jsxs(nr,{children:[e.jsxs("div",{className:"hw-head",children:[e.jsx("h4",{children:"Armazenamento"}),e.jsx("span",{children:"Tipo de disco principal"})]}),e.jsxs("div",{className:"hw-body",children:[e.jsx(or,{centerLabel:String(f.disk.total),segments:[{value:f.disk.ssd,color:"#2D6A4F"},{value:f.disk.hdd,color:"#B45309"},{value:f.disk.unknown,color:"#CBD5D1"}]}),e.jsxs("div",{className:"hw-legend",children:[e.jsxs("button",{type:"button",className:"hw-row","data-active":m==="SSD",onClick:()=>R(s=>s==="SSD"?"ALL":"SSD"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"SSD / NVMe"]}),e.jsx("span",{className:"val",children:f.disk.ssd})]}),e.jsxs("button",{type:"button",className:"hw-row","data-active":m==="HDD",onClick:()=>R(s=>s==="HDD"?"ALL":"HDD"),children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#B45309"}}),"HD mecânico"]}),e.jsx("span",{className:"val",children:f.disk.hdd})]}),f.disk.unknown>0&&e.jsxs("button",{type:"button",className:"hw-row",disabled:!0,children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#CBD5D1"}}),"Não informado"]}),e.jsx("span",{className:"val",children:f.disk.unknown})]})]})]})]})]}),e.jsxs(Ja,{children:[e.jsxs("div",{className:"ab-left",children:[e.jsx("span",{children:"Gráficos & distribuição"}),be&&e.jsxs("span",{className:"ab-filter-note",children:["Filtro ativo · ",Ke.length," de ",Ne.length," estações"]})]}),e.jsxs("div",{className:"ab-right",children:[Se&&e.jsxs(Xa,{role:"tablist","aria-label":"Visualização da distribuição",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":it==="CHARTS",className:it==="CHARTS"?"active":"",onClick:()=>os("CHARTS"),children:"Gráficos (Pizza & Torre)"}),e.jsx("button",{type:"button",role:"tab","aria-selected":it==="LIST",className:it==="LIST"?"active":"",onClick:()=>os("LIST"),children:"Lista por unidade / setor"})]}),e.jsxs(Zt,{type:"button",onClick:()=>ns(s=>!s),"aria-expanded":Se,children:[Se?e.jsx(Ws,{size:12}):e.jsx(qs,{size:12}),e.jsx("span",{children:Se?"Recolher":"Mostrar gráficos"})]})]})]}),Se&&(it==="CHARTS"?e.jsx(ca,{machines:Ke,unitCounts:St,sectorCounts:$t,unitFilter:h,sectorFilter:ae,statusFilter:C,selectedUnitName:rt?L(rt.name):null,onSelectStatus:s=>G(s),onSelectUnit:s=>{String(h)===String(s)?(je("ALL"),Z("ALL")):(je(String(s)),Z("ALL"))},onSelectSector:(s,n)=>{String(ae)===String(s)?Z("ALL"):(je(String(n)),Z(String(s)))}}):e.jsxs(Ra,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs($r,{children:[e.jsxs(kr,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(ra,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[h!=="ALL"&&e.jsx(Zs,{type:"button",onClick:()=>{je("ALL"),Z("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[St.length," unidades"]})]})]}),e.jsx(Ar,{children:St.map(s=>{const n=String(s.id)===String(h),o=St.reduce((j,k)=>j+k.total,0),d=o>0?Math.round(s.total/o*100):0,v=s.normal+s.warning+s.critical;return e.jsxs(Cr,{type:"button",$active:n,onClick:()=>{n?(je("ALL"),Z("ALL")):(je(String(s.id)),Z("ALL"))},title:`Clique para filtrar estações de ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),(s.neighborhood||s.code)&&e.jsxs("span",{className:"qr-sub",children:[s.neighborhood||s.code,s.neighborhood&&s.code?` · ${s.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[d,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/r*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/r*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/r*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/r*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Sem estações":`${v} ${v===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]}),e.jsxs($r,{children:[e.jsxs(kr,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(aa,{size:14}),e.jsx("span",{children:rt?`Setores — ${L(rt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[ae!=="ALL"&&e.jsx(Zs,{type:"button",onClick:()=>Z("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[$t.length," setores"]})]})]}),e.jsx(Ar,{children:$t.length===0?e.jsx(Jt,{children:"Nenhum setor cadastrado nesta unidade."}):$t.map(s=>{const n=String(s.id)===String(ae),o=s.normal+s.warning+s.critical;return e.jsxs(Cr,{type:"button",$active:n,onClick:()=>{n?Z("ALL"):(je(String(s.unitId)),Z(String(s.id)))},title:`Clique para filtrar estações do setor ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),e.jsxs("span",{className:"qr-sub",children:[s.code,h==="ALL"&&s.unitName?` · ${s.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/u*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/u*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/u*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/u*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Vazio":`${o} ${o===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]})]})),e.jsxs(an,{"aria-label":"Atalhos de situação da lista",children:[e.jsxs("div",{className:"sq-pills",children:[e.jsxs(Xt,{type:"button",$active:C==="ALL"&&I==="ALL",onClick:()=>{V("ALL"),G("ALL")},children:[e.jsx("span",{children:"Todos"}),e.jsx("span",{className:"sq-cnt",children:p.total})]}),e.jsxs(Xt,{type:"button",$tone:"danger",$active:C==="CRITICAL"&&I==="ALL",onClick:()=>{V("ALL"),G(s=>s==="CRITICAL"&&I==="ALL"?"ALL":"CRITICAL")},children:[e.jsx("span",{children:"Críticos"}),e.jsx("span",{className:"sq-cnt",children:p.critical})]}),e.jsxs(Xt,{type:"button",$tone:"warn",$active:C==="WARNING"&&I==="ALL",onClick:()=>{V("ALL"),G(s=>s==="WARNING"&&I==="ALL"?"ALL":"WARNING")},children:[e.jsx("span",{children:"Atenção"}),e.jsx("span",{className:"sq-cnt",children:p.warning})]}),e.jsxs(Xt,{type:"button",$active:C==="ONLINE"&&I==="ALL",onClick:()=>{V("ALL"),G(s=>s==="ONLINE"&&I==="ALL"?"ALL":"ONLINE")},children:[e.jsx("span",{children:"Online"}),e.jsx("span",{className:"sq-cnt",children:p.online})]}),e.jsxs(Xt,{type:"button",$active:C==="OFFLINE"&&I==="ALL",onClick:()=>{V("ALL"),G(s=>s==="OFFLINE"&&I==="ALL"?"ALL":"OFFLINE")},children:[e.jsx("span",{children:"Offline"}),e.jsx("span",{className:"sq-cnt",children:p.offline})]}),e.jsxs(Xt,{type:"button",$tone:"warn",$active:C==="OFFLINE_24H"&&I==="ALL",onClick:()=>{V("ALL"),G(s=>s==="OFFLINE_24H"&&I==="ALL"?"ALL":"OFFLINE_24H")},children:[e.jsx("span",{children:"Offline >24h"}),e.jsx("span",{className:"sq-cnt",children:p.offline24h})]})]}),e.jsx("span",{className:"sq-hint",children:"Clique em uma estação para abrir a ficha lateral"})]}),e.jsx(Xs,{children:e.jsx(er,{children:U.length===0?e.jsx(Jt,{children:C==="REVOKED"&&Ge.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(tr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":P.key==="hostname"?P.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(es,{type:"button",$active:P.key==="hostname",onClick:()=>se("hostname","asc"),title:"Ordenar por nome da estação (A–Z / Z–A)",children:[e.jsx("span",{children:"Estação"}),e.jsx(ts,{active:P.key==="hostname",dir:P.dir})]})}),e.jsx("th",{"aria-sort":P.key==="unit"?P.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(es,{type:"button",$active:P.key==="unit",onClick:()=>se("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade / Setor"}),e.jsx(ts,{active:P.key==="unit",dir:P.dir})]})}),e.jsx("th",{"aria-sort":P.key==="status"?P.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(es,{type:"button",$active:P.key==="status",onClick:()=>se("status","desc"),title:"Ordenar por gravidade e tempo offline",children:[e.jsx("span",{children:"Status & Recursos"}),e.jsx(ts,{active:P.key==="status",dir:P.dir})]})}),e.jsx("th",{"aria-sort":P.key==="ip"?P.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(es,{type:"button",$active:P.key==="ip",onClick:()=>se("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"IPv4 / MAC"}),e.jsx(ts,{active:P.key==="ip",dir:P.dir})]})}),e.jsx("th",{"aria-sort":P.key==="hardware"?P.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(es,{type:"button",$active:P.key==="hardware",onClick:()=>se("hardware","desc"),title:"Ordenar por memória RAM e capacidade de disco",children:[e.jsx("span",{children:"Hardware"}),e.jsx(ts,{active:P.key==="hardware",dir:P.dir})]})}),e.jsx("th",{"aria-sort":P.key==="last_seen"?P.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(es,{type:"button",$active:P.key==="last_seen",onClick:()=>se("last_seen","asc"),title:"Ordenar por última comunicação (mais tempo offline primeiro)",children:[e.jsx("span",{children:"Agente / Sinal"}),e.jsx(ts,{active:P.key==="last_seen",dir:P.dir})]})}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:U.map(s=>{const n=He[s.health_status]||He.OFFLINE,o=s.agent_version&&As(s.agent_version,Re),d=!!Number(s.is_revoked),v=ks(s),j=Cs(v),k=`ip-${s.id}`,y=Number(Xe)===Number(s.id),F=()=>{d||(Ft?Ft(s):W==null||W(s))};return e.jsxs("tr",{"data-inventory-machine-row":s.id,onClick:F,style:{cursor:d?"default":"pointer",background:y?"rgba(45, 106, 79, 0.08)":void 0,boxShadow:y?"inset 3px 0 0 #2D6A4F":void 0},children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:q=>{q.stopPropagation(),F()},style:d?{cursor:"default"}:void 0,title:d?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir detalhes desta estação no painel lateral",children:[e.jsx("span",{children:s.hostname}),e.jsx(Je,{$bg:v==="LAPTOP"?"rgba(37, 99, 235, 0.11)":v==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:v==="LAPTOP"?"#1D4ED8":v==="SERVER"?"#6D28D9":"#475569",children:j}),d&&e.jsx(Je,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:s.os_version||"",children:s.health_status!=="OFFLINE"&&s.logged_user?`${s.logged_user} · ${s.os_version||"Windows"}`:s.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:L(s.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[L(s.sector_name||"—"),s.sector_code?` · ${s.sector_code}`:""]})]}),e.jsx("td",{children:(()=>{const q=rs(s),Y=s.health_status==="OFFLINE",Ie=s.health_status==="WARNING"||s.health_status==="CRITICAL",Qe=s.health_status==="CRITICAL",at=pn(s),Bt=`CPU ${Number(s.cpu_usage_pct||0).toFixed(0)}%`,xs=`RAM ${Number(s.ram_usage_pct||0).toFixed(0)}%`,A=`DSK ${Number(s.disk_usage_pct||0).toFixed(0)}%`;return e.jsxs(e.Fragment,{children:[e.jsx(en,{children:Y?e.jsxs(Je,{$bg:q.isOffline24h?"rgba(234, 88, 12, 0.12)":He.OFFLINE.bg,$color:q.isOffline24h?"#C2410C":He.OFFLINE.color,children:[e.jsx("i",{}),q.isOffline24h?"Offline >24h":"Offline"]}):e.jsxs(e.Fragment,{children:[e.jsxs(Je,{$bg:He.NORMAL.bg,$color:He.NORMAL.color,children:[e.jsx("i",{}),"Online"]}),Ie&&e.jsxs(Je,{$bg:n.bg,$color:n.color,children:[e.jsx("i",{}),n.label]})]})}),Y?e.jsx("div",{className:"sub-line",children:cn(s)}):e.jsxs("div",{className:"sub-line mono",children:[at.cpu?e.jsx(Ts,{$critical:Qe,children:Bt}):Bt," · ",at.ram?e.jsx(Ts,{$critical:Qe,children:xs}):xs," · ",at.disk?e.jsx(Ts,{$critical:Qe,children:A}):A,at.extraLabel&&e.jsxs(e.Fragment,{children:[" · ",e.jsx(Ts,{$critical:Qe,children:at.extraLabel})]})]})]})})()}),e.jsxs("td",{children:[e.jsxs(qa,{type:"button",onClick:q=>{q.stopPropagation(),Yt(k,s.ip_address)},title:"Copiar endereço IPv4",children:[e.jsx("span",{children:s.ip_address||"—"}),et===k?e.jsx(Dr,{size:12}):e.jsx(na,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:s.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const q=Et(s)||null,Y=dn(s.model,s.hardware_model,s.cpu_model),Ie=[q?`${q}GB RAM`:null,s.disk_total_gb?`${s.disk_total_gb}GB${s.disk_type&&s.disk_type!=="UNKNOWN"?` ${s.disk_type}`:""}`:null,s.serial_number&&!dr.test(String(s.serial_number).trim())?s.serial_number:null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${Y}${s.cpu_model&&Y!==s.cpu_model?` · ${s.cpu_model}`:""}`,children:Y}),e.jsx("div",{className:"sub-line mono",title:Ie,children:Ie||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(Je,{$bg:o?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:o?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(s.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Os(s.last_seen_at)})]}),e.jsx("td",{children:(()=>{const q=!d&&Nt||Kt,Y=(Pe==null?void 0:Pe.id)===s.id;return e.jsxs(Ga,{children:[!d&&e.jsxs(Zt,{type:"button",$accent:!0,onClick:Ie=>{Ie.stopPropagation(),W==null||W(s)},title:"Focar estação no mapa",children:[e.jsx(Rr,{size:12}),e.jsx("span",{children:"Mapa"})]}),q&&e.jsx(Ka,{type:"button",$open:Y,"aria-label":`Mais ações para ${s.hostname}`,"aria-expanded":Y,"data-inventory-reactivate-btn":d?"true":void 0,onClick:Ie=>{if(Ie.stopPropagation(),Y){lt(null);return}const Qe=Ie.currentTarget.getBoundingClientRect(),at=d?92:96,Bt=window.innerHeight-Qe.bottom<at+16;lt({id:s.id,machine:s,top:Bt?Qe.top-at:Qe.bottom+4,right:Math.max(8,window.innerWidth-Qe.right)})},children:"⋯"})]})})()})]},s.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(Ua,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:un.map(s=>e.jsxs(Ha,{type:"button",role:"tab","aria-selected":is===s.key,$active:is===s.key,$warn:s.key==="HARDWARE"&&Number(Te.DOWNGRADE||0)>0,onClick:()=>ft(s.key),children:[e.jsx("span",{children:s.label}),e.jsx("span",{className:"p-count",children:Number(Te[s.key]||0)})]},s.key))}),e.jsx(Js,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(_s,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:tt,onChange:s=>Gt(s.target.value)})]})}),e.jsx(Xs,{children:e.jsx(er,{children:qt?e.jsx(Jt,{children:"Carregando histórico de alterações de hardware..."}):J.length===0?e.jsx(Jt,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(tr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:J.map(s=>{const n=Or(s),o=l.find(d=>Number(d.id)===Number(s.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Os(s.changed_at)}),e.jsx("td",{children:o&&W?e.jsx(Wa,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>W(o),children:s.hostname||`PC #${s.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:s.hostname||`PC #${s.machine_id}`})}),e.jsxs("td",{children:[L(s.unit_name||"—"),s.sector_name?` · ${L(s.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(Je,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:ir[s.field_name]||s.field_name})}),e.jsx("td",{children:e.jsx(Je,{$bg:n.bg,$color:n.color,children:n.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:ss(s.field_name,s.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:ss(s.field_name,s.new_value)})]})]},s.id)})})]})})})]}),(Pe==null?void 0:Pe.machine)&&(()=>{const s=Pe.machine,n=!!Number(s.is_revoked);return e.jsxs(Va,{role:"menu",style:{top:Pe.top,right:Pe.right},onClick:o=>o.stopPropagation(),children:[!n&&Nt&&e.jsxs(sr,{type:"button",role:"menuitem",onClick:()=>{lt(null),qr(s)},children:[e.jsx(oa,{size:13}),e.jsx("span",{children:"Mover unidade / setor"})]}),Kt&&e.jsxs(sr,{type:"button",role:"menuitem",$danger:!n,$accent:n,disabled:us===s.id,onClick:()=>{lt(null),Vr(s)},children:[n?e.jsx(ia,{size:13}):e.jsx(vr,{size:13}),e.jsx("span",{children:n?"Reativar acesso":"Revogar agente"})]}),n&&Kt&&ot&&e.jsxs(sr,{type:"button",role:"menuitem","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>{lt(null),pt({open:!0,machine:s,busy:!1,error:""})},children:[e.jsx(la,{size:13}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})(),S.open&&S.machine&&e.jsx(rr,{onClick:()=>!S.busy&&ze({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(ar,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",S.machine.hostname]}),e.jsx(Zt,{type:"button",onClick:()=>ze({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(we,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:S.unitId,onChange:s=>{const n=s.target.value,o=Be.find(v=>Number(v.id)===Number(n)),d=nt((o==null?void 0:o.sectors)||[],v=>v.name);ze(v=>{var j;return{...v,unitId:n,sectorId:String(((j=d[0])==null?void 0:j.id)||"")}})},children:Be.map(s=>e.jsx("option",{value:String(s.id),children:L(s.name)},s.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:S.sectorId,onChange:s=>ze(n=>({...n,sectorId:s.target.value})),children:nt((zs==null?void 0:zs.sectors)||[],s=>s.name).map(s=>e.jsxs("option",{value:String(s.id),children:[L(s.name)," (",s.code,")"]},s.id))})]}),S.error&&e.jsx("div",{className:"m-err",children:S.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ut,{type:"button",disabled:S.busy,onClick:()=>ze({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(ut,{type:"button",$primary:!0,disabled:S.busy,onClick:Gr,children:S.busy?"Movendo...":"Salvar localização"})]})]})}),Fe.open&&Fe.machine&&e.jsx(rr,{onClick:()=>!Fe.busy&&pt({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(ar,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",Fe.machine.hostname,"?"]}),e.jsx(Zt,{type:"button",onClick:()=>!Fe.busy&&pt({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(we,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:Fe.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),Fe.error&&e.jsx("div",{className:"m-err",children:Fe.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ut,{type:"button",disabled:Fe.busy,onClick:()=>pt({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(ut,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:Fe.busy,onClick:Kr,children:Fe.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),!zt&&D.open&&e.jsx(rr,{onClick:()=>!D.busy&&ye(s=>({...s,open:!1,error:""})),children:e.jsxs(ar,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(Zt,{type:"button",onClick:()=>!D.busy&&ye(s=>({...s,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(we,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Gera o resumo em PDF (A4) com o total consolidado de páginas impressas — unificando automaticamente o contador físico das impressoras e os registros por usuário — além do acumulado desde o início do mês."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:D.preset,onChange:s=>ye(n=>({...n,preset:s.target.value,error:""})),children:[e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual (desde dia 01)"}),e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),D.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:D.startDate,onChange:s=>ye(n=>({...n,startDate:s.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:D.endDate,onChange:s=>ye(n=>({...n,endDate:s.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:D.unitId,onChange:s=>ye(n=>({...n,unitId:s.target.value,sectorId:"ALL",error:""})),children:[e.jsx("option",{value:"ALL",children:z!=="ALL"?`Todas do bairro ${z} (${_e.length})`:`Todas as unidades (${Be.length})`}),(z!=="ALL"?_e:Be).map(s=>e.jsx("option",{value:String(s.id),children:L(s.name)},s.id))]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-sector",children:"Setor"}),e.jsxs("select",{id:"inv-print-sector",value:D.sectorId,onChange:s=>ye(n=>({...n,sectorId:s.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:D.unitId==="ALL"?`Todos os setores (${ue.length})`:`Todos os setores da unidade (${ue.length})`}),ue.map(s=>e.jsx("option",{value:String(s.id),children:D.unitId==="ALL"?`${L(s.name)} — ${s.unitName}`:L(s.name)},s.id))]})]}),D.error&&e.jsx("div",{className:"m-err",children:D.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ut,{type:"button",disabled:D.busy,onClick:()=>ye(s=>({...s,open:!1,error:""})),children:"Cancelar"}),e.jsxs(ut,{type:"button",$primary:!0,disabled:D.busy,onClick:Yr,children:[e.jsx(gr,{size:14}),e.jsx("span",{children:D.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{xn as InventoryView};
