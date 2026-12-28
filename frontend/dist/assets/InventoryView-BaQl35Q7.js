import{f as y,r as i,A as Ee,B as Ve,C as G,j as e,E as hs,G as It,H as zs,J as ys,K as Fa,L as _s,N as Ws,O as Ra,P as ha,Q as Ta,T as re,l as Da,U as xa,h as f,V as Oa,X as Gs,Y as qs,Z as za,a as Ns,d as Mt,_ as cs,$ as vt,a0 as Ks,a1 as Vs,R as Ma,a2 as Ss,a3 as ws,a4 as Qs,a5 as us,a6 as Ys,a7 as Ba,a8 as Ua,a9 as Ha,aa as Wa,ab as Ga,ac as qa}from"./index-6__O_1jn.js";import{F as Ka}from"./FleetChartsPanel-C2m-BP93.js";function qe(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Zs(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Va(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Qa(t){var R,E,fe,ut;const r=(t==null?void 0:t.printing)||{},d=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],v=Number(r.total_pages||0),k=Number(r.total_snmp_pages||0),Q=d.sort((h,De)=>Math.max(Number(De.snmp_printed_pages||0),Number(De.printed_pages||0))-Math.max(Number(h.snmp_printed_pages||0),Number(h.printed_pages||0))).map(h=>{const De=Number(h.printed_pages||0),ne=Number(h.snmp_printed_pages||0),me=k>0?k:v,Oe=k>0?ne:De,jt=me>0?(Oe/me*100).toFixed(1):"0.0";return`<tr>
        <td><strong>${qe(y(h.name||"—"))}</strong></td>
        <td>${qe(y(h.neighborhood||"Ipojuca"))}</td>
        <td class="num">${Number(h.total_network_devices||0)}</td>
        <td class="num">${jt}%</td>
        <td class="num">${De.toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${ne.toLocaleString("pt-BR")}</strong></td>
      </tr>`}).join(""),be=(r.by_printer||[]).map(h=>`<tr>
        <td><strong>${qe(y(h.name||"—"))}</strong></td>
        <td>${qe(y(h.unit_name||"—"))}</td>
        <td>${qe(h.address||"—")}</td>
        <td class="num">${h.min_toner_pct!==null&&h.min_toner_pct!==void 0?`${h.min_toner_pct}%`:"—"}</td>
        <td class="num">${Number(h.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(h.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(h.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
        <td class="num">${h.lifetime_pages!==null&&h.lifetime_pages!==void 0?Number(h.lifetime_pages).toLocaleString("pt-BR"):"—"}</td>
      </tr>`).join(""),X=(r.by_user||[]).map(h=>`<tr>
        <td><strong>${qe(h.user_name||"—")}</strong></td>
        <td>${qe((h.machines||[]).join(", ")||"—")}</td>
        <td class="num">${Number(h.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(h.errors_count||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(h.pages_total||0).toLocaleString("pt-BR")}</strong></td>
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
      <div class="subtitle">Escopo: ${qe(y(((R=t==null?void 0:t.filters)==null?void 0:R.scope_label)||"Rede completa"))} · Período: ${qe(((E=t==null?void 0:t.period)==null?void 0:E.label)||"")} (${Zs((fe=t==null?void 0:t.period)==null?void 0:fe.start_iso)} a ${Zs((ut=t==null?void 0:t.period)==null?void 0:ut.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${qe((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Em: ${Va(t==null?void 0:t.generated_at)}</div>
    </div>
  </header>

  <section class="block">
    <h2>Resumo de Volume Impresso no Período</h2>
    <div class="kpi-row">
      <div class="kpi"><span>Auditado (Agentes)</span><strong>${v.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${k.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(r.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Usuários Auditados</span><strong>${Number(r.unique_users||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Falhas de Impressão</span><strong>${Number(r.total_errors||0).toLocaleString("pt-BR")}</strong></div>
    </div>
    <div style="font-size:9.5px;color:#526058;background:#F6F9F7;border:1px solid #DCE5DF;border-radius:6px;padding:6px 9px;">
      <strong>Como ler:</strong> <em>Real (SNMP)</em> mede a diferença do contador físico da impressora no período (inclui xerox/cópias e estações ainda sem agente); <em>Auditado (Agentes)</em> soma as impressões rastreadas por usuário nos PCs com Pulso RMM (Event ID 307).
    </div>
  </section>

  <section class="block">
    <h2>1. Quantidade de Impressões por Unidade (${d.length})</h2>
    <table>
      <thead><tr><th>Unidade</th><th>Bairro</th><th class="num">Ativos</th><th class="num">% Total</th><th class="num">Agentes</th><th class="num">Real (SNMP)</th></tr></thead>
      <tbody>${Q||'<tr><td colspan="6">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(r.by_printer||[]).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trab.</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th><th class="num">Contador Vida</th></tr></thead>
      <tbody>${be||'<tr><td colspan="8">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(r.by_user||[]).length})</h2>
    <table>
      <thead><tr><th>Usuário</th><th>Estações Utilizadas</th><th class="num">Trabalhos</th><th class="num">Falhas</th><th class="num">Páginas</th></tr></thead>
      <tbody>${X||'<tr><td colspan="5">Nenhuma impressão por usuário auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos/conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`}const Ya=f.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Za=f.section`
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
`,Ja=f.div`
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
`,se=f.button`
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
`,Xa=f.div`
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
`,er=f.div`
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
`,tr=Oa`
  0% { background-position: -220px 0; }
  100% { background-position: 220px 0; }
`,ae=f.span`
  display: inline-block;
  width: ${({$w:t})=>t||"56px"};
  height: ${({$h:t})=>t||"22px"};
  border-radius: 5px;
  background: linear-gradient(90deg, #e7ebe8 25%, #f3f5f3 50%, #e7ebe8 75%);
  background-size: 440px 100%;
  animation: ${tr} 1.3s ease-in-out infinite;
`,sr=f.div`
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
`,Ft=f.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,ke=f.button`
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
`;function Ae({active:t,dir:r}){const d=t&&r==="asc"?"#2D6A4F":"currentColor",v=t&&r==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:d,opacity:t&&r==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:v,opacity:t&&r==="desc"?1:.28})]})}function ea(t){const d=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!d)return null;const v=[d[1],d[2],d[3],d[4]].map(Number);return v.some(k=>!Number.isInteger(k)||k<0||k>255)?null:((v[0]*256+v[1])*256+v[2])*256+v[3]}function ta(t){if(t!=null&&t.maintenance_mode)return 0;const r=t==null?void 0:t.health_status;return r==="OFFLINE"?4:r==="CRITICAL"?3:r==="WARNING"?2:r==="ONLINE"||r==="NORMAL"?1:0}const sa={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function aa({token:t,units:r=[],currentUser:d,scope:v="ALL",networkSyncNonce:k=0,latestDiscoveryEvent:Q=null,onOpenUnitInMap:be,onOpenMachineInMap:X}){var H,je,is,Wt,ie,He,J;const R=v==="PRINTERS",E=v==="NETWORK",[fe,ut]=i.useState([]),[h,De]=i.useState(null),[ne,me]=i.useState({}),[Oe,jt]=i.useState(!0),[B,Jt]=i.useState(""),[Ne,Xt]=i.useState("ALL"),[tt,yt]=i.useState("ALL"),[I,Qe]=i.useState("ALL"),[m,_t]=i.useState({key:"name",dir:"asc"}),[q,ze]=i.useState(null),[P,Y]=i.useState(null),[le,T]=i.useState(!1),[S,ee]=i.useState(null),[x,U]=i.useState(sa),[he,pt]=i.useState(!1),[ve,Me]=i.useState(""),[xe,Be]=i.useState(!1),[A,oe]=i.useState(""),[L,Bt]=i.useState("AUTO"),[Nt,Ut]=i.useState(""),[Ye,es]=i.useState(!1),[st,mt]=i.useState(!1),[de,Ue]=i.useState([]),[K,ts]=i.useState(null),[ht,Ze]=i.useState(null),[St,wt]=i.useState(!1),[Lt,ss]=i.useState(""),[ce,as]=i.useState(null),[te,at]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[$t,rs]=i.useState(!1),[rt,nt]=i.useState(null),ot=(d==null?void 0:d.role)==="TECH_N1"||(d==null?void 0:d.role)==="ADMIN_N2",ns=(d==null?void 0:d.role)==="ADMIN_N2",ge=i.useCallback(async()=>{if(t)try{const a=await Ee.getNetworkDevices(t);ut(a.devices||[]),De(a.summary||null),me(a.unit_probes||{})}catch(a){Y({err:!0,text:a.message||"Erro ao carregar ativos de rede."})}finally{jt(!1)}},[t]);i.useEffect(()=>{ge()},[ge,k]),i.useEffect(()=>{!Q||!xe||Number(Q.unit_id)===Number(A)&&(Ue(Q.discovered||[]),mt(!1),Ze({err:!1,text:`Varredura concluída pela sonda ${Q.probe_hostname}: ${(Q.discovered||[]).length} ativo(s) encontrado(s).`}))},[Q,xe,A]);const Je=i.useMemo(()=>Ve(r,a=>a.name),[r]),xs=i.useMemo(()=>{const a=Je.find(c=>Number(c.id)===Number(x.unit_id));return Ve((a==null?void 0:a.sectors)||[],c=>c.name)},[Je,x.unit_id]);i.useEffect(()=>{yt("ALL"),ze(null)},[v]);const it=i.useMemo(()=>R?fe.filter(a=>a.device_type==="PRINTER"):E?fe.filter(a=>a.device_type!=="PRINTER"):fe,[fe,R,E]),D=i.useMemo(()=>{var V;let a=0,c=0,j=0,g=0,w=0;const Se={PRINTER:0,SWITCH:0,ROUTER:0,ACCESS_POINT:0,UPS:0,OTHER:0};for(const Z of it){const Re=Se[Z.device_type]!==void 0?Z.device_type:"OTHER";if(Se[Re]+=1,Z.device_type==="PRINTER"){const Xe=(V=Z.metrics)==null?void 0:V.min_toner_pct;Xe!=null&&Number(Xe)<=Number(Z.toner_warn_pct??15)&&(w+=1)}Z.maintenance_mode||(Z.health_status==="ONLINE"||Z.health_status==="NORMAL"?a+=1:Z.health_status==="WARNING"?c+=1:Z.health_status==="CRITICAL"?j+=1:Z.health_status==="OFFLINE"&&(g+=1))}return{total:it.length,online:a,warning:c,critical:j,offline:g,lowTonerCount:w,byType:Se}},[it]),ue=(a,c="asc")=>{_t(j=>j.key===a?{key:a,dir:j.dir==="asc"?"desc":"asc"}:{key:a,dir:c})},lt=i.useMemo(()=>{const a=B.trim().toLowerCase(),c=it.filter(g=>{if(Ne!=="ALL"&&Number(g.unit_id)!==Number(Ne)||tt!=="ALL"&&g.device_type!==tt)return!1;if(I!=="ALL"){if(I==="ATTENTION"){if(g.health_status!=="WARNING"&&g.health_status!=="CRITICAL")return!1}else if(g.health_status!==I)return!1}return a?String(g.name||"").toLowerCase().includes(a)||String(g.ip_address||"").toLowerCase().includes(a)||String(g.hostname||"").toLowerCase().includes(a)||String(g.mac_address||"").toLowerCase().includes(a)||String(g.vendor||"").toLowerCase().includes(a)||String(g.model||"").toLowerCase().includes(a)||String(g.unit_name||"").toLowerCase().includes(a)||String(g.sector_name||"").toLowerCase().includes(a):!0}),j=m.dir==="asc"?1:-1;return[...c].sort((g,w)=>{var Se,V,Z,Re,Xe,we;switch(m.key){case"unit":return(G(g.unit_name||"",w.unit_name||"")||G(g.sector_name||"",w.sector_name||"")||G(g.name||"",w.name||""))*j;case"ip":{const C=ea(g.ip_address),M=ea(w.ip_address);return C===null&&M===null?G(g.ip_address||g.hostname||"",w.ip_address||w.hostname||"")*j:C===null?1:M===null?-1:C!==M?(C-M)*j:G(g.name||"",w.name||"")}case"metric":{if(g.device_type==="PRINTER"&&w.device_type==="PRINTER"){const et=(Se=g.metrics)==null?void 0:Se.min_toner_pct,Le=(V=w.metrics)==null?void 0:V.min_toner_pct,We=et!=null&&Number.isFinite(Number(et))?Number(et):null,Ge=Le!=null&&Number.isFinite(Number(Le))?Number(Le):null;if(We===null&&Ge===null)return G(g.name||"",w.name||"");if(We===null)return 1;if(Ge===null)return-1;if(We!==Ge)return(We-Ge)*j}const C=(Z=g.metrics)==null?void 0:Z.ports_up,M=(Re=w.metrics)==null?void 0:Re.ports_up,z=C!=null&&Number.isFinite(Number(C))?Number(C):null,W=M!=null&&Number.isFinite(Number(M))?Number(M):null;return z===null&&W===null?G(g.name||"",w.name||""):z===null?1:W===null?-1:(z-W)*j}case"latency":{const C=g.last_latency_ms??((Xe=g.metrics)==null?void 0:Xe.latency_ms),M=w.last_latency_ms??((we=w.metrics)==null?void 0:we.latency_ms),z=C!=null&&Number.isFinite(Number(C))?Number(C):null,W=M!=null&&Number.isFinite(Number(M))?Number(M):null;return z===null&&W===null?G(g.name||"",w.name||""):z===null?1:W===null?-1:(z-W)*j}case"status":{const C=ta(g),M=ta(w);if(C!==M)return(C-M)*j;const z=g.last_seen_at?Date.parse(g.last_seen_at):null,W=w.last_seen_at?Date.parse(w.last_seen_at):null;return z!==null&&W!==null&&z!==W?(W-z)*j:G(g.name||"",w.name||"")}case"name":default:return G(g.name||g.ip_address||"",w.name||w.ip_address||"")*j}})},[it,B,Ne,tt,I,m]),kt=(a=null)=>{var j;const c=(a==null?void 0:a.unit_id)||(Ne!=="ALL"?Number(Ne):((j=r[0])==null?void 0:j.id)||"");ee(null),Me(""),U({...sa,unit_id:String(c),sector_id:"",name:(a==null?void 0:a.name)||"",device_type:(a==null?void 0:a.device_type)||(E?"SWITCH":"PRINTER"),ip_address:(a==null?void 0:a.ip_address)||"",hostname:(a==null?void 0:a.hostname)||"",vendor:(a==null?void 0:a.vendor)||"",model:(a==null?void 0:a.model)||"",mac_address:(a==null?void 0:a.mac_address)||"",snmp_community:"public"}),T(!0)},Pe=a=>{ee(a),Me(""),U({unit_id:String(a.unit_id),sector_id:a.sector_id?String(a.sector_id):"",name:a.name||"",device_type:a.device_type||"PRINTER",ip_address:a.ip_address||"",hostname:a.hostname||"",vendor:a.vendor||"",model:a.model||"",mac_address:a.mac_address||"",check_mode:a.check_mode||"AUTO",snmp_enabled:!!a.snmp_enabled,snmp_version:a.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(a.poll_interval_sec||60),toner_warn_pct:Number(a.toner_warn_pct??15),toner_crit_pct:Number(a.toner_crit_pct??5),sync_approved_printer:!!a.sync_approved_printer}),T(!0)},dt=async a=>{a.preventDefault();const c=x.ip_address.trim(),j=x.hostname.trim();if(!c&&!j){Me("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}pt(!0),Me("");try{const g={unit_id:Number(x.unit_id),sector_id:x.sector_id?Number(x.sector_id):null,name:x.name.trim(),device_type:x.device_type,ip_address:c||null,hostname:j||null,vendor:x.vendor.trim()||null,model:x.model.trim()||null,mac_address:x.mac_address.trim()||null,check_mode:x.check_mode,snmp_enabled:x.snmp_enabled,snmp_version:x.snmp_version,poll_interval_sec:Number(x.poll_interval_sec||60),toner_warn_pct:Number(x.toner_warn_pct||15),toner_crit_pct:Number(x.toner_crit_pct||5),sync_approved_printer:x.sync_approved_printer};x.snmp_community.trim()&&(g.snmp_community=x.snmp_community.trim()),S?(await Ee.updateNetworkDevice(t,S.id,g),Y({err:!1,text:`Ativo "${g.name}" atualizado com sucesso.`})):(await Ee.createNetworkDevice(t,g),Y({err:!1,text:`Ativo "${g.name}" cadastrado e agendado para 1ª sondagem imediata.`})),T(!1),await ge()}catch(g){Me(g.message||"Falha ao salvar ativo de rede.")}finally{pt(!1)}},At=i.useCallback(async a=>{if(a){es(!0);try{const c=await Ee.getDiscoveredNetworkDevices(t,a);Ue(c.discovered||[]),ts(c.probe||null)}catch(c){Ze({err:!0,text:c.message})}finally{es(!1)}}},[t]),os=()=>{var c;const a=String(Ne!=="ALL"?Ne:((c=r[0])==null?void 0:c.id)||"");oe(a),Bt("AUTO"),Ut(""),Ze(null),mt(!1),Be(!0),a&&At(a)},gs=async()=>{var a,c;if(A){mt(!0),Ze(null);try{const j=await Ee.triggerUnitNetworkDiscovery(t,A,{subnet_cidr:Nt.trim()||null,probe_machine_id:L!=="AUTO"?Number(L):null});Ze({err:!1,text:`Descoberta enviada para a sonda ${((a=j.probe_machine)==null?void 0:a.hostname)||""} (${((c=j.probe_machine)==null?void 0:c.ip_address)||"LAN"}). Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(j){mt(!1),Ze({err:!0,text:j.message})}}},Ie=i.useCallback(async a=>{var c,j,g;if(a){nt(null);try{const w=await Ee.getUnitProbeSettings(t,a);as(w),at({probe_mode:((c=w.settings)==null?void 0:c.probe_mode)||"AUTO",preferred_machine_id:(j=w.settings)!=null&&j.preferred_machine_id?String(w.settings.preferred_machine_id):"",subnet_cidr:((g=w.settings)==null?void 0:g.subnet_cidr)||"",default_snmp_community:""})}catch(w){nt({err:!0,text:w.message})}}},[t]),xt=()=>{var c;const a=String(Ne!=="ALL"?Ne:((c=r[0])==null?void 0:c.id)||"");ss(a),wt(!0),a&&Ie(a)},Ht=async a=>{if(a.preventDefault(),!!Lt){rs(!0),nt(null);try{const c={probe_mode:te.probe_mode,preferred_machine_id:te.preferred_machine_id?Number(te.preferred_machine_id):null,subnet_cidr:te.subnet_cidr.trim()||null};te.default_snmp_community.trim()&&(c.default_snmp_community=te.default_snmp_community.trim());const j=await Ee.updateUnitProbeSettings(t,Lt,c);as(j),nt({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await ge()}catch(c){nt({err:!0,text:c.message})}finally{rs(!1)}}},Ct=async(a,c)=>{var j;a.stopPropagation();try{const g=await Ee.probeNetworkDeviceNow(t,c);Y({err:!1,text:`Sondagem imediata agendada na sonda ${((j=g.probe_machine)==null?void 0:j.hostname)||"da unidade"}.`})}catch(g){Y({err:!0,text:g.message})}},Fe=a=>{const c=a.metrics||{};if(a.device_type==="PRINTER"){const j=Number(a.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[a.queue_count," na fila"]}):null,g=Number(a.audited_pages_today||0)===0&&Number(a.snmp_pages_today||0)>0?`${a.snmp_pages_today} página(s) registradas hoje via sonda SNMP (sem agente nas estações do setor)`:Number(a.snmp_pages_today||0)>Number(a.audited_pages_today||0)?`${a.snmp_pages_today} via SNMP (${a.audited_pages_today} auditada(s) por usuário)`:void 0,w=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[c.page_count?`${Number(c.page_count).toLocaleString("pt-BR")} págs`:"",c.page_count&&Number(a.pages_today||0)>0?" · ":"",Number(a.pages_today||0)>0?e.jsxs("span",{title:g,children:[a.pages_today," hoje"]}):"",j]});if(c.min_toner_pct!==null&&c.min_toner_pct!==void 0){const V=Number(c.min_toner_pct),Z=V<=Number(a.toner_crit_pct??5)?"#C81E1E":V<=Number(a.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(er,{$color:Z,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${V}%`}})}),e.jsxs("span",{className:"txt",children:[V,"%"]})]}),w]})}const Se=Array.isArray(c.toners)&&c.toners.some(V=>String((V==null?void 0:V.status)||"").toUpperCase()==="OK"||!!(V!=null&&V.label));return e.jsxs("div",{children:[e.jsx("span",{style:{color:Se?"#1F7A54":"#64748B",fontSize:"0.73rem",fontWeight:Se?600:400},children:Se?"Toner OK":c.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(c.page_count||0)>0||Number(a.pages_today||0)>0||Number(a.queue_count||0)>0)&&w]})}return a.device_type==="SWITCH"||a.device_type==="ROUTER"||a.device_type==="ACCESS_POINT"?c.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[c.ports_up??0,"/",c.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):a.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:c.on_battery?"#C81E1E":"#166534"},children:c.on_battery?"Em bateria":"Rede elétrica"}),c.battery_pct!==null&&c.battery_pct!==void 0?` · ${c.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(c.open_ports)&&c.open_ports.length>0?`Portas ${c.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Ya,{"data-network-devices-view":"true",children:[e.jsxs(Za,{children:[e.jsxs(Vt,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",R?"Impressoras monitoradas":E?"Ativos de rede":"Ativos monitorados"]}),Oe&&!h?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"48px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"126px",$h:"11px"})})]}):R?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:D.total}),e.jsx("span",{className:"k-sub",children:D.lowTonerCount>0?`${D.lowTonerCount} com toner baixo`:"Todas com suprimento OK"})]}):E?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:D.total}),e.jsxs("span",{className:"k-sub",children:[D.byType.SWITCH+D.byType.ROUTER+D.byType.ACCESS_POINT," ","rede · ",D.byType.UPS," nobreak",D.byType.OTHER>0?` · ${D.byType.OTHER} outro(s)`:""]})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(h==null?void 0:h.total)??fe.length}),e.jsxs("span",{className:"k-sub",children:[((H=h==null?void 0:h.by_type)==null?void 0:H.PRINTER)||0," imp ·"," ",(((je=h==null?void 0:h.by_type)==null?void 0:je.SWITCH)||0)+(((is=h==null?void 0:h.by_type)==null?void 0:is.ROUTER)||0)+(((Wt=h==null?void 0:h.by_type)==null?void 0:Wt.ACCESS_POINT)||0)," ","rede · ",((ie=h==null?void 0:h.by_type)==null?void 0:ie.UPS)||0," nobreak",Number(((He=h==null?void 0:h.by_type)==null?void 0:He.OTHER)||0)>0?` · ${h.by_type.OTHER} outro(s)`:""]})]})]}),e.jsxs(Vt,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),Oe&&!h?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"44px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"104px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:v==="ALL"?(h==null?void 0:h.online)??D.online:D.online}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]})]}),e.jsxs(Vt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," ",E?"Alertas ativos":"Alertas / Toner"]}),Oe&&!h?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"120px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:v==="ALL"?(h==null?void 0:h.open_alerts)??D.warning+D.critical:D.warning+D.critical}),e.jsxs("span",{className:"k-sub",children:[D.warning+D.critical," ",R?"impressora(s)":"ativo(s)"," em atenção/crítico"]})]})]}),e.jsxs(Vt,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),Oe&&!h?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"116px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:v==="ALL"?(h==null?void 0:h.offline)??D.offline:D.offline}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]})]}),e.jsxs(Vt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),Oe&&!h?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(ae,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(ae,{$w:"92px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(h==null?void 0:h.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",r.length," unidade(s)"]})]})]})]}),P&&e.jsx(Ft,{$err:P.err,children:P.text}),e.jsxs(Ja,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(hs,{size:14})}),e.jsx("input",{type:"text","aria-label":R?"Buscar impressora por nome, IP, hostname, modelo ou unidade":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:R?"Buscar impressora por nome, IP, modelo, MAC ou setor...":"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:B,onChange:a=>Jt(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:Ne,onChange:a=>Xt(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Je.length,")"]}),Je.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]}),!R&&e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:tt,onChange:a=>yt(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Ve(Object.entries(It).filter(([a])=>!E||a!=="PRINTER"),([,a])=>a.label).map(([a,c])=>e.jsx("option",{value:a,children:c.label},a))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:I,onChange:a=>Qe(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(se,{type:"button",onClick:ge,title:"Atualizar lista",children:[e.jsx(zs,{size:14})," Atualizar"]}),ot&&e.jsxs(se,{type:"button",onClick:os,"data-netdev-action":"discover",children:[e.jsx(ys,{size:14})," Descobrir na LAN"]}),ns&&e.jsxs(se,{type:"button",onClick:xt,"data-netdev-action":"probes",children:[e.jsx(Fa,{size:14})," Sondas"]}),ot&&e.jsxs(se,{type:"button",$primary:!0,onClick:()=>kt(),"data-netdev-action":"create",children:[e.jsx(_s,{size:14})," ",R?"Cadastrar impressora":"Cadastrar ativo"]})]})]}),e.jsx(Js,{children:Oe?e.jsxs(Ls,{"aria-busy":"true","aria-label":"Carregando ativos de rede",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":m.key==="name"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="name",onClick:()=>ue("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Ae,{active:m.key==="name",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="unit"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="unit",onClick:()=>ue("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Ae,{active:m.key==="unit",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="ip"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="ip",onClick:()=>ue("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Ae,{active:m.key==="ip",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="metric"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="metric",onClick:()=>ue("metric","asc"),title:R?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Ae,{active:m.key==="metric",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="latency"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="latency",onClick:()=>ue("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Ae,{active:m.key==="latency",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="status"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="status",onClick:()=>ue("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Ae,{active:m.key==="status",dir:m.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:[1,2,3,4].map(a=>e.jsxs("tr",{style:{cursor:"default"},children:[e.jsx("td",{children:e.jsx(ae,{$w:"150px",$h:"16px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"118px",$h:"15px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"96px",$h:"15px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"84px",$h:"15px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"64px",$h:"15px"})}),e.jsx("td",{children:e.jsx(ae,{$w:"58px",$h:"18px"})}),e.jsx("td",{style:{textAlign:"right"},children:e.jsx(ae,{$w:"56px",$h:"22px"})})]},a))})]}):lt.length===0?e.jsxs(sr,{children:[e.jsx("h3",{children:R?"Nenhuma impressora encontrada neste filtro":"Nenhum ativo de rede cadastrado neste filtro"}),e.jsx("p",{children:R?"Use Descobrir na LAN para encontrar impressoras SNMP/IPP na rede da unidade ou cadastre manualmente pelo IP ou hostname.":"Use Descobrir na LAN para varrer automaticamente switches, roteadores, access points e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo hostname ou IP privado."}),ot&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(se,{type:"button",onClick:os,children:[e.jsx(ys,{size:14})," Descobrir na LAN"]}),e.jsxs(se,{type:"button",$primary:!0,onClick:()=>kt(),children:[e.jsx(_s,{size:14})," ",R?"Cadastrar impressora":"Cadastrar ativo"]})]})]}):e.jsxs(Ls,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":m.key==="name"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="name",onClick:()=>ue("name","asc"),title:"Ordenar por nome do equipamento",children:[e.jsx("span",{children:"Equipamento"}),e.jsx(Ae,{active:m.key==="name",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="unit"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="unit",onClick:()=>ue("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade & Setor"}),e.jsx(Ae,{active:m.key==="unit",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="ip"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="ip",onClick:()=>ue("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"Endereço (IP / Hostname)"}),e.jsx(Ae,{active:m.key==="ip",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="metric"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="metric",onClick:()=>ue("metric","asc"),title:R?"Ordenar por nível de toner (menor primeiro)":"Ordenar por portas UP",children:[e.jsx("span",{children:"Saúde & Métricas"}),e.jsx(Ae,{active:m.key==="metric",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="latency"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="latency",onClick:()=>ue("latency","desc"),title:"Ordenar por latência",children:[e.jsx("span",{children:"Latência / Sonda"}),e.jsx(Ae,{active:m.key==="latency",dir:m.dir})]})}),e.jsx("th",{"aria-sort":m.key==="status"?m.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(ke,{type:"button",$active:m.key==="status",onClick:()=>ue("status","desc"),title:"Ordenar por status e tempo offline",children:[e.jsx("span",{children:"Status"}),e.jsx(Ae,{active:m.key==="status",dir:m.dir})]})}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:lt.map(a=>{const c=It[a.device_type]||It.OTHER,j=a.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Ws[a.health_status]||Ws.UNKNOWN,g=ne[a.unit_id];return e.jsxs("tr",{onClick:()=>ze(a.id),"data-netdev-row":a.id,children:[e.jsx("td",{children:e.jsxs(Xa,{$tint:c.color,children:[e.jsx("span",{className:"ico-box",children:Ra(a.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:a.name}),e.jsxs("div",{className:"meta",children:[c.short,a.vendor||a.model?` · ${[a.vendor,a.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:a.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(ha,{size:11})," ",a.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:a.ip_address||a.hostname||"Aguardando DHCP"}),a.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:a.hostname&&a.ip_address?`${a.hostname}${a.mac_address?` · ${a.mac_address}`:""}`:a.mac_address||(a.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:Fe(a)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:a.latency_ms!==null&&a.latency_ms!==void 0?`${a.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:g!=null&&g.elected_machine?`Sonda: ${g.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(Xs,{$bg:j.bg,$fg:j.fg,$dot:j.dot,children:[e.jsx("span",{className:"dot"}),j.label]})}),e.jsx("td",{style:{textAlign:"right"},children:ot&&e.jsxs(se,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:w=>Ct(w,a.id),children:[e.jsx(zs,{size:12})," Testar"]})})]},a.id)})})]})}),q&&e.jsx(Ta,{token:t,deviceId:q,currentUser:d,syncNonce:k,onClose:()=>ze(null),onEditDevice:a=>{ze(null),Pe(a)},onDeletedDevice:()=>{ze(null),ge()},onUpdatedDevice:()=>ge(),onOpenUnitInMap:be,onOpenProbeMachine:X}),le&&e.jsx($s,{onClick:()=>T(!1),children:e.jsxs(ks,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:S?`Editar ativo: ${S.name}`:"Cadastrar ativo de rede"}),e.jsx(se,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>T(!1),children:e.jsx(re,{size:14})})]}),e.jsxs("form",{onSubmit:dt,children:[e.jsxs("div",{className:"m-body",children:[ve&&e.jsx(Ft,{$err:!0,children:ve}),e.jsxs(As,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:x.unit_id,onChange:a=>U({...x,unit_id:a.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),Je.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:x.sector_id,onChange:a=>U({...x,sector_id:a.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),xs.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:x.device_type,onChange:a=>U({...x,device_type:a.target.value}),children:Ve(Object.entries(It),([,a])=>a.label).map(([a,c])=>e.jsx("option",{value:a,children:c.label},a))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:x.name,onChange:a=>U({...x,name:a.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:x.hostname,onChange:a=>U({...x,hostname:a.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",x.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!x.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:x.ip_address,onChange:a=>U({...x,ip_address:a.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:x.check_mode,onChange:a=>U({...x,check_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:x.mac_address,onChange:a=>U({...x,mac_address:a.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:x.vendor,onChange:a=>U({...x,vendor:a.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:x.model,onChange:a=>U({...x,model:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:S?"(deixe vazio para manter atual)":"public",value:x.snmp_community,onChange:a=>U({...x,snmp_community:a.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:x.poll_interval_sec,onChange:a=>U({...x,poll_interval_sec:a.target.value})})]}),x.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:x.toner_warn_pct,onChange:a=>U({...x,toner_warn_pct:a.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:x.toner_crit_pct,onChange:a=>U({...x,toner_crit_pct:a.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:x.sync_approved_printer,onChange:a=>U({...x,sync_approved_printer:a.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(se,{type:"button",onClick:()=>T(!1),children:"Cancelar"}),e.jsx(se,{type:"submit",$primary:!0,disabled:he,children:he?"Salvando...":S?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),xe&&e.jsx($s,{onClick:()=>Be(!1),children:e.jsxs(ks,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(se,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Be(!1),children:e.jsx(re,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(As,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:A,onChange:a=>{oe(a.target.value),Bt("AUTO"),At(a.target.value)},children:Je.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Computador Sonda (Sub-rede)",e.jsxs("select",{value:L,onChange:a=>Bt(a.target.value),children:[e.jsxs("option",{value:"AUTO",children:["Automático (",K!=null&&K.elected_machine?`${K.elected_machine.hostname} · ${K.elected_machine.ip_address||"LAN"}`:"Sonda eleita",")"]}),Ve(((K==null?void 0:K.candidates)||[]).filter(a=>String(a.health_status||"").toUpperCase()!=="OFFLINE"),a=>a.hostname).map(a=>{const c=String(a.ip_address||"").trim().split("."),j=c.length===4?` · sub-rede ${c[0]}.${c[1]}.${c[2]}.0/24`:"";return e.jsxs("option",{value:String(a.id),children:[a.hostname," (",a.ip_address||"sem IP",j,")"]},a.id)})]})]}),e.jsxs("label",{className:"full",children:["Sub-rede /24 (opcional — vazio usa a rede da sonda escolhida)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:Nt,onChange:a=>Ut(a.target.value)})]})]}),e.jsx("p",{style:{margin:"0",fontSize:"0.74rem",color:"#64748B",lineHeight:1.4},children:"No monitoramento contínuo após cadastrar o equipamento, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline quando há múltiplas redes na unidade."}),K&&e.jsx(Ft,{$err:!K.elected_machine,children:K.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",K.elected_machine.hostname," (",K.elected_machine.ip_address," · v",K.elected_machine.agent_version,")",!K.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Da,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),ht&&e.jsx(Ft,{$err:ht.err,children:ht.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:Ye?"Carregando resultados...":`${de.length} equipamento(s) descoberto(s)`}),e.jsxs(se,{type:"button",$primary:!0,disabled:st||!(K!=null&&K.elected_machine),onClick:gs,children:[e.jsx(ys,{size:14})," ",st?"Varrendo LAN...":"Iniciar varredura"]})]}),de.length>0&&e.jsx(Js,{children:e.jsxs(Ls,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:de.map(a=>{const c=It[a.suggested_type]||It.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[a.ip_address,a.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:a.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:c.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.vendor,a.model||a.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(a.open_ports||[]).join(", ")||"—",a.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:a.already_monitored?e.jsxs(Xs,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(xa,{size:11})," Monitorado"]}):e.jsxs(se,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{Be(!1);const j=String(a.hostname_hint||"").trim(),g=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(j)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(j)?j:"";kt({unit_id:Number(A),device_type:a.suggested_type,ip_address:a.ip_address,hostname:g,mac_address:a.mac_address||"",vendor:a.vendor||"",model:a.model||"",name:a.hostname_hint||`${c.short} ${a.vendor||a.ip_address}`.trim()})},children:[e.jsx(_s,{size:12})," Monitorar"]})})]},a.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(se,{type:"button",onClick:()=>Be(!1),children:"Fechar"})})]})}),St&&e.jsx($s,{onClick:()=>wt(!1),children:e.jsxs(ks,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(se,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>wt(!1),children:e.jsx(re,{size:14})})]}),e.jsxs("form",{onSubmit:Ht,children:[e.jsxs("div",{className:"m-body",children:[rt&&e.jsx(Ft,{$err:rt.err,children:rt.text}),e.jsxs(As,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:Lt,onChange:a=>{ss(a.target.value),Ie(a.target.value)},children:Je.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:te.probe_mode,onChange:a=>at({...te,probe_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:te.preferred_machine_id,onChange:a=>at({...te,preferred_machine_id:a.target.value}),disabled:te.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),Ve((ce==null?void 0:ce.candidates)||[],a=>a.hostname).map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",a.ip_address," · ",a.health_status,")"]},a.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:te.subnet_cidr,onChange:a=>at({...te,subnet_cidr:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(J=ce==null?void 0:ce.settings)!=null&&J.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:te.default_snmp_community,onChange:a=>at({...te,default_snmp_community:a.target.value})})]})]}),ce&&e.jsx(Ft,{$err:!ce.elected_machine,children:ce.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",ce.elected_machine.hostname," (",ce.elected_machine.ip_address,") · ",ce.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(se,{type:"button",onClick:()=>wt(!1),children:"Fechar"}),e.jsx(se,{type:"submit",$primary:!0,disabled:$t,children:$t?"Salvando...":"Salvar configuração"})]})]})]})})]})}const ar=f.div`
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
`,rr=f.div`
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
`,ga=f.section`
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
`,nr=f.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,ra=f.div`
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
`,na=f.div`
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
`,oa=f.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,ia=f.button`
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
`,or=f.div`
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
`,ir=f(ga)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,lr=f.button`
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
`,dr=f.div`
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
`,la=f.div`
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
`;const cr=f.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,ur=f.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:r})=>t?r?"rgba(185, 28, 28, 0.45)":"rgba(45, 106, 79, 0.45)":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$warn:r})=>t?r?"rgba(185, 28, 28, 0.1)":"rgba(45, 106, 79, 0.1)":"#FFFFFF"};
  color: ${({$active:t,$warn:r,theme:d})=>t?r?"#B91C1C":d.colors.brandPrimary:d.colors.textSecondary};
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
`,pr=f.button`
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
`,Fs=f.table`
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
`,Ce=f.span`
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
`,mr=f.button`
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
`,hr=f.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,xr=f.button`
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
`,gr=f.div`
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
`,Rs=f.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$danger:t,$accent:r,theme:d})=>t?d.colors.status.CRITICAL:r?d.colors.brandPrimary:d.colors.textPrimary};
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
`,br=f.button`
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
`,fr=f.div`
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
`,vr=f.div`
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
  background: ${({$active:t,$color:r})=>t?`${r||"#2D6A4F"}12`:"transparent"};
  box-shadow: ${({$active:t,$color:r})=>t?`inset 0 -3px 0 ${r||"#2D6A4F"}`:"none"};
  cursor: pointer;
  transition: background 140ms ease, box-shadow 140ms ease;

  &:hover {
    background: ${({$active:t,$color:r,theme:d})=>t?`${r||"#2D6A4F"}1A`:d.colors.bgSurfaceSubtle};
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
`,jr=f.div`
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
`,yr=f.div`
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
`,_r=f.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`,ps=f.span`
  font-weight: 700;
  color: ${({$critical:t})=>t?"#B91C1C":"#92400E"};
`,Nr=f.button`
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
`,Rt=f.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:r,theme:d})=>t?d.colors.status.CRITICAL:r?d.colors.brandPrimary:d.colors.textSecondary};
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
`,Tt=f.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Ts=f.div`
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
`,da=f.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:r,theme:d})=>t?r?"rgba(180, 83, 9, 0.45)":d.colors.brandPrimary:d.colors.borderSubtle};
  background: ${({$active:t,$warn:r})=>t?r?"rgba(180, 83, 9, 0.11)":"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$active:t,$warn:r,theme:d})=>t?r?"#B45309":d.colors.brandPrimary:d.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({$warn:t,theme:r})=>t?"#B45309":r.colors.brandPrimary};
    color: ${({$warn:t,theme:r})=>t?"#B45309":r.colors.brandPrimary};
  }
`;function Sr(t,r){if(!r||r==="ALL")return!0;const d=vt(t);if(r==="UNKNOWN")return d<=0;const v=Number(r);return!Number.isFinite(v)||v<=0?!0:d===v}function wr(t,r){if(!r||r==="ALL")return!0;const d=String((t==null?void 0:t.disk_type)||"").toLowerCase();return r==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(d):r==="NVME"?d.includes("nvme"):r==="SSD"?d.includes("ssd")||d.includes("nvme"):!0}function Lr(t,r){if(!r||r==="ALL")return!0;const d=String((t==null?void 0:t.os_version)||"").toLowerCase();return r==="WIN11"?/windows\s*11/.test(d):r==="WIN10"?/windows\s*10/.test(d):r==="SERVER"?/server/.test(d):r==="OTHER"?!/windows\s*11/.test(d)&&!/windows\s*10/.test(d)&&!/server/.test(d):!0}const _e={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},Os={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",ram_gb:"Memória RAM",disk_total_gb:"Disco total",disk_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},Ms=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|chassis|sku|invalid|n\/a|-+|0+|system manufacturer)$/i;function $r(t,r,d){const v=[t,r];for(const Q of v){const be=y(String(Q||"")).trim();if(be&&!Ms.test(be))return be}const k=y(String(d||"")).trim();return k&&!Ms.test(k)?k:"Modelo não informado"}function kr(t){const r=Mt(t);if(!r.hasValidLastSeen||r.offlineSeconds===null)return"Sem comunicação registrada";const d=r.offlineSeconds;if(d<60)return"Desligado agora";const v=Math.floor(d/60);if(v<60)return`Desligado há ${v}m`;const k=Math.floor(v/60);if(k<24)return`Desligado há ${k}h`;const Q=Math.floor(k/24);return`Sem comunicação há ${Q} ${Q===1?"dia":"dias"}`}function ca(t){const d=String(t||"").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(!d)return null;const v=[d[1],d[2],d[3],d[4]].map(Number);return v.some(k=>!Number.isInteger(k)||k<0||k>255)?null:((v[0]*256+v[1])*256+v[2])*256+v[3]}function ua(t){if(!(t!=null&&t.last_seen_at))return null;const r=Date.parse(t.last_seen_at);return Number.isFinite(r)?r:null}function pa(t){const r=t==null?void 0:t.health_status;if(r==="CRITICAL")return{rank:4,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(r==="WARNING")return{rank:3,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))};if(r==="OFFLINE"){const v=Mt(t).offlineSeconds;return{rank:2,detail:v===null?Number.MAX_SAFE_INTEGER:v}}return{rank:1,detail:Math.max(Number((t==null?void 0:t.cpu_usage_pct)||0),Number((t==null?void 0:t.ram_usage_pct)||0),Number((t==null?void 0:t.disk_usage_pct)||0))}}const Dt=f.button`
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
`;function Ot({active:t,dir:r}){const d=t&&r==="asc"?"#2D6A4F":"currentColor",v=t&&r==="desc"?"#2D6A4F":"currentColor";return e.jsxs("svg",{width:"9",height:"12",viewBox:"0 0 9 12","aria-hidden":"true",children:[e.jsx("path",{d:"M4.5 1L8 4.8H1L4.5 1Z",fill:d,opacity:t&&r==="asc"?1:.28}),e.jsx("path",{d:"M4.5 11L1 7.2H8L4.5 11Z",fill:v,opacity:t&&r==="desc"?1:.28})]})}function Ar(t){const r={cpu:!1,ram:!1,disk:!1,extraLabel:null},d=t==null?void 0:t.health_status;if(d!=="WARNING"&&d!=="CRITICAL")return r;const v=Number((t==null?void 0:t.cpu_usage_pct)||0),k=Number((t==null?void 0:t.ram_usage_pct)||0),Q=Number((t==null?void 0:t.disk_usage_pct)||0),be=Number((t==null?void 0:t.cpu_temp_c)||0),X=String((t==null?void 0:t.health_reason)||"").trim();if(v>=80&&(r.cpu=!0),k>=80&&(r.ram=!0),Q>=80&&(r.disk=!0),/cpu|processador/i.test(X)&&(r.cpu=!0),/ram|mem[oó]ria/i.test(X)&&(r.ram=!0),/disco|disk|armazen/i.test(X)&&(r.disk=!0),be>=75||/temp/i.test(X)?r.extraLabel=be>0?`Temp ${Math.round(be)}°C`:"Temp":/spooler/i.test(X)&&(r.extraLabel="Spooler"),!r.cpu&&!r.ram&&!r.disk&&!r.extraLabel){const R=Math.max(v,k,Q);R>0?Q===R?r.disk=!0:k===R?r.ram=!0:r.cpu=!0:X&&!/normal/i.test(X)&&(r.extraLabel=X.length>22?`${X.slice(0,21)}…`:X)}return r}const Cr=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function zt(t,r){if(r==null||r==="")return"—";const d=String(t||"").toLowerCase();if(d==="ram_total_mb"){const v=Number(r);if(Number.isFinite(v)&&v>0){const k=vt({ram_total_mb:v});return k?`${k} GB (${v} MB)`:`${v} MB`}}if(d==="ram_total_gb"||d==="disk_total_gb"){const v=Number(r);if(Number.isFinite(v)&&v>0)return`${v} GB`}return String(r)}function ma(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function ct(t){let r=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function ms(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function Ir({token:t,units:r=[],allMachines:d=[],networkDevices:v=[],networkSyncNonce:k=0,softwareSyncNonce:Q=0,hardwareSyncNonce:be=0,initialTab:X=null,onConsumeInitialTab:R=null,filterRequest:E=null,onConsumeFilterRequest:fe=null,unseenHardwareCount:ut=0,onMarkHardwareChangesSeen:h=null,latestDiscoveryEvent:De=null,currentUser:ne,latestAgentVersion:me="2.10.0-native-exe",inspectedMachineId:Oe=null,onInspectMachine:jt=null,onOpenMachineInMap:B,onOpenUnitInMap:Jt,onUpdateLocation:Ne,onRevokeMachine:Xt,onDeleteMachine:tt,onRefreshFleet:yt}){var Us,Hs;const[I,Qe]=i.useState("EQUIPMENT"),[m,_t]=i.useState(""),[q,ze]=i.useState("ALL"),[P,Y]=i.useState("ALL"),[le,T]=i.useState("ALL"),[S,ee]=i.useState("ALL"),[x,U]=i.useState("ALL"),[he,pt]=i.useState("ALL"),[ve,Me]=i.useState("ALL"),[xe,Be]=i.useState("ALL"),[A,oe]=i.useState("ALL"),[L,Bt]=i.useState({key:"hostname",dir:"asc"}),[Nt,Ut]=i.useState(!1),[Ye,es]=i.useState(()=>{try{const s=window.localStorage.getItem("pulso_inv_charts_open");return s===null?!0:s==="1"}catch{return!0}}),[st,mt]=i.useState("CHARTS"),[de,Ue]=i.useState(null),[K,ts]=i.useState(""),[ht,Ze]=i.useState([]),[St,wt]=i.useState("HARDWARE"),[Lt,ss]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[ce,as]=i.useState(0),[te,at]=i.useState(!1),[$t,rs]=i.useState(""),[rt,nt]=i.useState([]),[ot,ns]=i.useState([]),[ge,Je]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[xs,it]=i.useState(!1),[D,ue]=i.useState(""),[lt,kt]=i.useState("ALL"),[Pe,dt]=i.useState("ALL"),[At,os]=i.useState("ALPHA"),[gs,Ie]=i.useState(null),[xt,Ht]=i.useState("INSTALLED"),[Ct,Fe]=i.useState(""),[H,je]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[is,Wt]=i.useState(null),[ie,He]=i.useState({open:!1,machine:null,busy:!1,error:""}),[J,a]=i.useState({open:!1,preset:"30D",startDate:"",endDate:"",unitId:"ALL",busy:!1,error:""}),c=(ne==null?void 0:ne.role)==="ADMIN_N2",j=(ne==null?void 0:ne.role)==="DEMO",g=c||(ne==null?void 0:ne.role)==="TECH_N1",w=i.useMemo(()=>v.filter(s=>s.device_type==="PRINTER").length,[v]),Se=i.useMemo(()=>v.filter(s=>s.device_type!=="PRINTER").length,[v]),V=async()=>{if(t){at(!0);try{const s=await Ee.getInventoryChanges(t,{category:St,limit:200});Ze(s.changes||[]),s.counts&&ss(n=>({...n,...s.counts})),typeof s.latest_hardware_change_id=="number"&&as(s.latest_hardware_change_id)}catch{Ze([])}finally{at(!1)}}};i.useEffect(()=>{V()},[t,St,be]),i.useEffect(()=>{X==="CHANGES"&&(Qe("CHANGES"),R==null||R())},[X,R]),i.useEffect(()=>{E!=null&&E.nonce&&(Qe(E.tab||"EQUIPMENT"),_t(E.search||""),ze("ALL"),Y(E.unitId?String(E.unitId):"ALL"),T("ALL"),ee(E.status||"ALL"),U(E.chassis||"ALL"),pt(E.ram||"ALL"),Me(E.diskType||"ALL"),Be(E.os||"ALL"),oe("ALL"),(E.ram||E.diskType||E.os||E.chassis)&&Ut(!0),fe==null||fe())},[E,fe]),i.useEffect(()=>{try{window.localStorage.setItem("pulso_inv_charts_open",Ye?"1":"0")}catch{}},[Ye]),i.useEffect(()=>{if(!de)return;const s=()=>Ue(null),n=o=>{o.key==="Escape"&&Ue(null)};return window.addEventListener("click",s),window.addEventListener("scroll",s,!0),window.addEventListener("resize",s),window.addEventListener("keydown",n),()=>{window.removeEventListener("click",s),window.removeEventListener("scroll",s,!0),window.removeEventListener("resize",s),window.removeEventListener("keydown",n)}},[de]),i.useEffect(()=>{I==="CHANGES"&&h&&h(ce)},[I,ce,h]);const Z=async()=>{if(t){it(!0);try{const s=await Ee.getFleetSoftware(t,{unitId:lt!=="ALL"?lt:null,scope:Pe!=="ALL"?Pe:null});nt(Array.isArray(s==null?void 0:s.catalog)?s.catalog:[]),ns(Array.isArray(s==null?void 0:s.inventoried_machines_list)?s.inventoried_machines_list:[]),s!=null&&s.summary&&Je(s.summary)}catch{nt([]),ns([])}finally{it(!1)}}};i.useEffect(()=>{Z()},[t,lt,Pe,Q]);const Re=i.useMemo(()=>{const s=D.trim().toLowerCase();return[...s?rt.filter(o=>{const l=(o.versions||[]).join(" "),p=(o.machines||[]).map(N=>N.hostname).join(" ");return`${o.software_name||""} ${o.publisher||""} ${l} ${p}`.toLowerCase().includes(s)}):rt].sort((o,l)=>{if(At==="COUNT"){const p=Number(l.machine_count||0)-Number(o.machine_count||0);if(p!==0)return p}return y(o.software_name||"").localeCompare(y(l.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[rt,D,At]),Xe=i.useMemo(()=>{const s=new Map;for(const n of r){const o=Gs(n),l=s.get(o)||{key:o,label:Qs(o),count:0};l.count+=1,s.set(o,l)}return[...s.values()].sort((n,o)=>n.key===qs?1:o.key===qs?-1:G(n.label,o.label))},[r]),we=i.useMemo(()=>Ve(r,s=>s.name),[r]),C=i.useMemo(()=>q==="ALL"?we:we.filter(s=>Gs(s)===q),[we,q]),M=i.useMemo(()=>new Set(C.map(s=>Number(s.id))),[C]),z=i.useMemo(()=>d.filter(s=>!Number(s.is_revoked)),[d]),W=i.useMemo(()=>d.filter(s=>Number(s.is_revoked)),[d]),et=(s,{ignoreUnit:n=!1,ignoreSector:o=!1}={})=>{if(q!=="ALL"&&!M.has(Number(s.unit_id))||!n&&P!=="ALL"&&Number(s.unit_id)!==Number(P)||!o&&le!=="ALL"&&Number(s.sector_id)!==Number(le)||x!=="ALL"&&Ns(s)!==x||!Sr(s,he)||!wr(s,ve)||!Lr(s,xe))return!1;const l=m.trim().toLowerCase();return!(l&&![s.hostname,s.logged_user,s.logged_user_display,us(s),s.ip_address,s.mac_address,s.serial_number,s.cpu_model,s.model,s.hardware_model,s.disk_type,s.os_version,s.unit_name,s.unit_neighborhood,s.sector_name,s.sector_code].map(b=>y(String(b||"")).toLowerCase()).join(" ").includes(l))},Le=i.useMemo(()=>z.filter(s=>et(s)),[z,q,M,P,le,x,he,ve,xe,A,m,me]),We=i.useMemo(()=>{const s=new Map;for(const n of C)s.set(Number(n.id),{id:Number(n.id),name:y(n.name),code:n.code||"",neighborhood:za(n),total:0,normal:0,warning:0,critical:0,offline:0});for(const n of z){if(!et(n,{ignoreUnit:!0,ignoreSector:!0}))continue;const o=Number(n.unit_id);s.has(o)||s.set(o,{id:o,name:y(n.unit_name||`Unidade #${o}`),code:"",neighborhood:y(n.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const l=s.get(o);l.total+=1,n.health_status==="CRITICAL"?l.critical+=1:n.health_status==="WARNING"?l.warning+=1:n.health_status==="OFFLINE"?l.offline+=1:l.normal+=1}return Array.from(s.values()).sort((n,o)=>o.total-n.total||n.name.localeCompare(o.name))},[C,z,q,M,x,he,ve,xe,A,m,me]),Ge=i.useMemo(()=>{const s=new Map,n=P==="ALL"?C:C.filter(o=>Number(o.id)===Number(P));for(const o of n)for(const l of o.sectors||[])s.set(Number(l.id),{id:Number(l.id),unitId:Number(o.id),unitName:y(o.name),name:y(l.name),code:l.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const o of z){if(!et(o,{ignoreSector:!0}))continue;const l=Number(o.sector_id);s.has(l)||s.set(l,{id:l,unitId:Number(o.unit_id),unitName:y(o.unit_name||""),name:y(o.sector_name||`Setor #${l}`),code:o.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const p=s.get(l);p.total+=1,o.health_status==="CRITICAL"?p.critical+=1:o.health_status==="WARNING"?p.warning+=1:o.health_status==="OFFLINE"?p.offline+=1:p.normal+=1}return Array.from(s.values()).sort((o,l)=>l.total-o.total||o.name.localeCompare(l.name))},[C,z,P,q,M,x,he,ve,xe,A,m,me]),ls=Math.max(1,...We.map(s=>s.total)),ds=Math.max(1,...Ge.map(s=>s.total)),ye=i.useMemo(()=>{let s=0,n=0,o=0,l=0,p=0,b=0,N=0,u=0,$=0;for(const F of Le){const O=Ns(F);O==="LAPTOP"?$+=1:O==="DESKTOP"&&(u+=1),F.health_status==="OFFLINE"?(p+=1,Mt(F).isOffline24h&&(b+=1)):(s+=1,F.health_status==="CRITICAL"?l+=1:F.health_status==="WARNING"?o+=1:n+=1),F.agent_version&&cs(F.agent_version,me)&&(N+=1)}return{total:Le.length,online:s,normal:n,warning:o,critical:l,attention:o+l,offline:p,offline24h:b,outdated:N,desktops:u,laptops:$}},[Le,me]),Bs=i.useMemo(()=>{const s=P==="ALL"?C.flatMap(n=>(n.sectors||[]).map(o=>({...o,unitName:y(n.name)}))):(()=>{const n=C.find(o=>Number(o.id)===Number(P));return((n==null?void 0:n.sectors)||[]).map(o=>({...o,unitName:y(n.name)}))})();return Ve(s,n=>`${n.name||""} ${n.unitName||""}`)},[C,P]),{availableRamOptions:ba,hasUnknownRam:fa}=i.useMemo(()=>{const s=S==="REVOKED"?W:z,n=new Map;let o=!1;for(const p of s){const b=vt(p);b>0?n.set(b,(n.get(b)||0)+1):o=!0}return{availableRamOptions:Array.from(n.entries()).sort((p,b)=>p[0]-b[0]).map(([p,b])=>({gb:p,count:b})),hasUnknownRam:o}},[z,W,S]),va=i.useMemo(()=>z.filter(s=>Mt(s).isOffline24h).length,[z]),Et=(s,n="asc")=>{Bt(o=>o.key===s?{key:s,dir:o.dir==="asc"?"desc":"asc"}:{key:s,dir:n})},gt=i.useMemo(()=>{const s=l=>A==="OUTDATED"?cs(l.agent_version,me):A==="CURRENT"?!cs(l.agent_version,me):!0,n=S==="REVOKED"?W.filter(l=>et(l)&&s(l)):Le.filter(l=>s(l)?S==="ONLINE"?l.health_status!=="OFFLINE":S==="ATTENTION"?l.health_status==="WARNING"||l.health_status==="CRITICAL":S==="OFFLINE_24H"?Mt(l).isOffline24h:S!=="ALL"?l.health_status===S:!0:!1),o=L.dir==="asc"?1:-1;return[...n].sort((l,p)=>{switch(L.key){case"unit":return(G(l.unit_name||"",p.unit_name||"")||G(l.sector_name||"",p.sector_name||"")||G(l.hostname||"",p.hostname||""))*o;case"status":{const b=pa(l),N=pa(p);return b.rank!==N.rank?(b.rank-N.rank)*o:b.detail!==N.detail?(b.detail-N.detail)*o:G(l.hostname||"",p.hostname||"")}case"ip":{const b=ca(l.ip_address),N=ca(p.ip_address);return b===null&&N===null?G(l.hostname||"",p.hostname||""):b===null?1:N===null?-1:b!==N?(b-N)*o:G(l.hostname||"",p.hostname||"")}case"hardware":{const b=vt(l)||0,N=vt(p)||0;if(b!==N)return(b-N)*o;const u=Number(l.disk_total_gb||0),$=Number(p.disk_total_gb||0);return u!==$?(u-$)*o:G(l.hostname||"",p.hostname||"")}case"last_seen":{const b=ua(l),N=ua(p);return b===null&&N===null?G(l.hostname||"",p.hostname||""):b===null?1:N===null?-1:b!==N?(b-N)*o:G(l.hostname||"",p.hostname||"")}case"hostname":default:return G(l.hostname||"",p.hostname||"")*o}})},[Le,W,S,q,M,P,le,x,he,ve,xe,A,m,me,L]),Gt=i.useMemo(()=>{const s=$t.trim().toLowerCase();return s?ht.filter(n=>[n.hostname,n.unit_name,n.sector_name,n.field_name,Os[n.field_name],n.category_label,n.old_value,n.new_value,zt(n.field_name,n.old_value),zt(n.field_name,n.new_value)].map(o=>y(String(o||"")).toLowerCase()).join(" ").includes(s)):ht},[ht,$t]),bs=q!=="ALL"||P!=="ALL"||le!=="ALL"||x!=="ALL"||he!=="ALL"||ve!=="ALL"||xe!=="ALL"||A!=="ALL"||m.trim().length>0,ja=bs||S!=="ALL",fs=[S!=="ALL",x!=="ALL",he!=="ALL",ve!=="ALL",xe!=="ALL",A!=="ALL"].filter(Boolean).length;function ya(){_t(""),ze("ALL"),Y("ALL"),T("ALL"),ee("ALL"),U("ALL"),pt("ALL"),Me("ALL"),Be("ALL"),oe("ALL")}const Pt=P!=="ALL"?r.find(s=>Number(s.id)===Number(P)):null;function _a(s,n){var o;n&&((o=navigator.clipboard)==null||o.writeText(String(n)).catch(()=>{}),ts(s),setTimeout(()=>ts(l=>l===s?"":l),1400))}function Na(){const s=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],n=gt.map(u=>{var $;return[u.hostname,u.health_status==="OFFLINE"?"":u.logged_user||"",us(u),y(u.unit_name||""),y(u.sector_name||""),u.sector_code||"",(($=_e[u.health_status])==null?void 0:$.label)||u.health_status,Number(u.is_revoked)?"Sim":"Nao",u.ip_address||"",u.mac_address||"",u.os_version||"",u.model||u.hardware_model||"",u.serial_number||"",u.cpu_model||"",vt(u)||"",u.disk_total_gb||"",Number(u.cpu_usage_pct||0).toFixed(1),Number(u.ram_usage_pct||0).toFixed(1),Number(u.disk_usage_pct||0).toFixed(1),u.agent_version||"",ms(u.last_seen_at)]}),o=[s.map(ct).join(";"),...n.map(u=>u.map(ct).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),p=window.URL.createObjectURL(l),b=document.createElement("a");b.href=p;const N=new Date().toISOString().slice(0,10);b.download=`pulso-rmm-inventario-${N}.csv`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>window.URL.revokeObjectURL(p),4e3)}function Sa(){const s=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],n=Re.map(u=>[y(u.software_name||""),y(u.publisher||"Nao informado"),(u.versions||[]).join(" | ")||"—",(u.scopes||[]).map($=>$==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",u.machine_count||0,Number(u.avg_size_kb)>0?(Number(u.avg_size_kb)/1024).toFixed(1):"",(u.machines||[]).map($=>`${$.hostname}${$.version?` [v${$.version}]`:""}`).join(", ")]),o=[s.map(ct).join(";"),...n.map(u=>u.map(ct).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),p=window.URL.createObjectURL(l),b=document.createElement("a");b.href=p;const N=new Date().toISOString().slice(0,10);b.download=`pulso-rmm-softwares-${N}.csv`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>window.URL.revokeObjectURL(p),4e3)}function wa(){const s=["Data / Hora","Estacao","Unidade","Setor","Campo","Classificacao","Antes","Depois"],n=Gt.map(u=>{const $=ma(u);return[ms(u.changed_at),u.hostname||`PC #${u.machine_id}`,y(u.unit_name||""),y(u.sector_name||""),Os[u.field_name]||u.field_name,$.label,zt(u.field_name,u.old_value),zt(u.field_name,u.new_value)]}),o=[s.map(ct).join(";"),...n.map(u=>u.map(ct).join(";"))],l=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),p=window.URL.createObjectURL(l),b=document.createElement("a");b.href=p;const N=new Date().toISOString().slice(0,10);b.download=`pulso-rmm-alteracoes-hardware-${N}.csv`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>window.URL.revokeObjectURL(p),4e3)}function La(s,n){const o=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],l=(n||[]).map(O=>{var pe;return[y(s.software_name||""),O.hostname||"",y(O.unit_name||""),y(O.sector_name||""),O.ip_address||"",((pe=_e[O.health_status])==null?void 0:pe.label)||O.health_status||""]}),p=[o.map(ct).join(";"),...l.map(O=>O.map(ct).join(";"))],b=new Blob([`\uFEFF${p.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),N=window.URL.createObjectURL(b),u=document.createElement("a");u.href=N;const $=String(s.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),F=new Date().toISOString().slice(0,10);u.download=`pulso-rmm-sem-${$||"programa"}-${F}.csv`,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(N),4e3)}function $a(s){var n;je({open:!0,machine:s,unitId:String(s.unit_id||((n=r[0])==null?void 0:n.id)||""),sectorId:String(s.sector_id||""),busy:!1,error:""})}async function ka(){if(!H.machine||!H.unitId||!H.sectorId){je(s=>({...s,error:"Selecione a unidade e o setor de destino."}));return}je(s=>({...s,busy:!0,error:""}));try{await Ne(H.machine.id,{unitId:Number(H.unitId),sectorId:Number(H.sectorId)}),je({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(s){je(n=>({...n,busy:!1,error:s.message||"Não foi possível mover a estação."}))}}async function Aa(){if(!(!ie.machine||!tt)){He(s=>({...s,busy:!0,error:""}));try{await tt(ie.machine.id,{permanent:!0}),He({open:!1,machine:null,busy:!1,error:""})}catch(s){He(n=>({...n,busy:!1,error:s.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Ca(s){if(Xt){Wt(s.id);try{await Xt(s.id,!Number(s.is_revoked))}finally{Wt(null)}}}function Ea(){if(j)return;const s=new Date,n=new Date(s.getTime()-29*864e5);a({open:!0,preset:"30D",startDate:n.toISOString().slice(0,10),endDate:s.toISOString().slice(0,10),unitId:P!=="ALL"?String(P):"ALL",busy:!1,error:""})}async function Pa(){var b,N;if(!t||J.busy)return;const{preset:s,startDate:n,endDate:o,unitId:l}=J;if(s==="CUSTOM"&&(!n||!o||n>o)){a(u=>({...u,error:"Informe uma data inicial e final válida."}));return}const p=window.open("","_blank","width=960,height=760");if(!p){a(u=>({...u,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{p.document.open(),p.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),p.document.close()}catch{}a(u=>({...u,busy:!0,error:""}));try{const u=await Ee.getExecutiveReport(t,{preset:s,startDate:s==="CUSTOM"?n:null,endDate:s==="CUSTOM"?o:null,unitId:l&&l!=="ALL"?l:null,neighborhood:(!l||l==="ALL")&&q!=="ALL"?q:null});Ee.auditExecutiveReportExport(t,{format:"PDF",preset:((b=u.period)==null?void 0:b.preset)||s,scope:((N=u.filters)==null?void 0:N.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const $=Qa(u);p.document.open(),p.document.write($),p.document.close(),p.focus(),setTimeout(()=>{try{p.print()}catch{}},250),a(F=>({...F,open:!1,busy:!1,error:""}))}catch(u){try{p.close()}catch{}a($=>({...$,busy:!1,error:u.message||"Não foi possível gerar o relatório de impressões."}))}}const vs=r.find(s=>Number(s.id)===Number(H.unitId));return e.jsxs(ar,{children:[e.jsxs(rr,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Ke,{type:"button",onClick:()=>{yt==null||yt(),V(),Z()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(zs,{size:14}),e.jsx("span",{children:"Atualizar"})]}),!j&&e.jsxs(e.Fragment,{children:[e.jsxs(Ke,{type:"button",onClick:Ea,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(Ks,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),I!=="NETWORK_DEVICES"&&I!=="PRINTERS"&&e.jsxs(Ke,{type:"button",$primary:!0,onClick:I==="SOFTWARE"?Sa:I==="CHANGES"?wa:Na,disabled:I==="SOFTWARE"?Re.length===0:I==="CHANGES"?Gt.length===0:gt.length===0,title:I==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":I==="CHANGES"?"Exportar histórico de alterações de hardware filtrado em CSV":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Vs,{size:14}),e.jsxs("span",{children:["Exportar CSV (",I==="SOFTWARE"?Re.length:I==="CHANGES"?Gt.length:gt.length,")"]})]})]})]})]}),e.jsx(or,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(Qt,{type:"button","data-inventory-tab":"EQUIPMENT",$active:I==="EQUIPMENT",onClick:()=>Qe("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:gt.length})]}),e.jsxs(Qt,{type:"button","data-inventory-tab":"PRINTERS",$active:I==="PRINTERS",onClick:()=>Qe("PRINTERS"),children:[e.jsx("span",{children:"Impressoras"}),e.jsx("span",{className:"t-badge",children:w})]}),e.jsxs(Qt,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:I==="NETWORK_DEVICES",onClick:()=>Qe("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:Se})]}),e.jsxs(Qt,{type:"button","data-inventory-tab":"SOFTWARE",$active:I==="SOFTWARE",onClick:()=>Qe("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:ge.distinct_titles})]}),e.jsxs(Qt,{type:"button","data-inventory-tab":"CHANGES",$active:I==="CHANGES",onClick:()=>Qe("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),ut>0&&e.jsx("span",{className:"t-badge",children:ut})]})]})}),I==="PRINTERS"?e.jsx(aa,{scope:"PRINTERS",token:t,units:r,currentUser:ne,networkSyncNonce:k,latestDiscoveryEvent:De,onOpenUnitInMap:Jt,onOpenMachineInMap:s=>{const n=d.find(o=>Number(o.id)===Number(s));n&&B&&B(n)}},"printers"):I==="NETWORK_DEVICES"?e.jsx(aa,{scope:"NETWORK",token:t,units:r,currentUser:ne,networkSyncNonce:k,latestDiscoveryEvent:De,onOpenUnitInMap:Jt,onOpenMachineInMap:s=>{const n=d.find(o=>Number(o.id)===Number(s));n&&B&&B(n)}},"network"):I==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(Es,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(hs,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:D,onChange:s=>ue(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:lt,onChange:s=>{kt(s.target.value),Ie(null),Fe("")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",we.length,")"]}),we.map(s=>e.jsx("option",{value:String(s.id),children:y(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:Pe,onChange:s=>{dt(s.target.value),Ie(null),Fe("")},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:At,onChange:s=>os(s.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(D.trim()||lt!=="ALL"||Pe!=="ALL")&&e.jsxs(Ke,{type:"button",onClick:()=>{ue(""),kt("ALL"),dt("ALL"),Ie(null),Fe("")},children:[e.jsx(re,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsxs(ir,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(Zt,{$color:"#1E2420",role:"button",tabIndex:0,title:"Mostrar todos os escopos",onClick:()=>{dt("ALL"),Ie(null),Fe("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),dt("ALL"),Ie(null),Fe(""))},style:{cursor:"pointer",background:Pe==="ALL"?"rgba(30, 36, 32, 0.03)":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:Re.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(Zt,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:ge.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(Zt,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[ge.inventoried_machines,"/",ge.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(Zt,{$color:"#B45309",role:"button",tabIndex:0,title:"Filtrar apenas softwares instalados no perfil do usuário",onClick:()=>{dt(s=>s==="USER"?"ALL":"USER"),Ie(null),Fe("")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),dt(n=>n==="USER"?"ALL":"USER"),Ie(null),Fe(""))},style:{cursor:"pointer",background:Pe==="USER"?"rgba(180, 83, 9, 0.08)":void 0,boxShadow:Pe==="USER"?"inset 0 -2px 0 #B45309":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:ge.user_scope_installations}),e.jsx("span",{className:"k-sub",children:Pe==="USER"?"Filtro ativo · clique para limpar":"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsx(Ps,{"data-fleet-software-table":"true",children:e.jsx(Is,{children:xs?e.jsx(Tt,{children:"Carregando catálogo de softwares instalados na frota..."}):Re.length===0?e.jsx(Tt,{children:rt.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(Fs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:Re.map(s=>{const n=gs===s.key,o=s.versions||[],l=o.length===0?"—":o.length<=2?o.map(_=>`v${_}`).join(", "):`v${o[0]} (+${o.length-1} versões)`,p=(s.scopes||[]).includes("USER"),b=(s.scopes||[]).includes("MACHINE"),N=Number(s.avg_size_kb)>0?`${(Number(s.avg_size_kb)/1024).toFixed(Number(s.avg_size_kb)>=10240?0:1)} MB`:"—",u=new Set((s.machines||[]).map(_=>Number(_.machine_id))),$=ot.filter(_=>!u.has(Number(_.machine_id))),F=Math.max(0,Number(ge.inventoried_machines||ot.length||0)),O=F>0?Math.min(100,Math.round(Number(s.machine_count||0)/F*100)):0,pe=Ct.trim().toLowerCase(),$e=_=>pe?[_.hostname,_.unit_name,_.sector_name,_.version].map(ft=>y(String(ft||"")).toLowerCase()).join(" ").includes(pe):!0,Te=(s.machines||[]).filter($e),bt=$.filter($e),qt=()=>{Ie(_=>(Fe(""),_===s.key?null:(Ht("INSTALLED"),s.key)))};return e.jsxs(Ma.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:qt,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:y(s.software_name)}),e.jsx("td",{style:{color:"#526058"},children:y(s.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:o.join(", "),children:l}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[b&&e.jsx(Ce,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),p&&e.jsx(Ce,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:N}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(lr,{type:"button","data-software-expand-btn":"true",$open:n,onClick:_=>{_.stopPropagation(),qt()},children:[n?e.jsx(Ss,{size:13}):e.jsx(ws,{size:13}),e.jsx("span",{className:"sw-cnt",children:s.machine_count}),e.jsx("span",{children:s.machine_count===1?"estação":"estações"})]}),e.jsx("div",{"aria-hidden":"true",style:{width:96,height:4,borderRadius:999,background:"rgba(30, 36, 32, 0.08)",marginLeft:"auto",marginTop:5,overflow:"hidden"},children:e.jsx("div",{style:{width:`${O}%`,height:"100%",background:"#2D6A4F",borderRadius:999}})}),e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right",marginTop:3},children:[O,"% da frota",$.length>0?` · falta em ${$.length}`:" · completo"]})]})]}),n&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(dr,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(da,{type:"button","data-software-view-installed":"true",$active:xt==="INSTALLED",onClick:()=>Ht("INSTALLED"),children:["Instalado em (",s.machines.length,")"]}),e.jsxs(da,{type:"button","data-software-view-missing":"true",$warn:!0,$active:xt==="MISSING",onClick:()=>Ht("MISSING"),children:["Não instalado em (",$.length,")"]})]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(xt==="INSTALLED"?s.machines.length:$.length)>0&&e.jsx("input",{type:"text","aria-label":"Filtrar estações neste programa",placeholder:"Filtrar estação, unidade ou setor...",value:Ct,onChange:_=>Fe(_.target.value),style:{height:28,minWidth:210,padding:"0 9px",borderRadius:6,border:"1px solid rgba(30, 36, 32, 0.16)",background:"#FFFFFF",fontSize:"0.73rem",color:"#1E2420"}}),!j&&xt==="MISSING"&&$.length>0&&e.jsxs(Rt,{type:"button",onClick:()=>La(s,$),title:"Exportar estações sem este programa em CSV",children:[e.jsx(Vs,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]})]}),xt==="INSTALLED"?Te.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação corresponde ao filtro “",Ct.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:Te.map((_,ft)=>{const Kt=_e[_.health_status]||_e.OFFLINE;return e.jsxs(la,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const js=d.find(Ia=>Number(Ia.id)===Number(_.machine_id))||{id:_.machine_id,unit_id:_.unit_id,sector_id:_.sector_id,hostname:_.hostname};B==null||B(js)},title:`Abrir ${_.hostname} no Mapa 3D`,children:_.hostname}),e.jsxs("span",{className:"swm-loc",children:[y(_.unit_name||"Unidade")," ·"," ",y(_.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:_.version?`v${_.version}`:"Sem versão"}),e.jsx(Ce,{$bg:Kt.bg,$color:Kt.color,children:Kt.label})]})]},`${_.machine_id}-${ft}`)})}):$.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",ot.length," estações sincronizadas já possuem este programa instalado."]}):bt.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação ausente corresponde ao filtro “",Ct.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:bt.map(_=>{const ft=_e[_.health_status]||_e.OFFLINE;return e.jsxs(la,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Kt=d.find(js=>Number(js.id)===Number(_.machine_id))||{id:_.machine_id,unit_id:_.unit_id,sector_id:_.sector_id,hostname:_.hostname};B==null||B(Kt)},title:`Abrir ${_.hostname} no Mapa 3D`,children:_.hostname}),e.jsxs("span",{className:"swm-loc",children:[y(_.unit_name||"Unidade")," ·"," ",y(_.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(Ce,{$bg:ft.bg,$color:ft.color,children:ft.label})]})]},`miss-${_.machine_id}`)})})]})})})]},s.key)})})]})})})]}):I==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(Es,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(hs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:m,onChange:s=>_t(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:q,onChange:s=>{ze(s.target.value),Y("ALL"),T("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",Xe.length,")"]}),Xe.map(s=>e.jsxs("option",{value:s.key,children:[s.label," (",s.count,")"]},s.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:P,onChange:s=>{Y(s.target.value),T("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),C.map(s=>e.jsx("option",{value:String(s.id),children:y(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:le,onChange:s=>T(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Bs.map(s=>e.jsxs("option",{value:String(s.id),children:[y(s.name),P==="ALL"?` (${s.unitName})`:""]},s.id))]}),e.jsxs(br,{type:"button","data-inventory-advanced-toggle":"true",$active:Nt||fs>0,onClick:()=>Ut(s=>!s),children:[e.jsx("span",{children:"Filtros avançados"}),fs>0&&e.jsx("span",{className:"f-cnt",children:fs}),Nt?e.jsx(Ss,{size:13}):e.jsx(ws,{size:13})]})]}),Nt&&e.jsxs(fr,{"aria-label":"Filtros avançados de hardware e status",children:[e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:S,onChange:s=>ee(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online (todos ligados)"}),e.jsx("option",{value:"NORMAL",children:"Online saudável"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico (online)"}),e.jsx("option",{value:"WARNING",children:"Somente Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Somente Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"OFFLINE_24H",children:["Offline >24h (",va,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",W.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:x,onChange:s=>U(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:he,onChange:s=>pt(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),ba.map(s=>e.jsxs("option",{value:String(s.gb),children:[s.gb," GB RAM (",s.count,")"]},s.gb)),fa&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:ve,onChange:s=>Me(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:xe,onChange:s=>Be(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:A,onChange:s=>oe(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]})]}),ja&&e.jsxs(vr,{"aria-label":"Filtros ativos",children:[m.trim()&&e.jsxs("span",{className:"ac-chip",children:["Busca: “",m.trim(),"”",e.jsx("button",{type:"button",onClick:()=>_t(""),"aria-label":"Remover busca",children:e.jsx(re,{size:11})})]}),q!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Bairro: ",Qs(q),e.jsx("button",{type:"button",onClick:()=>{ze("ALL"),Y("ALL"),T("ALL")},"aria-label":"Remover filtro de bairro",children:e.jsx(re,{size:11})})]}),P!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Unidade: ",Pt?y(Pt.name):P,e.jsx("button",{type:"button",onClick:()=>{Y("ALL"),T("ALL")},"aria-label":"Remover filtro de unidade",children:e.jsx(re,{size:11})})]}),le!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Setor:"," ",y(((Us=Bs.find(s=>String(s.id)===String(le)))==null?void 0:Us.name)||le),e.jsx("button",{type:"button",onClick:()=>T("ALL"),"aria-label":"Remover filtro de setor",children:e.jsx(re,{size:11})})]}),S!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Status:"," ",S==="ONLINE"?"Online":S==="ATTENTION"?"Atenção / Crítico":S==="OFFLINE_24H"?"Offline >24h":S==="REVOKED"?"Revogados":((Hs=_e[S])==null?void 0:Hs.label)||S,e.jsx("button",{type:"button",onClick:()=>ee("ALL"),"aria-label":"Remover filtro de status",children:e.jsx(re,{size:11})})]}),x!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Tipo: ",us(x),e.jsx("button",{type:"button",onClick:()=>U("ALL"),"aria-label":"Remover filtro de tipo",children:e.jsx(re,{size:11})})]}),he!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["RAM: ",he==="UNKNOWN"?"Não informada":`${he} GB`,e.jsx("button",{type:"button",onClick:()=>pt("ALL"),"aria-label":"Remover filtro de RAM",children:e.jsx(re,{size:11})})]}),ve!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Disco: ",ve,e.jsx("button",{type:"button",onClick:()=>Me("ALL"),"aria-label":"Remover filtro de disco",children:e.jsx(re,{size:11})})]}),xe!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Sistema: ",xe,e.jsx("button",{type:"button",onClick:()=>Be("ALL"),"aria-label":"Remover filtro de sistema",children:e.jsx(re,{size:11})})]}),A!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Agente: ",A==="OUTDATED"?"Desatualizado":"Atualizado",e.jsx("button",{type:"button",onClick:()=>oe("ALL"),"aria-label":"Remover filtro de versão",children:e.jsx(re,{size:11})})]}),e.jsx(Cs,{type:"button",onClick:ya,children:"Limpar tudo"}),e.jsxs("span",{className:"ac-count",children:["Exibindo ",gt.length," de"," ",S==="REVOKED"?W.length:z.length," estações"]})]}),e.jsxs(ga,{"aria-label":"Resumo quantitativo da frota filtrado",children:[e.jsxs(Yt,{$color:"#1E2420",$active:S==="ALL"&&A==="ALL",onClick:()=>{ee("ALL"),oe("ALL")},title:"Exibir todas as estações deste filtro",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total ",bs?"(filtrado)":"de estações"]}),e.jsx("span",{className:"k-val",children:ye.total}),e.jsxs("span",{className:"k-sub",children:[ye.desktops," Desk · ",ye.laptops," Note"]})]}),e.jsxs(Yt,{$color:"#2D6A4F",$active:S==="ONLINE"&&A==="ALL",onClick:()=>{oe("ALL"),ee(s=>s==="ONLINE"&&A==="ALL"?"ALL":"ONLINE")},title:"Filtrar estações online (inclui saudáveis, atenção e críticos)",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:ye.online}),e.jsxs("span",{className:"k-sub",children:[ye.normal," saudáveis · ",ye.warning," atenção · ",ye.critical," críticos"]})]}),e.jsxs(Yt,{$color:"#B45309",$active:A==="ALL"&&(S==="ATTENTION"||S==="WARNING"||S==="CRITICAL"),onClick:()=>{oe("ALL"),ee(s=>s==="ATTENTION"&&A==="ALL"?"ALL":"ATTENTION")},title:"Filtrar estações online que estão em atenção ou estado crítico",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:ye.attention}),e.jsxs("span",{className:"k-sub",children:[ye.warning," atenção · ",ye.critical," críticos (online)"]})]}),e.jsxs(Yt,{$color:"#64748B",$active:A==="ALL"&&(S==="OFFLINE"||S==="OFFLINE_24H"),$chipActive:A==="ALL"&&S==="OFFLINE_24H",onClick:()=>{oe("ALL"),ee(s=>s==="OFFLINE"&&A==="ALL"?"ALL":"OFFLINE")},title:"Filtrar estações desligadas ou sem heartbeat recente",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:ye.offline}),e.jsxs("span",{className:"k-sub",children:["Sem comunicação",e.jsxs("span",{role:"button",tabIndex:0,className:"k-inline-chip",onClick:s=>{s.stopPropagation(),oe("ALL"),ee(n=>n==="OFFLINE_24H"&&A==="ALL"?"ALL":"OFFLINE_24H")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),oe("ALL"),ee(n=>n==="OFFLINE_24H"&&A==="ALL"?"ALL":"OFFLINE_24H"))},title:"Filtrar somente estações offline há mais de 24 horas",children:[ye.offline24h," >24h"]})]})]}),e.jsxs(Yt,{$color:"#B45309",$active:A==="OUTDATED",onClick:()=>{ee("ALL"),oe(s=>s==="OUTDATED"&&S==="ALL"?"ALL":"OUTDATED")},title:"Filtrar estações com agente desatualizado",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:ye.outdated}),e.jsxs(Nr,{as:"span",role:"button",tabIndex:0,"data-inventory-revoked-btn":"true",$hasItems:W.length>0,$active:S==="REVOKED"&&A==="ALL",onClick:s=>{s.stopPropagation(),oe("ALL"),ee(n=>n==="REVOKED"&&A==="ALL"?"ALL":"REVOKED")},onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),oe("ALL"),ee(n=>n==="REVOKED"&&A==="ALL"?"ALL":"REVOKED"))},title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(Ys,{size:10}),"Revogados (",W.length,")"]})]})]}),e.jsxs(jr,{children:[e.jsxs("div",{className:"ab-left",children:[e.jsx("span",{children:"Gráficos & distribuição"}),bs&&e.jsxs("span",{className:"ab-filter-note",children:["Filtro ativo · ",Le.length," de ",z.length," estações"]})]}),e.jsxs("div",{className:"ab-right",children:[Ye&&e.jsxs(yr,{role:"tablist","aria-label":"Visualização da distribuição",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":st==="CHARTS",className:st==="CHARTS"?"active":"",onClick:()=>mt("CHARTS"),children:"Gráficos (Pizza & Torre)"}),e.jsx("button",{type:"button",role:"tab","aria-selected":st==="LIST",className:st==="LIST"?"active":"",onClick:()=>mt("LIST"),children:"Lista por unidade / setor"})]}),e.jsxs(Rt,{type:"button",onClick:()=>es(s=>!s),"aria-expanded":Ye,children:[Ye?e.jsx(Ss,{size:12}):e.jsx(ws,{size:12}),e.jsx("span",{children:Ye?"Recolher":"Mostrar gráficos"})]})]})]}),Ye&&(st==="CHARTS"?e.jsx(Ka,{machines:Le,unitCounts:We,sectorCounts:Ge,unitFilter:P,sectorFilter:le,statusFilter:S,selectedUnitName:Pt?y(Pt.name):null,onSelectStatus:s=>ee(s),onSelectUnit:s=>{String(P)===String(s)?(Y("ALL"),T("ALL")):(Y(String(s)),T("ALL"))},onSelectSector:(s,n)=>{String(le)===String(s)?T("ALL"):(Y(String(n)),T(String(s)))}}):e.jsxs(nr,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(ra,{children:[e.jsxs(na,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ba,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[P!=="ALL"&&e.jsx(Cs,{type:"button",onClick:()=>{Y("ALL"),T("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[We.length," unidades"]})]})]}),e.jsx(oa,{children:We.map(s=>{const n=String(s.id)===String(P),o=We.reduce((b,N)=>b+N.total,0),l=o>0?Math.round(s.total/o*100):0,p=s.normal+s.warning+s.critical;return e.jsxs(ia,{type:"button",$active:n,onClick:()=>{n?(Y("ALL"),T("ALL")):(Y(String(s.id)),T("ALL"))},title:`Clique para filtrar estações de ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),(s.neighborhood||s.code)&&e.jsxs("span",{className:"qr-sub",children:[s.neighborhood||s.code,s.neighborhood&&s.code?` · ${s.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[l,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/ls*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/ls*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/ls*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/ls*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Sem estações":`${p} ${p===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]}),e.jsxs(ra,{children:[e.jsxs(na,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ua,{size:14}),e.jsx("span",{children:Pt?`Setores — ${y(Pt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[le!=="ALL"&&e.jsx(Cs,{type:"button",onClick:()=>T("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[Ge.length," setores"]})]})]}),e.jsx(oa,{children:Ge.length===0?e.jsx(Tt,{children:"Nenhum setor cadastrado nesta unidade."}):Ge.map(s=>{const n=String(s.id)===String(le),o=s.normal+s.warning+s.critical;return e.jsxs(ia,{type:"button",$active:n,onClick:()=>{n?T("ALL"):(Y(String(s.unitId)),T(String(s.id)))},title:`Clique para filtrar estações do setor ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),e.jsxs("span",{className:"qr-sub",children:[s.code,P==="ALL"&&s.unitName?` · ${s.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/ds*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/ds*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/ds*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/ds*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Vazio":`${o} ${o===1?"ligado":"ligados"} · ${s.offline} ${s.offline===1?"desligado":"desligados"}`})]})]},s.id)})})]})]})),e.jsx(Ps,{children:e.jsx(Is,{children:gt.length===0?e.jsx(Tt,{children:S==="REVOKED"&&W.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(Fs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{"aria-sort":L.key==="hostname"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="hostname",onClick:()=>Et("hostname","asc"),title:"Ordenar por nome da estação (A–Z / Z–A)",children:[e.jsx("span",{children:"Estação"}),e.jsx(Ot,{active:L.key==="hostname",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="unit"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="unit",onClick:()=>Et("unit","asc"),title:"Ordenar por unidade e setor",children:[e.jsx("span",{children:"Unidade / Setor"}),e.jsx(Ot,{active:L.key==="unit",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="status"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="status",onClick:()=>Et("status","desc"),title:"Ordenar por gravidade e tempo offline",children:[e.jsx("span",{children:"Status & Recursos"}),e.jsx(Ot,{active:L.key==="status",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="ip"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="ip",onClick:()=>Et("ip","asc"),title:"Ordenar numericamente por endereço IPv4",children:[e.jsx("span",{children:"IPv4 / MAC"}),e.jsx(Ot,{active:L.key==="ip",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="hardware"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="hardware",onClick:()=>Et("hardware","desc"),title:"Ordenar por memória RAM e capacidade de disco",children:[e.jsx("span",{children:"Hardware"}),e.jsx(Ot,{active:L.key==="hardware",dir:L.dir})]})}),e.jsx("th",{"aria-sort":L.key==="last_seen"?L.dir==="asc"?"ascending":"descending":"none",children:e.jsxs(Dt,{type:"button",$active:L.key==="last_seen",onClick:()=>Et("last_seen","asc"),title:"Ordenar por última comunicação (mais tempo offline primeiro)",children:[e.jsx("span",{children:"Agente / Sinal"}),e.jsx(Ot,{active:L.key==="last_seen",dir:L.dir})]})}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:gt.map(s=>{const n=_e[s.health_status]||_e.OFFLINE,o=s.agent_version&&cs(s.agent_version,me),l=!!Number(s.is_revoked),p=Ns(s),b=us(p),N=`ip-${s.id}`,u=Number(Oe)===Number(s.id),$=()=>{l||(jt?jt(s):B==null||B(s))};return e.jsxs("tr",{"data-inventory-machine-row":s.id,onClick:$,style:{cursor:l?"default":"pointer",background:u?"rgba(45, 106, 79, 0.08)":void 0,boxShadow:u?"inset 3px 0 0 #2D6A4F":void 0},children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:F=>{F.stopPropagation(),$()},style:l?{cursor:"default"}:void 0,title:l?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir detalhes desta estação no painel lateral",children:[e.jsx("span",{children:s.hostname}),e.jsx(Ce,{$bg:p==="LAPTOP"?"rgba(37, 99, 235, 0.11)":p==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:p==="LAPTOP"?"#1D4ED8":p==="SERVER"?"#6D28D9":"#475569",children:b}),l&&e.jsx(Ce,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:s.os_version||"",children:s.health_status!=="OFFLINE"&&s.logged_user?`${s.logged_user} · ${s.os_version||"Windows"}`:s.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:y(s.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[y(s.sector_name||"—"),s.sector_code?` · ${s.sector_code}`:""]})]}),e.jsx("td",{children:(()=>{const F=Mt(s),O=s.health_status==="OFFLINE",pe=s.health_status==="WARNING"||s.health_status==="CRITICAL",$e=s.health_status==="CRITICAL",Te=Ar(s),bt=`CPU ${Number(s.cpu_usage_pct||0).toFixed(0)}%`,qt=`RAM ${Number(s.ram_usage_pct||0).toFixed(0)}%`,_=`DSK ${Number(s.disk_usage_pct||0).toFixed(0)}%`;return e.jsxs(e.Fragment,{children:[e.jsx(_r,{children:O?e.jsxs(Ce,{$bg:F.isOffline24h?"rgba(234, 88, 12, 0.12)":_e.OFFLINE.bg,$color:F.isOffline24h?"#C2410C":_e.OFFLINE.color,children:[e.jsx("i",{}),F.isOffline24h?"Offline >24h":"Offline"]}):e.jsxs(e.Fragment,{children:[e.jsxs(Ce,{$bg:_e.NORMAL.bg,$color:_e.NORMAL.color,children:[e.jsx("i",{}),"Online"]}),pe&&e.jsxs(Ce,{$bg:n.bg,$color:n.color,children:[e.jsx("i",{}),n.label]})]})}),O?e.jsx("div",{className:"sub-line",children:kr(s)}):e.jsxs("div",{className:"sub-line mono",children:[Te.cpu?e.jsx(ps,{$critical:$e,children:bt}):bt," · ",Te.ram?e.jsx(ps,{$critical:$e,children:qt}):qt," · ",Te.disk?e.jsx(ps,{$critical:$e,children:_}):_,Te.extraLabel&&e.jsxs(e.Fragment,{children:[" · ",e.jsx(ps,{$critical:$e,children:Te.extraLabel})]})]})]})})()}),e.jsxs("td",{children:[e.jsxs(mr,{type:"button",onClick:F=>{F.stopPropagation(),_a(N,s.ip_address)},title:"Copiar endereço IPv4",children:[e.jsx("span",{children:s.ip_address||"—"}),K===N?e.jsx(xa,{size:12}):e.jsx(Ha,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:s.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const F=vt(s)||null,O=$r(s.model,s.hardware_model,s.cpu_model),pe=[F?`${F}GB RAM`:null,s.disk_total_gb?`${s.disk_total_gb}GB${s.disk_type&&s.disk_type!=="UNKNOWN"?` ${s.disk_type}`:""}`:null,s.serial_number&&!Ms.test(String(s.serial_number).trim())?s.serial_number:null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${O}${s.cpu_model&&O!==s.cpu_model?` · ${s.cpu_model}`:""}`,children:O}),e.jsx("div",{className:"sub-line mono",title:pe,children:pe||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(Ce,{$bg:o?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:o?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(s.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:ms(s.last_seen_at)})]}),e.jsx("td",{children:(()=>{const F=!l&&g||c,O=(de==null?void 0:de.id)===s.id;return e.jsxs(hr,{children:[!l&&e.jsxs(Rt,{type:"button",$accent:!0,onClick:pe=>{pe.stopPropagation(),B==null||B(s)},title:"Focar estação no mapa",children:[e.jsx(ha,{size:12}),e.jsx("span",{children:"Mapa"})]}),F&&e.jsx(xr,{type:"button",$open:O,"aria-label":`Mais ações para ${s.hostname}`,"aria-expanded":O,"data-inventory-reactivate-btn":l?"true":void 0,onClick:pe=>{if(pe.stopPropagation(),O){Ue(null);return}const $e=pe.currentTarget.getBoundingClientRect(),Te=l?92:96,bt=window.innerHeight-$e.bottom<Te+16;Ue({id:s.id,machine:s,top:bt?$e.top-Te:$e.bottom+4,right:Math.max(8,window.innerWidth-$e.right)})},children:"⋯"})]})})()})]},s.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(cr,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:Cr.map(s=>e.jsxs(ur,{type:"button",role:"tab","aria-selected":St===s.key,$active:St===s.key,$warn:s.key==="HARDWARE"&&Number(Lt.DOWNGRADE||0)>0,onClick:()=>wt(s.key),children:[e.jsx("span",{children:s.label}),e.jsx("span",{className:"p-count",children:Number(Lt[s.key]||0)})]},s.key))}),e.jsx(Es,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(hs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:$t,onChange:s=>rs(s.target.value)})]})}),e.jsx(Ps,{children:e.jsx(Is,{children:te?e.jsx(Tt,{children:"Carregando histórico de alterações de hardware..."}):Gt.length===0?e.jsx(Tt,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(Fs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Gt.map(s=>{const n=ma(s),o=d.find(l=>Number(l.id)===Number(s.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:ms(s.changed_at)}),e.jsx("td",{children:o&&B?e.jsx(pr,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>B(o),children:s.hostname||`PC #${s.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:s.hostname||`PC #${s.machine_id}`})}),e.jsxs("td",{children:[y(s.unit_name||"—"),s.sector_name?` · ${y(s.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(Ce,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:Os[s.field_name]||s.field_name})}),e.jsx("td",{children:e.jsx(Ce,{$bg:n.bg,$color:n.color,children:n.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:zt(s.field_name,s.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:zt(s.field_name,s.new_value)})]})]},s.id)})})]})})})]}),(de==null?void 0:de.machine)&&(()=>{const s=de.machine,n=!!Number(s.is_revoked);return e.jsxs(gr,{role:"menu",style:{top:de.top,right:de.right},onClick:o=>o.stopPropagation(),children:[!n&&g&&e.jsxs(Rs,{type:"button",role:"menuitem",onClick:()=>{Ue(null),$a(s)},children:[e.jsx(Wa,{size:13}),e.jsx("span",{children:"Mover unidade / setor"})]}),c&&e.jsxs(Rs,{type:"button",role:"menuitem",$danger:!n,$accent:n,disabled:is===s.id,onClick:()=>{Ue(null),Ca(s)},children:[n?e.jsx(Ga,{size:13}):e.jsx(Ys,{size:13}),e.jsx("span",{children:n?"Reativar acesso":"Revogar agente"})]}),n&&c&&tt&&e.jsxs(Rs,{type:"button",role:"menuitem","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>{Ue(null),He({open:!0,machine:s,busy:!1,error:""})},children:[e.jsx(qa,{size:13}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})(),H.open&&H.machine&&e.jsx(Ts,{onClick:()=>!H.busy&&je({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(Ds,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",H.machine.hostname]}),e.jsx(Rt,{type:"button",onClick:()=>je({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(re,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:H.unitId,onChange:s=>{const n=s.target.value,o=we.find(p=>Number(p.id)===Number(n)),l=Ve((o==null?void 0:o.sectors)||[],p=>p.name);je(p=>{var b;return{...p,unitId:n,sectorId:String(((b=l[0])==null?void 0:b.id)||"")}})},children:we.map(s=>e.jsx("option",{value:String(s.id),children:y(s.name)},s.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:H.sectorId,onChange:s=>je(n=>({...n,sectorId:s.target.value})),children:Ve((vs==null?void 0:vs.sectors)||[],s=>s.name).map(s=>e.jsxs("option",{value:String(s.id),children:[y(s.name)," (",s.code,")"]},s.id))})]}),H.error&&e.jsx("div",{className:"m-err",children:H.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:H.busy,onClick:()=>je({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ke,{type:"button",$primary:!0,disabled:H.busy,onClick:ka,children:H.busy?"Movendo...":"Salvar localização"})]})]})}),ie.open&&ie.machine&&e.jsx(Ts,{onClick:()=>!ie.busy&&He({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(Ds,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",ie.machine.hostname,"?"]}),e.jsx(Rt,{type:"button",onClick:()=>!ie.busy&&He({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(re,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:ie.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),ie.error&&e.jsx("div",{className:"m-err",children:ie.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:ie.busy,onClick:()=>He({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ke,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:ie.busy,onClick:Aa,children:ie.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),!j&&J.open&&e.jsx(Ts,{onClick:()=>!J.busy&&a(s=>({...s,open:!1,error:""})),children:e.jsxs(Ds,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(Rt,{type:"button",onClick:()=>!J.busy&&a(s=>({...s,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(re,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Consolida páginas impressas, trabalhos e falhas por unidade, impressora e usuário no padrão LGPD (A4 pronto para salvar em PDF)."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:J.preset,onChange:s=>a(n=>({...n,preset:s.target.value,error:""})),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),J.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:J.startDate,onChange:s=>a(n=>({...n,startDate:s.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:J.endDate,onChange:s=>a(n=>({...n,endDate:s.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:J.unitId,onChange:s=>a(n=>({...n,unitId:s.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:q!=="ALL"?`Todas do bairro ${q} (${C.length})`:`Todas as unidades (${we.length})`}),(q!=="ALL"?C:we).map(s=>e.jsx("option",{value:String(s.id),children:y(s.name)},s.id))]})]}),J.error&&e.jsx("div",{className:"m-err",children:J.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ke,{type:"button",disabled:J.busy,onClick:()=>a(s=>({...s,open:!1,error:""})),children:"Cancelar"}),e.jsxs(Ke,{type:"button",$primary:!0,disabled:J.busy,onClick:Pa,children:[e.jsx(Ks,{size:14}),e.jsx("span",{children:J.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{Ir as InventoryView};
