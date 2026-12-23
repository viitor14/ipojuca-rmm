import{f as b,r as i,A as ge,B as $e,j as e,C as Vt,E as lt,G as _a,H as ra,J as gs,K as oa,L as Fa,N as bs,O as Ya,P as fs,Q as W,l as vs,T as Za,h as m,U as js,V as Pa,X as Ia,Y as ys,Z as _s,a as na,d as Et,_ as Ht,$ as Pt,a0 as Ta,a1 as Ra,R as Ns,a2 as ia,a3 as la,a4 as Da,a5 as Wt,a6 as za,a7 as Ss,a8 as ws,a9 as Ls,aa as $s,ab as As,ac as Cs}from"./index-CXtGj_o6.js";import{F as ks}from"./FleetChartsPanel-BCZbRlL0.js";function we(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Oa(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Es(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Fs(t){var ie,p,Ae,Be;const r=(t==null?void 0:t.printing)||{},h=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],w=Number(r.total_pages||0),$=Number(r.total_snmp_pages||0),Z=h.sort((N,J)=>Math.max(Number(J.snmp_printed_pages||0),Number(J.printed_pages||0))-Math.max(Number(N.snmp_printed_pages||0),Number(N.printed_pages||0))).map(N=>{const J=Number(N.printed_pages||0),Y=Number(N.snmp_printed_pages||0),q=$>0?$:w,T=$>0?Y:J,X=q>0?(T/q*100).toFixed(1):"0.0";return`<tr>
        <td><strong>${we(b(N.name||"—"))}</strong></td>
        <td>${we(b(N.neighborhood||"Ipojuca"))}</td>
        <td class="num">${Number(N.total_network_devices||0)}</td>
        <td class="num">${X}%</td>
        <td class="num">${J.toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Y.toLocaleString("pt-BR")}</strong></td>
      </tr>`}).join(""),ne=(r.by_printer||[]).map(N=>`<tr>
        <td><strong>${we(b(N.name||"—"))}</strong></td>
        <td>${we(b(N.unit_name||"—"))}</td>
        <td>${we(N.address||"—")}</td>
        <td class="num">${N.min_toner_pct!==null&&N.min_toner_pct!==void 0?`${N.min_toner_pct}%`:"—"}</td>
        <td class="num">${Number(N.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(N.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(N.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
        <td class="num">${N.lifetime_pages!==null&&N.lifetime_pages!==void 0?Number(N.lifetime_pages).toLocaleString("pt-BR"):"—"}</td>
      </tr>`).join(""),z=(r.by_user||[]).map(N=>`<tr>
        <td><strong>${we(N.user_name||"—")}</strong></td>
        <td>${we((N.machines||[]).join(", ")||"—")}</td>
        <td class="num">${Number(N.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(N.errors_count||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(N.pages_total||0).toLocaleString("pt-BR")}</strong></td>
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
      <div class="subtitle">Escopo: ${we(b(((ie=t==null?void 0:t.filters)==null?void 0:ie.scope_label)||"Rede completa"))} · Período: ${we(((p=t==null?void 0:t.period)==null?void 0:p.label)||"")} (${Oa((Ae=t==null?void 0:t.period)==null?void 0:Ae.start_iso)} a ${Oa((Be=t==null?void 0:t.period)==null?void 0:Be.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${we((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Em: ${Es(t==null?void 0:t.generated_at)}</div>
    </div>
  </header>

  <section class="block">
    <h2>Resumo de Volume Impresso no Período</h2>
    <div class="kpi-row">
      <div class="kpi"><span>Auditado (Agentes)</span><strong>${w.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${$.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(r.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Usuários Auditados</span><strong>${Number(r.unique_users||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Falhas de Impressão</span><strong>${Number(r.total_errors||0).toLocaleString("pt-BR")}</strong></div>
    </div>
    <div style="font-size:9.5px;color:#526058;background:#F6F9F7;border:1px solid #DCE5DF;border-radius:6px;padding:6px 9px;">
      <strong>Como ler:</strong> <em>Real (SNMP)</em> mede a diferença do contador físico da impressora no período (inclui xerox/cópias e estações ainda sem agente); <em>Auditado (Agentes)</em> soma as impressões rastreadas por usuário nos PCs com Pulso RMM (Event ID 307).
    </div>
  </section>

  <section class="block">
    <h2>1. Quantidade de Impressões por Unidade (${h.length})</h2>
    <table>
      <thead><tr><th>Unidade</th><th>Bairro</th><th class="num">Ativos</th><th class="num">% Total</th><th class="num">Agentes</th><th class="num">Real (SNMP)</th></tr></thead>
      <tbody>${Z||'<tr><td colspan="6">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(r.by_printer||[]).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trab.</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th><th class="num">Contador Vida</th></tr></thead>
      <tbody>${ne||'<tr><td colspan="8">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(r.by_user||[]).length})</h2>
    <table>
      <thead><tr><th>Usuário</th><th>Estações Utilizadas</th><th class="num">Trabalhos</th><th class="num">Falhas</th><th class="num">Páginas</th></tr></thead>
      <tbody>${z||'<tr><td colspan="5">Nenhuma impressão por usuário auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos/conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`}const Ps=m.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Is=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ct=m.div`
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
`,Ts=m.div`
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
`,U=m.button`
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
`,Ma=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,da=m.table`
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
`,Rs=m.div`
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
`,Ba=m.span`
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
`,Ds=m.div`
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
`,zs=js`
  0% { background-position: -220px 0; }
  100% { background-position: 220px 0; }
`,H=m.span`
  display: inline-block;
  width: ${({$w:t})=>t||"56px"};
  height: ${({$h:t})=>t||"22px"};
  border-radius: 5px;
  background: linear-gradient(90deg, #e7ebe8 25%, #f3f5f3 50%, #e7ebe8 75%);
  background-size: 440px 100%;
  animation: ${zs} 1.3s ease-in-out infinite;
`,Os=m.div`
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
`,ca=m.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,pa=m.div`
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
`,ua=m.div`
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
`,dt=m.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ua={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function Ms({token:t,units:r=[],currentUser:h,networkSyncNonce:w=0,latestDiscoveryEvent:$=null,onOpenUnitInMap:Z,onOpenMachineInMap:ne}){var Oe,rt,Ge,he,I,de,Ot;const[z,ie]=i.useState([]),[p,Ae]=i.useState(null),[Be,N]=i.useState({}),[J,Y]=i.useState(!0),[q,T]=i.useState(""),[X,Qt]=i.useState("ALL"),[Ue,ht]=i.useState("ALL"),[Ce,R]=i.useState("ALL"),[ke,ee]=i.useState(null),[Te,E]=i.useState(null),[Ze,S]=i.useState(!1),[D,G]=i.useState(null),[c,g]=i.useState(Ua),[O,te]=i.useState(!1),[He,M]=i.useState(""),[Re,K]=i.useState(!1),[be,le]=i.useState(""),[De,L]=i.useState("AUTO"),[V,Je]=i.useState(""),[It,ve]=i.useState(!1),[Tt,je]=i.useState(!1),[Xe,ae]=i.useState([]),[C,Yt]=i.useState(null),[et,ye]=i.useState(null),[Rt,Ee]=i.useState(!1),[mt,xt]=i.useState(""),[se,gt]=i.useState(null),[B,We]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[bt,tt]=i.useState(!1),[ft,_e]=i.useState(null),qe=(h==null?void 0:h.role)==="TECH_N1"||(h==null?void 0:h.role)==="ADMIN_N2",vt=(h==null?void 0:h.role)==="ADMIN_N2",Ne=i.useCallback(async()=>{if(t)try{const s=await ge.getNetworkDevices(t);ie(s.devices||[]),Ae(s.summary||null),N(s.unit_probes||{})}catch(s){E({err:!0,text:s.message||"Erro ao carregar ativos de rede."})}finally{Y(!1)}},[t]);i.useEffect(()=>{Ne()},[Ne,w]),i.useEffect(()=>{!$||!Re||Number($.unit_id)===Number(be)&&(ae($.discovered||[]),je(!1),ye({err:!1,text:`Varredura concluída pela sonda ${$.probe_hostname}: ${($.discovered||[]).length} ativo(s) encontrado(s).`}))},[$,Re,be]);const re=i.useMemo(()=>$e(r,s=>s.name),[r]),Zt=i.useMemo(()=>{const s=re.find(l=>Number(l.id)===Number(c.unit_id));return $e((s==null?void 0:s.sectors)||[],l=>l.name)},[re,c.unit_id]),Dt=i.useMemo(()=>{const s=q.trim().toLowerCase();return z.filter(l=>{if(X!=="ALL"&&Number(l.unit_id)!==Number(X)||Ue!=="ALL"&&l.device_type!==Ue)return!1;if(Ce!=="ALL"){if(Ce==="ATTENTION"){if(l.health_status!=="WARNING"&&l.health_status!=="CRITICAL")return!1}else if(l.health_status!==Ce)return!1}return s?String(l.name||"").toLowerCase().includes(s)||String(l.ip_address||"").toLowerCase().includes(s)||String(l.hostname||"").toLowerCase().includes(s)||String(l.mac_address||"").toLowerCase().includes(s)||String(l.vendor||"").toLowerCase().includes(s)||String(l.model||"").toLowerCase().includes(s)||String(l.unit_name||"").toLowerCase().includes(s)||String(l.sector_name||"").toLowerCase().includes(s):!0})},[z,q,X,Ue,Ce]),at=(s=null)=>{var y;const l=(s==null?void 0:s.unit_id)||(X!=="ALL"?Number(X):((y=r[0])==null?void 0:y.id)||"");G(null),M(""),g({...Ua,unit_id:String(l),sector_id:"",name:(s==null?void 0:s.name)||"",device_type:(s==null?void 0:s.device_type)||"PRINTER",ip_address:(s==null?void 0:s.ip_address)||"",hostname:(s==null?void 0:s.hostname)||"",vendor:(s==null?void 0:s.vendor)||"",model:(s==null?void 0:s.model)||"",mac_address:(s==null?void 0:s.mac_address)||"",snmp_community:"public"}),S(!0)},st=s=>{G(s),M(""),g({unit_id:String(s.unit_id),sector_id:s.sector_id?String(s.sector_id):"",name:s.name||"",device_type:s.device_type||"PRINTER",ip_address:s.ip_address||"",hostname:s.hostname||"",vendor:s.vendor||"",model:s.model||"",mac_address:s.mac_address||"",check_mode:s.check_mode||"AUTO",snmp_enabled:!!s.snmp_enabled,snmp_version:s.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(s.poll_interval_sec||60),toner_warn_pct:Number(s.toner_warn_pct??15),toner_crit_pct:Number(s.toner_crit_pct??5),sync_approved_printer:!!s.sync_approved_printer}),S(!0)},zt=async s=>{s.preventDefault();const l=c.ip_address.trim(),y=c.hostname.trim();if(!l&&!y){M("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}te(!0),M("");try{const j={unit_id:Number(c.unit_id),sector_id:c.sector_id?Number(c.sector_id):null,name:c.name.trim(),device_type:c.device_type,ip_address:l||null,hostname:y||null,vendor:c.vendor.trim()||null,model:c.model.trim()||null,mac_address:c.mac_address.trim()||null,check_mode:c.check_mode,snmp_enabled:c.snmp_enabled,snmp_version:c.snmp_version,poll_interval_sec:Number(c.poll_interval_sec||60),toner_warn_pct:Number(c.toner_warn_pct||15),toner_crit_pct:Number(c.toner_crit_pct||5),sync_approved_printer:c.sync_approved_printer};c.snmp_community.trim()&&(j.snmp_community=c.snmp_community.trim()),D?(await ge.updateNetworkDevice(t,D.id,j),E({err:!1,text:`Ativo "${j.name}" atualizado com sucesso.`})):(await ge.createNetworkDevice(t,j),E({err:!1,text:`Ativo "${j.name}" cadastrado e agendado para 1ª sondagem imediata.`})),S(!1),await Ne()}catch(j){M(j.message||"Falha ao salvar ativo de rede.")}finally{te(!1)}},ze=i.useCallback(async s=>{if(s){ve(!0);try{const l=await ge.getDiscoveredNetworkDevices(t,s);ae(l.discovered||[]),Yt(l.probe||null)}catch(l){ye({err:!0,text:l.message})}finally{ve(!1)}}},[t]),jt=()=>{var l;const s=String(X!=="ALL"?X:((l=r[0])==null?void 0:l.id)||"");le(s),L("AUTO"),Je(""),ye(null),je(!1),K(!0),s&&ze(s)},fe=async()=>{var s,l;if(be){je(!0),ye(null);try{const y=await ge.triggerUnitNetworkDiscovery(t,be,{subnet_cidr:V.trim()||null,probe_machine_id:De!=="AUTO"?Number(De):null});ye({err:!1,text:`Descoberta enviada para a sonda ${((s=y.probe_machine)==null?void 0:s.hostname)||""} (${((l=y.probe_machine)==null?void 0:l.ip_address)||"LAN"}). Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(y){je(!1),ye({err:!0,text:y.message})}}},Fe=i.useCallback(async s=>{var l,y,j;if(s){_e(null);try{const A=await ge.getUnitProbeSettings(t,s);gt(A),We({probe_mode:((l=A.settings)==null?void 0:l.probe_mode)||"AUTO",preferred_machine_id:(y=A.settings)!=null&&y.preferred_machine_id?String(A.settings.preferred_machine_id):"",subnet_cidr:((j=A.settings)==null?void 0:j.subnet_cidr)||"",default_snmp_community:""})}catch(A){_e({err:!0,text:A.message})}}},[t]),yt=()=>{var l;const s=String(X!=="ALL"?X:((l=r[0])==null?void 0:l.id)||"");xt(s),Ee(!0),s&&Fe(s)},Jt=async s=>{if(s.preventDefault(),!!mt){tt(!0),_e(null);try{const l={probe_mode:B.probe_mode,preferred_machine_id:B.preferred_machine_id?Number(B.preferred_machine_id):null,subnet_cidr:B.subnet_cidr.trim()||null};B.default_snmp_community.trim()&&(l.default_snmp_community=B.default_snmp_community.trim());const y=await ge.updateUnitProbeSettings(t,mt,l);gt(y),_e({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await Ne()}catch(l){_e({err:!0,text:l.message})}finally{tt(!1)}}},Xt=async(s,l)=>{var y;s.stopPropagation();try{const j=await ge.probeNetworkDeviceNow(t,l);E({err:!1,text:`Sondagem imediata agendada na sonda ${((y=j.probe_machine)==null?void 0:y.hostname)||"da unidade"}.`})}catch(j){E({err:!0,text:j.message})}},Se=s=>{const l=s.metrics||{};if(s.device_type==="PRINTER"){const y=Number(s.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[s.queue_count," na fila"]}):null,j=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[l.page_count?`${Number(l.page_count).toLocaleString("pt-BR")} págs`:"",l.page_count&&Number(s.pages_today||0)>0?" · ":"",Number(s.pages_today||0)>0?`${s.pages_today} hoje`:"",y]});if(l.min_toner_pct!==null&&l.min_toner_pct!==void 0){const Q=Number(l.min_toner_pct),ot=Q<=Number(s.toner_crit_pct??5)?"#C81E1E":Q<=Number(s.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(Ds,{$color:ot,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${Q}%`}})}),e.jsxs("span",{className:"txt",children:[Q,"%"]})]}),j]})}const A=Array.isArray(l.toners)&&l.toners.some(Q=>String((Q==null?void 0:Q.status)||"").toUpperCase()==="OK"||!!(Q!=null&&Q.label));return e.jsxs("div",{children:[e.jsx("span",{style:{color:A?"#1F7A54":"#64748B",fontSize:"0.73rem",fontWeight:A?600:400},children:A?"Toner OK":l.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(l.page_count||0)>0||Number(s.pages_today||0)>0||Number(s.queue_count||0)>0)&&j]})}return s.device_type==="SWITCH"||s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?l.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[l.ports_up??0,"/",l.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):s.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:l.on_battery?"#C81E1E":"#166534"},children:l.on_battery?"Em bateria":"Rede elétrica"}),l.battery_pct!==null&&l.battery_pct!==void 0?` · ${l.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(l.open_ports)&&l.open_ports.length>0?`Portas ${l.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Ps,{"data-network-devices-view":"true",children:[e.jsxs(Is,{children:[e.jsxs(Ct,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),J&&!p?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(H,{$w:"48px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(H,{$w:"126px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(p==null?void 0:p.total)??z.length}),e.jsxs("span",{className:"k-sub",children:[((Oe=p==null?void 0:p.by_type)==null?void 0:Oe.PRINTER)||0," imp ·"," ",(((rt=p==null?void 0:p.by_type)==null?void 0:rt.SWITCH)||0)+(((Ge=p==null?void 0:p.by_type)==null?void 0:Ge.ROUTER)||0)+(((he=p==null?void 0:p.by_type)==null?void 0:he.ACCESS_POINT)||0)," ","rede · ",((I=p==null?void 0:p.by_type)==null?void 0:I.UPS)||0," nobreak",Number(((de=p==null?void 0:p.by_type)==null?void 0:de.OTHER)||0)>0?` · ${p.by_type.OTHER} outro(s)`:""]})]})]}),e.jsxs(Ct,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),J&&!p?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(H,{$w:"44px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(H,{$w:"104px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(p==null?void 0:p.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]})]}),e.jsxs(Ct,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),J&&!p?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(H,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(H,{$w:"120px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(p==null?void 0:p.open_alerts)??((p==null?void 0:p.warning)??0)+((p==null?void 0:p.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[((p==null?void 0:p.warning)??0)+((p==null?void 0:p.critical)??0)," ativo(s) em atenção/crítico"]})]})]}),e.jsxs(Ct,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),J&&!p?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(H,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(H,{$w:"116px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(p==null?void 0:p.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]})]}),e.jsxs(Ct,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),J&&!p?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:e.jsx(H,{$w:"40px",$h:"26px"})}),e.jsx("span",{className:"k-sub",children:e.jsx(H,{$w:"92px",$h:"11px"})})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"k-val",children:(p==null?void 0:p.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",r.length," unidade(s)"]})]})]})]}),Te&&e.jsx(dt,{$err:Te.err,children:Te.text}),e.jsxs(Ts,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(Vt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:q,onChange:s=>T(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:X,onChange:s=>Qt(s.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",re.length,")"]}),re.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:Ue,onChange:s=>ht(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),$e(Object.entries(lt),([,s])=>s.label).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:Ce,onChange:s=>R(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(U,{type:"button",onClick:Ne,title:"Atualizar lista",children:[e.jsx(_a,{size:14})," Atualizar"]}),qe&&e.jsxs(U,{type:"button",onClick:jt,"data-netdev-action":"discover",children:[e.jsx(ra,{size:14})," Descobrir na LAN"]}),vt&&e.jsxs(U,{type:"button",onClick:yt,"data-netdev-action":"probes",children:[e.jsx(gs,{size:14})," Sondas"]}),qe&&e.jsxs(U,{type:"button",$primary:!0,onClick:()=>at(),"data-netdev-action":"create",children:[e.jsx(oa,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(Ma,{children:J?e.jsxs(da,{"aria-busy":"true","aria-label":"Carregando ativos de rede",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:[1,2,3,4].map(s=>e.jsxs("tr",{style:{cursor:"default"},children:[e.jsx("td",{children:e.jsx(H,{$w:"150px",$h:"16px"})}),e.jsx("td",{children:e.jsx(H,{$w:"118px",$h:"15px"})}),e.jsx("td",{children:e.jsx(H,{$w:"96px",$h:"15px"})}),e.jsx("td",{children:e.jsx(H,{$w:"84px",$h:"15px"})}),e.jsx("td",{children:e.jsx(H,{$w:"64px",$h:"15px"})}),e.jsx("td",{children:e.jsx(H,{$w:"58px",$h:"18px"})}),e.jsx("td",{style:{textAlign:"right"},children:e.jsx(H,{$w:"56px",$h:"22px"})})]},s))})]}):Dt.length===0?e.jsxs(Os,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),qe&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(U,{type:"button",onClick:jt,children:[e.jsx(ra,{size:14})," Descobrir na LAN"]}),e.jsxs(U,{type:"button",$primary:!0,onClick:()=>at(),children:[e.jsx(oa,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(da,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:Dt.map(s=>{const l=lt[s.device_type]||lt.OTHER,y=s.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Fa[s.health_status]||Fa.UNKNOWN,j=Be[s.unit_id];return e.jsxs("tr",{onClick:()=>ee(s.id),"data-netdev-row":s.id,children:[e.jsx("td",{children:e.jsxs(Rs,{$tint:l.color,children:[e.jsx("span",{className:"ico-box",children:bs(s.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:s.name}),e.jsxs("div",{className:"meta",children:[l.short,s.vendor||s.model?` · ${[s.vendor,s.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:s.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:s.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Ya,{size:11})," ",s.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:s.ip_address||s.hostname||"Aguardando DHCP"}),s.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:s.hostname&&s.ip_address?`${s.hostname}${s.mac_address?` · ${s.mac_address}`:""}`:s.mac_address||(s.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:Se(s)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:s.latency_ms!==null&&s.latency_ms!==void 0?`${s.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:j!=null&&j.elected_machine?`Sonda: ${j.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(Ba,{$bg:y.bg,$fg:y.fg,$dot:y.dot,children:[e.jsx("span",{className:"dot"}),y.label]})}),e.jsx("td",{style:{textAlign:"right"},children:qe&&e.jsxs(U,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:A=>Xt(A,s.id),children:[e.jsx(_a,{size:12})," Testar"]})})]},s.id)})})]})}),ke&&e.jsx(fs,{token:t,deviceId:ke,currentUser:h,syncNonce:w,onClose:()=>ee(null),onEditDevice:s=>{ee(null),st(s)},onDeletedDevice:()=>{ee(null),Ne()},onUpdatedDevice:()=>Ne(),onOpenUnitInMap:Z,onOpenProbeMachine:ne}),Ze&&e.jsx(ca,{onClick:()=>S(!1),children:e.jsxs(pa,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:D?`Editar ativo: ${D.name}`:"Cadastrar ativo de rede"}),e.jsx(U,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>S(!1),children:e.jsx(W,{size:14})})]}),e.jsxs("form",{onSubmit:zt,children:[e.jsxs("div",{className:"m-body",children:[He&&e.jsx(dt,{$err:!0,children:He}),e.jsxs(ua,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:c.unit_id,onChange:s=>g({...c,unit_id:s.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),re.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:c.sector_id,onChange:s=>g({...c,sector_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),Zt.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:c.device_type,onChange:s=>g({...c,device_type:s.target.value}),children:$e(Object.entries(lt),([,s])=>s.label).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:c.name,onChange:s=>g({...c,name:s.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:c.hostname,onChange:s=>g({...c,hostname:s.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",c.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!c.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:c.ip_address,onChange:s=>g({...c,ip_address:s.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:c.check_mode,onChange:s=>g({...c,check_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:c.mac_address,onChange:s=>g({...c,mac_address:s.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:c.vendor,onChange:s=>g({...c,vendor:s.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:c.model,onChange:s=>g({...c,model:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:D?"(deixe vazio para manter atual)":"public",value:c.snmp_community,onChange:s=>g({...c,snmp_community:s.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:c.poll_interval_sec,onChange:s=>g({...c,poll_interval_sec:s.target.value})})]}),c.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:c.toner_warn_pct,onChange:s=>g({...c,toner_warn_pct:s.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:c.toner_crit_pct,onChange:s=>g({...c,toner_crit_pct:s.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:c.sync_approved_printer,onChange:s=>g({...c,sync_approved_printer:s.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",onClick:()=>S(!1),children:"Cancelar"}),e.jsx(U,{type:"submit",$primary:!0,disabled:O,children:O?"Salvando...":D?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),Re&&e.jsx(ca,{onClick:()=>K(!1),children:e.jsxs(pa,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(U,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>K(!1),children:e.jsx(W,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(ua,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:be,onChange:s=>{le(s.target.value),L("AUTO"),ze(s.target.value)},children:re.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Computador Sonda (Sub-rede)",e.jsxs("select",{value:De,onChange:s=>L(s.target.value),children:[e.jsxs("option",{value:"AUTO",children:["Automático (",C!=null&&C.elected_machine?`${C.elected_machine.hostname} · ${C.elected_machine.ip_address||"LAN"}`:"Sonda eleita",")"]}),$e(((C==null?void 0:C.candidates)||[]).filter(s=>String(s.health_status||"").toUpperCase()!=="OFFLINE"),s=>s.hostname).map(s=>{const l=String(s.ip_address||"").trim().split("."),y=l.length===4?` · sub-rede ${l[0]}.${l[1]}.${l[2]}.0/24`:"";return e.jsxs("option",{value:String(s.id),children:[s.hostname," (",s.ip_address||"sem IP",y,")"]},s.id)})]})]}),e.jsxs("label",{className:"full",children:["Sub-rede /24 (opcional — vazio usa a rede da sonda escolhida)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:V,onChange:s=>Je(s.target.value)})]})]}),e.jsx("p",{style:{margin:"0",fontSize:"0.74rem",color:"#64748B",lineHeight:1.4},children:"No monitoramento contínuo após cadastrar o equipamento, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline quando há múltiplas redes na unidade."}),C&&e.jsx(dt,{$err:!C.elected_machine,children:C.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",C.elected_machine.hostname," (",C.elected_machine.ip_address," · v",C.elected_machine.agent_version,")",!C.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(vs,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),et&&e.jsx(dt,{$err:et.err,children:et.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:It?"Carregando resultados...":`${Xe.length} equipamento(s) descoberto(s)`}),e.jsxs(U,{type:"button",$primary:!0,disabled:Tt||!(C!=null&&C.elected_machine),onClick:fe,children:[e.jsx(ra,{size:14})," ",Tt?"Varrendo LAN...":"Iniciar varredura"]})]}),Xe.length>0&&e.jsx(Ma,{children:e.jsxs(da,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:Xe.map(s=>{const l=lt[s.suggested_type]||lt.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[s.ip_address,s.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:s.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:l.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.vendor,s.model||s.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(s.open_ports||[]).join(", ")||"—",s.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:s.already_monitored?e.jsxs(Ba,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(Za,{size:11})," Monitorado"]}):e.jsxs(U,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{K(!1);const y=String(s.hostname_hint||"").trim(),j=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(y)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(y)?y:"";at({unit_id:Number(be),device_type:s.suggested_type,ip_address:s.ip_address,hostname:j,mac_address:s.mac_address||"",vendor:s.vendor||"",model:s.model||"",name:s.hostname_hint||`${l.short} ${s.vendor||s.ip_address}`.trim()})},children:[e.jsx(oa,{size:12})," Monitorar"]})})]},s.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(U,{type:"button",onClick:()=>K(!1),children:"Fechar"})})]})}),Rt&&e.jsx(ca,{onClick:()=>Ee(!1),children:e.jsxs(pa,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(U,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Ee(!1),children:e.jsx(W,{size:14})})]}),e.jsxs("form",{onSubmit:Jt,children:[e.jsxs("div",{className:"m-body",children:[ft&&e.jsx(dt,{$err:ft.err,children:ft.text}),e.jsxs(ua,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:mt,onChange:s=>{xt(s.target.value),Fe(s.target.value)},children:re.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:B.probe_mode,onChange:s=>We({...B,probe_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:B.preferred_machine_id,onChange:s=>We({...B,preferred_machine_id:s.target.value}),disabled:B.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),$e((se==null?void 0:se.candidates)||[],s=>s.hostname).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",s.ip_address," · ",s.health_status,")"]},s.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:B.subnet_cidr,onChange:s=>We({...B,subnet_cidr:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(Ot=se==null?void 0:se.settings)!=null&&Ot.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:B.default_snmp_community,onChange:s=>We({...B,default_snmp_community:s.target.value})})]})]}),se&&e.jsx(dt,{$err:!se.elected_machine,children:se.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",se.elected_machine.hostname," (",se.elected_machine.ip_address,") · ",se.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",onClick:()=>Ee(!1),children:"Fechar"}),e.jsx(U,{type:"submit",$primary:!0,disabled:bt,children:bt?"Salvando...":"Salvar configuração"})]})]})]})})]})}const Bs=m.div`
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
`,Us=m.div`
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
`,Le=m.button`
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
`,Ja=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ft=m.div`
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
`,Hs=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Ha=m.div`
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
`,Wa=m.div`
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
`,ha=m.button`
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
`,qa=m.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,Ga=m.button`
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
`,Ws=m.div`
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
`,qs=m(Ja)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Gs=m.button`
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
`,Ks=m.div`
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
`,Ka=m.div`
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
`,qt=m.button`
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
`,ma=m.div`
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
`;m.button`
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
`;const Vs=m.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,Qs=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:r})=>t?r?"rgba(185, 28, 28, 0.45)":"rgba(45, 106, 79, 0.45)":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$warn:r})=>t?r?"rgba(185, 28, 28, 0.1)":"rgba(45, 106, 79, 0.1)":"#FFFFFF"};
  color: ${({$active:t,$warn:r,theme:h})=>t?r?"#B91C1C":h.colors.brandPrimary:h.colors.textSecondary};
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
`,Ys=m.button`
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
`,xa=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,ga=m.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,ba=m.table`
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
`,xe=m.span`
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
`,Zs=m.button`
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
`,Js=m.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,Xs=m.button`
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
`,er=m.div`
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
`,fa=m.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$danger:t,$accent:r,theme:h})=>t?h.colors.status.CRITICAL:r?h.colors.brandPrimary:h.colors.textPrimary};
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
`,tr=m.button`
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
`,ar=m.div`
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
`,sr=m.div`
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
`,kt=m(Ft).attrs({as:"button",type:"button"})`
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
    background: ${({$active:t,$color:r,theme:h})=>t?`${r||"#2D6A4F"}1A`:h.colors.bgSurfaceSubtle};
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
`,rr=m.div`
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
`,or=m.div`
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
`,nr=m.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`,Gt=m.span`
  font-weight: 700;
  color: ${({$critical:t})=>t?"#B91C1C":"#92400E"};
`,ir=m.button`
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
`,ct=m.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:r,theme:h})=>t?h.colors.status.CRITICAL:r?h.colors.brandPrimary:h.colors.textSecondary};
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
`,pt=m.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,va=m.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,ja=m.div`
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
`,Va=m.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:r,theme:h})=>t?r?"rgba(180, 83, 9, 0.45)":h.colors.brandPrimary:h.colors.borderSubtle};
  background: ${({$active:t,$warn:r})=>t?r?"rgba(180, 83, 9, 0.11)":"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$active:t,$warn:r,theme:h})=>t?r?"#B45309":h.colors.brandPrimary:h.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({$warn:t,theme:r})=>t?"#B45309":r.colors.brandPrimary};
    color: ${({$warn:t,theme:r})=>t?"#B45309":r.colors.brandPrimary};
  }
`;function lr(t,r){if(!r||r==="ALL")return!0;const h=Pt(t);if(r==="UNKNOWN")return h<=0;const w=Number(r);return!Number.isFinite(w)||w<=0?!0:h===w}function dr(t,r){if(!r||r==="ALL")return!0;const h=String((t==null?void 0:t.disk_type)||"").toLowerCase();return r==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(h):r==="NVME"?h.includes("nvme"):r==="SSD"?h.includes("ssd")||h.includes("nvme"):!0}function cr(t,r){if(!r||r==="ALL")return!0;const h=String((t==null?void 0:t.os_version)||"").toLowerCase();return r==="WIN11"?/windows\s*11/.test(h):r==="WIN10"?/windows\s*10/.test(h):r==="SERVER"?/server/.test(h):r==="OTHER"?!/windows\s*11/.test(h)&&!/windows\s*10/.test(h)&&!/server/.test(h):!0}const ue={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},ya={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",ram_gb:"Memória RAM",disk_total_gb:"Disco total",disk_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},Na=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|chassis|sku|invalid|n\/a|-+|0+|system manufacturer)$/i;function pr(t,r,h){const w=[t,r];for(const Z of w){const ne=b(String(Z||"")).trim();if(ne&&!Na.test(ne))return ne}const $=b(String(h||"")).trim();return $&&!Na.test($)?$:"Modelo não informado"}function ur(t){const r=Et(t);if(!r.hasValidLastSeen||r.offlineSeconds===null)return"Sem comunicação registrada";const h=r.offlineSeconds;if(h<60)return"Desligado agora";const w=Math.floor(h/60);if(w<60)return`Desligado há ${w}m`;const $=Math.floor(w/60);if($<24)return`Desligado há ${$}h`;const Z=Math.floor($/24);return`Sem comunicação há ${Z} ${Z===1?"dia":"dias"}`}function hr(t){const r={cpu:!1,ram:!1,disk:!1,extraLabel:null},h=t==null?void 0:t.health_status;if(h!=="WARNING"&&h!=="CRITICAL")return r;const w=Number((t==null?void 0:t.cpu_usage_pct)||0),$=Number((t==null?void 0:t.ram_usage_pct)||0),Z=Number((t==null?void 0:t.disk_usage_pct)||0),ne=Number((t==null?void 0:t.cpu_temp_c)||0),z=String((t==null?void 0:t.health_reason)||"").trim();if(w>=80&&(r.cpu=!0),$>=80&&(r.ram=!0),Z>=80&&(r.disk=!0),/cpu|processador/i.test(z)&&(r.cpu=!0),/ram|mem[oó]ria/i.test(z)&&(r.ram=!0),/disco|disk|armazen/i.test(z)&&(r.disk=!0),ne>=75||/temp/i.test(z)?r.extraLabel=ne>0?`Temp ${Math.round(ne)}°C`:"Temp":/spooler/i.test(z)&&(r.extraLabel="Spooler"),!r.cpu&&!r.ram&&!r.disk&&!r.extraLabel){const ie=Math.max(w,$,Z);ie>0?Z===ie?r.disk=!0:$===ie?r.ram=!0:r.cpu=!0:z&&!/normal/i.test(z)&&(r.extraLabel=z.length>22?`${z.slice(0,21)}…`:z)}return r}const mr=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function ut(t,r){if(r==null||r==="")return"—";const h=String(t||"").toLowerCase();if(h==="ram_total_mb"){const w=Number(r);if(Number.isFinite(w)&&w>0){const $=Pt({ram_total_mb:w});return $?`${$} GB (${w} MB)`:`${w} MB`}}if(h==="ram_total_gb"||h==="disk_total_gb"){const w=Number(r);if(Number.isFinite(w)&&w>0)return`${w} GB`}return String(r)}function Qa(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function Me(t){let r=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function Kt(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function br({token:t,units:r=[],allMachines:h=[],networkDevices:w=[],networkSyncNonce:$=0,softwareSyncNonce:Z=0,hardwareSyncNonce:ne=0,initialTab:z=null,onConsumeInitialTab:ie=null,filterRequest:p=null,onConsumeFilterRequest:Ae=null,unseenHardwareCount:Be=0,onMarkHardwareChangesSeen:N=null,latestDiscoveryEvent:J=null,currentUser:Y,latestAgentVersion:q="2.10.0-native-exe",onOpenMachineInMap:T,onOpenUnitInMap:X,onUpdateLocation:Qt,onRevokeMachine:Ue,onDeleteMachine:ht,onRefreshFleet:Ce}){var Ca,ka;const[R,ke]=i.useState("EQUIPMENT"),[ee,Te]=i.useState(""),[E,Ze]=i.useState("ALL"),[S,D]=i.useState("ALL"),[G,c]=i.useState("ALL"),[g,O]=i.useState("ALL"),[te,He]=i.useState("ALL"),[M,Re]=i.useState("ALL"),[K,be]=i.useState("ALL"),[le,De]=i.useState("ALL"),[L,V]=i.useState("ALL"),[Je,It]=i.useState(!1),[ve,Tt]=i.useState(()=>{try{const a=window.localStorage.getItem("pulso_inv_charts_open");return a===null?!0:a==="1"}catch{return!0}}),[je,Xe]=i.useState("CHARTS"),[ae,C]=i.useState(null),[Yt,et]=i.useState(""),[ye,Rt]=i.useState([]),[Ee,mt]=i.useState("HARDWARE"),[xt,se]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[gt,B]=i.useState(0),[We,bt]=i.useState(!1),[tt,ft]=i.useState(""),[_e,qe]=i.useState([]),[vt,Ne]=i.useState([]),[re,Zt]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[Dt,at]=i.useState(!1),[st,zt]=i.useState(""),[ze,jt]=i.useState("ALL"),[fe,Fe]=i.useState("ALL"),[yt,Jt]=i.useState("ALPHA"),[Xt,Se]=i.useState(null),[Oe,rt]=i.useState("INSTALLED"),[Ge,he]=i.useState(""),[I,de]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[Ot,s]=i.useState(null),[l,y]=i.useState({open:!1,machine:null,busy:!1,error:""}),[j,A]=i.useState({open:!1,preset:"30D",startDate:"",endDate:"",unitId:"ALL",busy:!1,error:""}),Q=(Y==null?void 0:Y.role)==="ADMIN_N2",ot=(Y==null?void 0:Y.role)==="DEMO",Sa=Q||(Y==null?void 0:Y.role)==="TECH_N1",wa=async()=>{if(t){bt(!0);try{const a=await ge.getInventoryChanges(t,{category:Ee,limit:200});Rt(a.changes||[]),a.counts&&se(o=>({...o,...a.counts})),typeof a.latest_hardware_change_id=="number"&&B(a.latest_hardware_change_id)}catch{Rt([])}finally{bt(!1)}}};i.useEffect(()=>{wa()},[t,Ee,ne]),i.useEffect(()=>{z==="CHANGES"&&(ke("CHANGES"),ie==null||ie())},[z,ie]),i.useEffect(()=>{p!=null&&p.nonce&&(ke(p.tab||"EQUIPMENT"),Te(p.search||""),Ze("ALL"),D(p.unitId?String(p.unitId):"ALL"),c("ALL"),O(p.status||"ALL"),He(p.chassis||"ALL"),Re(p.ram||"ALL"),be(p.diskType||"ALL"),De(p.os||"ALL"),V("ALL"),(p.ram||p.diskType||p.os||p.chassis)&&It(!0),Ae==null||Ae())},[p,Ae]),i.useEffect(()=>{try{window.localStorage.setItem("pulso_inv_charts_open",ve?"1":"0")}catch{}},[ve]),i.useEffect(()=>{if(!ae)return;const a=()=>C(null),o=n=>{n.key==="Escape"&&C(null)};return window.addEventListener("click",a),window.addEventListener("scroll",a,!0),window.addEventListener("resize",a),window.addEventListener("keydown",o),()=>{window.removeEventListener("click",a),window.removeEventListener("scroll",a,!0),window.removeEventListener("resize",a),window.removeEventListener("keydown",o)}},[ae]),i.useEffect(()=>{R==="CHANGES"&&N&&N(gt)},[R,gt,N]);const La=async()=>{if(t){at(!0);try{const a=await ge.getFleetSoftware(t,{unitId:ze!=="ALL"?ze:null,scope:fe!=="ALL"?fe:null});qe(Array.isArray(a==null?void 0:a.catalog)?a.catalog:[]),Ne(Array.isArray(a==null?void 0:a.inventoried_machines_list)?a.inventoried_machines_list:[]),a!=null&&a.summary&&Zt(a.summary)}catch{qe([]),Ne([])}finally{at(!1)}}};i.useEffect(()=>{La()},[t,ze,fe,Z]);const nt=i.useMemo(()=>{const a=st.trim().toLowerCase();return[...a?_e.filter(n=>{const u=(n.versions||[]).join(" "),x=(n.machines||[]).map(F=>F.hostname).join(" ");return`${n.software_name||""} ${n.publisher||""} ${u} ${x}`.toLowerCase().includes(a)}):_e].sort((n,u)=>{if(yt==="COUNT"){const x=Number(u.machine_count||0)-Number(n.machine_count||0);if(x!==0)return x}return b(n.software_name||"").localeCompare(b(u.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[_e,st,yt]),$a=i.useMemo(()=>{const a=new Map;for(const o of r){const n=Pa(o),u=a.get(n)||{key:n,label:Da(n),count:0};u.count+=1,a.set(n,u)}return[...a.values()].sort((o,n)=>o.key===Ia?1:n.key===Ia?-1:ys(o.label,n.label))},[r]),Pe=i.useMemo(()=>$e(r,a=>a.name),[r]),ce=i.useMemo(()=>E==="ALL"?Pe:Pe.filter(a=>Pa(a)===E),[Pe,E]),_t=i.useMemo(()=>new Set(ce.map(a=>Number(a.id))),[ce]),me=i.useMemo(()=>h.filter(a=>!Number(a.is_revoked)),[h]),Ie=i.useMemo(()=>h.filter(a=>Number(a.is_revoked)),[h]),Mt=(a,{ignoreUnit:o=!1,ignoreSector:n=!1}={})=>{if(E!=="ALL"&&!_t.has(Number(a.unit_id))||!o&&S!=="ALL"&&Number(a.unit_id)!==Number(S)||!n&&G!=="ALL"&&Number(a.sector_id)!==Number(G)||te!=="ALL"&&na(a)!==te||!lr(a,M)||!dr(a,K)||!cr(a,le))return!1;const u=ee.trim().toLowerCase();return!(u&&![a.hostname,a.logged_user,a.logged_user_display,Wt(a),a.ip_address,a.mac_address,a.serial_number,a.cpu_model,a.model,a.hardware_model,a.disk_type,a.os_version,a.unit_name,a.unit_neighborhood,a.sector_name,a.sector_code].map(f=>b(String(f||"")).toLowerCase()).join(" ").includes(u))},Ke=i.useMemo(()=>me.filter(a=>Mt(a)),[me,E,_t,S,G,te,M,K,le,L,ee,q]),Nt=i.useMemo(()=>{const a=new Map;for(const o of ce)a.set(Number(o.id),{id:Number(o.id),name:b(o.name),code:o.code||"",neighborhood:_s(o),total:0,normal:0,warning:0,critical:0,offline:0});for(const o of me){if(!Mt(o,{ignoreUnit:!0,ignoreSector:!0}))continue;const n=Number(o.unit_id);a.has(n)||a.set(n,{id:n,name:b(o.unit_name||`Unidade #${n}`),code:"",neighborhood:b(o.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const u=a.get(n);u.total+=1,o.health_status==="CRITICAL"?u.critical+=1:o.health_status==="WARNING"?u.warning+=1:o.health_status==="OFFLINE"?u.offline+=1:u.normal+=1}return Array.from(a.values()).sort((o,n)=>n.total-o.total||o.name.localeCompare(n.name))},[ce,me,E,_t,te,M,K,le,L,ee,q]),St=i.useMemo(()=>{const a=new Map,o=S==="ALL"?ce:ce.filter(n=>Number(n.id)===Number(S));for(const n of o)for(const u of n.sectors||[])a.set(Number(u.id),{id:Number(u.id),unitId:Number(n.id),unitName:b(n.name),name:b(u.name),code:u.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const n of me){if(!Mt(n,{ignoreSector:!0}))continue;const u=Number(n.sector_id);a.has(u)||a.set(u,{id:u,unitId:Number(n.unit_id),unitName:b(n.unit_name||""),name:b(n.sector_name||`Setor #${u}`),code:n.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const x=a.get(u);x.total+=1,n.health_status==="CRITICAL"?x.critical+=1:n.health_status==="WARNING"?x.warning+=1:n.health_status==="OFFLINE"?x.offline+=1:x.normal+=1}return Array.from(a.values()).sort((n,u)=>u.total-n.total||n.name.localeCompare(u.name))},[ce,me,S,E,_t,te,M,K,le,L,ee,q]),Bt=Math.max(1,...Nt.map(a=>a.total)),Ut=Math.max(1,...St.map(a=>a.total)),pe=i.useMemo(()=>{let a=0,o=0,n=0,u=0,x=0,f=0,F=0,d=0,_=0;for(const P of Ke){const k=na(P);k==="LAPTOP"?_+=1:k==="DESKTOP"&&(d+=1),P.health_status==="OFFLINE"?(x+=1,Et(P).isOffline24h&&(f+=1)):(a+=1,P.health_status==="CRITICAL"?u+=1:P.health_status==="WARNING"?n+=1:o+=1),P.agent_version&&Ht(P.agent_version,q)&&(F+=1)}return{total:Ke.length,online:a,normal:o,warning:n,critical:u,attention:n+u,offline:x,offline24h:f,outdated:F,desktops:d,laptops:_}},[Ke,q]),Aa=i.useMemo(()=>{const a=S==="ALL"?ce.flatMap(o=>(o.sectors||[]).map(n=>({...n,unitName:b(o.name)}))):(()=>{const o=ce.find(n=>Number(n.id)===Number(S));return((o==null?void 0:o.sectors)||[]).map(n=>({...n,unitName:b(o.name)}))})();return $e(a,o=>`${o.name||""} ${o.unitName||""}`)},[ce,S]),{availableRamOptions:Xa,hasUnknownRam:es}=i.useMemo(()=>{const a=g==="REVOKED"?Ie:me,o=new Map;let n=!1;for(const x of a){const f=Pt(x);f>0?o.set(f,(o.get(f)||0)+1):n=!0}return{availableRamOptions:Array.from(o.entries()).sort((x,f)=>x[0]-f[0]).map(([x,f])=>({gb:x,count:f})),hasUnknownRam:n}},[me,Ie,g]),ts=i.useMemo(()=>me.filter(a=>Et(a).isOffline24h).length,[me]),Ve=i.useMemo(()=>{const a=o=>L==="OUTDATED"?Ht(o.agent_version,q):L==="CURRENT"?!Ht(o.agent_version,q):!0;return g==="REVOKED"?Ie.filter(o=>Mt(o)&&a(o)):Ke.filter(o=>a(o)?g==="ONLINE"?o.health_status!=="OFFLINE":g==="ATTENTION"?o.health_status==="WARNING"||o.health_status==="CRITICAL":g==="OFFLINE_24H"?Et(o).isOffline24h:g!=="ALL"?o.health_status===g:!0:!1)},[Ke,Ie,g,E,_t,S,G,te,M,K,le,L,ee,q]),wt=i.useMemo(()=>{const a=tt.trim().toLowerCase();return a?ye.filter(o=>[o.hostname,o.unit_name,o.sector_name,o.field_name,ya[o.field_name],o.category_label,o.old_value,o.new_value,ut(o.field_name,o.old_value),ut(o.field_name,o.new_value)].map(n=>b(String(n||"")).toLowerCase()).join(" ").includes(a)):ye},[ye,tt]),ea=E!=="ALL"||S!=="ALL"||G!=="ALL"||te!=="ALL"||M!=="ALL"||K!=="ALL"||le!=="ALL"||L!=="ALL"||ee.trim().length>0,as=ea||g!=="ALL",ta=[g!=="ALL",te!=="ALL",M!=="ALL",K!=="ALL",le!=="ALL",L!=="ALL"].filter(Boolean).length;function ss(){Te(""),Ze("ALL"),D("ALL"),c("ALL"),O("ALL"),He("ALL"),Re("ALL"),be("ALL"),De("ALL"),V("ALL")}const it=S!=="ALL"?r.find(a=>Number(a.id)===Number(S)):null;function rs(a,o){var n;o&&((n=navigator.clipboard)==null||n.writeText(String(o)).catch(()=>{}),et(a),setTimeout(()=>et(u=>u===a?"":u),1400))}function os(){const a=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],o=Ve.map(d=>{var _;return[d.hostname,d.health_status==="OFFLINE"?"":d.logged_user||"",Wt(d),b(d.unit_name||""),b(d.sector_name||""),d.sector_code||"",((_=ue[d.health_status])==null?void 0:_.label)||d.health_status,Number(d.is_revoked)?"Sim":"Nao",d.ip_address||"",d.mac_address||"",d.os_version||"",d.model||d.hardware_model||"",d.serial_number||"",d.cpu_model||"",Pt(d)||"",d.disk_total_gb||"",Number(d.cpu_usage_pct||0).toFixed(1),Number(d.ram_usage_pct||0).toFixed(1),Number(d.disk_usage_pct||0).toFixed(1),d.agent_version||"",Kt(d.last_seen_at)]}),n=[a.map(Me).join(";"),...o.map(d=>d.map(Me).join(";"))],u=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(u),f=document.createElement("a");f.href=x;const F=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-inventario-${F}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function ns(){const a=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],o=nt.map(d=>[b(d.software_name||""),b(d.publisher||"Nao informado"),(d.versions||[]).join(" | ")||"—",(d.scopes||[]).map(_=>_==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",d.machine_count||0,Number(d.avg_size_kb)>0?(Number(d.avg_size_kb)/1024).toFixed(1):"",(d.machines||[]).map(_=>`${_.hostname}${_.version?` [v${_.version}]`:""}`).join(", ")]),n=[a.map(Me).join(";"),...o.map(d=>d.map(Me).join(";"))],u=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(u),f=document.createElement("a");f.href=x;const F=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-softwares-${F}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function is(){const a=["Data / Hora","Estacao","Unidade","Setor","Campo","Classificacao","Antes","Depois"],o=wt.map(d=>{const _=Qa(d);return[Kt(d.changed_at),d.hostname||`PC #${d.machine_id}`,b(d.unit_name||""),b(d.sector_name||""),ya[d.field_name]||d.field_name,_.label,ut(d.field_name,d.old_value),ut(d.field_name,d.new_value)]}),n=[a.map(Me).join(";"),...o.map(d=>d.map(Me).join(";"))],u=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(u),f=document.createElement("a");f.href=x;const F=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-alteracoes-hardware-${F}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function ls(a,o){const n=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],u=(o||[]).map(k=>{var oe;return[b(a.software_name||""),k.hostname||"",b(k.unit_name||""),b(k.sector_name||""),k.ip_address||"",((oe=ue[k.health_status])==null?void 0:oe.label)||k.health_status||""]}),x=[n.map(Me).join(";"),...u.map(k=>k.map(Me).join(";"))],f=new Blob([`\uFEFF${x.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),F=window.URL.createObjectURL(f),d=document.createElement("a");d.href=F;const _=String(a.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),P=new Date().toISOString().slice(0,10);d.download=`pulso-rmm-sem-${_||"programa"}-${P}.csv`,document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(F),4e3)}function ds(a){var o;de({open:!0,machine:a,unitId:String(a.unit_id||((o=r[0])==null?void 0:o.id)||""),sectorId:String(a.sector_id||""),busy:!1,error:""})}async function cs(){if(!I.machine||!I.unitId||!I.sectorId){de(a=>({...a,error:"Selecione a unidade e o setor de destino."}));return}de(a=>({...a,busy:!0,error:""}));try{await Qt(I.machine.id,{unitId:Number(I.unitId),sectorId:Number(I.sectorId)}),de({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(a){de(o=>({...o,busy:!1,error:a.message||"Não foi possível mover a estação."}))}}async function ps(){if(!(!l.machine||!ht)){y(a=>({...a,busy:!0,error:""}));try{await ht(l.machine.id,{permanent:!0}),y({open:!1,machine:null,busy:!1,error:""})}catch(a){y(o=>({...o,busy:!1,error:a.message||"Não foi possível excluir definitivamente a estação."}))}}}async function us(a){if(Ue){s(a.id);try{await Ue(a.id,!Number(a.is_revoked))}finally{s(null)}}}function hs(){if(ot)return;const a=new Date,o=new Date(a.getTime()-29*864e5);A({open:!0,preset:"30D",startDate:o.toISOString().slice(0,10),endDate:a.toISOString().slice(0,10),unitId:S!=="ALL"?String(S):"ALL",busy:!1,error:""})}async function ms(){var f,F;if(!t||j.busy)return;const{preset:a,startDate:o,endDate:n,unitId:u}=j;if(a==="CUSTOM"&&(!o||!n||o>n)){A(d=>({...d,error:"Informe uma data inicial e final válida."}));return}const x=window.open("","_blank","width=960,height=760");if(!x){A(d=>({...d,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{x.document.open(),x.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),x.document.close()}catch{}A(d=>({...d,busy:!0,error:""}));try{const d=await ge.getExecutiveReport(t,{preset:a,startDate:a==="CUSTOM"?o:null,endDate:a==="CUSTOM"?n:null,unitId:u&&u!=="ALL"?u:null,neighborhood:(!u||u==="ALL")&&E!=="ALL"?E:null});ge.auditExecutiveReportExport(t,{format:"PDF",preset:((f=d.period)==null?void 0:f.preset)||a,scope:((F=d.filters)==null?void 0:F.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const _=Fs(d);x.document.open(),x.document.write(_),x.document.close(),x.focus(),setTimeout(()=>{try{x.print()}catch{}},250),A(P=>({...P,open:!1,busy:!1,error:""}))}catch(d){try{x.close()}catch{}A(_=>({..._,busy:!1,error:d.message||"Não foi possível gerar o relatório de impressões."}))}}const aa=r.find(a=>Number(a.id)===Number(I.unitId));return e.jsxs(Bs,{children:[e.jsxs(Us,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Le,{type:"button",onClick:()=>{Ce==null||Ce(),wa(),La()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(_a,{size:14}),e.jsx("span",{children:"Atualizar"})]}),!ot&&e.jsxs(e.Fragment,{children:[e.jsxs(Le,{type:"button",onClick:hs,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(Ta,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),R!=="NETWORK_DEVICES"&&e.jsxs(Le,{type:"button",$primary:!0,onClick:R==="SOFTWARE"?ns:R==="CHANGES"?is:os,disabled:R==="SOFTWARE"?nt.length===0:R==="CHANGES"?wt.length===0:Ve.length===0,title:R==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":R==="CHANGES"?"Exportar histórico de alterações de hardware filtrado em CSV":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Ra,{size:14}),e.jsxs("span",{children:["Exportar CSV (",R==="SOFTWARE"?nt.length:R==="CHANGES"?wt.length:Ve.length,")"]})]})]})]})]}),e.jsx(Ws,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(qt,{type:"button","data-inventory-tab":"EQUIPMENT",$active:R==="EQUIPMENT",onClick:()=>ke("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:Ve.length})]}),e.jsxs(qt,{type:"button","data-inventory-tab":"SOFTWARE",$active:R==="SOFTWARE",onClick:()=>ke("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:re.distinct_titles})]}),e.jsxs(qt,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:R==="NETWORK_DEVICES",onClick:()=>ke("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:w.length})]}),e.jsxs(qt,{type:"button","data-inventory-tab":"CHANGES",$active:R==="CHANGES",onClick:()=>ke("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),Be>0&&e.jsx("span",{className:"t-badge",children:Be})]})]})}),R==="NETWORK_DEVICES"?e.jsx(Ms,{token:t,units:r,currentUser:Y,networkSyncNonce:$,latestDiscoveryEvent:J,onOpenUnitInMap:X,onOpenMachineInMap:a=>{const o=h.find(n=>Number(n.id)===Number(a));o&&T&&T(o)}}):R==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(ma,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Vt,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:st,onChange:a=>zt(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:ze,onChange:a=>{jt(a.target.value),Se(null),he("")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Pe.length,")"]}),Pe.map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:fe,onChange:a=>{Fe(a.target.value),Se(null),he("")},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:yt,onChange:a=>Jt(a.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(st.trim()||ze!=="ALL"||fe!=="ALL")&&e.jsxs(Le,{type:"button",onClick:()=>{zt(""),jt("ALL"),Fe("ALL"),Se(null),he("")},children:[e.jsx(W,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsxs(qs,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(Ft,{$color:"#1E2420",role:"button",tabIndex:0,title:"Mostrar todos os escopos",onClick:()=>{Fe("ALL"),Se(null),he("")},onKeyDown:a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),Fe("ALL"),Se(null),he(""))},style:{cursor:"pointer",background:fe==="ALL"?"rgba(30, 36, 32, 0.03)":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:nt.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(Ft,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:re.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(Ft,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[re.inventoried_machines,"/",re.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(Ft,{$color:"#B45309",role:"button",tabIndex:0,title:"Filtrar apenas softwares instalados no perfil do usuário",onClick:()=>{Fe(a=>a==="USER"?"ALL":"USER"),Se(null),he("")},onKeyDown:a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),Fe(o=>o==="USER"?"ALL":"USER"),Se(null),he(""))},style:{cursor:"pointer",background:fe==="USER"?"rgba(180, 83, 9, 0.08)":void 0,boxShadow:fe==="USER"?"inset 0 -2px 0 #B45309":void 0},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:re.user_scope_installations}),e.jsx("span",{className:"k-sub",children:fe==="USER"?"Filtro ativo · clique para limpar":"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsx(xa,{"data-fleet-software-table":"true",children:e.jsx(ga,{children:Dt?e.jsx(pt,{children:"Carregando catálogo de softwares instalados na frota..."}):nt.length===0?e.jsx(pt,{children:_e.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(ba,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:nt.map(a=>{const o=Xt===a.key,n=a.versions||[],u=n.length===0?"—":n.length<=2?n.map(v=>`v${v}`).join(", "):`v${n[0]} (+${n.length-1} versões)`,x=(a.scopes||[]).includes("USER"),f=(a.scopes||[]).includes("MACHINE"),F=Number(a.avg_size_kb)>0?`${(Number(a.avg_size_kb)/1024).toFixed(Number(a.avg_size_kb)>=10240?0:1)} MB`:"—",d=new Set((a.machines||[]).map(v=>Number(v.machine_id))),_=vt.filter(v=>!d.has(Number(v.machine_id))),P=Math.max(0,Number(re.inventoried_machines||vt.length||0)),k=P>0?Math.min(100,Math.round(Number(a.machine_count||0)/P*100)):0,oe=Ge.trim().toLowerCase(),Qe=v=>oe?[v.hostname,v.unit_name,v.sector_name,v.version].map(Ye=>b(String(Ye||"")).toLowerCase()).join(" ").includes(oe):!0,Lt=(a.machines||[]).filter(Qe),$t=_.filter(Qe),Ea=()=>{Se(v=>(he(""),v===a.key?null:(rt("INSTALLED"),a.key)))};return e.jsxs(Ns.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:Ea,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:b(a.software_name)}),e.jsx("td",{style:{color:"#526058"},children:b(a.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:n.join(", "),children:u}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[f&&e.jsx(xe,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),x&&e.jsx(xe,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:F}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(Gs,{type:"button","data-software-expand-btn":"true",$open:o,onClick:v=>{v.stopPropagation(),Ea()},children:[o?e.jsx(ia,{size:13}):e.jsx(la,{size:13}),e.jsx("span",{className:"sw-cnt",children:a.machine_count}),e.jsx("span",{children:a.machine_count===1?"estação":"estações"})]}),e.jsx("div",{"aria-hidden":"true",style:{width:96,height:4,borderRadius:999,background:"rgba(30, 36, 32, 0.08)",marginLeft:"auto",marginTop:5,overflow:"hidden"},children:e.jsx("div",{style:{width:`${k}%`,height:"100%",background:"#2D6A4F",borderRadius:999}})}),e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right",marginTop:3},children:[k,"% da frota",_.length>0?` · falta em ${_.length}`:" · completo"]})]})]}),o&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(Ks,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(Va,{type:"button","data-software-view-installed":"true",$active:Oe==="INSTALLED",onClick:()=>rt("INSTALLED"),children:["Instalado em (",a.machines.length,")"]}),e.jsxs(Va,{type:"button","data-software-view-missing":"true",$warn:!0,$active:Oe==="MISSING",onClick:()=>rt("MISSING"),children:["Não instalado em (",_.length,")"]})]}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(Oe==="INSTALLED"?a.machines.length:_.length)>0&&e.jsx("input",{type:"text","aria-label":"Filtrar estações neste programa",placeholder:"Filtrar estação, unidade ou setor...",value:Ge,onChange:v=>he(v.target.value),style:{height:28,minWidth:210,padding:"0 9px",borderRadius:6,border:"1px solid rgba(30, 36, 32, 0.16)",background:"#FFFFFF",fontSize:"0.73rem",color:"#1E2420"}}),!ot&&Oe==="MISSING"&&_.length>0&&e.jsxs(ct,{type:"button",onClick:()=>ls(a,_),title:"Exportar estações sem este programa em CSV",children:[e.jsx(Ra,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]})]}),Oe==="INSTALLED"?Lt.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação corresponde ao filtro “",Ge.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:Lt.map((v,Ye)=>{const At=ue[v.health_status]||ue.OFFLINE;return e.jsxs(Ka,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const sa=h.find(xs=>Number(xs.id)===Number(v.machine_id))||{id:v.machine_id,unit_id:v.unit_id,sector_id:v.sector_id,hostname:v.hostname};T==null||T(sa)},title:`Abrir ${v.hostname} no Mapa 3D`,children:v.hostname}),e.jsxs("span",{className:"swm-loc",children:[b(v.unit_name||"Unidade")," ·"," ",b(v.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:v.version?`v${v.version}`:"Sem versão"}),e.jsx(xe,{$bg:At.bg,$color:At.color,children:At.label})]})]},`${v.machine_id}-${Ye}`)})}):_.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",vt.length," estações sincronizadas já possuem este programa instalado."]}):$t.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#5B655F"},children:["Nenhuma estação ausente corresponde ao filtro “",Ge.trim(),"”."]}):e.jsx("div",{className:"swm-grid",children:$t.map(v=>{const Ye=ue[v.health_status]||ue.OFFLINE;return e.jsxs(Ka,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const At=h.find(sa=>Number(sa.id)===Number(v.machine_id))||{id:v.machine_id,unit_id:v.unit_id,sector_id:v.sector_id,hostname:v.hostname};T==null||T(At)},title:`Abrir ${v.hostname} no Mapa 3D`,children:v.hostname}),e.jsxs("span",{className:"swm-loc",children:[b(v.unit_name||"Unidade")," ·"," ",b(v.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(xe,{$bg:Ye.bg,$color:Ye.color,children:Ye.label})]})]},`miss-${v.machine_id}`)})})]})})})]},a.key)})})]})})})]}):R==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(ma,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Vt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:ee,onChange:a=>Te(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:E,onChange:a=>{Ze(a.target.value),D("ALL"),c("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",$a.length,")"]}),$a.map(a=>e.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:S,onChange:a=>{D(a.target.value),c("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),ce.map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:G,onChange:a=>c(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Aa.map(a=>e.jsxs("option",{value:String(a.id),children:[b(a.name),S==="ALL"?` (${a.unitName})`:""]},a.id))]}),e.jsxs(tr,{type:"button","data-inventory-advanced-toggle":"true",$active:Je||ta>0,onClick:()=>It(a=>!a),children:[e.jsx("span",{children:"Filtros avançados"}),ta>0&&e.jsx("span",{className:"f-cnt",children:ta}),Je?e.jsx(ia,{size:13}):e.jsx(la,{size:13})]})]}),Je&&e.jsxs(ar,{"aria-label":"Filtros avançados de hardware e status",children:[e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:g,onChange:a=>O(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online (todos ligados)"}),e.jsx("option",{value:"NORMAL",children:"Online saudável"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico (online)"}),e.jsx("option",{value:"WARNING",children:"Somente Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Somente Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"OFFLINE_24H",children:["Offline >24h (",ts,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",Ie.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:te,onChange:a=>He(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:M,onChange:a=>Re(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),Xa.map(a=>e.jsxs("option",{value:String(a.gb),children:[a.gb," GB RAM (",a.count,")"]},a.gb)),es&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:K,onChange:a=>be(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:le,onChange:a=>De(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:L,onChange:a=>V(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]})]}),as&&e.jsxs(sr,{"aria-label":"Filtros ativos",children:[ee.trim()&&e.jsxs("span",{className:"ac-chip",children:["Busca: “",ee.trim(),"”",e.jsx("button",{type:"button",onClick:()=>Te(""),"aria-label":"Remover busca",children:e.jsx(W,{size:11})})]}),E!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Bairro: ",Da(E),e.jsx("button",{type:"button",onClick:()=>{Ze("ALL"),D("ALL"),c("ALL")},"aria-label":"Remover filtro de bairro",children:e.jsx(W,{size:11})})]}),S!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Unidade: ",it?b(it.name):S,e.jsx("button",{type:"button",onClick:()=>{D("ALL"),c("ALL")},"aria-label":"Remover filtro de unidade",children:e.jsx(W,{size:11})})]}),G!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Setor:"," ",b(((Ca=Aa.find(a=>String(a.id)===String(G)))==null?void 0:Ca.name)||G),e.jsx("button",{type:"button",onClick:()=>c("ALL"),"aria-label":"Remover filtro de setor",children:e.jsx(W,{size:11})})]}),g!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Status:"," ",g==="ONLINE"?"Online":g==="ATTENTION"?"Atenção / Crítico":g==="OFFLINE_24H"?"Offline >24h":g==="REVOKED"?"Revogados":((ka=ue[g])==null?void 0:ka.label)||g,e.jsx("button",{type:"button",onClick:()=>O("ALL"),"aria-label":"Remover filtro de status",children:e.jsx(W,{size:11})})]}),te!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Tipo: ",Wt(te),e.jsx("button",{type:"button",onClick:()=>He("ALL"),"aria-label":"Remover filtro de tipo",children:e.jsx(W,{size:11})})]}),M!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["RAM: ",M==="UNKNOWN"?"Não informada":`${M} GB`,e.jsx("button",{type:"button",onClick:()=>Re("ALL"),"aria-label":"Remover filtro de RAM",children:e.jsx(W,{size:11})})]}),K!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Disco: ",K,e.jsx("button",{type:"button",onClick:()=>be("ALL"),"aria-label":"Remover filtro de disco",children:e.jsx(W,{size:11})})]}),le!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Sistema: ",le,e.jsx("button",{type:"button",onClick:()=>De("ALL"),"aria-label":"Remover filtro de sistema",children:e.jsx(W,{size:11})})]}),L!=="ALL"&&e.jsxs("span",{className:"ac-chip",children:["Agente: ",L==="OUTDATED"?"Desatualizado":"Atualizado",e.jsx("button",{type:"button",onClick:()=>V("ALL"),"aria-label":"Remover filtro de versão",children:e.jsx(W,{size:11})})]}),e.jsx(ha,{type:"button",onClick:ss,children:"Limpar tudo"}),e.jsxs("span",{className:"ac-count",children:["Exibindo ",Ve.length," de"," ",g==="REVOKED"?Ie.length:me.length," estações"]})]}),e.jsxs(Ja,{"aria-label":"Resumo quantitativo da frota filtrado",children:[e.jsxs(kt,{$color:"#1E2420",$active:g==="ALL"&&L==="ALL",onClick:()=>{O("ALL"),V("ALL")},title:"Exibir todas as estações deste filtro",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total ",ea?"(filtrado)":"de estações"]}),e.jsx("span",{className:"k-val",children:pe.total}),e.jsxs("span",{className:"k-sub",children:[pe.desktops," Desk · ",pe.laptops," Note"]})]}),e.jsxs(kt,{$color:"#2D6A4F",$active:g==="ONLINE"&&L==="ALL",onClick:()=>{V("ALL"),O(a=>a==="ONLINE"&&L==="ALL"?"ALL":"ONLINE")},title:"Filtrar estações online (inclui saudáveis, atenção e críticos)",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:pe.online}),e.jsxs("span",{className:"k-sub",children:[pe.normal," saudáveis · ",pe.warning," atenção · ",pe.critical," críticos"]})]}),e.jsxs(kt,{$color:"#B45309",$active:L==="ALL"&&(g==="ATTENTION"||g==="WARNING"||g==="CRITICAL"),onClick:()=>{V("ALL"),O(a=>a==="ATTENTION"&&L==="ALL"?"ALL":"ATTENTION")},title:"Filtrar estações online que estão em atenção ou estado crítico",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:pe.attention}),e.jsxs("span",{className:"k-sub",children:[pe.warning," atenção · ",pe.critical," críticos (online)"]})]}),e.jsxs(kt,{$color:"#64748B",$active:L==="ALL"&&(g==="OFFLINE"||g==="OFFLINE_24H"),$chipActive:L==="ALL"&&g==="OFFLINE_24H",onClick:()=>{V("ALL"),O(a=>a==="OFFLINE"&&L==="ALL"?"ALL":"OFFLINE")},title:"Filtrar estações desligadas ou sem heartbeat recente",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:pe.offline}),e.jsxs("span",{className:"k-sub",children:["Sem comunicação",e.jsxs("span",{role:"button",tabIndex:0,className:"k-inline-chip",onClick:a=>{a.stopPropagation(),V("ALL"),O(o=>o==="OFFLINE_24H"&&L==="ALL"?"ALL":"OFFLINE_24H")},onKeyDown:a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),a.stopPropagation(),V("ALL"),O(o=>o==="OFFLINE_24H"&&L==="ALL"?"ALL":"OFFLINE_24H"))},title:"Filtrar somente estações offline há mais de 24 horas",children:[pe.offline24h," >24h"]})]})]}),e.jsxs(kt,{$color:"#B45309",$active:L==="OUTDATED",onClick:()=>{O("ALL"),V(a=>a==="OUTDATED"&&g==="ALL"?"ALL":"OUTDATED")},title:"Filtrar estações com agente desatualizado",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:pe.outdated}),e.jsxs(ir,{as:"span",role:"button",tabIndex:0,"data-inventory-revoked-btn":"true",$hasItems:Ie.length>0,$active:g==="REVOKED"&&L==="ALL",onClick:a=>{a.stopPropagation(),V("ALL"),O(o=>o==="REVOKED"&&L==="ALL"?"ALL":"REVOKED")},onKeyDown:a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),a.stopPropagation(),V("ALL"),O(o=>o==="REVOKED"&&L==="ALL"?"ALL":"REVOKED"))},title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(za,{size:10}),"Revogados (",Ie.length,")"]})]})]}),e.jsxs(rr,{children:[e.jsxs("div",{className:"ab-left",children:[e.jsx("span",{children:"Gráficos & distribuição"}),ea&&e.jsxs("span",{className:"ab-filter-note",children:["Filtro ativo · ",Ke.length," de ",me.length," estações"]})]}),e.jsxs("div",{className:"ab-right",children:[ve&&e.jsxs(or,{role:"tablist","aria-label":"Visualização da distribuição",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":je==="CHARTS",className:je==="CHARTS"?"active":"",onClick:()=>Xe("CHARTS"),children:"Gráficos (Pizza & Torre)"}),e.jsx("button",{type:"button",role:"tab","aria-selected":je==="LIST",className:je==="LIST"?"active":"",onClick:()=>Xe("LIST"),children:"Lista por unidade / setor"})]}),e.jsxs(ct,{type:"button",onClick:()=>Tt(a=>!a),"aria-expanded":ve,children:[ve?e.jsx(ia,{size:12}):e.jsx(la,{size:12}),e.jsx("span",{children:ve?"Recolher":"Mostrar gráficos"})]})]})]}),ve&&(je==="CHARTS"?e.jsx(ks,{machines:Ke,unitCounts:Nt,sectorCounts:St,unitFilter:S,sectorFilter:G,statusFilter:g,selectedUnitName:it?b(it.name):null,onSelectStatus:a=>O(a),onSelectUnit:a=>{String(S)===String(a)?(D("ALL"),c("ALL")):(D(String(a)),c("ALL"))},onSelectSector:(a,o)=>{String(G)===String(a)?c("ALL"):(D(String(o)),c(String(a)))}}):e.jsxs(Hs,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(Ha,{children:[e.jsxs(Wa,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ss,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[S!=="ALL"&&e.jsx(ha,{type:"button",onClick:()=>{D("ALL"),c("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[Nt.length," unidades"]})]})]}),e.jsx(qa,{children:Nt.map(a=>{const o=String(a.id)===String(S),n=Nt.reduce((f,F)=>f+F.total,0),u=n>0?Math.round(a.total/n*100):0,x=a.normal+a.warning+a.critical;return e.jsxs(Ga,{type:"button",$active:o,onClick:()=>{o?(D("ALL"),c("ALL")):(D(String(a.id)),c("ALL"))},title:`Clique para filtrar estações de ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),(a.neighborhood||a.code)&&e.jsxs("span",{className:"qr-sub",children:[a.neighborhood||a.code,a.neighborhood&&a.code?` · ${a.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[u,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/Bt*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/Bt*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/Bt*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/Bt*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Sem estações":`${x} ${x===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]}),e.jsxs(Ha,{children:[e.jsxs(Wa,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(ws,{size:14}),e.jsx("span",{children:it?`Setores — ${b(it.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[G!=="ALL"&&e.jsx(ha,{type:"button",onClick:()=>c("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[St.length," setores"]})]})]}),e.jsx(qa,{children:St.length===0?e.jsx(pt,{children:"Nenhum setor cadastrado nesta unidade."}):St.map(a=>{const o=String(a.id)===String(G),n=a.normal+a.warning+a.critical;return e.jsxs(Ga,{type:"button",$active:o,onClick:()=>{o?c("ALL"):(D(String(a.unitId)),c(String(a.id)))},title:`Clique para filtrar estações do setor ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),e.jsxs("span",{className:"qr-sub",children:[a.code,S==="ALL"&&a.unitName?` · ${a.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/Ut*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/Ut*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/Ut*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/Ut*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Vazio":`${n} ${n===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]})]})),e.jsx(xa,{children:e.jsx(ga,{children:Ve.length===0?e.jsx(pt,{children:g==="REVOKED"&&Ie.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(ba,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:Ve.map(a=>{const o=ue[a.health_status]||ue.OFFLINE,n=a.agent_version&&Ht(a.agent_version,q),u=!!Number(a.is_revoked),x=na(a),f=Wt(x),F=`ip-${a.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>!u&&(T==null?void 0:T(a)),style:u?{cursor:"default"}:void 0,title:u?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir esta estação no mapa",children:[e.jsx("span",{children:a.hostname}),e.jsx(xe,{$bg:x==="LAPTOP"?"rgba(37, 99, 235, 0.11)":x==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:x==="LAPTOP"?"#1D4ED8":x==="SERVER"?"#6D28D9":"#475569",children:f}),u&&e.jsx(xe,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:a.os_version||"",children:a.health_status!=="OFFLINE"&&a.logged_user?`${a.logged_user} · ${a.os_version||"Windows"}`:a.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:b(a.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[b(a.sector_name||"—"),a.sector_code?` · ${a.sector_code}`:""]})]}),e.jsx("td",{children:(()=>{const d=Et(a),_=a.health_status==="OFFLINE",P=a.health_status==="WARNING"||a.health_status==="CRITICAL",k=a.health_status==="CRITICAL",oe=hr(a),Qe=`CPU ${Number(a.cpu_usage_pct||0).toFixed(0)}%`,Lt=`RAM ${Number(a.ram_usage_pct||0).toFixed(0)}%`,$t=`DSK ${Number(a.disk_usage_pct||0).toFixed(0)}%`;return e.jsxs(e.Fragment,{children:[e.jsx(nr,{children:_?e.jsxs(xe,{$bg:d.isOffline24h?"rgba(234, 88, 12, 0.12)":ue.OFFLINE.bg,$color:d.isOffline24h?"#C2410C":ue.OFFLINE.color,children:[e.jsx("i",{}),d.isOffline24h?"Offline >24h":"Offline"]}):e.jsxs(e.Fragment,{children:[e.jsxs(xe,{$bg:ue.NORMAL.bg,$color:ue.NORMAL.color,children:[e.jsx("i",{}),"Online"]}),P&&e.jsxs(xe,{$bg:o.bg,$color:o.color,children:[e.jsx("i",{}),o.label]})]})}),_?e.jsx("div",{className:"sub-line",children:ur(a)}):e.jsxs("div",{className:"sub-line mono",children:[oe.cpu?e.jsx(Gt,{$critical:k,children:Qe}):Qe," · ",oe.ram?e.jsx(Gt,{$critical:k,children:Lt}):Lt," · ",oe.disk?e.jsx(Gt,{$critical:k,children:$t}):$t,oe.extraLabel&&e.jsxs(e.Fragment,{children:[" · ",e.jsx(Gt,{$critical:k,children:oe.extraLabel})]})]})]})})()}),e.jsxs("td",{children:[e.jsxs(Zs,{type:"button",onClick:()=>rs(F,a.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:a.ip_address||"—"}),Yt===F?e.jsx(Za,{size:12}):e.jsx(Ls,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:a.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const d=Pt(a)||null,_=pr(a.model,a.hardware_model,a.cpu_model),P=[d?`${d}GB RAM`:null,a.disk_total_gb?`${a.disk_total_gb}GB${a.disk_type&&a.disk_type!=="UNKNOWN"?` ${a.disk_type}`:""}`:null,a.serial_number&&!Na.test(String(a.serial_number).trim())?a.serial_number:null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${_}${a.cpu_model&&_!==a.cpu_model?` · ${a.cpu_model}`:""}`,children:_}),e.jsx("div",{className:"sub-line mono",title:P,children:P||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(xe,{$bg:n?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:n?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(a.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Kt(a.last_seen_at)})]}),e.jsx("td",{children:(()=>{const d=!u&&Sa||Q,_=(ae==null?void 0:ae.id)===a.id;return e.jsxs(Js,{children:[!u&&e.jsxs(ct,{type:"button",$accent:!0,onClick:()=>T==null?void 0:T(a),title:"Focar estação no mapa",children:[e.jsx(Ya,{size:12}),e.jsx("span",{children:"Mapa"})]}),d&&e.jsx(Xs,{type:"button",$open:_,"aria-label":`Mais ações para ${a.hostname}`,"aria-expanded":_,"data-inventory-reactivate-btn":u?"true":void 0,onClick:P=>{if(P.stopPropagation(),_){C(null);return}const k=P.currentTarget.getBoundingClientRect(),oe=u?92:96,Qe=window.innerHeight-k.bottom<oe+16;C({id:a.id,machine:a,top:Qe?k.top-oe:k.bottom+4,right:Math.max(8,window.innerWidth-k.right)})},children:"⋯"})]})})()})]},a.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(Vs,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:mr.map(a=>e.jsxs(Qs,{type:"button",role:"tab","aria-selected":Ee===a.key,$active:Ee===a.key,$warn:a.key==="HARDWARE"&&Number(xt.DOWNGRADE||0)>0,onClick:()=>mt(a.key),children:[e.jsx("span",{children:a.label}),e.jsx("span",{className:"p-count",children:Number(xt[a.key]||0)})]},a.key))}),e.jsx(ma,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Vt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:tt,onChange:a=>ft(a.target.value)})]})}),e.jsx(xa,{children:e.jsx(ga,{children:We?e.jsx(pt,{children:"Carregando histórico de alterações de hardware..."}):wt.length===0?e.jsx(pt,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(ba,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:wt.map(a=>{const o=Qa(a),n=h.find(u=>Number(u.id)===Number(a.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Kt(a.changed_at)}),e.jsx("td",{children:n&&T?e.jsx(Ys,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>T(n),children:a.hostname||`PC #${a.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:a.hostname||`PC #${a.machine_id}`})}),e.jsxs("td",{children:[b(a.unit_name||"—"),a.sector_name?` · ${b(a.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(xe,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:ya[a.field_name]||a.field_name})}),e.jsx("td",{children:e.jsx(xe,{$bg:o.bg,$color:o.color,children:o.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:ut(a.field_name,a.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:ut(a.field_name,a.new_value)})]})]},a.id)})})]})})})]}),(ae==null?void 0:ae.machine)&&(()=>{const a=ae.machine,o=!!Number(a.is_revoked);return e.jsxs(er,{role:"menu",style:{top:ae.top,right:ae.right},onClick:n=>n.stopPropagation(),children:[!o&&Sa&&e.jsxs(fa,{type:"button",role:"menuitem",onClick:()=>{C(null),ds(a)},children:[e.jsx($s,{size:13}),e.jsx("span",{children:"Mover unidade / setor"})]}),Q&&e.jsxs(fa,{type:"button",role:"menuitem",$danger:!o,$accent:o,disabled:Ot===a.id,onClick:()=>{C(null),us(a)},children:[o?e.jsx(As,{size:13}):e.jsx(za,{size:13}),e.jsx("span",{children:o?"Reativar acesso":"Revogar agente"})]}),o&&Q&&ht&&e.jsxs(fa,{type:"button",role:"menuitem","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>{C(null),y({open:!0,machine:a,busy:!1,error:""})},children:[e.jsx(Cs,{size:13}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})(),I.open&&I.machine&&e.jsx(va,{onClick:()=>!I.busy&&de({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(ja,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",I.machine.hostname]}),e.jsx(ct,{type:"button",onClick:()=>de({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(W,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:I.unitId,onChange:a=>{const o=a.target.value,n=Pe.find(x=>Number(x.id)===Number(o)),u=$e((n==null?void 0:n.sectors)||[],x=>x.name);de(x=>{var f;return{...x,unitId:o,sectorId:String(((f=u[0])==null?void 0:f.id)||"")}})},children:Pe.map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:I.sectorId,onChange:a=>de(o=>({...o,sectorId:a.target.value})),children:$e((aa==null?void 0:aa.sectors)||[],a=>a.name).map(a=>e.jsxs("option",{value:String(a.id),children:[b(a.name)," (",a.code,")"]},a.id))})]}),I.error&&e.jsx("div",{className:"m-err",children:I.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Le,{type:"button",disabled:I.busy,onClick:()=>de({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Le,{type:"button",$primary:!0,disabled:I.busy,onClick:cs,children:I.busy?"Movendo...":"Salvar localização"})]})]})}),l.open&&l.machine&&e.jsx(va,{onClick:()=>!l.busy&&y({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(ja,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",l.machine.hostname,"?"]}),e.jsx(ct,{type:"button",onClick:()=>!l.busy&&y({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(W,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:l.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),l.error&&e.jsx("div",{className:"m-err",children:l.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Le,{type:"button",disabled:l.busy,onClick:()=>y({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(Le,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:l.busy,onClick:ps,children:l.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),!ot&&j.open&&e.jsx(va,{onClick:()=>!j.busy&&A(a=>({...a,open:!1,error:""})),children:e.jsxs(ja,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(ct,{type:"button",onClick:()=>!j.busy&&A(a=>({...a,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(W,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Consolida páginas impressas, trabalhos e falhas por unidade, impressora e usuário no padrão LGPD (A4 pronto para salvar em PDF)."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:j.preset,onChange:a=>A(o=>({...o,preset:a.target.value,error:""})),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),j.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:j.startDate,onChange:a=>A(o=>({...o,startDate:a.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:j.endDate,onChange:a=>A(o=>({...o,endDate:a.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:j.unitId,onChange:a=>A(o=>({...o,unitId:a.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:E!=="ALL"?`Todas do bairro ${E} (${ce.length})`:`Todas as unidades (${Pe.length})`}),(E!=="ALL"?ce:Pe).map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))]})]}),j.error&&e.jsx("div",{className:"m-err",children:j.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Le,{type:"button",disabled:j.busy,onClick:()=>A(a=>({...a,open:!1,error:""})),children:"Cancelar"}),e.jsxs(Le,{type:"button",$primary:!0,disabled:j.busy,onClick:ms,children:[e.jsx(Ta,{size:14}),e.jsx("span",{children:j.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{br as InventoryView};
