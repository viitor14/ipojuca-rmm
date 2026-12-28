import{f as y,r as i,A as Le,B as Ve,C as G,j as e,E as bs,G as Rt,H as qs,J as Ls,K as Ta,L as $s,N as Qs,O as Da,P as va,Q as Oa,T as ne,l as za,U as ja,h as b,V as fs,X as Ys,Y as Zs,Z as Ma,a as ks,d as Ut,_ as ms,$ as ft,a0 as Js,a1 as Xs,R as Ba,a2 as As,a3 as Cs,a4 as ea,a5 as hs,a6 as ta,a7 as Ua,a8 as Ha,a9 as Wa,aa as qa,ab as Ga,ac as Ka,ad as Va}from"./index-A43kr2_D.js";import{F as Qa}from"./FleetChartsPanel-v6pLKD4T.js";function Ge(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function sa(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Ya(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Za(t){var O,F,Ne,lt;const r=(t==null?void 0:t.printing)||{},u=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],j=Number(r.total_pages||0),C=Number(r.total_snmp_pages||0),Y=u.sort((g,De)=>Math.max(Number(De.snmp_printed_pages||0),Number(De.printed_pages||0))-Math.max(Number(g.snmp_printed_pages||0),Number(g.printed_pages||0))).map(g=>{const De=Number(g.printed_pages||0),oe=Number(g.snmp_printed_pages||0),fe=C>0?C:j,Oe=C>0?oe:De,vt=fe>0?(Oe/fe*100).toFixed(1):"0.0";return`<tr>
        <td><strong>${Ge(y(g.name||"—"))}</strong></td>
        <td>${Ge(y(g.neighborhood||"Ipojuca"))}</td>
        <td class="num">${Number(g.total_network_devices||0)}</td>
        <td class="num">${vt}%</td>
        <td class="num">${De.toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${oe.toLocaleString("pt-BR")}</strong></td>
      </tr>`}).join(""),ye=(r.by_printer||[]).map(g=>`<tr>
        <td><strong>${Ge(y(g.name||"—"))}</strong></td>
        <td>${Ge(y(g.unit_name||"—"))}</td>
        <td>${Ge(g.address||"—")}</td>
        <td class="num">${g.min_toner_pct!==null&&g.min_toner_pct!==void 0?`${g.min_toner_pct}%`:"—"}</td>
        <td class="num">${Number(g.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(g.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(g.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
        <td class="num">${g.lifetime_pages!==null&&g.lifetime_pages!==void 0?Number(g.lifetime_pages).toLocaleString("pt-BR"):"—"}</td>
      </tr>`).join(""),ee=(r.by_user||[]).map(g=>`<tr>
        <td><strong>${Ge(g.user_name||"—")}</strong></td>
        <td>${Ge((g.machines||[]).join(", ")||"—")}</td>
        <td class="num">${Number(g.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(g.errors_count||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(g.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join("");return`<!DOCTYPE html>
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
      <div class="subtitle">Escopo: ${Ge(y(((O=t==null?void 0:t.filters)==null?void 0:O.scope_label)||"Rede completa"))} · Período: ${Ge(((F=t==null?void 0:t.period)==null?void 0:F.label)||"")} (${sa((Ne=t==null?void 0:t.period)==null?void 0:Ne.start_iso)} a ${sa((lt=t==null?void 0:t.period)==null?void 0:lt.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${Ge((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Em: ${Ya(t==null?void 0:t.generated_at)}</div>
    </div>
  </header>

  <section class="block">
    <h2>Resumo de Volume Impresso no Período</h2>
    <div class="kpi-row">
      <div class="kpi"><span>Auditado (Agentes)</span><strong>${j.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${C.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(r.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Usuários Auditados</span><strong>${Number(r.unique_users||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Falhas de Impressão</span><strong>${Number(r.total_errors||0).toLocaleString("pt-BR")}</strong></div>
    </div>
    <div style="font-size:9.5px;color:#526058;background:#F6F9F7;border:1px solid #DCE5DF;border-radius:6px;padding:6px 9px;">
      <strong>Como ler:</strong> <em>Real (SNMP)</em> mede a diferença do contador físico da impressora no período (inclui xerox/cópias e estações ainda sem agente); <em>Auditado (Agentes)</em> soma as impressões rastreadas por usuário nos PCs com Pulso RMM (Event ID 307).
    </div>
  </section>

  <section class="block">
    <h2>1. Quantidade de Impressões por Unidade (${u.length})</h2>
    <table>
      <thead><tr><th>Unidade</th><th>Bairro</th><th class="num">Ativos</th><th class="num">% Total</th><th class="num">Agentes</th><th class="num">Real (SNMP)</th></tr></thead>
      <tbody>${Y||'<tr><td colspan="6">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(r.by_printer||[]).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trab.</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th><th class="num">Contador Vida</th></tr></thead>
      <tbody>${ye||'<tr><td colspan="8">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(r.by_user||[]).length})</h2>
    <table>
      <thead><tr><th>Usuário</th><th>Estações Utilizadas</th><th class="num">Trabalhos</th><th class="num">Falhas</th><th class="num">Páginas</th></tr></thead>
      <tbody>${ee||'<tr><td colspan="5">Nenhuma impressão por usuário auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos/conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`}const Ja=b.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Xa=b.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,es=b.div`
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
`,er=b.div`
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
`,ae=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:r})=>t?r.colors.brandPrimary:r.colors.borderStrong};
  background: ${({$primary:t,theme:r})=>t?r.colors.brandPrimary:r.colors.bgSurface};
  color: ${({$primary:t,theme:r})=>t?"#FFFFFF":r.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:r})=>t?r.colors.brandPrimaryHover:r.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,aa=b.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,Es=b.table`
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
`,tr=b.div`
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
`,ra=b.span`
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
`,sr=b.div`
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
`,ar=fs`
  0% { background-position: -220px 0; }
  100% { background-position: 220px 0; }
`,re=b.span`
  display: inline-block;
  width: ${({$w:t})=>t||"56px"};
  height: ${({$h:t})=>t||"22px"};
  border-radius: 5px;
  background: linear-gradient(90deg, #e7ebe8 25%, #f3f5f3 50%, #e7ebe8 75%);
  background-size: 440px 100%;
  animation: ${ar} 1.3s ease-in-out infinite;
`,rr=b.div`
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
`,Is=b.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,Fs=b.div`
  width: min(640px, 96vw);
  max-height: 88vh;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .m-head {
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
    padding: 16px 18px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .m-foot {
    padding: 12px 18px;
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
`,Ps=b.div`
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
`,Tt=b.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ie=b.button`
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
`;function Fe({active:t,dir:r}){const u=t&&r==="asc"?"#2D6A4F":"currentColor",j=t&&r==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:u,opacity:t&&r==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:j,opacity:t&&r==="desc"?1:.28})]})}const nr=fs`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,or=fs`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,ir=fs`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`,Rs=b.span`
  width: 13px;
  height: 13px;
  border-radius: 999px;
  border: 2px solid ${({$dark:t})=>t?"rgba(45, 106, 79, 0.22)":"rgba(255, 255, 255, 0.35)"};
  border-top-color: ${({$dark:t})=>t?"#2D6A4F":"#FFFFFF"};
  display: inline-block;
  flex-shrink: 0;
  animation: ${nr} 0.72s linear infinite;
`,lr=b.div`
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
    animation: ${or} 1.35s ease-in-out infinite;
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
    animation: ${ir} 1.4s linear infinite;
  }
`;function na(t){const u=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!u)return null;const j=[u[1],u[2],u[3],u[4]].map(Number);return j.some(C=>!Number.isInteger(C)||C<0||C>255)?null:((j[0]*256+j[1])*256+j[2])*256+j[3]}function oa(t){if(t!=null&&t.maintenance_mode)return 0;const r=t==null?void 0:t.health_status;return r==="OFFLINE"?4:r==="CRITICAL"?3:r==="WARNING"?2:r==="ONLINE"||r==="NORMAL"?1:0}const ia={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:300,toner_warn_pct:15,toner_crit_pct:5,is_color_printer_mode:"AUTO",cost_per_page_mono:"",cost_per_page_color:"",monthly_franchise_pages:"",monthly_fixed_cost:"",sync_approved_printer:!0};function la({token:t,units:r=[],currentUser:u,scope:j="ALL",networkSyncNonce:C=0,latestDiscoveryEvent:Y=null,onOpenUnitInMap:ye,onOpenMachineInMap:ee}){var ce,qe,X,pe,ut,mt,Qt,ps,us,Yt;const O=j==="PRINTERS",F=j==="NETWORK",[Ne,lt]=i.useState([]),[g,De]=i.useState(null),[oe,fe]=i.useState({}),[Oe,vt]=i.useState(!0),[W,rs]=i.useState(""),[$e,ns]=i.useState("ALL"),[Xe,jt]=i.useState("ALL"),[R,Qe]=i.useState("ALL"),[x,_t]=i.useState({key:"name",dir:"asc"}),[K,ze]=i.useState(null),[P,Z]=i.useState(null),[xe,M]=i.useState(!1),[w,te]=i.useState(null),[d,T]=i.useState(ia),[ve,dt]=i.useState(!1),[Se,Me]=i.useState(""),[ie,Be]=i.useState(!1),[$,le]=i.useState(""),[L,Ht]=i.useState("AUTO"),[et,Wt]=i.useState(""),[Ye,os]=i.useState(!1),[ge,tt]=i.useState(!1),[se,je]=i.useState(0),[Re,Ze]=i.useState(null),[st,yt]=i.useState([]),[k,vs]=i.useState(null),[Nt,Je]=i.useState(null),[is,St]=i.useState(!1),[qt,Gt]=i.useState(""),[de,ls]=i.useState(null),[V,at]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[wt,Kt]=i.useState(!1),[Ue,ct]=i.useState(null),Lt=(u==null?void 0:u.role)==="TECH_N1"||(u==null?void 0:u.role)==="ADMIN_N2",ds=(u==null?void 0:u.role)==="ADMIN_N2",ke=i.useCallback(async()=>{if(t)try{const a=await Le.getNetworkDevices(t);lt(a.devices||[]),De(a.summary||null),fe(a.unit_probes||{})}catch(a){Z({err:!0,text:a.message||"Erro ao carregar ativos de rede."})}finally{vt(!1)}},[t]);i.useEffect(()=>{ke()},[ke,C]),i.useEffect(()=>{!Y||!ie||Number(Y.unit_id)===Number($)&&(yt(Y.discovered||[]),tt(!1),je(0),Ze(null),Je({err:!1,text:`Varredura concluída pela sonda ${Y.probe_hostname}: ${(Y.discovered||[]).length} ativo(s) encontrado(s).`}))},[Y,ie,$]),i.useEffect(()=>{if(!ge||!ie){je(0);return}const a=Date.now(),c=setInterval(()=>{const v=Math.floor((Date.now()-a)/1e3);je(v),(v===25||v===45)&&$&&Le.getDiscoveredNetworkDevices(t,$).then(p=>{Array.isArray(p==null?void 0:p.discovered)&&yt(p.discovered)}).catch(()=>{}),v>=60&&(tt(!1),Ze(null),Je({err:!0,text:"A varredura está demorando mais que o esperado. Verifique se a sonda está online ou tente novamente."}))},1e3);return()=>clearInterval(c)},[ge,ie,$,t]);const He=i.useMemo(()=>Ve(r,a=>a.name),[r]),pt=i.useMemo(()=>{const a=He.find(c=>Number(c.id)===Number(d.unit_id));return Ve((a==null?void 0:a.sectors)||[],c=>c.name)},[He,d.unit_id]);i.useEffect(()=>{jt("ALL"),ze(null)},[j]);const rt=i.useMemo(()=>O?Ne.filter(a=>a.device_type==="PRINTER"):F?Ne.filter(a=>a.device_type!=="PRINTER"):Ne,[Ne,O,F]),E=i.useMemo(()=>{var I;let a=0,c=0,v=0,p=0,_=0;const ue={PRINTER:0,SWITCH:0,ROUTER:0,ACCESS_POINT:0,UPS:0,OTHER:0};for(const z of rt){const me=ue[z.device_type]!==void 0?z.device_type:"OTHER";if(ue[me]+=1,z.device_type==="PRINTER"){const _e=(I=z.metrics)==null?void 0:I.min_toner_pct;_e!=null&&Number(_e)<=Number(z.toner_warn_pct??15)&&(_+=1)}z.maintenance_mode||(z.health_status==="ONLINE"||z.health_status==="NORMAL"?a+=1:z.health_status==="WARNING"?c+=1:z.health_status==="CRITICAL"?v+=1:z.health_status==="OFFLINE"&&(p+=1))}return{total:rt.length,online:a,warning:c,critical:v,offline:p,lowTonerCount:_,byType:ue}},[rt]),J=(a,c="asc")=>{_t(v=>v.key===a?{key:a,dir:v.dir==="asc"?"desc":"asc"}:{key:a,dir:c})},$t=i.useMemo(()=>{const a=W.trim().toLowerCase(),c=rt.filter(p=>{if($e!=="ALL"&&Number(p.unit_id)!==Number($e)||Xe!=="ALL"&&p.device_type!==Xe)return!1;if(R!=="ALL"){if(R==="ATTENTION"){if(p.health_status!=="WARNING"&&p.health_status!=="CRITICAL")return!1}else if(p.health_status!==R)return!1}return a?String(p.name||"").toLowerCase().includes(a)||String(p.ip_address||"").toLowerCase().includes(a)||String(p.hostname||"").toLowerCase().includes(a)||String(p.mac_address||"").toLowerCase().includes(a)||String(p.vendor||"").toLowerCase().includes(a)||String(p.model||"").toLowerCase().includes(a)||String(p.unit_name||"").toLowerCase().includes(a)||String(p.sector_name||"").toLowerCase().includes(a):!0}),v=x.dir==="asc"?1:-1;return[...c].sort((p,_)=>{var ue,I,z,me,_e,ot;switch(x.key){case"unit":return(G(p.unit_name||"",_.unit_name||"")||G(p.sector_name||"",_.sector_name||"")||G(p.name||"",_.name||""))*v;case"ip":{const H=na(p.ip_address),q=na(_.ip_address);return H===null&&q===null?G(p.ip_address||p.hostname||"",_.ip_address||_.hostname||"")*v:H===null?1:q===null?-1:H!==q?(H-q)*v:G(p.name||"",_.name||"")}case"metric":{if(p.device_type==="PRINTER"&&_.device_type==="PRINTER"){const ht=(ue=p.metrics)==null?void 0:ue.min_toner_pct,Ct=(I=_.metrics)==null?void 0:I.min_toner_pct,Et=ht!=null&&Number.isFinite(Number(ht))?Number(ht):null,It=Ct!=null&&Number.isFinite(Number(Ct))?Number(Ct):null;if(Et===null&&It===null)return G(p.name||"",_.name||"");if(Et===null)return 1;if(It===null)return-1;if(Et!==It)return(Et-It)*v}const H=(z=p.metrics)==null?void 0:z.ports_up,q=(me=_.metrics)==null?void 0:me.ports_up,he=H!=null&&Number.isFinite(Number(H))?Number(H):null,B=q!=null&&Number.isFinite(Number(q))?Number(q):null;return he===null&&B===null?G(p.name||"",_.name||""):he===null?1:B===null?-1:(he-B)*v}case"latency":{const H=p.last_latency_ms??((_e=p.metrics)==null?void 0:_e.latency_ms),q=_.last_latency_ms??((ot=_.metrics)==null?void 0:ot.latency_ms),he=H!=null&&Number.isFinite(Number(H))?Number(H):null,B=q!=null&&Number.isFinite(Number(q))?Number(q):null;return he===null&&B===null?G(p.name||"",_.name||""):he===null?1:B===null?-1:(he-B)*v}case"status":{const H=oa(p),q=oa(_);if(H!==q)return(H-q)*v;const he=p.last_seen_at?Date.parse(p.last_seen_at):null,B=_.last_seen_at?Date.parse(_.last_seen_at):null;return he!==null&&B!==null&&he!==B?(B-he)*v:G(p.name||"",_.name||"")}case"name":default:return G(p.name||p.ip_address||"",_.name||_.ip_address||"")*v}})},[rt,W,$e,Xe,R,x]),Vt=(a=null)=>{var p;const c=(a==null?void 0:a.unit_id)||($e!=="ALL"?Number($e):((p=r[0])==null?void 0:p.id)||""),v=(a==null?void 0:a.device_type)||(F?"SWITCH":"PRINTER");te(null),Me(""),T({...ia,unit_id:String(c),sector_id:"",name:(a==null?void 0:a.name)||"",device_type:v,poll_interval_sec:v==="PRINTER"?300:60,ip_address:(a==null?void 0:a.ip_address)||"",hostname:(a==null?void 0:a.hostname)||"",vendor:(a==null?void 0:a.vendor)||"",model:(a==null?void 0:a.model)||"",mac_address:(a==null?void 0:a.mac_address)||"",snmp_community:"public"}),M(!0)},js=a=>{te(a),Me(""),T({unit_id:String(a.unit_id),sector_id:a.sector_id?String(a.sector_id):"",name:a.name||"",device_type:a.device_type||"PRINTER",ip_address:a.ip_address||"",hostname:a.hostname||"",vendor:a.vendor||"",model:a.model||"",mac_address:a.mac_address||"",check_mode:a.check_mode||"AUTO",snmp_enabled:!!a.snmp_enabled,snmp_version:a.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(a.poll_interval_sec||60),toner_warn_pct:Number(a.toner_warn_pct??15),toner_crit_pct:Number(a.toner_crit_pct??5),is_color_printer_mode:a.is_color_printer_mode||"AUTO",cost_per_page_mono:a.cost_per_page_mono!==null&&a.cost_per_page_mono!==void 0?String(a.cost_per_page_mono):"",cost_per_page_color:a.cost_per_page_color!==null&&a.cost_per_page_color!==void 0?String(a.cost_per_page_color):"",monthly_franchise_pages:a.monthly_franchise_pages!==null&&a.monthly_franchise_pages!==void 0?String(a.monthly_franchise_pages):"",monthly_fixed_cost:a.monthly_fixed_cost!==null&&a.monthly_fixed_cost!==void 0?String(a.monthly_fixed_cost):"",sync_approved_printer:!!a.sync_approved_printer}),M(!0)},We=async a=>{a.preventDefault();const c=d.ip_address.trim(),v=d.hostname.trim();if(!c&&!v){Me("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}dt(!0),Me("");try{const p={unit_id:Number(d.unit_id),sector_id:d.sector_id?Number(d.sector_id):null,name:d.name.trim(),device_type:d.device_type,ip_address:c||null,hostname:v||null,vendor:d.vendor.trim()||null,model:d.model.trim()||null,mac_address:d.mac_address.trim()||null,check_mode:d.check_mode,snmp_enabled:d.snmp_enabled,snmp_version:d.snmp_version,poll_interval_sec:Number(d.poll_interval_sec||(d.device_type==="PRINTER"?300:60)),toner_warn_pct:Number(d.toner_warn_pct||15),toner_crit_pct:Number(d.toner_crit_pct||5),sync_approved_printer:d.sync_approved_printer};d.device_type==="PRINTER"&&(p.is_color_printer=d.is_color_printer_mode==="COLOR"?1:d.is_color_printer_mode==="MONO"?0:null,p.cost_per_page_mono=String(d.cost_per_page_mono??"").trim()===""?null:Number(String(d.cost_per_page_mono).replace(",",".")),p.cost_per_page_color=String(d.cost_per_page_color??"").trim()===""?null:Number(String(d.cost_per_page_color).replace(",",".")),p.monthly_franchise_pages=String(d.monthly_franchise_pages??"").trim()===""?null:Number(d.monthly_franchise_pages),p.monthly_fixed_cost=String(d.monthly_fixed_cost??"").trim()===""?null:Number(String(d.monthly_fixed_cost).replace(",","."))),d.snmp_community.trim()&&(p.snmp_community=d.snmp_community.trim()),w?(await Le.updateNetworkDevice(t,w.id,p),Z({err:!1,text:`Ativo "${p.name}" atualizado com sucesso.`})):(await Le.createNetworkDevice(t,p),Z({err:!1,text:`Ativo "${p.name}" cadastrado e agendado para 1ª sondagem imediata.`})),M(!1),await ke()}catch(p){Me(p.message||"Falha ao salvar ativo de rede.")}finally{dt(!1)}},nt=i.useCallback(async a=>{if(a){os(!0);try{const c=await Le.getDiscoveredNetworkDevices(t,a);yt(c.discovered||[]),vs(c.probe||null)}catch(c){Je({err:!0,text:c.message})}finally{os(!1)}}},[t]),kt=()=>{var c;const a=String($e!=="ALL"?$e:((c=r[0])==null?void 0:c.id)||"");le(a),Ht("AUTO"),Wt(""),Je(null),tt(!1),je(0),Ze(null),Be(!0),a&&nt(a)},At=async()=>{var a,c;if($){tt(!0),je(0),Ze(null),Je(null);try{const v=await Le.triggerUnitNetworkDiscovery(t,$,{subnet_cidr:et.trim()||null,probe_machine_id:L!=="AUTO"?Number(L):null});Ze(v.probe_machine||(k==null?void 0:k.elected_machine)||null),Je({err:!1,text:`Descoberta enviada para a sonda ${((a=v.probe_machine)==null?void 0:a.hostname)||""} (${((c=v.probe_machine)==null?void 0:c.ip_address)||"LAN"}). Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(v){tt(!1),je(0),Ze(null),Je({err:!0,text:v.message})}}},Ae=i.useCallback(async a=>{var c,v,p;if(a){ct(null);try{const _=await Le.getUnitProbeSettings(t,a);ls(_),at({probe_mode:((c=_.settings)==null?void 0:c.probe_mode)||"AUTO",preferred_machine_id:(v=_.settings)!=null&&v.preferred_machine_id?String(_.settings.preferred_machine_id):"",subnet_cidr:((p=_.settings)==null?void 0:p.subnet_cidr)||"",default_snmp_community:""})}catch(_){ct({err:!0,text:_.message})}}},[t]),Q=()=>{var c;const a=String($e!=="ALL"?$e:((c=r[0])==null?void 0:c.id)||"");Gt(a),St(!0),a&&Ae(a)},Ce=async a=>{if(a.preventDefault(),!!qt){Kt(!0),ct(null);try{const c={probe_mode:V.probe_mode,preferred_machine_id:V.preferred_machine_id?Number(V.preferred_machine_id):null,subnet_cidr:V.subnet_cidr.trim()||null};V.default_snmp_community.trim()&&(c.default_snmp_community=V.default_snmp_community.trim());const v=await Le.updateUnitProbeSettings(t,qt,c);ls(v),ct({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await ke()}catch(c){ct({err:!0,text:c.message})}finally{Kt(!1)}}},_s=async(a,c)=>{var v;a.stopPropagation();try{const p=await Le.probeNetworkDeviceNow(t,c);Z({err:!1,text:`Sondagem imediata agendada na sonda ${((v=p.probe_machine)==null?void 0:v.hostname)||"da unidade"}.`})}catch(p){Z({err:!0,text:p.message})}},cs=a=>{const c=a.metrics||{};if(a.device_type==="PRINTER"){const v=Number(a.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[a.queue_count," na fila"]}):null,p=Number(a.audited_pages_today||0)===0&&Number(a.snmp_pages_today||0)>0?`${a.snmp_pages_today} página(s) registradas hoje via sonda SNMP (sem agente nas estações do setor)`:Number(a.snmp_pages_today||0)>Number(a.audited_pages_today||0)?`${a.snmp_pages_today} via SNMP (${a.audited_pages_today} auditada(s) por usuário)`:void 0,_=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[c.page_count?`${Number(c.page_count).toLocaleString("pt-BR")} págs`:"",c.page_count&&Number(a.pages_today||0)>0?" · ":"",Number(a.pages_today||0)>0?e.jsxs("span",{title:p,children:[a.pages_today," hoje"]}):"",a.is_color_printer&&e.jsx("span",{title:"Impressora colorida (CMYK)",style:{display:"inline-block",marginLeft:5,padding:"0 4px",borderRadius:3,background:"rgba(37, 99, 235, 0.1)",color:"#1D4ED8",fontSize:"0.59rem",fontWeight:700},children:"Color"}),v]});if(c.min_toner_pct!==null&&c.min_toner_pct!==void 0){const I=Number(c.min_toner_pct),z=I<=Number(a.toner_crit_pct??5)?"#C81E1E":I<=Number(a.toner_warn_pct??15)?"#D97706":"#1F7A54",me=a.toner_days_remaining!==null&&a.toner_days_remaining!==void 0?Number(a.toner_days_remaining):null;return e.jsxs("div",{children:[e.jsxs(sr,{$color:z,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${I}%`}})}),e.jsxs("span",{className:"txt",children:[I,"%"]}),me!==null&&me>0&&e.jsxs("span",{title:`Estimativa de autonomia com base no consumo médio diário (~${me} dia(s))`,style:{fontSize:"0.64rem",fontWeight:700,color:me<=3?"#C81E1E":me<=7?"#B45309":"#64748B",fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:["· ~",me,"d"]})]}),_]})}const ue=Array.isArray(c.toners)&&c.toners.some(I=>String((I==null?void 0:I.status)||"").toUpperCase()==="OK"||!!(I!=null&&I.label));return e.jsxs("div",{children:[e.jsx("span",{style:{color:ue?"#1F7A54":"#64748B",fontSize:"0.73rem",fontWeight:ue?600:400},children:ue?"Toner OK":c.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(c.page_count||0)>0||Number(a.pages_today||0)>0||Number(a.queue_count||0)>0)&&_]})}return a.device_type==="SWITCH"||a.device_type==="ROUTER"||a.device_type==="ACCESS_POINT"?c.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[c.ports_up??0,"/",c.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):a.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:c.on_battery?"#C81E1E":"#166534"},children:c.on_battery?"Em bateria":"Rede elétrica"}),c.battery_pct!==null&&c.battery_pct!==void 0?` · ${c.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(c.open_ports)&&c.open_ports.length>0?`Portas ${c.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Ja,{"data-network-devices-view":"true",children:[e.jsxs(Xa,{children:[e.jsxs(es,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",O?"Impressoras monitoradas":F?"Ativos de rede":"Ativos monitorados"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(re,{$w:"48px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(re,{$w:"126px",$h:"11px"})})]}):O?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:E.total}),e.jsx("span",{className:"k-sub",children:E.lowTonerCount>0?`${E.lowTonerCount} com toner baixo`:"Todas com suprimento OK"})]}):F?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:E.total}),e.jsxs("span",{className:"k-sub",children:[E.byType.SWITCH+E.byType.ROUTER+E.byType.ACCESS_POINT," ","rede · ",E.byType.UPS," nobreak",E.byType.OTHER>0?` · ${E.byType.OTHER} outro(s)`:""]})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(g==null?void 0:g.total)??Ne.length}),e.jsxs("span",{className:"k-sub",children:[((ce=g==null?void 0:g.by_type)==null?void 0:ce.PRINTER)||0," imp ·"," ",(((qe=g==null?void 0:g.by_type)==null?void 0:qe.SWITCH)||0)+(((X=g==null?void 0:g.by_type)==null?void 0:X.ROUTER)||0)+(((pe=g==null?void 0:g.by_type)==null?void 0:pe.ACCESS_POINT)||0)," ","rede · ",((ut=g==null?void 0:g.by_type)==null?void 0:ut.UPS)||0," nobreak",Number(((mt=g==null?void 0:g.by_type)==null?void 0:mt.OTHER)||0)>0?` · ${g.by_type.OTHER} outro(s)`:""]})]})]}),e.jsxs(es,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(re,{$w:"44px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(re,{$w:"104px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:j==="ALL"?(g==null?void 0:g.online)??E.online:E.online}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]})]}),e.jsxs(es,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",F?"Alertas ativos":"Alertas / Toner"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(re,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(re,{$w:"120px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:j==="ALL"?(g==null?void 0:g.open_alerts)??E.warning+E.critical:E.warning+E.critical}),e.jsxs("span",{className:"k-sub",children:[E.warning+E.critical," ",O?"impressora(s)":"ativo(s)"," em atenção/crítico"]})]})]}),e.jsxs(es,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(re,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(re,{$w:"116px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:j==="ALL"?(g==null?void 0:g.offline)??E.offline:E.offline}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]})]}),e.jsxs(es,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(re,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(re,{$w:"92px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(g==null?void 0:g.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",r.length," unidade(s)"]})]})]})]}),P&&e.jsx(Tt,{$err:P.err,children:P.text}),e.jsxs(er,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(bs,{size:14})}),e.jsx("input",{type:"text","aria-label":O?"Buscar impressora por nome, IP, hostname, modelo ou unidade":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:O?"Buscar impressora por nome, IP, modelo, MAC ou setor...":"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:W,onChange:a=>rs(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:$e,onChange:a=>ns(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",He.length,")"]}),He.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]}),!O&&e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:Xe,onChange:a=>jt(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Ve(Object.entries(Rt).filter(([a])=>!F||a!=="PRINTER"),([,a])=>a.label).map(([a,c])=>e.jsx("option",{value:a,children:c.label},a))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:R,onChange:a=>Qe(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(ae,{type:"button",onClick:ke,title:"Atualizar lista",children:[e.jsx(qs,{size:14})," Atualizar"]}),Lt&&e.jsxs(ae,{type:"button",onClick:kt,"data-netdev-action":"discover",children:[e.jsx(Ls,{size:14})," Descobrir na LAN"]}),ds&&e.jsxs(ae,{type:"button",onClick:Q,"data-netdev-action":"probes",children:[e.jsx(Ta,{size:14})," Sondas"]}),Lt&&e.jsxs(ae,{type:"button",$primary:!0,onClick:()=>Vt(),"data-netdev-action":"create",children:[e.jsx($s,{size:14})," ",O?"Cadastrar impressora":"Cadastrar ativo"]})]})]}),e.jsx(aa,{children:Oe?e.jsxs(Es,{"aria-busy":"true","aria-label":"Carregando ativos de rede",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":x.key==="name"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="name",onClick:()=>J("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Fe,{active:x.key==="name",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="unit"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="unit",onClick:()=>J("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Fe,{active:x.key==="unit",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="ip"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="ip",onClick:()=>J("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Fe,{active:x.key==="ip",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="metric"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="metric",onClick:()=>J("metric","asc"),title:O?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Fe,{active:x.key==="metric",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="latency"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="latency",onClick:()=>J("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Fe,{active:x.key==="latency",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="status"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="status",onClick:()=>J("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Fe,{active:x.key==="status",dir:x.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:[1,2,3,4].map(a=>e.jsxs("tr",{style:{cursor:"default"},children:[e.jsx("td",{children:e.jsx(re,{$w:"150px",$h:"16px"})}),e.jsx("td",{children:e.jsx(re,{$w:"118px",$h:"15px"})}),e.jsx("td",{children:e.jsx(re,{$w:"96px",$h:"15px"})}),e.jsx("td",{children:e.jsx(re,{$w:"84px",$h:"15px"})}),e.jsx("td",{children:e.jsx(re,{$w:"64px",$h:"15px"})}),e.jsx("td",{children:e.jsx(re,{$w:"58px",$h:"18px"})}),e.jsx("td",{style:{textAlign:"right"},children:e.jsx(re,{$w:"56px",$h:"22px"})})]},a))})]}):$t.length===0?e.jsxs(rr,{children:[e.jsx("h3",{children:O?"Nenhuma impressora encontrada neste filtro":"Nenhum ativo de rede cadastrado neste filtro"}),e.jsx("p",{children:O?"Use Descobrir na LAN para encontrar impressoras SNMP/IPP na rede da unidade ou cadastre manualmente pelo IP ou hostname.":"Use Descobrir na LAN para varrer automaticamente switches, roteadores, access points e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo hostname ou IP privado."}),Lt&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(ae,{type:"button",onClick:kt,children:[e.jsx(Ls,{size:14})," Descobrir na LAN"]}),e.jsxs(ae,{type:"button",$primary:!0,onClick:()=>Vt(),children:[e.jsx($s,{size:14})," ",O?"Cadastrar impressora":"Cadastrar ativo"]})]})]}):e.jsxs(Es,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":x.key==="name"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="name",onClick:()=>J("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Fe,{active:x.key==="name",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="unit"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="unit",onClick:()=>J("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Fe,{active:x.key==="unit",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="ip"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="ip",onClick:()=>J("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Fe,{active:x.key==="ip",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="metric"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="metric",onClick:()=>J("metric","asc"),title:O?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Fe,{active:x.key==="metric",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="latency"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="latency",onClick:()=>J("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Fe,{active:x.key==="latency",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="status"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:x.key==="status",onClick:()=>J("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Fe,{active:x.key==="status",dir:x.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:$t.map(a=>{const c=Rt[a.device_type]||Rt.OTHER,v=a.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Qs[a.health_status]||Qs.UNKNOWN,p=oe[a.unit_id];return e.jsxs("tr",{onClick:()=>ze(a.id),"data-netdev-row":a.id,children:[e.jsx("td",{children:e.jsxs(tr,{$tint:c.color,children:[e.jsx("span",{className:"ico-box",children:Da(a.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:a.name}),e.jsxs("div",{className:"meta",children:[c.short,a.vendor||a.model?` · ${[a.vendor,a.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:a.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(va,{size:11})," ",a.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:a.ip_address||a.hostname||"Aguardando DHCP"}),a.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:a.hostname&&a.ip_address?`${a.hostname}${a.mac_address?` · ${a.mac_address}`:""}`:a.mac_address||(a.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:cs(a)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:a.latency_ms!==null&&a.latency_ms!==void 0?`${a.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:p!=null&&p.elected_machine?`Sonda: ${p.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(ra,{$bg:v.bg,$fg:v.fg,$dot:v.dot,children:[e.jsx("span",{className:"dot"}),v.label]})}),e.jsx("td",{style:{textAlign:"right"},children:Lt&&e.jsxs(ae,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:_=>_s(_,a.id),children:[e.jsx(qs,{size:12})," Testar"]})})]},a.id)})})]})}),K&&e.jsx(Oa,{token:t,deviceId:K,currentUser:u,syncNonce:C,onClose:()=>ze(null),onEditDevice:a=>{ze(null),js(a)},onDeletedDevice:()=>{ze(null),ke()},onUpdatedDevice:()=>ke(),onOpenUnitInMap:ye,onOpenProbeMachine:ee}),xe&&e.jsx(Is,{onClick:()=>M(!1),children:e.jsxs(Fs,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:w?`Editar ativo: ${w.name}`:"Cadastrar ativo de rede"}),e.jsx(ae,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>M(!1),children:e.jsx(ne,{size:14})})]}),e.jsxs("form",{onSubmit:We,children:[e.jsxs("div",{className:"m-body",children:[Se&&e.jsx(Tt,{$err:!0,children:Se}),e.jsxs(Ps,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:d.unit_id,onChange:a=>T({...d,unit_id:a.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),He.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:d.sector_id,onChange:a=>T({...d,sector_id:a.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),pt.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:d.device_type,onChange:a=>{const c=a.target.value,v=Number(d.poll_interval_sec),p=!w&&(v===60||v===300||!v)?c==="PRINTER"?300:60:d.poll_interval_sec;T({...d,device_type:c,poll_interval_sec:p})},children:Ve(Object.entries(Rt),([,a])=>a.label).map(([a,c])=>e.jsx("option",{value:a,children:c.label},a))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:d.name,onChange:a=>T({...d,name:a.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:d.hostname,onChange:a=>T({...d,hostname:a.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",d.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!d.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:d.ip_address,onChange:a=>T({...d,ip_address:a.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:d.check_mode,onChange:a=>T({...d,check_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:d.mac_address,onChange:a=>T({...d,mac_address:a.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:d.vendor,onChange:a=>T({...d,vendor:a.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:d.model,onChange:a=>T({...d,model:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:w?"(deixe vazio para manter atual)":"public",value:d.snmp_community,onChange:a=>T({...d,snmp_community:a.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:d.poll_interval_sec,onChange:a=>T({...d,poll_interval_sec:a.target.value})})]}),d.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:d.toner_warn_pct,onChange:a=>T({...d,toner_warn_pct:a.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:d.toner_crit_pct,onChange:a=>T({...d,toner_crit_pct:a.target.value})})]}),e.jsxs("label",{children:["Tipo de Impressora (Cor)",e.jsxs("select",{value:d.is_color_printer_mode||"AUTO",onChange:a=>T({...d,is_color_printer_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (detecta CMYK)"}),e.jsx("option",{value:"MONO",children:"Monocromática (P&B)"}),e.jsx("option",{value:"COLOR",children:"Colorida (P&B + Cor)"})]})]}),e.jsxs("label",{children:["Franquia Mensal (págs, opcional)",e.jsx("input",{type:"number",min:0,max:1e7,placeholder:"Ex: 5000",value:d.monthly_franchise_pages,onChange:a=>T({...d,monthly_franchise_pages:a.target.value})})]}),e.jsxs("label",{children:["Custo por Página P&B (R$, opcional)",e.jsx("input",{type:"number",step:"0.0001",min:0,max:50,placeholder:"Ex: 0.08",value:d.cost_per_page_mono,onChange:a=>T({...d,cost_per_page_mono:a.target.value})})]}),e.jsxs("label",{children:["Custo por Página Colorida (R$, opcional)",e.jsx("input",{type:"number",step:"0.0001",min:0,max:100,placeholder:"Ex: 0.45",value:d.cost_per_page_color,onChange:a=>T({...d,cost_per_page_color:a.target.value})})]}),e.jsxs("label",{className:"full",children:["Custo Fixo Mensal / Locação (R$, opcional)",e.jsx("input",{type:"number",step:"0.01",min:0,max:1e5,placeholder:"Ex: 350.00",value:d.monthly_fixed_cost,onChange:a=>T({...d,monthly_fixed_cost:a.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:d.sync_approved_printer,onChange:a=>T({...d,sync_approved_printer:a.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ae,{type:"button",onClick:()=>M(!1),children:"Cancelar"}),e.jsx(ae,{type:"submit",$primary:!0,disabled:ve,children:ve?"Salvando...":w?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),ie&&e.jsx(Is,{onClick:()=>Be(!1),children:e.jsxs(Fs,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(ae,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Be(!1),children:e.jsx(ne,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Ps,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:$,onChange:a=>{le(a.target.value),Ht("AUTO"),nt(a.target.value)},children:He.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Computador Sonda (Sub-rede)",e.jsxs("select",{value:L,onChange:a=>Ht(a.target.value),children:[e.jsxs("option",{value:"AUTO",children:["Automático (",k!=null&&k.elected_machine?`${k.elected_machine.hostname} · ${k.elected_machine.ip_address||"LAN"}`:"Sonda eleita",")"]}),Ve(((k==null?void 0:k.candidates)||[]).filter(a=>String(a.health_status||"").toUpperCase()!=="OFFLINE"),a=>a.hostname).map(a=>{const c=String(a.ip_address||"").trim().split("."),v=c.length===4?` · sub-rede ${c[0]}.${c[1]}.${c[2]}.0/24`:"";return e.jsxs("option",{value:String(a.id),children:[a.hostname," (",a.ip_address||"sem IP",v,")"]},a.id)})]})]}),e.jsxs("label",{className:"full",children:["Sub-rede /24 (opcional — vazio usa a rede da sonda escolhida)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:et,onChange:a=>Wt(a.target.value)})]})]}),e.jsx("p",{style:{margin:"0",fontSize:"0.74rem",color:"#64748B",lineHeight:1.4},children:"No monitoramento contínuo após cadastrar o equipamento, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline quando há múltiplas redes na unidade."}),k&&e.jsx(Tt,{$err:!k.elected_machine,children:k.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",k.elected_machine.hostname," (",k.elected_machine.ip_address," · v",k.elected_machine.agent_version,")",!k.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(za,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),!ge&&Nt&&e.jsx(Tt,{$err:Nt.err,children:Nt.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B",display:"inline-flex",alignItems:"center",gap:6},children:Ye&&!ge?e.jsxs(e.Fragment,{children:[e.jsx(Rs,{$dark:!0,"aria-hidden":"true"}),"Carregando últimos equipamentos descobertos…"]}):ge?`Varrendo a rede local… (${se}s)`:`${st.length} equipamento(s) descoberto(s)`}),e.jsx(ae,{type:"button",$primary:!0,disabled:ge||!(k!=null&&k.elected_machine),onClick:At,children:ge?e.jsxs(e.Fragment,{children:[e.jsx(Rs,{"aria-hidden":"true"}),e.jsxs("span",{children:["Varrendo LAN… ",se,"s"]})]}):e.jsxs(e.Fragment,{children:[e.jsx(Ls,{size:14})," Iniciar varredura"]})})]}),ge&&e.jsxs(lr,{role:"status","aria-live":"polite",children:[e.jsx("div",{className:"scan-track","aria-hidden":"true",children:e.jsx("div",{className:"scan-bar"})}),e.jsxs("div",{className:"scan-top",children:[e.jsxs("span",{className:"scan-title",children:[e.jsx(Rs,{$dark:!0,"aria-hidden":"true"}),se<4?"Acionando sonda na rede local…":se<13?"Varrendo endereços IP, portas e SNMP…":"Consolidando modelos, fabricantes e endereços MAC…"]}),e.jsxs("span",{className:"scan-time",children:[se,"s"]})]}),e.jsxs("div",{className:"scan-sub",children:["Sonda: ",e.jsx("strong",{children:(Re==null?void 0:Re.hostname)||((Qt=k==null?void 0:k.elected_machine)==null?void 0:Qt.hostname)||"automática"}),Re!=null&&Re.ip_address||(ps=k==null?void 0:k.elected_machine)!=null&&ps.ip_address?` (${(Re==null?void 0:Re.ip_address)||((us=k==null?void 0:k.elected_machine)==null?void 0:us.ip_address)})`:"",et.trim()?` · Sub-rede ${et.trim()}`:"",". Costuma levar entre 10 e 25 segundos."]}),st.length===0&&e.jsxs("div",{className:"scan-skeletons","aria-hidden":"true",children:[e.jsx("div",{className:"skel-row"}),e.jsx("div",{className:"skel-row"}),e.jsx("div",{className:"skel-row"})]})]}),st.length>0&&e.jsx(aa,{style:{opacity:ge?.52:1,transition:"opacity 180ms ease"},children:e.jsxs(Es,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:st.map(a=>{const c=Rt[a.suggested_type]||Rt.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[a.ip_address,a.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:a.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:c.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.vendor,a.model||a.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(a.open_ports||[]).join(", ")||"—",a.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:a.already_monitored?e.jsxs(ra,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(ja,{size:11})," Monitorado"]}):e.jsxs(ae,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{Be(!1);const v=String(a.hostname_hint||"").trim(),p=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(v)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(v)?v:"";Vt({unit_id:Number($),device_type:a.suggested_type,ip_address:a.ip_address,hostname:p,mac_address:a.mac_address||"",vendor:a.vendor||"",model:a.model||"",name:a.hostname_hint||`${c.short} ${a.vendor||a.ip_address}`.trim()})},children:[e.jsx($s,{size:12})," Monitorar"]})})]},a.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(ae,{type:"button",onClick:()=>Be(!1),children:"Fechar"})})]})}),is&&e.jsx(Is,{onClick:()=>St(!1),children:e.jsxs(Fs,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(ae,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>St(!1),children:e.jsx(ne,{size:14})})]}),e.jsxs("form",{onSubmit:Ce,children:[e.jsxs("div",{className:"m-body",children:[Ue&&e.jsx(Tt,{$err:Ue.err,children:Ue.text}),e.jsxs(Ps,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:qt,onChange:a=>{Gt(a.target.value),Ae(a.target.value)},children:He.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:V.probe_mode,onChange:a=>at({...V,probe_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:V.preferred_machine_id,onChange:a=>at({...V,preferred_machine_id:a.target.value}),disabled:V.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),Ve((de==null?void 0:de.candidates)||[],a=>a.hostname).map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",a.ip_address," · ",a.health_status,")"]},a.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:V.subnet_cidr,onChange:a=>at({...V,subnet_cidr:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(Yt=de==null?void 0:de.settings)!=null&&Yt.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:V.default_snmp_community,onChange:a=>at({...V,default_snmp_community:a.target.value})})]})]}),de&&e.jsx(Tt,{$err:!de.elected_machine,children:de.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",de.elected_machine.hostname," (",de.elected_machine.ip_address,") · ",de.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ae,{type:"button",onClick:()=>St(!1),children:"Fechar"}),e.jsx(ae,{type:"submit",$primary:!0,disabled:wt,children:wt?"Salvando...":"Salvar configuração"})]})]})]})})]})}const dr=b.div`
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
`,cr=b.div`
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
`,Ke=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:r})=>t?r.colors.brandPrimary:r.colors.borderStrong};
  background: ${({$primary:t,theme:r})=>t?r.colors.brandPrimary:r.colors.bgSurface};
  color: ${({$primary:t,theme:r})=>t?"#FFFFFF":r.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:r})=>t?r.colors.brandPrimaryHover:r.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,_a=b.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,as=b.div`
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
`,pr=b.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,da=b.div`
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
`,ca=b.div`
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
`,Ts=b.button`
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
`,pa=b.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,ua=b.button`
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
    background: ${({$active:t,theme:r})=>t?r.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$active:t,theme:r})=>t?"#E7F2EC":r.colors.bgSurfaceSubtle};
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
`,ur=b.div`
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
`,mr=b(_a)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,hr=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$open:t,theme:r})=>t?r.colors.brandPrimary:r.colors.borderStrong};
  background: ${({$open:t})=>t?"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$open:t,theme:r})=>t?r.colors.brandPrimary:r.colors.textPrimary};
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
`,xr=b.div`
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
`,ma=b.div`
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
`,ts=b.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:r})=>t?r.colors.textPrimary:r.colors.textSecondary};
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
    background: ${({$active:t,theme:r})=>t?r.colors.brandPrimary:"transparent"};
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
    color: ${({$active:t,theme:r})=>t?r.colors.brandPrimary:r.colors.textSecondary};
  }
`,Ds=b.div`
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
`;const gr=b.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,br=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:r})=>t?r?"rgba(185, 28, 28, 0.45)":"rgba(45, 106, 79, 0.45)":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$warn:r})=>t?r?"rgba(185, 28, 28, 0.1)":"rgba(45, 106, 79, 0.1)":"#FFFFFF"};
  color: ${({$active:t,$warn:r,theme:u})=>t?r?"#B91C1C":u.colors.brandPrimary:u.colors.textSecondary};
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
`,fr=b.button`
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
`,Os=b.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,zs=b.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,Ms=b.table`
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
`,Pe=b.span`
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
`,vr=b.button`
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
`,jr=b.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,_r=b.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 5px;
  border: 1px solid ${({$open:t,theme:r})=>t?r.colors.brandPrimary:r.colors.borderSubtle};
  background: ${({$open:t,theme:r})=>t?r.colors.brandPrimarySubtle:r.colors.bgSurface};
  color: ${({$open:t,theme:r})=>t?r.colors.brandPrimary:r.colors.textSecondary};
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    border-color: ${({theme:t})=>t.colors.borderStrong};
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,yr=b.div`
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
`,Bs=b.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$danger:t,$accent:r,theme:u})=>t?u.colors.status.CRITICAL:r?u.colors.brandPrimary:u.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:t,theme:r})=>t?"rgba(200, 30, 30, 0.08)":r.colors.bgSurfaceSubtle};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,Nr=b.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$active:t,theme:r})=>t?r.colors.brandPrimary:r.colors.borderSubtle};
  background: ${({$active:t,theme:r})=>t?r.colors.brandPrimarySubtle:r.colors.bgSurface};
  color: ${({$active:t,theme:r})=>t?r.colors.brandPrimary:r.colors.textPrimary};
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
`,Sr=b.div`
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
`,wr=b.div`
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
`,ss=b(as).attrs({as:"button",type:"button"})`
  width: 100%;
  text-align: left;
  border-top: none;
  border-left: none;
  border-bottom: none;
  background: ${({$active:t,$color:r})=>t?`${r||"#2D6A4F"}12`:"transparent"};
  box-shadow: ${({$active:t,$color:r})=>t?`inset 0 -3px 0 ${r||"#2D6A4F"}`:"none"};
  cursor: pointer;
  transition: background 140ms ease, box-shadow 140ms ease;

  &:hover {
    background: ${({$active:t,$color:r,theme:u})=>t?`${r||"#2D6A4F"}1A`:u.colors.bgSurfaceSubtle};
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
`,Lr=b.div`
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
`,$r=b.div`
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
`,kr=b.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`,xs=b.span`
  font-weight: 700;
  color: ${({$critical:t})=>t?"#B91C1C":"#92400E"};
