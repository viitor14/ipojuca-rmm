import{f as g,r as i,A as K,B as oe,j as e,C as wt,E as He,G as Kt,H as Rt,J as Da,K as Ft,L as Zt,N as Ta,O as ba,P as za,Q as Ee,l as Ma,T as fa,h,U as Jt,V as Xt,X as Oa,Y as Ba,a as It,Z as yt,_ as ht,d as ea,$ as Dt,a0 as ta,a1 as aa,a2 as Ua,a3 as qa,R as Ha,a4 as Wa,a5 as Ga,a6 as sa,a7 as Va,a8 as Ka,a9 as Qa,aa as Ya,ab as Za}from"./index-CKw2jd1q.js";function ae(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ra(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Ja(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Xa(t){var ne,v,he,Pe;const o=(t==null?void 0:t.printing)||{},u=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],$=Number(o.total_pages||0),T=Number(o.total_snmp_pages||0),Ke=u.sort((f,z)=>Math.max(Number(z.snmp_printed_pages||0),Number(z.printed_pages||0))-Math.max(Number(f.snmp_printed_pages||0),Number(f.printed_pages||0))).map(f=>{const z=Number(f.printed_pages||0),C=Number(f.snmp_printed_pages||0),xe=T>0?T:$,Ye=T>0?C:z,M=xe>0?(Ye/xe*100).toFixed(1):"0.0";return`<tr>
        <td><strong>${ae(g(f.name||"—"))}</strong></td>
        <td>${ae(g(f.neighborhood||"Ipojuca"))}</td>
        <td class="num">${Number(f.total_network_devices||0)}</td>
        <td class="num">${M}%</td>
        <td class="num">${z.toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${C.toLocaleString("pt-BR")}</strong></td>
      </tr>`}).join(""),Qe=(o.by_printer||[]).map(f=>`<tr>
        <td><strong>${ae(g(f.name||"—"))}</strong></td>
        <td>${ae(g(f.unit_name||"—"))}</td>
        <td>${ae(f.address||"—")}</td>
        <td class="num">${f.min_toner_pct!==null&&f.min_toner_pct!==void 0?`${f.min_toner_pct}%`:"—"}</td>
        <td class="num">${Number(f.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(f.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(f.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
        <td class="num">${f.lifetime_pages!==null&&f.lifetime_pages!==void 0?Number(f.lifetime_pages).toLocaleString("pt-BR"):"—"}</td>
      </tr>`).join(""),me=(o.by_user||[]).map(f=>`<tr>
        <td><strong>${ae(f.user_name||"—")}</strong></td>
        <td>${ae((f.machines||[]).join(", ")||"—")}</td>
        <td class="num">${Number(f.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(f.errors_count||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(f.pages_total||0).toLocaleString("pt-BR")}</strong></td>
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
      <div class="subtitle">Escopo: ${ae(g(((ne=t==null?void 0:t.filters)==null?void 0:ne.scope_label)||"Rede completa"))} · Período: ${ae(((v=t==null?void 0:t.period)==null?void 0:v.label)||"")} (${ra((he=t==null?void 0:t.period)==null?void 0:he.start_iso)} a ${ra((Pe=t==null?void 0:t.period)==null?void 0:Pe.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${ae((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Em: ${Ja(t==null?void 0:t.generated_at)}</div>
    </div>
  </header>

  <section class="block">
    <h2>Resumo de Volume Impresso no Período</h2>
    <div class="kpi-row">
      <div class="kpi"><span>Auditado (Agentes)</span><strong>${$.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${T.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(o.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Usuários Auditados</span><strong>${Number(o.unique_users||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Falhas de Impressão</span><strong>${Number(o.total_errors||0).toLocaleString("pt-BR")}</strong></div>
    </div>
    <div style="font-size:9.5px;color:#526058;background:#F6F9F7;border:1px solid #DCE5DF;border-radius:6px;padding:6px 9px;">
      <strong>Como ler:</strong> <em>Real (SNMP)</em> mede a diferença do contador físico da impressora no período (inclui xerox/cópias e estações ainda sem agente); <em>Auditado (Agentes)</em> soma as impressões rastreadas por usuário nos PCs com Pulso RMM (Event ID 307).
    </div>
  </section>

  <section class="block">
    <h2>1. Quantidade de Impressões por Unidade (${u.length})</h2>
    <table>
      <thead><tr><th>Unidade</th><th>Bairro</th><th class="num">Ativos</th><th class="num">% Total</th><th class="num">Agentes</th><th class="num">Real (SNMP)</th></tr></thead>
      <tbody>${Ke||'<tr><td colspan="6">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(o.by_printer||[]).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trab.</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th><th class="num">Contador Vida</th></tr></thead>
      <tbody>${Qe||'<tr><td colspan="8">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(o.by_user||[]).length})</h2>
    <table>
      <thead><tr><th>Usuário</th><th>Estações Utilizadas</th><th class="num">Trabalhos</th><th class="num">Falhas</th><th class="num">Páginas</th></tr></thead>
      <tbody>${me||'<tr><td colspan="5">Nenhuma impressão por usuário auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos/conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`}const es=h.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ts=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,mt=h.div`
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
`,as=h.div`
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
`,D=h.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:o})=>t?o.colors.brandPrimary:o.colors.borderStrong};
  background: ${({$primary:t,theme:o})=>t?o.colors.brandPrimary:o.colors.bgSurface};
  color: ${({$primary:t,theme:o})=>t?"#FFFFFF":o.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:o})=>t?o.colors.brandPrimaryHover:o.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,oa=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,na=h.table`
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
`,ss=h.div`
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
`,ia=h.span`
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
`,rs=h.div`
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
`,la=h.div`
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
`,Tt=h.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,zt=h.div`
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
`,Mt=h.div`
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
`,We=h.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,da={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function os({token:t,units:o=[],currentUser:u,networkSyncNonce:$=0,latestDiscoveryEvent:T=null,onOpenUnitInMap:Ke,onOpenMachineInMap:Qe}){var Ue,ke,ft,dt,ct;const[me,ne]=i.useState([]),[v,he]=i.useState(null),[Pe,f]=i.useState({}),[z,C]=i.useState(!0),[xe,Ye]=i.useState(""),[M,Ze]=i.useState("ALL"),[ge,P]=i.useState("ALL"),[Q,Re]=i.useState("ALL"),[Je,L]=i.useState(null),[Fe,y]=i.useState(null),[ie,H]=i.useState(!1),[R,O]=i.useState(null),[p,S]=i.useState(da),[Xe,Ne]=i.useState(!1),[et,J]=i.useState(""),[Ie,X]=i.useState(!1),[le,be]=i.useState(""),[De,tt]=i.useState("AUTO"),[at,Te]=i.useState(""),[xt,Se]=i.useState(!1),[gt,we]=i.useState(!1),[st,rt]=i.useState([]),[E,$t]=i.useState(null),[ze,ee]=i.useState(null),[Ct,de]=i.useState(!1),[Me,ot]=i.useState(""),[B,fe]=i.useState(null),[F,$e]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[nt,Ce]=i.useState(!1),[Oe,Y]=i.useState(null),Le=(u==null?void 0:u.role)==="TECH_N1"||(u==null?void 0:u.role)==="ADMIN_N2",Ae=(u==null?void 0:u.role)==="ADMIN_N2",te=i.useCallback(async()=>{if(t)try{const s=await K.getNetworkDevices(t);ne(s.devices||[]),he(s.summary||null),f(s.unit_probes||{})}catch(s){y({err:!0,text:s.message||"Erro ao carregar ativos de rede."})}finally{C(!1)}},[t]);i.useEffect(()=>{te()},[te,$]),i.useEffect(()=>{!T||!Ie||Number(T.unit_id)===Number(le)&&(rt(T.discovered||[]),we(!1),ee({err:!1,text:`Varredura concluída pela sonda ${T.probe_hostname}: ${(T.discovered||[]).length} ativo(s) encontrado(s).`}))},[T,Ie,le]);const Z=i.useMemo(()=>oe(o,s=>s.name),[o]),Lt=i.useMemo(()=>{const s=Z.find(l=>Number(l.id)===Number(p.unit_id));return oe((s==null?void 0:s.sectors)||[],l=>l.name)},[Z,p.unit_id]),bt=i.useMemo(()=>{const s=xe.trim().toLowerCase();return me.filter(l=>{if(M!=="ALL"&&Number(l.unit_id)!==Number(M)||ge!=="ALL"&&l.device_type!==ge)return!1;if(Q!=="ALL"){if(Q==="ATTENTION"){if(l.health_status!=="WARNING"&&l.health_status!=="CRITICAL")return!1}else if(l.health_status!==Q)return!1}return s?String(l.name||"").toLowerCase().includes(s)||String(l.ip_address||"").toLowerCase().includes(s)||String(l.hostname||"").toLowerCase().includes(s)||String(l.mac_address||"").toLowerCase().includes(s)||String(l.vendor||"").toLowerCase().includes(s)||String(l.model||"").toLowerCase().includes(s)||String(l.unit_name||"").toLowerCase().includes(s)||String(l.sector_name||"").toLowerCase().includes(s):!0})},[me,xe,M,ge,Q]),ve=(s=null)=>{var b;const l=(s==null?void 0:s.unit_id)||(M!=="ALL"?Number(M):((b=o[0])==null?void 0:b.id)||"");O(null),J(""),S({...da,unit_id:String(l),sector_id:"",name:(s==null?void 0:s.name)||"",device_type:(s==null?void 0:s.device_type)||"PRINTER",ip_address:(s==null?void 0:s.ip_address)||"",hostname:(s==null?void 0:s.hostname)||"",vendor:(s==null?void 0:s.vendor)||"",model:(s==null?void 0:s.model)||"",mac_address:(s==null?void 0:s.mac_address)||"",snmp_community:"public"}),H(!0)},Be=s=>{O(s),J(""),S({unit_id:String(s.unit_id),sector_id:s.sector_id?String(s.sector_id):"",name:s.name||"",device_type:s.device_type||"PRINTER",ip_address:s.ip_address||"",hostname:s.hostname||"",vendor:s.vendor||"",model:s.model||"",mac_address:s.mac_address||"",check_mode:s.check_mode||"AUTO",snmp_enabled:!!s.snmp_enabled,snmp_version:s.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(s.poll_interval_sec||60),toner_warn_pct:Number(s.toner_warn_pct??15),toner_crit_pct:Number(s.toner_crit_pct??5),sync_approved_printer:!!s.sync_approved_printer}),H(!0)},it=async s=>{s.preventDefault();const l=p.ip_address.trim(),b=p.hostname.trim();if(!l&&!b){J("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}Ne(!0),J("");try{const j={unit_id:Number(p.unit_id),sector_id:p.sector_id?Number(p.sector_id):null,name:p.name.trim(),device_type:p.device_type,ip_address:l||null,hostname:b||null,vendor:p.vendor.trim()||null,model:p.model.trim()||null,mac_address:p.mac_address.trim()||null,check_mode:p.check_mode,snmp_enabled:p.snmp_enabled,snmp_version:p.snmp_version,poll_interval_sec:Number(p.poll_interval_sec||60),toner_warn_pct:Number(p.toner_warn_pct||15),toner_crit_pct:Number(p.toner_crit_pct||5),sync_approved_printer:p.sync_approved_printer};p.snmp_community.trim()&&(j.snmp_community=p.snmp_community.trim()),R?(await K.updateNetworkDevice(t,R.id,j),y({err:!1,text:`Ativo "${j.name}" atualizado com sucesso.`})):(await K.createNetworkDevice(t,j),y({err:!1,text:`Ativo "${j.name}" cadastrado e agendado para 1ª sondagem imediata.`})),H(!1),await te()}catch(j){J(j.message||"Falha ao salvar ativo de rede.")}finally{Ne(!1)}},A=i.useCallback(async s=>{if(s){Se(!0);try{const l=await K.getDiscoveredNetworkDevices(t,s);rt(l.discovered||[]),$t(l.probe||null)}catch(l){ee({err:!0,text:l.message})}finally{Se(!1)}}},[t]),W=()=>{var l;const s=String(M!=="ALL"?M:((l=o[0])==null?void 0:l.id)||"");be(s),tt("AUTO"),Te(""),ee(null),we(!1),X(!0),s&&A(s)},At=async()=>{var s,l;if(le){we(!0),ee(null);try{const b=await K.triggerUnitNetworkDiscovery(t,le,{subnet_cidr:at.trim()||null,probe_machine_id:De!=="AUTO"?Number(De):null});ee({err:!1,text:`Descoberta enviada para a sonda ${((s=b.probe_machine)==null?void 0:s.hostname)||""} (${((l=b.probe_machine)==null?void 0:l.ip_address)||"LAN"}). Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(b){we(!1),ee({err:!0,text:b.message})}}},lt=i.useCallback(async s=>{var l,b,j;if(s){Y(null);try{const k=await K.getUnitProbeSettings(t,s);fe(k),$e({probe_mode:((l=k.settings)==null?void 0:l.probe_mode)||"AUTO",preferred_machine_id:(b=k.settings)!=null&&b.preferred_machine_id?String(k.settings.preferred_machine_id):"",subnet_cidr:((j=k.settings)==null?void 0:j.subnet_cidr)||"",default_snmp_community:""})}catch(k){Y({err:!0,text:k.message})}}},[t]),U=()=>{var l;const s=String(M!=="ALL"?M:((l=o[0])==null?void 0:l.id)||"");ot(s),de(!0),s&&lt(s)},ce=async s=>{if(s.preventDefault(),!!Me){Ce(!0),Y(null);try{const l={probe_mode:F.probe_mode,preferred_machine_id:F.preferred_machine_id?Number(F.preferred_machine_id):null,subnet_cidr:F.subnet_cidr.trim()||null};F.default_snmp_community.trim()&&(l.default_snmp_community=F.default_snmp_community.trim());const b=await K.updateUnitProbeSettings(t,Me,l);fe(b),Y({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await te()}catch(l){Y({err:!0,text:l.message})}finally{Ce(!1)}}},I=async(s,l)=>{var b;s.stopPropagation();try{const j=await K.probeNetworkDeviceNow(t,l);y({err:!1,text:`Sondagem imediata agendada na sonda ${((b=j.probe_machine)==null?void 0:b.hostname)||"da unidade"}.`})}catch(j){y({err:!0,text:j.message})}},q=s=>{const l=s.metrics||{};if(s.device_type==="PRINTER"){const b=Number(s.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[s.queue_count," na fila"]}):null,j=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[l.page_count?`${Number(l.page_count).toLocaleString("pt-BR")} págs`:"",l.page_count&&Number(s.pages_today||0)>0?" · ":"",Number(s.pages_today||0)>0?`${s.pages_today} hoje`:"",b]});if(l.min_toner_pct!==null&&l.min_toner_pct!==void 0){const k=Number(l.min_toner_pct),G=k<=Number(s.toner_crit_pct??5)?"#C81E1E":k<=Number(s.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(rs,{$color:G,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${k}%`}})}),e.jsxs("span",{className:"txt",children:[k,"%"]})]}),j]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:l.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(s.pages_today||0)>0||Number(s.queue_count||0)>0)&&j]})}return s.device_type==="SWITCH"||s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?l.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[l.ports_up??0,"/",l.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):s.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:l.on_battery?"#C81E1E":"#166534"},children:l.on_battery?"Em bateria":"Rede elétrica"}),l.battery_pct!==null&&l.battery_pct!==void 0?` · ${l.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(l.open_ports)&&l.open_ports.length>0?`Portas ${l.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(es,{"data-network-devices-view":"true",children:[e.jsxs(ts,{children:[e.jsxs(mt,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(v==null?void 0:v.total)??me.length}),e.jsxs("span",{className:"k-sub",children:[((Ue=v==null?void 0:v.by_type)==null?void 0:Ue.PRINTER)||0," imp · ",(((ke=v==null?void 0:v.by_type)==null?void 0:ke.SWITCH)||0)+(((ft=v==null?void 0:v.by_type)==null?void 0:ft.ROUTER)||0)," rede · ",((dt=v==null?void 0:v.by_type)==null?void 0:dt.UPS)||0," nobreak"]})]}),e.jsxs(mt,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(v==null?void 0:v.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(mt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((v==null?void 0:v.warning)??0)+((v==null?void 0:v.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(v==null?void 0:v.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(mt,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(v==null?void 0:v.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(mt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(v==null?void 0:v.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",o.length," unidade(s)"]})]})]}),Fe&&e.jsx(We,{$err:Fe.err,children:Fe.text}),e.jsxs(as,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(wt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:xe,onChange:s=>Ye(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:M,onChange:s=>Ze(s.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Z.length,")"]}),Z.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:ge,onChange:s=>P(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),oe(Object.entries(He),([,s])=>s.label).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:Q,onChange:s=>Re(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(D,{type:"button",onClick:te,title:"Atualizar lista",children:[e.jsx(Kt,{size:14})," Atualizar"]}),Le&&e.jsxs(D,{type:"button",onClick:W,"data-netdev-action":"discover",children:[e.jsx(Rt,{size:14})," Descobrir na LAN"]}),Ae&&e.jsxs(D,{type:"button",onClick:U,"data-netdev-action":"probes",children:[e.jsx(Da,{size:14})," Sondas"]}),Le&&e.jsxs(D,{type:"button",$primary:!0,onClick:()=>ve(),"data-netdev-action":"create",children:[e.jsx(Ft,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(oa,{children:z?e.jsx(la,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):bt.length===0?e.jsxs(la,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),Le&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(D,{type:"button",onClick:W,children:[e.jsx(Rt,{size:14})," Descobrir na LAN"]}),e.jsxs(D,{type:"button",$primary:!0,onClick:()=>ve(),children:[e.jsx(Ft,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(na,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:bt.map(s=>{const l=He[s.device_type]||He.OTHER,b=s.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Zt[s.health_status]||Zt.UNKNOWN,j=Pe[s.unit_id];return e.jsxs("tr",{onClick:()=>L(s.id),"data-netdev-row":s.id,children:[e.jsx("td",{children:e.jsxs(ss,{$tint:l.color,children:[e.jsx("span",{className:"ico-box",children:Ta(s.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:s.name}),e.jsxs("div",{className:"meta",children:[l.short,s.vendor||s.model?` · ${[s.vendor,s.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:s.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:s.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(ba,{size:11})," ",s.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:s.ip_address||s.hostname||"Aguardando DHCP"}),s.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:s.hostname&&s.ip_address?`${s.hostname}${s.mac_address?` · ${s.mac_address}`:""}`:s.mac_address||(s.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:q(s)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:s.latency_ms!==null&&s.latency_ms!==void 0?`${s.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:j!=null&&j.elected_machine?`Sonda: ${j.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(ia,{$bg:b.bg,$fg:b.fg,$dot:b.dot,children:[e.jsx("span",{className:"dot"}),b.label]})}),e.jsx("td",{style:{textAlign:"right"},children:Le&&e.jsxs(D,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:k=>I(k,s.id),children:[e.jsx(Kt,{size:12})," Testar"]})})]},s.id)})})]})}),Je&&e.jsx(za,{token:t,deviceId:Je,currentUser:u,syncNonce:$,onClose:()=>L(null),onEditDevice:s=>{L(null),Be(s)},onDeletedDevice:()=>{L(null),te()},onUpdatedDevice:()=>te(),onOpenUnitInMap:Ke,onOpenProbeMachine:Qe}),ie&&e.jsx(Tt,{onClick:()=>H(!1),children:e.jsxs(zt,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:R?`Editar ativo: ${R.name}`:"Cadastrar ativo de rede"}),e.jsx(D,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>H(!1),children:e.jsx(Ee,{size:14})})]}),e.jsxs("form",{onSubmit:it,children:[e.jsxs("div",{className:"m-body",children:[et&&e.jsx(We,{$err:!0,children:et}),e.jsxs(Mt,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:p.unit_id,onChange:s=>S({...p,unit_id:s.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),Z.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:p.sector_id,onChange:s=>S({...p,sector_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),Lt.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:p.device_type,onChange:s=>S({...p,device_type:s.target.value}),children:oe(Object.entries(He),([,s])=>s.label).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:p.name,onChange:s=>S({...p,name:s.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:p.hostname,onChange:s=>S({...p,hostname:s.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",p.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!p.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:p.ip_address,onChange:s=>S({...p,ip_address:s.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:p.check_mode,onChange:s=>S({...p,check_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:p.mac_address,onChange:s=>S({...p,mac_address:s.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:p.vendor,onChange:s=>S({...p,vendor:s.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:p.model,onChange:s=>S({...p,model:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:R?"(deixe vazio para manter atual)":"public",value:p.snmp_community,onChange:s=>S({...p,snmp_community:s.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:p.poll_interval_sec,onChange:s=>S({...p,poll_interval_sec:s.target.value})})]}),p.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:p.toner_warn_pct,onChange:s=>S({...p,toner_warn_pct:s.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:p.toner_crit_pct,onChange:s=>S({...p,toner_crit_pct:s.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:p.sync_approved_printer,onChange:s=>S({...p,sync_approved_printer:s.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(D,{type:"button",onClick:()=>H(!1),children:"Cancelar"}),e.jsx(D,{type:"submit",$primary:!0,disabled:Xe,children:Xe?"Salvando...":R?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),Ie&&e.jsx(Tt,{onClick:()=>X(!1),children:e.jsxs(zt,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(D,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>X(!1),children:e.jsx(Ee,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Mt,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:le,onChange:s=>{be(s.target.value),tt("AUTO"),A(s.target.value)},children:Z.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Computador Sonda (Sub-rede)",e.jsxs("select",{value:De,onChange:s=>tt(s.target.value),children:[e.jsxs("option",{value:"AUTO",children:["Automático (",E!=null&&E.elected_machine?`${E.elected_machine.hostname} · ${E.elected_machine.ip_address||"LAN"}`:"Sonda eleita",")"]}),oe(((E==null?void 0:E.candidates)||[]).filter(s=>String(s.health_status||"").toUpperCase()!=="OFFLINE"),s=>s.hostname).map(s=>{const l=String(s.ip_address||"").trim().split("."),b=l.length===4?` · sub-rede ${l[0]}.${l[1]}.${l[2]}.0/24`:"";return e.jsxs("option",{value:String(s.id),children:[s.hostname," (",s.ip_address||"sem IP",b,")"]},s.id)})]})]}),e.jsxs("label",{className:"full",children:["Sub-rede /24 (opcional — vazio usa a rede da sonda escolhida)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:at,onChange:s=>Te(s.target.value)})]})]}),e.jsx("p",{style:{margin:"0",fontSize:"0.74rem",color:"#64748B",lineHeight:1.4},children:"No monitoramento contínuo após cadastrar o equipamento, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline quando há múltiplas redes na unidade."}),E&&e.jsx(We,{$err:!E.elected_machine,children:E.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",E.elected_machine.hostname," (",E.elected_machine.ip_address," · v",E.elected_machine.agent_version,")",!E.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Ma,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),ze&&e.jsx(We,{$err:ze.err,children:ze.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:xt?"Carregando resultados...":`${st.length} equipamento(s) descoberto(s)`}),e.jsxs(D,{type:"button",$primary:!0,disabled:gt||!(E!=null&&E.elected_machine),onClick:At,children:[e.jsx(Rt,{size:14})," ",gt?"Varrendo LAN...":"Iniciar varredura"]})]}),st.length>0&&e.jsx(oa,{children:e.jsxs(na,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:st.map(s=>{const l=He[s.suggested_type]||He.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[s.ip_address,s.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:s.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:l.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.vendor,s.model||s.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(s.open_ports||[]).join(", ")||"—",s.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:s.already_monitored?e.jsxs(ia,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(fa,{size:11})," Monitorado"]}):e.jsxs(D,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{X(!1);const b=String(s.hostname_hint||"").trim(),j=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(b)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(b)?b:"";ve({unit_id:Number(le),device_type:s.suggested_type,ip_address:s.ip_address,hostname:j,mac_address:s.mac_address||"",vendor:s.vendor||"",model:s.model||"",name:s.hostname_hint||`${l.short} ${s.vendor||s.ip_address}`.trim()})},children:[e.jsx(Ft,{size:12})," Monitorar"]})})]},s.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(D,{type:"button",onClick:()=>X(!1),children:"Fechar"})})]})}),Ct&&e.jsx(Tt,{onClick:()=>de(!1),children:e.jsxs(zt,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(D,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>de(!1),children:e.jsx(Ee,{size:14})})]}),e.jsxs("form",{onSubmit:ce,children:[e.jsxs("div",{className:"m-body",children:[Oe&&e.jsx(We,{$err:Oe.err,children:Oe.text}),e.jsxs(Mt,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:Me,onChange:s=>{ot(s.target.value),lt(s.target.value)},children:Z.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:F.probe_mode,onChange:s=>$e({...F,probe_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:F.preferred_machine_id,onChange:s=>$e({...F,preferred_machine_id:s.target.value}),disabled:F.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),oe((B==null?void 0:B.candidates)||[],s=>s.hostname).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",s.ip_address," · ",s.health_status,")"]},s.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:F.subnet_cidr,onChange:s=>$e({...F,subnet_cidr:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(ct=B==null?void 0:B.settings)!=null&&ct.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:F.default_snmp_community,onChange:s=>$e({...F,default_snmp_community:s.target.value})})]})]}),B&&e.jsx(We,{$err:!B.elected_machine,children:B.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",B.elected_machine.hostname," (",B.elected_machine.ip_address,") · ",B.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(D,{type:"button",onClick:()=>de(!1),children:"Fechar"}),e.jsx(D,{type:"submit",$primary:!0,disabled:nt,children:nt?"Salvando...":"Salvar configuração"})]})]})]})})]})}const ns=h.div`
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
`,is=h.div`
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
`,se=h.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:o})=>t?o.colors.brandPrimary:o.colors.borderStrong};
  background: ${({$primary:t,theme:o})=>t?o.colors.brandPrimary:o.colors.bgSurface};
  color: ${({$primary:t,theme:o})=>t?"#FFFFFF":o.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:o})=>t?o.colors.brandPrimaryHover:o.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,va=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ue=h.div`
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
`,ls=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,ca=h.div`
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
`,pa=h.div`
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
`,Ot=h.button`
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
`,ua=h.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,ma=h.button`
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
    background: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$active:t,theme:o})=>t?"#E7F2EC":o.colors.bgSurfaceSubtle};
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
`,ds=h.div`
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
`,cs=h(va)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ps=h.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$open:t,theme:o})=>t?o.colors.brandPrimary:o.colors.borderStrong};
  background: ${({$open:t})=>t?"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$open:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textPrimary};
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
`,us=h.div`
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
`,ha=h.div`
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
`,Nt=h.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:o})=>t?o.colors.textPrimary:o.colors.textSecondary};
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
    background: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:"transparent"};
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
    color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  }
