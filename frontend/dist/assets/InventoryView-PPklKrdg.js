import{f as _,r as i,A as Pe,B as Ve,C as G,j as e,E as hs,G as It,H as zs,J as _s,K as Rr,L as ys,N as Ws,O as Tr,P as hr,Q as Fr,T as ne,l as Dr,U as xr,h as f,V as Or,X as Gs,Y as qs,Z as zr,a as Ns,d as Mt,_ as cs,$ as vt,a0 as Ks,a1 as Vs,R as Mr,a2 as Ss,a3 as ws,a4 as Qs,a5 as ps,a6 as Ys,a7 as Br,a8 as Ur,a9 as Hr,aa as Wr,ab as Gr,ac as qr}from"./index-B0NAY5KE.js";import{F as Kr}from"./FleetChartsPanel-Iw-_PjoA.js";function qe(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Zs(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):a.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Vr(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):a.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Qr(t){var F,E,ve,pt;const a=(t==null?void 0:t.printing)||{},c=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],v=Number(a.total_pages||0),k=Number(a.total_snmp_pages||0),Q=c.sort((g,De)=>Math.max(Number(De.snmp_printed_pages||0),Number(De.printed_pages||0))-Math.max(Number(g.snmp_printed_pages||0),Number(g.printed_pages||0))).map(g=>{const De=Number(g.printed_pages||0),oe=Number(g.snmp_printed_pages||0),he=k>0?k:v,Oe=k>0?oe:De,jt=he>0?(Oe/he*100).toFixed(1):"0.0";return`<tr>
        <td><strong>${qe(_(g.name||"—"))}</strong></td>
        <td>${qe(_(g.neighborhood||"Ipojuca"))}</td>
        <td class="num">${Number(g.total_network_devices||0)}</td>
        <td class="num">${jt}%</td>
        <td class="num">${De.toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${oe.toLocaleString("pt-BR")}</strong></td>
      </tr>`}).join(""),fe=(a.by_printer||[]).map(g=>`<tr>
        <td><strong>${qe(_(g.name||"—"))}</strong></td>
        <td>${qe(_(g.unit_name||"—"))}</td>
        <td>${qe(g.address||"—")}</td>
        <td class="num">${g.min_toner_pct!==null&&g.min_toner_pct!==void 0?`${g.min_toner_pct}%`:"—"}</td>
        <td class="num">${Number(g.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(g.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(g.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
        <td class="num">${g.lifetime_pages!==null&&g.lifetime_pages!==void 0?Number(g.lifetime_pages).toLocaleString("pt-BR"):"—"}</td>
      </tr>`).join(""),ee=(a.by_user||[]).map(g=>`<tr>
        <td><strong>${qe(g.user_name||"—")}</strong></td>
        <td>${qe((g.machines||[]).join(", ")||"—")}</td>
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
      <div class="subtitle">Escopo: ${qe(_(((F=t==null?void 0:t.filters)==null?void 0:F.scope_label)||"Rede completa"))} · Período: ${qe(((E=t==null?void 0:t.period)==null?void 0:E.label)||"")} (${Zs((ve=t==null?void 0:t.period)==null?void 0:ve.start_iso)} a ${Zs((pt=t==null?void 0:t.period)==null?void 0:pt.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${qe((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Em: ${Vr(t==null?void 0:t.generated_at)}</div>
    </div>
  </header>

  <section class="block">
    <h2>Resumo de Volume Impresso no Período</h2>
    <div class="kpi-row">
      <div class="kpi"><span>Auditado (Agentes)</span><strong>${v.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${k.toLocaleString("pt-BR")}</strong></div>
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
      <tbody>${Q||'<tr><td colspan="6">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(a.by_printer||[]).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trab.</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th><th class="num">Contador Vida</th></tr></thead>
      <tbody>${fe||'<tr><td colspan="8">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(a.by_user||[]).length})</h2>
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
</html>`}const Yr=f.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Zr=f.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Vt=f.div`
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
`,Jr=f.div`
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
`,re=f.button`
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
`,Js=f.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,Ls=f.table`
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
`,Xr=f.div`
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
`,Xs=f.span`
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
`,ea=f.div`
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
`,ta=Or`
  0% { background-position: -220px 0; }
  100% { background-position: 220px 0; }
`,ae=f.span`
  display: inline-block;
  width: ${({$w:t})=>t||"56px"};
  height: ${({$h:t})=>t||"22px"};
  border-radius: 5px;
  background: linear-gradient(90deg, #e7ebe8 25%, #f3f5f3 50%, #e7ebe8 75%);
  background-size: 440px 100%;
  animation: ${ta} 1.3s ease-in-out infinite;
`,sa=f.div`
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
`,$s=f.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,ks=f.div`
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
`,As=f.div`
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
`,Rt=f.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ae=f.button`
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
`;function Ce({active:t,dir:a}){const c=t&&a==="asc"?"#2D6A4F":"currentColor",v=t&&a==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:c,opacity:t&&a==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:v,opacity:t&&a==="desc"?1:.28})]})}function er(t){const c=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!c)return null;const v=[c[1],c[2],c[3],c[4]].map(Number);return v.some(k=>!Number.isInteger(k)||k<0||k>255)?null:((v[0]*256+v[1])*256+v[2])*256+v[3]}function tr(t){if(t!=null&&t.maintenance_mode)return 0;const a=t==null?void 0:t.health_status;return a==="OFFLINE"?4:a==="CRITICAL"?3:a==="WARNING"?2:a==="ONLINE"||a==="NORMAL"?1:0}const sr={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:300,toner_warn_pct:15,toner_crit_pct:5,is_color_printer_mode:"AUTO",cost_per_page_mono:"",cost_per_page_color:"",monthly_franchise_pages:"",monthly_fixed_cost:"",sync_approved_printer:!0};function rr({token:t,units:a=[],currentUser:c,scope:v="ALL",networkSyncNonce:k=0,latestDiscoveryEvent:Q=null,onOpenUnitInMap:fe,onOpenMachineInMap:ee}){var H,_e,is,Wt,le,He,J;const F=v==="PRINTERS",E=v==="NETWORK",[ve,pt]=i.useState([]),[g,De]=i.useState(null),[oe,he]=i.useState({}),[Oe,jt]=i.useState(!0),[U,Jt]=i.useState(""),[Se,Xt]=i.useState("ALL"),[tt,_t]=i.useState("ALL"),[I,Qe]=i.useState("ALL"),[x,yt]=i.useState({key:"name",dir:"asc"}),[q,ze]=i.useState(null),[P,Y]=i.useState(null),[de,D]=i.useState(!1),[S,te]=i.useState(null),[d,R]=i.useState(sr),[xe,ut]=i.useState(!1),[je,Me]=i.useState(""),[ge,Be]=i.useState(!1),[A,ie]=i.useState(""),[L,Bt]=i.useState("AUTO"),[Nt,Ut]=i.useState(""),[Ye,es]=i.useState(!1),[st,mt]=i.useState(!1),[ce,Ue]=i.useState([]),[K,ts]=i.useState(null),[ht,Ze]=i.useState(null),[St,wt]=i.useState(!1),[Lt,ss]=i.useState(""),[pe,rs]=i.useState(null),[se,rt]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[$t,as]=i.useState(!1),[at,nt]=i.useState(null),ot=(c==null?void 0:c.role)==="TECH_N1"||(c==null?void 0:c.role)==="ADMIN_N2",ns=(c==null?void 0:c.role)==="ADMIN_N2",be=i.useCallback(async()=>{if(t)try{const r=await Pe.getNetworkDevices(t);pt(r.devices||[]),De(r.summary||null),he(r.unit_probes||{})}catch(r){Y({err:!0,text:r.message||"Erro ao carregar ativos de rede."})}finally{jt(!1)}},[t]);i.useEffect(()=>{be()},[be,k]),i.useEffect(()=>{!Q||!ge||Number(Q.unit_id)===Number(A)&&(Ue(Q.discovered||[]),mt(!1),Ze({err:!1,text:`Varredura concluída pela sonda ${Q.probe_hostname}: ${(Q.discovered||[]).length} ativo(s) encontrado(s).`}))},[Q,ge,A]);const Je=i.useMemo(()=>Ve(a,r=>r.name),[a]),xs=i.useMemo(()=>{const r=Je.find(p=>Number(p.id)===Number(d.unit_id));return Ve((r==null?void 0:r.sectors)||[],p=>p.name)},[Je,d.unit_id]);i.useEffect(()=>{_t("ALL"),ze(null)},[v]);const it=i.useMemo(()=>F?ve.filter(r=>r.device_type==="PRINTER"):E?ve.filter(r=>r.device_type!=="PRINTER"):ve,[ve,F,E]),O=i.useMemo(()=>{var V;let r=0,p=0,j=0,m=0,w=0;const we={PRINTER:0,SWITCH:0,ROUTER:0,ACCESS_POINT:0,UPS:0,OTHER:0};for(const Z of it){const X=we[Z.device_type]!==void 0?Z.device_type:"OTHER";if(we[X]+=1,Z.device_type==="PRINTER"){const Xe=(V=Z.metrics)==null?void 0:V.min_toner_pct;Xe!=null&&Number(Xe)<=Number(Z.toner_warn_pct??15)&&(w+=1)}Z.maintenance_mode||(Z.health_status==="ONLINE"||Z.health_status==="NORMAL"?r+=1:Z.health_status==="WARNING"?p+=1:Z.health_status==="CRITICAL"?j+=1:Z.health_status==="OFFLINE"&&(m+=1))}return{total:it.length,online:r,warning:p,critical:j,offline:m,lowTonerCount:w,byType:we}},[it]),ue=(r,p="asc")=>{yt(j=>j.key===r?{key:r,dir:j.dir==="asc"?"desc":"asc"}:{key:r,dir:p})},lt=i.useMemo(()=>{const r=U.trim().toLowerCase(),p=it.filter(m=>{if(Se!=="ALL"&&Number(m.unit_id)!==Number(Se)||tt!=="ALL"&&m.device_type!==tt)return!1;if(I!=="ALL"){if(I==="ATTENTION"){if(m.health_status!=="WARNING"&&m.health_status!=="CRITICAL")return!1}else if(m.health_status!==I)return!1}return r?String(m.name||"").toLowerCase().includes(r)||String(m.ip_address||"").toLowerCase().includes(r)||String(m.hostname||"").toLowerCase().includes(r)||String(m.mac_address||"").toLowerCase().includes(r)||String(m.vendor||"").toLowerCase().includes(r)||String(m.model||"").toLowerCase().includes(r)||String(m.unit_name||"").toLowerCase().includes(r)||String(m.sector_name||"").toLowerCase().includes(r):!0}),j=x.dir==="asc"?1:-1;return[...p].sort((m,w)=>{var we,V,Z,X,Xe,Le;switch(x.key){case"unit":return(G(m.unit_name||"",w.unit_name||"")||G(m.sector_name||"",w.sector_name||"")||G(m.name||"",w.name||""))*j;case"ip":{const C=er(m.ip_address),B=er(w.ip_address);return C===null&&B===null?G(m.ip_address||m.hostname||"",w.ip_address||w.hostname||"")*j:C===null?1:B===null?-1:C!==B?(C-B)*j:G(m.name||"",w.name||"")}case"metric":{if(m.device_type==="PRINTER"&&w.device_type==="PRINTER"){const et=(we=m.metrics)==null?void 0:we.min_toner_pct,$e=(V=w.metrics)==null?void 0:V.min_toner_pct,We=et!=null&&Number.isFinite(Number(et))?Number(et):null,Ge=$e!=null&&Number.isFinite(Number($e))?Number($e):null;if(We===null&&Ge===null)return G(m.name||"",w.name||"");if(We===null)return 1;if(Ge===null)return-1;if(We!==Ge)return(We-Ge)*j}const C=(Z=m.metrics)==null?void 0:Z.ports_up,B=(X=w.metrics)==null?void 0:X.ports_up,M=C!=null&&Number.isFinite(Number(C))?Number(C):null,W=B!=null&&Number.isFinite(Number(B))?Number(B):null;return M===null&&W===null?G(m.name||"",w.name||""):M===null?1:W===null?-1:(M-W)*j}case"latency":{const C=m.last_latency_ms??((Xe=m.metrics)==null?void 0:Xe.latency_ms),B=w.last_latency_ms??((Le=w.metrics)==null?void 0:Le.latency_ms),M=C!=null&&Number.isFinite(Number(C))?Number(C):null,W=B!=null&&Number.isFinite(Number(B))?Number(B):null;return M===null&&W===null?G(m.name||"",w.name||""):M===null?1:W===null?-1:(M-W)*j}case"status":{const C=tr(m),B=tr(w);if(C!==B)return(C-B)*j;const M=m.last_seen_at?Date.parse(m.last_seen_at):null,W=w.last_seen_at?Date.parse(w.last_seen_at):null;return M!==null&&W!==null&&M!==W?(W-M)*j:G(m.name||"",w.name||"")}case"name":default:return G(m.name||m.ip_address||"",w.name||w.ip_address||"")*j}})},[it,U,Se,tt,I,x]),kt=(r=null)=>{var m;const p=(r==null?void 0:r.unit_id)||(Se!=="ALL"?Number(Se):((m=a[0])==null?void 0:m.id)||""),j=(r==null?void 0:r.device_type)||(E?"SWITCH":"PRINTER");te(null),Me(""),R({...sr,unit_id:String(p),sector_id:"",name:(r==null?void 0:r.name)||"",device_type:j,poll_interval_sec:j==="PRINTER"?300:60,ip_address:(r==null?void 0:r.ip_address)||"",hostname:(r==null?void 0:r.hostname)||"",vendor:(r==null?void 0:r.vendor)||"",model:(r==null?void 0:r.model)||"",mac_address:(r==null?void 0:r.mac_address)||"",snmp_community:"public"}),D(!0)},Ie=r=>{te(r),Me(""),R({unit_id:String(r.unit_id),sector_id:r.sector_id?String(r.sector_id):"",name:r.name||"",device_type:r.device_type||"PRINTER",ip_address:r.ip_address||"",hostname:r.hostname||"",vendor:r.vendor||"",model:r.model||"",mac_address:r.mac_address||"",check_mode:r.check_mode||"AUTO",snmp_enabled:!!r.snmp_enabled,snmp_version:r.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(r.poll_interval_sec||60),toner_warn_pct:Number(r.toner_warn_pct??15),toner_crit_pct:Number(r.toner_crit_pct??5),is_color_printer_mode:r.is_color_printer_mode||"AUTO",cost_per_page_mono:r.cost_per_page_mono!==null&&r.cost_per_page_mono!==void 0?String(r.cost_per_page_mono):"",cost_per_page_color:r.cost_per_page_color!==null&&r.cost_per_page_color!==void 0?String(r.cost_per_page_color):"",monthly_franchise_pages:r.monthly_franchise_pages!==null&&r.monthly_franchise_pages!==void 0?String(r.monthly_franchise_pages):"",monthly_fixed_cost:r.monthly_fixed_cost!==null&&r.monthly_fixed_cost!==void 0?String(r.monthly_fixed_cost):"",sync_approved_printer:!!r.sync_approved_printer}),D(!0)},dt=async r=>{r.preventDefault();const p=d.ip_address.trim(),j=d.hostname.trim();if(!p&&!j){Me("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}ut(!0),Me("");try{const m={unit_id:Number(d.unit_id),sector_id:d.sector_id?Number(d.sector_id):null,name:d.name.trim(),device_type:d.device_type,ip_address:p||null,hostname:j||null,vendor:d.vendor.trim()||null,model:d.model.trim()||null,mac_address:d.mac_address.trim()||null,check_mode:d.check_mode,snmp_enabled:d.snmp_enabled,snmp_version:d.snmp_version,poll_interval_sec:Number(d.poll_interval_sec||(d.device_type==="PRINTER"?300:60)),toner_warn_pct:Number(d.toner_warn_pct||15),toner_crit_pct:Number(d.toner_crit_pct||5),sync_approved_printer:d.sync_approved_printer};d.device_type==="PRINTER"&&(m.is_color_printer=d.is_color_printer_mode==="COLOR"?1:d.is_color_printer_mode==="MONO"?0:null,m.cost_per_page_mono=String(d.cost_per_page_mono??"").trim()===""?null:Number(String(d.cost_per_page_mono).replace(",",".")),m.cost_per_page_color=String(d.cost_per_page_color??"").trim()===""?null:Number(String(d.cost_per_page_color).replace(",",".")),m.monthly_franchise_pages=String(d.monthly_franchise_pages??"").trim()===""?null:Number(d.monthly_franchise_pages),m.monthly_fixed_cost=String(d.monthly_fixed_cost??"").trim()===""?null:Number(String(d.monthly_fixed_cost).replace(",","."))),d.snmp_community.trim()&&(m.snmp_community=d.snmp_community.trim()),S?(await Pe.updateNetworkDevice(t,S.id,m),Y({err:!1,text:`Ativo "${m.name}" atualizado com sucesso.`})):(await Pe.createNetworkDevice(t,m),Y({err:!1,text:`Ativo "${m.name}" cadastrado e agendado para 1ª sondagem imediata.`})),D(!1),await be()}catch(m){Me(m.message||"Falha ao salvar ativo de rede.")}finally{ut(!1)}},At=i.useCallback(async r=>{if(r){es(!0);try{const p=await Pe.getDiscoveredNetworkDevices(t,r);Ue(p.discovered||[]),ts(p.probe||null)}catch(p){Ze({err:!0,text:p.message})}finally{es(!1)}}},[t]),os=()=>{var p;const r=String(Se!=="ALL"?Se:((p=a[0])==null?void 0:p.id)||"");ie(r),Bt("AUTO"),Ut(""),Ze(null),mt(!1),Be(!0),r&&At(r)},gs=async()=>{var r,p;if(A){mt(!0),Ze(null);try{const j=await Pe.triggerUnitNetworkDiscovery(t,A,{subnet_cidr:Nt.trim()||null,probe_machine_id:L!=="AUTO"?Number(L):null});Ze({err:!1,text:`Descoberta enviada para a sonda ${((r=j.probe_machine)==null?void 0:r.hostname)||""} (${((p=j.probe_machine)==null?void 0:p.ip_address)||"LAN"}). Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(j){mt(!1),Ze({err:!0,text:j.message})}}},Re=i.useCallback(async r=>{var p,j,m;if(r){nt(null);try{const w=await Pe.getUnitProbeSettings(t,r);rs(w),rt({probe_mode:((p=w.settings)==null?void 0:p.probe_mode)||"AUTO",preferred_machine_id:(j=w.settings)!=null&&j.preferred_machine_id?String(w.settings.preferred_machine_id):"",subnet_cidr:((m=w.settings)==null?void 0:m.subnet_cidr)||"",default_snmp_community:""})}catch(w){nt({err:!0,text:w.message})}}},[t]),xt=()=>{var p;const r=String(Se!=="ALL"?Se:((p=a[0])==null?void 0:p.id)||"");ss(r),wt(!0),r&&Re(r)},Ht=async r=>{if(r.preventDefault(),!!Lt){as(!0),nt(null);try{const p={probe_mode:se.probe_mode,preferred_machine_id:se.preferred_machine_id?Number(se.preferred_machine_id):null,subnet_cidr:se.subnet_cidr.trim()||null};se.default_snmp_community.trim()&&(p.default_snmp_community=se.default_snmp_community.trim());const j=await Pe.updateUnitProbeSettings(t,Lt,p);rs(j),nt({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await be()}catch(p){nt({err:!0,text:p.message})}finally{as(!1)}}},Ct=async(r,p)=>{var j;r.stopPropagation();try{const m=await Pe.probeNetworkDeviceNow(t,p);Y({err:!1,text:`Sondagem imediata agendada na sonda ${((j=m.probe_machine)==null?void 0:j.hostname)||"da unidade"}.`})}catch(m){Y({err:!0,text:m.message})}},Te=r=>{const p=r.metrics||{};if(r.device_type==="PRINTER"){const j=Number(r.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[r.queue_count," na fila"]}):null,m=Number(r.audited_pages_today||0)===0&&Number(r.snmp_pages_today||0)>0?`${r.snmp_pages_today} página(s) registradas hoje via sonda SNMP (sem agente nas estações do setor)`:Number(r.snmp_pages_today||0)>Number(r.audited_pages_today||0)?`${r.snmp_pages_today} via SNMP (${r.audited_pages_today} auditada(s) por usuário)`:void 0,w=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[p.page_count?`${Number(p.page_count).toLocaleString("pt-BR")} págs`:"",p.page_count&&Number(r.pages_today||0)>0?" · ":"",Number(r.pages_today||0)>0?e.jsxs("span",{title:m,children:[r.pages_today," hoje"]}):"",r.is_color_printer&&e.jsx("span",{title:"Impressora colorida (CMYK)",style:{display:"inline-block",marginLeft:5,padding:"0 4px",borderRadius:3,background:"rgba(37, 99, 235, 0.1)",color:"#1D4ED8",fontSize:"0.59rem",fontWeight:700},children:"Color"}),j]});if(p.min_toner_pct!==null&&p.min_toner_pct!==void 0){const V=Number(p.min_toner_pct),Z=V<=Number(r.toner_crit_pct??5)?"#C81E1E":V<=Number(r.toner_warn_pct??15)?"#D97706":"#1F7A54",X=r.toner_days_remaining!==null&&r.toner_days_remaining!==void 0?Number(r.toner_days_remaining):null;return e.jsxs("div",{children:[e.jsxs(ea,{$color:Z,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${V}%`}})}),e.jsxs("span",{className:"txt",children:[V,"%"]}),X!==null&&X>0&&e.jsxs("span",{title:`Estimativa de autonomia com base no consumo médio diário (~${X} dia(s))`,style:{fontSize:"0.64rem",fontWeight:700,color:X<=3?"#C81E1E":X<=7?"#B45309":"#64748B",fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:["· ~",X,"d"]})]}),w]})}const we=Array.isArray(p.toners)&&p.toners.some(V=>String((V==null?void 0:V.status)||"").toUpperCase()==="OK"||!!(V!=null&&V.label));return e.jsxs("div",{children:[e.jsx("span",{style:{color:we?"#1F7A54":"#64748B",fontSize:"0.73rem",fontWeight:we?600:400},children:we?"Toner OK":p.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(p.page_count||0)>0||Number(r.pages_today||0)>0||Number(r.queue_count||0)>0)&&w]})}return r.device_type==="SWITCH"||r.device_type==="ROUTER"||r.device_type==="ACCESS_POINT"?p.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[p.ports_up??0,"/",p.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):r.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:p.on_battery?"#C81E1E":"#166534"},children:p.on_battery?"Em bateria":"Rede elétrica"}),p.battery_pct!==null&&p.battery_pct!==void 0?` · ${p.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(p.open_ports)&&p.open_ports.length>0?`Portas ${p.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Yr,{"data-network-devices-view":"true",children:[e.jsxs(Zr,{children:[e.jsxs(Vt,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",F?"Impressoras monitoradas":E?"Ativos de rede":"Ativos monitorados"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"48px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"126px",$h:"11px"})})]}):F?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:O.total}),e.jsx("span",{className:"k-sub",children:O.lowTonerCount>0?`${O.lowTonerCount} com toner baixo`:"Todas com suprimento OK"})]}):E?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:O.total}),e.jsxs("span",{className:"k-sub",children:[O.byType.SWITCH+O.byType.ROUTER+O.byType.ACCESS_POINT," ","rede · ",O.byType.UPS," nobreak",O.byType.OTHER>0?` · ${O.byType.OTHER} outro(s)`:""]})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(g==null?void 0:g.total)??ve.length}),e.jsxs("span",{className:"k-sub",children:[((H=g==null?void 0:g.by_type)==null?void 0:H.PRINTER)||0," imp ·"," ",(((_e=g==null?void 0:g.by_type)==null?void 0:_e.SWITCH)||0)+(((is=g==null?void 0:g.by_type)==null?void 0:is.ROUTER)||0)+(((Wt=g==null?void 0:g.by_type)==null?void 0:Wt.ACCESS_POINT)||0)," ","rede · ",((le=g==null?void 0:g.by_type)==null?void 0:le.UPS)||0," nobreak",Number(((He=g==null?void 0:g.by_type)==null?void 0:He.OTHER)||0)>0?` · ${g.by_type.OTHER} outro(s)`:""]})]})]}),e.jsxs(Vt,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"44px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"104px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:v==="ALL"?(g==null?void 0:g.online)??O.online:O.online}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]})]}),e.jsxs(Vt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",E?"Alertas ativos":"Alertas / Toner"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"120px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:v==="ALL"?(g==null?void 0:g.open_alerts)??O.warning+O.critical:O.warning+O.critical}),e.jsxs("span",{className:"k-sub",children:[O.warning+O.critical," ",F?"impressora(s)":"ativo(s)"," em atenção/crítico"]})]})]}),e.jsxs(Vt,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"116px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:v==="ALL"?(g==null?void 0:g.offline)??O.offline:O.offline}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]})]}),e.jsxs(Vt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),Oe&&!g?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"92px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(g==null?void 0:g.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",a.length," unidade(s)"]})]})]})]}),P&&e.jsx(Rt,{$err:P.err,children:P.text}),e.jsxs(Jr,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(hs,{size:14})}),e.jsx("input",{type:"text","aria-label":F?"Buscar impressora por nome, IP, hostname, modelo ou unidade":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:F?"Buscar impressora por nome, IP, modelo, MAC ou setor...":"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:U,onChange:r=>Jt(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:Se,onChange:r=>Xt(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Je.length,")"]}),Je.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]}),!F&&e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:tt,onChange:r=>_t(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Ve(Object.entries(It).filter(([r])=>!E||r!=="PRINTER"),([,r])=>r.label).map(([r,p])=>e.jsx("option",{value:r,children:p.label},r))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:I,onChange:r=>Qe(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(re,{type:"button",onClick:be,title:"Atualizar lista",children:[e.jsx(zs,{size:14})," Atualizar"]}),ot&&e.jsxs(re,{type:"button",onClick:os,"data-netdev-action":"discover",children:[e.jsx(_s,{size:14})," Descobrir na LAN"]}),ns&&e.jsxs(re,{type:"button",onClick:xt,"data-netdev-action":"probes",children:[e.jsx(Rr,{size:14})," Sondas"]}),ot&&e.jsxs(re,{type:"button",$primary:!0,onClick:()=>kt(),"data-netdev-action":"create",children:[e.jsx(ys,{size:14})," ",F?"Cadastrar impressora":"Cadastrar ativo"]})]})]}),e.jsx(Js,{children:Oe?e.jsxs(Ls,{"aria-busy":"true","aria-label":"Carregando ativos de rede",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":x.key==="name"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="name",onClick:()=>ue("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Ce,{active:x.key==="name",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="unit"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="unit",onClick:()=>ue("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Ce,{active:x.key==="unit",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="ip"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="ip",onClick:()=>ue("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Ce,{active:x.key==="ip",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="metric"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="metric",onClick:()=>ue("metric","asc"),title:F?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Ce,{active:x.key==="metric",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="latency"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="latency",onClick:()=>ue("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Ce,{active:x.key==="latency",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="status"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="status",onClick:()=>ue("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Ce,{active:x.key==="status",dir:x.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:[1,2,3,4].map(r=>e.jsxs("tr",{style:{cursor:"default"},children:[e.jsx("td",{children:e.jsx(ae,{$w:"150px",$h:"16px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"118px",$h:"15px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"96px",$h:"15px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"84px",$h:"15px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"64px",$h:"15px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"58px",$h:"18px"})}),e.jsx("td",{style:{textAlign:"right"},children:e.jsx(ae,{$w:"56px",$h:"22px"})})]},r))})]}):lt.length===0?e.jsxs(sa,{children:[e.jsx("h3",{children:F?"Nenhuma impressora encontrada neste filtro":"Nenhum ativo de rede cadastrado neste filtro"}),e.jsx("p",{children:F?"Use Descobrir na LAN para encontrar impressoras SNMP/IPP na rede da unidade ou cadastre manualmente pelo IP ou hostname.":"Use Descobrir na LAN para varrer automaticamente switches, roteadores, access points e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo hostname ou IP privado."}),ot&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(re,{type:"button",onClick:os,children:[e.jsx(_s,{size:14})," Descobrir na LAN"]}),e.jsxs(re,{type:"button",$primary:!0,onClick:()=>kt(),children:[e.jsx(ys,{size:14})," ",F?"Cadastrar impressora":"Cadastrar ativo"]})]})]}):e.jsxs(Ls,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":x.key==="name"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="name",onClick:()=>ue("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Ce,{active:x.key==="name",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="unit"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="unit",onClick:()=>ue("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Ce,{active:x.key==="unit",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="ip"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="ip",onClick:()=>ue("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Ce,{active:x.key==="ip",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="metric"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="metric",onClick:()=>ue("metric","asc"),title:F?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Ce,{active:x.key==="metric",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="latency"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="latency",onClick:()=>ue("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Ce,{active:x.key==="latency",dir:x.dir})]})}),e.jsx("th",{"aria-sort":x.key==="status"?x.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Ae,{type:"button",$active:x.key==="status",onClick:()=>ue("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Ce,{active:x.key==="status",dir:x.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:lt.map(r=>{const p=It[r.device_type]||It.OTHER,j=r.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Ws[r.health_status]||Ws.UNKNOWN,m=oe[r.unit_id];return e.jsxs("tr",{onClick:()=>ze(r.id),"data-netdev-row":r.id,children:[e.jsx("td",{children:e.jsxs(Xr,{$tint:p.color,children:[e.jsx("span",{className:"ico-box",children:Tr(r.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:r.name}),e.jsxs("div",{className:"meta",children:[p.short,r.vendor||r.model?` · ${[r.vendor,r.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:r.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:r.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(hr,{size:11})," ",r.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:r.ip_address||r.hostname||"Aguardando DHCP"}),r.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:r.hostname&&r.ip_address?`${r.hostname}${r.mac_address?` · ${r.mac_address}`:""}`:r.mac_address||(r.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:Te(r)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:r.latency_ms!==null&&r.latency_ms!==void 0?`${r.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:m!=null&&m.elected_machine?`Sonda: ${m.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(Xs,{$bg:j.bg,$fg:j.fg,$dot:j.dot,children:[e.jsx("span",{className:"dot"}),j.label]})}),e.jsx("td",{style:{textAlign:"right"},children:ot&&e.jsxs(re,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:w=>Ct(w,r.id),children:[e.jsx(zs,{size:12})," Testar"]})})]},r.id)})})]})}),q&&e.jsx(Fr,{token:t,deviceId:q,currentUser:c,syncNonce:k,onClose:()=>ze(null),onEditDevice:r=>{ze(null),Ie(r)},onDeletedDevice:()=>{ze(null),be()},onUpdatedDevice:()=>be(),onOpenUnitInMap:fe,onOpenProbeMachine:ee}),de&&e.jsx($s,{onClick:()=>D(!1),children:e.jsxs(ks,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:S?`Editar ativo: ${S.name}`:"Cadastrar ativo de rede"}),e.jsx(re,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>D(!1),children:e.jsx(ne,{size:14})})]}),e.jsxs("form",{onSubmit:dt,children:[e.jsxs("div",{className:"m-body",children:[je&&e.jsx(Rt,{$err:!0,children:je}),e.jsxs(As,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:d.unit_id,onChange:r=>R({...d,unit_id:r.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),Je.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:d.sector_id,onChange:r=>R({...d,sector_id:r.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),xs.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:d.device_type,onChange:r=>{const p=r.target.value,j=Number(d.poll_interval_sec),m=!S&&(j===60||j===300||!j)?p==="PRINTER"?300:60:d.poll_interval_sec;R({...d,device_type:p,poll_interval_sec:m})},children:Ve(Object.entries(It),([,r])=>r.label).map(([r,p])=>e.jsx("option",{value:r,children:p.label},r))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:d.name,onChange:r=>R({...d,name:r.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:d.hostname,onChange:r=>R({...d,hostname:r.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",d.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!d.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:d.ip_address,onChange:r=>R({...d,ip_address:r.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:d.check_mode,onChange:r=>R({...d,check_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:d.mac_address,onChange:r=>R({...d,mac_address:r.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:d.vendor,onChange:r=>R({...d,vendor:r.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:d.model,onChange:r=>R({...d,model:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:S?"(deixe vazio para manter atual)":"public",value:d.snmp_community,onChange:r=>R({...d,snmp_community:r.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:d.poll_interval_sec,onChange:r=>R({...d,poll_interval_sec:r.target.value})})]}),d.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:d.toner_warn_pct,onChange:r=>R({...d,toner_warn_pct:r.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:d.toner_crit_pct,onChange:r=>R({...d,toner_crit_pct:r.target.value})})]}),e.jsxs("label",{children:["Tipo de Impressora (Cor)",e.jsxs("select",{value:d.is_color_printer_mode||"AUTO",onChange:r=>R({...d,is_color_printer_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (detecta CMYK)"}),e.jsx("option",{value:"MONO",children:"Monocromática (P&B)"}),e.jsx("option",{value:"COLOR",children:"Colorida (P&B + Cor)"})]})]}),e.jsxs("label",{children:["Franquia Mensal (págs, opcional)",e.jsx("input",{type:"number",min:0,max:1e7,placeholder:"Ex: 5000",value:d.monthly_franchise_pages,onChange:r=>R({...d,monthly_franchise_pages:r.target.value})})]}),e.jsxs("label",{children:["Custo por Página P&B (R$, opcional)",e.jsx("input",{type:"number",step:"0.0001",min:0,max:50,placeholder:"Ex: 0.08",value:d.cost_per_page_mono,onChange:r=>R({...d,cost_per_page_mono:r.target.value})})]}),e.jsxs("label",{children:["Custo por Página Colorida (R$, opcional)",e.jsx("input",{type:"number",step:"0.0001",min:0,max:100,placeholder:"Ex: 0.45",value:d.cost_per_page_color,onChange:r=>R({...d,cost_per_page_color:r.target.value})})]}),e.jsxs("label",{className:"full",children:["Custo Fixo Mensal / Locação (R$, opcional)",e.jsx("input",{type:"number",step:"0.01",min:0,max:1e5,placeholder:"Ex: 350.00",value:d.monthly_fixed_cost,onChange:r=>R({...d,monthly_fixed_cost:r.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:d.sync_approved_printer,onChange:r=>R({...d,sync_approved_printer:r.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(re,{type:"button",onClick:()=>D(!1),children:"Cancelar"}),e.jsx(re,{type:"submit",$primary:!0,disabled:xe,children:xe?"Salvando...":S?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),ge&&e.jsx($s,{onClick:()=>Be(!1),children:e.jsxs(ks,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(re,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Be(!1),children:e.jsx(ne,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(As,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:A,onChange:r=>{ie(r.target.value),Bt("AUTO"),At(r.target.value)},children:Je.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Computador Sonda (Sub-rede)",e.jsxs("select",{value:L,onChange:r=>Bt(r.target.value),children:[e.jsxs("option",{value:"AUTO",children:["Automático (",K!=null&&K.elected_machine?`${K.elected_machine.hostname} · ${K.elected_machine.ip_address||"LAN"}`:"Sonda eleita",")"]}),Ve(((K==null?void 0:K.candidates)||[]).filter(r=>String(r.health_status||"").toUpperCase()!=="OFFLINE"),r=>r.hostname).map(r=>{const p=String(r.ip_address||"").trim().split("."),j=p.length===4?` · sub-rede ${p[0]}.${p[1]}.${p[2]}.0/24`:"";return e.jsxs("option",{value:String(r.id),children:[r.hostname," (",r.ip_address||"sem IP",j,")"]},r.id)})]})]}),e.jsxs("label",{className:"full",children:["Sub-rede /24 (opcional — vazio usa a rede da sonda escolhida)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:Nt,onChange:r=>Ut(r.target.value)})]})]}),e.jsx("p",{style:{margin:"0",fontSize:"0.74rem",color:"#64748B",lineHeight:1.4},children:"No monitoramento contínuo após cadastrar o equipamento, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline quando há múltiplas redes na unidade."}),K&&e.jsx(Rt,{$err:!K.elected_machine,children:K.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",K.elected_machine.hostname," (",K.elected_machine.ip_address," · v",K.elected_machine.agent_version,")",!K.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Dr,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),ht&&e.jsx(Rt,{$err:ht.err,children:ht.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:Ye?"Carregando resultados...":`${ce.length} equipamento(s) descoberto(s)`}),e.jsxs(re,{type:"button",$primary:!0,disabled:st||!(K!=null&&K.elected_machine),onClick:gs,children:[e.jsx(_s,{size:14})," ",st?"Varrendo LAN...":"Iniciar varredura"]})]}),ce.length>0&&e.jsx(Js,{children:e.jsxs(Ls,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:ce.map(r=>{const p=It[r.suggested_type]||It.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[r.ip_address,r.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:r.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:p.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[r.vendor,r.model||r.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(r.open_ports||[]).join(", ")||"—",r.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:r.already_monitored?e.jsxs(Xs,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(xr,{size:11})," Monitorado"]}):e.jsxs(re,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{Be(!1);const j=String(r.hostname_hint||"").trim(),m=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(j)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(j)?j:"";kt({unit_id:Number(A),device_type:r.suggested_type,ip_address:r.ip_address,hostname:m,mac_address:r.mac_address||"",vendor:r.vendor||"",model:r.model||"",name:r.hostname_hint||`${p.short} ${r.vendor||r.ip_address}`.trim()})},children:[e.jsx(ys,{size:12})," Monitorar"]})})]},r.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(re,{type:"button",onClick:()=>Be(!1),children:"Fechar"})})]})}),St&&e.jsx($s,{onClick:()=>wt(!1),children:e.jsxs(ks,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(re,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>wt(!1),children:e.jsx(ne,{size:14})})]}),e.jsxs("form",{onSubmit:Ht,children:[e.jsxs("div",{className:"m-body",children:[at&&e.jsx(Rt,{$err:at.err,children:at.text}),e.jsxs(As,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:Lt,onChange:r=>{ss(r.target.value),Re(r.target.value)},children:Je.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:se.probe_mode,onChange:r=>rt({...se,probe_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:se.preferred_machine_id,onChange:r=>rt({...se,preferred_machine_id:r.target.value}),disabled:se.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),Ve((pe==null?void 0:pe.candidates)||[],r=>r.hostname).map(r=>e.jsxs("option",{value:r.id,children:[r.hostname," (",r.ip_address," · ",r.health_status,")"]},r.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:se.subnet_cidr,onChange:r=>rt({...se,subnet_cidr:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(J=pe==null?void 0:pe.settings)!=null&&J.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:se.default_snmp_community,onChange:r=>rt({...se,default_snmp_community:r.target.value})})]})]}),pe&&e.jsx(Rt,{$err:!pe.elected_machine,children:pe.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",pe.elected_machine.hostname," (",pe.elected_machine.ip_address,") · ",pe.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(re,{type:"button",onClick:()=>wt(!1),children:"Fechar"}),e.jsx(re,{type:"submit",$primary:!0,disabled:$t,children:$t?"Salvando...":"Salvar configuração"})]})]})]})})]})}const ra=f.div`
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
`,aa=f.div`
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
`,Ke=f.button`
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
`,gr=f.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Zt=f.div`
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
`,na=f.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,ar=f.div`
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
`,nr=f.div`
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
`,Cs=f.button`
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
`,or=f.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,ir=f.button`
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
`,oa=f.div`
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
`,ia=f(gr)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,la=f.button`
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
`,da=f.div`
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
`,lr=f.div`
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
`,Qt=f.button`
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
`,Es=f.div`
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
`;f.button`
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
`;const ca=f.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,pa=f.button`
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
`,ua=f.button`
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
`,Ps=f.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Is=f.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,Rs=f.table`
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
`,Ee=f.span`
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
`,ma=f.button`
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
`,ha=f.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,xa=f.button`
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
`,ga=f.div`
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
`,Ts=f.button`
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
`,ba=f.button`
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
`,fa=f.div`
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
`,va=f.div`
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
`,Yt=f(Zt).attrs({as:"button",type:"button"})`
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
`,ja=f.div`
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
`,_a=f.div`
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
`,ya=f.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`,us=f.span`
  font-weight: 700;
  color: ${({$critical:t})=>t?"#B91C1C":"#92400E"};
`,Na=f.button`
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
`,Tt=f.button`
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
`,Ft=f.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Fs=f.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Ds=f.div`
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
`,dr=f.button`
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
`;function Sa(t,a){if(!a||a==="ALL")return!0;const c=vt(t);if(a==="UNKNOWN")return c<=0;const v=Number(a);return!Number.isFinite(v)||v<=0?!0:c===v}function wa(t,a){if(!a||a==="ALL")return!0;const c=String((t==null?void 0:t.disk_type)||"").toLowerCase();return a==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(c):a==="NVME"?c.includes("nvme"):a==="SSD"?c.includes("ssd")||c.includes("nvme"):!0}function La(t,a){if(!a||a==="ALL")return!0;const c=String((t==null?void 0:t.os_version)||"").toLowerCase();return a==="WIN11"?/windows\s*11/.test(c):a==="WIN10"?/windows\s*10/.test(c):a==="SERVER"?/server/.test(c):a==="OTHER"?!/windows\s*11/.test(c)&&!/windows\s*10/.test(c)&&!/server/.test(c):!0}const Ne={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},Os={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",ram_gb:"Memória RAM",disk_total_gb:"Disco total",disk_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},Ms=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|chassis|sku|invalid|n\/a|-+|0+|system manufacturer)$/i;function $a(t,a,c){const v=[t,a];for(const Q of v){const fe=_(String(Q||"")).trim();if(fe&&!Ms.test(fe))return fe}const k=_(String(c||"")).trim();return k&&!Ms.test(k)?k:"Modelo não informado"}function ka(t){const a=Mt(t);if(!a.hasValidLastSeen||a.offlineSeconds===null)return"Sem comunicação registrada";const c=a.offlineSeconds;if(c<60)return"Desligado agora";const v=Math.floor(c/60);if(v<60)return`Desligado há ${v}m`;const k=Math.floor(v/60);if(k<24)return`Desligado há ${k}h`;const Q=Math.floor(k/24);return`Sem comunicação há ${Q} ${Q===1?"dia":"dias"}`}function cr(t){const c=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!c)return null;const v=[c[1],c[2],c[3],c[4]].map(Number);return v.some(k=>!Number.isInteger(k)||k<0||k>255)?null:((v[0]*256+v[1])*256+v[2])*256+v[3]}function pr(t){if(!(t!=null&&t.last_seen_at))return null;const a=Date.parse(t.last_seen_at);return Number.isFinite(a)?a:null}function ur(t){const a=t==null?void 0:t.health_status;if(a==="CRITICAL")return{rank:4,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(a==="WARNING")return{rank:3,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(a==="OFFLINE"){const v=Mt(t).offlineSeconds;return{rank:2,detail:v===null?Number.MAX_SAFE_INTEGER:v}}return{rank:1,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))}}const Dt=f.button`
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
`;function Ot({active:t,dir:a}){const c=t&&a==="asc"?"#2D6A4F":"currentColor",v=t&&a==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:c,opacity:t&&a==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:v,opacity:t&&a==="desc"?1:.28})]})}function Aa(t){const a={cpu:!1,ram:!1,disk:!1,extraLabel:null},c=t==null?void 0:t.health_status;if(c!=="WARNING"&&c!=="CRITICAL")return a;const v=Number((t==null?void 0:t.cpu_usage_pct)||0),k=Number((t==null?void 0:t.ram_usage_pct)||0),Q=Number((t==null?void 0:t.disk_usage_pct)||0),fe=Number((t==null?void 0:t.cpu_temp_c)||0),ee=String((t==null?void 0:t.health_reason)||"").trim();if(v>=80&&(a.cpu=!0),k>=80&&(a.ram=!0),Q>=80&&(a.disk=!0),/cpu|processador/i.test(ee)&&(a.cpu=!0),/ram|mem[oó]ria/i.test(ee)&&(a.ram=!0),/disco|disk|armazen/i.test(ee)&&(a.disk=!0),fe>=75||/temp/i.test(ee)?a.extraLabel=fe>0?`Temp ${Math.round(fe)}°C`:"Temp":/spooler/i.test(ee)&&(a.extraLabel="Spooler"),!a.cpu&&!a.ram&&!a.disk&&!a.extraLabel){const F=Math.max(v,k,Q);F>0?Q===F?a.disk=!0:k===F?a.ram=!0:a.cpu=!0:ee&&!/normal/i.test(ee)&&(a.extraLabel=ee.length>22?`${ee.slice(0,21)}…`:ee)}return a}const Ca=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function zt(t,a){if(a==null||a==="")return"—";const c=String(t||"").toLowerCase();if(c==="ram_total_mb"){const v=Number(a);if(Number.isFinite(v)&&v>0){const k=vt({ram_total_mb:v});return k?`${k} GB (${v} MB)`:`${v} MB`}}if(c==="ram_total_gb"||c==="disk_total_gb"){const v=Number(a);if(Number.isFinite(v)&&v>0)return`${v} GB`}return String(a)}function mr(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function ct(t){let a=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(a)&&(a=`'${a}`),`"${a.replace(/"/g,'""')}"`}function ms(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?"—":a.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function Ia({token:t,units:a=[],allMachines:c=[],networkDevices:v=[],networkSyncNonce:k=0,softwareSyncNonce:Q=0,hardwareSyncNonce:fe=0,initialTab:ee=null,onConsumeInitialTab:F=null,filterRequest:E=null,onConsumeFilterRequest:ve=null,unseenHardwareCount:pt=0,onMarkHardwareChangesSeen:g=null,latestDiscoveryEvent:De=null,currentUser:oe,latestAgentVersion:he="2.10.0-native-exe",inspectedMachineId:Oe=null,onInspectMachine:jt=null,onOpenMachineInMap:U,onOpenUnitInMap:Jt,onUpdateLocation:Se,onRevokeMachine:Xt,onDeleteMachine:tt,onRefreshFleet:_t}){var Us,Hs;const[I,Qe]=i.useState("EQUIPMENT"),[x,yt]=i.useState(""),[q,ze]=i.useState("ALL"),[P,Y]=i.useState("ALL"),[de,D]=i.useState("ALL"),[S,te]=i.useState("ALL"),[d,R]=i.useState("ALL"),[xe,ut]=i.useState("ALL"),[je,Me]=i.useState("ALL"),[ge,Be]=i.useState("ALL"),[A,ie]=i.useState("ALL"),[L,Bt]=i.useState({key:"hostname",dir:"asc"}),[Nt,Ut]=i.useState(!1),[Ye,es]=i.useState(()=>{try{const s=window.localStorage.getItem("pulso_inv_charts_open");return s===null?!0:s==="1"}catch{return!0}}),[st,mt]=i.useState("CHARTS"),[ce,Ue]=i.useState(null),[K,ts]=i.useState(""),[ht,Ze]=i.useState([]),[St,wt]=i.useState("HARDWARE"),[Lt,ss]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[pe,rs]=i.useState(0),[se,rt]=i.useState(!1),[$t,as]=i.useState(""),[at,nt]=i.useState([]),[ot,ns]=i.useState([]),[be,Je]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[xs,it]=i.useState(!1),[O,ue]=i.useState(""),[lt,kt]=i.useState("ALL"),[Ie,dt]=i.useState("ALL"),[At,os]=i.useState("ALPHA"),[gs,Re]=i.useState(null),[xt,Ht]=i.useState("INSTALLED"),[Ct,Te]=i.useState(""),[H,_e]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[is,Wt]=i.useState(null),[le,He]=i.useState({open:!1,machine:null,busy:!1,error:""}),[J,r]=i.useState({open:!1,preset:"30D",startDate:"",endDate:"",unitId:"ALL",busy:!1,error:""}),p=(oe==null?void 0:oe.role)==="ADMIN_N2",j=(oe==null?void 0:oe.role)==="DEMO",m=p||(oe==null?void 0:oe.role)==="TECH_N1",w=i.useMemo(()=>v.filter(s=>s.device_type==="PRINTER").length,[v]),we=i.useMemo(()=>v.filter(s=>s.device_type!=="PRINTER").length,[v]),V=async()=>{if(t){rt(!0);try{const s=await Pe.getInventoryChanges(t,{category:St,limit:200});Ze(s.changes||[]),s.counts&&ss(n=>({...n,...s.counts})),typeof s.latest_hardware_change_id=="number"&&rs(s.latest_hardware_change_id)}catch{Ze([])}finally{rt(!1)}}};i.useEffect(()=>{V()},[t,St,fe]),i.useEffect(()=>{ee==="CHANGES"&&(Qe("CHANGES"),F==null||F())},[ee,F]),i.useEffect(()=>{E!=null&&E.nonce&&(Qe(E.tab||"EQUIPMENT"),yt(E.search||""),ze("ALL"),Y(E.unitId?String(E.unitId):"ALL"),D("ALL"),te(E.status||"ALL"),R(E.chassis||"ALL"),ut(E.ram||"ALL"),Me(E.diskType||"ALL"),Be(E.os||"ALL"),ie("ALL"),(E.ram||E.diskType||E.os||E.chassis)&&Ut(!0),ve==null||ve())},[E,ve]),i.useEffect(()=>{try{window.localStorage.setItem("pulso_inv_charts_open",Ye?"1":"0")}catch{}},[Ye]),i.useEffect(()=>{if(!ce)return;const s=()=>Ue(null),n=o=>{o.key==="Escape"&&Ue(null)};return window.addEventListener("click",s),window.addEventListener("scroll",s,!0),window.addEventListener("resize",s),window.addEventListener("keydown",n),()=>{window.removeEventListener("click",s),window.removeEventListener("scroll",s,!0),window.removeEventListener("resize",s),window.removeEventListener("keydown",n)}},[ce]),i.useEffect(()=>{I==="CHANGES"&&g&&g(pe)},[I,pe,g]);const Z=async()=>{if(t){it(!0);try{const s=await Pe.getFleetSoftware(t,{unitId:lt!=="ALL"?lt:null,scope:Ie!=="ALL"?Ie:null});nt(Array.isArray(s==null?void 0:s.catalog)?s.catalog:[]),ns(Array.isArray(s==null?void 0:s.inventoried_machines_list)?s.inventoried_machines_list:[]),s!=null&&s.summary&&Je(s.summary)}catch{nt([]),ns([])}finally{it(!1)}}};i.useEffect(()=>{Z()},[t,lt,Ie,Q]);const X=i.useMemo(()=>{const s=O.trim().toLowerCase();return[...s?at.filter(o=>{const l=(o.versions||[]).join(" "),h=(o.machines||[]).map(N=>N.hostname).join(" ");return`${o.software_name||""} ${o.publisher||""} ${l} ${h}`.toLowerCase().includes(s)}):at].sort((o,l)=>{if(At==="COUNT"){const h=Number(l.machine_count||0)-Number(o.machine_count||0);if(h!==0)return h}return _(o.software_name||"").localeCompare(_(l.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[at,O,At]),Xe=i.useMemo(()=>{const s=new Map;for(const n of a){const o=Gs(n),l=s.get(o)||{key:o,label:Qs(o),count:0};l.count+=1,s.set(o,l)}return[...s.values()].sort((n,o)=>n.key===qs?1:o.key===qs?-1:G(n.label,o.label))},[a]),Le=i.useMemo(()=>Ve(a,s=>s.name),[a]),C=i.useMemo(()=>q==="ALL"?Le:Le.filter(s=>Gs(s)===q),[Le,q]),B=i.useMemo(()=>new Set(C.map(s=>Number(s.id))),[C]),M=i.useMemo(()=>c.filter(s=>!Number(s.is_revoked)),[c]),W=i.useMemo(()=>c.filter(s=>Number(s.is_revoked)),[c]),et=(s,{ignoreUnit:n=!1,ignoreSector:o=!1}={})=>{if(q!=="ALL"&&!B.has(Number(s.unit_id))||!n&&P!=="ALL"&&Number(s.unit_id)!==Number(P)||!o&&de!=="ALL"&&Number(s.sector_id)!==Number(de)||d!=="ALL"&&Ns(s)!==d||!Sa(s,xe)||!wa(s,je)||!La(s,ge))return!1;const l=x.trim().toLowerCase();return!(l&&![s.hostname,s.logged_user,s.logged_user_display,ps(s),s.ip_address,s.mac_address,s.serial_number,s.cpu_model,s.model,s.hardware_model,s.disk_type,s.os_version,s.unit_name,s.unit_neighborhood,s.sector_name,s.sector_code].map(b=>_(String(b||"")).toLowerCase()).join(" ").includes(l))},$e=i.useMemo(()=>M.filter(s=>et(s)),[M,q,B,P,de,d,xe,je,ge,A,x,he]),We=i.useMemo(()=>{const s=new Map;for(const n of C)s.set(Number(n.id),{id:Number(n.id),name:_(n.name),code:n.code||"",neighborhood:zr(n),total:0,normal:0,warning:0,critical:0,offline:0});for(const n of M){if(!et(n,{ignoreUnit:!0,ignoreSector:!0}))continue;const o=Number(n.unit_id);s.has(o)||s.set(o,{id:o,name:_(n.unit_name||`Unidade #${o}`),code:"",neighborhood:_(n.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const l=s.get(o);l.total+=1,n.health_status==="CRITICAL"?l.critical+=1:n.health_status==="WARNING"?l.warning+=1:n.health_status==="OFFLINE"?l.offline+=1:l.normal+=1}return Array.from(s.values()).sort((n,o)=>o.total-n.total||n.name.localeCompare(o.name))},[C,M,q,B,d,xe,je,ge,A,x,he]),Ge=i.useMemo(()=>{const s=new Map,n=P==="ALL"?C:C.filter(o=>Number(o.id)===Number(P));for(const o of n)for(const l of o.sectors||[])s.set(Number(l.id),{id:Number(l.id),unitId:Number(o.id),unitName:_(o.name),name:_(l.name),code:l.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const o of M){if(!et(o,{ignoreSector:!0}))continue;const l=Number(o.sector_id);s.has(l)||s.set(l,{id:l,unitId:Number(o.unit_id),unitName:_(o.unit_name||""),name:_(o.sector_name||`Setor #${l}`),code:o.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const h=s.get(l);h.total+=1,o.health_status==="CRITICAL"?h.critical+=1:o.health_status==="WARNING"?h.warning+=1:o.health_status==="OFFLINE"?h.offline+=1:h.normal+=1}return Array.from(s.values()).sort((o,l)=>l.total-o.total||o.name.localeCompare(l.name))},[C,M,P,q,B,d,xe,je,ge,A,x,he]),ls=Math.max(1,...We.map(s=>s.total)),ds=Math.max(1,...Ge.map(s=>s.total)),ye=i.useMemo(()=>{let s=0,n=0,o=0,l=0,h=0,b=0,N=0,u=0,$=0;for(const T of $e){const z=Ns(T);z==="LAPTOP"?$+=1:z==="DESKTOP"&&(u+=1),T.health_status==="OFFLINE"?(h+=1,Mt(T).isOffline24h&&(b+=1)):(s+=1,T.health_status==="CRITICAL"?l+=1:T.health_status==="WARNING"?o+=1:n+=1),T.agent_version&&cs(T.agent_version,he)&&(N+=1)}return{total:$e.length,online:s,normal:n,warning:o,critical:l,attention:o+l,offline:h,offline24h:b,outdated:N,desktops:u,laptops:$}},[$e,he]),Bs=i.useMemo(()=>{const s=P==="ALL"?C.flatMap(n=>(n.sectors||[]).map(o=>({...o,unitName:_(n.name)}))):(()=>{const n=C.find(o=>Number(o.id)===Number(P));return((n==null?void 0:n.sectors)||[]).map(o=>({...o,unitName:_(n.name)}))})();return Ve(s,n=>`${n.name||""} ${n.unitName||""}`)},[C,P]),{availableRamOptions:br,hasUnknownRam:fr}=i.useMemo(()=>{const s=S==="REVOKED"?W:M,n=new Map;let o=!1;for(const h of s){const b=vt(h);b>0?n.set(b,(n.get(b)||0)+1):o=!0}return{availableRamOptions:Array.from(n.entries()).sort((h,b)=>h[0]-b[0]).map(([h,b])=>({gb:h,count:b})),hasUnknownRam:o}},[M,W,S]),vr=i.useMemo(()=>M.filter(s=>Mt(s).isOffline24h).length,[M]),Et=(s,n="asc")=>{Bt(o=>o.key===s?{key:s,dir:o.dir==="asc"?"desc":"asc"}:{key:s,dir:n})},gt=i.useMemo(()=>{const s=l=>A==="OUTDATED"?cs(l.agent_version,he):A==="CURRENT"?!cs(l.agent_version,he):!0,n=S==="REVOKED"?W.filter(l=>et(l)&&s(l)):$e.filter(l=>s(l)?S==="ONLINE"?l.health_status!=="OFFLINE":S==="ATTENTION"?l.health_status==="WARNING"||l.health_status==="CRITICAL":S==="OFFLINE_24H"?Mt(l).isOffline24h:S!=="ALL"?l.health_status===S:!0:!1),o=L.dir==="asc"?1:-1;return[...n].sort((l,h)=>{switch(L.key){case"unit":return(G(l.unit_name||"",h.unit_name||"")||G(l.sector_name||"",h.sector_name||"")||G(l.hostname||"",h.hostname||""))*o;case"status":{const b=ur(l),N=ur(h);return b.rank!==N.rank?(b.rank-N.rank)*o:b.detail!==N.detail?(b.detail-N.detail)*o:G(l.hostname||"",h.hostname||"")}case"ip":{const b=cr(l.ip_address),N=cr(h.ip_address);return b===null&&N===null?G(l.hostname||"",h.hostname||""):b===null?1:N===null?-1:b!==N?(b-N)*o:G(l.hostname||"",h.hostname||"")}case"hardware":{const b=vt(l)||0,N=vt(h)||0;if(b!==N)return(b-N)*o;const u=Number(l.disk_total_gb||0),$=Number(h.disk_total_gb||0);return u!==$?(u-$)*o:G(l.hostname||"",h.hostname||"")}case"last_seen":{const b=pr(l),N=pr(h);return b===null&&N===null?G(l.hostname||"",h.hostname||""):b===null?1:N===null?-1:b!==N?(b-N)*o:G(l.hostname||"",h.hostname||"")}case"hostname":default:return G(l.hostname||"",h.hostname||"")*o}})},[$e,W,S,q,B,P,de,d,xe,je,ge,A,x,he,L]),Gt=i.useMemo(()=>{const s=$t.trim().toLowerCase();return s?ht.filter(n=>[n.hostname,n.unit_name,n.sector_name,n.field_name,Os[n.field_name],n.category_label,n.old_value,n.new_value,zt(n.field_name,n.old_value),zt(n.field_name,n.new_value)].map(o=>_(String(o||"")).toLowerCase()).join(" ").includes(s)):ht},[ht,$t]),bs=q!=="ALL"||P!=="ALL"||de!=="ALL"||d!=="ALL"||xe!=="ALL"||je!=="ALL"||ge!=="ALL"||A!=="ALL"||x.trim().length>0,jr=bs||S!=="ALL",fs=[S!=="ALL",d!=="ALL",xe!=="ALL",je!=="ALL",ge!=="ALL",A!=="ALL"].filter(Boolean).length;function _r(){yt(""),ze("ALL"),Y("ALL"),D("ALL"),te("ALL"),R("ALL"),ut("ALL"),Me("ALL"),Be("ALL"),ie("ALL")}const Pt=P!=="ALL"?a.find(s=>Number(s.id)===Number(P)):null;function yr(s,n){var o;n&&((o=navigator.clipboard)==null||o.writeText(String(n)).catch(()=>{}),ts(s),setTimeout(()=>ts(l=>l===s?"":l),1400))}function Nr(){const s=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],n=gt.map(u=>{var $;return[u.hostname,u.health_status==="OFFLINE"?"":u.logged_user||"",ps(u),_(u.unit_name||""),_(u.sector_name||""),u.sector_code||"",(($=Ne[u.health_status])==null?void 0:$.label)||u.health_status,Number(u.is_revoked)?"Sim":"Nao",u.ip_address||"",u.mac_address||"",u.os_version||"",u.model||u.hardware_model||"",u.serial_number||"",u.cpu_model||"",vt(u)||"",u.disk_total_gb||"",Number(u.cpu_usage_pct||0).toFixed(1),Number(u.ram_usage_pct||0).toFixed(1),Number(u.disk_usage_pct||0).toFixed(1),u.agent_version||"",ms(u.last_seen_at)]}),o=[s.map(ct).join(";"),...n.map(u=>u.map(ct).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),h=window.URL.createObjectURL(l),b=document.createElement("a");b.href=h;const N=new Date().toISOString().slice(0,10);b.download=`pulso-rmm-inventario-${N}.csv`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>window.URL.revokeObjectURL(h),4e3)}function Sr(){const s=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],n=X.map(u=>[_(u.software_name||""),_(u.publisher||"Nao informado"),(u.versions||[]).join(" | ")||"—",(u.scopes||[]).map($=>$==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",u.machine_count||0,Number(u.avg_size_kb)>0?(Number(u.avg_size_kb)/1024).toFixed(1):"",(u.machines||[]).map($=>`${$.hostname}${$.version?` [v${$.version}]`:""}`).join(", ")]),o=[s.map(ct).join(";"),...n.map(u=>u.map(ct).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),h=window.URL.createObjectURL(l),b=document.createElement("a");b.href=h;const N=new Date().toISOString().slice(0,10);b.download=`pulso-rmm-softwares-${N}.csv`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>window.URL.revokeObjectURL(h),4e3)}function wr(){const s=["Data / Hora","Estacao","Unidade","Setor","Campo","Classificacao","Antes","Depois"],n=Gt.map(u=>{const $=mr(u);return[ms(u.changed_at),u.hostname||`PC #${u.machine_id}`,_(u.unit_name||""),_(u.sector_name||""),Os[u.field_name]||u.field_name,$.label,zt(u.field_name,u.old_value),zt(u.field_name,u.new_value)]}),o=[s.map(ct).join(";"),...n.map(u=>u.map(ct).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),h=window.URL.createObjectURL(l),b=document.createElement("a");b.href=h;const N=new Date().toISOString().slice(0,10);b.download=`pulso-rmm-alteracoes-hardware-${N}.csv`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>window.URL.revokeObjectURL(h),4e3)}function Lr(s,n){const o=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],l=(n||[]).map(z=>{var me;return[_(s.software_name||""),z.hostname||"",_(z.unit_name||""),_(z.sector_name||""),z.ip_address||"",((me=Ne[z.health_status])==null?void 0:me.label)||z.health_status||""]}),h=[o.map(ct).join(";"),...l.map(z=>z.map(ct).join(";"))],b=new Blob([`\uFEFF${h.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),N=window.URL.createObjectURL(b),u=document.createElement("a");u.href=N;const $=String(s.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),T=new Date().toISOString().slice(0,10);u.download=`pulso-rmm-sem-${$||"programa"}-${T}.csv`,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(N),4e3)}function $r(s){var n;_e({open:!0,machine:s,unitId:String(s.unit_id||((n=a[0])==null?void 0:n.id)||""),sectorId:String(s.sector_id||""),busy:!1,error:""})}async function kr(){if(!H.machine||!H.unitId||!H.sectorId){_e(s=>({...s,error:"Selecione a unidade e o setor de destino."}));return}_e(s=>({...s,busy:!0,error:""}));try{await Se(H.machine.id,{unitId:Number(H.unitId),sectorId:Number(H.sectorId)}),_e({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(s){_e(n=>({...n,busy:!1,error:s.message||"Não foi possível mover a estação."}))}}async function Ar(){if(!(!le.machine||!tt)){He(s=>({...s,busy:!0,error:""}));try{await tt(le.machine.id,{permanent:!0}),He({open:!1,machine:null,busy:!1,error:""})}catch(s){He(n=>({...n,busy:!1,error:s.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Cr(s){if(Xt){Wt(s.id);try{await Xt(s.id,!Number(s.is_revoked))}finally{Wt(null)}}}function Er(){if(j)return;const s=new Date,n=new Date(s.getTime()-29*864e5);r({open:!0,preset:"30D",startDate:n.toISOString().slice(0,10),endDate:s.toISOString().slice(0,10),unitId:P!=="ALL"?String(P):"ALL",busy:!1,error:""})}async function Pr(){var b,N;if(!t||J.busy)return;const{preset:s,startDate:n,endDate:o,unitId:l}=J;if(s==="CUSTOM"&&(!n||!o||n>o)){r(u=>({...u,error:"Informe uma data inicial e final válida."}));return}const h=window.open("","_blank","width=960,height=760");if(!h){r(u=>({...u,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{h.document.open(),h.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),h.document.close()}catch{}r(u=>({...u,busy:!0,error:""}));try{const u=await Pe.getExecutiveReport(t,{preset:s,startDate:s==="CUSTOM"?n:null,endDate:s==="CUSTOM"?o:null,unitId:l&&l!=="ALL"?l:null,neighborhood:(!l||l==="ALL")&&q!=="ALL"?q:null});Pe.auditExecutiveReportExport(t,{format:"PDF",preset:((b=u.period)==null?void 0:b.preset)||s,scope:((N=u.filters)==null?void 0:N.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const $=Qr(u);h.document.open(),h.document.write($),h.document.close(),h.focus(),setTimeout(()=>{try{h.print()}catch{}},250),r(T=>({...T,open:!1,busy:!1,error:""}))}catch(u){try{h.close()}catch{}r($=>({...$,busy:!1,error:u.message||"Não foi possível gerar o relatório de impressões."}))}}const vs=a.find(s=>Number(s.id)===Number(H.unitId));return e.jsxs(ra,{children:[e.jsxs(aa,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Ke,{type:"button",onClick:()=>{_t==null||_t(),V(),Z()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(zs,{size:14}),e.jsx("span",{children:"Atualizar"})]}),!j&&e.jsxs(e.Fragment,{children:[e.jsxs(Ke,{type:"button",onClick:Er,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(Ks,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),I!=="NETWORK_DEVICES"&&I!=="PRINTERS"&&e.jsxs(Ke,{type:"button",$primary:!0,onClick:I==="SOFTWARE"?Sr:I==="CHANGES"?wr:Nr,disabled:I==="SOFTWARE"?X.length===0:I==="CHANGES"?Gt.length===0:gt.length===0,title:I==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":I==="CHANGES"?"Exportar histórico de alterações de hardware filtrado em CSV":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Vs,{size:14}),e.jsxs("span",{children:["Exportar CSV (",I==="SOFTWARE"?X.length:I==="CHANGES"?Gt.length:gt.length,")"]})]})]})]})]}),e.jsx(oa,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(Qt,{type:"button","data-inventory-tab":"EQUIPMENT",$active:I==="EQUIPMENT",onClick:()=>Qe("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:gt.length})]}),e.jsxs(Qt,{type:"button","data-inventory-tab":"PRINTERS",$active:I==="PRINTERS",onClick:()=>Qe("PRINTERS"),children:[e.jsx("span",{children:"Impressoras"}),e.jsx("span",{className:"t-badge",children:w})]}),e.jsxs(Qt,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:I==="NETWORK_DEVICES",onClick:()=>Qe("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:we})]}),e.jsxs(Qt,{type:"button","data-inventory-tab":"SOFTWARE",$active:I==="SOFTWARE",onClick:()=>Qe("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:be.distinct_titles})]}),e.jsxs(Qt,{type:"button","data-inventory-tab":"CHANGES",$active:I==="CHANGES",onClick:()=>Qe("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),pt>0&&e.jsx("span",{className:"t-badge",children:pt})]})]})}),I==="PRINTERS"?e.jsx(rr,{scope:"PRINTERS",token:t,units:a,currentUser:oe,networkSyncNonce:k,latestDiscoveryEvent:De,onOpenUnitInMap:Jt,onOpenMachineInMap:s=>{const n=c.find(o=>Number(o.id)===Number(s));n&&U&&U(n)}},"printers"):I==="NETWORK_DEVICES"?e.jsx(rr,{scope:"NETWORK",token:t,units:a,currentUser:oe,networkSyncNonce:k,latestDiscoveryEvent:De,onOpenUnitInMap:Jt,onOpenMachineInMap:s=>{const n=c.find(o=>Number(o.id)===Number(s));n&&U&&U(n)}},"network"):I==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(Es,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(hs,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:O,onChange:s=>ue(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:lt,onChange:s=>{kt(s.target.value),Re(null),Te("")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Le.length,")"]}),Le.map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:Ie,onChange:s=>{dt(s.target.value),Re(null),Te("")},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:At,onChange:s=>os(s.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(O.trim()||lt!=="ALL"||Ie!=="ALL")&&e.jsxs(Ke,{type:"button",onClick:()=>{ue(""),kt("ALL"),dt("ALL"),Re(null),Te("")},children:[e.jsx(ne,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsxs(ia,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(Zt,{$color:"#1E2420",role:"button",tabIndex:0,title:"Mostrar todos os escopos",onClick:()=>{dt("ALL"),Re(null),Te("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),dt("ALL"),Re(null),Te(""))},style:{cursor:"pointer",background:Ie==="ALL"?"rgba(30, 36, 32, 0.03)":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:X.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(Zt,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:be.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(Zt,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[be.inventoried_machines,"/",be.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(Zt,{$color:"#B45309",role:"button",tabIndex:0,title:"Filtrar apenas softwares instalados no perfil do usuário",onClick:()=>{dt(s=>s==="USER"?"ALL":"USER"),Re(null),Te("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),dt(n=>n==="USER"?"ALL":"USER"),Re(null),Te(""))},style:{cursor:"pointer",background:Ie==="USER"?"rgba(180, 83, 9, 0.08)":void 0,boxShadow:Ie==="USER"?"inset 0 -2px 0 #B45309":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:be.user_scope_installations}),e.jsx("span",{className:"k-sub",children:Ie==="USER"?"Filtro ativo · clique para limpar":"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsx(Ps,{"data-fleet-software-table":"true",children:e.jsx(Is,{children:xs?e.jsx(Ft,{children:"Carregando catálogo de softwares instalados na frota..."}):X.length===0?e.jsx(Ft,{children:at.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(Rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:X.map(s=>{const n=gs===s.key,o=s.versions||[],l=o.length===0?"—":o.length<=2?o.map(y=>`v${y}`).join(", "):`v${o[0]} (+${o.length-1} versões)`,h=(s.scopes||[]).includes("USER"),b=(s.scopes||[]).includes("MACHINE"),N=Number(s.avg_size_kb)>0?`${(Number(s.avg_size_kb)/1024).toFixed(Number(s.avg_size_kb)>=10240?0:1)} MB`:"—",u=new Set((s.machines||[]).map(y=>Number(y.machine_id))),$=ot.filter(y=>!u.has(Number(y.machine_id))),T=Math.max(0,Number(be.inventoried_machines||ot.length||0)),z=T>0?Math.min(100,Math.round(Number(s.machine_count||0)/T*100)):0,me=Ct.trim().toLowerCase(),ke=y=>me?[y.hostname,y.unit_name,y.sector_name,y.version].map(ft=>_(String(ft||"")).toLowerCase()).join(" ").includes(me):!0,Fe=(s.machines||[]).filter(ke),bt=$.filter(ke),qt=()=>{Re(y=>(Te(""),y===s.key?null:(Ht("INSTALLED"),s.key)))};return e.jsxs(Mr.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:qt,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:_(s.software_name)}),e.jsx("td",{style:{color:"#526058"},children:_(s.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:o.join(", "),children:l}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[b&&e.jsx(Ee,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),h&&e.jsx(Ee,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:N}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(la,{type:"button","data-software-expand-btn":"true",$open:n,onClick:y=>{y.stopPropagation(),qt()},children:[n?e.jsx(Ss,{size:13}):e.jsx(ws,{size:13}),e.jsx("span",{className:"sw-cnt",children:s.machine_count}),e.jsx("span",{children:s.machine_count===1?"estação":"estações"})]}),e.jsx("div",{"aria-hidden":"true",style:{width:96,height:4,borderRadius:999,background:"rgba(30, 36, 32, 0.08)",marginLeft:"auto",marginTop:5,overflow:"hidden"},children:e.jsx("div",{style:{width:`${z}%`,height:"100%",background:"#2D6A4F",borderRadius:999}})}),e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right",marginTop:3},children:[z,"% da frota",$.length>0?` · falta em ${$.length}`:" · completo"]})]})]}),n&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(da,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(dr,{type:"button","data-software-view-installed":"true",$active:xt==="INSTALLED",onClick:()=>Ht("INSTALLED"),children:["Instalado em (",s.machines.length,")"]}),e.jsxs(dr,{type:"button","data-software-view-missing":"true",$warn:!0,$active:xt==="MISSING",onClick:()=>Ht("MISSING"),children:["Não instalado em (",$.length,")"]})]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(xt==="INSTALLED"?s.machines.length:$.length)>0&&e.jsx("input",{type:"text","aria-label":"Filtrar estações neste programa",placeholder:"Filtrar estação, unidade ou setor...",value:Ct,onChange:y=>Te(y.target.value),style:{height:28,minWidth:210,padding:"0 9px",borderRadius:6,border:"1px solid rgba(30, 36, 32, 0.16)",background:"#FFFFFF",fontSize:"0.73rem",color:"#1E2420"}}),!j&&xt==="MISSING"&&$.length>0&&e.jsxs(Tt,{type:"button",onClick:()=>Lr(s,$),title:"Exportar estações sem este programa em CSV",children:[e.jsx(Vs,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]})]}),xt==="INSTALLED"?Fe.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação corresponde ao filtro “",Ct.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:Fe.map((y,ft)=>{const Kt=Ne[y.health_status]||Ne.OFFLINE;return e.jsxs(lr,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const js=c.find(Ir=>Number(Ir.id)===Number(y.machine_id))||{id:y.machine_id,unit_id:y.unit_id,sector_id:y.sector_id,hostname:y.hostname};U==null||U(js)},title:`Abrir ${y.hostname} no Mapa 3D`,children:y.hostname}),e.jsxs("span",{className:"swm-loc",children:[_(y.unit_name||"Unidade")," ·"," ",_(y.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:y.version?`v${y.version}`:"Sem versão"}),e.jsx(Ee,{$bg:Kt.bg,$color:Kt.color,children:Kt.label})]})]},`${y.machine_id}-${ft}`)})}):$.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",ot.length," estações sincronizadas já possuem este programa instalado."]}):bt.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação ausente corresponde ao filtro “",Ct.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:bt.map(y=>{const ft=Ne[y.health_status]||Ne.OFFLINE;return e.jsxs(lr,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Kt=c.find(js=>Number(js.id)===Number(y.machine_id))||{id:y.machine_id,unit_id:y.unit_id,sector_id:y.sector_id,hostname:y.hostname};U==null||U(Kt)},title:`Abrir ${y.hostname} no Mapa 3D`,children:y.hostname}),e.jsxs("span",{className:"swm-loc",children:[_(y.unit_name||"Unidade")," ·"," ",_(y.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(Ee,{$bg:ft.bg,$color:ft.color,children:ft.label})]})]},`miss-${y.machine_id}`)})})]})})})]},s.key)})})]})})})]}):I==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(Es,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(hs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:x,onChange:s=>yt(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:q,onChange:s=>{ze(s.target.value),Y("ALL"),D("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",Xe.length,")"]}),Xe.map(s=>e.jsxs("option",{value:s.key,children:[s.label," (",s.count,")"]},s.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:P,onChange:s=>{Y(s.target.value),D("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),C.map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:de,onChange:s=>D(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Bs.map(s=>e.jsxs("option",{value:String(s.id),children:[_(s.name),P==="ALL"?` (${s.unitName})`:""]},s.id))]}),e.jsxs(ba,{type:"button","data-inventory-advanced-toggle":"true",$active:Nt||fs>0,onClick:()=>Ut(s=>!s),children:[e.jsx("span",{children:"Filtros avançados"}),fs>0&&e.jsx("span",{className:"f-cnt",children:fs}),Nt?e.jsx(Ss,{size:13}):e.jsx(ws,{size:13})]})]}),Nt&&e.jsxs(fa,{"aria-label":"Filtros avançados de hardware e status",children:[e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:S,onChange:s=>te(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online (todos ligados)"}),e.jsx("option",{value:"NORMAL",children:"Online saudável"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico (online)"}),e.jsx("option",{value:"WARNING",children:"Somente Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Somente Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"OFFLINE_24H",children:["Offline >24h (",vr,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",W.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:d,onChange:s=>R(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:xe,onChange:s=>ut(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),br.map(s=>e.jsxs("option",{value:String(s.gb),children:[s.gb," GB RAM (",s.count,")"]},s.gb)),fr&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:je,onChange:s=>Me(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:ge,onChange:s=>Be(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:A,onChange:s=>ie(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]})]}),jr&&e.jsxs(va,{"aria-label":"Filtros ativos",children:[x.trim()&&e.jsxs("span",{className:"ac-chip",children:["Busca: “",x.trim(),"”",e.jsx("button",{type:"button",onClick:()=>yt(""),"aria-label":"Remover busca",children:e.jsx(ne,{size:11})})]}),q!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Bairro: ",Qs(q),e.jsx("button",{type:"button",onClick:()=>{ze("ALL"),Y("ALL"),D("ALL")},"aria-label":"Remover filtro de bairro",children:e.jsx(ne,{size:11})})]}),P!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Unidade: ",Pt?_(Pt.name):P,e.jsx("button",{type:"button",onClick:()=>{Y("ALL"),D("ALL")},"aria-label":"Remover filtro de unidade",children:e.jsx(ne,{size:11})})]}),de!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Setor:"," ",_(((Us=Bs.find(s=>String(s.id)===String(de)))==null?void 0:Us.name)||de),e.jsx("button",{type:"button",onClick:()=>D("ALL"),"aria-label":"Remover filtro de setor",children:e.jsx(ne,{size:11})})]}),S!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Status:"," ",S==="ONLINE"?"Online":S==="ATTENTION"?"Atenção / Crítico":S==="OFFLINE_24H"?"Offline >24h":S==="REVOKED"?"Revogados":((Hs=Ne[S])==null?void 0:Hs.label)||S,e.jsx("button",{type:"button",onClick:()=>te("ALL"),"aria-label":"Remover filtro de status",children:e.jsx(ne,{size:11})})]}),d!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Tipo: ",ps(d),e.jsx("button",{type:"button",onClick:()=>R("ALL"),"aria-label":"Remover filtro de tipo",children:e.jsx(ne,{size:11})})]}),xe!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["RAM: ",xe==="UNKNOWN"?"Não informada":`${xe} GB`,e.jsx("button",{type:"button",onClick:()=>ut("ALL"),"aria-label":"Remover filtro de RAM",children:e.jsx(ne,{size:11})})]}),je!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Disco: ",je,e.jsx("button",{type:"button",onClick:()=>Me("ALL"),"aria-label":"Remover filtro de disco",children:e.jsx(ne,{size:11})})]}),ge!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Sistema: ",ge,e.jsx("button",{type:"button",onClick:()=>Be("ALL"),"aria-label":"Remover filtro de sistema",children:e.jsx(ne,{size:11})})]}),A!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Agente: ",A==="OUTDATED"?"Desatualizado":"Atualizado",e.jsx("button",{type:"button",onClick:()=>ie("ALL"),"aria-label":"Remover filtro de versão",children:e.jsx(ne,{size:11})})]}),e.jsx(Cs,{type:"button",onClick:_r,children:"Limpar tudo"}),e.jsxs("span",{className:"ac-count",children:["Exibindo ",gt.length," de"," ",S==="REVOKED"?W.length:M.length," estações"]})]}),e.jsxs(gr,{"aria-label":"Resumo quantitativo da frota filtrado",children:[e.jsxs(Yt,{$color:"#1E2420",$active:S==="ALL"&&A==="ALL",onClick:()=>{te("ALL"),ie("ALL")},title:"Exibir todas as estações deste filtro",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total ",bs?"(filtrado)":"de estações"]}),e.jsx("span",{className:"k-val",children:ye.total}),e.jsxs("span",{className:"k-sub",children:[ye.desktops," Desk · ",ye.laptops," Note"]})]}),e.jsxs(Yt,{$color:"#2D6A4F",$active:S==="ONLINE"&&A==="ALL",onClick:()=>{ie("ALL"),te(s=>s==="ONLINE"&&A==="ALL"?"ALL":"ONLINE")},title:"Filtrar estações online (inclui saudáveis, atenção e críticos)",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:ye.online}),e.jsxs("span",{className:"k-sub",children:[ye.normal," saudáveis · ",ye.warning," atenção · ",ye.critical," críticos"]})]}),e.jsxs(Yt,{$color:"#B45309",$active:A==="ALL"&&(S==="ATTENTION"||S==="WARNING"||S==="CRITICAL"),onClick:()=>{ie("ALL"),te(s=>s==="ATTENTION"&&A==="ALL"?"ALL":"ATTENTION")},title:"Filtrar estações online que estão em atenção ou estado crítico",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:ye.attention}),e.jsxs("span",{className:"k-sub",children:[ye.warning," atenção · ",ye.critical," críticos (online)"]})]}),e.jsxs(Yt,{$color:"#64748B",$active:A==="ALL"&&(S==="OFFLINE"||S==="OFFLINE_24H"),$chipActive:A==="ALL"&&S==="OFFLINE_24H",onClick:()=>{ie("ALL"),te(s=>s==="OFFLINE"&&A==="ALL"?"ALL":"OFFLINE")},title:"Filtrar estações desligadas ou sem heartbeat recente",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:ye.offline}),e.jsxs("span",{className:"k-sub",children:["Sem comunicação",e.jsxs("span",{role:"button",tabIndex:0,className:"k-inline-chip",onClick:s=>{s.stopPropagation(),ie("ALL"),te(n=>n==="OFFLINE_24H"&&A==="ALL"?"ALL":"OFFLINE_24H")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),ie("ALL"),te(n=>n==="OFFLINE_24H"&&A==="ALL"?"ALL":"OFFLINE_24H"))},title:"Filtrar somente estações offline há mais de 24 horas",children:[ye.offline24h," >24h"]})]})]}),e.jsxs(Yt,{$color:"#B45309",$active:A==="OUTDATED",onClick:()=>{te("ALL"),ie(s=>s==="OUTDATED"&&S==="ALL"?"ALL":"OUTDATED")},title:"Filtrar estações com agente desatualizado",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:ye.outdated}),e.jsxs(Na,{as:"span",role:"button",tabIndex:0,"data-inventory-revoked-btn":"true",$hasItems:W.length>0,$active:S==="REVOKED"&&A==="ALL",onClick:s=>{s.stopPropagation(),ie("ALL"),te(n=>n==="REVOKED"&&A==="ALL"?"ALL":"REVOKED")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),ie("ALL"),te(n=>n==="REVOKED"&&A==="ALL"?"ALL":"REVOKED"))},title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(Ys,{size:10}),"Revogados (",W.length,")"]})]})]}),e.jsxs(ja,{children:[e.jsxs("div",{className:"ab-left",children:[e.jsx("span",{children:"Gráficos & distribuição"}),bs&&e.jsxs("span",{className:"ab-filter-note",children:["Filtro ativo · ",$e.length," de ",M.length," estações"]})]}),e.jsxs("div",{className:"ab-right",children:[Ye&&e.jsxs(_a,{role:"tablist","aria-label":"Visualização da distribuição",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":st==="CHARTS",className:st==="CHARTS"?"active":"",onClick:()=>mt("CHARTS"),children:"Gráficos (Pizza & Torre)"}),e.jsx("button",{type:"button",role:"tab","aria-selected":st==="LIST",className:st==="LIST"?"active":"",onClick:()=>mt("LIST"),children:"Lista por unidade / setor"})]}),e.jsxs(Tt,{type:"button",onClick:()=>es(s=>!s),"aria-expanded":Ye,children:[Ye?e.jsx(Ss,{size:12}):e.jsx(ws,{size:12}),e.jsx("span",{children:Ye?"Recolher":"Mostrar gráficos"})]})]})]}),Ye&&(st==="CHARTS"?e.jsx(Kr,{machines:$e,unitCounts:We,sectorCounts:Ge,unitFilter:P,sectorFilter:de,statusFilter:S,selectedUnitName:Pt?_(Pt.name):null,onSelectStatus:s=>te(s),onSelectUnit:s=>{String(P)===String(s)?(Y("ALL"),D("ALL")):(Y(String(s)),D("ALL"))},onSelectSector:(s,n)=>{String(de)===String(s)?D("ALL"):(Y(String(n)),D(String(s)))}}):e.jsxs(na,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(ar,{children:[e.jsxs(nr,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Br,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[P!=="ALL"&&e.jsx(Cs,{type:"button",onClick:()=>{Y("ALL"),D("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[We.length," unidades"]})]})]}),e.jsx(or,{children:We.map(s=>{const n=String(s.id)===String(P),o=We.reduce((b,N)=>b+N.total,0),l=o>0?Math.round(s.total/o*100):0,h=s.normal+s.warning+s.critical;return e.jsxs(ir,{type:"button",$active:n,onClick:()=>{n?(Y("ALL"),D("ALL")):(Y(String(s.id)),D("ALL"))},title:`Clique para filtrar estações de ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),(s.neighborhood||s.code)&&e.jsxs("span",{className:"qr-sub",children:[s.neighborhood||s.code,s.neighborhood&&s.code?` · ${s.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[l,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/ls*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/ls*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/ls*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/ls*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Sem estações":`${h} ${h===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]}),e.jsxs(ar,{children:[e.jsxs(nr,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ur,{size:14}),e.jsx("span",{children:Pt?`Setores — ${_(Pt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[de!=="ALL"&&e.jsx(Cs,{type:"button",onClick:()=>D("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[Ge.length," setores"]})]})]}),e.jsx(or,{children:Ge.length===0?e.jsx(Ft,{children:"Nenhum setor cadastrado nesta unidade."}):Ge.map(s=>{const n=String(s.id)===String(de),o=s.normal+s.warning+s.critical;return e.jsxs(ir,{type:"button",$active:n,onClick:()=>{n?D("ALL"):(Y(String(s.unitId)),D(String(s.id)))},title:`Clique para filtrar estações do setor ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),e.jsxs("span",{className:"qr-sub",children:[s.code,P==="ALL"&&s.unitName?` · ${s.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/ds*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/ds*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/ds*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/ds*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Vazio":`${o} ${o===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]})]})),e.jsx(Ps,{children:e.jsx(Is,{children:gt.length===0?e.jsx(Ft,{children:S==="REVOKED"&&W.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(Rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":L.key==="hostname"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="hostname",onClick:()=>Et("hostname","asc"),title:"Ordenar por nome da estação (A–Z / Z–A)",children:[e.jsx("span",{children:"Estação"}),e.jsx(Ot,{active:L.key==="hostname",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="unit"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="unit",onClick:()=>Et("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade / Setor"}),e.jsx(Ot,{active:L.key==="unit",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="status"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="status",onClick:()=>Et("status","desc"),title:"Ordenar por gravidade e tempo offline",children:[e.jsx("span",{children:"Status & Recursos"}),e.jsx(Ot,{active:L.key==="status",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="ip"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="ip",onClick:()=>Et("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"IPv4 / MAC"}),e.jsx(Ot,{active:L.key==="ip",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="hardware"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="hardware",onClick:()=>Et("hardware","desc"),title:"Ordenar por memória RAM e capacidade de disco",children:[e.jsx("span",{children:"Hardware"}),e.jsx(Ot,{active:L.key==="hardware",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="last_seen"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="last_seen",onClick:()=>Et("last_seen","asc"),title:"Ordenar por última comunicação (mais tempo offline primeiro)",children:[e.jsx("span",{children:"Agente / Sinal"}),e.jsx(Ot,{active:L.key==="last_seen",dir:L.dir})]})}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:gt.map(s=>{const n=Ne[s.health_status]||Ne.OFFLINE,o=s.agent_version&&cs(s.agent_version,he),l=!!Number(s.is_revoked),h=Ns(s),b=ps(h),N=`ip-${s.id}`,u=Number(Oe)===Number(s.id),$=()=>{l||(jt?jt(s):U==null||U(s))};return e.jsxs("tr",{"data-inventory-machine-row":s.id,onClick:$,style:{cursor:l?"default":"pointer",background:u?"rgba(45, 106, 79, 0.08)":void 0,boxShadow:u?"inset 3px 0 0 #2D6A4F":void 0},children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:T=>{T.stopPropagation(),$()},style:l?{cursor:"default"}:void 0,title:l?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir detalhes desta estação no painel lateral",children:[e.jsx("span",{children:s.hostname}),e.jsx(Ee,{$bg:h==="LAPTOP"?"rgba(37, 99, 235, 0.11)":h==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:h==="LAPTOP"?"#1D4ED8":h==="SERVER"?"#6D28D9":"#475569",children:b}),l&&e.jsx(Ee,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:s.os_version||"",children:s.health_status!=="OFFLINE"&&s.logged_user?`${s.logged_user} · ${s.os_version||"Windows"}`:s.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:_(s.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[_(s.sector_name||"—"),s.sector_code?` · ${s.sector_code}`:""]})]}),e.jsx("td",{children:(()=>{const T=Mt(s),z=s.health_status==="OFFLINE",me=s.health_status==="WARNING"||s.health_status==="CRITICAL",ke=s.health_status==="CRITICAL",Fe=Aa(s),bt=`CPU ${Number(s.cpu_usage_pct||0).toFixed(0)}%`,qt=`RAM ${Number(s.ram_usage_pct||0).toFixed(0)}%`,y=`DSK ${Number(s.disk_usage_pct||0).toFixed(0)}%`;return e.jsxs(e.Fragment,{children:[e.jsx(ya,{children:z?e.jsxs(Ee,{$bg:T.isOffline24h?"rgba(234, 88, 12, 0.12)":Ne.OFFLINE.bg,$color:T.isOffline24h?"#C2410C":Ne.OFFLINE.color,children:[e.jsx("i",{}),T.isOffline24h?"Offline >24h":"Offline"]}):e.jsxs(e.Fragment,{children:[e.jsxs(Ee,{$bg:Ne.NORMAL.bg,$color:Ne.NORMAL.color,children:[e.jsx("i",{}),"Online"]}),me&&e.jsxs(Ee,{$bg:n.bg,$color:n.color,children:[e.jsx("i",{}),n.label]})]})}),z?e.jsx("div",{className:"sub-line",children:ka(s)}):e.jsxs("div",{className:"sub-line mono",children:[Fe.cpu?e.jsx(us,{$critical:ke,children:bt}):bt," · ",Fe.ram?e.jsx(us,{$critical:ke,children:qt}):qt," · ",Fe.disk?e.jsx(us,{$critical:ke,children:y}):y,Fe.extraLabel&&e.jsxs(e.Fragment,{children:[" · ",e.jsx(us,{$critical:ke,children:Fe.extraLabel})]})]})]})})()}),e.jsxs("td",{children:[e.jsxs(ma,{type:"button",onClick:T=>{T.stopPropagation(),yr(N,s.ip_address)},title:"Copiar endereço IPv4",children:[e.jsx("span",{children:s.ip_address||"—"}),K===N?e.jsx(xr,{size:12}):e.jsx(Hr,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:s.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const T=vt(s)||null,z=$a(s.model,s.hardware_model,s.cpu_model),me=[T?`${T}GB RAM`:null,s.disk_total_gb?`${s.disk_total_gb}GB${s.disk_type&&s.disk_type!=="UNKNOWN"?` ${s.disk_type}`:""}`:null,s.serial_number&&!Ms.test(String(s.serial_number).trim())?s.serial_number:null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${z}${s.cpu_model&&z!==s.cpu_model?` · ${s.cpu_model}`:""}`,children:z}),e.jsx("div",{className:"sub-line mono",title:me,children:me||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(Ee,{$bg:o?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:o?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(s.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:ms(s.last_seen_at)})]}),e.jsx("td",{children:(()=>{const T=!l&&m||p,z=(ce==null?void 0:ce.id)===s.id;return e.jsxs(ha,{children:[!l&&e.jsxs(Tt,{type:"button",$accent:!0,onClick:me=>{me.stopPropagation(),U==null||U(s)},title:"Focar estação no mapa",children:[e.jsx(hr,{size:12}),e.jsx("span",{children:"Mapa"})]}),T&&e.jsx(xa,{type:"button",$open:z,"aria-label":`Mais ações para ${s.hostname}`,"aria-expanded":z,"data-inventory-reactivate-btn":l?"true":void 0,onClick:me=>{if(me.stopPropagation(),z){Ue(null);return}const ke=me.currentTarget.getBoundingClientRect(),Fe=l?92:96,bt=window.innerHeight-ke.bottom<Fe+16;Ue({id:s.id,machine:s,top:bt?ke.top-Fe:ke.bottom+4,right:Math.max(8,window.innerWidth-ke.right)})},children:"⋯"})]})})()})]},s.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(ca,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:Ca.map(s=>e.jsxs(pa,{type:"button",role:"tab","aria-selected":St===s.key,$active:St===s.key,$warn:s.key==="HARDWARE"&&Number(Lt.DOWNGRADE||0)>0,onClick:()=>wt(s.key),children:[e.jsx("span",{children:s.label}),e.jsx("span",{className:"p-count",children:Number(Lt[s.key]||0)})]},s.key))}),e.jsx(Es,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(hs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:$t,onChange:s=>as(s.target.value)})]})}),e.jsx(Ps,{children:e.jsx(Is,{children:se?e.jsx(Ft,{children:"Carregando histórico de alterações de hardware..."}):Gt.length===0?e.jsx(Ft,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(Rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Gt.map(s=>{const n=mr(s),o=c.find(l=>Number(l.id)===Number(s.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:ms(s.changed_at)}),e.jsx("td",{children:o&&U?e.jsx(ua,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>U(o),children:s.hostname||`PC #${s.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:s.hostname||`PC #${s.machine_id}`})}),e.jsxs("td",{children:[_(s.unit_name||"—"),s.sector_name?` · ${_(s.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(Ee,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:Os[s.field_name]||s.field_name})}),e.jsx("td",{children:e.jsx(Ee,{$bg:n.bg,$color:n.color,children:n.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:zt(s.field_name,s.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:zt(s.field_name,s.new_value)})]})]},s.id)})})]})})})]}),(ce==null?void 0:ce.machine)&&(()=>{const s=ce.machine,n=!!Number(s.is_revoked);return e.jsxs(ga,{role:"menu",style:{top:ce.top,right:ce.right},onClick:o=>o.stopPropagation(),children:[!n&&m&&e.jsxs(Ts,{type:"button",role:"menuitem",onClick:()=>{Ue(null),$r(s)},children:[e.jsx(Wr,{size:13}),e.jsx("span",{children:"Mover unidade / setor"})]}),p&&e.jsxs(Ts,{type:"button",role:"menuitem",$danger:!n,$accent:n,disabled:is===s.id,onClick:()=>{Ue(null),Cr(s)},children:[n?e.jsx(Gr,{size:13}):e.jsx(Ys,{size:13}),e.jsx("span",{children:n?"Reativar acesso":"Revogar agente"})]}),n&&p&&tt&&e.jsxs(Ts,{type:"button",role:"menuitem","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>{Ue(null),He({open:!0,machine:s,busy:!1,error:""})},children:[e.jsx(qr,{size:13}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})(),H.open&&H.machine&&e.jsx(Fs,{onClick:()=>!H.busy&&_e({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(Ds,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",H.machine.hostname]}),e.jsx(Tt,{type:"button",onClick:()=>_e({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(ne,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:H.unitId,onChange:s=>{const n=s.target.value,o=Le.find(h=>Number(h.id)===Number(n)),l=Ve((o==null?void 0:o.sectors)||[],h=>h.name);_e(h=>{var b;return{...h,unitId:n,sectorId:String(((b=l[0])==null?void 0:b.id)||"")}})},children:Le.map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:H.sectorId,onChange:s=>_e(n=>({...n,sectorId:s.target.value})),children:Ve((vs==null?void 0:vs.sectors)||[],s=>s.name).map(s=>e.jsxs("option",{value:String(s.id),children:[_(s.name)," (",s.code,")"]},s.id))})]}),H.error&&e.jsx("div",{className:"m-err",children:H.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:H.busy,onClick:()=>_e({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ke,{type:"button",$primary:!0,disabled:H.busy,onClick:kr,children:H.busy?"Movendo...":"Salvar localização"})]})]})}),le.open&&le.machine&&e.jsx(Fs,{onClick:()=>!le.busy&&He({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(Ds,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",le.machine.hostname,"?"]}),e.jsx(Tt,{type:"button",onClick:()=>!le.busy&&He({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(ne,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:le.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),le.error&&e.jsx("div",{className:"m-err",children:le.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:le.busy,onClick:()=>He({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ke,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:le.busy,onClick:Ar,children:le.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),!j&&J.open&&e.jsx(Fs,{onClick:()=>!J.busy&&r(s=>({...s,open:!1,error:""})),children:e.jsxs(Ds,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(Tt,{type:"button",onClick:()=>!J.busy&&r(s=>({...s,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(ne,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Consolida páginas impressas, trabalhos e falhas por unidade, impressora e usuário no padrão LGPD (A4 pronto para salvar em PDF)."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:J.preset,onChange:s=>r(n=>({...n,preset:s.target.value,error:""})),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),J.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:J.startDate,onChange:s=>r(n=>({...n,startDate:s.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:J.endDate,onChange:s=>r(n=>({...n,endDate:s.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:J.unitId,onChange:s=>r(n=>({...n,unitId:s.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:q!=="ALL"?`Todas do bairro ${q} (${C.length})`:`Todas as unidades (${Le.length})`}),(q!=="ALL"?C:Le).map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))]})]}),J.error&&e.jsx("div",{className:"m-err",children:J.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:J.busy,onClick:()=>r(s=>({...s,open:!1,error:""})),children:"Cancelar"}),e.jsxs(Ke,{type:"button",$primary:!0,disabled:J.busy,onClick:Pr,children:[e.jsx(Ks,{size:14}),e.jsx("span",{children:J.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{Ia as InventoryView};