`,Ar=b.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  margin-top: 2px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$hasItems:r})=>t?"rgba(200, 30, 30, 0.5)":r?"rgba(200, 30, 30, 0.25)":"rgba(100, 116, 139, 0.2)"};
  background: ${({$active:t,$hasItems:r})=>t?"rgba(200, 30, 30, 0.14)":r?"rgba(200, 30, 30, 0.06)":"rgba(100, 116, 139, 0.06)"};
  color: ${({$hasItems:t})=>t?"#B91C1C":"#64748B"};
  font-size: 0.66rem;
  font-weight: 700;
  cursor: pointer;
  width: fit-content;
`,Dt=b.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:r,theme:u})=>t?u.colors.status.CRITICAL:r?u.colors.brandPrimary:u.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:t,theme:r})=>t?"rgba(200, 30, 30, 0.08)":r.colors.bgSurfaceHover};
    border-color: ${({$danger:t,theme:r})=>t?"rgba(200, 30, 30, 0.32)":r.colors.borderStrong};
    color: ${({$danger:t,theme:r})=>t?r.colors.status.CRITICAL:r.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,Ot=b.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Us=b.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Hs=b.div`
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
`,ha=b.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:r,theme:u})=>t?r?"rgba(180, 83, 9, 0.45)":u.colors.brandPrimary:u.colors.borderSubtle};
  background: ${({$active:t,$warn:r})=>t?r?"rgba(180, 83, 9, 0.11)":"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$active:t,$warn:r,theme:u})=>t?r?"#B45309":u.colors.brandPrimary:u.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({$warn:t,theme:r})=>t?"#B45309":r.colors.brandPrimary};
    color: ${({$warn:t,theme:r})=>t?"#B45309":r.colors.brandPrimary};
  }