`,Bt=h.div`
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
`,ms=h.button`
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
`,hs=h.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,xs=h.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:o})=>t?o?"rgba(185, 28, 28, 0.45)":"rgba(45, 106, 79, 0.45)":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$warn:o})=>t?o?"rgba(185, 28, 28, 0.1)":"rgba(45, 106, 79, 0.1)":"#FFFFFF"};
  color: ${({$active:t,$warn:o,theme:u})=>t?o?"#B91C1C":u.colors.brandPrimary:u.colors.textSecondary};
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
`,gs=h.button`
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
`,Ut=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,qt=h.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,Ht=h.table`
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
`,re=h.span`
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
`,bs=h.button`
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
`,fs=h.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,_e=h.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:o,theme:u})=>t?u.colors.status.CRITICAL:o?u.colors.brandPrimary:u.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:t,theme:o})=>t?"rgba(200, 30, 30, 0.08)":o.colors.bgSurfaceHover};
    border-color: ${({$danger:t,theme:o})=>t?"rgba(200, 30, 30, 0.32)":o.colors.borderStrong};
    color: ${({$danger:t,theme:o})=>t?o.colors.status.CRITICAL:o.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,Ge=h.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Wt=h.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Gt=h.div`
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
`,xa=h.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$warn:o,theme:u})=>t?o?"rgba(180, 83, 9, 0.45)":u.colors.brandPrimary:u.colors.borderSubtle};
  background: ${({$active:t,$warn:o})=>t?o?"rgba(180, 83, 9, 0.11)":"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$active:t,$warn:o,theme:u})=>t?o?"#B45309":u.colors.brandPrimary:u.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({$warn:t,theme:o})=>t?"#B45309":o.colors.brandPrimary};
    color: ${({$warn:t,theme:o})=>t?"#B45309":o.colors.brandPrimary};
  }
