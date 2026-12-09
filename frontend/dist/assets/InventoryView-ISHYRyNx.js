import{r as l,A as H,j as e,B as Ze,C as de,E as Je,G as Be,H as It,J as Oe,K as it,L as Et,N as St,O as zt,P as De,l as Tt,Q as wt,h as p,T as lt,U as dt,V as Ft,f as _,a as qe,X as Ee,Y as He,Z as Dt,_ as Mt,$ as Rt,a0 as Bt,a1 as Ot,a2 as qt,a3 as Ht,a4 as Ut}from"./index-Dxrf-grW.js";const Wt=p.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Gt=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,je=p.div`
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
`,Kt=p.div`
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
`,S=p.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:s})=>t?s.colors.brandPrimary:s.colors.borderStrong};
  background: ${({$primary:t,theme:s})=>t?s.colors.brandPrimary:s.colors.bgSurface};
  color: ${({$primary:t,theme:s})=>t?"#FFFFFF":s.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:s})=>t?s.colors.brandPrimaryHover:s.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,ct=p.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,pt=p.table`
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
`,Vt=p.div`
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
`,ut=p.span`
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
`,Qt=p.div`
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
`,ht=p.div`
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
`,Ue=p.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,We=p.div`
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
`,Ge=p.div`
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
`,ce=p.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,mt={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function Yt({token:t,units:s=[],currentUser:x,networkSyncNonce:Ne=0,latestDiscoveryEvent:U=null,onOpenUnitInMap:Me,onOpenMachineInMap:M}){var at,ot,rt,st,nt;const[T,D]=l.useState([]),[h,Re]=l.useState(null),[Se,pe]=l.useState({}),[W,ue]=l.useState(!0),[G,we]=l.useState(""),[v,$e]=l.useState("ALL"),[b,R]=l.useState("ALL"),[E,z]=l.useState("ALL"),[B,X]=l.useState(null),[O,K]=l.useState(null),[ee,q]=l.useState(!1),[V,he]=l.useState(null),[d,y]=l.useState(mt),[Ce,me]=l.useState(!1),[ne,te]=l.useState(""),[j,w]=l.useState(!1),[Q,xe]=l.useState(""),[be,ke]=l.useState(""),[Le,ge]=l.useState(!1),[L,F]=l.useState(!1),[ae,oe]=l.useState([]),[C,ie]=l.useState(null),[$,Y]=l.useState(null),[Z,re]=l.useState(!1),[fe,ve]=l.useState(""),[A,Ae]=l.useState(null),[N,se]=l.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[Pe,le]=l.useState(!1),[o,r]=l.useState(null),i=(x==null?void 0:x.role)==="TECH_N1"||(x==null?void 0:x.role)==="ADMIN_N2",c=(x==null?void 0:x.role)==="ADMIN_N2",m=l.useCallback(async()=>{if(t)try{const a=await H.getNetworkDevices(t);D(a.devices||[]),Re(a.summary||null),pe(a.unit_probes||{})}catch(a){K({err:!0,text:a.message||"Erro ao carregar ativos de rede."})}finally{ue(!1)}},[t]);l.useEffect(()=>{m()},[m,Ne]),l.useEffect(()=>{!U||!j||Number(U.unit_id)===Number(Q)&&(oe(U.discovered||[]),F(!1),Y({err:!1,text:`Varredura concluída pela sonda ${U.probe_hostname}: ${(U.discovered||[]).length} ativo(s) encontrado(s).`}))},[U,j,Q]);const k=l.useMemo(()=>{const a=s.find(n=>Number(n.id)===Number(d.unit_id));return(a==null?void 0:a.sectors)||[]},[s,d.unit_id]),P=l.useMemo(()=>{const a=G.trim().toLowerCase();return T.filter(n=>{if(v!=="ALL"&&Number(n.unit_id)!==Number(v)||b!=="ALL"&&n.device_type!==b)return!1;if(E!=="ALL"){if(E==="ATTENTION"){if(n.health_status!=="WARNING"&&n.health_status!=="CRITICAL")return!1}else if(n.health_status!==E)return!1}return a?String(n.name||"").toLowerCase().includes(a)||String(n.ip_address||"").toLowerCase().includes(a)||String(n.hostname||"").toLowerCase().includes(a)||String(n.mac_address||"").toLowerCase().includes(a)||String(n.vendor||"").toLowerCase().includes(a)||String(n.model||"").toLowerCase().includes(a)||String(n.unit_name||"").toLowerCase().includes(a)||String(n.sector_name||"").toLowerCase().includes(a):!0})},[T,G,v,b,E]),u=(a=null)=>{var g;const n=(a==null?void 0:a.unit_id)||(v!=="ALL"?Number(v):((g=s[0])==null?void 0:g.id)||"");he(null),te(""),y({...mt,unit_id:String(n),sector_id:"",name:(a==null?void 0:a.name)||"",device_type:(a==null?void 0:a.device_type)||"PRINTER",ip_address:(a==null?void 0:a.ip_address)||"",hostname:(a==null?void 0:a.hostname)||"",vendor:(a==null?void 0:a.vendor)||"",model:(a==null?void 0:a.model)||"",mac_address:(a==null?void 0:a.mac_address)||"",snmp_community:"public"}),q(!0)},J=a=>{he(a),te(""),y({unit_id:String(a.unit_id),sector_id:a.sector_id?String(a.sector_id):"",name:a.name||"",device_type:a.device_type||"PRINTER",ip_address:a.ip_address||"",hostname:a.hostname||"",vendor:a.vendor||"",model:a.model||"",mac_address:a.mac_address||"",check_mode:a.check_mode||"AUTO",snmp_enabled:!!a.snmp_enabled,snmp_version:a.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(a.poll_interval_sec||60),toner_warn_pct:Number(a.toner_warn_pct??15),toner_crit_pct:Number(a.toner_crit_pct??5),sync_approved_printer:!!a.sync_approved_printer}),q(!0)},Ie=async a=>{a.preventDefault();const n=d.ip_address.trim(),g=d.hostname.trim();if(!n&&!g){te("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}me(!0),te("");try{const f={unit_id:Number(d.unit_id),sector_id:d.sector_id?Number(d.sector_id):null,name:d.name.trim(),device_type:d.device_type,ip_address:n||null,hostname:g||null,vendor:d.vendor.trim()||null,model:d.model.trim()||null,mac_address:d.mac_address.trim()||null,check_mode:d.check_mode,snmp_enabled:d.snmp_enabled,snmp_version:d.snmp_version,poll_interval_sec:Number(d.poll_interval_sec||60),toner_warn_pct:Number(d.toner_warn_pct||15),toner_crit_pct:Number(d.toner_crit_pct||5),sync_approved_printer:d.sync_approved_printer};d.snmp_community.trim()&&(f.snmp_community=d.snmp_community.trim()),V?(await H.updateNetworkDevice(t,V.id,f),K({err:!1,text:`Ativo "${f.name}" atualizado com sucesso.`})):(await H.createNetworkDevice(t,f),K({err:!1,text:`Ativo "${f.name}" cadastrado e agendado para 1ª sondagem imediata.`})),q(!1),await m()}catch(f){te(f.message||"Falha ao salvar ativo de rede.")}finally{me(!1)}},Xe=l.useCallback(async a=>{if(a){ge(!0);try{const n=await H.getDiscoveredNetworkDevices(t,a);oe(n.discovered||[]),ie(n.probe||null)}catch(n){Y({err:!0,text:n.message})}finally{ge(!1)}}},[t]),et=()=>{var n;const a=String(v!=="ALL"?v:((n=s[0])==null?void 0:n.id)||"");xe(a),ke(""),Y(null),F(!1),w(!0),a&&Xe(a)},$t=async()=>{var a;if(Q){F(!0),Y(null);try{const n=await H.triggerUnitNetworkDiscovery(t,Q,{subnet_cidr:be.trim()||null});Y({err:!1,text:`Descoberta enviada para a sonda ${((a=n.probe_machine)==null?void 0:a.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(n){F(!1),Y({err:!0,text:n.message})}}},tt=l.useCallback(async a=>{var n,g,f;if(a){r(null);try{const I=await H.getUnitProbeSettings(t,a);Ae(I),se({probe_mode:((n=I.settings)==null?void 0:n.probe_mode)||"AUTO",preferred_machine_id:(g=I.settings)!=null&&g.preferred_machine_id?String(I.settings.preferred_machine_id):"",subnet_cidr:((f=I.settings)==null?void 0:f.subnet_cidr)||"",default_snmp_community:""})}catch(I){r({err:!0,text:I.message})}}},[t]),Ct=()=>{var n;const a=String(v!=="ALL"?v:((n=s[0])==null?void 0:n.id)||"");ve(a),re(!0),a&&tt(a)},kt=async a=>{if(a.preventDefault(),!!fe){le(!0),r(null);try{const n={probe_mode:N.probe_mode,preferred_machine_id:N.preferred_machine_id?Number(N.preferred_machine_id):null,subnet_cidr:N.subnet_cidr.trim()||null};N.default_snmp_community.trim()&&(n.default_snmp_community=N.default_snmp_community.trim());const g=await H.updateUnitProbeSettings(t,fe,n);Ae(g),r({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await m()}catch(n){r({err:!0,text:n.message})}finally{le(!1)}}},Lt=async(a,n)=>{var g;a.stopPropagation();try{const f=await H.probeNetworkDeviceNow(t,n);K({err:!1,text:`Sondagem imediata agendada na sonda ${((g=f.probe_machine)==null?void 0:g.hostname)||"da unidade"}.`})}catch(f){K({err:!0,text:f.message})}},At=a=>{const n=a.metrics||{};if(a.device_type==="PRINTER"){const g=Number(a.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[a.queue_count," na fila"]}):null,f=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[n.page_count?`${Number(n.page_count).toLocaleString("pt-BR")} págs`:"",n.page_count&&Number(a.pages_today||0)>0?" · ":"",Number(a.pages_today||0)>0?`${a.pages_today} hoje`:"",g]});if(n.min_toner_pct!==null&&n.min_toner_pct!==void 0){const I=Number(n.min_toner_pct),Pt=I<=Number(a.toner_crit_pct??5)?"#C81E1E":I<=Number(a.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(Qt,{$color:Pt,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${I}%`}})}),e.jsxs("span",{className:"txt",children:[I,"%"]})]}),f]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:n.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(a.pages_today||0)>0||Number(a.queue_count||0)>0)&&f]})}return a.device_type==="SWITCH"||a.device_type==="ROUTER"||a.device_type==="ACCESS_POINT"?n.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[n.ports_up??0,"/",n.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):a.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:n.on_battery?"#C81E1E":"#166534"},children:n.on_battery?"Em bateria":"Rede elétrica"}),n.battery_pct!==null&&n.battery_pct!==void 0?` · ${n.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(n.open_ports)&&n.open_ports.length>0?`Portas ${n.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Wt,{"data-network-devices-view":"true",children:[e.jsxs(Gt,{children:[e.jsxs(je,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(h==null?void 0:h.total)??T.length}),e.jsxs("span",{className:"k-sub",children:[((at=h==null?void 0:h.by_type)==null?void 0:at.PRINTER)||0," imp · ",(((ot=h==null?void 0:h.by_type)==null?void 0:ot.SWITCH)||0)+(((rt=h==null?void 0:h.by_type)==null?void 0:rt.ROUTER)||0)," rede · ",((st=h==null?void 0:h.by_type)==null?void 0:st.UPS)||0," nobreak"]})]}),e.jsxs(je,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(h==null?void 0:h.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(je,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((h==null?void 0:h.warning)??0)+((h==null?void 0:h.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(h==null?void 0:h.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(je,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(h==null?void 0:h.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(je,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(h==null?void 0:h.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",s.length," unidade(s)"]})]})]}),O&&e.jsx(ce,{$err:O.err,children:O.text}),e.jsxs(Kt,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(Ze,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:G,onChange:a=>we(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:v,onChange:a=>$e(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",s.length,")"]}),s.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:b,onChange:a=>R(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(de).map(([a,n])=>e.jsx("option",{value:a,children:n.label},a))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:E,onChange:a=>z(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(S,{type:"button",onClick:m,title:"Atualizar lista",children:[e.jsx(Je,{size:14})," Atualizar"]}),i&&e.jsxs(S,{type:"button",onClick:et,"data-netdev-action":"discover",children:[e.jsx(Be,{size:14})," Descobrir na LAN"]}),c&&e.jsxs(S,{type:"button",onClick:Ct,"data-netdev-action":"probes",children:[e.jsx(It,{size:14})," Sondas"]}),i&&e.jsxs(S,{type:"button",$primary:!0,onClick:()=>u(),"data-netdev-action":"create",children:[e.jsx(Oe,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(ct,{children:W?e.jsx(ht,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):P.length===0?e.jsxs(ht,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),i&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(S,{type:"button",onClick:et,children:[e.jsx(Be,{size:14})," Descobrir na LAN"]}),e.jsxs(S,{type:"button",$primary:!0,onClick:()=>u(),children:[e.jsx(Oe,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:P.map(a=>{const n=de[a.device_type]||de.OTHER,g=a.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:it[a.health_status]||it.UNKNOWN,f=Se[a.unit_id];return e.jsxs("tr",{onClick:()=>X(a.id),"data-netdev-row":a.id,children:[e.jsx("td",{children:e.jsxs(Vt,{$tint:n.color,children:[e.jsx("span",{className:"ico-box",children:Et(a.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:a.name}),e.jsxs("div",{className:"meta",children:[n.short,a.vendor||a.model?` · ${[a.vendor,a.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:a.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(St,{size:11})," ",a.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:a.ip_address||a.hostname||"Aguardando DHCP"}),a.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:a.hostname&&a.ip_address?`${a.hostname}${a.mac_address?` · ${a.mac_address}`:""}`:a.mac_address||(a.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:At(a)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:a.latency_ms!==null&&a.latency_ms!==void 0?`${a.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:f!=null&&f.elected_machine?`Sonda: ${f.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(ut,{$bg:g.bg,$fg:g.fg,$dot:g.dot,children:[e.jsx("span",{className:"dot"}),g.label]})}),e.jsx("td",{style:{textAlign:"right"},children:i&&e.jsxs(S,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:I=>Lt(I,a.id),children:[e.jsx(Je,{size:12})," Testar"]})})]},a.id)})})]})}),B&&e.jsx(zt,{token:t,deviceId:B,currentUser:x,syncNonce:Ne,onClose:()=>X(null),onEditDevice:a=>{X(null),J(a)},onDeletedDevice:()=>{X(null),m()},onUpdatedDevice:()=>m(),onOpenUnitInMap:Me,onOpenProbeMachine:M}),ee&&e.jsx(Ue,{onClick:()=>q(!1),children:e.jsxs(We,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:V?`Editar ativo: ${V.name}`:"Cadastrar ativo de rede"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>q(!1),children:e.jsx(De,{size:14})})]}),e.jsxs("form",{onSubmit:Ie,children:[e.jsxs("div",{className:"m-body",children:[ne&&e.jsx(ce,{$err:!0,children:ne}),e.jsxs(Ge,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:d.unit_id,onChange:a=>y({...d,unit_id:a.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),s.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:d.sector_id,onChange:a=>y({...d,sector_id:a.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),k.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:d.device_type,onChange:a=>y({...d,device_type:a.target.value}),children:Object.entries(de).map(([a,n])=>e.jsx("option",{value:a,children:n.label},a))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:d.name,onChange:a=>y({...d,name:a.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:d.hostname,onChange:a=>y({...d,hostname:a.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",d.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!d.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:d.ip_address,onChange:a=>y({...d,ip_address:a.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:d.check_mode,onChange:a=>y({...d,check_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:d.mac_address,onChange:a=>y({...d,mac_address:a.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:d.vendor,onChange:a=>y({...d,vendor:a.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:d.model,onChange:a=>y({...d,model:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:V?"(deixe vazio para manter atual)":"public",value:d.snmp_community,onChange:a=>y({...d,snmp_community:a.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:d.poll_interval_sec,onChange:a=>y({...d,poll_interval_sec:a.target.value})})]}),d.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:d.toner_warn_pct,onChange:a=>y({...d,toner_warn_pct:a.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:d.toner_crit_pct,onChange:a=>y({...d,toner_crit_pct:a.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:d.sync_approved_printer,onChange:a=>y({...d,sync_approved_printer:a.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(S,{type:"button",onClick:()=>q(!1),children:"Cancelar"}),e.jsx(S,{type:"submit",$primary:!0,disabled:Ce,children:Ce?"Salvando...":V?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),j&&e.jsx(Ue,{onClick:()=>w(!1),children:e.jsxs(We,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>w(!1),children:e.jsx(De,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Ge,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:Q,onChange:a=>{xe(a.target.value),Xe(a.target.value)},children:s.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:be,onChange:a=>ke(a.target.value)})]})]}),C&&e.jsx(ce,{$err:!C.elected_machine,children:C.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",C.elected_machine.hostname," (",C.elected_machine.ip_address," · v",C.elected_machine.agent_version,")",!C.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Tt,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),$&&e.jsx(ce,{$err:$.err,children:$.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:Le?"Carregando resultados...":`${ae.length} equipamento(s) descoberto(s)`}),e.jsxs(S,{type:"button",$primary:!0,disabled:L||!(C!=null&&C.elected_machine),onClick:$t,children:[e.jsx(Be,{size:14})," ",L?"Varrendo LAN...":"Iniciar varredura"]})]}),ae.length>0&&e.jsx(ct,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:ae.map(a=>{const n=de[a.suggested_type]||de.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[a.ip_address,a.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:a.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:n.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.vendor,a.model||a.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(a.open_ports||[]).join(", ")||"—",a.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:a.already_monitored?e.jsxs(ut,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(wt,{size:11})," Monitorado"]}):e.jsxs(S,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{w(!1);const g=String(a.hostname_hint||"").trim(),f=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(g)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(g)?g:"";u({unit_id:Number(Q),device_type:a.suggested_type,ip_address:a.ip_address,hostname:f,mac_address:a.mac_address||"",vendor:a.vendor||"",model:a.model||"",name:a.hostname_hint||`${n.short} ${a.vendor||a.ip_address}`.trim()})},children:[e.jsx(Oe,{size:12})," Monitorar"]})})]},a.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(S,{type:"button",onClick:()=>w(!1),children:"Fechar"})})]})}),Z&&e.jsx(Ue,{onClick:()=>re(!1),children:e.jsxs(We,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>re(!1),children:e.jsx(De,{size:14})})]}),e.jsxs("form",{onSubmit:kt,children:[e.jsxs("div",{className:"m-body",children:[o&&e.jsx(ce,{$err:o.err,children:o.text}),e.jsxs(Ge,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:fe,onChange:a=>{ve(a.target.value),tt(a.target.value)},children:s.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:N.probe_mode,onChange:a=>se({...N,probe_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:N.preferred_machine_id,onChange:a=>se({...N,preferred_machine_id:a.target.value}),disabled:N.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),((A==null?void 0:A.candidates)||[]).map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",a.ip_address," · ",a.health_status,")"]},a.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:N.subnet_cidr,onChange:a=>se({...N,subnet_cidr:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(nt=A==null?void 0:A.settings)!=null&&nt.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:N.default_snmp_community,onChange:a=>se({...N,default_snmp_community:a.target.value})})]})]}),A&&e.jsx(ce,{$err:!A.elected_machine,children:A.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",A.elected_machine.hostname," (",A.elected_machine.ip_address,") · ",A.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(S,{type:"button",onClick:()=>re(!1),children:"Fechar"}),e.jsx(S,{type:"submit",$primary:!0,disabled:Pe,children:Pe?"Salvando...":"Salvar configuração"})]})]})]})})]})}const Zt=p.div`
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
`,Jt=p.div`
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
`,ze=p.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:s})=>t?s.colors.brandPrimary:s.colors.borderStrong};
  background: ${({$primary:t,theme:s})=>t?s.colors.brandPrimary:s.colors.bgSurface};
  color: ${({$primary:t,theme:s})=>t?"#FFFFFF":s.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:s})=>t?s.colors.brandPrimaryHover:s.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Xt=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,_e=p.div`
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
`,ea=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,xt=p.div`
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
`,bt=p.div`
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
`,Ke=p.button`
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
`,gt=p.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,ft=p.button`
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
    background: ${({$active:t,theme:s})=>t?s.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$active:t,theme:s})=>t?"#E7F2EC":s.colors.bgSurfaceSubtle};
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
`,ta=p.div`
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
    overflow-x: auto;
    white-space: nowrap;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`,Ve=p.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:s})=>t?s.colors.textPrimary:s.colors.textSecondary};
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
    background: ${({$active:t,theme:s})=>t?s.colors.brandPrimary:"transparent"};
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
    color: ${({$active:t,theme:s})=>t?s.colors.brandPrimary:s.colors.textSecondary};
  }
`,vt=p.div`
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
`,jt=p.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,_t=p.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,yt=p.table`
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
`,ye=p.span`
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
`,aa=p.button`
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
`,oa=p.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,Te=p.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:s,theme:x})=>t?x.colors.status.CRITICAL:s?x.colors.brandPrimary:x.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:t,theme:s})=>t?"rgba(200, 30, 30, 0.08)":s.colors.bgSurfaceHover};
    border-color: ${({$danger:t,theme:s})=>t?"rgba(200, 30, 30, 0.32)":s.colors.borderStrong};
    color: ${({$danger:t,theme:s})=>t?s.colors.status.CRITICAL:s.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,Fe=p.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,ra=p.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,sa=p.div`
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
    select {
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
`,Qe={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},na={hostname:"Hostname",ram_total_mb:"Memória RAM (MB)",ram_total_gb:"Memória RAM (GB)",disk_total_gb:"Disco total (GB)",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"};function Nt(t){let s=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(s)&&(s=`'${s}`),`"${s.replace(/"/g,'""')}"`}function Ye(t){if(!t)return"—";const s=new Date(t);return Number.isNaN(s.getTime())?"—":s.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function la({token:t,units:s=[],allMachines:x=[],networkDevices:Ne=[],networkSyncNonce:U=0,latestDiscoveryEvent:Me=null,currentUser:M,latestAgentVersion:T="2.10.0-native-exe",onOpenMachineInMap:D,onOpenUnitInMap:h,onUpdateLocation:Re,onRevokeMachine:Se,onRefreshFleet:pe}){const[W,ue]=l.useState("EQUIPMENT"),[G,we]=l.useState(""),[v,$e]=l.useState("ALL"),[b,R]=l.useState("ALL"),[E,z]=l.useState("ALL"),[B,X]=l.useState("ALL"),[O,K]=l.useState("ALL"),[ee,q]=l.useState("ALL"),[V,he]=l.useState(""),[d,y]=l.useState([]),[Ce,me]=l.useState(!1),[ne,te]=l.useState(""),[j,w]=l.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[Q,xe]=l.useState(null),be=(M==null?void 0:M.role)==="ADMIN_N2",ke=be||(M==null?void 0:M.role)==="TECH_N1",Le=async()=>{if(t){me(!0);try{const o=await H.getInventoryChanges(t,{limit:150});y(o.changes||[])}catch{y([])}finally{me(!1)}}};l.useEffect(()=>{Le()},[t]);const ge=l.useMemo(()=>{const o=new Map;for(const r of s){const i=lt(r),c=o.get(i)||{key:i,label:Ut(i),count:0};c.count+=1,o.set(i,c)}return[...o.values()].sort((r,i)=>r.key===dt?1:i.key===dt?-1:r.label.localeCompare(i.label,"pt-BR"))},[s]),L=l.useMemo(()=>v==="ALL"?s:s.filter(o=>lt(o)===v),[s,v]),F=l.useMemo(()=>new Set(L.map(o=>Number(o.id))),[L]),ae=l.useMemo(()=>{const o=new Map;for(const r of L)o.set(Number(r.id),{id:Number(r.id),name:_(r.name),code:r.code||"",neighborhood:Ft(r),total:0,normal:0,warning:0,critical:0,offline:0});for(const r of x){const i=Number(r.unit_id);if(v!=="ALL"&&!F.has(i))continue;o.has(i)||o.set(i,{id:i,name:_(r.unit_name||`Unidade #${i}`),code:"",neighborhood:_(r.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const c=o.get(i);c.total+=1,r.health_status==="CRITICAL"?c.critical+=1:r.health_status==="WARNING"?c.warning+=1:r.health_status==="OFFLINE"?c.offline+=1:c.normal+=1}return Array.from(o.values()).sort((r,i)=>i.total-r.total||r.name.localeCompare(i.name))},[L,x,v,F]),oe=l.useMemo(()=>{const o=new Map,r=b==="ALL"?L:L.filter(i=>Number(i.id)===Number(b));for(const i of r)for(const c of i.sectors||[])o.set(Number(c.id),{id:Number(c.id),unitId:Number(i.id),unitName:_(i.name),name:_(c.name),code:c.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const i of x){if(v!=="ALL"&&!F.has(Number(i.unit_id))||b!=="ALL"&&Number(i.unit_id)!==Number(b))continue;const c=Number(i.sector_id);o.has(c)||o.set(c,{id:c,unitId:Number(i.unit_id),unitName:_(i.unit_name||""),name:_(i.sector_name||`Setor #${c}`),code:i.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const m=o.get(c);m.total+=1,i.health_status==="CRITICAL"?m.critical+=1:i.health_status==="WARNING"?m.warning+=1:i.health_status==="OFFLINE"?m.offline+=1:m.normal+=1}return Array.from(o.values()).sort((i,c)=>c.total-i.total||i.name.localeCompare(c.name))},[L,x,b,v,F]),C=Math.max(1,...ae.map(o=>o.total)),ie=Math.max(1,...oe.map(o=>o.total)),$=l.useMemo(()=>{let o=0,r=0,i=0,c=0,m=0,k=0;for(const P of x){const u=qe(P);u==="LAPTOP"?k+=1:u==="DESKTOP"&&(m+=1),P.health_status==="OFFLINE"?i+=1:(o+=1,(P.health_status==="WARNING"||P.health_status==="CRITICAL")&&(r+=1)),P.agent_version&&Ee(P.agent_version,T)&&(c+=1)}return{total:x.length,online:o,attention:r,offline:i,outdated:c,desktops:m,laptops:k}},[x,T]),Y=l.useMemo(()=>{if(b==="ALL")return L.flatMap(r=>(r.sectors||[]).map(i=>({...i,unitName:_(r.name)})));const o=L.find(r=>Number(r.id)===Number(b));return((o==null?void 0:o.sectors)||[]).map(r=>({...r,unitName:_(o.name)}))},[L,b]),Z=l.useMemo(()=>{const o=G.trim().toLowerCase();return x.filter(r=>{if(v!=="ALL"&&!F.has(Number(r.unit_id))||b!=="ALL"&&Number(r.unit_id)!==Number(b)||E!=="ALL"&&Number(r.sector_id)!==Number(E))return!1;if(B==="REVOKED"){if(!Number(r.is_revoked))return!1}else if(B!=="ALL"&&r.health_status!==B)return!1;if(O!=="ALL"&&qe(r)!==O)return!1;if(ee==="OUTDATED"){if(!Ee(r.agent_version,T))return!1}else if(ee==="CURRENT"&&Ee(r.agent_version,T))return!1;return!(o&&![r.hostname,He(r),r.ip_address,r.mac_address,r.serial_number,r.cpu_model,r.model,r.hardware_model,r.os_version,r.unit_name,r.unit_neighborhood,r.sector_name,r.sector_code].map(c=>_(String(c||"")).toLowerCase()).join(" ").includes(o))})},[x,v,F,b,E,B,O,ee,G,T]),re=l.useMemo(()=>{const o=ne.trim().toLowerCase();return o?d.filter(r=>[r.hostname,r.unit_name,r.sector_name,r.field_name,r.old_value,r.new_value].map(i=>_(String(i||"")).toLowerCase()).join(" ").includes(o)):d},[d,ne]),fe=v!=="ALL"||b!=="ALL"||E!=="ALL"||B!=="ALL"||O!=="ALL"||ee!=="ALL"||G.trim().length>0,ve=b!=="ALL"?s.find(o=>Number(o.id)===Number(b)):null;function A(o,r){var i;r&&((i=navigator.clipboard)==null||i.writeText(String(r)).catch(()=>{}),he(o),setTimeout(()=>he(c=>c===o?"":c),1400))}function Ae(){const o=["Hostname","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],r=Z.map(u=>{var J;return[u.hostname,He(u),_(u.unit_name||""),_(u.sector_name||""),u.sector_code||"",((J=Qe[u.health_status])==null?void 0:J.label)||u.health_status,Number(u.is_revoked)?"Sim":"Nao",u.ip_address||"",u.mac_address||"",u.os_version||"",u.model||u.hardware_model||"",u.serial_number||"",u.cpu_model||"",u.ram_total_mb?Math.round(Number(u.ram_total_mb)/1024):u.ram_total_gb||"",u.disk_total_gb||"",Number(u.cpu_usage_pct||0).toFixed(1),Number(u.ram_usage_pct||0).toFixed(1),Number(u.disk_usage_pct||0).toFixed(1),u.agent_version||"",Ye(u.last_seen_at)]}),i=[o.map(Nt).join(";"),...r.map(u=>u.map(Nt).join(";"))],c=new Blob([`\uFEFF${i.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(c),k=document.createElement("a");k.href=m;const P=new Date().toISOString().slice(0,10);k.download=`pulso-rmm-inventario-${P}.csv`,document.body.appendChild(k),k.click(),k.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function N(o){var r;w({open:!0,machine:o,unitId:String(o.unit_id||((r=s[0])==null?void 0:r.id)||""),sectorId:String(o.sector_id||""),busy:!1,error:""})}async function se(){if(!j.machine||!j.unitId||!j.sectorId){w(o=>({...o,error:"Selecione a unidade e o setor de destino."}));return}w(o=>({...o,busy:!0,error:""}));try{await Re(j.machine.id,{unitId:Number(j.unitId),sectorId:Number(j.sectorId)}),w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(o){w(r=>({...r,busy:!1,error:o.message||"Não foi possível mover a estação."}))}}async function Pe(o){if(Se){xe(o.id);try{await Se(o.id,!Number(o.is_revoked))}finally{xe(null)}}}const le=s.find(o=>Number(o.id)===Number(j.unitId));return e.jsxs(Zt,{children:[e.jsxs(Jt,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(ze,{type:"button",onClick:()=>{pe==null||pe(),Le()},title:"Sincronizar inventário e histórico agora",children:[e.jsx(Je,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(ze,{type:"button",$primary:!0,onClick:Ae,disabled:Z.length===0,title:"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Dt,{size:14}),e.jsxs("span",{children:["Exportar CSV (",Z.length,")"]})]})]})]}),e.jsx(ta,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(Ve,{type:"button","data-inventory-tab":"EQUIPMENT",$active:W==="EQUIPMENT",onClick:()=>ue("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:Z.length})]}),e.jsxs(Ve,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:W==="NETWORK_DEVICES",onClick:()=>ue("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:Ne.length})]}),e.jsxs(Ve,{type:"button","data-inventory-tab":"CHANGES",$active:W==="CHANGES",onClick:()=>ue("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),e.jsx("span",{className:"t-badge",children:d.length})]})]})}),W!=="NETWORK_DEVICES"&&e.jsxs(e.Fragment,{children:[e.jsxs(Xt,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(_e,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:$.total}),e.jsxs("span",{className:"k-sub",children:[$.desktops," Desk · ",$.laptops," Note · ",s.length," ",s.length===1?"unidade":"unidades"]})]}),e.jsxs(_e,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:$.online}),e.jsx("span",{className:"k-sub",children:$.total?`${Math.round($.online/$.total*100)}% da frota`:"—"})]}),e.jsxs(_e,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:$.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(_e,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:$.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(_e,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:$.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",T.split("-")[0]]})]})]}),e.jsxs(ea,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(xt,{children:[e.jsxs(bt,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Mt,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[b!=="ALL"&&e.jsx(Ke,{type:"button",onClick:()=>{R("ALL"),z("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[ae.length," unidades"]})]})]}),e.jsx(gt,{children:ae.map(o=>{const r=String(o.id)===String(b),i=$.total>0?Math.round(o.total/$.total*100):0,c=o.normal+o.warning+o.critical;return e.jsxs(ft,{type:"button",$active:r,onClick:()=>{r?(R("ALL"),z("ALL")):(R(String(o.id)),z("ALL"))},title:`Clique para filtrar estações de ${o.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:o.name}),(o.neighborhood||o.code)&&e.jsxs("span",{className:"qr-sub",children:[o.neighborhood||o.code,o.neighborhood&&o.code?` · ${o.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[o.total," ",o.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[i,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${o.normal/C*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.warning/C*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.critical/C*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.offline/C*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:o.total===0?"Sem estações":`${c} on · ${o.offline} off`})]})]},o.id)})})]}),e.jsxs(xt,{children:[e.jsxs(bt,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Rt,{size:14}),e.jsx("span",{children:ve?`Setores — ${_(ve.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[E!=="ALL"&&e.jsx(Ke,{type:"button",onClick:()=>z("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[oe.length," setores"]})]})]}),e.jsx(gt,{children:oe.length===0?e.jsx(Fe,{children:"Nenhum setor cadastrado nesta unidade."}):oe.map(o=>{const r=String(o.id)===String(E),i=o.normal+o.warning+o.critical;return e.jsxs(ft,{type:"button",$active:r,onClick:()=>{r?z("ALL"):(R(String(o.unitId)),z(String(o.id)))},title:`Clique para filtrar estações do setor ${o.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:o.name}),e.jsxs("span",{className:"qr-sub",children:[o.code,b==="ALL"&&o.unitName?` · ${o.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[o.total," ",o.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${o.normal/ie*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.warning/ie*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.critical/ie*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.offline/ie*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:o.total===0?"Vazio":`${i} on · ${o.offline} off`})]})]},o.id)})})]})]})]}),W==="NETWORK_DEVICES"?e.jsx(Yt,{token:t,units:s,currentUser:M,networkSyncNonce:U,latestDiscoveryEvent:Me,onOpenUnitInMap:h,onOpenMachineInMap:o=>{const r=x.find(i=>Number(i.id)===Number(o));r&&D&&D(r)}}):W==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(vt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ze,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, IP, MAC, serial, modelo ou CPU...",value:G,onChange:o=>we(o.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:v,onChange:o=>{$e(o.target.value),R("ALL"),z("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",ge.length,")"]}),ge.map(o=>e.jsxs("option",{value:o.key,children:[o.label," (",o.count,")"]},o.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:b,onChange:o=>{R(o.target.value),z("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),L.map(o=>e.jsx("option",{value:String(o.id),children:_(o.name)},o.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:E,onChange:o=>z(o.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Y.map(o=>e.jsxs("option",{value:String(o.id),children:[_(o.name),b==="ALL"?` (${o.unitName})`:""]},o.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:B,onChange:o=>X(o.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"NORMAL",children:"Online"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"REVOKED",children:"Revogados"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:O,onChange:o=>K(o.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:ee,onChange:o=>q(o.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),fe&&e.jsx(Ke,{type:"button",onClick:()=>{we(""),$e("ALL"),R("ALL"),z("ALL"),X("ALL"),K("ALL"),q("ALL")},children:"Limpar filtros"})]}),e.jsx(jt,{children:e.jsx(_t,{children:Z.length===0?e.jsx(Fe,{children:"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(yt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:Z.map(o=>{const r=Qe[o.health_status]||Qe.OFFLINE,i=o.agent_version&&Ee(o.agent_version,T),c=!!Number(o.is_revoked),m=qe(o),k=He(m),P=`ip-${o.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>D==null?void 0:D(o),title:"Abrir esta estação no mapa",children:[e.jsx("span",{children:o.hostname}),e.jsx(ye,{$bg:m==="LAPTOP"?"rgba(37, 99, 235, 0.11)":m==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:m==="LAPTOP"?"#1D4ED8":m==="SERVER"?"#6D28D9":"#475569",children:k}),c&&e.jsx(ye,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:o.os_version||"",children:o.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:_(o.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[_(o.sector_name||"—"),o.sector_code?` · ${o.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(ye,{$bg:r.bg,$color:r.color,children:[e.jsx("i",{}),r.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(o.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(o.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(o.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(aa,{type:"button",onClick:()=>A(P,o.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:o.ip_address||"—"}),V===P?e.jsx(wt,{size:12}):e.jsx(Bt,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:o.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const u=o.ram_total_mb?Math.round(Number(o.ram_total_mb)/1024):o.ram_total_gb||null,J=o.model||o.hardware_model||o.cpu_model||"—",Ie=[u?`${u}GB RAM`:null,o.disk_total_gb?`${o.disk_total_gb}GB${o.disk_type&&o.disk_type!=="UNKNOWN"?` ${o.disk_type}`:""}`:null,o.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${J}${o.cpu_model&&J!==o.cpu_model?` · ${o.cpu_model}`:""}`,children:J}),e.jsx("div",{className:"sub-line mono",title:Ie,children:Ie||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(ye,{$bg:i?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:i?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(o.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Ye(o.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(oa,{children:[e.jsxs(Te,{type:"button",$accent:!0,onClick:()=>D==null?void 0:D(o),title:"Focar estação no mapa",children:[e.jsx(St,{size:12}),e.jsx("span",{children:"Mapa"})]}),ke&&e.jsxs(Te,{type:"button",onClick:()=>N(o),title:"Mover estação de unidade ou setor",children:[e.jsx(Ot,{size:12}),e.jsx("span",{children:"Mover"})]}),be&&e.jsxs(Te,{type:"button",$danger:!c,$accent:c,disabled:Q===o.id,onClick:()=>Pe(o),title:c?"Reativar comunicação do agente":"Revogar credencial do agente",children:[c?e.jsx(qt,{size:12}):e.jsx(Ht,{size:12}),e.jsx("span",{children:c?"Reativar":"Revogar"})]})]})})]},o.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(vt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ze,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:ne,onChange:o=>te(o.target.value)})]})}),e.jsx(jt,{children:e.jsx(_t,{children:Ce?e.jsx(Fe,{children:"Carregando histórico de alterações de hardware..."}):re.length===0?e.jsx(Fe,{children:"Nenhuma troca de componente ou alteração de hardware registrada até o momento."}):e.jsxs(yt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Campo alterado"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:re.map(o=>e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Ye(o.changed_at)}),e.jsx("td",{style:{fontWeight:700},children:o.hostname||`PC #${o.machine_id}`}),e.jsxs("td",{children:[_(o.unit_name||"—"),o.sector_name?` · ${_(o.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(ye,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:na[o.field_name]||o.field_name})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:o.old_value||"—"})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:o.new_value||"—"})]})]},o.id))})]})})})]}),j.open&&j.machine&&e.jsx(ra,{onClick:()=>!j.busy&&w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(sa,{onClick:o=>o.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",j.machine.hostname]}),e.jsx(Te,{type:"button",onClick:()=>w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(De,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:j.unitId,onChange:o=>{const r=o.target.value,i=s.find(c=>Number(c.id)===Number(r));w(c=>{var m,k;return{...c,unitId:r,sectorId:String(((k=(m=i==null?void 0:i.sectors)==null?void 0:m[0])==null?void 0:k.id)||"")}})},children:s.map(o=>e.jsx("option",{value:String(o.id),children:_(o.name)},o.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:j.sectorId,onChange:o=>w(r=>({...r,sectorId:o.target.value})),children:((le==null?void 0:le.sectors)||[]).map(o=>e.jsxs("option",{value:String(o.id),children:[_(o.name)," (",o.code,")"]},o.id))})]}),j.error&&e.jsx("div",{className:"m-err",children:j.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ze,{type:"button",disabled:j.busy,onClick:()=>w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(ze,{type:"button",$primary:!0,disabled:j.busy,onClick:se,children:j.busy?"Movendo...":"Salvar localização"})]})]})})]})}export{la as InventoryView};