`;function Cr(t,r){if(!r||r==="ALL")return!0;const u=ft(t);if(r==="UNKNOWN")return u<=0;const j=Number(r);return!Number.isFinite(j)||j<=0?!0:u===j}function Er(t,r){if(!r||r==="ALL")return!0;const u=String((t==null?void 0:t.disk_type)||"").toLowerCase();return r==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(u):r==="NVME"?u.includes("nvme"):r==="SSD"?u.includes("ssd")||u.includes("nvme"):!0}function Ir(t,r){if(!r||r==="ALL")return!0;const u=String((t==null?void 0:t.os_version)||"").toLowerCase();return r==="WIN11"?/windows\s*11/.test(u):r==="WIN10"?/windows\s*10/.test(u):r==="SERVER"?/server/.test(u):r==="OTHER"?!/windows\s*11/.test(u)&&!/windows\s*10/.test(u)&&!/server/.test(u):!0}const we={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},Ws={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",ram_gb:"Memória RAM",disk_total_gb:"Disco total",disk_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},Gs=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|chassis|sku|invalid|n\/a|-+|0+|system manufacturer)$/i;function Fr(t,r,u){const j=[t,r];for(const Y of j){const ye=y(String(Y||"")).trim();if(ye&&!Gs.test(ye))return ye}const C=y(String(u||"")).trim();return C&&!Gs.test(C)?C:"Modelo não informado"}function Pr(t){const r=Ut(t);if(!r.hasValidLastSeen||r.offlineSeconds===null)return"Sem comunicação registrada";const u=r.offlineSeconds;if(u<60)return"Desligado agora";const j=Math.floor(u/60);if(j<60)return`Desligado há ${j}m`;const C=Math.floor(j/60);if(C<24)return`Desligado há ${C}h`;const Y=Math.floor(C/24);return`Sem comunicação há ${Y} ${Y===1?"dia":"dias"}`}function xa(t){const u=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!u)return null;const j=[u[1],u[2],u[3],u[4]].map(Number);return j.some(C=>!Number.isInteger(C)||C<0||C>255)?null:((j[0]*256+j[1])*256+j[2])*256+j[3]}function ga(t){if(!(t!=null&&t.last_seen_at))return null;const r=Date.parse(t.last_seen_at);return Number.isFinite(r)?r:null}function ba(t){const r=t==null?void 0:t.health_status;if(r==="CRITICAL")return{rank:4,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(r==="WARNING")return{rank:3,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(r==="OFFLINE"){const j=Ut(t).offlineSeconds;return{rank:2,detail:j===null?Number.MAX_SAFE_INTEGER:j}}return{rank:1,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))}}const zt=b.button`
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
  color: ${({$active:t,theme:r})=>t?r.colors.brandPrimary:r.colors.textMuted};
  cursor: pointer;
  white-space: nowrap;
  transition: color 120ms ease;

  &:hover {
    color: ${({$active:t,theme:r})=>t?r.colors.brandPrimary:r.colors.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
    border-radius: 3px;
  }

  svg {
    flex-shrink: 0;
  }
`;function Mt({active:t,dir:r}){const u=t&&r==="asc"?"#2D6A4F":"currentColor",j=t&&r==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:u,opacity:t&&r==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:j,opacity:t&&r==="desc"?1:.28})]})}function Rr(t){const r={cpu:!1,ram:!1,disk:!1,extraLabel:null},u=t==null?void 0:t.health_status;if(u!=="WARNING"&&u!=="CRITICAL")return r;const j=Number((t==null?void 0:t.cpu_usage_pct)||0),C=Number((t==null?void 0:t.ram_usage_pct)||0),Y=Number((t==null?void 0:t.disk_usage_pct)||0),ye=Number((t==null?void 0:t.cpu_temp_c)||0),ee=String((t==null?void 0:t.health_reason)||"").trim();if(j>=80&&(r.cpu=!0),C>=80&&(r.ram=!0),Y>=80&&(r.disk=!0),/cpu|processador/i.test(ee)&&(r.cpu=!0),/ram|mem[oó]ria/i.test(ee)&&(r.ram=!0),/disco|disk|armazen/i.test(ee)&&(r.disk=!0),ye>=75||/temp/i.test(ee)?r.extraLabel=ye>0?`Temp ${Math.round(ye)}°C`:"Temp":/spooler/i.test(ee)&&(r.extraLabel="Spooler"),!r.cpu&&!r.ram&&!r.disk&&!r.extraLabel){const O=Math.max(j,C,Y);O>0?Y===O?r.disk=!0:C===O?r.ram=!0:r.cpu=!0:ee&&!/normal/i.test(ee)&&(r.extraLabel=ee.length>22?`${ee.slice(0,21)}…`:ee)}return r}const Tr=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function Bt(t,r){if(r==null||r==="")return"—";const u=String(t||"").toLowerCase();if(u==="ram_total_mb"){const j=Number(r);if(Number.isFinite(j)&&j>0){const C=ft({ram_total_mb:j});return C?`${C} GB (${j} MB)`:`${j} MB`}}if(u==="ram_total_gb"||u==="disk_total_gb"){const j=Number(r);if(Number.isFinite(j)&&j>0)return`${j} GB`}return String(r)}function fa(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function it(t){let r=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function gs(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function zr({token:t,units:r=[],allMachines:u=[],networkDevices:j=[],networkSyncNonce:C=0,softwareSyncNonce:Y=0,hardwareSyncNonce:ye=0,initialTab:ee=null,onConsumeInitialTab:O=null,filterRequest:F=null,onConsumeFilterRequest:Ne=null,unseenHardwareCount:lt=0,onMarkHardwareChangesSeen:g=null,latestDiscoveryEvent:De=null,currentUser:oe,latestAgentVersion:fe="2.10.0-native-exe",inspectedMachineId:Oe=null,onInspectMachine:vt=null,onOpenMachineInMap:W,onOpenUnitInMap:rs,onUpdateLocation:$e,onRevokeMachine:ns,onDeleteMachine:Xe,onRefreshFleet:jt}){var Ks,Vs;const[R,Qe]=i.useState("EQUIPMENT"),[x,_t]=i.useState(""),[K,ze]=i.useState("ALL"),[P,Z]=i.useState("ALL"),[xe,M]=i.useState("ALL"),[w,te]=i.useState("ALL"),[d,T]=i.useState("ALL"),[ve,dt]=i.useState("ALL"),[Se,Me]=i.useState("ALL"),[ie,Be]=i.useState("ALL"),[$,le]=i.useState("ALL"),[L,Ht]=i.useState({key:"hostname",dir:"asc"}),[et,Wt]=i.useState(!1),[Ye,os]=i.useState(()=>{try{const s=window.localStorage.getItem("pulso_inv_charts_open");return s===null?!0:s==="1"}catch{return!0}}),[ge,tt]=i.useState("CHARTS"),[se,je]=i.useState(null),[Re,Ze]=i.useState(""),[st,yt]=i.useState([]),[k,vs]=i.useState("HARDWARE"),[Nt,Je]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[is,St]=i.useState(0),[qt,Gt]=i.useState(!1),[de,ls]=i.useState(""),[V,at]=i.useState([]),[wt,Kt]=i.useState([]),[Ue,ct]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[Lt,ds]=i.useState(!1),[ke,He]=i.useState(""),[pt,rt]=i.useState("ALL"),[E,J]=i.useState("ALL"),[$t,Vt]=i.useState("ALPHA"),[js,We]=i.useState(null),[nt,kt]=i.useState("INSTALLED"),[At,Ae]=i.useState(""),[Q,Ce]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[_s,cs]=i.useState(null),[ce,qe]=i.useState({open:!1,machine:null,busy:!1,error:""}),[X,pe]=i.useState({open:!1,preset:"30D",startDate:"",endDate:"",unitId:"ALL",busy:!1,error:""}),ut=(oe==null?void 0:oe.role)==="ADMIN_N2",mt=(oe==null?void 0:oe.role)==="DEMO",Qt=ut||(oe==null?void 0:oe.role)==="TECH_N1",ps=i.useMemo(()=>j.filter(s=>s.device_type==="PRINTER").length,[j]),us=i.useMemo(()=>j.filter(s=>s.device_type!=="PRINTER").length,[j]),Yt=async()=>{if(t){Gt(!0);try{const s=await Le.getInventoryChanges(t,{category:k,limit:200});yt(s.changes||[]),s.counts&&Je(n=>({...n,...s.counts})),typeof s.latest_hardware_change_id=="number"&&St(s.latest_hardware_change_id)}catch{yt([])}finally{Gt(!1)}}};i.useEffect(()=>{Yt()},[t,k,ye]),i.useEffect(()=>{ee==="CHANGES"&&(Qe("CHANGES"),O==null||O())},[ee,O]),i.useEffect(()=>{F!=null&&F.nonce&&(Qe(F.tab||"EQUIPMENT"),_t(F.search||""),ze("ALL"),Z(F.unitId?String(F.unitId):"ALL"),M("ALL"),te(F.status||"ALL"),T(F.chassis||"ALL"),dt(F.ram||"ALL"),Me(F.diskType||"ALL"),Be(F.os||"ALL"),le("ALL"),(F.ram||F.diskType||F.os||F.chassis)&&Wt(!0),Ne==null||Ne())},[F,Ne]),i.useEffect(()=>{try{window.localStorage.setItem("pulso_inv_charts_open",Ye?"1":"0")}catch{}},[Ye]),i.useEffect(()=>{if(!se)return;const s=()=>je(null),n=o=>{o.key==="Escape"&&je(null)};return window.addEventListener("click",s),window.addEventListener("scroll",s,!0),window.addEventListener("resize",s),window.addEventListener("keydown",n),()=>{window.removeEventListener("click",s),window.removeEventListener("scroll",s,!0),window.removeEventListener("resize",s),window.removeEventListener("keydown",n)}},[se]),i.useEffect(()=>{R==="CHANGES"&&g&&g(is)},[R,is,g]);const a=async()=>{if(t){ds(!0);try{const s=await Le.getFleetSoftware(t,{unitId:pt!=="ALL"?pt:null,scope:E!=="ALL"?E:null});at(Array.isArray(s==null?void 0:s.catalog)?s.catalog:[]),Kt(Array.isArray(s==null?void 0:s.inventoried_machines_list)?s.inventoried_machines_list:[]),s!=null&&s.summary&&ct(s.summary)}catch{at([]),Kt([])}finally{ds(!1)}}};i.useEffect(()=>{a()},[t,pt,E,Y]);const c=i.useMemo(()=>{const s=ke.trim().toLowerCase();return[...s?V.filter(o=>{const l=(o.versions||[]).join(" "),h=(o.machines||[]).map(S=>S.hostname).join(" ");return`${o.software_name||""} ${o.publisher||""} ${l} ${h}`.toLowerCase().includes(s)}):V].sort((o,l)=>{if($t==="COUNT"){const h=Number(l.machine_count||0)-Number(o.machine_count||0);if(h!==0)return h}return y(o.software_name||"").localeCompare(y(l.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[V,ke,$t]),v=i.useMemo(()=>{const s=new Map;for(const n of r){const o=Ys(n),l=s.get(o)||{key:o,label:ea(o),count:0};l.count+=1,s.set(o,l)}return[...s.values()].sort((n,o)=>n.key===Zs?1:o.key===Zs?-1:G(n.label,o.label))},[r]),p=i.useMemo(()=>Ve(r,s=>s.name),[r]),_=i.useMemo(()=>K==="ALL"?p:p.filter(s=>Ys(s)===K),[p,K]),ue=i.useMemo(()=>new Set(_.map(s=>Number(s.id))),[_]),I=i.useMemo(()=>u.filter(s=>!Number(s.is_revoked)),[u]),z=i.useMemo(()=>u.filter(s=>Number(s.is_revoked)),[u]),me=(s,{ignoreUnit:n=!1,ignoreSector:o=!1}={})=>{if(K!=="ALL"&&!ue.has(Number(s.unit_id))||!n&&P!=="ALL"&&Number(s.unit_id)!==Number(P)||!o&&xe!=="ALL"&&Number(s.sector_id)!==Number(xe)||d!=="ALL"&&ks(s)!==d||!Cr(s,ve)||!Er(s,Se)||!Ir(s,ie))return!1;const l=x.trim().toLowerCase();return!(l&&![s.hostname,s.logged_user,s.logged_user_display,hs(s),s.ip_address,s.mac_address,s.serial_number,s.cpu_model,s.model,s.hardware_model,s.disk_type,s.os_version,s.unit_name,s.unit_neighborhood,s.sector_name,s.sector_code].map(f=>y(String(f||"")).toLowerCase()).join(" ").includes(l))},_e=i.useMemo(()=>I.filter(s=>me(s)),[I,K,ue,P,xe,d,ve,Se,ie,$,x,fe]),ot=i.useMemo(()=>{const s=new Map;for(const n of _)s.set(Number(n.id),{id:Number(n.id),name:y(n.name),code:n.code||"",neighborhood:Ma(n),total:0,normal:0,warning:0,critical:0,offline:0});for(const n of I){if(!me(n,{ignoreUnit:!0,ignoreSector:!0}))continue;const o=Number(n.unit_id);s.has(o)||s.set(o,{id:o,name:y(n.unit_name||`Unidade #${o}`),code:"",neighborhood:y(n.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const l=s.get(o);l.total+=1,n.health_status==="CRITICAL"?l.critical+=1:n.health_status==="WARNING"?l.warning+=1:n.health_status==="OFFLINE"?l.offline+=1:l.normal+=1}return Array.from(s.values()).sort((n,o)=>o.total-n.total||n.name.localeCompare(o.name))},[_,I,K,ue,d,ve,Se,ie,$,x,fe]),H=i.useMemo(()=>{const s=new Map,n=P==="ALL"?_:_.filter(o=>Number(o.id)===Number(P));for(const o of n)for(const l of o.sectors||[])s.set(Number(l.id),{id:Number(l.id),unitId:Number(o.id),unitName:y(o.name),name:y(l.name),code:l.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const o of I){if(!me(o,{ignoreSector:!0}))continue;const l=Number(o.sector_id);s.has(l)||s.set(l,{id:l,unitId:Number(o.unit_id),unitName:y(o.unit_name||""),name:y(o.sector_name||`Setor #${l}`),code:o.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const h=s.get(l);h.total+=1,o.health_status==="CRITICAL"?h.critical+=1:o.health_status==="WARNING"?h.warning+=1:o.health_status==="OFFLINE"?h.offline+=1:h.normal+=1}return Array.from(s.values()).sort((o,l)=>l.total-o.total||o.name.localeCompare(l.name))},[_,I,P,K,ue,d,ve,Se,ie,$,x,fe]),q=Math.max(1,...ot.map(s=>s.total)),he=Math.max(1,...H.map(s=>s.total)),B=i.useMemo(()=>{let s=0,n=0,o=0,l=0,h=0,f=0,S=0,m=0,A=0;for(const D of _e){const U=ks(D);U==="LAPTOP"?A+=1:U==="DESKTOP"&&(m+=1),D.health_status==="OFFLINE"?(h+=1,Ut(D).isOffline24h&&(f+=1)):(s+=1,D.health_status==="CRITICAL"?l+=1:D.health_status==="WARNING"?o+=1:n+=1),D.agent_version&&ms(D.agent_version,fe)&&(S+=1)}return{total:_e.length,online:s,normal:n,warning:o,critical:l,attention:o+l,offline:h,offline24h:f,outdated:S,desktops:m,laptops:A}},[_e,fe]),ht=i.useMemo(()=>{const s=P==="ALL"?_.flatMap(n=>(n.sectors||[]).map(o=>({...o,unitName:y(n.name)}))):(()=>{const n=_.find(o=>Number(o.id)===Number(P));return((n==null?void 0:n.sectors)||[]).map(o=>({...o,unitName:y(n.name)}))})();return Ve(s,n=>`${n.name||""} ${n.unitName||""}`)},[_,P]),{availableRamOptions:Ct,hasUnknownRam:Et}=i.useMemo(()=>{const s=w==="REVOKED"?z:I,n=new Map;let o=!1;for(const h of s){const f=ft(h);f>0?n.set(f,(n.get(f)||0)+1):o=!0}return{availableRamOptions:Array.from(n.entries()).sort((h,f)=>h[0]-f[0]).map(([h,f])=>({gb:h,count:f})),hasUnknownRam:o}},[I,z,w]),It=i.useMemo(()=>I.filter(s=>Ut(s).isOffline24h).length,[I]),Ft=(s,n="asc")=>{Ht(o=>o.key===s?{key:s,dir:o.dir==="asc"?"desc":"asc"}:{key:s,dir:n})},xt=i.useMemo(()=>{const s=l=>$==="OUTDATED"?ms(l.agent_version,fe):$==="CURRENT"?!ms(l.agent_version,fe):!0,n=w==="REVOKED"?z.filter(l=>me(l)&&s(l)):_e.filter(l=>s(l)?w==="ONLINE"?l.health_status!=="OFFLINE":w==="ATTENTION"?l.health_status==="WARNING"||l.health_status==="CRITICAL":w==="OFFLINE_24H"?Ut(l).isOffline24h:w!=="ALL"?l.health_status===w:!0:!1),o=L.dir==="asc"?1:-1;return[...n].sort((l,h)=>{switch(L.key){case"unit":return(G(l.unit_name||"",h.unit_name||"")||G(l.sector_name||"",h.sector_name||"")||G(l.hostname||"",h.hostname||""))*o;case"status":{const f=ba(l),S=ba(h);return f.rank!==S.rank?(f.rank-S.rank)*o:f.detail!==S.detail?(f.detail-S.detail)*o:G(l.hostname||"",h.hostname||"")}case"ip":{const f=xa(l.ip_address),S=xa(h.ip_address);return f===null&&S===null?G(l.hostname||"",h.hostname||""):f===null?1:S===null?-1:f!==S?(f-S)*o:G(l.hostname||"",h.hostname||"")}case"hardware":{const f=ft(l)||0,S=ft(h)||0;if(f!==S)return(f-S)*o;const m=Number(l.disk_total_gb||0),A=Number(h.disk_total_gb||0);return m!==A?(m-A)*o:G(l.hostname||"",h.hostname||"")}case"last_seen":{const f=ga(l),S=ga(h);return f===null&&S===null?G(l.hostname||"",h.hostname||""):f===null?1:S===null?-1:f!==S?(f-S)*o:G(l.hostname||"",h.hostname||"")}case"hostname":default:return G(l.hostname||"",h.hostname||"")*o}})},[_e,z,w,K,ue,P,xe,d,ve,Se,ie,$,x,fe,L]),Zt=i.useMemo(()=>{const s=de.trim().toLowerCase();return s?st.filter(n=>[n.hostname,n.unit_name,n.sector_name,n.field_name,Ws[n.field_name],n.category_label,n.old_value,n.new_value,Bt(n.field_name,n.old_value),Bt(n.field_name,n.new_value)].map(o=>y(String(o||"")).toLowerCase()).join(" ").includes(s)):st},[st,de]),ys=K!=="ALL"||P!=="ALL"||xe!=="ALL"||d!=="ALL"||ve!=="ALL"||Se!=="ALL"||ie!=="ALL"||$!=="ALL"||x.trim().length>0,ya=ys||w!=="ALL",Ns=[w!=="ALL",d!=="ALL",ve!=="ALL",Se!=="ALL",ie!=="ALL",$!=="ALL"].filter(Boolean).length;function Na(){_t(""),ze("ALL"),Z("ALL"),M("ALL"),te("ALL"),T("ALL"),dt("ALL"),Me("ALL"),Be("ALL"),le("ALL")}const Pt=P!=="ALL"?r.find(s=>Number(s.id)===Number(P)):null;async function Sa(s,n){!n||!await Va(n)||(Ze(s),setTimeout(()=>Ze(l=>l===s?"":l),1400))}function wa(){const s=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],n=xt.map(m=>{var A;return[m.hostname,m.health_status==="OFFLINE"?"":m.logged_user||"",hs(m),y(m.unit_name||""),y(m.sector_name||""),m.sector_code||"",((A=we[m.health_status])==null?void 0:A.label)||m.health_status,Number(m.is_revoked)?"Sim":"Nao",m.ip_address||"",m.mac_address||"",m.os_version||"",m.model||m.hardware_model||"",m.serial_number||"",m.cpu_model||"",ft(m)||"",m.disk_total_gb||"",Number(m.cpu_usage_pct||0).toFixed(1),Number(m.ram_usage_pct||0).toFixed(1),Number(m.disk_usage_pct||0).toFixed(1),m.agent_version||"",gs(m.last_seen_at)]}),o=[s.map(it).join(";"),...n.map(m=>m.map(it).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),h=window.URL.createObjectURL(l),f=document.createElement("a");f.href=h;const S=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-inventario-${S}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(h),4e3)}function La(){const s=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],n=c.map(m=>[y(m.software_name||""),y(m.publisher||"Nao informado"),(m.versions||[]).join(" | ")||"—",(m.scopes||[]).map(A=>A==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",m.machine_count||0,Number(m.avg_size_kb)>0?(Number(m.avg_size_kb)/1024).toFixed(1):"",(m.machines||[]).map(A=>`${A.hostname}${A.version?` [v${A.version}]`:""}`).join(", ")]),o=[s.map(it).join(";"),...n.map(m=>m.map(it).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),h=window.URL.createObjectURL(l),f=document.createElement("a");f.href=h;const S=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-softwares-${S}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(h),4e3)}function $a(){const s=["Data / Hora","Estacao","Unidade","Setor","Campo","Classificacao","Antes","Depois"],n=Zt.map(m=>{const A=fa(m);return[gs(m.changed_at),m.hostname||`PC #${m.machine_id}`,y(m.unit_name||""),y(m.sector_name||""),Ws[m.field_name]||m.field_name,A.label,Bt(m.field_name,m.old_value),Bt(m.field_name,m.new_value)]}),o=[s.map(it).join(";"),...n.map(m=>m.map(it).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),h=window.URL.createObjectURL(l),f=document.createElement("a");f.href=h;const S=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-alteracoes-hardware-${S}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(h),4e3)}function ka(s,n){const o=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],l=(n||[]).map(U=>{var be;return[y(s.software_name||""),U.hostname||"",y(U.unit_name||""),y(U.sector_name||""),U.ip_address||"",((be=we[U.health_status])==null?void 0:be.label)||U.health_status||""]}),h=[o.map(it).join(";"),...l.map(U=>U.map(it).join(";"))],f=new Blob([`\uFEFF${h.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),S=window.URL.createObjectURL(f),m=document.createElement("a");m.href=S;const A=String(s.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),D=new Date().toISOString().slice(0,10);m.download=`pulso-rmm-sem-${A||"programa"}-${D}.csv`,document.body.appendChild(m),m.click(),m.remove(),setTimeout(()=>window.URL.revokeObjectURL(S),4e3)}function Aa(s){var n;Ce({open:!0,machine:s,unitId:String(s.unit_id||((n=r[0])==null?void 0:n.id)||""),sectorId:String(s.sector_id||""),busy:!1,error:""})}async function Ca(){if(!Q.machine||!Q.unitId||!Q.sectorId){Ce(s=>({...s,error:"Selecione a unidade e o setor de destino."}));return}Ce(s=>({...s,busy:!0,error:""}));try{await $e(Q.machine.id,{unitId:Number(Q.unitId),sectorId:Number(Q.sectorId)}),Ce({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(s){Ce(n=>({...n,busy:!1,error:s.message||"Não foi possível mover a estação."}))}}async function Ea(){if(!(!ce.machine||!Xe)){qe(s=>({...s,busy:!0,error:""}));try{await Xe(ce.machine.id,{permanent:!0}),qe({open:!1,machine:null,busy:!1,error:""})}catch(s){qe(n=>({...n,busy:!1,error:s.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Ia(s){if(ns){cs(s.id);try{await ns(s.id,!Number(s.is_revoked))}finally{cs(null)}}}function Fa(){if(mt)return;const s=new Date,n=new Date(s.getTime()-29*864e5);pe({open:!0,preset:"30D",startDate:n.toISOString().slice(0,10),endDate:s.toISOString().slice(0,10),unitId:P!=="ALL"?String(P):"ALL",busy:!1,error:""})}async function Pa(){var f,S;if(!t||X.busy)return;const{preset:s,startDate:n,endDate:o,unitId:l}=X;if(s==="CUSTOM"&&(!n||!o||n>o)){pe(m=>({...m,error:"Informe uma data inicial e final válida."}));return}const h=window.open("","_blank","width=960,height=760");if(!h){pe(m=>({...m,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{h.document.open(),h.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),h.document.close()}catch{}pe(m=>({...m,busy:!0,error:""}));try{const m=await Le.getExecutiveReport(t,{preset:s,startDate:s==="CUSTOM"?n:null,endDate:s==="CUSTOM"?o:null,unitId:l&&l!=="ALL"?l:null,neighborhood:(!l||l==="ALL")&&K!=="ALL"?K:null});Le.auditExecutiveReportExport(t,{format:"PDF",preset:((f=m.period)==null?void 0:f.preset)||s,scope:((S=m.filters)==null?void 0:S.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const A=Za(m);h.document.open(),h.document.write(A),h.document.close(),h.focus(),setTimeout(()=>{try{h.print()}catch{}},250),pe(D=>({...D,open:!1,busy:!1,error:""}))}catch(m){try{h.close()}catch{}pe(A=>({...A,busy:!1,error:m.message||"Não foi possível gerar o relatório de impressões."}))}}const Ss=r.find(s=>Number(s.id)===Number(Q.unitId));return e.jsxs(dr,{children:[e.jsxs(cr,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Ke,{type:"button",onClick:()=>{jt==null||jt(),Yt(),a()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(qs,{size:14}),e.jsx("span",{children:"Atualizar"})]}),!mt&&e.jsxs(e.Fragment,{children:[e.jsxs(Ke,{type:"button",onClick:Fa,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(Js,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),R!=="NETWORK_DEVICES"&&R!=="PRINTERS"&&e.jsxs(Ke,{type:"button",$primary:!0,onClick:R==="SOFTWARE"?La:R==="CHANGES"?$a:wa,disabled:R==="SOFTWARE"?c.length===0:R==="CHANGES"?Zt.length===0:xt.length===0,title:R==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":R==="CHANGES"?"Exportar histórico de alterações de hardware filtrado em CSV":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Xs,{size:14}),e.jsxs("span",{children:["Exportar CSV (",R==="SOFTWARE"?c.length:R==="CHANGES"?Zt.length:xt.length,")"]})]})]})]})]}),e.jsx(ur,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(ts,{type:"button","data-inventory-tab":"EQUIPMENT",$active:R==="EQUIPMENT",onClick:()=>Qe("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:xt.length})]}),e.jsxs(ts,{type:"button","data-inventory-tab":"PRINTERS",$active:R==="PRINTERS",onClick:()=>Qe("PRINTERS"),children:[e.jsx("span",{children:"Impressoras"}),e.jsx("span",{className:"t-badge",children:ps})]}),e.jsxs(ts,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:R==="NETWORK_DEVICES",onClick:()=>Qe("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:us})]}),e.jsxs(ts,{type:"button","data-inventory-tab":"SOFTWARE",$active:R==="SOFTWARE",onClick:()=>Qe("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:Ue.distinct_titles})]}),e.jsxs(ts,{type:"button","data-inventory-tab":"CHANGES",$active:R==="CHANGES",onClick:()=>Qe("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),lt>0&&e.jsx("span",{className:"t-badge",children:lt})]})]})}),R==="PRINTERS"?e.jsx(la,{scope:"PRINTERS",token:t,units:r,currentUser:oe,networkSyncNonce:C,latestDiscoveryEvent:De,onOpenUnitInMap:rs,onOpenMachineInMap:s=>{const n=u.find(o=>Number(o.id)===Number(s));n&&W&&W(n)}},"printers"):R==="NETWORK_DEVICES"?e.jsx(la,{scope:"NETWORK",token:t,units:r,currentUser:oe,networkSyncNonce:C,latestDiscoveryEvent:De,onOpenUnitInMap:rs,onOpenMachineInMap:s=>{const n=u.find(o=>Number(o.id)===Number(s));n&&W&&W(n)}},"network"):R==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(Ds,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(bs,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:ke,onChange:s=>He(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:pt,onChange:s=>{rt(s.target.value),We(null),Ae("")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",p.length,")"]}),p.map(s=>e.jsx("option",{value:String(s.id),children:y(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:E,onChange:s=>{J(s.target.value),We(null),Ae("")},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:$t,onChange:s=>Vt(s.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(ke.trim()||pt!=="ALL"||E!=="ALL")&&e.jsxs(Ke,{type:"button",onClick:()=>{He(""),rt("ALL"),J("ALL"),We(null),Ae("")},children:[e.jsx(ne,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsxs(mr,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(as,{$color:"#1E2420",role:"button",tabIndex:0,title:"Mostrar todos os escopos",onClick:()=>{J("ALL"),We(null),Ae("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),J("ALL"),We(null),Ae(""))},style:{cursor:"pointer",background:E==="ALL"?"rgba(30, 36, 32, 0.03)":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:c.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(as,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:Ue.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(as,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[Ue.inventoried_machines,"/",Ue.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(as,{$color:"#B45309",role:"button",tabIndex:0,title:"Filtrar apenas softwares instalados no perfil do usuário",onClick:()=>{J(s=>s==="USER"?"ALL":"USER"),We(null),Ae("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),J(n=>n==="USER"?"ALL":"USER"),We(null),Ae(""))},style:{cursor:"pointer",background:E==="USER"?"rgba(180, 83, 9, 0.08)":void 0,boxShadow:E==="USER"?"inset 0 -2px 0 #B45309":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:Ue.user_scope_installations}),e.jsx("span",{className:"k-sub",children:E==="USER"?"Filtro ativo · clique para limpar":"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsx(Os,{"data-fleet-software-table":"true",children:e.jsx(zs,{children:Lt?e.jsx(Ot,{children:"Carregando catálogo de softwares instalados na frota..."}):c.length===0?e.jsx(Ot,{children:V.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(Ms,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:c.map(s=>{const n=js===s.key,o=s.versions||[],l=o.length===0?"—":o.length<=2?o.map(N=>`v${N}`).join(", "):`v${o[0]} (+${o.length-1} versões)`,h=(s.scopes||[]).includes("USER"),f=(s.scopes||[]).includes("MACHINE"),S=Number(s.avg_size_kb)>0?`${(Number(s.avg_size_kb)/1024).toFixed(Number(s.avg_size_kb)>=10240?0:1)} MB`:"—",m=new Set((s.machines||[]).map(N=>Number(N.machine_id))),A=wt.filter(N=>!m.has(Number(N.machine_id))),D=Math.max(0,Number(Ue.inventoried_machines||wt.length||0)),U=D>0?Math.min(100,Math.round(Number(s.machine_count||0)/D*100)):0,be=At.trim().toLowerCase(),Ee=N=>be?[N.hostname,N.unit_name,N.sector_name,N.version].map(bt=>y(String(bt||"")).toLowerCase()).join(" ").includes(be):!0,Te=(s.machines||[]).filter(Ee),gt=A.filter(Ee),Jt=()=>{We(N=>(Ae(""),N===s.key?null:(kt("INSTALLED"),s.key)))};return e.jsxs(Ba.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:Jt,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:y(s.software_name)}),e.jsx("td",{style:{color:"#526058"},children:y(s.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:o.join(", "),children:l}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[f&&e.jsx(Pe,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),h&&e.jsx(Pe,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:S}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(hr,{type:"button","data-software-expand-btn":"true",$open:n,onClick:N=>{N.stopPropagation(),Jt()},children:[n?e.jsx(As,{size:13}):e.jsx(Cs,{size:13}),e.jsx("span",{className:"sw-cnt",children:s.machine_count}),e.jsx("span",{children:s.machine_count===1?"estação":"estações"})]}),e.jsx("div",{"aria-hidden":"true",style:{width:96,height:4,borderRadius:999,background:"rgba(30, 36, 32, 0.08)",marginLeft:"auto",marginTop:5,overflow:"hidden"},children:e.jsx("div",{style:{width:`${U}%`,height:"100%",background:"#2D6A4F",borderRadius:999}})}),e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right",marginTop:3},children:[U,"% da frota",A.length>0?` · falta em ${A.length}`:" · completo"]})]})]}),n&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(xr,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(ha,{type:"button","data-software-view-installed":"true",$active:nt==="INSTALLED",onClick:()=>kt("INSTALLED"),children:["Instalado em (",s.machines.length,")"]}),e.jsxs(ha,{type:"button","data-software-view-missing":"true",$warn:!0,$active:nt==="MISSING",onClick:()=>kt("MISSING"),children:["Não instalado em (",A.length,")"]})]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(nt==="INSTALLED"?s.machines.length:A.length)>0&&e.jsx("input",{type:"text","aria-label":"Filtrar estações neste programa",placeholder:"Filtrar estação, unidade ou setor...",value:At,onChange:N=>Ae(N.target.value),style:{height:28,minWidth:210,padding:"0 9px",borderRadius:6,border:"1px solid rgba(30, 36, 32, 0.16)",background:"#FFFFFF",fontSize:"0.73rem",color:"#1E2420"}}),!mt&&nt==="MISSING"&&A.length>0&&e.jsxs(Dt,{type:"button",onClick:()=>ka(s,A),title:"Exportar estações sem este programa em CSV",children:[e.jsx(Xs,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]})]}),nt==="INSTALLED"?Te.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação corresponde ao filtro “",At.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:Te.map((N,bt)=>{const Xt=we[N.health_status]||we.OFFLINE;return e.jsxs(ma,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const ws=u.find(Ra=>Number(Ra.id)===Number(N.machine_id))||{id:N.machine_id,unit_id:N.unit_id,sector_id:N.sector_id,hostname:N.hostname};W==null||W(ws)},title:`Abrir ${N.hostname} no Mapa 3D`,children:N.hostname}),e.jsxs("span",{className:"swm-loc",children:[y(N.unit_name||"Unidade")," ·"," ",y(N.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:N.version?`v${N.version}`:"Sem versão"}),e.jsx(Pe,{$bg:Xt.bg,$color:Xt.color,children:Xt.label})]})]},`${N.machine_id}-${bt}`)})}):A.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",wt.length," estações sincronizadas já possuem este programa instalado."]}):gt.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação ausente corresponde ao filtro “",At.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:gt.map(N=>{const bt=we[N.health_status]||we.OFFLINE;return e.jsxs(ma,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Xt=u.find(ws=>Number(ws.id)===Number(N.machine_id))||{id:N.machine_id,unit_id:N.unit_id,sector_id:N.sector_id,hostname:N.hostname};W==null||W(Xt)},title:`Abrir ${N.hostname} no Mapa 3D`,children:N.hostname}),e.jsxs("span",{className:"swm-loc",children:[y(N.unit_name||"Unidade")," ·"," ",y(N.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(Pe,{$bg:bt.bg,$color:bt.color,children:bt.label})]})]},`miss-${N.machine_id}`)})})]})})})]},s.key)})})]})})})]}):R==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(Ds,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(bs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:x,onChange:s=>_t(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:K,onChange:s=>{ze(s.target.value),Z("ALL"),M("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",v.length,")"]}),v.map(s=>e.jsxs("option",{value:s.key,children:[s.label," (",s.count,")"]},s.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:P,onChange:s=>{Z(s.target.value),M("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),_.map(s=>e.jsx("option",{value:String(s.id),children:y(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:xe,onChange:s=>M(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),ht.map(s=>e.jsxs("option",{value:String(s.id),children:[y(s.name),P==="ALL"?` (${s.unitName})`:""]},s.id))]}),e.jsxs(Nr,{type:"button","data-inventory-advanced-toggle":"true",$active:et||Ns>0,onClick:()=>Wt(s=>!s),children:[e.jsx("span",{children:"Filtros avançados"}),Ns>0&&e.jsx("span",{className:"f-cnt",children:Ns}),et?e.jsx(As,{size:13}):e.jsx(Cs,{size:13})]})]}),et&&e.jsxs(Sr,{"aria-label":"Filtros avançados de hardware e status",children:[e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:w,onChange:s=>te(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online (todos ligados)"}),e.jsx("option",{value:"NORMAL",children:"Online saudável"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico (online)"}),e.jsx("option",{value:"WARNING",children:"Somente Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Somente Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"OFFLINE_24H",children:["Offline >24h (",It,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",z.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:d,onChange:s=>T(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:ve,onChange:s=>dt(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),Ct.map(s=>e.jsxs("option",{value:String(s.gb),children:[s.gb," GB RAM (",s.count,")"]},s.gb)),Et&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:Se,onChange:s=>Me(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:ie,onChange:s=>Be(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:$,onChange:s=>le(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]})]}),ya&&e.jsxs(wr,{"aria-label":"Filtros ativos",children:[x.trim()&&e.jsxs("span",{className:"ac-chip",children:["Busca: “",x.trim(),"”",e.jsx("button",{type:"button",onClick:()=>_t(""),"aria-label":"Remover busca",children:e.jsx(ne,{size:11})})]}),K!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Bairro: ",ea(K),e.jsx("button",{type:"button",onClick:()=>{ze("ALL"),Z("ALL"),M("ALL")},"aria-label":"Remover filtro de bairro",children:e.jsx(ne,{size:11})})]}),P!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Unidade: ",Pt?y(Pt.name):P,e.jsx("button",{type:"button",onClick:()=>{Z("ALL"),M("ALL")},"aria-label":"Remover filtro de unidade",children:e.jsx(ne,{size:11})})]}),xe!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Setor:"," ",y(((Ks=ht.find(s=>String(s.id)===String(xe)))==null?void 0:Ks.name)||xe),e.jsx("button",{type:"button",onClick:()=>M("ALL"),"aria-label":"Remover filtro de setor",children:e.jsx(ne,{size:11})})]}),w!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Status:"," ",w==="ONLINE"?"Online":w==="ATTENTION"?"Atenção / Crítico":w==="OFFLINE_24H"?"Offline >24h":w==="REVOKED"?"Revogados":((Vs=we[w])==null?void 0:Vs.label)||w,e.jsx("button",{type:"button",onClick:()=>te("ALL"),"aria-label":"Remover filtro de status",children:e.jsx(ne,{size:11})})]}),d!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Tipo: ",hs(d),e.jsx("button",{type:"button",onClick:()=>T("ALL"),"aria-label":"Remover filtro de tipo",children:e.jsx(ne,{size:11})})]}),ve!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["RAM: ",ve==="UNKNOWN"?"Não informada":`${ve} GB`,e.jsx("button",{type:"button",onClick:()=>dt("ALL"),"aria-label":"Remover filtro de RAM",children:e.jsx(ne,{size:11})})]}),Se!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Disco: ",Se,e.jsx("button",{type:"button",onClick:()=>Me("ALL"),"aria-label":"Remover filtro de disco",children:e.jsx(ne,{size:11})})]}),ie!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Sistema: ",ie,e.jsx("button",{type:"button",onClick:()=>Be("ALL"),"aria-label":"Remover filtro de sistema",children:e.jsx(ne,{size:11})})]}),$!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Agente: ",$==="OUTDATED"?"Desatualizado":"Atualizado",e.jsx("button",{type:"button",onClick:()=>le("ALL"),"aria-label":"Remover filtro de versão",children:e.jsx(ne,{size:11})})]}),e.jsx(Ts,{type:"button",onClick:Na,children:"Limpar tudo"}),e.jsxs("span",{className:"ac-count",children:["Exibindo ",xt.length," de"," ",w==="REVOKED"?z.length:I.length," estações"]})]}),e.jsxs(_a,{"aria-label":"Resumo quantitativo da frota filtrado",children:[e.jsxs(ss,{$color:"#1E2420",$active:w==="ALL"&&$==="ALL",onClick:()=>{te("ALL"),le("ALL")},title:"Exibir todas as estações deste filtro",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total ",ys?"(filtrado)":"de estações"]}),e.jsx("span",{className:"k-val",children:B.total}),e.jsxs("span",{className:"k-sub",children:[B.desktops," Desk · ",B.laptops," Note"]})]}),e.jsxs(ss,{$color:"#2D6A4F",$active:w==="ONLINE"&&$==="ALL",onClick:()=>{le("ALL"),te(s=>s==="ONLINE"&&$==="ALL"?"ALL":"ONLINE")},title:"Filtrar estações online (inclui saudáveis, atenção e críticos)",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:B.online}),e.jsxs("span",{className:"k-sub",children:[B.normal," saudáveis · ",B.warning," atenção · ",B.critical," críticos"]})]}),e.jsxs(ss,{$color:"#B45309",$active:$==="ALL"&&(w==="ATTENTION"||w==="WARNING"||w==="CRITICAL"),onClick:()=>{le("ALL"),te(s=>s==="ATTENTION"&&$==="ALL"?"ALL":"ATTENTION")},title:"Filtrar estações online que estão em atenção ou estado crítico",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:B.attention}),e.jsxs("span",{className:"k-sub",children:[B.warning," atenção · ",B.critical," críticos (online)"]})]}),e.jsxs(ss,{$color:"#64748B",$active:$==="ALL"&&(w==="OFFLINE"||w==="OFFLINE_24H"),$chipActive:$==="ALL"&&w==="OFFLINE_24H",onClick:()=>{le("ALL"),te(s=>s==="OFFLINE"&&$==="ALL"?"ALL":"OFFLINE")},title:"Filtrar estações desligadas ou sem heartbeat recente",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:B.offline}),e.jsxs("span",{className:"k-sub",children:["Sem comunicação",e.jsxs("span",{role:"button",tabIndex:0,className:"k-inline-chip",onClick:s=>{s.stopPropagation(),le("ALL"),te(n=>n==="OFFLINE_24H"&&$==="ALL"?"ALL":"OFFLINE_24H")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),le("ALL"),te(n=>n==="OFFLINE_24H"&&$==="ALL"?"ALL":"OFFLINE_24H"))},title:"Filtrar somente estações offline há mais de 24 horas",children:[B.offline24h," >24h"]})]})]}),e.jsxs(ss,{$color:"#B45309",$active:$==="OUTDATED",onClick:()=>{te("ALL"),le(s=>s==="OUTDATED"&&w==="ALL"?"ALL":"OUTDATED")},title:"Filtrar estações com agente desatualizado",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:B.outdated}),e.jsxs(Ar,{as:"span",role:"button",tabIndex:0,"data-inventory-revoked-btn":"true",$hasItems:z.length>0,$active:w==="REVOKED"&&$==="ALL",onClick:s=>{s.stopPropagation(),le("ALL"),te(n=>n==="REVOKED"&&$==="ALL"?"ALL":"REVOKED")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),le("ALL"),te(n=>n==="REVOKED"&&$==="ALL"?"ALL":"REVOKED"))},title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(ta,{size:10}),"Revogados (",z.length,")"]})]})]}),e.jsxs(Lr,{children:[e.jsxs("div",{className:"ab-left",children:[e.jsx("span",{children:"Gráficos & distribuição"}),ys&&e.jsxs("span",{className:"ab-filter-note",children:["Filtro ativo · ",_e.length," de ",I.length," estações"]})]}),e.jsxs("div",{className:"ab-right",children:[Ye&&e.jsxs($r,{role:"tablist","aria-label":"Visualização da distribuição",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":ge==="CHARTS",className:ge==="CHARTS"?"active":"",onClick:()=>tt("CHARTS"),children:"Gráficos (Pizza & Torre)"}),e.jsx("button",{type:"button",role:"tab","aria-selected":ge==="LIST",className:ge==="LIST"?"active":"",onClick:()=>tt("LIST"),children:"Lista por unidade / setor"})]}),e.jsxs(Dt,{type:"button",onClick:()=>os(s=>!s),"aria-expanded":Ye,children:[Ye?e.jsx(As,{size:12}):e.jsx(Cs,{size:12}),e.jsx("span",{children:Ye?"Recolher":"Mostrar gráficos"})]})]})]}),Ye&&(ge==="CHARTS"?e.jsx(Qa,{machines:_e,unitCounts:ot,sectorCounts:H,unitFilter:P,sectorFilter:xe,statusFilter:w,selectedUnitName:Pt?y(Pt.name):null,onSelectStatus:s=>te(s),onSelectUnit:s=>{String(P)===String(s)?(Z("ALL"),M("ALL")):(Z(String(s)),M("ALL"))},onSelectSector:(s,n)=>{String(xe)===String(s)?M("ALL"):(Z(String(n)),M(String(s)))}}):e.jsxs(pr,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(da,{children:[e.jsxs(ca,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ua,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[P!=="ALL"&&e.jsx(Ts,{type:"button",onClick:()=>{Z("ALL"),M("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[ot.length," unidades"]})]})]}),e.jsx(pa,{children:ot.map(s=>{const n=String(s.id)===String(P),o=ot.reduce((f,S)=>f+S.total,0),l=o>0?Math.round(s.total/o*100):0,h=s.normal+s.warning+s.critical;return e.jsxs(ua,{type:"button",$active:n,onClick:()=>{n?(Z("ALL"),M("ALL")):(Z(String(s.id)),M("ALL"))},title:`Clique para filtrar estações de ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),(s.neighborhood||s.code)&&e.jsxs("span",{className:"qr-sub",children:[s.neighborhood||s.code,s.neighborhood&&s.code?` · ${s.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[l,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/q*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/q*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/q*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/q*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Sem estações":`${h} ${h===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]}),e.jsxs(da,{children:[e.jsxs(ca,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ha,{size:14}),e.jsx("span",{children:Pt?`Setores — ${y(Pt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[xe!=="ALL"&&e.jsx(Ts,{type:"button",onClick:()=>M("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[H.length," setores"]})]})]}),e.jsx(pa,{children:H.length===0?e.jsx(Ot,{children:"Nenhum setor cadastrado nesta unidade."}):H.map(s=>{const n=String(s.id)===String(xe),o=s.normal+s.warning+s.critical;return e.jsxs(ua,{type:"button",$active:n,onClick:()=>{n?M("ALL"):(Z(String(s.unitId)),M(String(s.id)))},title:`Clique para filtrar estações do setor ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),e.jsxs("span",{className:"qr-sub",children:[s.code,P==="ALL"&&s.unitName?` · ${s.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/he*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/he*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/he*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/he*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Vazio":`${o} ${o===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]})]})),e.jsx(Os,{children:e.jsx(zs,{children:xt.length===0?e.jsx(Ot,{children:w==="REVOKED"&&z.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(Ms,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":L.key==="hostname"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:L.key==="hostname",onClick:()=>Ft("hostname","asc"),title:"Ordenar por nome da estação (A–Z / Z–A)",children:[e.jsx("span",{children:"Estação"}),e.jsx(Mt,{active:L.key==="hostname",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="unit"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:L.key==="unit",onClick:()=>Ft("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade / Setor"}),e.jsx(Mt,{active:L.key==="unit",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="status"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:L.key==="status",onClick:()=>Ft("status","desc"),title:"Ordenar por gravidade e tempo offline",children:[e.jsx("span",{children:"Status & Recursos"}),e.jsx(Mt,{active:L.key==="status",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="ip"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:L.key==="ip",onClick:()=>Ft("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"IPv4 / MAC"}),e.jsx(Mt,{active:L.key==="ip",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="hardware"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:L.key==="hardware",onClick:()=>Ft("hardware","desc"),title:"Ordenar por memória RAM e capacidade de disco",children:[e.jsx("span",{children:"Hardware"}),e.jsx(Mt,{active:L.key==="hardware",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="last_seen"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:L.key==="last_seen",onClick:()=>Ft("last_seen","asc"),title:"Ordenar por última comunicação (mais tempo offline primeiro)",children:[e.jsx("span",{children:"Agente / Sinal"}),e.jsx(Mt,{active:L.key==="last_seen",dir:L.dir})]})}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:xt.map(s=>{const n=we[s.health_status]||we.OFFLINE,o=s.agent_version&&ms(s.agent_version,fe),l=!!Number(s.is_revoked),h=ks(s),f=hs(h),S=`ip-${s.id}`,m=Number(Oe)===Number(s.id),A=()=>{l||(vt?vt(s):W==null||W(s))};return e.jsxs("tr",{"data-inventory-machine-row":s.id,onClick:A,style:{cursor:l?"default":"pointer",background:m?"rgba(45, 106, 79, 0.08)":void 0,boxShadow:m?"inset 3px 0 0 #2D6A4F":void 0},children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:D=>{D.stopPropagation(),A()},style:l?{cursor:"default"}:void 0,title:l?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir detalhes desta estação no painel lateral",children:[e.jsx("span",{children:s.hostname}),e.jsx(Pe,{$bg:h==="LAPTOP"?"rgba(37, 99, 235, 0.11)":h==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:h==="LAPTOP"?"#1D4ED8":h==="SERVER"?"#6D28D9":"#475569",children:f}),l&&e.jsx(Pe,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:s.os_version||"",children:s.health_status!=="OFFLINE"&&s.logged_user?`${s.logged_user} · ${s.os_version||"Windows"}`:s.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:y(s.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[y(s.sector_name||"—"),s.sector_code?` · ${s.sector_code}`:""]})]}),e.jsx("td",{children:(()=>{const D=Ut(s),U=s.health_status==="OFFLINE",be=s.health_status==="WARNING"||s.health_status==="CRITICAL",Ee=s.health_status==="CRITICAL",Te=Rr(s),gt=`CPU ${Number(s.cpu_usage_pct||0).toFixed(0)}%`,Jt=`RAM ${Number(s.ram_usage_pct||0).toFixed(0)}%`,N=`DSK ${Number(s.disk_usage_pct||0).toFixed(0)}%`;return e.jsxs(e.Fragment,{children:[e.jsx(kr,{children:U?e.jsxs(Pe,{$bg:D.isOffline24h?"rgba(234, 88, 12, 0.12)":we.OFFLINE.bg,$color:D.isOffline24h?"#C2410C":we.OFFLINE.color,children:[e.jsx("i",{}),D.isOffline24h?"Offline >24h":"Offline"]}):e.jsxs(e.Fragment,{children:[e.jsxs(Pe,{$bg:we.NORMAL.bg,$color:we.NORMAL.color,children:[e.jsx("i",{}),"Online"]}),be&&e.jsxs(Pe,{$bg:n.bg,$color:n.color,children:[e.jsx("i",{}),n.label]})]})}),U?e.jsx("div",{className:"sub-line",children:Pr(s)}):e.jsxs("div",{className:"sub-line mono",children:[Te.cpu?e.jsx(xs,{$critical:Ee,children:gt}):gt," · ",Te.ram?e.jsx(xs,{$critical:Ee,children:Jt}):Jt," · ",Te.disk?e.jsx(xs,{$critical:Ee,children:N}):N,Te.extraLabel&&e.jsxs(e.Fragment,{children:[" · ",e.jsx(xs,{$critical:Ee,children:Te.extraLabel})]})]})]})})()}),e.jsxs("td",{children:[e.jsxs(vr,{type:"button",onClick:D=>{D.stopPropagation(),Sa(S,s.ip_address)},title:"Copiar endereço IPv4",children:[e.jsx("span",{children:s.ip_address||"—"}),Re===S?e.jsx(ja,{size:12}):e.jsx(Wa,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:s.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const D=ft(s)||null,U=Fr(s.model,s.hardware_model,s.cpu_model),be=[D?`${D}GB RAM`:null,s.disk_total_gb?`${s.disk_total_gb}GB${s.disk_type&&s.disk_type!=="UNKNOWN"?` ${s.disk_type}`:""}`:null,s.serial_number&&!Gs.test(String(s.serial_number).trim())?s.serial_number:null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${U}${s.cpu_model&&U!==s.cpu_model?` · ${s.cpu_model}`:""}`,children:U}),e.jsx("div",{className:"sub-line mono",title:be,children:be||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(Pe,{$bg:o?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:o?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(s.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:gs(s.last_seen_at)})]}),e.jsx("td",{children:(()=>{const D=!l&&Qt||ut,U=(se==null?void 0:se.id)===s.id;return e.jsxs(jr,{children:[!l&&e.jsxs(Dt,{type:"button",$accent:!0,onClick:be=>{be.stopPropagation(),W==null||W(s)},title:"Focar estação no mapa",children:[e.jsx(va,{size:12}),e.jsx("span",{children:"Mapa"})]}),D&&e.jsx(_r,{type:"button",$open:U,"aria-label":`Mais ações para ${s.hostname}`,"aria-expanded":U,"data-inventory-reactivate-btn":l?"true":void 0,onClick:be=>{if(be.stopPropagation(),U){je(null);return}const Ee=be.currentTarget.getBoundingClientRect(),Te=l?92:96,gt=window.innerHeight-Ee.bottom<Te+16;je({id:s.id,machine:s,top:gt?Ee.top-Te:Ee.bottom+4,right:Math.max(8,window.innerWidth-Ee.right)})},children:"⋯"})]})})()})]},s.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(gr,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:Tr.map(s=>e.jsxs(br,{type:"button",role:"tab","aria-selected":k===s.key,$active:k===s.key,$warn:s.key==="HARDWARE"&&Number(Nt.DOWNGRADE||0)>0,onClick:()=>vs(s.key),children:[e.jsx("span",{children:s.label}),e.jsx("span",{className:"p-count",children:Number(Nt[s.key]||0)})]},s.key))}),e.jsx(Ds,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(bs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:de,onChange:s=>ls(s.target.value)})]})}),e.jsx(Os,{children:e.jsx(zs,{children:qt?e.jsx(Ot,{children:"Carregando histórico de alterações de hardware..."}):Zt.length===0?e.jsx(Ot,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(Ms,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Zt.map(s=>{const n=fa(s),o=u.find(l=>Number(l.id)===Number(s.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:gs(s.changed_at)}),e.jsx("td",{children:o&&W?e.jsx(fr,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>W(o),children:s.hostname||`PC #${s.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:s.hostname||`PC #${s.machine_id}`})}),e.jsxs("td",{children:[y(s.unit_name||"—"),s.sector_name?` · ${y(s.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(Pe,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:Ws[s.field_name]||s.field_name})}),e.jsx("td",{children:e.jsx(Pe,{$bg:n.bg,$color:n.color,children:n.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:Bt(s.field_name,s.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:Bt(s.field_name,s.new_value)})]})]},s.id)})})]})})})]}),(se==null?void 0:se.machine)&&(()=>{const s=se.machine,n=!!Number(s.is_revoked);return e.jsxs(yr,{role:"menu",style:{top:se.top,right:se.right},onClick:o=>o.stopPropagation(),children:[!n&&Qt&&e.jsxs(Bs,{type:"button",role:"menuitem",onClick:()=>{je(null),Aa(s)},children:[e.jsx(qa,{size:13}),e.jsx("span",{children:"Mover unidade / setor"})]}),ut&&e.jsxs(Bs,{type:"button",role:"menuitem",$danger:!n,$accent:n,disabled:_s===s.id,onClick:()=>{je(null),Ia(s)},children:[n?e.jsx(Ga,{size:13}):e.jsx(ta,{size:13}),e.jsx("span",{children:n?"Reativar acesso":"Revogar agente"})]}),n&&ut&&Xe&&e.jsxs(Bs,{type:"button",role:"menuitem","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>{je(null),qe({open:!0,machine:s,busy:!1,error:""})},children:[e.jsx(Ka,{size:13}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})(),Q.open&&Q.machine&&e.jsx(Us,{onClick:()=>!Q.busy&&Ce({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(Hs,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",Q.machine.hostname]}),e.jsx(Dt,{type:"button",onClick:()=>Ce({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(ne,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:Q.unitId,onChange:s=>{const n=s.target.value,o=p.find(h=>Number(h.id)===Number(n)),l=Ve((o==null?void 0:o.sectors)||[],h=>h.name);Ce(h=>{var f;return{...h,unitId:n,sectorId:String(((f=l[0])==null?void 0:f.id)||"")}})},children:p.map(s=>e.jsx("option",{value:String(s.id),children:y(s.name)},s.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:Q.sectorId,onChange:s=>Ce(n=>({...n,sectorId:s.target.value})),children:Ve((Ss==null?void 0:Ss.sectors)||[],s=>s.name).map(s=>e.jsxs("option",{value:String(s.id),children:[y(s.name)," (",s.code,")"]},s.id))})]}),Q.error&&e.jsx("div",{className:"m-err",children:Q.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:Q.busy,onClick:()=>Ce({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ke,{type:"button",$primary:!0,disabled:Q.busy,onClick:Ca,children:Q.busy?"Movendo...":"Salvar localização"})]})]})}),ce.open&&ce.machine&&e.jsx(Us,{onClick:()=>!ce.busy&&qe({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(Hs,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",ce.machine.hostname,"?"]}),e.jsx(Dt,{type:"button",onClick:()=>!ce.busy&&qe({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(ne,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:ce.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),ce.error&&e.jsx("div",{className:"m-err",children:ce.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:ce.busy,onClick:()=>qe({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ke,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:ce.busy,onClick:Ea,children:ce.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),!mt&&X.open&&e.jsx(Us,{onClick:()=>!X.busy&&pe(s=>({...s,open:!1,error:""})),children:e.jsxs(Hs,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(Dt,{type:"button",onClick:()=>!X.busy&&pe(s=>({...s,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(ne,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Consolida páginas impressas, trabalhos e falhas por unidade, impressora e usuário no padrão LGPD (A4 pronto para salvar em PDF)."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:X.preset,onChange:s=>pe(n=>({...n,preset:s.target.value,error:""})),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),X.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:X.startDate,onChange:s=>pe(n=>({...n,startDate:s.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:X.endDate,onChange:s=>pe(n=>({...n,endDate:s.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:X.unitId,onChange:s=>pe(n=>({...n,unitId:s.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:K!=="ALL"?`Todas do bairro ${K} (${_.length})`:`Todas as unidades (${p.length})`}),(K!=="ALL"?_:p).map(s=>e.jsx("option",{value:String(s.id),children:y(s.name)},s.id))]})]}),X.error&&e.jsx("div",{className:"m-err",children:X.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:X.busy,onClick:()=>pe(s=>({...s,open:!1,error:""})),children:"Cancelar"}),e.jsxs(Ke,{type:"button",$primary:!0,disabled:X.busy,onClick:Pa,children:[e.jsx(Js,{size:14}),e.jsx("span",{children:X.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{zr as InventoryView};