`;function vs(t,o){if(!o||o==="ALL")return!0;const u=ht(t);if(o==="UNKNOWN")return u<=0;const $=Number(o);return!Number.isFinite($)||$<=0?!0:u===$}function js(t,o){if(!o||o==="ALL")return!0;const u=String((t==null?void 0:t.disk_type)||"").toLowerCase();return o==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(u):o==="NVME"?u.includes("nvme"):o==="SSD"?u.includes("ssd")||u.includes("nvme"):!0}function _s(t,o){if(!o||o==="ALL")return!0;const u=String((t==null?void 0:t.os_version)||"").toLowerCase();return o==="WIN11"?/windows\s*11/.test(u):o==="WIN10"?/windows\s*10/.test(u):o==="SERVER"?/server/.test(u):o==="OTHER"?!/windows\s*11/.test(u)&&!/windows\s*10/.test(u)&&!/server/.test(u):!0}const ye={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},ga={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",disk_total_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},ys=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function St(t,o){if(o==null||o==="")return"—";const u=String(t||"").toLowerCase();if(u==="ram_total_mb"){const $=Number(o);if(Number.isFinite($)&&$>0){const T=ht({ram_total_mb:$});return T?`${T} GB (${$} MB)`:`${$} MB`}}if(u==="ram_total_gb"||u==="disk_total_gb"){const $=Number(o);if(Number.isFinite($)&&$>0)return`${$} GB`}return String(o)}function Ns(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function Ve(t){let o=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function Vt(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function ws({token:t,units:o=[],allMachines:u=[],networkDevices:$=[],networkSyncNonce:T=0,softwareSyncNonce:Ke=0,hardwareSyncNonce:Qe=0,initialTab:me=null,onConsumeInitialTab:ne=null,unseenHardwareCount:v=0,onMarkHardwareChangesSeen:he=null,latestDiscoveryEvent:Pe=null,currentUser:f,latestAgentVersion:z="2.10.0-native-exe",onOpenMachineInMap:C,onOpenUnitInMap:xe,onUpdateLocation:Ye,onRevokeMachine:M,onDeleteMachine:Ze,onRefreshFleet:ge}){const[P,Q]=i.useState("EQUIPMENT"),[Re,Je]=i.useState(""),[L,Fe]=i.useState("ALL"),[y,ie]=i.useState("ALL"),[H,R]=i.useState("ALL"),[O,p]=i.useState("ALL"),[S,Xe]=i.useState("ALL"),[Ne,et]=i.useState("ALL"),[J,Ie]=i.useState("ALL"),[X,le]=i.useState("ALL"),[be,De]=i.useState("ALL"),[tt,at]=i.useState(""),[Te,xt]=i.useState([]),[Se,gt]=i.useState("HARDWARE"),[we,st]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[rt,E]=i.useState(0),[$t,ze]=i.useState(!1),[ee,Ct]=i.useState(""),[de,Me]=i.useState([]),[ot,B]=i.useState([]),[fe,F]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[$e,nt]=i.useState(!1),[Ce,Oe]=i.useState(""),[Y,Le]=i.useState("ALL"),[Ae,te]=i.useState("ALL"),[Z,Lt]=i.useState("ALPHA"),[bt,ve]=i.useState(null),[Be,it]=i.useState("INSTALLED"),[A,W]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[At,lt]=i.useState(null),[U,ce]=i.useState({open:!1,machine:null,busy:!1,error:""}),[I,q]=i.useState({open:!1,preset:"30D",startDate:"",endDate:"",unitId:"ALL",busy:!1,error:""}),Ue=(f==null?void 0:f.role)==="ADMIN_N2",ke=(f==null?void 0:f.role)==="DEMO",ft=Ue||(f==null?void 0:f.role)==="TECH_N1",dt=async()=>{if(t){ze(!0);try{const a=await K.getInventoryChanges(t,{category:Se,limit:200});xt(a.changes||[]),a.counts&&st(r=>({...r,...a.counts})),typeof a.latest_hardware_change_id=="number"&&E(a.latest_hardware_change_id)}catch{xt([])}finally{ze(!1)}}};i.useEffect(()=>{dt()},[t,Se,Qe]),i.useEffect(()=>{me==="CHANGES"&&(Q("CHANGES"),ne==null||ne())},[me,ne]),i.useEffect(()=>{P==="CHANGES"&&he&&he(rt)},[P,rt,he]);const ct=async()=>{if(t){nt(!0);try{const a=await K.getFleetSoftware(t,{unitId:Y!=="ALL"?Y:null,scope:Ae!=="ALL"?Ae:null});Me(Array.isArray(a==null?void 0:a.catalog)?a.catalog:[]),B(Array.isArray(a==null?void 0:a.inventoried_machines_list)?a.inventoried_machines_list:[]),a!=null&&a.summary&&F(a.summary)}catch{Me([]),B([])}finally{nt(!1)}}};i.useEffect(()=>{ct()},[t,Y,Ae,Ke]);const s=i.useMemo(()=>{const a=Ce.trim().toLowerCase();return[...a?de.filter(n=>{const d=(n.versions||[]).join(" "),m=(n.machines||[]).map(w=>w.hostname).join(" ");return`${n.software_name||""} ${n.publisher||""} ${d} ${m}`.toLowerCase().includes(a)}):de].sort((n,d)=>{if(Z==="COUNT"){const m=Number(d.machine_count||0)-Number(n.machine_count||0);if(m!==0)return m}return g(n.software_name||"").localeCompare(g(d.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[de,Ce,Z]),l=i.useMemo(()=>{const a=new Map;for(const r of o){const n=Jt(r),d=a.get(n)||{key:n,label:Za(n),count:0};d.count+=1,a.set(n,d)}return[...a.values()].sort((r,n)=>r.key===Xt?1:n.key===Xt?-1:Oa(r.label,n.label))},[o]),b=i.useMemo(()=>oe(o,a=>a.name),[o]),j=i.useMemo(()=>L==="ALL"?b:b.filter(a=>Jt(a)===L),[b,L]),k=i.useMemo(()=>new Set(j.map(a=>Number(a.id))),[j]),G=i.useMemo(()=>u.filter(a=>!Number(a.is_revoked)),[u]),pt=i.useMemo(()=>u.filter(a=>Number(a.is_revoked)),[u]),kt=i.useMemo(()=>{const a=new Map;for(const r of j)a.set(Number(r.id),{id:Number(r.id),name:g(r.name),code:r.code||"",neighborhood:Ba(r),total:0,normal:0,warning:0,critical:0,offline:0});for(const r of G){const n=Number(r.unit_id);if(L!=="ALL"&&!k.has(n))continue;a.has(n)||a.set(n,{id:n,name:g(r.unit_name||`Unidade #${n}`),code:"",neighborhood:g(r.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const d=a.get(n);d.total+=1,r.health_status==="CRITICAL"?d.critical+=1:r.health_status==="WARNING"?d.warning+=1:r.health_status==="OFFLINE"?d.offline+=1:d.normal+=1}return Array.from(a.values()).sort((r,n)=>n.total-r.total||r.name.localeCompare(n.name))},[j,G,L,k]),vt=i.useMemo(()=>{const a=new Map,r=y==="ALL"?j:j.filter(n=>Number(n.id)===Number(y));for(const n of r)for(const d of n.sectors||[])a.set(Number(d.id),{id:Number(d.id),unitId:Number(n.id),unitName:g(n.name),name:g(d.name),code:d.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const n of G){if(L!=="ALL"&&!k.has(Number(n.unit_id))||y!=="ALL"&&Number(n.unit_id)!==Number(y))continue;const d=Number(n.sector_id);a.has(d)||a.set(d,{id:d,unitId:Number(n.unit_id),unitName:g(n.unit_name||""),name:g(n.sector_name||`Setor #${d}`),code:n.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const m=a.get(d);m.total+=1,n.health_status==="CRITICAL"?m.critical+=1:n.health_status==="WARNING"?m.warning+=1:n.health_status==="OFFLINE"?m.offline+=1:m.normal+=1}return Array.from(a.values()).sort((n,d)=>d.total-n.total||n.name.localeCompare(d.name))},[j,G,y,L,k]),jt=Math.max(1,...kt.map(a=>a.total)),_t=Math.max(1,...vt.map(a=>a.total)),V=i.useMemo(()=>{let a=0,r=0,n=0,d=0,m=0,_=0;for(const w of G){const c=It(w);c==="LAPTOP"?_+=1:c==="DESKTOP"&&(m+=1),w.health_status==="OFFLINE"?n+=1:(a+=1,(w.health_status==="WARNING"||w.health_status==="CRITICAL")&&(r+=1)),w.agent_version&&yt(w.agent_version,z)&&(d+=1)}return{total:G.length,online:a,attention:r,offline:n,outdated:d,desktops:m,laptops:_}},[G,z]),ja=i.useMemo(()=>{const a=y==="ALL"?j.flatMap(r=>(r.sectors||[]).map(n=>({...n,unitName:g(r.name)}))):(()=>{const r=j.find(n=>Number(n.id)===Number(y));return((r==null?void 0:r.sectors)||[]).map(n=>({...n,unitName:g(r.name)}))})();return oe(a,r=>`${r.name||""} ${r.unitName||""}`)},[j,y]),{availableRamOptions:_a,hasUnknownRam:ya}=i.useMemo(()=>{const a=O==="REVOKED"?pt:G,r=new Map;let n=!1;for(const m of a){const _=ht(m);_>0?r.set(_,(r.get(_)||0)+1):n=!0}return{availableRamOptions:Array.from(r.entries()).sort((m,_)=>m[0]-_[0]).map(([m,_])=>({gb:m,count:_})),hasUnknownRam:n}},[G,pt,O]),Na=i.useMemo(()=>G.filter(a=>ea(a).isOffline24h).length,[G]),qe=i.useMemo(()=>{const a=Re.trim().toLowerCase();return u.filter(r=>{if(L!=="ALL"&&!k.has(Number(r.unit_id))||y!=="ALL"&&Number(r.unit_id)!==Number(y)||H!=="ALL"&&Number(r.sector_id)!==Number(H))return!1;if(O==="REVOKED"){if(!Number(r.is_revoked))return!1}else{if(Number(r.is_revoked))return!1;if(O==="ONLINE"){if(r.health_status==="OFFLINE")return!1}else if(O==="OFFLINE_24H"){if(!ea(r).isOffline24h)return!1}else if(O!=="ALL"&&r.health_status!==O)return!1}if(S!=="ALL"&&It(r)!==S||!vs(r,Ne)||!js(r,J)||!_s(r,X))return!1;if(be==="OUTDATED"){if(!yt(r.agent_version,z))return!1}else if(be==="CURRENT"&&yt(r.agent_version,z))return!1;return!(a&&![r.hostname,r.logged_user,r.logged_user_display,Dt(r),r.ip_address,r.mac_address,r.serial_number,r.cpu_model,r.model,r.hardware_model,r.disk_type,r.os_version,r.unit_name,r.unit_neighborhood,r.sector_name,r.sector_code].map(d=>g(String(d||"")).toLowerCase()).join(" ").includes(a))})},[u,L,k,y,H,O,S,Ne,J,X,be,Re,z]),Qt=i.useMemo(()=>{const a=ee.trim().toLowerCase();return a?Te.filter(r=>[r.hostname,r.unit_name,r.sector_name,r.field_name,ga[r.field_name],r.category_label,r.old_value,r.new_value,St(r.field_name,r.old_value),St(r.field_name,r.new_value)].map(n=>g(String(n||"")).toLowerCase()).join(" ").includes(a)):Te},[Te,ee]),Sa=L!=="ALL"||y!=="ALL"||H!=="ALL"||O!=="ALL"||S!=="ALL"||Ne!=="ALL"||J!=="ALL"||X!=="ALL"||be!=="ALL"||Re.trim().length>0,Yt=y!=="ALL"?o.find(a=>Number(a.id)===Number(y)):null;function wa(a,r){var n;r&&((n=navigator.clipboard)==null||n.writeText(String(r)).catch(()=>{}),at(a),setTimeout(()=>at(d=>d===a?"":d),1400))}function $a(){const a=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],r=qe.map(c=>{var N;return[c.hostname,c.health_status==="OFFLINE"?"":c.logged_user||"",Dt(c),g(c.unit_name||""),g(c.sector_name||""),c.sector_code||"",((N=ye[c.health_status])==null?void 0:N.label)||c.health_status,Number(c.is_revoked)?"Sim":"Nao",c.ip_address||"",c.mac_address||"",c.os_version||"",c.model||c.hardware_model||"",c.serial_number||"",c.cpu_model||"",ht(c)||"",c.disk_total_gb||"",Number(c.cpu_usage_pct||0).toFixed(1),Number(c.ram_usage_pct||0).toFixed(1),Number(c.disk_usage_pct||0).toFixed(1),c.agent_version||"",Vt(c.last_seen_at)]}),n=[a.map(Ve).join(";"),...r.map(c=>c.map(Ve).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(d),_=document.createElement("a");_.href=m;const w=new Date().toISOString().slice(0,10);_.download=`pulso-rmm-inventario-${w}.csv`,document.body.appendChild(_),_.click(),_.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function Ca(){const a=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],r=s.map(c=>[g(c.software_name||""),g(c.publisher||"Nao informado"),(c.versions||[]).join(" | ")||"—",(c.scopes||[]).map(N=>N==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",c.machine_count||0,Number(c.avg_size_kb)>0?(Number(c.avg_size_kb)/1024).toFixed(1):"",(c.machines||[]).map(N=>`${N.hostname}${N.version?` [v${N.version}]`:""}`).join(", ")]),n=[a.map(Ve).join(";"),...r.map(c=>c.map(Ve).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(d),_=document.createElement("a");_.href=m;const w=new Date().toISOString().slice(0,10);_.download=`pulso-rmm-softwares-${w}.csv`,document.body.appendChild(_),_.click(),_.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function La(a,r){const n=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],d=(r||[]).map(x=>{var je;return[g(a.software_name||""),x.hostname||"",g(x.unit_name||""),g(x.sector_name||""),x.ip_address||"",((je=ye[x.health_status])==null?void 0:je.label)||x.health_status||""]}),m=[n.map(Ve).join(";"),...d.map(x=>x.map(Ve).join(";"))],_=new Blob([`\uFEFF${m.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),w=window.URL.createObjectURL(_),c=document.createElement("a");c.href=w;const N=String(a.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),pe=new Date().toISOString().slice(0,10);c.download=`pulso-rmm-sem-${N||"programa"}-${pe}.csv`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>window.URL.revokeObjectURL(w),4e3)}function Aa(a){var r;W({open:!0,machine:a,unitId:String(a.unit_id||((r=o[0])==null?void 0:r.id)||""),sectorId:String(a.sector_id||""),busy:!1,error:""})}async function ka(){if(!A.machine||!A.unitId||!A.sectorId){W(a=>({...a,error:"Selecione a unidade e o setor de destino."}));return}W(a=>({...a,busy:!0,error:""}));try{await Ye(A.machine.id,{unitId:Number(A.unitId),sectorId:Number(A.sectorId)}),W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(a){W(r=>({...r,busy:!1,error:a.message||"Não foi possível mover a estação."}))}}async function Ea(){if(!(!U.machine||!Ze)){ce(a=>({...a,busy:!0,error:""}));try{await Ze(U.machine.id,{permanent:!0}),ce({open:!1,machine:null,busy:!1,error:""})}catch(a){ce(r=>({...r,busy:!1,error:a.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Pa(a){if(M){lt(a.id);try{await M(a.id,!Number(a.is_revoked))}finally{lt(null)}}}function Ra(){if(ke)return;const a=new Date,r=new Date(a.getTime()-29*864e5);q({open:!0,preset:"30D",startDate:r.toISOString().slice(0,10),endDate:a.toISOString().slice(0,10),unitId:y!=="ALL"?String(y):"ALL",busy:!1,error:""})}async function Fa(){var _,w;if(!t||I.busy)return;const{preset:a,startDate:r,endDate:n,unitId:d}=I;if(a==="CUSTOM"&&(!r||!n||r>n)){q(c=>({...c,error:"Informe uma data inicial e final válida."}));return}const m=window.open("","_blank","width=960,height=760");if(!m){q(c=>({...c,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{m.document.open(),m.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),m.document.close()}catch{}q(c=>({...c,busy:!0,error:""}));try{const c=await K.getExecutiveReport(t,{preset:a,startDate:a==="CUSTOM"?r:null,endDate:a==="CUSTOM"?n:null,unitId:d&&d!=="ALL"?d:null,neighborhood:(!d||d==="ALL")&&L!=="ALL"?L:null});K.auditExecutiveReportExport(t,{format:"PDF",preset:((_=c.period)==null?void 0:_.preset)||a,scope:((w=c.filters)==null?void 0:w.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const N=Xa(c);m.document.open(),m.document.write(N),m.document.close(),m.focus(),setTimeout(()=>{try{m.print()}catch{}},250),q(pe=>({...pe,open:!1,busy:!1,error:""}))}catch(c){try{m.close()}catch{}q(N=>({...N,busy:!1,error:c.message||"Não foi possível gerar o relatório de impressões."}))}}const Et=o.find(a=>Number(a.id)===Number(A.unitId));return e.jsxs(ns,{children:[e.jsxs(is,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(se,{type:"button",onClick:()=>{ge==null||ge(),dt(),ct()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(Kt,{size:14}),e.jsx("span",{children:"Atualizar"})]}),!ke&&e.jsxs(e.Fragment,{children:[e.jsxs(se,{type:"button",onClick:Ra,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(ta,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),e.jsxs(se,{type:"button",$primary:!0,onClick:P==="SOFTWARE"?Ca:$a,disabled:P==="SOFTWARE"?s.length===0:qe.length===0,title:P==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(aa,{size:14}),e.jsxs("span",{children:["Exportar CSV (",P==="SOFTWARE"?s.length:qe.length,")"]})]})]})]})]}),e.jsx(ds,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(Nt,{type:"button","data-inventory-tab":"EQUIPMENT",$active:P==="EQUIPMENT",onClick:()=>Q("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:qe.length})]}),e.jsxs(Nt,{type:"button","data-inventory-tab":"SOFTWARE",$active:P==="SOFTWARE",onClick:()=>Q("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:fe.distinct_titles})]}),e.jsxs(Nt,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:P==="NETWORK_DEVICES",onClick:()=>Q("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:$.length})]}),e.jsxs(Nt,{type:"button","data-inventory-tab":"CHANGES",$active:P==="CHANGES",onClick:()=>Q("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),v>0&&e.jsx("span",{className:"t-badge",children:v})]})]})}),P!=="NETWORK_DEVICES"&&P!=="SOFTWARE"&&e.jsxs(e.Fragment,{children:[e.jsxs(va,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(ue,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:V.total}),e.jsxs("span",{className:"k-sub",children:[V.desktops," Desk · ",V.laptops," Note · ",o.length," ",o.length===1?"unidade":"unidades"]})]}),e.jsxs(ue,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:V.online}),e.jsx("span",{className:"k-sub",children:V.total?`${Math.round(V.online/V.total*100)}% da frota`:"—"})]}),e.jsxs(ue,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:V.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(ue,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:V.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(ue,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:V.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",z.split("-")[0]]})]})]}),e.jsxs(ls,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(ca,{children:[e.jsxs(pa,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ua,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[y!=="ALL"&&e.jsx(Ot,{type:"button",onClick:()=>{ie("ALL"),R("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[kt.length," unidades"]})]})]}),e.jsx(ua,{children:kt.map(a=>{const r=String(a.id)===String(y),n=V.total>0?Math.round(a.total/V.total*100):0,d=a.normal+a.warning+a.critical;return e.jsxs(ma,{type:"button",$active:r,onClick:()=>{r?(ie("ALL"),R("ALL")):(ie(String(a.id)),R("ALL"))},title:`Clique para filtrar estações de ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),(a.neighborhood||a.code)&&e.jsxs("span",{className:"qr-sub",children:[a.neighborhood||a.code,a.neighborhood&&a.code?` · ${a.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[n,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/jt*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/jt*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/jt*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/jt*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Sem estações":`${d} ${d===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]}),e.jsxs(ca,{children:[e.jsxs(pa,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(qa,{size:14}),e.jsx("span",{children:Yt?`Setores — ${g(Yt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[H!=="ALL"&&e.jsx(Ot,{type:"button",onClick:()=>R("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[vt.length," setores"]})]})]}),e.jsx(ua,{children:vt.length===0?e.jsx(Ge,{children:"Nenhum setor cadastrado nesta unidade."}):vt.map(a=>{const r=String(a.id)===String(H),n=a.normal+a.warning+a.critical;return e.jsxs(ma,{type:"button",$active:r,onClick:()=>{r?R("ALL"):(ie(String(a.unitId)),R(String(a.id)))},title:`Clique para filtrar estações do setor ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),e.jsxs("span",{className:"qr-sub",children:[a.code,y==="ALL"&&a.unitName?` · ${a.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/_t*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/_t*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/_t*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/_t*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Vazio":`${n} ${n===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]})]})]}),P==="NETWORK_DEVICES"?e.jsx(os,{token:t,units:o,currentUser:f,networkSyncNonce:T,latestDiscoveryEvent:Pe,onOpenUnitInMap:xe,onOpenMachineInMap:a=>{const r=u.find(n=>Number(n.id)===Number(a));r&&C&&C(r)}}):P==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(cs,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(ue,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:s.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(ue,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:fe.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(ue,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[fe.inventoried_machines,"/",fe.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(ue,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:fe.user_scope_installations}),e.jsx("span",{className:"k-sub",children:"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsxs(Bt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(wt,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:Ce,onChange:a=>Oe(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:Y,onChange:a=>{Le(a.target.value),ve(null)},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",b.length,")"]}),b.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:Ae,onChange:a=>{te(a.target.value),ve(null)},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:Z,onChange:a=>Lt(a.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(Ce.trim()||Y!=="ALL"||Ae!=="ALL")&&e.jsxs(se,{type:"button",onClick:()=>{Oe(""),Le("ALL"),te("ALL"),ve(null)},children:[e.jsx(Ee,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsx(Ut,{"data-fleet-software-table":"true",children:e.jsx(qt,{children:$e?e.jsx(Ge,{children:"Carregando catálogo de softwares instalados na frota..."}):s.length===0?e.jsx(Ge,{children:de.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(Ht,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:s.map(a=>{const r=bt===a.key,n=a.versions||[],d=n.length===0?"—":n.length<=2?n.map(x=>`v${x}`).join(", "):`v${n[0]} (+${n.length-1} versões)`,m=(a.scopes||[]).includes("USER"),_=(a.scopes||[]).includes("MACHINE"),w=Number(a.avg_size_kb)>0?`${(Number(a.avg_size_kb)/1024).toFixed(Number(a.avg_size_kb)>=10240?0:1)} MB`:"—",c=new Set((a.machines||[]).map(x=>Number(x.machine_id))),N=ot.filter(x=>!c.has(Number(x.machine_id))),pe=()=>{ve(x=>x===a.key?null:(it("INSTALLED"),a.key))};return e.jsxs(Ha.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:pe,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:g(a.software_name)}),e.jsx("td",{style:{color:"#526058"},children:g(a.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:n.join(", "),children:d}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[_&&e.jsx(re,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),m&&e.jsx(re,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:w}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(ps,{type:"button","data-software-expand-btn":"true",$open:r,onClick:x=>{x.stopPropagation(),pe()},children:[r?e.jsx(Wa,{size:13}):e.jsx(Ga,{size:13}),e.jsx("span",{className:"sw-cnt",children:a.machine_count}),e.jsx("span",{children:a.machine_count===1?"estação":"estações"})]}),N.length>0&&e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right"},children:["Falta em ",N.length]})]})]}),r&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(us,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(xa,{type:"button","data-software-view-installed":"true",$active:Be==="INSTALLED",onClick:()=>it("INSTALLED"),children:["Instalado em (",a.machines.length,")"]}),e.jsxs(xa,{type:"button","data-software-view-missing":"true",$warn:!0,$active:Be==="MISSING",onClick:()=>it("MISSING"),children:["Não instalado em (",N.length,")"]})]}),!ke&&Be==="MISSING"&&N.length>0&&e.jsxs(_e,{type:"button",onClick:()=>La(a,N),title:"Exportar estações sem este programa em CSV",children:[e.jsx(aa,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]}),Be==="INSTALLED"?e.jsx("div",{className:"swm-grid",children:a.machines.map((x,je)=>{const ut=ye[x.health_status]||ye.OFFLINE;return e.jsxs(ha,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Pt=u.find(Ia=>Number(Ia.id)===Number(x.machine_id))||{id:x.machine_id,unit_id:x.unit_id,sector_id:x.sector_id,hostname:x.hostname};C==null||C(Pt)},title:`Abrir ${x.hostname} no Mapa 3D`,children:x.hostname}),e.jsxs("span",{className:"swm-loc",children:[g(x.unit_name||"Unidade")," ·"," ",g(x.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:x.version?`v${x.version}`:"Sem versão"}),e.jsx(re,{$bg:ut.bg,$color:ut.color,children:ut.label})]})]},`${x.machine_id}-${je}`)})}):N.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",ot.length," estações sincronizadas já possuem este programa instalado."]}):e.jsx("div",{className:"swm-grid",children:N.map(x=>{const je=ye[x.health_status]||ye.OFFLINE;return e.jsxs(ha,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const ut=u.find(Pt=>Number(Pt.id)===Number(x.machine_id))||{id:x.machine_id,unit_id:x.unit_id,sector_id:x.sector_id,hostname:x.hostname};C==null||C(ut)},title:`Abrir ${x.hostname} no Mapa 3D`,children:x.hostname}),e.jsxs("span",{className:"swm-loc",children:[g(x.unit_name||"Unidade")," ·"," ",g(x.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(re,{$bg:je.bg,$color:je.color,children:je.label})]})]},`miss-${x.machine_id}`)})})]})})})]},a.key)})})]})})})]}):P==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(Bt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(wt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:Re,onChange:a=>Je(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:L,onChange:a=>{Fe(a.target.value),ie("ALL"),R("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",l.length,")"]}),l.map(a=>e.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:y,onChange:a=>{ie(a.target.value),R("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),j.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:H,onChange:a=>R(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),ja.map(a=>e.jsxs("option",{value:String(a.id),children:[g(a.name),y==="ALL"?` (${a.unitName})`:""]},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:O,onChange:a=>p(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"NORMAL",children:"Online (saudável)"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"OFFLINE_24H",children:["Offline >24h (",Na,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",pt.length,")"]})]}),e.jsxs(ms,{type:"button","data-inventory-revoked-btn":"true",$active:O==="REVOKED",onClick:()=>p(a=>a==="REVOKED"?"ALL":"REVOKED"),title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(sa,{size:13}),e.jsxs("span",{children:["Revogados (",pt.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:S,onChange:a=>Xe(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:Ne,onChange:a=>et(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),_a.map(a=>e.jsxs("option",{value:String(a.gb),children:[a.gb," GB RAM (",a.count,")"]},a.gb)),ya&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:J,onChange:a=>Ie(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:X,onChange:a=>le(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:be,onChange:a=>De(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),Sa&&e.jsx(Ot,{type:"button",onClick:()=>{Je(""),Fe("ALL"),ie("ALL"),R("ALL"),p("ALL"),Xe("ALL"),et("ALL"),Ie("ALL"),le("ALL"),De("ALL")},children:"Limpar filtros"})]}),e.jsx(Ut,{children:e.jsx(qt,{children:qe.length===0?e.jsx(Ge,{children:O==="REVOKED"&&pt.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(Ht,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:qe.map(a=>{const r=ye[a.health_status]||ye.OFFLINE,n=a.agent_version&&yt(a.agent_version,z),d=!!Number(a.is_revoked),m=It(a),_=Dt(m),w=`ip-${a.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>!d&&(C==null?void 0:C(a)),style:d?{cursor:"default"}:void 0,title:d?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir esta estação no mapa",children:[e.jsx("span",{children:a.hostname}),e.jsx(re,{$bg:m==="LAPTOP"?"rgba(37, 99, 235, 0.11)":m==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:m==="LAPTOP"?"#1D4ED8":m==="SERVER"?"#6D28D9":"#475569",children:_}),d&&e.jsx(re,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:a.os_version||"",children:a.health_status!=="OFFLINE"&&a.logged_user?`${a.logged_user} · ${a.os_version||"Windows"}`:a.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(a.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[g(a.sector_name||"—"),a.sector_code?` · ${a.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(re,{$bg:r.bg,$color:r.color,children:[e.jsx("i",{}),r.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(a.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(a.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(a.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(bs,{type:"button",onClick:()=>wa(w,a.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:a.ip_address||"—"}),tt===w?e.jsx(fa,{size:12}):e.jsx(Va,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:a.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const c=ht(a)||null,N=a.model||a.hardware_model||a.cpu_model||"—",pe=[c?`${c}GB RAM`:null,a.disk_total_gb?`${a.disk_total_gb}GB${a.disk_type&&a.disk_type!=="UNKNOWN"?` ${a.disk_type}`:""}`:null,a.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${N}${a.cpu_model&&N!==a.cpu_model?` · ${a.cpu_model}`:""}`,children:N}),e.jsx("div",{className:"sub-line mono",title:pe,children:pe||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(re,{$bg:n?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:n?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(a.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Vt(a.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(fs,{children:[!d&&e.jsxs(_e,{type:"button",$accent:!0,onClick:()=>C==null?void 0:C(a),title:"Focar estação no mapa",children:[e.jsx(ba,{size:12}),e.jsx("span",{children:"Mapa"})]}),!d&&ft&&e.jsxs(_e,{type:"button",onClick:()=>Aa(a),title:"Mover estação de unidade ou setor",children:[e.jsx(Ka,{size:12}),e.jsx("span",{children:"Mover"})]}),Ue&&e.jsxs(_e,{type:"button","data-inventory-reactivate-btn":d?"true":void 0,$danger:!d,$accent:d,disabled:At===a.id,onClick:()=>Pa(a),title:d?"Reativar comunicação do agente e restaurar no Mapa 3D":"Revogar credencial do agente",children:[d?e.jsx(Qa,{size:12}):e.jsx(sa,{size:12}),e.jsx("span",{children:d?"Reativar":"Revogar"})]}),d&&Ue&&Ze&&e.jsxs(_e,{type:"button","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>ce({open:!0,machine:a,busy:!1,error:""}),title:"Excluir definitivamente esta estação e todo o histórico do banco",children:[e.jsx(Ya,{size:12}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})]},a.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(hs,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:ys.map(a=>e.jsxs(xs,{type:"button",role:"tab","aria-selected":Se===a.key,$active:Se===a.key,$warn:a.key==="HARDWARE"&&Number(we.DOWNGRADE||0)>0,onClick:()=>gt(a.key),children:[e.jsx("span",{children:a.label}),e.jsx("span",{className:"p-count",children:Number(we[a.key]||0)})]},a.key))}),e.jsx(Bt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(wt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:ee,onChange:a=>Ct(a.target.value)})]})}),e.jsx(Ut,{children:e.jsx(qt,{children:$t?e.jsx(Ge,{children:"Carregando histórico de alterações de hardware..."}):Qt.length===0?e.jsx(Ge,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(Ht,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Qt.map(a=>{const r=Ns(a),n=u.find(d=>Number(d.id)===Number(a.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Vt(a.changed_at)}),e.jsx("td",{children:n&&C?e.jsx(gs,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>C(n),children:a.hostname||`PC #${a.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:a.hostname||`PC #${a.machine_id}`})}),e.jsxs("td",{children:[g(a.unit_name||"—"),a.sector_name?` · ${g(a.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(re,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:ga[a.field_name]||a.field_name})}),e.jsx("td",{children:e.jsx(re,{$bg:r.bg,$color:r.color,children:r.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:St(a.field_name,a.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:St(a.field_name,a.new_value)})]})]},a.id)})})]})})})]}),A.open&&A.machine&&e.jsx(Wt,{onClick:()=>!A.busy&&W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(Gt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",A.machine.hostname]}),e.jsx(_e,{type:"button",onClick:()=>W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Ee,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:A.unitId,onChange:a=>{const r=a.target.value,n=b.find(m=>Number(m.id)===Number(r)),d=oe((n==null?void 0:n.sectors)||[],m=>m.name);W(m=>{var _;return{...m,unitId:r,sectorId:String(((_=d[0])==null?void 0:_.id)||"")}})},children:b.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:A.sectorId,onChange:a=>W(r=>({...r,sectorId:a.target.value})),children:oe((Et==null?void 0:Et.sectors)||[],a=>a.name).map(a=>e.jsxs("option",{value:String(a.id),children:[g(a.name)," (",a.code,")"]},a.id))})]}),A.error&&e.jsx("div",{className:"m-err",children:A.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(se,{type:"button",disabled:A.busy,onClick:()=>W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(se,{type:"button",$primary:!0,disabled:A.busy,onClick:ka,children:A.busy?"Movendo...":"Salvar localização"})]})]})}),U.open&&U.machine&&e.jsx(Wt,{onClick:()=>!U.busy&&ce({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(Gt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",U.machine.hostname,"?"]}),e.jsx(_e,{type:"button",onClick:()=>!U.busy&&ce({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Ee,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:U.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),U.error&&e.jsx("div",{className:"m-err",children:U.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(se,{type:"button",disabled:U.busy,onClick:()=>ce({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(se,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:U.busy,onClick:Ea,children:U.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),!ke&&I.open&&e.jsx(Wt,{onClick:()=>!I.busy&&q(a=>({...a,open:!1,error:""})),children:e.jsxs(Gt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(_e,{type:"button",onClick:()=>!I.busy&&q(a=>({...a,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(Ee,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Consolida páginas impressas, trabalhos e falhas por unidade, impressora e usuário no padrão LGPD (A4 pronto para salvar em PDF)."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:I.preset,onChange:a=>q(r=>({...r,preset:a.target.value,error:""})),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),I.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:I.startDate,onChange:a=>q(r=>({...r,startDate:a.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:I.endDate,onChange:a=>q(r=>({...r,endDate:a.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:I.unitId,onChange:a=>q(r=>({...r,unitId:a.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:L!=="ALL"?`Todas do bairro ${L} (${j.length})`:`Todas as unidades (${b.length})`}),(L!=="ALL"?j:b).map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]})]}),I.error&&e.jsx("div",{className:"m-err",children:I.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(se,{type:"button",disabled:I.busy,onClick:()=>q(a=>({...a,open:!1,error:""})),children:"Cancelar"}),e.jsxs(se,{type:"button",$primary:!0,disabled:I.busy,onClick:Fa,children:[e.jsx(ta,{size:14}),e.jsx("span",{children:I.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{ws as InventoryView};
