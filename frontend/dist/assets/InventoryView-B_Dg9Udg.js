import{f as g,r as i,A as K,j as e,B as _t,C as ze,E as Wt,G as At,H as Ea,J as Et,K as Vt,L as Pa,N as ma,O as Ra,P as Ae,l as Da,Q as ha,h,T as Qt,U as Yt,V as Fa,a as Pt,X as vt,Y as it,Z as Rt,_ as Zt,$ as Jt,a0 as Ia,a1 as Ta,R as za,a2 as Ma,a3 as Oa,a4 as Xt,a5 as Ba,a6 as Ua,a7 as qa,a8 as Ha,a9 as Wa}from"./index-DnsFtnpz.js";function ae(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ea(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Ga(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Ka(t){var oe,ne,b,me;const r=(t==null?void 0:t.printing)||{},u=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],C=Number(r.total_pages||0),U=u.sort((S,M)=>Number(M.printed_pages||0)-Number(S.printed_pages||0)).map(S=>{const M=Number(S.printed_pages||0),V=C>0?(M/C*100).toFixed(1):"0.0";return`<tr>
        <td><strong>${ae(g(S.name||"—"))}</strong></td>
        <td>${ae(g(S.neighborhood||"Ipojuca"))}</td>
        <td class="num">${Number(S.total_network_devices||0)}</td>
        <td class="num">${V}%</td>
        <td class="num"><strong>${M.toLocaleString("pt-BR")}</strong></td>
      </tr>`}).join(""),Ue=(r.by_printer||[]).map(S=>`<tr>
        <td><strong>${ae(g(S.name||"—"))}</strong></td>
        <td>${ae(g(S.unit_name||"—"))}</td>
        <td>${ae(S.address||"—")}</td>
        <td class="num">${S.min_toner_pct!==null&&S.min_toner_pct!==void 0?`${S.min_toner_pct}%`:"—"}</td>
        <td class="num">${Number(S.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(S.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),qe=(r.by_user||[]).map(S=>`<tr>
        <td><strong>${ae(S.user_name||"—")}</strong></td>
        <td>${ae((S.machines||[]).join(", ")||"—")}</td>
        <td class="num">${Number(S.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num">${Number(S.errors_count||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(S.pages_total||0).toLocaleString("pt-BR")}</strong></td>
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
    .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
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
      <div class="subtitle">Escopo: ${ae(g(((oe=t==null?void 0:t.filters)==null?void 0:oe.scope_label)||"Rede completa"))} · Período: ${ae(((ne=t==null?void 0:t.period)==null?void 0:ne.label)||"")} (${ea((b=t==null?void 0:t.period)==null?void 0:b.start_iso)} a ${ea((me=t==null?void 0:t.period)==null?void 0:me.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${ae((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Em: ${Ga(t==null?void 0:t.generated_at)}</div>
    </div>
  </header>

  <section class="block">
    <h2>Resumo de Volume Impresso no Período</h2>
    <div class="kpi-row">
      <div class="kpi"><span>Total de Páginas</span><strong>${C.toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(r.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Usuários Auditados</span><strong>${Number(r.unique_users||0).toLocaleString("pt-BR")}</strong></div>
      <div class="kpi"><span>Falhas de Impressão</span><strong>${Number(r.total_errors||0).toLocaleString("pt-BR")}</strong></div>
    </div>
  </section>

  <section class="block">
    <h2>1. Quantidade de Impressões por Unidade (${u.length})</h2>
    <table>
      <thead><tr><th>Unidade</th><th>Bairro</th><th class="num">Ativos de Rede</th><th class="num">% do Total</th><th class="num">Páginas Impressas</th></tr></thead>
      <tbody>${U||'<tr><td colspan="5">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(r.by_printer||[]).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
      <tbody>${Ue||'<tr><td colspan="6">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(r.by_user||[]).length})</h2>
    <table>
      <thead><tr><th>Usuário</th><th>Estações Utilizadas</th><th class="num">Trabalhos</th><th class="num">Falhas</th><th class="num">Páginas</th></tr></thead>
      <tbody>${qe||'<tr><td colspan="5">Nenhuma impressão por usuário auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos/conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`}const Va=h.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Qa=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,nt=h.div`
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
`,Ya=h.div`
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
`,F=h.button`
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
`,ta=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,aa=h.table`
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
`,Za=h.div`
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
`,sa=h.span`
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
`,Ja=h.div`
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
`,ra=h.div`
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
`,Dt=h.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,Ft=h.div`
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
`,It=h.div`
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
`,Me=h.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,oa={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function Xa({token:t,units:r=[],currentUser:u,networkSyncNonce:C=0,latestDiscoveryEvent:U=null,onOpenUnitInMap:Ue,onOpenMachineInMap:qe}){var te,P,I,Ie,xt;const[oe,ne]=i.useState([]),[b,me]=i.useState(null),[S,M]=i.useState({}),[V,A]=i.useState(!0),[He,Nt]=i.useState(""),[q,We]=i.useState("ALL"),[he,R]=i.useState("ALL"),[Q,Ee]=i.useState("ALL"),[Ge,L]=i.useState(null),[Pe,j]=i.useState(null),[ie,O]=i.useState(!1),[D,B]=i.useState(null),[p,w]=i.useState(oa),[Ke,_e]=i.useState(!1),[Ve,Z]=i.useState(""),[Re,J]=i.useState(!1),[le,xe]=i.useState(""),[Qe,lt]=i.useState(""),[dt,De]=i.useState(!1),[Ye,de]=i.useState(!1),[Ze,Je]=i.useState([]),[H,ct]=i.useState(null),[Xe,ge]=i.useState(null),[pt,be]=i.useState(!1),[et,Ne]=i.useState(""),[T,tt]=i.useState(null),[E,Y]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[ut,mt]=i.useState(!1),[Fe,X]=i.useState(null),Se=(u==null?void 0:u.role)==="TECH_N1"||(u==null?void 0:u.role)==="ADMIN_N2",we=(u==null?void 0:u.role)==="ADMIN_N2",ee=i.useCallback(async()=>{if(t)try{const s=await K.getNetworkDevices(t);ne(s.devices||[]),me(s.summary||null),M(s.unit_probes||{})}catch(s){j({err:!0,text:s.message||"Erro ao carregar ativos de rede."})}finally{A(!1)}},[t]);i.useEffect(()=>{ee()},[ee,C]),i.useEffect(()=>{!U||!Re||Number(U.unit_id)===Number(le)&&(Je(U.discovered||[]),de(!1),ge({err:!1,text:`Varredura concluída pela sonda ${U.probe_hostname}: ${(U.discovered||[]).length} ativo(s) encontrado(s).`}))},[U,Re,le]);const $e=i.useMemo(()=>{const s=r.find(l=>Number(l.id)===Number(p.unit_id));return(s==null?void 0:s.sectors)||[]},[r,p.unit_id]),at=i.useMemo(()=>{const s=He.trim().toLowerCase();return oe.filter(l=>{if(q!=="ALL"&&Number(l.unit_id)!==Number(q)||he!=="ALL"&&l.device_type!==he)return!1;if(Q!=="ALL"){if(Q==="ATTENTION"){if(l.health_status!=="WARNING"&&l.health_status!=="CRITICAL")return!1}else if(l.health_status!==Q)return!1}return s?String(l.name||"").toLowerCase().includes(s)||String(l.ip_address||"").toLowerCase().includes(s)||String(l.hostname||"").toLowerCase().includes(s)||String(l.mac_address||"").toLowerCase().includes(s)||String(l.vendor||"").toLowerCase().includes(s)||String(l.model||"").toLowerCase().includes(s)||String(l.unit_name||"").toLowerCase().includes(s)||String(l.sector_name||"").toLowerCase().includes(s):!0})},[oe,He,q,he,Q]),Ce=(s=null)=>{var v;const l=(s==null?void 0:s.unit_id)||(q!=="ALL"?Number(q):((v=r[0])==null?void 0:v.id)||"");B(null),Z(""),w({...oa,unit_id:String(l),sector_id:"",name:(s==null?void 0:s.name)||"",device_type:(s==null?void 0:s.device_type)||"PRINTER",ip_address:(s==null?void 0:s.ip_address)||"",hostname:(s==null?void 0:s.hostname)||"",vendor:(s==null?void 0:s.vendor)||"",model:(s==null?void 0:s.model)||"",mac_address:(s==null?void 0:s.mac_address)||"",snmp_community:"public"}),O(!0)},St=s=>{B(s),Z(""),w({unit_id:String(s.unit_id),sector_id:s.sector_id?String(s.sector_id):"",name:s.name||"",device_type:s.device_type||"PRINTER",ip_address:s.ip_address||"",hostname:s.hostname||"",vendor:s.vendor||"",model:s.model||"",mac_address:s.mac_address||"",check_mode:s.check_mode||"AUTO",snmp_enabled:!!s.snmp_enabled,snmp_version:s.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(s.poll_interval_sec||60),toner_warn_pct:Number(s.toner_warn_pct??15),toner_crit_pct:Number(s.toner_crit_pct??5),sync_approved_printer:!!s.sync_approved_printer}),O(!0)},wt=async s=>{s.preventDefault();const l=p.ip_address.trim(),v=p.hostname.trim();if(!l&&!v){Z("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}_e(!0),Z("");try{const y={unit_id:Number(p.unit_id),sector_id:p.sector_id?Number(p.sector_id):null,name:p.name.trim(),device_type:p.device_type,ip_address:l||null,hostname:v||null,vendor:p.vendor.trim()||null,model:p.model.trim()||null,mac_address:p.mac_address.trim()||null,check_mode:p.check_mode,snmp_enabled:p.snmp_enabled,snmp_version:p.snmp_version,poll_interval_sec:Number(p.poll_interval_sec||60),toner_warn_pct:Number(p.toner_warn_pct||15),toner_crit_pct:Number(p.toner_crit_pct||5),sync_approved_printer:p.sync_approved_printer};p.snmp_community.trim()&&(y.snmp_community=p.snmp_community.trim()),D?(await K.updateNetworkDevice(t,D.id,y),j({err:!1,text:`Ativo "${y.name}" atualizado com sucesso.`})):(await K.createNetworkDevice(t,y),j({err:!1,text:`Ativo "${y.name}" cadastrado e agendado para 1ª sondagem imediata.`})),O(!1),await ee()}catch(y){Z(y.message||"Falha ao salvar ativo de rede.")}finally{_e(!1)}},Le=i.useCallback(async s=>{if(s){De(!0);try{const l=await K.getDiscoveredNetworkDevices(t,s);Je(l.discovered||[]),ct(l.probe||null)}catch(l){ge({err:!0,text:l.message})}finally{De(!1)}}},[t]),ke=()=>{var l;const s=String(q!=="ALL"?q:((l=r[0])==null?void 0:l.id)||"");xe(s),lt(""),ge(null),de(!1),J(!0),s&&Le(s)},st=async()=>{var s;if(le){de(!0),ge(null);try{const l=await K.triggerUnitNetworkDiscovery(t,le,{subnet_cidr:Qe.trim()||null});ge({err:!1,text:`Descoberta enviada para a sonda ${((s=l.probe_machine)==null?void 0:s.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(l){de(!1),ge({err:!0,text:l.message})}}},k=i.useCallback(async s=>{var l,v,y;if(s){X(null);try{const _=await K.getUnitProbeSettings(t,s);tt(_),Y({probe_mode:((l=_.settings)==null?void 0:l.probe_mode)||"AUTO",preferred_machine_id:(v=_.settings)!=null&&v.preferred_machine_id?String(_.settings.preferred_machine_id):"",subnet_cidr:((y=_.settings)==null?void 0:y.subnet_cidr)||"",default_snmp_community:""})}catch(_){X({err:!0,text:_.message})}}},[t]),W=()=>{var l;const s=String(q!=="ALL"?q:((l=r[0])==null?void 0:l.id)||"");Ne(s),be(!0),s&&k(s)},$t=async s=>{if(s.preventDefault(),!!et){mt(!0),X(null);try{const l={probe_mode:E.probe_mode,preferred_machine_id:E.preferred_machine_id?Number(E.preferred_machine_id):null,subnet_cidr:E.subnet_cidr.trim()||null};E.default_snmp_community.trim()&&(l.default_snmp_community=E.default_snmp_community.trim());const v=await K.updateUnitProbeSettings(t,et,l);tt(v),X({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await ee()}catch(l){X({err:!0,text:l.message})}finally{mt(!1)}}},ht=async(s,l)=>{var v;s.stopPropagation();try{const y=await K.probeNetworkDeviceNow(t,l);j({err:!1,text:`Sondagem imediata agendada na sonda ${((v=y.probe_machine)==null?void 0:v.hostname)||"da unidade"}.`})}catch(y){j({err:!0,text:y.message})}},z=s=>{const l=s.metrics||{};if(s.device_type==="PRINTER"){const v=Number(s.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[s.queue_count," na fila"]}):null,y=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[l.page_count?`${Number(l.page_count).toLocaleString("pt-BR")} págs`:"",l.page_count&&Number(s.pages_today||0)>0?" · ":"",Number(s.pages_today||0)>0?`${s.pages_today} hoje`:"",v]});if(l.min_toner_pct!==null&&l.min_toner_pct!==void 0){const _=Number(l.min_toner_pct),fe=_<=Number(s.toner_crit_pct??5)?"#C81E1E":_<=Number(s.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(Ja,{$color:fe,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${_}%`}})}),e.jsxs("span",{className:"txt",children:[_,"%"]})]}),y]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:l.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(s.pages_today||0)>0||Number(s.queue_count||0)>0)&&y]})}return s.device_type==="SWITCH"||s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?l.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[l.ports_up??0,"/",l.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):s.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:l.on_battery?"#C81E1E":"#166534"},children:l.on_battery?"Em bateria":"Rede elétrica"}),l.battery_pct!==null&&l.battery_pct!==void 0?` · ${l.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(l.open_ports)&&l.open_ports.length>0?`Portas ${l.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Va,{"data-network-devices-view":"true",children:[e.jsxs(Qa,{children:[e.jsxs(nt,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(b==null?void 0:b.total)??oe.length}),e.jsxs("span",{className:"k-sub",children:[((te=b==null?void 0:b.by_type)==null?void 0:te.PRINTER)||0," imp · ",(((P=b==null?void 0:b.by_type)==null?void 0:P.SWITCH)||0)+(((I=b==null?void 0:b.by_type)==null?void 0:I.ROUTER)||0)," rede · ",((Ie=b==null?void 0:b.by_type)==null?void 0:Ie.UPS)||0," nobreak"]})]}),e.jsxs(nt,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(b==null?void 0:b.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(nt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((b==null?void 0:b.warning)??0)+((b==null?void 0:b.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(b==null?void 0:b.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(nt,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(b==null?void 0:b.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(nt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(b==null?void 0:b.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",r.length," unidade(s)"]})]})]}),Pe&&e.jsx(Me,{$err:Pe.err,children:Pe.text}),e.jsxs(Ya,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(_t,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:He,onChange:s=>Nt(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:q,onChange:s=>We(s.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:he,onChange:s=>R(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(ze).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:Q,onChange:s=>Ee(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(F,{type:"button",onClick:ee,title:"Atualizar lista",children:[e.jsx(Wt,{size:14})," Atualizar"]}),Se&&e.jsxs(F,{type:"button",onClick:ke,"data-netdev-action":"discover",children:[e.jsx(At,{size:14})," Descobrir na LAN"]}),we&&e.jsxs(F,{type:"button",onClick:W,"data-netdev-action":"probes",children:[e.jsx(Ea,{size:14})," Sondas"]}),Se&&e.jsxs(F,{type:"button",$primary:!0,onClick:()=>Ce(),"data-netdev-action":"create",children:[e.jsx(Et,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(ta,{children:V?e.jsx(ra,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):at.length===0?e.jsxs(ra,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),Se&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(F,{type:"button",onClick:ke,children:[e.jsx(At,{size:14})," Descobrir na LAN"]}),e.jsxs(F,{type:"button",$primary:!0,onClick:()=>Ce(),children:[e.jsx(Et,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(aa,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:at.map(s=>{const l=ze[s.device_type]||ze.OTHER,v=s.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Vt[s.health_status]||Vt.UNKNOWN,y=S[s.unit_id];return e.jsxs("tr",{onClick:()=>L(s.id),"data-netdev-row":s.id,children:[e.jsx("td",{children:e.jsxs(Za,{$tint:l.color,children:[e.jsx("span",{className:"ico-box",children:Pa(s.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:s.name}),e.jsxs("div",{className:"meta",children:[l.short,s.vendor||s.model?` · ${[s.vendor,s.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:s.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:s.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(ma,{size:11})," ",s.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:s.ip_address||s.hostname||"Aguardando DHCP"}),s.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:s.hostname&&s.ip_address?`${s.hostname}${s.mac_address?` · ${s.mac_address}`:""}`:s.mac_address||(s.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:z(s)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:s.latency_ms!==null&&s.latency_ms!==void 0?`${s.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:y!=null&&y.elected_machine?`Sonda: ${y.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(sa,{$bg:v.bg,$fg:v.fg,$dot:v.dot,children:[e.jsx("span",{className:"dot"}),v.label]})}),e.jsx("td",{style:{textAlign:"right"},children:Se&&e.jsxs(F,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:_=>ht(_,s.id),children:[e.jsx(Wt,{size:12})," Testar"]})})]},s.id)})})]})}),Ge&&e.jsx(Ra,{token:t,deviceId:Ge,currentUser:u,syncNonce:C,onClose:()=>L(null),onEditDevice:s=>{L(null),St(s)},onDeletedDevice:()=>{L(null),ee()},onUpdatedDevice:()=>ee(),onOpenUnitInMap:Ue,onOpenProbeMachine:qe}),ie&&e.jsx(Dt,{onClick:()=>O(!1),children:e.jsxs(Ft,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:D?`Editar ativo: ${D.name}`:"Cadastrar ativo de rede"}),e.jsx(F,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>O(!1),children:e.jsx(Ae,{size:14})})]}),e.jsxs("form",{onSubmit:wt,children:[e.jsxs("div",{className:"m-body",children:[Ve&&e.jsx(Me,{$err:!0,children:Ve}),e.jsxs(It,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:p.unit_id,onChange:s=>w({...p,unit_id:s.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:p.sector_id,onChange:s=>w({...p,sector_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),$e.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:p.device_type,onChange:s=>w({...p,device_type:s.target.value}),children:Object.entries(ze).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:p.name,onChange:s=>w({...p,name:s.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:p.hostname,onChange:s=>w({...p,hostname:s.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",p.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!p.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:p.ip_address,onChange:s=>w({...p,ip_address:s.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:p.check_mode,onChange:s=>w({...p,check_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:p.mac_address,onChange:s=>w({...p,mac_address:s.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:p.vendor,onChange:s=>w({...p,vendor:s.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:p.model,onChange:s=>w({...p,model:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:D?"(deixe vazio para manter atual)":"public",value:p.snmp_community,onChange:s=>w({...p,snmp_community:s.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:p.poll_interval_sec,onChange:s=>w({...p,poll_interval_sec:s.target.value})})]}),p.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:p.toner_warn_pct,onChange:s=>w({...p,toner_warn_pct:s.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:p.toner_crit_pct,onChange:s=>w({...p,toner_crit_pct:s.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:p.sync_approved_printer,onChange:s=>w({...p,sync_approved_printer:s.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(F,{type:"button",onClick:()=>O(!1),children:"Cancelar"}),e.jsx(F,{type:"submit",$primary:!0,disabled:Ke,children:Ke?"Salvando...":D?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),Re&&e.jsx(Dt,{onClick:()=>J(!1),children:e.jsxs(Ft,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(F,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>J(!1),children:e.jsx(Ae,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(It,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:le,onChange:s=>{xe(s.target.value),Le(s.target.value)},children:r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:Qe,onChange:s=>lt(s.target.value)})]})]}),H&&e.jsx(Me,{$err:!H.elected_machine,children:H.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",H.elected_machine.hostname," (",H.elected_machine.ip_address," · v",H.elected_machine.agent_version,")",!H.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Da,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),Xe&&e.jsx(Me,{$err:Xe.err,children:Xe.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:dt?"Carregando resultados...":`${Ze.length} equipamento(s) descoberto(s)`}),e.jsxs(F,{type:"button",$primary:!0,disabled:Ye||!(H!=null&&H.elected_machine),onClick:st,children:[e.jsx(At,{size:14})," ",Ye?"Varrendo LAN...":"Iniciar varredura"]})]}),Ze.length>0&&e.jsx(ta,{children:e.jsxs(aa,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:Ze.map(s=>{const l=ze[s.suggested_type]||ze.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[s.ip_address,s.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:s.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:l.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.vendor,s.model||s.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(s.open_ports||[]).join(", ")||"—",s.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:s.already_monitored?e.jsxs(sa,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(ha,{size:11})," Monitorado"]}):e.jsxs(F,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{J(!1);const v=String(s.hostname_hint||"").trim(),y=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(v)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(v)?v:"";Ce({unit_id:Number(le),device_type:s.suggested_type,ip_address:s.ip_address,hostname:y,mac_address:s.mac_address||"",vendor:s.vendor||"",model:s.model||"",name:s.hostname_hint||`${l.short} ${s.vendor||s.ip_address}`.trim()})},children:[e.jsx(Et,{size:12})," Monitorar"]})})]},s.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(F,{type:"button",onClick:()=>J(!1),children:"Fechar"})})]})}),pt&&e.jsx(Dt,{onClick:()=>be(!1),children:e.jsxs(Ft,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(F,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>be(!1),children:e.jsx(Ae,{size:14})})]}),e.jsxs("form",{onSubmit:$t,children:[e.jsxs("div",{className:"m-body",children:[Fe&&e.jsx(Me,{$err:Fe.err,children:Fe.text}),e.jsxs(It,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:et,onChange:s=>{Ne(s.target.value),k(s.target.value)},children:r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:E.probe_mode,onChange:s=>Y({...E,probe_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:E.preferred_machine_id,onChange:s=>Y({...E,preferred_machine_id:s.target.value}),disabled:E.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),((T==null?void 0:T.candidates)||[]).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",s.ip_address," · ",s.health_status,")"]},s.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:E.subnet_cidr,onChange:s=>Y({...E,subnet_cidr:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(xt=T==null?void 0:T.settings)!=null&&xt.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:E.default_snmp_community,onChange:s=>Y({...E,default_snmp_community:s.target.value})})]})]}),T&&e.jsx(Me,{$err:!T.elected_machine,children:T.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",T.elected_machine.hostname," (",T.elected_machine.ip_address,") · ",T.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(F,{type:"button",onClick:()=>be(!1),children:"Fechar"}),e.jsx(F,{type:"submit",$primary:!0,disabled:ut,children:ut?"Salvando...":"Salvar configuração"})]})]})]})})]})}const es=h.div`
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
`,ts=h.div`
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
`,xa=h.section`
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
`,as=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,na=h.div`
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
`,ia=h.div`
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
`,Tt=h.button`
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
`,la=h.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,da=h.button`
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
`,ss=h.div`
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
`,rs=h(xa)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,os=h.button`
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
`,ns=h.div`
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
`,ca=h.div`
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
`,jt=h.button`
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
`,zt=h.div`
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
`,is=h.button`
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
`,ls=h.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,ds=h.button`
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
`,cs=h.button`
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
`,Mt=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Ot=h.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,Bt=h.table`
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
`,ps=h.button`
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
`,us=h.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,je=h.button`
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
`,Oe=h.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Ut=h.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,qt=h.div`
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
`,pa=h.button`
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
`;function ms(t,r){if(!r||r==="ALL")return!0;const u=it(t);if(r==="UNKNOWN")return u<=0;const C=Number(r);return!Number.isFinite(C)||C<=0?!0:u===C}function hs(t,r){if(!r||r==="ALL")return!0;const u=String((t==null?void 0:t.disk_type)||"").toLowerCase();return r==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(u):r==="NVME"?u.includes("nvme"):r==="SSD"?u.includes("ssd")||u.includes("nvme"):!0}function xs(t,r){if(!r||r==="ALL")return!0;const u=String((t==null?void 0:t.os_version)||"").toLowerCase();return r==="WIN11"?/windows\s*11/.test(u):r==="WIN10"?/windows\s*10/.test(u):r==="SERVER"?/server/.test(u):r==="OTHER"?!/windows\s*11/.test(u)&&!/windows\s*10/.test(u)&&!/server/.test(u):!0}const ye={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},ua={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",disk_total_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},gs=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function yt(t,r){if(r==null||r==="")return"—";const u=String(t||"").toLowerCase();if(u==="ram_total_mb"){const C=Number(r);if(Number.isFinite(C)&&C>0){const U=it({ram_total_mb:C});return U?`${U} GB (${C} MB)`:`${C} MB`}}if(u==="ram_total_gb"||u==="disk_total_gb"){const C=Number(r);if(Number.isFinite(C)&&C>0)return`${C} GB`}return String(r)}function bs(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function Be(t){let r=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function Ht(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function vs({token:t,units:r=[],allMachines:u=[],networkDevices:C=[],networkSyncNonce:U=0,softwareSyncNonce:Ue=0,hardwareSyncNonce:qe=0,initialTab:oe=null,onConsumeInitialTab:ne=null,unseenHardwareCount:b=0,onMarkHardwareChangesSeen:me=null,latestDiscoveryEvent:S=null,currentUser:M,latestAgentVersion:V="2.10.0-native-exe",onOpenMachineInMap:A,onOpenUnitInMap:He,onUpdateLocation:Nt,onRevokeMachine:q,onDeleteMachine:We,onRefreshFleet:he}){const[R,Q]=i.useState("EQUIPMENT"),[Ee,Ge]=i.useState(""),[L,Pe]=i.useState("ALL"),[j,ie]=i.useState("ALL"),[O,D]=i.useState("ALL"),[B,p]=i.useState("ALL"),[w,Ke]=i.useState("ALL"),[_e,Ve]=i.useState("ALL"),[Z,Re]=i.useState("ALL"),[J,le]=i.useState("ALL"),[xe,Qe]=i.useState("ALL"),[lt,dt]=i.useState(""),[De,Ye]=i.useState([]),[de,Ze]=i.useState("HARDWARE"),[Je,H]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[ct,Xe]=i.useState(0),[ge,pt]=i.useState(!1),[be,et]=i.useState(""),[Ne,T]=i.useState([]),[tt,E]=i.useState([]),[Y,ut]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[mt,Fe]=i.useState(!1),[X,Se]=i.useState(""),[we,ee]=i.useState("ALL"),[$e,at]=i.useState("ALL"),[Ce,St]=i.useState("ALPHA"),[wt,Le]=i.useState(null),[ke,st]=i.useState("INSTALLED"),[k,W]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[$t,ht]=i.useState(null),[z,te]=i.useState({open:!1,machine:null,busy:!1,error:""}),[P,I]=i.useState({open:!1,preset:"30D",startDate:"",endDate:"",unitId:"ALL",busy:!1,error:""}),Ie=(M==null?void 0:M.role)==="ADMIN_N2",xt=Ie||(M==null?void 0:M.role)==="TECH_N1",s=async()=>{if(t){pt(!0);try{const a=await K.getInventoryChanges(t,{category:de,limit:200});Ye(a.changes||[]),a.counts&&H(o=>({...o,...a.counts})),typeof a.latest_hardware_change_id=="number"&&Xe(a.latest_hardware_change_id)}catch{Ye([])}finally{pt(!1)}}};i.useEffect(()=>{s()},[t,de,qe]),i.useEffect(()=>{oe==="CHANGES"&&(Q("CHANGES"),ne==null||ne())},[oe,ne]),i.useEffect(()=>{R==="CHANGES"&&me&&me(ct)},[R,ct,me]);const l=async()=>{if(t){Fe(!0);try{const a=await K.getFleetSoftware(t,{unitId:we!=="ALL"?we:null,scope:$e!=="ALL"?$e:null});T(Array.isArray(a==null?void 0:a.catalog)?a.catalog:[]),E(Array.isArray(a==null?void 0:a.inventoried_machines_list)?a.inventoried_machines_list:[]),a!=null&&a.summary&&ut(a.summary)}catch{T([]),E([])}finally{Fe(!1)}}};i.useEffect(()=>{l()},[t,we,$e,Ue]);const v=i.useMemo(()=>{const a=X.trim().toLowerCase();return[...a?Ne.filter(n=>{const d=(n.versions||[]).join(" "),m=(n.machines||[]).map($=>$.hostname).join(" ");return`${n.software_name||""} ${n.publisher||""} ${d} ${m}`.toLowerCase().includes(a)}):Ne].sort((n,d)=>{if(Ce==="COUNT"){const m=Number(d.machine_count||0)-Number(n.machine_count||0);if(m!==0)return m}return g(n.software_name||"").localeCompare(g(d.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[Ne,X,Ce]),y=i.useMemo(()=>{const a=new Map;for(const o of r){const n=Qt(o),d=a.get(n)||{key:n,label:Wa(n),count:0};d.count+=1,a.set(n,d)}return[...a.values()].sort((o,n)=>o.key===Yt?1:n.key===Yt?-1:o.label.localeCompare(n.label,"pt-BR"))},[r]),_=i.useMemo(()=>L==="ALL"?r:r.filter(a=>Qt(a)===L),[r,L]),fe=i.useMemo(()=>new Set(_.map(a=>Number(a.id))),[_]),ce=i.useMemo(()=>u.filter(a=>!Number(a.is_revoked)),[u]),rt=i.useMemo(()=>u.filter(a=>Number(a.is_revoked)),[u]),Ct=i.useMemo(()=>{const a=new Map;for(const o of _)a.set(Number(o.id),{id:Number(o.id),name:g(o.name),code:o.code||"",neighborhood:Fa(o),total:0,normal:0,warning:0,critical:0,offline:0});for(const o of ce){const n=Number(o.unit_id);if(L!=="ALL"&&!fe.has(n))continue;a.has(n)||a.set(n,{id:n,name:g(o.unit_name||`Unidade #${n}`),code:"",neighborhood:g(o.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const d=a.get(n);d.total+=1,o.health_status==="CRITICAL"?d.critical+=1:o.health_status==="WARNING"?d.warning+=1:o.health_status==="OFFLINE"?d.offline+=1:d.normal+=1}return Array.from(a.values()).sort((o,n)=>n.total-o.total||o.name.localeCompare(n.name))},[_,ce,L,fe]),gt=i.useMemo(()=>{const a=new Map,o=j==="ALL"?_:_.filter(n=>Number(n.id)===Number(j));for(const n of o)for(const d of n.sectors||[])a.set(Number(d.id),{id:Number(d.id),unitId:Number(n.id),unitName:g(n.name),name:g(d.name),code:d.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const n of ce){if(L!=="ALL"&&!fe.has(Number(n.unit_id))||j!=="ALL"&&Number(n.unit_id)!==Number(j))continue;const d=Number(n.sector_id);a.has(d)||a.set(d,{id:d,unitId:Number(n.unit_id),unitName:g(n.unit_name||""),name:g(n.sector_name||`Setor #${d}`),code:n.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const m=a.get(d);m.total+=1,n.health_status==="CRITICAL"?m.critical+=1:n.health_status==="WARNING"?m.warning+=1:n.health_status==="OFFLINE"?m.offline+=1:m.normal+=1}return Array.from(a.values()).sort((n,d)=>d.total-n.total||n.name.localeCompare(d.name))},[_,ce,j,L,fe]),bt=Math.max(1,...Ct.map(a=>a.total)),ft=Math.max(1,...gt.map(a=>a.total)),G=i.useMemo(()=>{let a=0,o=0,n=0,d=0,m=0,f=0;for(const $ of ce){const c=Pt($);c==="LAPTOP"?f+=1:c==="DESKTOP"&&(m+=1),$.health_status==="OFFLINE"?n+=1:(a+=1,($.health_status==="WARNING"||$.health_status==="CRITICAL")&&(o+=1)),$.agent_version&&vt($.agent_version,V)&&(d+=1)}return{total:ce.length,online:a,attention:o,offline:n,outdated:d,desktops:m,laptops:f}},[ce,V]),ga=i.useMemo(()=>{if(j==="ALL")return _.flatMap(o=>(o.sectors||[]).map(n=>({...n,unitName:g(o.name)})));const a=_.find(o=>Number(o.id)===Number(j));return((a==null?void 0:a.sectors)||[]).map(o=>({...o,unitName:g(a.name)}))},[_,j]),{availableRamOptions:ba,hasUnknownRam:fa}=i.useMemo(()=>{const a=B==="REVOKED"?rt:ce,o=new Map;let n=!1;for(const m of a){const f=it(m);f>0?o.set(f,(o.get(f)||0)+1):n=!0}return{availableRamOptions:Array.from(o.entries()).sort((m,f)=>m[0]-f[0]).map(([m,f])=>({gb:m,count:f})),hasUnknownRam:n}},[ce,rt,B]),Te=i.useMemo(()=>{const a=Ee.trim().toLowerCase();return u.filter(o=>{if(L!=="ALL"&&!fe.has(Number(o.unit_id))||j!=="ALL"&&Number(o.unit_id)!==Number(j)||O!=="ALL"&&Number(o.sector_id)!==Number(O))return!1;if(B==="REVOKED"){if(!Number(o.is_revoked))return!1}else{if(Number(o.is_revoked))return!1;if(B==="ONLINE"){if(o.health_status==="OFFLINE")return!1}else if(B!=="ALL"&&o.health_status!==B)return!1}if(w!=="ALL"&&Pt(o)!==w||!ms(o,_e)||!hs(o,Z)||!xs(o,J))return!1;if(xe==="OUTDATED"){if(!vt(o.agent_version,V))return!1}else if(xe==="CURRENT"&&vt(o.agent_version,V))return!1;return!(a&&![o.hostname,o.logged_user,o.logged_user_display,Rt(o),o.ip_address,o.mac_address,o.serial_number,o.cpu_model,o.model,o.hardware_model,o.disk_type,o.os_version,o.unit_name,o.unit_neighborhood,o.sector_name,o.sector_code].map(d=>g(String(d||"")).toLowerCase()).join(" ").includes(a))})},[u,L,fe,j,O,B,w,_e,Z,J,xe,Ee,V]),Gt=i.useMemo(()=>{const a=be.trim().toLowerCase();return a?De.filter(o=>[o.hostname,o.unit_name,o.sector_name,o.field_name,ua[o.field_name],o.category_label,o.old_value,o.new_value,yt(o.field_name,o.old_value),yt(o.field_name,o.new_value)].map(n=>g(String(n||"")).toLowerCase()).join(" ").includes(a)):De},[De,be]),va=L!=="ALL"||j!=="ALL"||O!=="ALL"||B!=="ALL"||w!=="ALL"||_e!=="ALL"||Z!=="ALL"||J!=="ALL"||xe!=="ALL"||Ee.trim().length>0,Kt=j!=="ALL"?r.find(a=>Number(a.id)===Number(j)):null;function ja(a,o){var n;o&&((n=navigator.clipboard)==null||n.writeText(String(o)).catch(()=>{}),dt(a),setTimeout(()=>dt(d=>d===a?"":d),1400))}function ya(){const a=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],o=Te.map(c=>{var N;return[c.hostname,c.health_status==="OFFLINE"?"":c.logged_user||"",Rt(c),g(c.unit_name||""),g(c.sector_name||""),c.sector_code||"",((N=ye[c.health_status])==null?void 0:N.label)||c.health_status,Number(c.is_revoked)?"Sim":"Nao",c.ip_address||"",c.mac_address||"",c.os_version||"",c.model||c.hardware_model||"",c.serial_number||"",c.cpu_model||"",it(c)||"",c.disk_total_gb||"",Number(c.cpu_usage_pct||0).toFixed(1),Number(c.ram_usage_pct||0).toFixed(1),Number(c.disk_usage_pct||0).toFixed(1),c.agent_version||"",Ht(c.last_seen_at)]}),n=[a.map(Be).join(";"),...o.map(c=>c.map(Be).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(d),f=document.createElement("a");f.href=m;const $=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-inventario-${$}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function _a(){const a=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],o=v.map(c=>[g(c.software_name||""),g(c.publisher||"Nao informado"),(c.versions||[]).join(" | ")||"—",(c.scopes||[]).map(N=>N==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",c.machine_count||0,Number(c.avg_size_kb)>0?(Number(c.avg_size_kb)/1024).toFixed(1):"",(c.machines||[]).map(N=>`${N.hostname}${N.version?` [v${N.version}]`:""}`).join(", ")]),n=[a.map(Be).join(";"),...o.map(c=>c.map(Be).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(d),f=document.createElement("a");f.href=m;const $=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-softwares-${$}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function Na(a,o){const n=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],d=(o||[]).map(x=>{var ve;return[g(a.software_name||""),x.hostname||"",g(x.unit_name||""),g(x.sector_name||""),x.ip_address||"",((ve=ye[x.health_status])==null?void 0:ve.label)||x.health_status||""]}),m=[n.map(Be).join(";"),...d.map(x=>x.map(Be).join(";"))],f=new Blob([`\uFEFF${m.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),$=window.URL.createObjectURL(f),c=document.createElement("a");c.href=$;const N=String(a.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),pe=new Date().toISOString().slice(0,10);c.download=`pulso-rmm-sem-${N||"programa"}-${pe}.csv`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>window.URL.revokeObjectURL($),4e3)}function Sa(a){var o;W({open:!0,machine:a,unitId:String(a.unit_id||((o=r[0])==null?void 0:o.id)||""),sectorId:String(a.sector_id||""),busy:!1,error:""})}async function wa(){if(!k.machine||!k.unitId||!k.sectorId){W(a=>({...a,error:"Selecione a unidade e o setor de destino."}));return}W(a=>({...a,busy:!0,error:""}));try{await Nt(k.machine.id,{unitId:Number(k.unitId),sectorId:Number(k.sectorId)}),W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(a){W(o=>({...o,busy:!1,error:a.message||"Não foi possível mover a estação."}))}}async function $a(){if(!(!z.machine||!We)){te(a=>({...a,busy:!0,error:""}));try{await We(z.machine.id,{permanent:!0}),te({open:!1,machine:null,busy:!1,error:""})}catch(a){te(o=>({...o,busy:!1,error:a.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Ca(a){if(q){ht(a.id);try{await q(a.id,!Number(a.is_revoked))}finally{ht(null)}}}function La(){const a=new Date,o=new Date(a.getTime()-29*864e5);I({open:!0,preset:"30D",startDate:o.toISOString().slice(0,10),endDate:a.toISOString().slice(0,10),unitId:j!=="ALL"?String(j):"ALL",busy:!1,error:""})}async function ka(){var f,$;if(!t||P.busy)return;const{preset:a,startDate:o,endDate:n,unitId:d}=P;if(a==="CUSTOM"&&(!o||!n||o>n)){I(c=>({...c,error:"Informe uma data inicial e final válida."}));return}const m=window.open("","_blank","width=960,height=760");if(!m){I(c=>({...c,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{m.document.open(),m.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),m.document.close()}catch{}I(c=>({...c,busy:!0,error:""}));try{const c=await K.getExecutiveReport(t,{preset:a,startDate:a==="CUSTOM"?o:null,endDate:a==="CUSTOM"?n:null,unitId:d&&d!=="ALL"?d:null,neighborhood:(!d||d==="ALL")&&L!=="ALL"?L:null});K.auditExecutiveReportExport(t,{format:"PDF",preset:((f=c.period)==null?void 0:f.preset)||a,scope:(($=c.filters)==null?void 0:$.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const N=Ka(c);m.document.open(),m.document.write(N),m.document.close(),m.focus(),setTimeout(()=>{try{m.print()}catch{}},250),I(pe=>({...pe,open:!1,busy:!1,error:""}))}catch(c){try{m.close()}catch{}I(N=>({...N,busy:!1,error:c.message||"Não foi possível gerar o relatório de impressões."}))}}const Lt=r.find(a=>Number(a.id)===Number(k.unitId));return e.jsxs(es,{children:[e.jsxs(ts,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(se,{type:"button",onClick:()=>{he==null||he(),s(),l()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(Wt,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(se,{type:"button",onClick:La,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(Zt,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),e.jsxs(se,{type:"button",$primary:!0,onClick:R==="SOFTWARE"?_a:ya,disabled:R==="SOFTWARE"?v.length===0:Te.length===0,title:R==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Jt,{size:14}),e.jsxs("span",{children:["Exportar CSV (",R==="SOFTWARE"?v.length:Te.length,")"]})]})]})]}),e.jsx(ss,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(jt,{type:"button","data-inventory-tab":"EQUIPMENT",$active:R==="EQUIPMENT",onClick:()=>Q("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:Te.length})]}),e.jsxs(jt,{type:"button","data-inventory-tab":"SOFTWARE",$active:R==="SOFTWARE",onClick:()=>Q("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:Y.distinct_titles})]}),e.jsxs(jt,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:R==="NETWORK_DEVICES",onClick:()=>Q("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:C.length})]}),e.jsxs(jt,{type:"button","data-inventory-tab":"CHANGES",$active:R==="CHANGES",onClick:()=>Q("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),b>0&&e.jsx("span",{className:"t-badge",children:b})]})]})}),R!=="NETWORK_DEVICES"&&R!=="SOFTWARE"&&e.jsxs(e.Fragment,{children:[e.jsxs(xa,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(ue,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:G.total}),e.jsxs("span",{className:"k-sub",children:[G.desktops," Desk · ",G.laptops," Note · ",r.length," ",r.length===1?"unidade":"unidades"]})]}),e.jsxs(ue,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:G.online}),e.jsx("span",{className:"k-sub",children:G.total?`${Math.round(G.online/G.total*100)}% da frota`:"—"})]}),e.jsxs(ue,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:G.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(ue,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:G.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(ue,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:G.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",V.split("-")[0]]})]})]}),e.jsxs(as,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(na,{children:[e.jsxs(ia,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ia,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[j!=="ALL"&&e.jsx(Tt,{type:"button",onClick:()=>{ie("ALL"),D("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[Ct.length," unidades"]})]})]}),e.jsx(la,{children:Ct.map(a=>{const o=String(a.id)===String(j),n=G.total>0?Math.round(a.total/G.total*100):0,d=a.normal+a.warning+a.critical;return e.jsxs(da,{type:"button",$active:o,onClick:()=>{o?(ie("ALL"),D("ALL")):(ie(String(a.id)),D("ALL"))},title:`Clique para filtrar estações de ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),(a.neighborhood||a.code)&&e.jsxs("span",{className:"qr-sub",children:[a.neighborhood||a.code,a.neighborhood&&a.code?` · ${a.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[n,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/bt*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/bt*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/bt*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/bt*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Sem estações":`${d} ${d===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]}),e.jsxs(na,{children:[e.jsxs(ia,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ta,{size:14}),e.jsx("span",{children:Kt?`Setores — ${g(Kt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[O!=="ALL"&&e.jsx(Tt,{type:"button",onClick:()=>D("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[gt.length," setores"]})]})]}),e.jsx(la,{children:gt.length===0?e.jsx(Oe,{children:"Nenhum setor cadastrado nesta unidade."}):gt.map(a=>{const o=String(a.id)===String(O),n=a.normal+a.warning+a.critical;return e.jsxs(da,{type:"button",$active:o,onClick:()=>{o?D("ALL"):(ie(String(a.unitId)),D(String(a.id)))},title:`Clique para filtrar estações do setor ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),e.jsxs("span",{className:"qr-sub",children:[a.code,j==="ALL"&&a.unitName?` · ${a.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/ft*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/ft*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/ft*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/ft*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Vazio":`${n} ${n===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]})]})]}),R==="NETWORK_DEVICES"?e.jsx(Xa,{token:t,units:r,currentUser:M,networkSyncNonce:U,latestDiscoveryEvent:S,onOpenUnitInMap:He,onOpenMachineInMap:a=>{const o=u.find(n=>Number(n.id)===Number(a));o&&A&&A(o)}}):R==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(rs,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(ue,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:v.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(ue,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:Y.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(ue,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[Y.inventoried_machines,"/",Y.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(ue,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:Y.user_scope_installations}),e.jsx("span",{className:"k-sub",children:"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsxs(zt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(_t,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:X,onChange:a=>Se(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:we,onChange:a=>{ee(a.target.value),Le(null)},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:$e,onChange:a=>{at(a.target.value),Le(null)},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:Ce,onChange:a=>St(a.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(X.trim()||we!=="ALL"||$e!=="ALL")&&e.jsxs(se,{type:"button",onClick:()=>{Se(""),ee("ALL"),at("ALL"),Le(null)},children:[e.jsx(Ae,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsx(Mt,{"data-fleet-software-table":"true",children:e.jsx(Ot,{children:mt?e.jsx(Oe,{children:"Carregando catálogo de softwares instalados na frota..."}):v.length===0?e.jsx(Oe,{children:Ne.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(Bt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:v.map(a=>{const o=wt===a.key,n=a.versions||[],d=n.length===0?"—":n.length<=2?n.map(x=>`v${x}`).join(", "):`v${n[0]} (+${n.length-1} versões)`,m=(a.scopes||[]).includes("USER"),f=(a.scopes||[]).includes("MACHINE"),$=Number(a.avg_size_kb)>0?`${(Number(a.avg_size_kb)/1024).toFixed(Number(a.avg_size_kb)>=10240?0:1)} MB`:"—",c=new Set((a.machines||[]).map(x=>Number(x.machine_id))),N=tt.filter(x=>!c.has(Number(x.machine_id))),pe=()=>{Le(x=>x===a.key?null:(st("INSTALLED"),a.key))};return e.jsxs(za.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:pe,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:g(a.software_name)}),e.jsx("td",{style:{color:"#526058"},children:g(a.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:n.join(", "),children:d}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[f&&e.jsx(re,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),m&&e.jsx(re,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:$}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(os,{type:"button","data-software-expand-btn":"true",$open:o,onClick:x=>{x.stopPropagation(),pe()},children:[o?e.jsx(Ma,{size:13}):e.jsx(Oa,{size:13}),e.jsx("span",{className:"sw-cnt",children:a.machine_count}),e.jsx("span",{children:a.machine_count===1?"estação":"estações"})]}),N.length>0&&e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right"},children:["Falta em ",N.length]})]})]}),o&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(ns,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(pa,{type:"button","data-software-view-installed":"true",$active:ke==="INSTALLED",onClick:()=>st("INSTALLED"),children:["Instalado em (",a.machines.length,")"]}),e.jsxs(pa,{type:"button","data-software-view-missing":"true",$warn:!0,$active:ke==="MISSING",onClick:()=>st("MISSING"),children:["Não instalado em (",N.length,")"]})]}),ke==="MISSING"&&N.length>0&&e.jsxs(je,{type:"button",onClick:()=>Na(a,N),title:"Exportar estações sem este programa em CSV",children:[e.jsx(Jt,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]}),ke==="INSTALLED"?e.jsx("div",{className:"swm-grid",children:a.machines.map((x,ve)=>{const ot=ye[x.health_status]||ye.OFFLINE;return e.jsxs(ca,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const kt=u.find(Aa=>Number(Aa.id)===Number(x.machine_id))||{id:x.machine_id,unit_id:x.unit_id,sector_id:x.sector_id,hostname:x.hostname};A==null||A(kt)},title:`Abrir ${x.hostname} no Mapa 3D`,children:x.hostname}),e.jsxs("span",{className:"swm-loc",children:[g(x.unit_name||"Unidade")," ·"," ",g(x.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:x.version?`v${x.version}`:"Sem versão"}),e.jsx(re,{$bg:ot.bg,$color:ot.color,children:ot.label})]})]},`${x.machine_id}-${ve}`)})}):N.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",tt.length," estações sincronizadas já possuem este programa instalado."]}):e.jsx("div",{className:"swm-grid",children:N.map(x=>{const ve=ye[x.health_status]||ye.OFFLINE;return e.jsxs(ca,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const ot=u.find(kt=>Number(kt.id)===Number(x.machine_id))||{id:x.machine_id,unit_id:x.unit_id,sector_id:x.sector_id,hostname:x.hostname};A==null||A(ot)},title:`Abrir ${x.hostname} no Mapa 3D`,children:x.hostname}),e.jsxs("span",{className:"swm-loc",children:[g(x.unit_name||"Unidade")," ·"," ",g(x.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(re,{$bg:ve.bg,$color:ve.color,children:ve.label})]})]},`miss-${x.machine_id}`)})})]})})})]},a.key)})})]})})})]}):R==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(zt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(_t,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:Ee,onChange:a=>Ge(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:L,onChange:a=>{Pe(a.target.value),ie("ALL"),D("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",y.length,")"]}),y.map(a=>e.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:j,onChange:a=>{ie(a.target.value),D("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),_.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:O,onChange:a=>D(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),ga.map(a=>e.jsxs("option",{value:String(a.id),children:[g(a.name),j==="ALL"?` (${a.unitName})`:""]},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:B,onChange:a=>p(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"NORMAL",children:"Online (saudável)"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",rt.length,")"]})]}),e.jsxs(is,{type:"button","data-inventory-revoked-btn":"true",$active:B==="REVOKED",onClick:()=>p(a=>a==="REVOKED"?"ALL":"REVOKED"),title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(Xt,{size:13}),e.jsxs("span",{children:["Revogados (",rt.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:w,onChange:a=>Ke(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:_e,onChange:a=>Ve(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),ba.map(a=>e.jsxs("option",{value:String(a.gb),children:[a.gb," GB RAM (",a.count,")"]},a.gb)),fa&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:Z,onChange:a=>Re(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:J,onChange:a=>le(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:xe,onChange:a=>Qe(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),va&&e.jsx(Tt,{type:"button",onClick:()=>{Ge(""),Pe("ALL"),ie("ALL"),D("ALL"),p("ALL"),Ke("ALL"),Ve("ALL"),Re("ALL"),le("ALL"),Qe("ALL")},children:"Limpar filtros"})]}),e.jsx(Mt,{children:e.jsx(Ot,{children:Te.length===0?e.jsx(Oe,{children:B==="REVOKED"&&rt.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(Bt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:Te.map(a=>{const o=ye[a.health_status]||ye.OFFLINE,n=a.agent_version&&vt(a.agent_version,V),d=!!Number(a.is_revoked),m=Pt(a),f=Rt(m),$=`ip-${a.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>!d&&(A==null?void 0:A(a)),style:d?{cursor:"default"}:void 0,title:d?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir esta estação no mapa",children:[e.jsx("span",{children:a.hostname}),e.jsx(re,{$bg:m==="LAPTOP"?"rgba(37, 99, 235, 0.11)":m==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:m==="LAPTOP"?"#1D4ED8":m==="SERVER"?"#6D28D9":"#475569",children:f}),d&&e.jsx(re,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:a.os_version||"",children:a.health_status!=="OFFLINE"&&a.logged_user?`${a.logged_user} · ${a.os_version||"Windows"}`:a.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(a.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[g(a.sector_name||"—"),a.sector_code?` · ${a.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(re,{$bg:o.bg,$color:o.color,children:[e.jsx("i",{}),o.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(a.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(a.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(a.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(ps,{type:"button",onClick:()=>ja($,a.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:a.ip_address||"—"}),lt===$?e.jsx(ha,{size:12}):e.jsx(Ba,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:a.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const c=it(a)||null,N=a.model||a.hardware_model||a.cpu_model||"—",pe=[c?`${c}GB RAM`:null,a.disk_total_gb?`${a.disk_total_gb}GB${a.disk_type&&a.disk_type!=="UNKNOWN"?` ${a.disk_type}`:""}`:null,a.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${N}${a.cpu_model&&N!==a.cpu_model?` · ${a.cpu_model}`:""}`,children:N}),e.jsx("div",{className:"sub-line mono",title:pe,children:pe||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(re,{$bg:n?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:n?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(a.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Ht(a.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(us,{children:[!d&&e.jsxs(je,{type:"button",$accent:!0,onClick:()=>A==null?void 0:A(a),title:"Focar estação no mapa",children:[e.jsx(ma,{size:12}),e.jsx("span",{children:"Mapa"})]}),!d&&xt&&e.jsxs(je,{type:"button",onClick:()=>Sa(a),title:"Mover estação de unidade ou setor",children:[e.jsx(Ua,{size:12}),e.jsx("span",{children:"Mover"})]}),Ie&&e.jsxs(je,{type:"button","data-inventory-reactivate-btn":d?"true":void 0,$danger:!d,$accent:d,disabled:$t===a.id,onClick:()=>Ca(a),title:d?"Reativar comunicação do agente e restaurar no Mapa 3D":"Revogar credencial do agente",children:[d?e.jsx(qa,{size:12}):e.jsx(Xt,{size:12}),e.jsx("span",{children:d?"Reativar":"Revogar"})]}),d&&Ie&&We&&e.jsxs(je,{type:"button","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>te({open:!0,machine:a,busy:!1,error:""}),title:"Excluir definitivamente esta estação e todo o histórico do banco",children:[e.jsx(Ha,{size:12}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})]},a.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(ls,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:gs.map(a=>e.jsxs(ds,{type:"button",role:"tab","aria-selected":de===a.key,$active:de===a.key,$warn:a.key==="HARDWARE"&&Number(Je.DOWNGRADE||0)>0,onClick:()=>Ze(a.key),children:[e.jsx("span",{children:a.label}),e.jsx("span",{className:"p-count",children:Number(Je[a.key]||0)})]},a.key))}),e.jsx(zt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(_t,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:be,onChange:a=>et(a.target.value)})]})}),e.jsx(Mt,{children:e.jsx(Ot,{children:ge?e.jsx(Oe,{children:"Carregando histórico de alterações de hardware..."}):Gt.length===0?e.jsx(Oe,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(Bt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Gt.map(a=>{const o=bs(a),n=u.find(d=>Number(d.id)===Number(a.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Ht(a.changed_at)}),e.jsx("td",{children:n&&A?e.jsx(cs,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>A(n),children:a.hostname||`PC #${a.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:a.hostname||`PC #${a.machine_id}`})}),e.jsxs("td",{children:[g(a.unit_name||"—"),a.sector_name?` · ${g(a.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(re,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:ua[a.field_name]||a.field_name})}),e.jsx("td",{children:e.jsx(re,{$bg:o.bg,$color:o.color,children:o.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:yt(a.field_name,a.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:yt(a.field_name,a.new_value)})]})]},a.id)})})]})})})]}),k.open&&k.machine&&e.jsx(Ut,{onClick:()=>!k.busy&&W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(qt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",k.machine.hostname]}),e.jsx(je,{type:"button",onClick:()=>W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Ae,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:k.unitId,onChange:a=>{const o=a.target.value,n=r.find(d=>Number(d.id)===Number(o));W(d=>{var m,f;return{...d,unitId:o,sectorId:String(((f=(m=n==null?void 0:n.sectors)==null?void 0:m[0])==null?void 0:f.id)||"")}})},children:r.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:k.sectorId,onChange:a=>W(o=>({...o,sectorId:a.target.value})),children:((Lt==null?void 0:Lt.sectors)||[]).map(a=>e.jsxs("option",{value:String(a.id),children:[g(a.name)," (",a.code,")"]},a.id))})]}),k.error&&e.jsx("div",{className:"m-err",children:k.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(se,{type:"button",disabled:k.busy,onClick:()=>W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(se,{type:"button",$primary:!0,disabled:k.busy,onClick:wa,children:k.busy?"Movendo...":"Salvar localização"})]})]})}),z.open&&z.machine&&e.jsx(Ut,{onClick:()=>!z.busy&&te({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(qt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",z.machine.hostname,"?"]}),e.jsx(je,{type:"button",onClick:()=>!z.busy&&te({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Ae,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:z.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),z.error&&e.jsx("div",{className:"m-err",children:z.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(se,{type:"button",disabled:z.busy,onClick:()=>te({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(se,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:z.busy,onClick:$a,children:z.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),P.open&&e.jsx(Ut,{onClick:()=>!P.busy&&I(a=>({...a,open:!1,error:""})),children:e.jsxs(qt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(je,{type:"button",onClick:()=>!P.busy&&I(a=>({...a,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(Ae,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Consolida páginas impressas, trabalhos e falhas por unidade, impressora e usuário no padrão LGPD (A4 pronto para salvar em PDF)."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:P.preset,onChange:a=>I(o=>({...o,preset:a.target.value,error:""})),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),P.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:P.startDate,onChange:a=>I(o=>({...o,startDate:a.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:P.endDate,onChange:a=>I(o=>({...o,endDate:a.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:P.unitId,onChange:a=>I(o=>({...o,unitId:a.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:L!=="ALL"?`Todas do bairro ${L} (${unitsForPicker.length})`:`Todas as unidades (${r.length})`}),(L!=="ALL"?unitsForPicker:r).map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]})]}),P.error&&e.jsx("div",{className:"m-err",children:P.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(se,{type:"button",disabled:P.busy,onClick:()=>I(a=>({...a,open:!1,error:""})),children:"Cancelar"}),e.jsxs(se,{type:"button",$primary:!0,disabled:P.busy,onClick:ka,children:[e.jsx(Zt,{size:14}),e.jsx("span",{children:P.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{vs as InventoryView};
