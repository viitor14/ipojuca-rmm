import{f as _,r as i,A as $e,B as ze,C as Z,j as e,E as fs,G as Tt,H as Gs,J as $s,K as Or,L as ks,N as Ys,O as zr,P as jr,Q as Mr,T as de,l as Br,U as _r,h as v,V as vs,X as Zs,Y as Js,Z as Ur,a as As,d as Ut,_ as hs,$ as jt,a0 as Xs,a1 as er,R as Hr,a2 as Cs,a3 as Es,a4 as tr,a5 as xs,a6 as sr,a7 as Wr,a8 as qr,a9 as Gr,aa as Kr,ab as Vr,ac as Qr,ad as Yr}from"./index-B8WbEA4p.js";import{F as Zr}from"./FleetChartsPanel-BlvnopPV.js";function Oe(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function rr(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):a.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Jr(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):a.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Xr(t){var O,I,Ne,ct;const a=(t==null?void 0:t.printing)||{},c=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],j=Number(a.total_pages||0),A=Number(a.total_snmp_pages||0),X=c.sort((m,Me)=>Math.max(Number(Me.snmp_printed_pages||0),Number(Me.printed_pages||0))-Math.max(Number(m.snmp_printed_pages||0),Number(m.printed_pages||0))).map(m=>{const Me=Number(m.printed_pages||0),ce=Number(m.snmp_printed_pages||0),fe=A>0?A:j,Be=A>0?ce:Me,_t=fe>0?(Be/fe*100).toFixed(1):"0.0";return`<tr>
        <td><strong>${Oe(_(m.unit_name||m.name||"—"))}</strong></td>
        <td>${Oe(_(m.neighborhood||"Ipojuca"))}</td>
        <td class="num">${Number(m.total_network_devices||0)}</td>
        <td class="num">${_t}%</td>
        <td class="num">${Me.toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${ce.toLocaleString("pt-BR")}</strong></td>
      </tr>`}).join(""),ye=(a.by_printer||[]).map(m=>`<tr>
        <td><strong>${Oe(_(m.name||"—"))}</strong></td>
        <td>${Oe(_(m.unit_name||"—"))}${m.sector_name?`<div style="font-size:8.5px;color:#5C6B61;">${Oe(_(m.sector_name))}</div>`:""}</td>
        <td>${Oe(m.address||"—")}</td>
        <td class="num">${m.min_toner_pct!==null&&m.min_toner_pct!==void 0?`${m.min_toner_pct}%`:"—"}</td>
        <td class="num">${Number(m.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(m.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(m.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
        <td class="num">${m.lifetime_pages!==null&&m.lifetime_pages!==void 0?Number(m.lifetime_pages).toLocaleString("pt-BR"):"—"}</td>
      </tr>`).join(""),re=(a.by_user||[]).map(m=>`<tr>
        <td><strong>${Oe(m.user_name||"—")}</strong></td>
        <td>${Oe((m.machines||[]).join(", ")||"—")}</td>
        <td class="num">${Number(m.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(m.errors_count||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(m.pages_total||0).toLocaleString("pt-BR")}</strong></td>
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
      <div class="subtitle">Escopo: ${Oe(_(((O=t==null?void 0:t.filters)==null?void 0:O.scope_label)||"Rede completa"))} · Período: ${Oe(((I=t==null?void 0:t.period)==null?void 0:I.label)||"")} (${rr((Ne=t==null?void 0:t.period)==null?void 0:Ne.start_iso)} a ${rr((ct=t==null?void 0:t.period)==null?void 0:ct.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${Oe((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Em: ${Jr(t==null?void 0:t.generated_at)}</div>
    </div>
  </header>

  <section class="block">
    <h2>Resumo de Volume Impresso no Período</h2>
    <div class="kpi-row">
      <div class="kpi"><span>Auditado (Agentes)</span><strong>${j.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${A.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(a.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Usuários Auditados</span><strong>${Number(a.unique_users||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Falhas de Impressão</span><strong>${Number(a.total_errors||0).toLocaleString("pt-BR")}</strong></div>
    </div>
    <div style="font-size:9.5px;color:#526058;background:#F6F9F7;border:1px solid #DCE5DF;border-radius:6px;padding:6px 9px;">
      <strong>Como ler:</strong> <em>Real (SNMP)</em> mede a diferença do contador físico da impressora no período (inclui xerox/cópias e estações ainda sem agente); <em>Auditado (Agentes)</em> soma as impressões rastreadas por usuário nos PCs com Pulso RMM (Event ID 307).
    </div>
  </section>

  <section class="block">
    <h2>1. Quantidade de Impressões por Unidade (${c.length})</h2>
    <table>
      <thead><tr><th>Unidade</th><th>Bairro</th><th class="num">Ativos</th><th class="num">% Total</th><th class="num">Agentes</th><th class="num">Real (SNMP)</th></tr></thead>
      <tbody>${X||'<tr><td colspan="6">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(a.by_printer||[]).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade / Setor</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trab.</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th><th class="num">Contador Vida</th></tr></thead>
      <tbody>${ye||'<tr><td colspan="8">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(a.by_user||[]).length})</h2>
    <table>
      <thead><tr><th>Usuário</th><th>Estações Utilizadas</th><th class="num">Trabalhos</th><th class="num">Falhas</th><th class="num">Páginas</th></tr></thead>
      <tbody>${re||'<tr><td colspan="5">Nenhuma impressão por usuário auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos/conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`}const ea=v.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ta=v.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ss=v.div`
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
`,sa=v.div`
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
`,ie=v.button`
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
`,ar=v.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,Is=v.table`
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
`,ra=v.div`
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
`,nr=v.span`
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
`,aa=v.div`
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
`,na=vs`
  0% { background-position: -220px 0; }
  100% { background-position: 220px 0; }
`,le=v.span`
  display: inline-block;
  width: ${({$w:t})=>t||"56px"};
  height: ${({$h:t})=>t||"22px"};
  border-radius: 5px;
  background: linear-gradient(90deg, #e7ebe8 25%, #f3f5f3 50%, #e7ebe8 75%);
  background-size: 440px 100%;
  animation: ${na} 1.3s ease-in-out infinite;
`,oa=v.div`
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
`,Fs=v.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,Ps=v.div`
  width: min(640px, 96vw);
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
`,Ts=v.div`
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
`,Rt=v.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ie=v.button`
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
`;function Fe({active:t,dir:a}){const c=t&&a==="asc"?"#2D6A4F":"currentColor",j=t&&a==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:c,opacity:t&&a==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:j,opacity:t&&a==="desc"?1:.28})]})}const ia=vs`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,la=vs`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,da=vs`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`,Rs=v.span`
  width: 13px;
  height: 13px;
  border-radius: 999px;
  border: 2px solid ${({$dark:t})=>t?"rgba(45, 106, 79, 0.22)":"rgba(255, 255, 255, 0.35)"};
  border-top-color: ${({$dark:t})=>t?"#2D6A4F":"#FFFFFF"};
  display: inline-block;
  flex-shrink: 0;
  animation: ${ia} 0.72s linear infinite;
`,ca=v.div`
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
    animation: ${la} 1.35s ease-in-out infinite;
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
    animation: ${da} 1.4s linear infinite;
  }
`;function or(t){const c=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!c)return null;const j=[c[1],c[2],c[3],c[4]].map(Number);return j.some(A=>!Number.isInteger(A)||A<0||A>255)?null:((j[0]*256+j[1])*256+j[2])*256+j[3]}function ir(t){if(t!=null&&t.maintenance_mode)return 0;const a=t==null?void 0:t.health_status;return a==="OFFLINE"?4:a==="CRITICAL"?3:a==="WARNING"?2:a==="ONLINE"||a==="NORMAL"?1:0}function yr(t){return String(t||"").trim().replace(/^v/i,"").split("-")[0]}function pa(t){const c=yr(t).split(".").map(Number);return c.length<2||c.some(j=>!Number.isFinite(j))?!1:c[0]>2||c[0]===2&&c[1]>=10}const lr={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:300,toner_warn_pct:15,toner_crit_pct:5,is_color_printer_mode:"AUTO",cost_per_page_mono:"",cost_per_page_color:"",monthly_franchise_pages:"",monthly_fixed_cost:"",sync_approved_printer:!0};function dr({token:t,units:a=[],currentUser:c,scope:j="ALL",networkSyncNonce:A=0,latestDiscoveryEvent:X=null,onOpenUnitInMap:ye,onOpenMachineInMap:re}){var xt,gt,Yt,us,ms,Zt,Jt;const O=j==="PRINTERS",I=j==="NETWORK",[Ne,ct]=i.useState([]),[m,Me]=i.useState(null),[ce,fe]=i.useState({}),[Be,_t]=i.useState(!0),[q,os]=i.useState(""),[ke,is]=i.useState("ALL"),[et,yt]=i.useState("ALL"),[P,Qe]=i.useState("ALL"),[h,Nt]=i.useState({key:"name",dir:"asc"}),[G,Ue]=i.useState(null),[F,ee]=i.useState(null),[ae,z]=i.useState(!1),[$,ne]=i.useState(null),[p,T]=i.useState(lr),[ve,pt]=i.useState(!1),[Se,He]=i.useState(""),[pe,We]=i.useState(!1),[k,ue]=i.useState(""),[S,Ht]=i.useState("AUTO"),[tt,Wt]=i.useState(""),[Ye,ls]=i.useState(!1),[xe,st]=i.useState(!1),[oe,je]=i.useState(0),[Te,Ze]=i.useState(null),[rt,St]=i.useState([]),[U,js]=i.useState(null),[wt,Je]=i.useState(null),[ds,Lt]=i.useState(!1),[qt,Gt]=i.useState(""),[me,cs]=i.useState(null),[J,at]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[$t,Kt]=i.useState(!1),[qe,ut]=i.useState(null),kt=(c==null?void 0:c.role)==="TECH_N1"||(c==null?void 0:c.role)==="ADMIN_N2",ps=(c==null?void 0:c.role)==="ADMIN_N2",Ae=i.useCallback(async()=>{if(t)try{const r=await $e.getNetworkDevices(t);ct(r.devices||[]),Me(r.summary||null),fe(r.unit_probes||{})}catch(r){ee({err:!0,text:r.message||"Erro ao carregar ativos de rede."})}finally{_t(!1)}},[t]);i.useEffect(()=>{Ae()},[Ae,A]),i.useEffect(()=>{!X||!pe||Number(X.unit_id)===Number(k)&&(St(X.discovered||[]),st(!1),je(0),Ze(null),Je({err:!1,text:`Varredura concluída pela sonda ${X.probe_hostname}: ${(X.discovered||[]).length} ativo(s) encontrado(s).`}))},[X,pe,k]),i.useEffect(()=>{if(!xe||!pe){je(0);return}const r=Date.now(),u=setInterval(()=>{const b=Math.floor((Date.now()-r)/1e3);je(b),(b===25||b===45)&&k&&$e.getDiscoveredNetworkDevices(t,k).then(d=>{Array.isArray(d==null?void 0:d.discovered)&&St(d.discovered)}).catch(()=>{}),b>=60&&(st(!1),Ze(null),Je({err:!0,text:"A varredura está demorando mais que o esperado. Verifique se a sonda está online ou tente novamente."}))},1e3);return()=>clearInterval(u)},[xe,pe,k,t]);const Ge=i.useMemo(()=>ze(a,r=>r.name),[a]),mt=i.useMemo(()=>{const r=Ge.find(u=>Number(u.id)===Number(p.unit_id));return ze((r==null?void 0:r.sectors)||[],u=>u.name)},[Ge,p.unit_id]);i.useEffect(()=>{yt("ALL"),Ue(null)},[j]);const nt=i.useMemo(()=>O?Ne.filter(r=>r.device_type==="PRINTER"):I?Ne.filter(r=>r.device_type!=="PRINTER"):Ne,[Ne,O,I]),C=i.useMemo(()=>{var R;let r=0,u=0,b=0,d=0,N=0;const W={PRINTER:0,SWITCH:0,ROUTER:0,ACCESS_POINT:0,UPS:0,OTHER:0};for(const Y of nt){const se=W[Y.device_type]!==void 0?Y.device_type:"OTHER";if(W[se]+=1,Y.device_type==="PRINTER"){const Ce=(R=Y.metrics)==null?void 0:R.min_toner_pct;Ce!=null&&Number(Ce)<=Number(Y.toner_warn_pct??15)&&(N+=1)}Y.maintenance_mode||(Y.health_status==="ONLINE"||Y.health_status==="NORMAL"?r+=1:Y.health_status==="WARNING"?u+=1:Y.health_status==="CRITICAL"?b+=1:Y.health_status==="OFFLINE"&&(d+=1))}return{total:nt.length,online:r,warning:u,critical:b,offline:d,lowTonerCount:N,byType:W}},[nt]),te=(r,u="asc")=>{Nt(b=>b.key===r?{key:r,dir:b.dir==="asc"?"desc":"asc"}:{key:r,dir:u})},At=i.useMemo(()=>{const r=q.trim().toLowerCase(),u=nt.filter(d=>{if(ke!=="ALL"&&Number(d.unit_id)!==Number(ke)||et!=="ALL"&&d.device_type!==et)return!1;if(P!=="ALL"){if(P==="ATTENTION"){if(d.health_status!=="WARNING"&&d.health_status!=="CRITICAL")return!1}else if(d.health_status!==P)return!1}return r?String(d.name||"").toLowerCase().includes(r)||String(d.ip_address||"").toLowerCase().includes(r)||String(d.hostname||"").toLowerCase().includes(r)||String(d.mac_address||"").toLowerCase().includes(r)||String(d.vendor||"").toLowerCase().includes(r)||String(d.model||"").toLowerCase().includes(r)||String(d.unit_name||"").toLowerCase().includes(r)||String(d.sector_name||"").toLowerCase().includes(r):!0}),b=h.dir==="asc"?1:-1;return[...u].sort((d,N)=>{var W,R,Y,se,Ce,it;switch(h.key){case"unit":return(Z(d.unit_name||"",N.unit_name||"")||Z(d.sector_name||"",N.sector_name||"")||Z(d.name||"",N.name||""))*b;case"ip":{const K=or(d.ip_address),V=or(N.ip_address);return K===null&&V===null?Z(d.ip_address||d.hostname||"",N.ip_address||N.hostname||"")*b:K===null?1:V===null?-1:K!==V?(K-V)*b:Z(d.name||"",N.name||"")}case"metric":{if(d.device_type==="PRINTER"&&N.device_type==="PRINTER"){const lt=(W=d.metrics)==null?void 0:W.min_toner_pct,Ct=(R=N.metrics)==null?void 0:R.min_toner_pct,Et=lt!=null&&Number.isFinite(Number(lt))?Number(lt):null,It=Ct!=null&&Number.isFinite(Number(Ct))?Number(Ct):null;if(Et===null&&It===null)return Z(d.name||"",N.name||"");if(Et===null)return 1;if(It===null)return-1;if(Et!==It)return(Et-It)*b}const K=(Y=d.metrics)==null?void 0:Y.ports_up,V=(se=N.metrics)==null?void 0:se.ports_up,B=K!=null&&Number.isFinite(Number(K))?Number(K):null,_e=V!=null&&Number.isFinite(Number(V))?Number(V):null;return B===null&&_e===null?Z(d.name||"",N.name||""):B===null?1:_e===null?-1:(B-_e)*b}case"latency":{const K=d.last_latency_ms??((Ce=d.metrics)==null?void 0:Ce.latency_ms),V=N.last_latency_ms??((it=N.metrics)==null?void 0:it.latency_ms),B=K!=null&&Number.isFinite(Number(K))?Number(K):null,_e=V!=null&&Number.isFinite(Number(V))?Number(V):null;return B===null&&_e===null?Z(d.name||"",N.name||""):B===null?1:_e===null?-1:(B-_e)*b}case"status":{const K=ir(d),V=ir(N);if(K!==V)return(K-V)*b;const B=d.last_seen_at?Date.parse(d.last_seen_at):null,_e=N.last_seen_at?Date.parse(N.last_seen_at):null;return B!==null&&_e!==null&&B!==_e?(_e-B)*b:Z(d.name||"",N.name||"")}case"name":default:return Z(d.name||d.ip_address||"",N.name||N.ip_address||"")*b}})},[nt,q,ke,et,P,h]),Vt=(r=null)=>{var d;const u=(r==null?void 0:r.unit_id)||(ke!=="ALL"?Number(ke):((d=a[0])==null?void 0:d.id)||""),b=(r==null?void 0:r.device_type)||(I?"SWITCH":"PRINTER");ne(null),He(""),T({...lr,unit_id:String(u),sector_id:"",name:(r==null?void 0:r.name)||"",device_type:b,poll_interval_sec:b==="PRINTER"?300:60,ip_address:(r==null?void 0:r.ip_address)||"",hostname:(r==null?void 0:r.hostname)||"",vendor:(r==null?void 0:r.vendor)||"",model:(r==null?void 0:r.model)||"",mac_address:(r==null?void 0:r.mac_address)||"",snmp_community:"public"}),z(!0)},_s=r=>{ne(r),He(""),T({unit_id:String(r.unit_id),sector_id:r.sector_id?String(r.sector_id):"",name:r.name||"",device_type:r.device_type||"PRINTER",ip_address:r.ip_address||"",hostname:r.hostname||"",vendor:r.vendor||"",model:r.model||"",mac_address:r.mac_address||"",check_mode:r.check_mode||"AUTO",snmp_enabled:!!r.snmp_enabled,snmp_version:r.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(r.poll_interval_sec||60),toner_warn_pct:Number(r.toner_warn_pct??15),toner_crit_pct:Number(r.toner_crit_pct??5),is_color_printer_mode:r.is_color_printer_mode||"AUTO",cost_per_page_mono:r.cost_per_page_mono!==null&&r.cost_per_page_mono!==void 0?String(r.cost_per_page_mono):"",cost_per_page_color:r.cost_per_page_color!==null&&r.cost_per_page_color!==void 0?String(r.cost_per_page_color):"",monthly_franchise_pages:r.monthly_franchise_pages!==null&&r.monthly_franchise_pages!==void 0?String(r.monthly_franchise_pages):"",monthly_fixed_cost:r.monthly_fixed_cost!==null&&r.monthly_fixed_cost!==void 0?String(r.monthly_fixed_cost):"",sync_approved_printer:!!r.sync_approved_printer}),z(!0)},Ke=async r=>{r.preventDefault();const u=p.ip_address.trim(),b=p.hostname.trim();if(!u&&!b){He("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}pt(!0),He("");try{const d={unit_id:Number(p.unit_id),sector_id:p.sector_id?Number(p.sector_id):null,name:p.name.trim(),device_type:p.device_type,ip_address:u||null,hostname:b||null,vendor:p.vendor.trim()||null,model:p.model.trim()||null,mac_address:p.mac_address.trim()||null,check_mode:p.check_mode,snmp_enabled:p.snmp_enabled,snmp_version:p.snmp_version,poll_interval_sec:Number(p.poll_interval_sec||(p.device_type==="PRINTER"?300:60)),toner_warn_pct:Number(p.toner_warn_pct||15),toner_crit_pct:Number(p.toner_crit_pct||5),sync_approved_printer:p.sync_approved_printer};p.device_type==="PRINTER"&&(d.is_color_printer=p.is_color_printer_mode==="COLOR"?1:p.is_color_printer_mode==="MONO"?0:null,d.cost_per_page_mono=String(p.cost_per_page_mono??"").trim()===""?null:Number(String(p.cost_per_page_mono).replace(",",".")),d.cost_per_page_color=String(p.cost_per_page_color??"").trim()===""?null:Number(String(p.cost_per_page_color).replace(",",".")),d.monthly_franchise_pages=String(p.monthly_franchise_pages??"").trim()===""?null:Number(p.monthly_franchise_pages),d.monthly_fixed_cost=String(p.monthly_fixed_cost??"").trim()===""?null:Number(String(p.monthly_fixed_cost).replace(",","."))),p.snmp_community.trim()&&(d.snmp_community=p.snmp_community.trim()),$?(await $e.updateNetworkDevice(t,$.id,d),ee({err:!1,text:`Ativo "${d.name}" atualizado com sucesso.`})):(await $e.createNetworkDevice(t,d),ee({err:!1,text:`Ativo "${d.name}" cadastrado e agendado para 1ª sondagem imediata.`})),z(!1),await Ae()}catch(d){He(d.message||"Falha ao salvar ativo de rede.")}finally{pt(!1)}},ot=i.useCallback(async r=>{if(r){ls(!0);try{const u=await $e.getDiscoveredNetworkDevices(t,r);St(u.discovered||[]),js(u.probe||null)}catch(u){Je({err:!0,text:u.message})}finally{ls(!1)}}},[t]),M=i.useMemo(()=>{if(!U)return null;if(S!=="AUTO"){const r=(U.candidates||[]).find(u=>String(u.id)===String(S));if(r)return r}return U.elected_machine||null},[U,S]),ht=!!(S!=="AUTO"&&M&&String(M.id)===String(S)),Re=ht?pa(M.agent_version):!!(U!=null&&U.capable),Q=yr(M==null?void 0:M.agent_version),we=()=>{var u;const r=String(ke!=="ALL"?ke:((u=a[0])==null?void 0:u.id)||"");ue(r),Ht("AUTO"),Wt(""),Je(null),st(!1),je(0),Ze(null),We(!0),r&&ot(r)},ys=async()=>{var r,u;if(k){st(!0),je(0),Ze(null),Je(null);try{const b=await $e.triggerUnitNetworkDiscovery(t,k,{subnet_cidr:tt.trim()||null,probe_machine_id:S!=="AUTO"?Number(S):null});Ze(b.probe_machine||(U==null?void 0:U.elected_machine)||null),Je({err:!1,text:`Descoberta enviada para a sonda ${((r=b.probe_machine)==null?void 0:r.hostname)||""} (${((u=b.probe_machine)==null?void 0:u.ip_address)||"LAN"}). Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(b){st(!1),je(0),Ze(null),Je({err:!0,text:b.message})}}},Qt=i.useCallback(async r=>{var u,b,d;if(r){ut(null);try{const N=await $e.getUnitProbeSettings(t,r);cs(N),at({probe_mode:((u=N.settings)==null?void 0:u.probe_mode)||"AUTO",preferred_machine_id:(b=N.settings)!=null&&b.preferred_machine_id?String(N.settings.preferred_machine_id):"",subnet_cidr:((d=N.settings)==null?void 0:d.subnet_cidr)||"",default_snmp_community:""})}catch(N){ut({err:!0,text:N.message})}}},[t]),ge=()=>{var u;const r=String(ke!=="ALL"?ke:((u=a[0])==null?void 0:u.id)||"");Gt(r),Lt(!0),r&&Qt(r)},Xe=async r=>{if(r.preventDefault(),!!qt){Kt(!0),ut(null);try{const u={probe_mode:J.probe_mode,preferred_machine_id:J.preferred_machine_id?Number(J.preferred_machine_id):null,subnet_cidr:J.subnet_cidr.trim()||null};J.default_snmp_community.trim()&&(u.default_snmp_community=J.default_snmp_community.trim());const b=await $e.updateUnitProbeSettings(t,qt,u);cs(b),ut({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await Ae()}catch(u){ut({err:!0,text:u.message})}finally{Kt(!1)}}},H=async(r,u)=>{var b;r.stopPropagation();try{const d=await $e.probeNetworkDeviceNow(t,u);ee({err:!1,text:`Sondagem imediata agendada na sonda ${((b=d.probe_machine)==null?void 0:b.hostname)||"da unidade"}.`})}catch(d){ee({err:!0,text:d.message})}},he=r=>{const u=r.metrics||{};if(r.device_type==="PRINTER"){const b=Number(r.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[r.queue_count," na fila"]}):null,d=Number(r.audited_pages_today||0)===0&&Number(r.snmp_pages_today||0)>0?`${r.snmp_pages_today} página(s) registradas hoje via sonda SNMP (sem agente nas estações do setor)`:Number(r.snmp_pages_today||0)>Number(r.audited_pages_today||0)?`${r.snmp_pages_today} via SNMP (${r.audited_pages_today} auditada(s) por usuário)`:void 0,N=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[u.page_count?`${Number(u.page_count).toLocaleString("pt-BR")} págs`:"",u.page_count&&Number(r.pages_today||0)>0?" · ":"",Number(r.pages_today||0)>0?e.jsxs("span",{title:d,children:[r.pages_today," hoje"]}):"",r.is_color_printer&&e.jsx("span",{title:"Impressora colorida (CMYK)",style:{display:"inline-block",marginLeft:5,padding:"0 4px",borderRadius:3,background:"rgba(37, 99, 235, 0.1)",color:"#1D4ED8",fontSize:"0.59rem",fontWeight:700},children:"Color"}),b]});if(u.min_toner_pct!==null&&u.min_toner_pct!==void 0){const R=Number(u.min_toner_pct),Y=R<=Number(r.toner_crit_pct??5)?"#C81E1E":R<=Number(r.toner_warn_pct??15)?"#D97706":"#1F7A54",se=r.toner_days_remaining!==null&&r.toner_days_remaining!==void 0?Number(r.toner_days_remaining):null;return e.jsxs("div",{children:[e.jsxs(aa,{$color:Y,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${R}%`}})}),e.jsxs("span",{className:"txt",children:[R,"%"]}),se!==null&&se>0&&e.jsxs("span",{title:`Estimativa de autonomia com base no consumo médio diário (~${se} dia(s))`,style:{fontSize:"0.64rem",fontWeight:700,color:se<=3?"#C81E1E":se<=7?"#B45309":"#64748B",fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:["· ~",se,"d"]})]}),N]})}const W=Array.isArray(u.toners)&&u.toners.some(R=>String((R==null?void 0:R.status)||"").toUpperCase()==="OK"||!!(R!=null&&R.label));return e.jsxs("div",{children:[e.jsx("span",{style:{color:W?"#1F7A54":"#64748B",fontSize:"0.73rem",fontWeight:W?600:400},children:W?"Toner OK":u.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(u.page_count||0)>0||Number(r.pages_today||0)>0||Number(r.queue_count||0)>0)&&N]})}return r.device_type==="SWITCH"||r.device_type==="ROUTER"||r.device_type==="ACCESS_POINT"?u.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[u.ports_up??0,"/",u.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):r.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:u.on_battery?"#C81E1E":"#166534"},children:u.on_battery?"Em bateria":"Rede elétrica"}),u.battery_pct!==null&&u.battery_pct!==void 0?` · ${u.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(u.open_ports)&&u.open_ports.length>0?`Portas ${u.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(ea,{"data-network-devices-view":"true",children:[e.jsxs(ta,{children:[e.jsxs(ss,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",O?"Impressoras monitoradas":I?"Ativos de rede":"Ativos monitorados"]}),Be&&!m?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(le,{$w:"48px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(le,{$w:"126px",$h:"11px"})})]}):O?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:C.total}),e.jsx("span",{className:"k-sub",children:C.lowTonerCount>0?`${C.lowTonerCount} com toner baixo`:"Todas com suprimento OK"})]}):I?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:C.total}),e.jsxs("span",{className:"k-sub",children:[C.byType.SWITCH+C.byType.ROUTER+C.byType.ACCESS_POINT," ","rede · ",C.byType.UPS," nobreak",C.byType.OTHER>0?` · ${C.byType.OTHER} outro(s)`:""]})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(m==null?void 0:m.total)??Ne.length}),e.jsxs("span",{className:"k-sub",children:[((xt=m==null?void 0:m.by_type)==null?void 0:xt.PRINTER)||0," imp ·"," ",(((gt=m==null?void 0:m.by_type)==null?void 0:gt.SWITCH)||0)+(((Yt=m==null?void 0:m.by_type)==null?void 0:Yt.ROUTER)||0)+(((us=m==null?void 0:m.by_type)==null?void 0:us.ACCESS_POINT)||0)," ","rede · ",((ms=m==null?void 0:m.by_type)==null?void 0:ms.UPS)||0," nobreak",Number(((Zt=m==null?void 0:m.by_type)==null?void 0:Zt.OTHER)||0)>0?` · ${m.by_type.OTHER} outro(s)`:""]})]})]}),e.jsxs(ss,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),Be&&!m?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(le,{$w:"44px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(le,{$w:"104px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:j==="ALL"?(m==null?void 0:m.online)??C.online:C.online}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]})]}),e.jsxs(ss,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",I?"Alertas ativos":"Alertas / Toner"]}),Be&&!m?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(le,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(le,{$w:"120px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:j==="ALL"?(m==null?void 0:m.open_alerts)??C.warning+C.critical:C.warning+C.critical}),e.jsxs("span",{className:"k-sub",children:[C.warning+C.critical," ",O?"impressora(s)":"ativo(s)"," em atenção/crítico"]})]})]}),e.jsxs(ss,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),Be&&!m?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(le,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(le,{$w:"116px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:j==="ALL"?(m==null?void 0:m.offline)??C.offline:C.offline}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]})]}),e.jsxs(ss,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),Be&&!m?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(le,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(le,{$w:"92px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(m==null?void 0:m.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",a.length," unidade(s)"]})]})]})]}),F&&e.jsx(Rt,{$err:F.err,children:F.text}),e.jsxs(sa,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(fs,{size:14})}),e.jsx("input",{type:"text","aria-label":O?"Buscar impressora por nome, IP, hostname, modelo ou unidade":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:O?"Buscar impressora por nome, IP, modelo, MAC ou setor...":"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:q,onChange:r=>os(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:ke,onChange:r=>is(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Ge.length,")"]}),Ge.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]}),!O&&e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:et,onChange:r=>yt(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),ze(Object.entries(Tt).filter(([r])=>!I||r!=="PRINTER"),([,r])=>r.label).map(([r,u])=>e.jsx("option",{value:r,children:u.label},r))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:P,onChange:r=>Qe(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(ie,{type:"button",onClick:Ae,title:"Atualizar lista",children:[e.jsx(Gs,{size:14})," Atualizar"]}),kt&&e.jsxs(ie,{type:"button",onClick:we,"data-netdev-action":"discover",children:[e.jsx($s,{size:14})," Descobrir na LAN"]}),ps&&e.jsxs(ie,{type:"button",onClick:ge,"data-netdev-action":"probes",children:[e.jsx(Or,{size:14})," Sondas"]}),kt&&e.jsxs(ie,{type:"button",$primary:!0,onClick:()=>Vt(),"data-netdev-action":"create",children:[e.jsx(ks,{size:14})," ",O?"Cadastrar impressora":"Cadastrar ativo"]})]})]}),e.jsx(ar,{children:Be?e.jsxs(Is,{"aria-busy":"true","aria-label":"Carregando ativos de rede",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":h.key==="name"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="name",onClick:()=>te("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Fe,{active:h.key==="name",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="unit"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="unit",onClick:()=>te("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Fe,{active:h.key==="unit",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="ip"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="ip",onClick:()=>te("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Fe,{active:h.key==="ip",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="metric"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="metric",onClick:()=>te("metric","asc"),title:O?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Fe,{active:h.key==="metric",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="latency"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="latency",onClick:()=>te("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Fe,{active:h.key==="latency",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="status"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="status",onClick:()=>te("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Fe,{active:h.key==="status",dir:h.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:[1,2,3,4].map(r=>e.jsxs("tr",{style:{cursor:"default"},children:[e.jsx("td",{children:e.jsx(le,{$w:"150px",$h:"16px"})}),e.jsx("td",{children:e.jsx(le,{$w:"118px",$h:"15px"})}),e.jsx("td",{children:e.jsx(le,{$w:"96px",$h:"15px"})}),e.jsx("td",{children:e.jsx(le,{$w:"84px",$h:"15px"})}),e.jsx("td",{children:e.jsx(le,{$w:"64px",$h:"15px"})}),e.jsx("td",{children:e.jsx(le,{$w:"58px",$h:"18px"})}),e.jsx("td",{style:{textAlign:"right"},children:e.jsx(le,{$w:"56px",$h:"22px"})})]},r))})]}):At.length===0?e.jsxs(oa,{children:[e.jsx("h3",{children:O?"Nenhuma impressora encontrada neste filtro":"Nenhum ativo de rede cadastrado neste filtro"}),e.jsx("p",{children:O?"Use Descobrir na LAN para encontrar impressoras SNMP/IPP na rede da unidade ou cadastre manualmente pelo IP ou hostname.":"Use Descobrir na LAN para varrer automaticamente switches, roteadores, access points e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo hostname ou IP privado."}),kt&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(ie,{type:"button",onClick:we,children:[e.jsx($s,{size:14})," Descobrir na LAN"]}),e.jsxs(ie,{type:"button",$primary:!0,onClick:()=>Vt(),children:[e.jsx(ks,{size:14})," ",O?"Cadastrar impressora":"Cadastrar ativo"]})]})]}):e.jsxs(Is,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":h.key==="name"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="name",onClick:()=>te("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Fe,{active:h.key==="name",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="unit"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="unit",onClick:()=>te("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Fe,{active:h.key==="unit",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="ip"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="ip",onClick:()=>te("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Fe,{active:h.key==="ip",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="metric"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="metric",onClick:()=>te("metric","asc"),title:O?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Fe,{active:h.key==="metric",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="latency"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="latency",onClick:()=>te("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Fe,{active:h.key==="latency",dir:h.dir})]})}),e.jsx("th",{"aria-sort":h.key==="status"?h.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ie,{type:"button",$active:h.key==="status",onClick:()=>te("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Fe,{active:h.key==="status",dir:h.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:At.map(r=>{const u=Tt[r.device_type]||Tt.OTHER,b=r.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Ys[r.health_status]||Ys.UNKNOWN,d=ce[r.unit_id];return e.jsxs("tr",{onClick:()=>Ue(r.id),"data-netdev-row":r.id,children:[e.jsx("td",{children:e.jsxs(ra,{$tint:u.color,children:[e.jsx("span",{className:"ico-box",children:zr(r.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:r.name}),e.jsxs("div",{className:"meta",children:[u.short,r.vendor||r.model?` · ${[r.vendor,r.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:r.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:r.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(jr,{size:11})," ",r.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:r.ip_address||r.hostname||"Aguardando DHCP"}),r.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:r.hostname&&r.ip_address?`${r.hostname}${r.mac_address?` · ${r.mac_address}`:""}`:r.mac_address||(r.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:he(r)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:r.latency_ms!==null&&r.latency_ms!==void 0?`${r.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:d!=null&&d.elected_machine?`Sonda: ${d.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(nr,{$bg:b.bg,$fg:b.fg,$dot:b.dot,children:[e.jsx("span",{className:"dot"}),b.label]})}),e.jsx("td",{style:{textAlign:"right"},children:kt&&e.jsxs(ie,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:N=>H(N,r.id),children:[e.jsx(Gs,{size:12})," Testar"]})})]},r.id)})})]})}),G&&e.jsx(Mr,{token:t,deviceId:G,currentUser:c,syncNonce:A,onClose:()=>Ue(null),onEditDevice:r=>{Ue(null),_s(r)},onDeletedDevice:()=>{Ue(null),Ae()},onUpdatedDevice:()=>Ae(),onOpenUnitInMap:ye,onOpenProbeMachine:re}),ae&&e.jsx(Fs,{onClick:()=>z(!1),children:e.jsxs(Ps,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:$?`Editar ativo: ${$.name}`:"Cadastrar ativo de rede"}),e.jsx(ie,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>z(!1),children:e.jsx(de,{size:14})})]}),e.jsxs("form",{onSubmit:Ke,children:[e.jsxs("div",{className:"m-body",children:[Se&&e.jsx(Rt,{$err:!0,children:Se}),e.jsxs(Ts,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:p.unit_id,onChange:r=>T({...p,unit_id:r.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),Ge.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:p.sector_id,onChange:r=>T({...p,sector_id:r.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),mt.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:p.device_type,onChange:r=>{const u=r.target.value,b=Number(p.poll_interval_sec),d=!$&&(b===60||b===300||!b)?u==="PRINTER"?300:60:p.poll_interval_sec;T({...p,device_type:u,poll_interval_sec:d})},children:ze(Object.entries(Tt),([,r])=>r.label).map(([r,u])=>e.jsx("option",{value:r,children:u.label},r))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:p.name,onChange:r=>T({...p,name:r.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:p.hostname,onChange:r=>T({...p,hostname:r.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",p.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!p.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:p.ip_address,onChange:r=>T({...p,ip_address:r.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:p.check_mode,onChange:r=>T({...p,check_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:p.mac_address,onChange:r=>T({...p,mac_address:r.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:p.vendor,onChange:r=>T({...p,vendor:r.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:p.model,onChange:r=>T({...p,model:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:$?"(deixe vazio para manter atual)":"public",value:p.snmp_community,onChange:r=>T({...p,snmp_community:r.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:p.poll_interval_sec,onWheel:r=>r.currentTarget.blur(),onChange:r=>T({...p,poll_interval_sec:r.target.value})})]}),p.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:p.toner_warn_pct,onWheel:r=>r.currentTarget.blur(),onChange:r=>T({...p,toner_warn_pct:r.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:p.toner_crit_pct,onWheel:r=>r.currentTarget.blur(),onChange:r=>T({...p,toner_crit_pct:r.target.value})})]}),e.jsxs("label",{children:["Tipo de Impressora (Cor)",e.jsxs("select",{value:p.is_color_printer_mode||"AUTO",onChange:r=>T({...p,is_color_printer_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (detecta CMYK)"}),e.jsx("option",{value:"MONO",children:"Monocromática (P&B)"}),e.jsx("option",{value:"COLOR",children:"Colorida (P&B + Cor)"})]})]}),e.jsxs("label",{children:["Franquia Mensal (págs, opcional)",e.jsx("input",{type:"number",min:0,max:1e7,placeholder:"Ex: 5000",value:p.monthly_franchise_pages,onWheel:r=>r.currentTarget.blur(),onChange:r=>T({...p,monthly_franchise_pages:r.target.value})})]}),e.jsxs("label",{children:["Custo por Página P&B (R$, opcional)",e.jsx("input",{type:"number",step:"0.0001",min:0,max:50,placeholder:"Ex: 0.08",value:p.cost_per_page_mono,onWheel:r=>r.currentTarget.blur(),onChange:r=>T({...p,cost_per_page_mono:r.target.value})})]}),e.jsxs("label",{children:["Custo por Página Colorida (R$, opcional)",e.jsx("input",{type:"number",step:"0.0001",min:0,max:100,placeholder:"Ex: 0.45",value:p.cost_per_page_color,onWheel:r=>r.currentTarget.blur(),onChange:r=>T({...p,cost_per_page_color:r.target.value})})]}),e.jsxs("label",{className:"full",children:["Custo Fixo Mensal / Locação (R$, opcional)",e.jsx("input",{type:"number",step:"0.01",min:0,max:1e5,placeholder:"Ex: 350.00",value:p.monthly_fixed_cost,onWheel:r=>r.currentTarget.blur(),onChange:r=>T({...p,monthly_fixed_cost:r.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:p.sync_approved_printer,onChange:r=>T({...p,sync_approved_printer:r.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ie,{type:"button",onClick:()=>z(!1),children:"Cancelar"}),e.jsx(ie,{type:"submit",$primary:!0,disabled:ve,children:ve?"Salvando...":$?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),pe&&e.jsx(Fs,{onClick:()=>We(!1),children:e.jsxs(Ps,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(ie,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>We(!1),children:e.jsx(de,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Ts,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:k,onChange:r=>{ue(r.target.value),Ht("AUTO"),ot(r.target.value)},children:Ge.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Computador Sonda (Sub-rede)",e.jsxs("select",{value:S,onChange:r=>Ht(r.target.value),children:[e.jsxs("option",{value:"AUTO",children:["Automático (",U!=null&&U.elected_machine?`${U.elected_machine.hostname} · ${U.elected_machine.ip_address||"LAN"}`:"Sonda eleita",")"]}),ze(((U==null?void 0:U.candidates)||[]).filter(r=>String(r.health_status||"").toUpperCase()!=="OFFLINE"),r=>r.hostname).map(r=>{const u=String(r.ip_address||"").trim().split("."),b=u.length===4?` · sub-rede ${u[0]}.${u[1]}.${u[2]}.0/24`:"";return e.jsxs("option",{value:String(r.id),children:[r.hostname," (",r.ip_address||"sem IP",b,")"]},r.id)})]})]}),e.jsxs("label",{className:"full",children:["Sub-rede /24 (opcional — vazio usa a rede da sonda escolhida)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:tt,onChange:r=>Wt(r.target.value)})]})]}),e.jsx("p",{style:{margin:"0",fontSize:"0.74rem",color:"#64748B",lineHeight:1.4},children:"No monitoramento contínuo após cadastrar o equipamento, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline quando há múltiplas redes na unidade."}),U&&e.jsx(Rt,{$err:!M,children:M?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:ht?"Sonda selecionada:":"Sonda automática da unidade:"})," ",M.hostname,M.ip_address?` · ${M.ip_address}`:"",Q?` · Agente v${Q}`:"",!Re&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Br,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),!xe&&wt&&e.jsx(Rt,{$err:wt.err,children:wt.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B",display:"inline-flex",alignItems:"center",gap:6},children:Ye&&!xe?e.jsxs(e.Fragment,{children:[e.jsx(Rs,{$dark:!0,"aria-hidden":"true"}),"Carregando últimos equipamentos descobertos…"]}):xe?`Varrendo a rede local… (${oe}s)`:`${rt.length} equipamento(s) descoberto(s)`}),e.jsx(ie,{type:"button",$primary:!0,disabled:xe||!M,onClick:ys,children:xe?e.jsxs(e.Fragment,{children:[e.jsx(Rs,{"aria-hidden":"true"}),e.jsxs("span",{children:["Varrendo LAN… ",oe,"s"]})]}):e.jsxs(e.Fragment,{children:[e.jsx($s,{size:14})," Iniciar varredura"]})})]}),xe&&e.jsxs(ca,{role:"status","aria-live":"polite",children:[e.jsx("div",{className:"scan-track","aria-hidden":"true",children:e.jsx("div",{className:"scan-bar"})}),e.jsxs("div",{className:"scan-top",children:[e.jsxs("span",{className:"scan-title",children:[e.jsx(Rs,{$dark:!0,"aria-hidden":"true"}),oe<4?"Acionando sonda na rede local…":oe<13?"Varrendo endereços IP, portas e SNMP…":"Consolidando modelos, fabricantes e endereços MAC…"]}),e.jsxs("span",{className:"scan-time",children:[oe,"s"]})]}),e.jsxs("div",{className:"scan-sub",children:["Sonda: ",e.jsx("strong",{children:(Te==null?void 0:Te.hostname)||(M==null?void 0:M.hostname)||"automática"}),Te!=null&&Te.ip_address||M!=null&&M.ip_address?` (${(Te==null?void 0:Te.ip_address)||(M==null?void 0:M.ip_address)})`:"",tt.trim()?` · Sub-rede ${tt.trim()}`:"",". Costuma levar entre 10 e 25 segundos."]}),rt.length===0&&e.jsxs("div",{className:"scan-skeletons","aria-hidden":"true",children:[e.jsx("div",{className:"skel-row"}),e.jsx("div",{className:"skel-row"}),e.jsx("div",{className:"skel-row"})]})]}),rt.length>0&&e.jsx(ar,{style:{opacity:xe?.52:1,transition:"opacity 180ms ease"},children:e.jsxs(Is,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:rt.map(r=>{const u=Tt[r.suggested_type]||Tt.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[r.ip_address,r.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:r.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:u.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[r.vendor,r.model||r.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(r.open_ports||[]).join(", ")||"—",r.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:r.already_monitored?e.jsxs(nr,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(_r,{size:11})," Monitorado"]}):e.jsxs(ie,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{We(!1);const b=String(r.hostname_hint||"").trim(),d=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(b)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(b)?b:"";Vt({unit_id:Number(k),device_type:r.suggested_type,ip_address:r.ip_address,hostname:d,mac_address:r.mac_address||"",vendor:r.vendor||"",model:r.model||"",name:r.hostname_hint||`${u.short} ${r.vendor||r.ip_address}`.trim()})},children:[e.jsx(ks,{size:12})," Monitorar"]})})]},r.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(ie,{type:"button",onClick:()=>We(!1),children:"Fechar"})})]})}),ds&&e.jsx(Fs,{onClick:()=>Lt(!1),children:e.jsxs(Ps,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(ie,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Lt(!1),children:e.jsx(de,{size:14})})]}),e.jsxs("form",{onSubmit:Xe,children:[e.jsxs("div",{className:"m-body",children:[qe&&e.jsx(Rt,{$err:qe.err,children:qe.text}),e.jsxs(Ts,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:qt,onChange:r=>{Gt(r.target.value),Qt(r.target.value)},children:Ge.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:J.probe_mode,onChange:r=>at({...J,probe_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:J.preferred_machine_id,onChange:r=>at({...J,preferred_machine_id:r.target.value}),disabled:J.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),ze((me==null?void 0:me.candidates)||[],r=>r.hostname).map(r=>e.jsxs("option",{value:r.id,children:[r.hostname," (",r.ip_address," · ",r.health_status,")"]},r.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:J.subnet_cidr,onChange:r=>at({...J,subnet_cidr:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(Jt=me==null?void 0:me.settings)!=null&&Jt.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:J.default_snmp_community,onChange:r=>at({...J,default_snmp_community:r.target.value})})]})]}),me&&e.jsx(Rt,{$err:!me.elected_machine,children:me.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",me.elected_machine.hostname," (",me.elected_machine.ip_address,") · ",me.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ie,{type:"button",onClick:()=>Lt(!1),children:"Fechar"}),e.jsx(ie,{type:"submit",$primary:!0,disabled:$t,children:$t?"Salvando...":"Salvar configuração"})]})]})]})})]})}const ua=v.div`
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
`,ma=v.div`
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
`,Ve=v.button`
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
`,Nr=v.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ns=v.div`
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
`,ha=v.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,cr=v.div`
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
`,pr=v.div`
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
`,Ds=v.button`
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
`,ur=v.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,mr=v.button`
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
`,xa=v.div`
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
`,ga=v(Nr)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ba=v.button`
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
`,fa=v.div`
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
`,hr=v.div`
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
`,rs=v.button`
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
`,Os=v.div`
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
`;v.button`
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
`;const va=v.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,ja=v.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:a})=>t?a?"rgba(185, 28, 28, 0.45)":"rgba(45, 106, 79, 0.45)":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$warn:a})=>t?a?"rgba(185, 28, 28, 0.1)":"rgba(45, 106, 79, 0.1)":"#FFFFFF"};
  color: ${({$active:t,$warn:a,theme:c})=>t?a?"#B91C1C":c.colors.brandPrimary:c.colors.textSecondary};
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
`,_a=v.button`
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
`,zs=v.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Ms=v.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,Bs=v.table`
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
`,Pe=v.span`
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
`,ya=v.button`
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
`,Na=v.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,Sa=v.button`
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
`,wa=v.div`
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
`,Us=v.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$danger:t,$accent:a,theme:c})=>t?c.colors.status.CRITICAL:a?c.colors.brandPrimary:c.colors.textPrimary};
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
`,La=v.button`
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
`,$a=v.div`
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
`,ka=v.div`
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
`,as=v(ns).attrs({as:"button",type:"button"})`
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
    background: ${({$active:t,$color:a,theme:c})=>t?`${a||"#2D6A4F"}1A`:c.colors.bgSurfaceSubtle};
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
`,Aa=v.div`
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
`,Ca=v.div`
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
`,Ea=v.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`,gs=v.span`
  font-weight: 700;
  color: ${({$critical:t})=>t?"#B91C1C":"#92400E"};
`,Ia=v.button`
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
`,Dt=v.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:a,theme:c})=>t?c.colors.status.CRITICAL:a?c.colors.brandPrimary:c.colors.textSecondary};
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
`,Ot=v.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Hs=v.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Ws=v.div`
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
`,xr=v.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:a,theme:c})=>t?a?"rgba(180, 83, 9, 0.45)":c.colors.brandPrimary:c.colors.borderSubtle};
  background: ${({$active:t,$warn:a})=>t?a?"rgba(180, 83, 9, 0.11)":"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$active:t,$warn:a,theme:c})=>t?a?"#B45309":c.colors.brandPrimary:c.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({$warn:t,theme:a})=>t?"#B45309":a.colors.brandPrimary};
    color: ${({$warn:t,theme:a})=>t?"#B45309":a.colors.brandPrimary};
  }
`;function Fa(t,a){if(!a||a==="ALL")return!0;const c=jt(t);if(a==="UNKNOWN")return c<=0;const j=Number(a);return!Number.isFinite(j)||j<=0?!0:c===j}function Pa(t,a){if(!a||a==="ALL")return!0;const c=String((t==null?void 0:t.disk_type)||"").toLowerCase();return a==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(c):a==="NVME"?c.includes("nvme"):a==="SSD"?c.includes("ssd")||c.includes("nvme"):!0}function Ta(t,a){if(!a||a==="ALL")return!0;const c=String((t==null?void 0:t.os_version)||"").toLowerCase();return a==="WIN11"?/windows\s*11/.test(c):a==="WIN10"?/windows\s*10/.test(c):a==="SERVER"?/server/.test(c):a==="OTHER"?!/windows\s*11/.test(c)&&!/windows\s*10/.test(c)&&!/server/.test(c):!0}const Le={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},qs={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",ram_gb:"Memória RAM",disk_total_gb:"Disco total",disk_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},Ks=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|chassis|sku|invalid|n\/a|-+|0+|system manufacturer)$/i;function Ra(t,a,c){const j=[t,a];for(const X of j){const ye=_(String(X||"")).trim();if(ye&&!Ks.test(ye))return ye}const A=_(String(c||"")).trim();return A&&!Ks.test(A)?A:"Modelo não informado"}function Da(t){const a=Ut(t);if(!a.hasValidLastSeen||a.offlineSeconds===null)return"Sem comunicação registrada";const c=a.offlineSeconds;if(c<60)return"Desligado agora";const j=Math.floor(c/60);if(j<60)return`Desligado há ${j}m`;const A=Math.floor(j/60);if(A<24)return`Desligado há ${A}h`;const X=Math.floor(A/24);return`Sem comunicação há ${X} ${X===1?"dia":"dias"}`}function gr(t){const c=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!c)return null;const j=[c[1],c[2],c[3],c[4]].map(Number);return j.some(A=>!Number.isInteger(A)||A<0||A>255)?null:((j[0]*256+j[1])*256+j[2])*256+j[3]}function br(t){if(!(t!=null&&t.last_seen_at))return null;const a=Date.parse(t.last_seen_at);return Number.isFinite(a)?a:null}function fr(t){const a=t==null?void 0:t.health_status;if(a==="CRITICAL")return{rank:4,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(a==="WARNING")return{rank:3,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(a==="OFFLINE"){const j=Ut(t).offlineSeconds;return{rank:2,detail:j===null?Number.MAX_SAFE_INTEGER:j}}return{rank:1,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))}}const zt=v.button`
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
`;function Mt({active:t,dir:a}){const c=t&&a==="asc"?"#2D6A4F":"currentColor",j=t&&a==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:c,opacity:t&&a==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:j,opacity:t&&a==="desc"?1:.28})]})}function Oa(t){const a={cpu:!1,ram:!1,disk:!1,extraLabel:null},c=t==null?void 0:t.health_status;if(c!=="WARNING"&&c!=="CRITICAL")return a;const j=Number((t==null?void 0:t.cpu_usage_pct)||0),A=Number((t==null?void 0:t.ram_usage_pct)||0),X=Number((t==null?void 0:t.disk_usage_pct)||0),ye=Number((t==null?void 0:t.cpu_temp_c)||0),re=String((t==null?void 0:t.health_reason)||"").trim();if(j>=80&&(a.cpu=!0),A>=80&&(a.ram=!0),X>=80&&(a.disk=!0),/cpu|processador/i.test(re)&&(a.cpu=!0),/ram|mem[oó]ria/i.test(re)&&(a.ram=!0),/disco|disk|armazen/i.test(re)&&(a.disk=!0),ye>=75||/temp/i.test(re)?a.extraLabel=ye>0?`Temp ${Math.round(ye)}°C`:"Temp":/spooler/i.test(re)&&(a.extraLabel="Spooler"),!a.cpu&&!a.ram&&!a.disk&&!a.extraLabel){const O=Math.max(j,A,X);O>0?X===O?a.disk=!0:A===O?a.ram=!0:a.cpu=!0:re&&!/normal/i.test(re)&&(a.extraLabel=re.length>22?`${re.slice(0,21)}…`:re)}return a}const za=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function Bt(t,a){if(a==null||a==="")return"—";const c=String(t||"").toLowerCase();if(c==="ram_total_mb"){const j=Number(a);if(Number.isFinite(j)&&j>0){const A=jt({ram_total_mb:j});return A?`${A} GB (${j} MB)`:`${j} MB`}}if(c==="ram_total_gb"||c==="disk_total_gb"){const j=Number(a);if(Number.isFinite(j)&&j>0)return`${j} GB`}return String(a)}function vr(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function dt(t){let a=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(a)&&(a=`'${a}`),`"${a.replace(/"/g,'""')}"`}function bs(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?"—":a.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function Ua({token:t,units:a=[],allMachines:c=[],networkDevices:j=[],networkSyncNonce:A=0,softwareSyncNonce:X=0,hardwareSyncNonce:ye=0,initialTab:re=null,onConsumeInitialTab:O=null,filterRequest:I=null,onConsumeFilterRequest:Ne=null,unseenHardwareCount:ct=0,onMarkHardwareChangesSeen:m=null,latestDiscoveryEvent:Me=null,currentUser:ce,latestAgentVersion:fe="2.10.0-native-exe",inspectedMachineId:Be=null,onInspectMachine:_t=null,onOpenMachineInMap:q,onOpenUnitInMap:os,onUpdateLocation:ke,onRevokeMachine:is,onDeleteMachine:et,onRefreshFleet:yt}){var Vs,Qs;const[P,Qe]=i.useState("EQUIPMENT"),[h,Nt]=i.useState(""),[G,Ue]=i.useState("ALL"),[F,ee]=i.useState("ALL"),[ae,z]=i.useState("ALL"),[$,ne]=i.useState("ALL"),[p,T]=i.useState("ALL"),[ve,pt]=i.useState("ALL"),[Se,He]=i.useState("ALL"),[pe,We]=i.useState("ALL"),[k,ue]=i.useState("ALL"),[S,Ht]=i.useState({key:"hostname",dir:"asc"}),[tt,Wt]=i.useState(!1),[Ye,ls]=i.useState(()=>{try{const s=window.localStorage.getItem("pulso_inv_charts_open");return s===null?!0:s==="1"}catch{return!0}}),[xe,st]=i.useState("CHARTS"),[oe,je]=i.useState(null),[Te,Ze]=i.useState(""),[rt,St]=i.useState([]),[U,js]=i.useState("HARDWARE"),[wt,Je]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[ds,Lt]=i.useState(0),[qt,Gt]=i.useState(!1),[me,cs]=i.useState(""),[J,at]=i.useState([]),[$t,Kt]=i.useState([]),[qe,ut]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[kt,ps]=i.useState(!1),[Ae,Ge]=i.useState(""),[mt,nt]=i.useState("ALL"),[C,te]=i.useState("ALL"),[At,Vt]=i.useState("ALPHA"),[_s,Ke]=i.useState(null),[ot,M]=i.useState("INSTALLED"),[ht,Re]=i.useState(""),[Q,we]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[ys,Qt]=i.useState(null),[ge,Xe]=i.useState({open:!1,machine:null,busy:!1,error:""}),[H,he]=i.useState({open:!1,preset:"30D",startDate:"",endDate:"",unitId:"ALL",sectorId:"ALL",busy:!1,error:""}),xt=(ce==null?void 0:ce.role)==="ADMIN_N2",gt=(ce==null?void 0:ce.role)==="DEMO",Yt=xt||(ce==null?void 0:ce.role)==="TECH_N1",us=i.useMemo(()=>j.filter(s=>s.device_type==="PRINTER").length,[j]),ms=i.useMemo(()=>j.filter(s=>s.device_type!=="PRINTER").length,[j]),Zt=async()=>{if(t){Gt(!0);try{const s=await $e.getInventoryChanges(t,{category:U,limit:200});St(s.changes||[]),s.counts&&Je(n=>({...n,...s.counts})),typeof s.latest_hardware_change_id=="number"&&Lt(s.latest_hardware_change_id)}catch{St([])}finally{Gt(!1)}}};i.useEffect(()=>{Zt()},[t,U,ye]),i.useEffect(()=>{re==="CHANGES"&&(Qe("CHANGES"),O==null||O())},[re,O]),i.useEffect(()=>{I!=null&&I.nonce&&(Qe(I.tab||"EQUIPMENT"),Nt(I.search||""),Ue("ALL"),ee(I.unitId?String(I.unitId):"ALL"),z("ALL"),ne(I.status||"ALL"),T(I.chassis||"ALL"),pt(I.ram||"ALL"),He(I.diskType||"ALL"),We(I.os||"ALL"),ue("ALL"),(I.ram||I.diskType||I.os||I.chassis)&&Wt(!0),Ne==null||Ne())},[I,Ne]),i.useEffect(()=>{try{window.localStorage.setItem("pulso_inv_charts_open",Ye?"1":"0")}catch{}},[Ye]),i.useEffect(()=>{if(!oe)return;const s=()=>je(null),n=o=>{o.key==="Escape"&&je(null)};return window.addEventListener("click",s),window.addEventListener("scroll",s,!0),window.addEventListener("resize",s),window.addEventListener("keydown",n),()=>{window.removeEventListener("click",s),window.removeEventListener("scroll",s,!0),window.removeEventListener("resize",s),window.removeEventListener("keydown",n)}},[oe]),i.useEffect(()=>{P==="CHANGES"&&m&&m(ds)},[P,ds,m]);const Jt=async()=>{if(t){ps(!0);try{const s=await $e.getFleetSoftware(t,{unitId:mt!=="ALL"?mt:null,scope:C!=="ALL"?C:null});at(Array.isArray(s==null?void 0:s.catalog)?s.catalog:[]),Kt(Array.isArray(s==null?void 0:s.inventoried_machines_list)?s.inventoried_machines_list:[]),s!=null&&s.summary&&ut(s.summary)}catch{at([]),Kt([])}finally{ps(!1)}}};i.useEffect(()=>{Jt()},[t,mt,C,X]);const r=i.useMemo(()=>{const s=Ae.trim().toLowerCase();return[...s?J.filter(o=>{const l=(o.versions||[]).join(" "),f=(o.machines||[]).map(L=>L.hostname).join(" ");return`${o.software_name||""} ${o.publisher||""} ${l} ${f}`.toLowerCase().includes(s)}):J].sort((o,l)=>{if(At==="COUNT"){const f=Number(l.machine_count||0)-Number(o.machine_count||0);if(f!==0)return f}return _(o.software_name||"").localeCompare(_(l.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[J,Ae,At]),u=i.useMemo(()=>{const s=new Map;for(const n of a){const o=Zs(n),l=s.get(o)||{key:o,label:tr(o),count:0};l.count+=1,s.set(o,l)}return[...s.values()].sort((n,o)=>n.key===Js?1:o.key===Js?-1:Z(n.label,o.label))},[a]),b=i.useMemo(()=>ze(a,s=>s.name),[a]),d=i.useMemo(()=>G==="ALL"?b:b.filter(s=>Zs(s)===G),[b,G]),N=i.useMemo(()=>new Set(d.map(s=>Number(s.id))),[d]),W=i.useMemo(()=>c.filter(s=>!Number(s.is_revoked)),[c]),R=i.useMemo(()=>c.filter(s=>Number(s.is_revoked)),[c]),Y=(s,{ignoreUnit:n=!1,ignoreSector:o=!1}={})=>{if(G!=="ALL"&&!N.has(Number(s.unit_id))||!n&&F!=="ALL"&&Number(s.unit_id)!==Number(F)||!o&&ae!=="ALL"&&Number(s.sector_id)!==Number(ae)||p!=="ALL"&&As(s)!==p||!Fa(s,ve)||!Pa(s,Se)||!Ta(s,pe))return!1;const l=h.trim().toLowerCase();return!(l&&![s.hostname,s.logged_user,s.logged_user_display,xs(s),s.ip_address,s.mac_address,s.serial_number,s.cpu_model,s.model,s.hardware_model,s.disk_type,s.os_version,s.unit_name,s.unit_neighborhood,s.sector_name,s.sector_code].map(g=>_(String(g||"")).toLowerCase()).join(" ").includes(l))},se=i.useMemo(()=>W.filter(s=>Y(s)),[W,G,N,F,ae,p,ve,Se,pe,k,h,fe]),Ce=i.useMemo(()=>{const s=new Map;for(const n of d)s.set(Number(n.id),{id:Number(n.id),name:_(n.name),code:n.code||"",neighborhood:Ur(n),total:0,normal:0,warning:0,critical:0,offline:0});for(const n of W){if(!Y(n,{ignoreUnit:!0,ignoreSector:!0}))continue;const o=Number(n.unit_id);s.has(o)||s.set(o,{id:o,name:_(n.unit_name||`Unidade #${o}`),code:"",neighborhood:_(n.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const l=s.get(o);l.total+=1,n.health_status==="CRITICAL"?l.critical+=1:n.health_status==="WARNING"?l.warning+=1:n.health_status==="OFFLINE"?l.offline+=1:l.normal+=1}return Array.from(s.values()).sort((n,o)=>o.total-n.total||n.name.localeCompare(o.name))},[d,W,G,N,p,ve,Se,pe,k,h,fe]),it=i.useMemo(()=>{const s=new Map,n=F==="ALL"?d:d.filter(o=>Number(o.id)===Number(F));for(const o of n)for(const l of o.sectors||[])s.set(Number(l.id),{id:Number(l.id),unitId:Number(o.id),unitName:_(o.name),name:_(l.name),code:l.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const o of W){if(!Y(o,{ignoreSector:!0}))continue;const l=Number(o.sector_id);s.has(l)||s.set(l,{id:l,unitId:Number(o.unit_id),unitName:_(o.unit_name||""),name:_(o.sector_name||`Setor #${l}`),code:o.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const f=s.get(l);f.total+=1,o.health_status==="CRITICAL"?f.critical+=1:o.health_status==="WARNING"?f.warning+=1:o.health_status==="OFFLINE"?f.offline+=1:f.normal+=1}return Array.from(s.values()).sort((o,l)=>l.total-o.total||o.name.localeCompare(l.name))},[d,W,F,G,N,p,ve,Se,pe,k,h,fe]),K=Math.max(1,...Ce.map(s=>s.total)),V=Math.max(1,...it.map(s=>s.total)),B=i.useMemo(()=>{let s=0,n=0,o=0,l=0,f=0,g=0,L=0,x=0,w=0;for(const E of se){const D=As(E);D==="LAPTOP"?w+=1:D==="DESKTOP"&&(x+=1),E.health_status==="OFFLINE"?(f+=1,Ut(E).isOffline24h&&(g+=1)):(s+=1,E.health_status==="CRITICAL"?l+=1:E.health_status==="WARNING"?o+=1:n+=1),E.agent_version&&hs(E.agent_version,fe)&&(L+=1)}return{total:se.length,online:s,normal:n,warning:o,critical:l,attention:o+l,offline:f,offline24h:g,outdated:L,desktops:x,laptops:w}},[se,fe]),_e=i.useMemo(()=>{const s=F==="ALL"?d.flatMap(n=>(n.sectors||[]).map(o=>({...o,unitName:_(n.name)}))):(()=>{const n=d.find(o=>Number(o.id)===Number(F));return((n==null?void 0:n.sectors)||[]).map(o=>({...o,unitName:_(n.name)}))})();return ze(s,n=>`${n.name||""} ${n.unitName||""}`)},[d,F]),lt=i.useMemo(()=>{const s=G!=="ALL"?d:b,n=H.unitId==="ALL"?s.flatMap(o=>(o.sectors||[]).map(l=>({...l,unitName:_(o.name)}))):(()=>{const o=s.find(l=>Number(l.id)===Number(H.unitId));return((o==null?void 0:o.sectors)||[]).map(l=>({...l,unitName:_(o.name)}))})();return ze(n,o=>`${o.name||""} ${o.unitName||""}`)},[G,d,b,H.unitId]),{availableRamOptions:Ct,hasUnknownRam:Et}=i.useMemo(()=>{const s=$==="REVOKED"?R:W,n=new Map;let o=!1;for(const f of s){const g=jt(f);g>0?n.set(g,(n.get(g)||0)+1):o=!0}return{availableRamOptions:Array.from(n.entries()).sort((f,g)=>f[0]-g[0]).map(([f,g])=>({gb:f,count:g})),hasUnknownRam:o}},[W,R,$]),It=i.useMemo(()=>W.filter(s=>Ut(s).isOffline24h).length,[W]),Ft=(s,n="asc")=>{Ht(o=>o.key===s?{key:s,dir:o.dir==="asc"?"desc":"asc"}:{key:s,dir:n})},bt=i.useMemo(()=>{const s=l=>k==="OUTDATED"?hs(l.agent_version,fe):k==="CURRENT"?!hs(l.agent_version,fe):!0,n=$==="REVOKED"?R.filter(l=>Y(l)&&s(l)):se.filter(l=>s(l)?$==="ONLINE"?l.health_status!=="OFFLINE":$==="ATTENTION"?l.health_status==="WARNING"||l.health_status==="CRITICAL":$==="OFFLINE_24H"?Ut(l).isOffline24h:$!=="ALL"?l.health_status===$:!0:!1),o=S.dir==="asc"?1:-1;return[...n].sort((l,f)=>{switch(S.key){case"unit":return(Z(l.unit_name||"",f.unit_name||"")||Z(l.sector_name||"",f.sector_name||"")||Z(l.hostname||"",f.hostname||""))*o;case"status":{const g=fr(l),L=fr(f);return g.rank!==L.rank?(g.rank-L.rank)*o:g.detail!==L.detail?(g.detail-L.detail)*o:Z(l.hostname||"",f.hostname||"")}case"ip":{const g=gr(l.ip_address),L=gr(f.ip_address);return g===null&&L===null?Z(l.hostname||"",f.hostname||""):g===null?1:L===null?-1:g!==L?(g-L)*o:Z(l.hostname||"",f.hostname||"")}case"hardware":{const g=jt(l)||0,L=jt(f)||0;if(g!==L)return(g-L)*o;const x=Number(l.disk_total_gb||0),w=Number(f.disk_total_gb||0);return x!==w?(x-w)*o:Z(l.hostname||"",f.hostname||"")}case"last_seen":{const g=br(l),L=br(f);return g===null&&L===null?Z(l.hostname||"",f.hostname||""):g===null?1:L===null?-1:g!==L?(g-L)*o:Z(l.hostname||"",f.hostname||"")}case"hostname":default:return Z(l.hostname||"",f.hostname||"")*o}})},[se,R,$,G,N,F,ae,p,ve,Se,pe,k,h,fe,S]),Xt=i.useMemo(()=>{const s=me.trim().toLowerCase();return s?rt.filter(n=>[n.hostname,n.unit_name,n.sector_name,n.field_name,qs[n.field_name],n.category_label,n.old_value,n.new_value,Bt(n.field_name,n.old_value),Bt(n.field_name,n.new_value)].map(o=>_(String(o||"")).toLowerCase()).join(" ").includes(s)):rt},[rt,me]),Ns=G!=="ALL"||F!=="ALL"||ae!=="ALL"||p!=="ALL"||ve!=="ALL"||Se!=="ALL"||pe!=="ALL"||k!=="ALL"||h.trim().length>0,Sr=Ns||$!=="ALL",Ss=[$!=="ALL",p!=="ALL",ve!=="ALL",Se!=="ALL",pe!=="ALL",k!=="ALL"].filter(Boolean).length;function wr(){Nt(""),Ue("ALL"),ee("ALL"),z("ALL"),ne("ALL"),T("ALL"),pt("ALL"),He("ALL"),We("ALL"),ue("ALL")}const Pt=F!=="ALL"?a.find(s=>Number(s.id)===Number(F)):null;async function Lr(s,n){!n||!await Yr(n)||(Ze(s),setTimeout(()=>Ze(l=>l===s?"":l),1400))}function $r(){const s=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],n=bt.map(x=>{var w;return[x.hostname,x.health_status==="OFFLINE"?"":x.logged_user||"",xs(x),_(x.unit_name||""),_(x.sector_name||""),x.sector_code||"",((w=Le[x.health_status])==null?void 0:w.label)||x.health_status,Number(x.is_revoked)?"Sim":"Nao",x.ip_address||"",x.mac_address||"",x.os_version||"",x.model||x.hardware_model||"",x.serial_number||"",x.cpu_model||"",jt(x)||"",x.disk_total_gb||"",Number(x.cpu_usage_pct||0).toFixed(1),Number(x.ram_usage_pct||0).toFixed(1),Number(x.disk_usage_pct||0).toFixed(1),x.agent_version||"",bs(x.last_seen_at)]}),o=[s.map(dt).join(";"),...n.map(x=>x.map(dt).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),f=window.URL.createObjectURL(l),g=document.createElement("a");g.href=f;const L=new Date().toISOString().slice(0,10);g.download=`pulso-rmm-inventario-${L}.csv`,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>window.URL.revokeObjectURL(f),4e3)}function kr(){const s=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],n=r.map(x=>[_(x.software_name||""),_(x.publisher||"Nao informado"),(x.versions||[]).join(" | ")||"—",(x.scopes||[]).map(w=>w==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",x.machine_count||0,Number(x.avg_size_kb)>0?(Number(x.avg_size_kb)/1024).toFixed(1):"",(x.machines||[]).map(w=>`${w.hostname}${w.version?` [v${w.version}]`:""}`).join(", ")]),o=[s.map(dt).join(";"),...n.map(x=>x.map(dt).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),f=window.URL.createObjectURL(l),g=document.createElement("a");g.href=f;const L=new Date().toISOString().slice(0,10);g.download=`pulso-rmm-softwares-${L}.csv`,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>window.URL.revokeObjectURL(f),4e3)}function Ar(){const s=["Data / Hora","Estacao","Unidade","Setor","Campo","Classificacao","Antes","Depois"],n=Xt.map(x=>{const w=vr(x);return[bs(x.changed_at),x.hostname||`PC #${x.machine_id}`,_(x.unit_name||""),_(x.sector_name||""),qs[x.field_name]||x.field_name,w.label,Bt(x.field_name,x.old_value),Bt(x.field_name,x.new_value)]}),o=[s.map(dt).join(";"),...n.map(x=>x.map(dt).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),f=window.URL.createObjectURL(l),g=document.createElement("a");g.href=f;const L=new Date().toISOString().slice(0,10);g.download=`pulso-rmm-alteracoes-hardware-${L}.csv`,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>window.URL.revokeObjectURL(f),4e3)}function Cr(s,n){const o=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],l=(n||[]).map(D=>{var be;return[_(s.software_name||""),D.hostname||"",_(D.unit_name||""),_(D.sector_name||""),D.ip_address||"",((be=Le[D.health_status])==null?void 0:be.label)||D.health_status||""]}),f=[o.map(dt).join(";"),...l.map(D=>D.map(dt).join(";"))],g=new Blob([`\uFEFF${f.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),L=window.URL.createObjectURL(g),x=document.createElement("a");x.href=L;const w=String(s.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),E=new Date().toISOString().slice(0,10);x.download=`pulso-rmm-sem-${w||"programa"}-${E}.csv`,document.body.appendChild(x),x.click(),x.remove(),setTimeout(()=>window.URL.revokeObjectURL(L),4e3)}function Er(s){var n;we({open:!0,machine:s,unitId:String(s.unit_id||((n=a[0])==null?void 0:n.id)||""),sectorId:String(s.sector_id||""),busy:!1,error:""})}async function Ir(){if(!Q.machine||!Q.unitId||!Q.sectorId){we(s=>({...s,error:"Selecione a unidade e o setor de destino."}));return}we(s=>({...s,busy:!0,error:""}));try{await ke(Q.machine.id,{unitId:Number(Q.unitId),sectorId:Number(Q.sectorId)}),we({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(s){we(n=>({...n,busy:!1,error:s.message||"Não foi possível mover a estação."}))}}async function Fr(){if(!(!ge.machine||!et)){Xe(s=>({...s,busy:!0,error:""}));try{await et(ge.machine.id,{permanent:!0}),Xe({open:!1,machine:null,busy:!1,error:""})}catch(s){Xe(n=>({...n,busy:!1,error:s.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Pr(s){if(is){Qt(s.id);try{await is(s.id,!Number(s.is_revoked))}finally{Qt(null)}}}function Tr(){if(gt)return;const s=new Date,n=new Date(s.getTime()-29*864e5);he({open:!0,preset:"30D",startDate:n.toISOString().slice(0,10),endDate:s.toISOString().slice(0,10),unitId:F!=="ALL"?String(F):"ALL",sectorId:ae!=="ALL"?String(ae):"ALL",busy:!1,error:""})}async function Rr(){var L,x;if(!t||H.busy)return;const{preset:s,startDate:n,endDate:o,unitId:l,sectorId:f}=H;if(s==="CUSTOM"&&(!n||!o||n>o)){he(w=>({...w,error:"Informe uma data inicial e final válida."}));return}const g=window.open("","_blank","width=960,height=760");if(!g){he(w=>({...w,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{g.document.open(),g.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),g.document.close()}catch{}he(w=>({...w,busy:!0,error:""}));try{const w=await $e.getExecutiveReport(t,{preset:s,startDate:s==="CUSTOM"?n:null,endDate:s==="CUSTOM"?o:null,unitId:l&&l!=="ALL"?l:null,sectorId:f&&f!=="ALL"?f:null,neighborhood:(!l||l==="ALL")&&G!=="ALL"?G:null});$e.auditExecutiveReportExport(t,{format:"PDF",preset:((L=w.period)==null?void 0:L.preset)||s,scope:((x=w.filters)==null?void 0:x.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const E=Xr(w);g.document.open(),g.document.write(E),g.document.close(),g.focus(),setTimeout(()=>{try{g.print()}catch{}},250),he(D=>({...D,open:!1,busy:!1,error:""}))}catch(w){try{g.close()}catch{}he(E=>({...E,busy:!1,error:w.message||"Não foi possível gerar o relatório de impressões."}))}}const ws=a.find(s=>Number(s.id)===Number(Q.unitId));return e.jsxs(ua,{children:[e.jsxs(ma,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Ve,{type:"button",onClick:()=>{yt==null||yt(),Zt(),Jt()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(Gs,{size:14}),e.jsx("span",{children:"Atualizar"})]}),!gt&&e.jsxs(e.Fragment,{children:[e.jsxs(Ve,{type:"button",onClick:Tr,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(Xs,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),P!=="NETWORK_DEVICES"&&P!=="PRINTERS"&&e.jsxs(Ve,{type:"button",$primary:!0,onClick:P==="SOFTWARE"?kr:P==="CHANGES"?Ar:$r,disabled:P==="SOFTWARE"?r.length===0:P==="CHANGES"?Xt.length===0:bt.length===0,title:P==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":P==="CHANGES"?"Exportar histórico de alterações de hardware filtrado em CSV":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(er,{size:14}),e.jsxs("span",{children:["Exportar CSV (",P==="SOFTWARE"?r.length:P==="CHANGES"?Xt.length:bt.length,")"]})]})]})]})]}),e.jsx(xa,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(rs,{type:"button","data-inventory-tab":"EQUIPMENT",$active:P==="EQUIPMENT",onClick:()=>Qe("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:bt.length})]}),e.jsxs(rs,{type:"button","data-inventory-tab":"PRINTERS",$active:P==="PRINTERS",onClick:()=>Qe("PRINTERS"),children:[e.jsx("span",{children:"Impressoras"}),e.jsx("span",{className:"t-badge",children:us})]}),e.jsxs(rs,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:P==="NETWORK_DEVICES",onClick:()=>Qe("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:ms})]}),e.jsxs(rs,{type:"button","data-inventory-tab":"SOFTWARE",$active:P==="SOFTWARE",onClick:()=>Qe("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:qe.distinct_titles})]}),e.jsxs(rs,{type:"button","data-inventory-tab":"CHANGES",$active:P==="CHANGES",onClick:()=>Qe("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),ct>0&&e.jsx("span",{className:"t-badge",children:ct})]})]})}),P==="PRINTERS"?e.jsx(dr,{scope:"PRINTERS",token:t,units:a,currentUser:ce,networkSyncNonce:A,latestDiscoveryEvent:Me,onOpenUnitInMap:os,onOpenMachineInMap:s=>{const n=c.find(o=>Number(o.id)===Number(s));n&&q&&q(n)}},"printers"):P==="NETWORK_DEVICES"?e.jsx(dr,{scope:"NETWORK",token:t,units:a,currentUser:ce,networkSyncNonce:A,latestDiscoveryEvent:Me,onOpenUnitInMap:os,onOpenMachineInMap:s=>{const n=c.find(o=>Number(o.id)===Number(s));n&&q&&q(n)}},"network"):P==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(Os,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(fs,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:Ae,onChange:s=>Ge(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:mt,onChange:s=>{nt(s.target.value),Ke(null),Re("")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",b.length,")"]}),b.map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:C,onChange:s=>{te(s.target.value),Ke(null),Re("")},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:At,onChange:s=>Vt(s.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(Ae.trim()||mt!=="ALL"||C!=="ALL")&&e.jsxs(Ve,{type:"button",onClick:()=>{Ge(""),nt("ALL"),te("ALL"),Ke(null),Re("")},children:[e.jsx(de,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsxs(ga,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(ns,{$color:"#1E2420",role:"button",tabIndex:0,title:"Mostrar todos os escopos",onClick:()=>{te("ALL"),Ke(null),Re("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),te("ALL"),Ke(null),Re(""))},style:{cursor:"pointer",background:C==="ALL"?"rgba(30, 36, 32, 0.03)":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:r.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(ns,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:qe.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(ns,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[qe.inventoried_machines,"/",qe.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(ns,{$color:"#B45309",role:"button",tabIndex:0,title:"Filtrar apenas softwares instalados no perfil do usuário",onClick:()=>{te(s=>s==="USER"?"ALL":"USER"),Ke(null),Re("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),te(n=>n==="USER"?"ALL":"USER"),Ke(null),Re(""))},style:{cursor:"pointer",background:C==="USER"?"rgba(180, 83, 9, 0.08)":void 0,boxShadow:C==="USER"?"inset 0 -2px 0 #B45309":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:qe.user_scope_installations}),e.jsx("span",{className:"k-sub",children:C==="USER"?"Filtro ativo · clique para limpar":"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsx(zs,{"data-fleet-software-table":"true",children:e.jsx(Ms,{children:kt?e.jsx(Ot,{children:"Carregando catálogo de softwares instalados na frota..."}):r.length===0?e.jsx(Ot,{children:J.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(Bs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:r.map(s=>{const n=_s===s.key,o=s.versions||[],l=o.length===0?"—":o.length<=2?o.map(y=>`v${y}`).join(", "):`v${o[0]} (+${o.length-1} versões)`,f=(s.scopes||[]).includes("USER"),g=(s.scopes||[]).includes("MACHINE"),L=Number(s.avg_size_kb)>0?`${(Number(s.avg_size_kb)/1024).toFixed(Number(s.avg_size_kb)>=10240?0:1)} MB`:"—",x=new Set((s.machines||[]).map(y=>Number(y.machine_id))),w=$t.filter(y=>!x.has(Number(y.machine_id))),E=Math.max(0,Number(qe.inventoried_machines||$t.length||0)),D=E>0?Math.min(100,Math.round(Number(s.machine_count||0)/E*100)):0,be=ht.trim().toLowerCase(),Ee=y=>be?[y.hostname,y.unit_name,y.sector_name,y.version].map(vt=>_(String(vt||"")).toLowerCase()).join(" ").includes(be):!0,De=(s.machines||[]).filter(Ee),ft=w.filter(Ee),es=()=>{Ke(y=>(Re(""),y===s.key?null:(M("INSTALLED"),s.key)))};return e.jsxs(Hr.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:es,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:_(s.software_name)}),e.jsx("td",{style:{color:"#526058"},children:_(s.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:o.join(", "),children:l}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[g&&e.jsx(Pe,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),f&&e.jsx(Pe,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:L}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(ba,{type:"button","data-software-expand-btn":"true",$open:n,onClick:y=>{y.stopPropagation(),es()},children:[n?e.jsx(Cs,{size:13}):e.jsx(Es,{size:13}),e.jsx("span",{className:"sw-cnt",children:s.machine_count}),e.jsx("span",{children:s.machine_count===1?"estação":"estações"})]}),e.jsx("div",{"aria-hidden":"true",style:{width:96,height:4,borderRadius:999,background:"rgba(30, 36, 32, 0.08)",marginLeft:"auto",marginTop:5,overflow:"hidden"},children:e.jsx("div",{style:{width:`${D}%`,height:"100%",background:"#2D6A4F",borderRadius:999}})}),e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right",marginTop:3},children:[D,"% da frota",w.length>0?` · falta em ${w.length}`:" · completo"]})]})]}),n&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(fa,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(xr,{type:"button","data-software-view-installed":"true",$active:ot==="INSTALLED",onClick:()=>M("INSTALLED"),children:["Instalado em (",s.machines.length,")"]}),e.jsxs(xr,{type:"button","data-software-view-missing":"true",$warn:!0,$active:ot==="MISSING",onClick:()=>M("MISSING"),children:["Não instalado em (",w.length,")"]})]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(ot==="INSTALLED"?s.machines.length:w.length)>0&&e.jsx("input",{type:"text","aria-label":"Filtrar estações neste programa",placeholder:"Filtrar estação, unidade ou setor...",value:ht,onChange:y=>Re(y.target.value),style:{height:28,minWidth:210,padding:"0 9px",borderRadius:6,border:"1px solid rgba(30, 36, 32, 0.16)",background:"#FFFFFF",fontSize:"0.73rem",color:"#1E2420"}}),!gt&&ot==="MISSING"&&w.length>0&&e.jsxs(Dt,{type:"button",onClick:()=>Cr(s,w),title:"Exportar estações sem este programa em CSV",children:[e.jsx(er,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]})]}),ot==="INSTALLED"?De.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação corresponde ao filtro “",ht.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:De.map((y,vt)=>{const ts=Le[y.health_status]||Le.OFFLINE;return e.jsxs(hr,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Ls=c.find(Dr=>Number(Dr.id)===Number(y.machine_id))||{id:y.machine_id,unit_id:y.unit_id,sector_id:y.sector_id,hostname:y.hostname};q==null||q(Ls)},title:`Abrir ${y.hostname} no Mapa 3D`,children:y.hostname}),e.jsxs("span",{className:"swm-loc",children:[_(y.unit_name||"Unidade")," ·"," ",_(y.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:y.version?`v${y.version}`:"Sem versão"}),e.jsx(Pe,{$bg:ts.bg,$color:ts.color,children:ts.label})]})]},`${y.machine_id}-${vt}`)})}):w.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",$t.length," estações sincronizadas já possuem este programa instalado."]}):ft.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação ausente corresponde ao filtro “",ht.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:ft.map(y=>{const vt=Le[y.health_status]||Le.OFFLINE;return e.jsxs(hr,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const ts=c.find(Ls=>Number(Ls.id)===Number(y.machine_id))||{id:y.machine_id,unit_id:y.unit_id,sector_id:y.sector_id,hostname:y.hostname};q==null||q(ts)},title:`Abrir ${y.hostname} no Mapa 3D`,children:y.hostname}),e.jsxs("span",{className:"swm-loc",children:[_(y.unit_name||"Unidade")," ·"," ",_(y.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(Pe,{$bg:vt.bg,$color:vt.color,children:vt.label})]})]},`miss-${y.machine_id}`)})})]})})})]},s.key)})})]})})})]}):P==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(Os,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(fs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:h,onChange:s=>Nt(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:G,onChange:s=>{Ue(s.target.value),ee("ALL"),z("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",u.length,")"]}),u.map(s=>e.jsxs("option",{value:s.key,children:[s.label," (",s.count,")"]},s.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:F,onChange:s=>{ee(s.target.value),z("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),d.map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:ae,onChange:s=>z(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),_e.map(s=>e.jsxs("option",{value:String(s.id),children:[_(s.name),F==="ALL"?` (${s.unitName})`:""]},s.id))]}),e.jsxs(La,{type:"button","data-inventory-advanced-toggle":"true",$active:tt||Ss>0,onClick:()=>Wt(s=>!s),children:[e.jsx("span",{children:"Filtros avançados"}),Ss>0&&e.jsx("span",{className:"f-cnt",children:Ss}),tt?e.jsx(Cs,{size:13}):e.jsx(Es,{size:13})]})]}),tt&&e.jsxs($a,{"aria-label":"Filtros avançados de hardware e status",children:[e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:$,onChange:s=>ne(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online (todos ligados)"}),e.jsx("option",{value:"NORMAL",children:"Online saudável"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico (online)"}),e.jsx("option",{value:"WARNING",children:"Somente Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Somente Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"OFFLINE_24H",children:["Offline >24h (",It,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",R.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:p,onChange:s=>T(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:ve,onChange:s=>pt(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),Ct.map(s=>e.jsxs("option",{value:String(s.gb),children:[s.gb," GB RAM (",s.count,")"]},s.gb)),Et&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:Se,onChange:s=>He(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:pe,onChange:s=>We(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:k,onChange:s=>ue(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]})]}),Sr&&e.jsxs(ka,{"aria-label":"Filtros ativos",children:[h.trim()&&e.jsxs("span",{className:"ac-chip",children:["Busca: “",h.trim(),"”",e.jsx("button",{type:"button",onClick:()=>Nt(""),"aria-label":"Remover busca",children:e.jsx(de,{size:11})})]}),G!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Bairro: ",tr(G),e.jsx("button",{type:"button",onClick:()=>{Ue("ALL"),ee("ALL"),z("ALL")},"aria-label":"Remover filtro de bairro",children:e.jsx(de,{size:11})})]}),F!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Unidade: ",Pt?_(Pt.name):F,e.jsx("button",{type:"button",onClick:()=>{ee("ALL"),z("ALL")},"aria-label":"Remover filtro de unidade",children:e.jsx(de,{size:11})})]}),ae!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Setor:"," ",_(((Vs=_e.find(s=>String(s.id)===String(ae)))==null?void 0:Vs.name)||ae),e.jsx("button",{type:"button",onClick:()=>z("ALL"),"aria-label":"Remover filtro de setor",children:e.jsx(de,{size:11})})]}),$!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Status:"," ",$==="ONLINE"?"Online":$==="ATTENTION"?"Atenção / Crítico":$==="OFFLINE_24H"?"Offline >24h":$==="REVOKED"?"Revogados":((Qs=Le[$])==null?void 0:Qs.label)||$,e.jsx("button",{type:"button",onClick:()=>ne("ALL"),"aria-label":"Remover filtro de status",children:e.jsx(de,{size:11})})]}),p!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Tipo: ",xs(p),e.jsx("button",{type:"button",onClick:()=>T("ALL"),"aria-label":"Remover filtro de tipo",children:e.jsx(de,{size:11})})]}),ve!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["RAM: ",ve==="UNKNOWN"?"Não informada":`${ve} GB`,e.jsx("button",{type:"button",onClick:()=>pt("ALL"),"aria-label":"Remover filtro de RAM",children:e.jsx(de,{size:11})})]}),Se!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Disco: ",Se,e.jsx("button",{type:"button",onClick:()=>He("ALL"),"aria-label":"Remover filtro de disco",children:e.jsx(de,{size:11})})]}),pe!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Sistema: ",pe,e.jsx("button",{type:"button",onClick:()=>We("ALL"),"aria-label":"Remover filtro de sistema",children:e.jsx(de,{size:11})})]}),k!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Agente: ",k==="OUTDATED"?"Desatualizado":"Atualizado",e.jsx("button",{type:"button",onClick:()=>ue("ALL"),"aria-label":"Remover filtro de versão",children:e.jsx(de,{size:11})})]}),e.jsx(Ds,{type:"button",onClick:wr,children:"Limpar tudo"}),e.jsxs("span",{className:"ac-count",children:["Exibindo ",bt.length," de"," ",$==="REVOKED"?R.length:W.length," estações"]})]}),e.jsxs(Nr,{"aria-label":"Resumo quantitativo da frota filtrado",children:[e.jsxs(as,{$color:"#1E2420",$active:$==="ALL"&&k==="ALL",onClick:()=>{ne("ALL"),ue("ALL")},title:"Exibir todas as estações deste filtro",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total ",Ns?"(filtrado)":"de estações"]}),e.jsx("span",{className:"k-val",children:B.total}),e.jsxs("span",{className:"k-sub",children:[B.desktops," Desk · ",B.laptops," Note"]})]}),e.jsxs(as,{$color:"#2D6A4F",$active:$==="ONLINE"&&k==="ALL",onClick:()=>{ue("ALL"),ne(s=>s==="ONLINE"&&k==="ALL"?"ALL":"ONLINE")},title:"Filtrar estações online (inclui saudáveis, atenção e críticos)",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:B.online}),e.jsxs("span",{className:"k-sub",children:[B.normal," saudáveis · ",B.warning," atenção · ",B.critical," críticos"]})]}),e.jsxs(as,{$color:"#B45309",$active:k==="ALL"&&($==="ATTENTION"||$==="WARNING"||$==="CRITICAL"),onClick:()=>{ue("ALL"),ne(s=>s==="ATTENTION"&&k==="ALL"?"ALL":"ATTENTION")},title:"Filtrar estações online que estão em atenção ou estado crítico",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:B.attention}),e.jsxs("span",{className:"k-sub",children:[B.warning," atenção · ",B.critical," críticos (online)"]})]}),e.jsxs(as,{$color:"#64748B",$active:k==="ALL"&&($==="OFFLINE"||$==="OFFLINE_24H"),$chipActive:k==="ALL"&&$==="OFFLINE_24H",onClick:()=>{ue("ALL"),ne(s=>s==="OFFLINE"&&k==="ALL"?"ALL":"OFFLINE")},title:"Filtrar estações desligadas ou sem heartbeat recente",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:B.offline}),e.jsxs("span",{className:"k-sub",children:["Sem comunicação",e.jsxs("span",{role:"button",tabIndex:0,className:"k-inline-chip",onClick:s=>{s.stopPropagation(),ue("ALL"),ne(n=>n==="OFFLINE_24H"&&k==="ALL"?"ALL":"OFFLINE_24H")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),ue("ALL"),ne(n=>n==="OFFLINE_24H"&&k==="ALL"?"ALL":"OFFLINE_24H"))},title:"Filtrar somente estações offline há mais de 24 horas",children:[B.offline24h," >24h"]})]})]}),e.jsxs(as,{$color:"#B45309",$active:k==="OUTDATED",onClick:()=>{ne("ALL"),ue(s=>s==="OUTDATED"&&$==="ALL"?"ALL":"OUTDATED")},title:"Filtrar estações com agente desatualizado",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:B.outdated}),e.jsxs(Ia,{as:"span",role:"button",tabIndex:0,"data-inventory-revoked-btn":"true",$hasItems:R.length>0,$active:$==="REVOKED"&&k==="ALL",onClick:s=>{s.stopPropagation(),ue("ALL"),ne(n=>n==="REVOKED"&&k==="ALL"?"ALL":"REVOKED")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),ue("ALL"),ne(n=>n==="REVOKED"&&k==="ALL"?"ALL":"REVOKED"))},title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(sr,{size:10}),"Revogados (",R.length,")"]})]})]}),e.jsxs(Aa,{children:[e.jsxs("div",{className:"ab-left",children:[e.jsx("span",{children:"Gráficos & distribuição"}),Ns&&e.jsxs("span",{className:"ab-filter-note",children:["Filtro ativo · ",se.length," de ",W.length," estações"]})]}),e.jsxs("div",{className:"ab-right",children:[Ye&&e.jsxs(Ca,{role:"tablist","aria-label":"Visualização da distribuição",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":xe==="CHARTS",className:xe==="CHARTS"?"active":"",onClick:()=>st("CHARTS"),children:"Gráficos (Pizza & Torre)"}),e.jsx("button",{type:"button",role:"tab","aria-selected":xe==="LIST",className:xe==="LIST"?"active":"",onClick:()=>st("LIST"),children:"Lista por unidade / setor"})]}),e.jsxs(Dt,{type:"button",onClick:()=>ls(s=>!s),"aria-expanded":Ye,children:[Ye?e.jsx(Cs,{size:12}):e.jsx(Es,{size:12}),e.jsx("span",{children:Ye?"Recolher":"Mostrar gráficos"})]})]})]}),Ye&&(xe==="CHARTS"?e.jsx(Zr,{machines:se,unitCounts:Ce,sectorCounts:it,unitFilter:F,sectorFilter:ae,statusFilter:$,selectedUnitName:Pt?_(Pt.name):null,onSelectStatus:s=>ne(s),onSelectUnit:s=>{String(F)===String(s)?(ee("ALL"),z("ALL")):(ee(String(s)),z("ALL"))},onSelectSector:(s,n)=>{String(ae)===String(s)?z("ALL"):(ee(String(n)),z(String(s)))}}):e.jsxs(ha,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(cr,{children:[e.jsxs(pr,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Wr,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[F!=="ALL"&&e.jsx(Ds,{type:"button",onClick:()=>{ee("ALL"),z("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[Ce.length," unidades"]})]})]}),e.jsx(ur,{children:Ce.map(s=>{const n=String(s.id)===String(F),o=Ce.reduce((g,L)=>g+L.total,0),l=o>0?Math.round(s.total/o*100):0,f=s.normal+s.warning+s.critical;return e.jsxs(mr,{type:"button",$active:n,onClick:()=>{n?(ee("ALL"),z("ALL")):(ee(String(s.id)),z("ALL"))},title:`Clique para filtrar estações de ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),(s.neighborhood||s.code)&&e.jsxs("span",{className:"qr-sub",children:[s.neighborhood||s.code,s.neighborhood&&s.code?` · ${s.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[l,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/K*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/K*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/K*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/K*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Sem estações":`${f} ${f===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]}),e.jsxs(cr,{children:[e.jsxs(pr,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(qr,{size:14}),e.jsx("span",{children:Pt?`Setores — ${_(Pt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[ae!=="ALL"&&e.jsx(Ds,{type:"button",onClick:()=>z("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[it.length," setores"]})]})]}),e.jsx(ur,{children:it.length===0?e.jsx(Ot,{children:"Nenhum setor cadastrado nesta unidade."}):it.map(s=>{const n=String(s.id)===String(ae),o=s.normal+s.warning+s.critical;return e.jsxs(mr,{type:"button",$active:n,onClick:()=>{n?z("ALL"):(ee(String(s.unitId)),z(String(s.id)))},title:`Clique para filtrar estações do setor ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),e.jsxs("span",{className:"qr-sub",children:[s.code,F==="ALL"&&s.unitName?` · ${s.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/V*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/V*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/V*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/V*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Vazio":`${o} ${o===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]})]})),e.jsx(zs,{children:e.jsx(Ms,{children:bt.length===0?e.jsx(Ot,{children:$==="REVOKED"&&R.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(Bs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":S.key==="hostname"?S.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:S.key==="hostname",onClick:()=>Ft("hostname","asc"),title:"Ordenar por nome da estação (A–Z / Z–A)",children:[e.jsx("span",{children:"Estação"}),e.jsx(Mt,{active:S.key==="hostname",dir:S.dir})]})}),e.jsx("th",{"aria-sort":S.key==="unit"?S.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:S.key==="unit",onClick:()=>Ft("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade / Setor"}),e.jsx(Mt,{active:S.key==="unit",dir:S.dir})]})}),e.jsx("th",{"aria-sort":S.key==="status"?S.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:S.key==="status",onClick:()=>Ft("status","desc"),title:"Ordenar por gravidade e tempo offline",children:[e.jsx("span",{children:"Status & Recursos"}),e.jsx(Mt,{active:S.key==="status",dir:S.dir})]})}),e.jsx("th",{"aria-sort":S.key==="ip"?S.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:S.key==="ip",onClick:()=>Ft("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"IPv4 / MAC"}),e.jsx(Mt,{active:S.key==="ip",dir:S.dir})]})}),e.jsx("th",{"aria-sort":S.key==="hardware"?S.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:S.key==="hardware",onClick:()=>Ft("hardware","desc"),title:"Ordenar por memória RAM e capacidade de disco",children:[e.jsx("span",{children:"Hardware"}),e.jsx(Mt,{active:S.key==="hardware",dir:S.dir})]})}),e.jsx("th",{"aria-sort":S.key==="last_seen"?S.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(zt,{type:"button",$active:S.key==="last_seen",onClick:()=>Ft("last_seen","asc"),title:"Ordenar por última comunicação (mais tempo offline primeiro)",children:[e.jsx("span",{children:"Agente / Sinal"}),e.jsx(Mt,{active:S.key==="last_seen",dir:S.dir})]})}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:bt.map(s=>{const n=Le[s.health_status]||Le.OFFLINE,o=s.agent_version&&hs(s.agent_version,fe),l=!!Number(s.is_revoked),f=As(s),g=xs(f),L=`ip-${s.id}`,x=Number(Be)===Number(s.id),w=()=>{l||(_t?_t(s):q==null||q(s))};return e.jsxs("tr",{"data-inventory-machine-row":s.id,onClick:w,style:{cursor:l?"default":"pointer",background:x?"rgba(45, 106, 79, 0.08)":void 0,boxShadow:x?"inset 3px 0 0 #2D6A4F":void 0},children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:E=>{E.stopPropagation(),w()},style:l?{cursor:"default"}:void 0,title:l?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir detalhes desta estação no painel lateral",children:[e.jsx("span",{children:s.hostname}),e.jsx(Pe,{$bg:f==="LAPTOP"?"rgba(37, 99, 235, 0.11)":f==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:f==="LAPTOP"?"#1D4ED8":f==="SERVER"?"#6D28D9":"#475569",children:g}),l&&e.jsx(Pe,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:s.os_version||"",children:s.health_status!=="OFFLINE"&&s.logged_user?`${s.logged_user} · ${s.os_version||"Windows"}`:s.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:_(s.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[_(s.sector_name||"—"),s.sector_code?` · ${s.sector_code}`:""]})]}),e.jsx("td",{children:(()=>{const E=Ut(s),D=s.health_status==="OFFLINE",be=s.health_status==="WARNING"||s.health_status==="CRITICAL",Ee=s.health_status==="CRITICAL",De=Oa(s),ft=`CPU ${Number(s.cpu_usage_pct||0).toFixed(0)}%`,es=`RAM ${Number(s.ram_usage_pct||0).toFixed(0)}%`,y=`DSK ${Number(s.disk_usage_pct||0).toFixed(0)}%`;return e.jsxs(e.Fragment,{children:[e.jsx(Ea,{children:D?e.jsxs(Pe,{$bg:E.isOffline24h?"rgba(234, 88, 12, 0.12)":Le.OFFLINE.bg,$color:E.isOffline24h?"#C2410C":Le.OFFLINE.color,children:[e.jsx("i",{}),E.isOffline24h?"Offline >24h":"Offline"]}):e.jsxs(e.Fragment,{children:[e.jsxs(Pe,{$bg:Le.NORMAL.bg,$color:Le.NORMAL.color,children:[e.jsx("i",{}),"Online"]}),be&&e.jsxs(Pe,{$bg:n.bg,$color:n.color,children:[e.jsx("i",{}),n.label]})]})}),D?e.jsx("div",{className:"sub-line",children:Da(s)}):e.jsxs("div",{className:"sub-line mono",children:[De.cpu?e.jsx(gs,{$critical:Ee,children:ft}):ft," · ",De.ram?e.jsx(gs,{$critical:Ee,children:es}):es," · ",De.disk?e.jsx(gs,{$critical:Ee,children:y}):y,De.extraLabel&&e.jsxs(e.Fragment,{children:[" · ",e.jsx(gs,{$critical:Ee,children:De.extraLabel})]})]})]})})()}),e.jsxs("td",{children:[e.jsxs(ya,{type:"button",onClick:E=>{E.stopPropagation(),Lr(L,s.ip_address)},title:"Copiar endereço IPv4",children:[e.jsx("span",{children:s.ip_address||"—"}),Te===L?e.jsx(_r,{size:12}):e.jsx(Gr,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:s.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const E=jt(s)||null,D=Ra(s.model,s.hardware_model,s.cpu_model),be=[E?`${E}GB RAM`:null,s.disk_total_gb?`${s.disk_total_gb}GB${s.disk_type&&s.disk_type!=="UNKNOWN"?` ${s.disk_type}`:""}`:null,s.serial_number&&!Ks.test(String(s.serial_number).trim())?s.serial_number:null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${D}${s.cpu_model&&D!==s.cpu_model?` · ${s.cpu_model}`:""}`,children:D}),e.jsx("div",{className:"sub-line mono",title:be,children:be||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(Pe,{$bg:o?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:o?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(s.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:bs(s.last_seen_at)})]}),e.jsx("td",{children:(()=>{const E=!l&&Yt||xt,D=(oe==null?void 0:oe.id)===s.id;return e.jsxs(Na,{children:[!l&&e.jsxs(Dt,{type:"button",$accent:!0,onClick:be=>{be.stopPropagation(),q==null||q(s)},title:"Focar estação no mapa",children:[e.jsx(jr,{size:12}),e.jsx("span",{children:"Mapa"})]}),E&&e.jsx(Sa,{type:"button",$open:D,"aria-label":`Mais ações para ${s.hostname}`,"aria-expanded":D,"data-inventory-reactivate-btn":l?"true":void 0,onClick:be=>{if(be.stopPropagation(),D){je(null);return}const Ee=be.currentTarget.getBoundingClientRect(),De=l?92:96,ft=window.innerHeight-Ee.bottom<De+16;je({id:s.id,machine:s,top:ft?Ee.top-De:Ee.bottom+4,right:Math.max(8,window.innerWidth-Ee.right)})},children:"⋯"})]})})()})]},s.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(va,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:za.map(s=>e.jsxs(ja,{type:"button",role:"tab","aria-selected":U===s.key,$active:U===s.key,$warn:s.key==="HARDWARE"&&Number(wt.DOWNGRADE||0)>0,onClick:()=>js(s.key),children:[e.jsx("span",{children:s.label}),e.jsx("span",{className:"p-count",children:Number(wt[s.key]||0)})]},s.key))}),e.jsx(Os,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(fs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:me,onChange:s=>cs(s.target.value)})]})}),e.jsx(zs,{children:e.jsx(Ms,{children:qt?e.jsx(Ot,{children:"Carregando histórico de alterações de hardware..."}):Xt.length===0?e.jsx(Ot,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(Bs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Xt.map(s=>{const n=vr(s),o=c.find(l=>Number(l.id)===Number(s.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:bs(s.changed_at)}),e.jsx("td",{children:o&&q?e.jsx(_a,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>q(o),children:s.hostname||`PC #${s.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:s.hostname||`PC #${s.machine_id}`})}),e.jsxs("td",{children:[_(s.unit_name||"—"),s.sector_name?` · ${_(s.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(Pe,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:qs[s.field_name]||s.field_name})}),e.jsx("td",{children:e.jsx(Pe,{$bg:n.bg,$color:n.color,children:n.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:Bt(s.field_name,s.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:Bt(s.field_name,s.new_value)})]})]},s.id)})})]})})})]}),(oe==null?void 0:oe.machine)&&(()=>{const s=oe.machine,n=!!Number(s.is_revoked);return e.jsxs(wa,{role:"menu",style:{top:oe.top,right:oe.right},onClick:o=>o.stopPropagation(),children:[!n&&Yt&&e.jsxs(Us,{type:"button",role:"menuitem",onClick:()=>{je(null),Er(s)},children:[e.jsx(Kr,{size:13}),e.jsx("span",{children:"Mover unidade / setor"})]}),xt&&e.jsxs(Us,{type:"button",role:"menuitem",$danger:!n,$accent:n,disabled:ys===s.id,onClick:()=>{je(null),Pr(s)},children:[n?e.jsx(Vr,{size:13}):e.jsx(sr,{size:13}),e.jsx("span",{children:n?"Reativar acesso":"Revogar agente"})]}),n&&xt&&et&&e.jsxs(Us,{type:"button",role:"menuitem","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>{je(null),Xe({open:!0,machine:s,busy:!1,error:""})},children:[e.jsx(Qr,{size:13}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})(),Q.open&&Q.machine&&e.jsx(Hs,{onClick:()=>!Q.busy&&we({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(Ws,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",Q.machine.hostname]}),e.jsx(Dt,{type:"button",onClick:()=>we({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(de,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:Q.unitId,onChange:s=>{const n=s.target.value,o=b.find(f=>Number(f.id)===Number(n)),l=ze((o==null?void 0:o.sectors)||[],f=>f.name);we(f=>{var g;return{...f,unitId:n,sectorId:String(((g=l[0])==null?void 0:g.id)||"")}})},children:b.map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:Q.sectorId,onChange:s=>we(n=>({...n,sectorId:s.target.value})),children:ze((ws==null?void 0:ws.sectors)||[],s=>s.name).map(s=>e.jsxs("option",{value:String(s.id),children:[_(s.name)," (",s.code,")"]},s.id))})]}),Q.error&&e.jsx("div",{className:"m-err",children:Q.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ve,{type:"button",disabled:Q.busy,onClick:()=>we({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ve,{type:"button",$primary:!0,disabled:Q.busy,onClick:Ir,children:Q.busy?"Movendo...":"Salvar localização"})]})]})}),ge.open&&ge.machine&&e.jsx(Hs,{onClick:()=>!ge.busy&&Xe({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(Ws,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",ge.machine.hostname,"?"]}),e.jsx(Dt,{type:"button",onClick:()=>!ge.busy&&Xe({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(de,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:ge.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),ge.error&&e.jsx("div",{className:"m-err",children:ge.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ve,{type:"button",disabled:ge.busy,onClick:()=>Xe({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ve,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:ge.busy,onClick:Fr,children:ge.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),!gt&&H.open&&e.jsx(Hs,{onClick:()=>!H.busy&&he(s=>({...s,open:!1,error:""})),children:e.jsxs(Ws,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(Dt,{type:"button",onClick:()=>!H.busy&&he(s=>({...s,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(de,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Consolida páginas impressas, trabalhos e falhas por unidade, impressora e usuário no padrão LGPD (A4 pronto para salvar em PDF)."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:H.preset,onChange:s=>he(n=>({...n,preset:s.target.value,error:""})),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),H.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:H.startDate,onChange:s=>he(n=>({...n,startDate:s.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:H.endDate,onChange:s=>he(n=>({...n,endDate:s.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:H.unitId,onChange:s=>he(n=>({...n,unitId:s.target.value,sectorId:"ALL",error:""})),children:[e.jsx("option",{value:"ALL",children:G!=="ALL"?`Todas do bairro ${G} (${d.length})`:`Todas as unidades (${b.length})`}),(G!=="ALL"?d:b).map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-sector",children:"Setor"}),e.jsxs("select",{id:"inv-print-sector",value:H.sectorId,onChange:s=>he(n=>({...n,sectorId:s.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:H.unitId==="ALL"?`Todos os setores (${lt.length})`:`Todos os setores da unidade (${lt.length})`}),lt.map(s=>e.jsx("option",{value:String(s.id),children:H.unitId==="ALL"?`${_(s.name)} — ${s.unitName}`:_(s.name)},s.id))]})]}),H.error&&e.jsx("div",{className:"m-err",children:H.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ve,{type:"button",disabled:H.busy,onClick:()=>he(s=>({...s,open:!1,error:""})),children:"Cancelar"}),e.jsxs(Ve,{type:"button",$primary:!0,disabled:H.busy,onClick:Rr,children:[e.jsx(Xs,{size:14}),e.jsx("span",{children:H.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{Ua as InventoryView};
