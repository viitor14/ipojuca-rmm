import{f as b,r as i,A as K,j as e,B as Nt,C as Be,E as Wt,G as kt,H as Ia,J as Et,K as Vt,L as Ra,N as ha,O as Fa,P as Ce,l as Da,Q as xa,h,T as Qt,U as Yt,V as Ta,a as Pt,X as jt,Y as ct,d as Zt,Z as It,_ as Jt,$ as Xt,a0 as za,a1 as Ma,R as Oa,a2 as Ba,a3 as Ua,a4 as ea,a5 as qa,a6 as Ha,a7 as Wa,a8 as Ga,a9 as Ka}from"./index-C47TUhtS.js";function te(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ta(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Va(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?String(t):r.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Qa(t){var re,oe,f,ue;const r=(t==null?void 0:t.printing)||{},u=Array.isArray(t==null?void 0:t.by_unit_consolidated)?[...t.by_unit_consolidated]:[],C=Number(r.total_pages||0),q=u.sort((S,B)=>Number(B.printed_pages||0)-Number(S.printed_pages||0)).map(S=>{const B=Number(S.printed_pages||0),V=C>0?(B/C*100).toFixed(1):"0.0";return`<tr>
        <td><strong>${te(b(S.name||"—"))}</strong></td>
        <td>${te(b(S.neighborhood||"Ipojuca"))}</td>
        <td class="num">${Number(S.total_network_devices||0)}</td>
        <td class="num">${V}%</td>
        <td class="num"><strong>${B.toLocaleString("pt-BR")}</strong></td>
      </tr>`}).join(""),We=(r.by_printer||[]).map(S=>`<tr>
        <td><strong>${te(b(S.name||"—"))}</strong></td>
        <td>${te(b(S.unit_name||"—"))}</td>
        <td>${te(S.address||"—")}</td>
        <td class="num">${S.min_toner_pct!==null&&S.min_toner_pct!==void 0?`${S.min_toner_pct}%`:"—"}</td>
        <td class="num">${Number(S.jobs_count||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(S.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),Ge=(r.by_user||[]).map(S=>`<tr>
        <td><strong>${te(S.user_name||"—")}</strong></td>
        <td>${te((S.machines||[]).join(", ")||"—")}</td>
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
      <div class="subtitle">Escopo: ${te(b(((re=t==null?void 0:t.filters)==null?void 0:re.scope_label)||"Rede completa"))} · Período: ${te(((oe=t==null?void 0:t.period)==null?void 0:oe.label)||"")} (${ta((f=t==null?void 0:t.period)==null?void 0:f.start_iso)} a ${ta((ue=t==null?void 0:t.period)==null?void 0:ue.end_iso)})</div>
    </div>
    <div class="meta">
      <div>Emitido por: <strong>${te((t==null?void 0:t.generated_by)||"Pulso RMM")}</strong></div>
      <div>Em: ${Va(t==null?void 0:t.generated_at)}</div>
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
      <tbody>${q||'<tr><td colspan="5">Nenhuma unidade encontrada no escopo selecionado.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>2. Quantidade de Impressões por Impressora (${(r.by_printer||[]).length})</h2>
    <table>
      <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
      <tbody>${We||'<tr><td colspan="6">Nenhuma impressão por impressora auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>3. Quantidade de Impressões por Usuário (${(r.by_user||[]).length})</h2>
    <table>
      <thead><tr><th>Usuário</th><th>Estações Utilizadas</th><th class="num">Trabalhos</th><th class="num">Falhas</th><th class="num">Páginas</th></tr></thead>
      <tbody>${Ge||'<tr><td colspan="5">Nenhuma impressão por usuário auditada no período.</td></tr>'}</tbody>
    </table>
  </section>

  <footer>
    <span>Conformidade LGPD — Auditoria estritamente quantitativa (usuário, estação, impressora e páginas; títulos/conteúdos de documentos não são coletados).</span>
    <span>Pulso RMM · Prefeitura de Ipojuca</span>
  </footer>
</body>
</html>`}const Ya=h.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Za=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,dt=h.div`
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
`,Ja=h.div`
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
`,aa=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,sa=h.table`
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
`,Xa=h.div`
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
`,ra=h.span`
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
`,es=h.div`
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
`,oa=h.div`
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
`,Rt=h.div`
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
`,Dt=h.div`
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
`,Ue=h.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,na={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function ts({token:t,units:r=[],currentUser:u,networkSyncNonce:C=0,latestDiscoveryEvent:q=null,onOpenUnitInMap:We,onOpenMachineInMap:Ge}){var T,Me,gt,nt,it;const[re,oe]=i.useState([]),[f,ue]=i.useState(null),[S,B]=i.useState({}),[V,E]=i.useState(!0),[Ke,St]=i.useState(""),[H,Ve]=i.useState("ALL"),[me,P]=i.useState("ALL"),[Q,Le]=i.useState("ALL"),[Qe,L]=i.useState(null),[Ae,_]=i.useState(null),[ne,U]=i.useState(!1),[I,z]=i.useState(null),[p,w]=i.useState(na),[Ye,ve]=i.useState(!1),[Ze,Z]=i.useState(""),[ke,J]=i.useState(!1),[ie,he]=i.useState(""),[Ee,Je]=i.useState("AUTO"),[Xe,Pe]=i.useState(""),[pt,je]=i.useState(!1),[ut,_e]=i.useState(!1),[et,tt]=i.useState([]),[k,wt]=i.useState(null),[Ie,X]=i.useState(null),[$t,le]=i.useState(!1),[Re,at]=i.useState(""),[M,xe]=i.useState(null),[R,ye]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[st,Ne]=i.useState(!1),[Fe,Y]=i.useState(null),Se=(u==null?void 0:u.role)==="TECH_N1"||(u==null?void 0:u.role)==="ADMIN_N2",we=(u==null?void 0:u.role)==="ADMIN_N2",ee=i.useCallback(async()=>{if(t)try{const s=await K.getNetworkDevices(t);oe(s.devices||[]),ue(s.summary||null),B(s.unit_probes||{})}catch(s){_({err:!0,text:s.message||"Erro ao carregar ativos de rede."})}finally{E(!1)}},[t]);i.useEffect(()=>{ee()},[ee,C]),i.useEffect(()=>{!q||!ke||Number(q.unit_id)===Number(ie)&&(tt(q.discovered||[]),_e(!1),X({err:!1,text:`Varredura concluída pela sonda ${q.probe_hostname}: ${(q.discovered||[]).length} ativo(s) encontrado(s).`}))},[q,ke,ie]);const rt=i.useMemo(()=>{const s=r.find(l=>Number(l.id)===Number(p.unit_id));return(s==null?void 0:s.sectors)||[]},[r,p.unit_id]),mt=i.useMemo(()=>{const s=Ke.trim().toLowerCase();return re.filter(l=>{if(H!=="ALL"&&Number(l.unit_id)!==Number(H)||me!=="ALL"&&l.device_type!==me)return!1;if(Q!=="ALL"){if(Q==="ATTENTION"){if(l.health_status!=="WARNING"&&l.health_status!=="CRITICAL")return!1}else if(l.health_status!==Q)return!1}return s?String(l.name||"").toLowerCase().includes(s)||String(l.ip_address||"").toLowerCase().includes(s)||String(l.hostname||"").toLowerCase().includes(s)||String(l.mac_address||"").toLowerCase().includes(s)||String(l.vendor||"").toLowerCase().includes(s)||String(l.model||"").toLowerCase().includes(s)||String(l.unit_name||"").toLowerCase().includes(s)||String(l.sector_name||"").toLowerCase().includes(s):!0})},[re,Ke,H,me,Q]),ot=(s=null)=>{var g;const l=(s==null?void 0:s.unit_id)||(H!=="ALL"?Number(H):((g=r[0])==null?void 0:g.id)||"");z(null),Z(""),w({...na,unit_id:String(l),sector_id:"",name:(s==null?void 0:s.name)||"",device_type:(s==null?void 0:s.device_type)||"PRINTER",ip_address:(s==null?void 0:s.ip_address)||"",hostname:(s==null?void 0:s.hostname)||"",vendor:(s==null?void 0:s.vendor)||"",model:(s==null?void 0:s.model)||"",mac_address:(s==null?void 0:s.mac_address)||"",snmp_community:"public"}),U(!0)},De=s=>{z(s),Z(""),w({unit_id:String(s.unit_id),sector_id:s.sector_id?String(s.sector_id):"",name:s.name||"",device_type:s.device_type||"PRINTER",ip_address:s.ip_address||"",hostname:s.hostname||"",vendor:s.vendor||"",model:s.model||"",mac_address:s.mac_address||"",check_mode:s.check_mode||"AUTO",snmp_enabled:!!s.snmp_enabled,snmp_version:s.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(s.poll_interval_sec||60),toner_warn_pct:Number(s.toner_warn_pct??15),toner_crit_pct:Number(s.toner_crit_pct??5),sync_approved_printer:!!s.sync_approved_printer}),U(!0)},Te=async s=>{s.preventDefault();const l=p.ip_address.trim(),g=p.hostname.trim();if(!l&&!g){Z("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}ve(!0),Z("");try{const j={unit_id:Number(p.unit_id),sector_id:p.sector_id?Number(p.sector_id):null,name:p.name.trim(),device_type:p.device_type,ip_address:l||null,hostname:g||null,vendor:p.vendor.trim()||null,model:p.model.trim()||null,mac_address:p.mac_address.trim()||null,check_mode:p.check_mode,snmp_enabled:p.snmp_enabled,snmp_version:p.snmp_version,poll_interval_sec:Number(p.poll_interval_sec||60),toner_warn_pct:Number(p.toner_warn_pct||15),toner_crit_pct:Number(p.toner_crit_pct||5),sync_approved_printer:p.sync_approved_printer};p.snmp_community.trim()&&(j.snmp_community=p.snmp_community.trim()),I?(await K.updateNetworkDevice(t,I.id,j),_({err:!1,text:`Ativo "${j.name}" atualizado com sucesso.`})):(await K.createNetworkDevice(t,j),_({err:!1,text:`Ativo "${j.name}" cadastrado e agendado para 1ª sondagem imediata.`})),U(!1),await ee()}catch(j){Z(j.message||"Falha ao salvar ativo de rede.")}finally{ve(!1)}},ze=i.useCallback(async s=>{if(s){je(!0);try{const l=await K.getDiscoveredNetworkDevices(t,s);tt(l.discovered||[]),wt(l.probe||null)}catch(l){X({err:!0,text:l.message})}finally{je(!1)}}},[t]),A=()=>{var l;const s=String(H!=="ALL"?H:((l=r[0])==null?void 0:l.id)||"");he(s),Je("AUTO"),Pe(""),X(null),_e(!1),J(!0),s&&ze(s)},W=async()=>{var s,l;if(ie){_e(!0),X(null);try{const g=await K.triggerUnitNetworkDiscovery(t,ie,{subnet_cidr:Xe.trim()||null,probe_machine_id:Ee!=="AUTO"?Number(Ee):null});X({err:!1,text:`Descoberta enviada para a sonda ${((s=g.probe_machine)==null?void 0:s.hostname)||""} (${((l=g.probe_machine)==null?void 0:l.ip_address)||"LAN"}). Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(g){_e(!1),X({err:!0,text:g.message})}}},ht=i.useCallback(async s=>{var l,g,j;if(s){Y(null);try{const y=await K.getUnitProbeSettings(t,s);xe(y),ye({probe_mode:((l=y.settings)==null?void 0:l.probe_mode)||"AUTO",preferred_machine_id:(g=y.settings)!=null&&g.preferred_machine_id?String(y.settings.preferred_machine_id):"",subnet_cidr:((j=y.settings)==null?void 0:j.subnet_cidr)||"",default_snmp_community:""})}catch(y){Y({err:!0,text:y.message})}}},[t]),xt=()=>{var l;const s=String(H!=="ALL"?H:((l=r[0])==null?void 0:l.id)||"");at(s),le(!0),s&&ht(s)},O=async s=>{if(s.preventDefault(),!!Re){Ne(!0),Y(null);try{const l={probe_mode:R.probe_mode,preferred_machine_id:R.preferred_machine_id?Number(R.preferred_machine_id):null,subnet_cidr:R.subnet_cidr.trim()||null};R.default_snmp_community.trim()&&(l.default_snmp_community=R.default_snmp_community.trim());const g=await K.updateUnitProbeSettings(t,Re,l);xe(g),Y({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await ee()}catch(l){Y({err:!0,text:l.message})}finally{Ne(!1)}}},de=async(s,l)=>{var g;s.stopPropagation();try{const j=await K.probeNetworkDeviceNow(t,l);_({err:!1,text:`Sondagem imediata agendada na sonda ${((g=j.probe_machine)==null?void 0:g.hostname)||"da unidade"}.`})}catch(j){_({err:!0,text:j.message})}},F=s=>{const l=s.metrics||{};if(s.device_type==="PRINTER"){const g=Number(s.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[s.queue_count," na fila"]}):null,j=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[l.page_count?`${Number(l.page_count).toLocaleString("pt-BR")} págs`:"",l.page_count&&Number(s.pages_today||0)>0?" · ":"",Number(s.pages_today||0)>0?`${s.pages_today} hoje`:"",g]});if(l.min_toner_pct!==null&&l.min_toner_pct!==void 0){const y=Number(l.min_toner_pct),$e=y<=Number(s.toner_crit_pct??5)?"#C81E1E":y<=Number(s.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(es,{$color:$e,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${y}%`}})}),e.jsxs("span",{className:"txt",children:[y,"%"]})]}),j]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:l.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(s.pages_today||0)>0||Number(s.queue_count||0)>0)&&j]})}return s.device_type==="SWITCH"||s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?l.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[l.ports_up??0,"/",l.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):s.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:l.on_battery?"#C81E1E":"#166534"},children:l.on_battery?"Em bateria":"Rede elétrica"}),l.battery_pct!==null&&l.battery_pct!==void 0?` · ${l.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(l.open_ports)&&l.open_ports.length>0?`Portas ${l.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Ya,{"data-network-devices-view":"true",children:[e.jsxs(Za,{children:[e.jsxs(dt,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(f==null?void 0:f.total)??re.length}),e.jsxs("span",{className:"k-sub",children:[((T=f==null?void 0:f.by_type)==null?void 0:T.PRINTER)||0," imp · ",(((Me=f==null?void 0:f.by_type)==null?void 0:Me.SWITCH)||0)+(((gt=f==null?void 0:f.by_type)==null?void 0:gt.ROUTER)||0)," rede · ",((nt=f==null?void 0:f.by_type)==null?void 0:nt.UPS)||0," nobreak"]})]}),e.jsxs(dt,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(f==null?void 0:f.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(dt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((f==null?void 0:f.warning)??0)+((f==null?void 0:f.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(f==null?void 0:f.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(dt,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(f==null?void 0:f.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(dt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(f==null?void 0:f.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",r.length," unidade(s)"]})]})]}),Ae&&e.jsx(Ue,{$err:Ae.err,children:Ae.text}),e.jsxs(Ja,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(Nt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:Ke,onChange:s=>St(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:H,onChange:s=>Ve(s.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:me,onChange:s=>P(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(Be).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:Q,onChange:s=>Le(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(D,{type:"button",onClick:ee,title:"Atualizar lista",children:[e.jsx(Wt,{size:14})," Atualizar"]}),Se&&e.jsxs(D,{type:"button",onClick:A,"data-netdev-action":"discover",children:[e.jsx(kt,{size:14})," Descobrir na LAN"]}),we&&e.jsxs(D,{type:"button",onClick:xt,"data-netdev-action":"probes",children:[e.jsx(Ia,{size:14})," Sondas"]}),Se&&e.jsxs(D,{type:"button",$primary:!0,onClick:()=>ot(),"data-netdev-action":"create",children:[e.jsx(Et,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(aa,{children:V?e.jsx(oa,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):mt.length===0?e.jsxs(oa,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),Se&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(D,{type:"button",onClick:A,children:[e.jsx(kt,{size:14})," Descobrir na LAN"]}),e.jsxs(D,{type:"button",$primary:!0,onClick:()=>ot(),children:[e.jsx(Et,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(sa,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:mt.map(s=>{const l=Be[s.device_type]||Be.OTHER,g=s.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Vt[s.health_status]||Vt.UNKNOWN,j=S[s.unit_id];return e.jsxs("tr",{onClick:()=>L(s.id),"data-netdev-row":s.id,children:[e.jsx("td",{children:e.jsxs(Xa,{$tint:l.color,children:[e.jsx("span",{className:"ico-box",children:Ra(s.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:s.name}),e.jsxs("div",{className:"meta",children:[l.short,s.vendor||s.model?` · ${[s.vendor,s.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:s.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:s.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(ha,{size:11})," ",s.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:s.ip_address||s.hostname||"Aguardando DHCP"}),s.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:s.hostname&&s.ip_address?`${s.hostname}${s.mac_address?` · ${s.mac_address}`:""}`:s.mac_address||(s.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:F(s)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:s.latency_ms!==null&&s.latency_ms!==void 0?`${s.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:j!=null&&j.elected_machine?`Sonda: ${j.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(ra,{$bg:g.bg,$fg:g.fg,$dot:g.dot,children:[e.jsx("span",{className:"dot"}),g.label]})}),e.jsx("td",{style:{textAlign:"right"},children:Se&&e.jsxs(D,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:y=>de(y,s.id),children:[e.jsx(Wt,{size:12})," Testar"]})})]},s.id)})})]})}),Qe&&e.jsx(Fa,{token:t,deviceId:Qe,currentUser:u,syncNonce:C,onClose:()=>L(null),onEditDevice:s=>{L(null),De(s)},onDeletedDevice:()=>{L(null),ee()},onUpdatedDevice:()=>ee(),onOpenUnitInMap:We,onOpenProbeMachine:Ge}),ne&&e.jsx(Rt,{onClick:()=>U(!1),children:e.jsxs(Ft,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:I?`Editar ativo: ${I.name}`:"Cadastrar ativo de rede"}),e.jsx(D,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>U(!1),children:e.jsx(Ce,{size:14})})]}),e.jsxs("form",{onSubmit:Te,children:[e.jsxs("div",{className:"m-body",children:[Ze&&e.jsx(Ue,{$err:!0,children:Ze}),e.jsxs(Dt,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:p.unit_id,onChange:s=>w({...p,unit_id:s.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:p.sector_id,onChange:s=>w({...p,sector_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),rt.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:p.device_type,onChange:s=>w({...p,device_type:s.target.value}),children:Object.entries(Be).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:p.name,onChange:s=>w({...p,name:s.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:p.hostname,onChange:s=>w({...p,hostname:s.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",p.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!p.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:p.ip_address,onChange:s=>w({...p,ip_address:s.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:p.check_mode,onChange:s=>w({...p,check_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:p.mac_address,onChange:s=>w({...p,mac_address:s.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:p.vendor,onChange:s=>w({...p,vendor:s.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:p.model,onChange:s=>w({...p,model:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:I?"(deixe vazio para manter atual)":"public",value:p.snmp_community,onChange:s=>w({...p,snmp_community:s.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:p.poll_interval_sec,onChange:s=>w({...p,poll_interval_sec:s.target.value})})]}),p.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:p.toner_warn_pct,onChange:s=>w({...p,toner_warn_pct:s.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:p.toner_crit_pct,onChange:s=>w({...p,toner_crit_pct:s.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:p.sync_approved_printer,onChange:s=>w({...p,sync_approved_printer:s.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(D,{type:"button",onClick:()=>U(!1),children:"Cancelar"}),e.jsx(D,{type:"submit",$primary:!0,disabled:Ye,children:Ye?"Salvando...":I?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),ke&&e.jsx(Rt,{onClick:()=>J(!1),children:e.jsxs(Ft,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(D,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>J(!1),children:e.jsx(Ce,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Dt,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:ie,onChange:s=>{he(s.target.value),Je("AUTO"),ze(s.target.value)},children:r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Computador Sonda (Sub-rede)",e.jsxs("select",{value:Ee,onChange:s=>Je(s.target.value),children:[e.jsxs("option",{value:"AUTO",children:["Automático (",k!=null&&k.elected_machine?`${k.elected_machine.hostname} · ${k.elected_machine.ip_address||"LAN"}`:"Sonda eleita",")"]}),((k==null?void 0:k.candidates)||[]).filter(s=>String(s.health_status||"").toUpperCase()!=="OFFLINE").map(s=>{const l=String(s.ip_address||"").trim().split("."),g=l.length===4?` · sub-rede ${l[0]}.${l[1]}.${l[2]}.0/24`:"";return e.jsxs("option",{value:String(s.id),children:[s.hostname," (",s.ip_address||"sem IP",g,")"]},s.id)})]})]}),e.jsxs("label",{className:"full",children:["Sub-rede /24 (opcional — vazio usa a rede da sonda escolhida)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:Xe,onChange:s=>Pe(s.target.value)})]})]}),e.jsx("p",{style:{margin:"0",fontSize:"0.74rem",color:"#64748B",lineHeight:1.4},children:"No monitoramento contínuo após cadastrar o equipamento, o servidor direciona cada impressora automaticamente para um PC ONLINE na mesma sub-rede /24, evitando falso offline quando há múltiplas redes na unidade."}),k&&e.jsx(Ue,{$err:!k.elected_machine,children:k.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",k.elected_machine.hostname," (",k.elected_machine.ip_address," · v",k.elected_machine.agent_version,")",!k.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Da,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),Ie&&e.jsx(Ue,{$err:Ie.err,children:Ie.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:pt?"Carregando resultados...":`${et.length} equipamento(s) descoberto(s)`}),e.jsxs(D,{type:"button",$primary:!0,disabled:ut||!(k!=null&&k.elected_machine),onClick:W,children:[e.jsx(kt,{size:14})," ",ut?"Varrendo LAN...":"Iniciar varredura"]})]}),et.length>0&&e.jsx(aa,{children:e.jsxs(sa,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:et.map(s=>{const l=Be[s.suggested_type]||Be.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[s.ip_address,s.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:s.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:l.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.vendor,s.model||s.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(s.open_ports||[]).join(", ")||"—",s.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:s.already_monitored?e.jsxs(ra,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(xa,{size:11})," Monitorado"]}):e.jsxs(D,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{J(!1);const g=String(s.hostname_hint||"").trim(),j=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(g)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(g)?g:"";ot({unit_id:Number(ie),device_type:s.suggested_type,ip_address:s.ip_address,hostname:j,mac_address:s.mac_address||"",vendor:s.vendor||"",model:s.model||"",name:s.hostname_hint||`${l.short} ${s.vendor||s.ip_address}`.trim()})},children:[e.jsx(Et,{size:12})," Monitorar"]})})]},s.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(D,{type:"button",onClick:()=>J(!1),children:"Fechar"})})]})}),$t&&e.jsx(Rt,{onClick:()=>le(!1),children:e.jsxs(Ft,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(D,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>le(!1),children:e.jsx(Ce,{size:14})})]}),e.jsxs("form",{onSubmit:O,children:[e.jsxs("div",{className:"m-body",children:[Fe&&e.jsx(Ue,{$err:Fe.err,children:Fe.text}),e.jsxs(Dt,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:Re,onChange:s=>{at(s.target.value),ht(s.target.value)},children:r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:R.probe_mode,onChange:s=>ye({...R,probe_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:R.preferred_machine_id,onChange:s=>ye({...R,preferred_machine_id:s.target.value}),disabled:R.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),((M==null?void 0:M.candidates)||[]).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",s.ip_address," · ",s.health_status,")"]},s.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:R.subnet_cidr,onChange:s=>ye({...R,subnet_cidr:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(it=M==null?void 0:M.settings)!=null&&it.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:R.default_snmp_community,onChange:s=>ye({...R,default_snmp_community:s.target.value})})]})]}),M&&e.jsx(Ue,{$err:!M.elected_machine,children:M.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",M.elected_machine.hostname," (",M.elected_machine.ip_address,") · ",M.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(D,{type:"button",onClick:()=>le(!1),children:"Fechar"}),e.jsx(D,{type:"submit",$primary:!0,disabled:st,children:st?"Salvando...":"Salvar configuração"})]})]})]})})]})}const as=h.div`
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
`,ss=h.div`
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
`,ae=h.button`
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
`,ga=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,pe=h.div`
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
`,rs=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,ia=h.div`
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
`,la=h.div`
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
`,da=h.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,ca=h.button`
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
`,os=h.div`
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
`,ns=h(ga)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,is=h.button`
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
`,ls=h.div`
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
`,pa=h.div`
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
`,_t=h.button`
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
`,ds=h.button`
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
`,cs=h.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,ps=h.button`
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
`,us=h.button`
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
`,se=h.span`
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
`,ms=h.button`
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
`,hs=h.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,be=h.button`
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
`,qe=h.div`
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
`,ua=h.button`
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
`;function xs(t,r){if(!r||r==="ALL")return!0;const u=ct(t);if(r==="UNKNOWN")return u<=0;const C=Number(r);return!Number.isFinite(C)||C<=0?!0:u===C}function gs(t,r){if(!r||r==="ALL")return!0;const u=String((t==null?void 0:t.disk_type)||"").toLowerCase();return r==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(u):r==="NVME"?u.includes("nvme"):r==="SSD"?u.includes("ssd")||u.includes("nvme"):!0}function bs(t,r){if(!r||r==="ALL")return!0;const u=String((t==null?void 0:t.os_version)||"").toLowerCase();return r==="WIN11"?/windows\s*11/.test(u):r==="WIN10"?/windows\s*10/.test(u):r==="SERVER"?/server/.test(u):r==="OTHER"?!/windows\s*11/.test(u)&&!/windows\s*10/.test(u)&&!/server/.test(u):!0}const fe={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},ma={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",disk_total_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},fs=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function yt(t,r){if(r==null||r==="")return"—";const u=String(t||"").toLowerCase();if(u==="ram_total_mb"){const C=Number(r);if(Number.isFinite(C)&&C>0){const q=ct({ram_total_mb:C});return q?`${q} GB (${C} MB)`:`${C} MB`}}if(u==="ram_total_gb"||u==="disk_total_gb"){const C=Number(r);if(Number.isFinite(C)&&C>0)return`${C} GB`}return String(r)}function vs(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function He(t){let r=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function Ht(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function _s({token:t,units:r=[],allMachines:u=[],networkDevices:C=[],networkSyncNonce:q=0,softwareSyncNonce:We=0,hardwareSyncNonce:Ge=0,initialTab:re=null,onConsumeInitialTab:oe=null,unseenHardwareCount:f=0,onMarkHardwareChangesSeen:ue=null,latestDiscoveryEvent:S=null,currentUser:B,latestAgentVersion:V="2.10.0-native-exe",onOpenMachineInMap:E,onOpenUnitInMap:Ke,onUpdateLocation:St,onRevokeMachine:H,onDeleteMachine:Ve,onRefreshFleet:me}){const[P,Q]=i.useState("EQUIPMENT"),[Le,Qe]=i.useState(""),[L,Ae]=i.useState("ALL"),[_,ne]=i.useState("ALL"),[U,I]=i.useState("ALL"),[z,p]=i.useState("ALL"),[w,Ye]=i.useState("ALL"),[ve,Ze]=i.useState("ALL"),[Z,ke]=i.useState("ALL"),[J,ie]=i.useState("ALL"),[he,Ee]=i.useState("ALL"),[Je,Xe]=i.useState(""),[Pe,pt]=i.useState([]),[je,ut]=i.useState("HARDWARE"),[_e,et]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[tt,k]=i.useState(0),[wt,Ie]=i.useState(!1),[X,$t]=i.useState(""),[le,Re]=i.useState([]),[at,M]=i.useState([]),[xe,R]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[ye,st]=i.useState(!1),[Ne,Fe]=i.useState(""),[Y,Se]=i.useState("ALL"),[we,ee]=i.useState("ALL"),[rt,mt]=i.useState("ALPHA"),[ot,De]=i.useState(null),[Te,ze]=i.useState("INSTALLED"),[A,W]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[ht,xt]=i.useState(null),[O,de]=i.useState({open:!1,machine:null,busy:!1,error:""}),[F,T]=i.useState({open:!1,preset:"30D",startDate:"",endDate:"",unitId:"ALL",busy:!1,error:""}),Me=(B==null?void 0:B.role)==="ADMIN_N2",gt=Me||(B==null?void 0:B.role)==="TECH_N1",nt=async()=>{if(t){Ie(!0);try{const a=await K.getInventoryChanges(t,{category:je,limit:200});pt(a.changes||[]),a.counts&&et(o=>({...o,...a.counts})),typeof a.latest_hardware_change_id=="number"&&k(a.latest_hardware_change_id)}catch{pt([])}finally{Ie(!1)}}};i.useEffect(()=>{nt()},[t,je,Ge]),i.useEffect(()=>{re==="CHANGES"&&(Q("CHANGES"),oe==null||oe())},[re,oe]),i.useEffect(()=>{P==="CHANGES"&&ue&&ue(tt)},[P,tt,ue]);const it=async()=>{if(t){st(!0);try{const a=await K.getFleetSoftware(t,{unitId:Y!=="ALL"?Y:null,scope:we!=="ALL"?we:null});Re(Array.isArray(a==null?void 0:a.catalog)?a.catalog:[]),M(Array.isArray(a==null?void 0:a.inventoried_machines_list)?a.inventoried_machines_list:[]),a!=null&&a.summary&&R(a.summary)}catch{Re([]),M([])}finally{st(!1)}}};i.useEffect(()=>{it()},[t,Y,we,We]);const s=i.useMemo(()=>{const a=Ne.trim().toLowerCase();return[...a?le.filter(n=>{const d=(n.versions||[]).join(" "),m=(n.machines||[]).map($=>$.hostname).join(" ");return`${n.software_name||""} ${n.publisher||""} ${d} ${m}`.toLowerCase().includes(a)}):le].sort((n,d)=>{if(rt==="COUNT"){const m=Number(d.machine_count||0)-Number(n.machine_count||0);if(m!==0)return m}return b(n.software_name||"").localeCompare(b(d.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[le,Ne,rt]),l=i.useMemo(()=>{const a=new Map;for(const o of r){const n=Qt(o),d=a.get(n)||{key:n,label:Ka(n),count:0};d.count+=1,a.set(n,d)}return[...a.values()].sort((o,n)=>o.key===Yt?1:n.key===Yt?-1:o.label.localeCompare(n.label,"pt-BR"))},[r]),g=i.useMemo(()=>L==="ALL"?r:r.filter(a=>Qt(a)===L),[r,L]),j=i.useMemo(()=>new Set(g.map(a=>Number(a.id))),[g]),y=i.useMemo(()=>u.filter(a=>!Number(a.is_revoked)),[u]),$e=i.useMemo(()=>u.filter(a=>Number(a.is_revoked)),[u]),Ct=i.useMemo(()=>{const a=new Map;for(const o of g)a.set(Number(o.id),{id:Number(o.id),name:b(o.name),code:o.code||"",neighborhood:Ta(o),total:0,normal:0,warning:0,critical:0,offline:0});for(const o of y){const n=Number(o.unit_id);if(L!=="ALL"&&!j.has(n))continue;a.has(n)||a.set(n,{id:n,name:b(o.unit_name||`Unidade #${n}`),code:"",neighborhood:b(o.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const d=a.get(n);d.total+=1,o.health_status==="CRITICAL"?d.critical+=1:o.health_status==="WARNING"?d.warning+=1:o.health_status==="OFFLINE"?d.offline+=1:d.normal+=1}return Array.from(a.values()).sort((o,n)=>n.total-o.total||o.name.localeCompare(n.name))},[g,y,L,j]),bt=i.useMemo(()=>{const a=new Map,o=_==="ALL"?g:g.filter(n=>Number(n.id)===Number(_));for(const n of o)for(const d of n.sectors||[])a.set(Number(d.id),{id:Number(d.id),unitId:Number(n.id),unitName:b(n.name),name:b(d.name),code:d.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const n of y){if(L!=="ALL"&&!j.has(Number(n.unit_id))||_!=="ALL"&&Number(n.unit_id)!==Number(_))continue;const d=Number(n.sector_id);a.has(d)||a.set(d,{id:d,unitId:Number(n.unit_id),unitName:b(n.unit_name||""),name:b(n.sector_name||`Setor #${d}`),code:n.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const m=a.get(d);m.total+=1,n.health_status==="CRITICAL"?m.critical+=1:n.health_status==="WARNING"?m.warning+=1:n.health_status==="OFFLINE"?m.offline+=1:m.normal+=1}return Array.from(a.values()).sort((n,d)=>d.total-n.total||n.name.localeCompare(d.name))},[g,y,_,L,j]),ft=Math.max(1,...Ct.map(a=>a.total)),vt=Math.max(1,...bt.map(a=>a.total)),G=i.useMemo(()=>{let a=0,o=0,n=0,d=0,m=0,v=0;for(const $ of y){const c=Pt($);c==="LAPTOP"?v+=1:c==="DESKTOP"&&(m+=1),$.health_status==="OFFLINE"?n+=1:(a+=1,($.health_status==="WARNING"||$.health_status==="CRITICAL")&&(o+=1)),$.agent_version&&jt($.agent_version,V)&&(d+=1)}return{total:y.length,online:a,attention:o,offline:n,outdated:d,desktops:m,laptops:v}},[y,V]),ba=i.useMemo(()=>{if(_==="ALL")return g.flatMap(o=>(o.sectors||[]).map(n=>({...n,unitName:b(o.name)})));const a=g.find(o=>Number(o.id)===Number(_));return((a==null?void 0:a.sectors)||[]).map(o=>({...o,unitName:b(a.name)}))},[g,_]),{availableRamOptions:fa,hasUnknownRam:va}=i.useMemo(()=>{const a=z==="REVOKED"?$e:y,o=new Map;let n=!1;for(const m of a){const v=ct(m);v>0?o.set(v,(o.get(v)||0)+1):n=!0}return{availableRamOptions:Array.from(o.entries()).sort((m,v)=>m[0]-v[0]).map(([m,v])=>({gb:m,count:v})),hasUnknownRam:n}},[y,$e,z]),ja=i.useMemo(()=>y.filter(a=>Zt(a).isOffline24h).length,[y]),Oe=i.useMemo(()=>{const a=Le.trim().toLowerCase();return u.filter(o=>{if(L!=="ALL"&&!j.has(Number(o.unit_id))||_!=="ALL"&&Number(o.unit_id)!==Number(_)||U!=="ALL"&&Number(o.sector_id)!==Number(U))return!1;if(z==="REVOKED"){if(!Number(o.is_revoked))return!1}else{if(Number(o.is_revoked))return!1;if(z==="ONLINE"){if(o.health_status==="OFFLINE")return!1}else if(z==="OFFLINE_24H"){if(!Zt(o).isOffline24h)return!1}else if(z!=="ALL"&&o.health_status!==z)return!1}if(w!=="ALL"&&Pt(o)!==w||!xs(o,ve)||!gs(o,Z)||!bs(o,J))return!1;if(he==="OUTDATED"){if(!jt(o.agent_version,V))return!1}else if(he==="CURRENT"&&jt(o.agent_version,V))return!1;return!(a&&![o.hostname,o.logged_user,o.logged_user_display,It(o),o.ip_address,o.mac_address,o.serial_number,o.cpu_model,o.model,o.hardware_model,o.disk_type,o.os_version,o.unit_name,o.unit_neighborhood,o.sector_name,o.sector_code].map(d=>b(String(d||"")).toLowerCase()).join(" ").includes(a))})},[u,L,j,_,U,z,w,ve,Z,J,he,Le,V]),Gt=i.useMemo(()=>{const a=X.trim().toLowerCase();return a?Pe.filter(o=>[o.hostname,o.unit_name,o.sector_name,o.field_name,ma[o.field_name],o.category_label,o.old_value,o.new_value,yt(o.field_name,o.old_value),yt(o.field_name,o.new_value)].map(n=>b(String(n||"")).toLowerCase()).join(" ").includes(a)):Pe},[Pe,X]),_a=L!=="ALL"||_!=="ALL"||U!=="ALL"||z!=="ALL"||w!=="ALL"||ve!=="ALL"||Z!=="ALL"||J!=="ALL"||he!=="ALL"||Le.trim().length>0,Kt=_!=="ALL"?r.find(a=>Number(a.id)===Number(_)):null;function ya(a,o){var n;o&&((n=navigator.clipboard)==null||n.writeText(String(o)).catch(()=>{}),Xe(a),setTimeout(()=>Xe(d=>d===a?"":d),1400))}function Na(){const a=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],o=Oe.map(c=>{var N;return[c.hostname,c.health_status==="OFFLINE"?"":c.logged_user||"",It(c),b(c.unit_name||""),b(c.sector_name||""),c.sector_code||"",((N=fe[c.health_status])==null?void 0:N.label)||c.health_status,Number(c.is_revoked)?"Sim":"Nao",c.ip_address||"",c.mac_address||"",c.os_version||"",c.model||c.hardware_model||"",c.serial_number||"",c.cpu_model||"",ct(c)||"",c.disk_total_gb||"",Number(c.cpu_usage_pct||0).toFixed(1),Number(c.ram_usage_pct||0).toFixed(1),Number(c.disk_usage_pct||0).toFixed(1),c.agent_version||"",Ht(c.last_seen_at)]}),n=[a.map(He).join(";"),...o.map(c=>c.map(He).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(d),v=document.createElement("a");v.href=m;const $=new Date().toISOString().slice(0,10);v.download=`pulso-rmm-inventario-${$}.csv`,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function Sa(){const a=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],o=s.map(c=>[b(c.software_name||""),b(c.publisher||"Nao informado"),(c.versions||[]).join(" | ")||"—",(c.scopes||[]).map(N=>N==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",c.machine_count||0,Number(c.avg_size_kb)>0?(Number(c.avg_size_kb)/1024).toFixed(1):"",(c.machines||[]).map(N=>`${N.hostname}${N.version?` [v${N.version}]`:""}`).join(", ")]),n=[a.map(He).join(";"),...o.map(c=>c.map(He).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(d),v=document.createElement("a");v.href=m;const $=new Date().toISOString().slice(0,10);v.download=`pulso-rmm-softwares-${$}.csv`,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function wa(a,o){const n=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],d=(o||[]).map(x=>{var ge;return[b(a.software_name||""),x.hostname||"",b(x.unit_name||""),b(x.sector_name||""),x.ip_address||"",((ge=fe[x.health_status])==null?void 0:ge.label)||x.health_status||""]}),m=[n.map(He).join(";"),...d.map(x=>x.map(He).join(";"))],v=new Blob([`\uFEFF${m.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),$=window.URL.createObjectURL(v),c=document.createElement("a");c.href=$;const N=String(a.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),ce=new Date().toISOString().slice(0,10);c.download=`pulso-rmm-sem-${N||"programa"}-${ce}.csv`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>window.URL.revokeObjectURL($),4e3)}function $a(a){var o;W({open:!0,machine:a,unitId:String(a.unit_id||((o=r[0])==null?void 0:o.id)||""),sectorId:String(a.sector_id||""),busy:!1,error:""})}async function Ca(){if(!A.machine||!A.unitId||!A.sectorId){W(a=>({...a,error:"Selecione a unidade e o setor de destino."}));return}W(a=>({...a,busy:!0,error:""}));try{await St(A.machine.id,{unitId:Number(A.unitId),sectorId:Number(A.sectorId)}),W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(a){W(o=>({...o,busy:!1,error:a.message||"Não foi possível mover a estação."}))}}async function La(){if(!(!O.machine||!Ve)){de(a=>({...a,busy:!0,error:""}));try{await Ve(O.machine.id,{permanent:!0}),de({open:!1,machine:null,busy:!1,error:""})}catch(a){de(o=>({...o,busy:!1,error:a.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Aa(a){if(H){xt(a.id);try{await H(a.id,!Number(a.is_revoked))}finally{xt(null)}}}function ka(){const a=new Date,o=new Date(a.getTime()-29*864e5);T({open:!0,preset:"30D",startDate:o.toISOString().slice(0,10),endDate:a.toISOString().slice(0,10),unitId:_!=="ALL"?String(_):"ALL",busy:!1,error:""})}async function Ea(){var v,$;if(!t||F.busy)return;const{preset:a,startDate:o,endDate:n,unitId:d}=F;if(a==="CUSTOM"&&(!o||!n||o>n)){T(c=>({...c,error:"Informe uma data inicial e final válida."}));return}const m=window.open("","_blank","width=960,height=760");if(!m){T(c=>({...c,error:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."}));return}try{m.document.open(),m.document.write('<!DOCTYPE html><html lang="pt-BR"><body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#1E2420;">Gerando relatório de impressões em PDF...</body></html>'),m.document.close()}catch{}T(c=>({...c,busy:!0,error:""}));try{const c=await K.getExecutiveReport(t,{preset:a,startDate:a==="CUSTOM"?o:null,endDate:a==="CUSTOM"?n:null,unitId:d&&d!=="ALL"?d:null,neighborhood:(!d||d==="ALL")&&L!=="ALL"?L:null});K.auditExecutiveReportExport(t,{format:"PDF",preset:((v=c.period)==null?void 0:v.preset)||a,scope:(($=c.filters)==null?void 0:$.scope_label)||"Rede completa",sections:["PRINTING"]}).catch(()=>{});const N=Qa(c);m.document.open(),m.document.write(N),m.document.close(),m.focus(),setTimeout(()=>{try{m.print()}catch{}},250),T(ce=>({...ce,open:!1,busy:!1,error:""}))}catch(c){try{m.close()}catch{}T(N=>({...N,busy:!1,error:c.message||"Não foi possível gerar o relatório de impressões."}))}}const Lt=r.find(a=>Number(a.id)===Number(A.unitId));return e.jsxs(as,{children:[e.jsxs(ss,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(ae,{type:"button",onClick:()=>{me==null||me(),nt(),it()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(Wt,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(ae,{type:"button",onClick:ka,"data-inventory-printing-pdf":"true",title:"Gerar relatório em PDF com a quantidade de impressões por unidade, impressora e usuário",children:[e.jsx(Jt,{size:14}),e.jsx("span",{children:"Relatório de Impressões (PDF)"})]}),e.jsxs(ae,{type:"button",$primary:!0,onClick:P==="SOFTWARE"?Sa:Na,disabled:P==="SOFTWARE"?s.length===0:Oe.length===0,title:P==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Xt,{size:14}),e.jsxs("span",{children:["Exportar CSV (",P==="SOFTWARE"?s.length:Oe.length,")"]})]})]})]}),e.jsx(os,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(_t,{type:"button","data-inventory-tab":"EQUIPMENT",$active:P==="EQUIPMENT",onClick:()=>Q("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:Oe.length})]}),e.jsxs(_t,{type:"button","data-inventory-tab":"SOFTWARE",$active:P==="SOFTWARE",onClick:()=>Q("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:xe.distinct_titles})]}),e.jsxs(_t,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:P==="NETWORK_DEVICES",onClick:()=>Q("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:C.length})]}),e.jsxs(_t,{type:"button","data-inventory-tab":"CHANGES",$active:P==="CHANGES",onClick:()=>Q("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),f>0&&e.jsx("span",{className:"t-badge",children:f})]})]})}),P!=="NETWORK_DEVICES"&&P!=="SOFTWARE"&&e.jsxs(e.Fragment,{children:[e.jsxs(ga,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(pe,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:G.total}),e.jsxs("span",{className:"k-sub",children:[G.desktops," Desk · ",G.laptops," Note · ",r.length," ",r.length===1?"unidade":"unidades"]})]}),e.jsxs(pe,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:G.online}),e.jsx("span",{className:"k-sub",children:G.total?`${Math.round(G.online/G.total*100)}% da frota`:"—"})]}),e.jsxs(pe,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:G.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(pe,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:G.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(pe,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:G.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",V.split("-")[0]]})]})]}),e.jsxs(rs,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(ia,{children:[e.jsxs(la,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(za,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[_!=="ALL"&&e.jsx(Tt,{type:"button",onClick:()=>{ne("ALL"),I("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[Ct.length," unidades"]})]})]}),e.jsx(da,{children:Ct.map(a=>{const o=String(a.id)===String(_),n=G.total>0?Math.round(a.total/G.total*100):0,d=a.normal+a.warning+a.critical;return e.jsxs(ca,{type:"button",$active:o,onClick:()=>{o?(ne("ALL"),I("ALL")):(ne(String(a.id)),I("ALL"))},title:`Clique para filtrar estações de ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),(a.neighborhood||a.code)&&e.jsxs("span",{className:"qr-sub",children:[a.neighborhood||a.code,a.neighborhood&&a.code?` · ${a.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[n,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/ft*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/ft*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/ft*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/ft*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Sem estações":`${d} ${d===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]}),e.jsxs(ia,{children:[e.jsxs(la,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ma,{size:14}),e.jsx("span",{children:Kt?`Setores — ${b(Kt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[U!=="ALL"&&e.jsx(Tt,{type:"button",onClick:()=>I("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[bt.length," setores"]})]})]}),e.jsx(da,{children:bt.length===0?e.jsx(qe,{children:"Nenhum setor cadastrado nesta unidade."}):bt.map(a=>{const o=String(a.id)===String(U),n=a.normal+a.warning+a.critical;return e.jsxs(ca,{type:"button",$active:o,onClick:()=>{o?I("ALL"):(ne(String(a.unitId)),I(String(a.id)))},title:`Clique para filtrar estações do setor ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),e.jsxs("span",{className:"qr-sub",children:[a.code,_==="ALL"&&a.unitName?` · ${a.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/vt*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/vt*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/vt*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/vt*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Vazio":`${n} ${n===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]})]})]}),P==="NETWORK_DEVICES"?e.jsx(ts,{token:t,units:r,currentUser:B,networkSyncNonce:q,latestDiscoveryEvent:S,onOpenUnitInMap:Ke,onOpenMachineInMap:a=>{const o=u.find(n=>Number(n.id)===Number(a));o&&E&&E(o)}}):P==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(ns,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(pe,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:s.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(pe,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:xe.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(pe,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[xe.inventoried_machines,"/",xe.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(pe,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:xe.user_scope_installations}),e.jsx("span",{className:"k-sub",children:"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsxs(zt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Nt,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:Ne,onChange:a=>Fe(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:Y,onChange:a=>{Se(a.target.value),De(null)},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:we,onChange:a=>{ee(a.target.value),De(null)},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:rt,onChange:a=>mt(a.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(Ne.trim()||Y!=="ALL"||we!=="ALL")&&e.jsxs(ae,{type:"button",onClick:()=>{Fe(""),Se("ALL"),ee("ALL"),De(null)},children:[e.jsx(Ce,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsx(Mt,{"data-fleet-software-table":"true",children:e.jsx(Ot,{children:ye?e.jsx(qe,{children:"Carregando catálogo de softwares instalados na frota..."}):s.length===0?e.jsx(qe,{children:le.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(Bt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:s.map(a=>{const o=ot===a.key,n=a.versions||[],d=n.length===0?"—":n.length<=2?n.map(x=>`v${x}`).join(", "):`v${n[0]} (+${n.length-1} versões)`,m=(a.scopes||[]).includes("USER"),v=(a.scopes||[]).includes("MACHINE"),$=Number(a.avg_size_kb)>0?`${(Number(a.avg_size_kb)/1024).toFixed(Number(a.avg_size_kb)>=10240?0:1)} MB`:"—",c=new Set((a.machines||[]).map(x=>Number(x.machine_id))),N=at.filter(x=>!c.has(Number(x.machine_id))),ce=()=>{De(x=>x===a.key?null:(ze("INSTALLED"),a.key))};return e.jsxs(Oa.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:ce,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:b(a.software_name)}),e.jsx("td",{style:{color:"#526058"},children:b(a.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:n.join(", "),children:d}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[v&&e.jsx(se,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),m&&e.jsx(se,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:$}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(is,{type:"button","data-software-expand-btn":"true",$open:o,onClick:x=>{x.stopPropagation(),ce()},children:[o?e.jsx(Ba,{size:13}):e.jsx(Ua,{size:13}),e.jsx("span",{className:"sw-cnt",children:a.machine_count}),e.jsx("span",{children:a.machine_count===1?"estação":"estações"})]}),N.length>0&&e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right"},children:["Falta em ",N.length]})]})]}),o&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(ls,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(ua,{type:"button","data-software-view-installed":"true",$active:Te==="INSTALLED",onClick:()=>ze("INSTALLED"),children:["Instalado em (",a.machines.length,")"]}),e.jsxs(ua,{type:"button","data-software-view-missing":"true",$warn:!0,$active:Te==="MISSING",onClick:()=>ze("MISSING"),children:["Não instalado em (",N.length,")"]})]}),Te==="MISSING"&&N.length>0&&e.jsxs(be,{type:"button",onClick:()=>wa(a,N),title:"Exportar estações sem este programa em CSV",children:[e.jsx(Xt,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]}),Te==="INSTALLED"?e.jsx("div",{className:"swm-grid",children:a.machines.map((x,ge)=>{const lt=fe[x.health_status]||fe.OFFLINE;return e.jsxs(pa,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const At=u.find(Pa=>Number(Pa.id)===Number(x.machine_id))||{id:x.machine_id,unit_id:x.unit_id,sector_id:x.sector_id,hostname:x.hostname};E==null||E(At)},title:`Abrir ${x.hostname} no Mapa 3D`,children:x.hostname}),e.jsxs("span",{className:"swm-loc",children:[b(x.unit_name||"Unidade")," ·"," ",b(x.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:x.version?`v${x.version}`:"Sem versão"}),e.jsx(se,{$bg:lt.bg,$color:lt.color,children:lt.label})]})]},`${x.machine_id}-${ge}`)})}):N.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",at.length," estações sincronizadas já possuem este programa instalado."]}):e.jsx("div",{className:"swm-grid",children:N.map(x=>{const ge=fe[x.health_status]||fe.OFFLINE;return e.jsxs(pa,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const lt=u.find(At=>Number(At.id)===Number(x.machine_id))||{id:x.machine_id,unit_id:x.unit_id,sector_id:x.sector_id,hostname:x.hostname};E==null||E(lt)},title:`Abrir ${x.hostname} no Mapa 3D`,children:x.hostname}),e.jsxs("span",{className:"swm-loc",children:[b(x.unit_name||"Unidade")," ·"," ",b(x.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(se,{$bg:ge.bg,$color:ge.color,children:ge.label})]})]},`miss-${x.machine_id}`)})})]})})})]},a.key)})})]})})})]}):P==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(zt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Nt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:Le,onChange:a=>Qe(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:L,onChange:a=>{Ae(a.target.value),ne("ALL"),I("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",l.length,")"]}),l.map(a=>e.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:_,onChange:a=>{ne(a.target.value),I("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),g.map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:U,onChange:a=>I(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),ba.map(a=>e.jsxs("option",{value:String(a.id),children:[b(a.name),_==="ALL"?` (${a.unitName})`:""]},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:z,onChange:a=>p(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"NORMAL",children:"Online (saudável)"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"OFFLINE_24H",children:["Offline >24h (",ja,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",$e.length,")"]})]}),e.jsxs(ds,{type:"button","data-inventory-revoked-btn":"true",$active:z==="REVOKED",onClick:()=>p(a=>a==="REVOKED"?"ALL":"REVOKED"),title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(ea,{size:13}),e.jsxs("span",{children:["Revogados (",$e.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:w,onChange:a=>Ye(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:ve,onChange:a=>Ze(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),fa.map(a=>e.jsxs("option",{value:String(a.gb),children:[a.gb," GB RAM (",a.count,")"]},a.gb)),va&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:Z,onChange:a=>ke(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:J,onChange:a=>ie(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:he,onChange:a=>Ee(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),_a&&e.jsx(Tt,{type:"button",onClick:()=>{Qe(""),Ae("ALL"),ne("ALL"),I("ALL"),p("ALL"),Ye("ALL"),Ze("ALL"),ke("ALL"),ie("ALL"),Ee("ALL")},children:"Limpar filtros"})]}),e.jsx(Mt,{children:e.jsx(Ot,{children:Oe.length===0?e.jsx(qe,{children:z==="REVOKED"&&$e.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(Bt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:Oe.map(a=>{const o=fe[a.health_status]||fe.OFFLINE,n=a.agent_version&&jt(a.agent_version,V),d=!!Number(a.is_revoked),m=Pt(a),v=It(m),$=`ip-${a.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>!d&&(E==null?void 0:E(a)),style:d?{cursor:"default"}:void 0,title:d?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir esta estação no mapa",children:[e.jsx("span",{children:a.hostname}),e.jsx(se,{$bg:m==="LAPTOP"?"rgba(37, 99, 235, 0.11)":m==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:m==="LAPTOP"?"#1D4ED8":m==="SERVER"?"#6D28D9":"#475569",children:v}),d&&e.jsx(se,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:a.os_version||"",children:a.health_status!=="OFFLINE"&&a.logged_user?`${a.logged_user} · ${a.os_version||"Windows"}`:a.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:b(a.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[b(a.sector_name||"—"),a.sector_code?` · ${a.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(se,{$bg:o.bg,$color:o.color,children:[e.jsx("i",{}),o.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(a.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(a.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(a.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(ms,{type:"button",onClick:()=>ya($,a.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:a.ip_address||"—"}),Je===$?e.jsx(xa,{size:12}):e.jsx(qa,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:a.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const c=ct(a)||null,N=a.model||a.hardware_model||a.cpu_model||"—",ce=[c?`${c}GB RAM`:null,a.disk_total_gb?`${a.disk_total_gb}GB${a.disk_type&&a.disk_type!=="UNKNOWN"?` ${a.disk_type}`:""}`:null,a.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${N}${a.cpu_model&&N!==a.cpu_model?` · ${a.cpu_model}`:""}`,children:N}),e.jsx("div",{className:"sub-line mono",title:ce,children:ce||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(se,{$bg:n?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:n?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(a.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Ht(a.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(hs,{children:[!d&&e.jsxs(be,{type:"button",$accent:!0,onClick:()=>E==null?void 0:E(a),title:"Focar estação no mapa",children:[e.jsx(ha,{size:12}),e.jsx("span",{children:"Mapa"})]}),!d&&gt&&e.jsxs(be,{type:"button",onClick:()=>$a(a),title:"Mover estação de unidade ou setor",children:[e.jsx(Ha,{size:12}),e.jsx("span",{children:"Mover"})]}),Me&&e.jsxs(be,{type:"button","data-inventory-reactivate-btn":d?"true":void 0,$danger:!d,$accent:d,disabled:ht===a.id,onClick:()=>Aa(a),title:d?"Reativar comunicação do agente e restaurar no Mapa 3D":"Revogar credencial do agente",children:[d?e.jsx(Wa,{size:12}):e.jsx(ea,{size:12}),e.jsx("span",{children:d?"Reativar":"Revogar"})]}),d&&Me&&Ve&&e.jsxs(be,{type:"button","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>de({open:!0,machine:a,busy:!1,error:""}),title:"Excluir definitivamente esta estação e todo o histórico do banco",children:[e.jsx(Ga,{size:12}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})]},a.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(cs,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:fs.map(a=>e.jsxs(ps,{type:"button",role:"tab","aria-selected":je===a.key,$active:je===a.key,$warn:a.key==="HARDWARE"&&Number(_e.DOWNGRADE||0)>0,onClick:()=>ut(a.key),children:[e.jsx("span",{children:a.label}),e.jsx("span",{className:"p-count",children:Number(_e[a.key]||0)})]},a.key))}),e.jsx(zt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Nt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:X,onChange:a=>$t(a.target.value)})]})}),e.jsx(Mt,{children:e.jsx(Ot,{children:wt?e.jsx(qe,{children:"Carregando histórico de alterações de hardware..."}):Gt.length===0?e.jsx(qe,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(Bt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Gt.map(a=>{const o=vs(a),n=u.find(d=>Number(d.id)===Number(a.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Ht(a.changed_at)}),e.jsx("td",{children:n&&E?e.jsx(us,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>E(n),children:a.hostname||`PC #${a.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:a.hostname||`PC #${a.machine_id}`})}),e.jsxs("td",{children:[b(a.unit_name||"—"),a.sector_name?` · ${b(a.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(se,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:ma[a.field_name]||a.field_name})}),e.jsx("td",{children:e.jsx(se,{$bg:o.bg,$color:o.color,children:o.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:yt(a.field_name,a.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:yt(a.field_name,a.new_value)})]})]},a.id)})})]})})})]}),A.open&&A.machine&&e.jsx(Ut,{onClick:()=>!A.busy&&W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(qt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",A.machine.hostname]}),e.jsx(be,{type:"button",onClick:()=>W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Ce,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:A.unitId,onChange:a=>{const o=a.target.value,n=r.find(d=>Number(d.id)===Number(o));W(d=>{var m,v;return{...d,unitId:o,sectorId:String(((v=(m=n==null?void 0:n.sectors)==null?void 0:m[0])==null?void 0:v.id)||"")}})},children:r.map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:A.sectorId,onChange:a=>W(o=>({...o,sectorId:a.target.value})),children:((Lt==null?void 0:Lt.sectors)||[]).map(a=>e.jsxs("option",{value:String(a.id),children:[b(a.name)," (",a.code,")"]},a.id))})]}),A.error&&e.jsx("div",{className:"m-err",children:A.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ae,{type:"button",disabled:A.busy,onClick:()=>W({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(ae,{type:"button",$primary:!0,disabled:A.busy,onClick:Ca,children:A.busy?"Movendo...":"Salvar localização"})]})]})}),O.open&&O.machine&&e.jsx(Ut,{onClick:()=>!O.busy&&de({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(qt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",O.machine.hostname,"?"]}),e.jsx(be,{type:"button",onClick:()=>!O.busy&&de({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Ce,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:O.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),O.error&&e.jsx("div",{className:"m-err",children:O.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ae,{type:"button",disabled:O.busy,onClick:()=>de({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(ae,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:O.busy,onClick:La,children:O.busy?"Excluindo...":"Excluir definitivamente"})]})]})}),F.open&&e.jsx(Ut,{onClick:()=>!F.busy&&T(a=>({...a,open:!1,error:""})),children:e.jsxs(qt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Gerar Relatório de Quantidade de Impressões em PDF",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Relatório de Impressões (PDF)"}),e.jsx(be,{type:"button",onClick:()=>!F.busy&&T(a=>({...a,open:!1,error:""})),"aria-label":"Fechar",children:e.jsx(Ce,{size:13})})]}),e.jsx("p",{style:{fontSize:"0.78rem",color:"#526058",lineHeight:1.45,margin:0},children:"Consolida páginas impressas, trabalhos e falhas por unidade, impressora e usuário no padrão LGPD (A4 pronto para salvar em PDF)."}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-preset",children:"Período"}),e.jsxs("select",{id:"inv-print-preset",value:F.preset,onChange:a=>T(o=>({...o,preset:a.target.value,error:""})),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),F.preset==="CUSTOM"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-start",children:"Data inicial"}),e.jsx("input",{id:"inv-print-start",type:"date",value:F.startDate,onChange:a=>T(o=>({...o,startDate:a.target.value,error:""}))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-end",children:"Data final"}),e.jsx("input",{id:"inv-print-end",type:"date",value:F.endDate,onChange:a=>T(o=>({...o,endDate:a.target.value,error:""}))})]})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-print-unit",children:"Unidade de saúde"}),e.jsxs("select",{id:"inv-print-unit",value:F.unitId,onChange:a=>T(o=>({...o,unitId:a.target.value,error:""})),children:[e.jsx("option",{value:"ALL",children:L!=="ALL"?`Todas do bairro ${L} (${unitsForPicker.length})`:`Todas as unidades (${r.length})`}),(L!=="ALL"?unitsForPicker:r).map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))]})]}),F.error&&e.jsx("div",{className:"m-err",children:F.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ae,{type:"button",disabled:F.busy,onClick:()=>T(a=>({...a,open:!1,error:""})),children:"Cancelar"}),e.jsxs(ae,{type:"button",$primary:!0,disabled:F.busy,onClick:Ea,children:[e.jsx(Jt,{size:14}),e.jsx("span",{children:F.busy?"Gerando PDF...":"Gerar Relatório PDF"})]})]})]})})]})}export{_s as InventoryView};
