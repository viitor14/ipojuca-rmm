import{r as d,A as H,j as e,B as Ke,C as me,E as gt,G as ot,H as Ft,J as rt,K as ft,L as zt,N as At,O as Tt,P as Le,l as Dt,Q as Pt,h as m,T as jt,U as vt,V as Rt,f as b,a as nt,X as qe,Y as it,Z as Mt,_ as Bt,$ as Ot,R as qt,a0 as Ut,a1 as Ht,a2 as Wt,a3 as Kt,a4 as Gt,a5 as Vt,a6 as Qt}from"./index-Camb_a22.js";const Yt=m.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Zt=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,$e=m.div`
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
`,Jt=m.div`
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
`,N=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:i})=>t?i.colors.brandPrimary:i.colors.borderStrong};
  background: ${({$primary:t,theme:i})=>t?i.colors.brandPrimary:i.colors.bgSurface};
  color: ${({$primary:t,theme:i})=>t?"#FFFFFF":i.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:i})=>t?i.colors.brandPrimaryHover:i.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,_t=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,yt=m.table`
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
`,Xt=m.div`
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
`,Nt=m.span`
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
`,ea=m.div`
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
`,St=m.div`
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
`,lt=m.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,dt=m.div`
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
`,ct=m.div`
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
`,ue=m.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,wt={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function ta({token:t,units:i=[],currentUser:g,networkSyncNonce:Ae=0,latestDiscoveryEvent:ee=null,onOpenUnitInMap:Ge,onOpenMachineInMap:Ve}){var s,o,l,p,x;const[D,W]=d.useState([]),[h,Qe]=d.useState(null),[Ye,Pe]=d.useState({}),[be,S]=d.useState(!0),[te,ie]=d.useState(""),[k,L]=d.useState("ALL"),[re,v]=d.useState("ALL"),[A,K]=d.useState("ALL"),[P,R]=d.useState(null),[le,M]=d.useState(null),[Ee,I]=d.useState(!1),[G,Ie]=d.useState(null),[c,j]=d.useState(wt),[ge,Fe]=d.useState(!1),[fe,V]=d.useState(""),[je,B]=d.useState(!1),[Q,ae]=d.useState(""),[ze,Te]=d.useState(""),[De,ne]=d.useState(!1),[ve,O]=d.useState(!1),[de,se]=d.useState([]),[E,Ze]=d.useState(null),[Y,f]=d.useState(null),[F,ce]=d.useState(!1),[pe,_e]=d.useState(""),[w,ye]=d.useState(null),[y,z]=d.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[Ne,$]=d.useState(!1),[q,Z]=d.useState(null),J=(g==null?void 0:g.role)==="TECH_N1"||(g==null?void 0:g.role)==="ADMIN_N2",he=(g==null?void 0:g.role)==="ADMIN_N2",T=d.useCallback(async()=>{if(t)try{const a=await H.getNetworkDevices(t);W(a.devices||[]),Qe(a.summary||null),Pe(a.unit_probes||{})}catch(a){M({err:!0,text:a.message||"Erro ao carregar ativos de rede."})}finally{S(!1)}},[t]);d.useEffect(()=>{T()},[T,Ae]),d.useEffect(()=>{!ee||!je||Number(ee.unit_id)===Number(Q)&&(se(ee.discovered||[]),O(!1),f({err:!1,text:`Varredura concluída pela sonda ${ee.probe_hostname}: ${(ee.discovered||[]).length} ativo(s) encontrado(s).`}))},[ee,je,Q]);const C=d.useMemo(()=>{const a=i.find(r=>Number(r.id)===Number(c.unit_id));return(a==null?void 0:a.sectors)||[]},[i,c.unit_id]),Re=d.useMemo(()=>{const a=te.trim().toLowerCase();return D.filter(r=>{if(k!=="ALL"&&Number(r.unit_id)!==Number(k)||re!=="ALL"&&r.device_type!==re)return!1;if(A!=="ALL"){if(A==="ATTENTION"){if(r.health_status!=="WARNING"&&r.health_status!=="CRITICAL")return!1}else if(r.health_status!==A)return!1}return a?String(r.name||"").toLowerCase().includes(a)||String(r.ip_address||"").toLowerCase().includes(a)||String(r.hostname||"").toLowerCase().includes(a)||String(r.mac_address||"").toLowerCase().includes(a)||String(r.vendor||"").toLowerCase().includes(a)||String(r.model||"").toLowerCase().includes(a)||String(r.unit_name||"").toLowerCase().includes(a)||String(r.sector_name||"").toLowerCase().includes(a):!0})},[D,te,k,re,A]),U=(a=null)=>{var n;const r=(a==null?void 0:a.unit_id)||(k!=="ALL"?Number(k):((n=i[0])==null?void 0:n.id)||"");Ie(null),V(""),j({...wt,unit_id:String(r),sector_id:"",name:(a==null?void 0:a.name)||"",device_type:(a==null?void 0:a.device_type)||"PRINTER",ip_address:(a==null?void 0:a.ip_address)||"",hostname:(a==null?void 0:a.hostname)||"",vendor:(a==null?void 0:a.vendor)||"",model:(a==null?void 0:a.model)||"",mac_address:(a==null?void 0:a.mac_address)||"",snmp_community:"public"}),I(!0)},Me=a=>{Ie(a),V(""),j({unit_id:String(a.unit_id),sector_id:a.sector_id?String(a.sector_id):"",name:a.name||"",device_type:a.device_type||"PRINTER",ip_address:a.ip_address||"",hostname:a.hostname||"",vendor:a.vendor||"",model:a.model||"",mac_address:a.mac_address||"",check_mode:a.check_mode||"AUTO",snmp_enabled:!!a.snmp_enabled,snmp_version:a.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(a.poll_interval_sec||60),toner_warn_pct:Number(a.toner_warn_pct??15),toner_crit_pct:Number(a.toner_crit_pct??5),sync_approved_printer:!!a.sync_approved_printer}),I(!0)},Je=async a=>{a.preventDefault();const r=c.ip_address.trim(),n=c.hostname.trim();if(!r&&!n){V("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}Fe(!0),V("");try{const u={unit_id:Number(c.unit_id),sector_id:c.sector_id?Number(c.sector_id):null,name:c.name.trim(),device_type:c.device_type,ip_address:r||null,hostname:n||null,vendor:c.vendor.trim()||null,model:c.model.trim()||null,mac_address:c.mac_address.trim()||null,check_mode:c.check_mode,snmp_enabled:c.snmp_enabled,snmp_version:c.snmp_version,poll_interval_sec:Number(c.poll_interval_sec||60),toner_warn_pct:Number(c.toner_warn_pct||15),toner_crit_pct:Number(c.toner_crit_pct||5),sync_approved_printer:c.sync_approved_printer};c.snmp_community.trim()&&(u.snmp_community=c.snmp_community.trim()),G?(await H.updateNetworkDevice(t,G.id,u),M({err:!1,text:`Ativo "${u.name}" atualizado com sucesso.`})):(await H.createNetworkDevice(t,u),M({err:!1,text:`Ativo "${u.name}" cadastrado e agendado para 1ª sondagem imediata.`})),I(!1),await T()}catch(u){V(u.message||"Falha ao salvar ativo de rede.")}finally{Fe(!1)}},Se=d.useCallback(async a=>{if(a){ne(!0);try{const r=await H.getDiscoveredNetworkDevices(t,a);se(r.discovered||[]),Ze(r.probe||null)}catch(r){f({err:!0,text:r.message})}finally{ne(!1)}}},[t]),Be=()=>{var r;const a=String(k!=="ALL"?k:((r=i[0])==null?void 0:r.id)||"");ae(a),Te(""),f(null),O(!1),B(!0),a&&Se(a)},Xe=async()=>{var a;if(Q){O(!0),f(null);try{const r=await H.triggerUnitNetworkDiscovery(t,Q,{subnet_cidr:ze.trim()||null});f({err:!1,text:`Descoberta enviada para a sonda ${((a=r.probe_machine)==null?void 0:a.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(r){O(!1),f({err:!0,text:r.message})}}},Oe=d.useCallback(async a=>{var r,n,u;if(a){Z(null);try{const _=await H.getUnitProbeSettings(t,a);ye(_),z({probe_mode:((r=_.settings)==null?void 0:r.probe_mode)||"AUTO",preferred_machine_id:(n=_.settings)!=null&&n.preferred_machine_id?String(_.settings.preferred_machine_id):"",subnet_cidr:((u=_.settings)==null?void 0:u.subnet_cidr)||"",default_snmp_community:""})}catch(_){Z({err:!0,text:_.message})}}},[t]),et=()=>{var r;const a=String(k!=="ALL"?k:((r=i[0])==null?void 0:r.id)||"");_e(a),ce(!0),a&&Oe(a)},tt=async a=>{if(a.preventDefault(),!!pe){$(!0),Z(null);try{const r={probe_mode:y.probe_mode,preferred_machine_id:y.preferred_machine_id?Number(y.preferred_machine_id):null,subnet_cidr:y.subnet_cidr.trim()||null};y.default_snmp_community.trim()&&(r.default_snmp_community=y.default_snmp_community.trim());const n=await H.updateUnitProbeSettings(t,pe,r);ye(n),Z({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await T()}catch(r){Z({err:!0,text:r.message})}finally{$(!1)}}},at=async(a,r)=>{var n;a.stopPropagation();try{const u=await H.probeNetworkDeviceNow(t,r);M({err:!1,text:`Sondagem imediata agendada na sonda ${((n=u.probe_machine)==null?void 0:n.hostname)||"da unidade"}.`})}catch(u){M({err:!0,text:u.message})}},we=a=>{const r=a.metrics||{};if(a.device_type==="PRINTER"){const n=Number(a.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[a.queue_count," na fila"]}):null,u=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[r.page_count?`${Number(r.page_count).toLocaleString("pt-BR")} págs`:"",r.page_count&&Number(a.pages_today||0)>0?" · ":"",Number(a.pages_today||0)>0?`${a.pages_today} hoje`:"",n]});if(r.min_toner_pct!==null&&r.min_toner_pct!==void 0){const _=Number(r.min_toner_pct),st=_<=Number(a.toner_crit_pct??5)?"#C81E1E":_<=Number(a.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(ea,{$color:st,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${_}%`}})}),e.jsxs("span",{className:"txt",children:[_,"%"]})]}),u]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:r.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(a.pages_today||0)>0||Number(a.queue_count||0)>0)&&u]})}return a.device_type==="SWITCH"||a.device_type==="ROUTER"||a.device_type==="ACCESS_POINT"?r.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[r.ports_up??0,"/",r.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):a.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:r.on_battery?"#C81E1E":"#166534"},children:r.on_battery?"Em bateria":"Rede elétrica"}),r.battery_pct!==null&&r.battery_pct!==void 0?` · ${r.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(r.open_ports)&&r.open_ports.length>0?`Portas ${r.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Yt,{"data-network-devices-view":"true",children:[e.jsxs(Zt,{children:[e.jsxs($e,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(h==null?void 0:h.total)??D.length}),e.jsxs("span",{className:"k-sub",children:[((s=h==null?void 0:h.by_type)==null?void 0:s.PRINTER)||0," imp · ",(((o=h==null?void 0:h.by_type)==null?void 0:o.SWITCH)||0)+(((l=h==null?void 0:h.by_type)==null?void 0:l.ROUTER)||0)," rede · ",((p=h==null?void 0:h.by_type)==null?void 0:p.UPS)||0," nobreak"]})]}),e.jsxs($e,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(h==null?void 0:h.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs($e,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((h==null?void 0:h.warning)??0)+((h==null?void 0:h.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(h==null?void 0:h.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs($e,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(h==null?void 0:h.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs($e,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(h==null?void 0:h.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",i.length," unidade(s)"]})]})]}),le&&e.jsx(ue,{$err:le.err,children:le.text}),e.jsxs(Jt,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:te,onChange:a=>ie(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:k,onChange:a=>L(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",i.length,")"]}),i.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:re,onChange:a=>v(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(me).map(([a,r])=>e.jsx("option",{value:a,children:r.label},a))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:A,onChange:a=>K(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(N,{type:"button",onClick:T,title:"Atualizar lista",children:[e.jsx(gt,{size:14})," Atualizar"]}),J&&e.jsxs(N,{type:"button",onClick:Be,"data-netdev-action":"discover",children:[e.jsx(ot,{size:14})," Descobrir na LAN"]}),he&&e.jsxs(N,{type:"button",onClick:et,"data-netdev-action":"probes",children:[e.jsx(Ft,{size:14})," Sondas"]}),J&&e.jsxs(N,{type:"button",$primary:!0,onClick:()=>U(),"data-netdev-action":"create",children:[e.jsx(rt,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(_t,{children:be?e.jsx(St,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):Re.length===0?e.jsxs(St,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),J&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(N,{type:"button",onClick:Be,children:[e.jsx(ot,{size:14})," Descobrir na LAN"]}),e.jsxs(N,{type:"button",$primary:!0,onClick:()=>U(),children:[e.jsx(rt,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(yt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:Re.map(a=>{const r=me[a.device_type]||me.OTHER,n=a.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:ft[a.health_status]||ft.UNKNOWN,u=Ye[a.unit_id];return e.jsxs("tr",{onClick:()=>R(a.id),"data-netdev-row":a.id,children:[e.jsx("td",{children:e.jsxs(Xt,{$tint:r.color,children:[e.jsx("span",{className:"ico-box",children:zt(a.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:a.name}),e.jsxs("div",{className:"meta",children:[r.short,a.vendor||a.model?` · ${[a.vendor,a.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:a.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(At,{size:11})," ",a.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:a.ip_address||a.hostname||"Aguardando DHCP"}),a.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:a.hostname&&a.ip_address?`${a.hostname}${a.mac_address?` · ${a.mac_address}`:""}`:a.mac_address||(a.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:we(a)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:a.latency_ms!==null&&a.latency_ms!==void 0?`${a.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:u!=null&&u.elected_machine?`Sonda: ${u.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(Nt,{$bg:n.bg,$fg:n.fg,$dot:n.dot,children:[e.jsx("span",{className:"dot"}),n.label]})}),e.jsx("td",{style:{textAlign:"right"},children:J&&e.jsxs(N,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:_=>at(_,a.id),children:[e.jsx(gt,{size:12})," Testar"]})})]},a.id)})})]})}),P&&e.jsx(Tt,{token:t,deviceId:P,currentUser:g,syncNonce:Ae,onClose:()=>R(null),onEditDevice:a=>{R(null),Me(a)},onDeletedDevice:()=>{R(null),T()},onUpdatedDevice:()=>T(),onOpenUnitInMap:Ge,onOpenProbeMachine:Ve}),Ee&&e.jsx(lt,{onClick:()=>I(!1),children:e.jsxs(dt,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:G?`Editar ativo: ${G.name}`:"Cadastrar ativo de rede"}),e.jsx(N,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>I(!1),children:e.jsx(Le,{size:14})})]}),e.jsxs("form",{onSubmit:Je,children:[e.jsxs("div",{className:"m-body",children:[fe&&e.jsx(ue,{$err:!0,children:fe}),e.jsxs(ct,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:c.unit_id,onChange:a=>j({...c,unit_id:a.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),i.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:c.sector_id,onChange:a=>j({...c,sector_id:a.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),C.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:c.device_type,onChange:a=>j({...c,device_type:a.target.value}),children:Object.entries(me).map(([a,r])=>e.jsx("option",{value:a,children:r.label},a))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:c.name,onChange:a=>j({...c,name:a.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:c.hostname,onChange:a=>j({...c,hostname:a.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",c.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!c.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:c.ip_address,onChange:a=>j({...c,ip_address:a.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:c.check_mode,onChange:a=>j({...c,check_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:c.mac_address,onChange:a=>j({...c,mac_address:a.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:c.vendor,onChange:a=>j({...c,vendor:a.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:c.model,onChange:a=>j({...c,model:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:G?"(deixe vazio para manter atual)":"public",value:c.snmp_community,onChange:a=>j({...c,snmp_community:a.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:c.poll_interval_sec,onChange:a=>j({...c,poll_interval_sec:a.target.value})})]}),c.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:c.toner_warn_pct,onChange:a=>j({...c,toner_warn_pct:a.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:c.toner_crit_pct,onChange:a=>j({...c,toner_crit_pct:a.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:c.sync_approved_printer,onChange:a=>j({...c,sync_approved_printer:a.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(N,{type:"button",onClick:()=>I(!1),children:"Cancelar"}),e.jsx(N,{type:"submit",$primary:!0,disabled:ge,children:ge?"Salvando...":G?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),je&&e.jsx(lt,{onClick:()=>B(!1),children:e.jsxs(dt,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(N,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>B(!1),children:e.jsx(Le,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(ct,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:Q,onChange:a=>{ae(a.target.value),Se(a.target.value)},children:i.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:ze,onChange:a=>Te(a.target.value)})]})]}),E&&e.jsx(ue,{$err:!E.elected_machine,children:E.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",E.elected_machine.hostname," (",E.elected_machine.ip_address," · v",E.elected_machine.agent_version,")",!E.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Dt,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),Y&&e.jsx(ue,{$err:Y.err,children:Y.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:De?"Carregando resultados...":`${de.length} equipamento(s) descoberto(s)`}),e.jsxs(N,{type:"button",$primary:!0,disabled:ve||!(E!=null&&E.elected_machine),onClick:Xe,children:[e.jsx(ot,{size:14})," ",ve?"Varrendo LAN...":"Iniciar varredura"]})]}),de.length>0&&e.jsx(_t,{children:e.jsxs(yt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:de.map(a=>{const r=me[a.suggested_type]||me.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[a.ip_address,a.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:a.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:r.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.vendor,a.model||a.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(a.open_ports||[]).join(", ")||"—",a.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:a.already_monitored?e.jsxs(Nt,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(Pt,{size:11})," Monitorado"]}):e.jsxs(N,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{B(!1);const n=String(a.hostname_hint||"").trim(),u=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(n)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(n)?n:"";U({unit_id:Number(Q),device_type:a.suggested_type,ip_address:a.ip_address,hostname:u,mac_address:a.mac_address||"",vendor:a.vendor||"",model:a.model||"",name:a.hostname_hint||`${r.short} ${a.vendor||a.ip_address}`.trim()})},children:[e.jsx(rt,{size:12})," Monitorar"]})})]},a.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(N,{type:"button",onClick:()=>B(!1),children:"Fechar"})})]})}),F&&e.jsx(lt,{onClick:()=>ce(!1),children:e.jsxs(dt,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(N,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>ce(!1),children:e.jsx(Le,{size:14})})]}),e.jsxs("form",{onSubmit:tt,children:[e.jsxs("div",{className:"m-body",children:[q&&e.jsx(ue,{$err:q.err,children:q.text}),e.jsxs(ct,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:pe,onChange:a=>{_e(a.target.value),Oe(a.target.value)},children:i.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:y.probe_mode,onChange:a=>z({...y,probe_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:y.preferred_machine_id,onChange:a=>z({...y,preferred_machine_id:a.target.value}),disabled:y.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),((w==null?void 0:w.candidates)||[]).map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",a.ip_address," · ",a.health_status,")"]},a.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:y.subnet_cidr,onChange:a=>z({...y,subnet_cidr:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(x=w==null?void 0:w.settings)!=null&&x.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:y.default_snmp_community,onChange:a=>z({...y,default_snmp_community:a.target.value})})]})]}),w&&e.jsx(ue,{$err:!w.elected_machine,children:w.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",w.elected_machine.hostname," (",w.elected_machine.ip_address,") · ",w.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(N,{type:"button",onClick:()=>ce(!1),children:"Fechar"}),e.jsx(N,{type:"submit",$primary:!0,disabled:Ne,children:Ne?"Salvando...":"Salvar configuração"})]})]})]})})]})}const aa=m.div`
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
`,sa=m.div`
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
`,Ce=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:i})=>t?i.colors.brandPrimary:i.colors.borderStrong};
  background: ${({$primary:t,theme:i})=>t?i.colors.brandPrimary:i.colors.bgSurface};
  color: ${({$primary:t,theme:i})=>t?"#FFFFFF":i.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:i})=>t?i.colors.brandPrimaryHover:i.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Et=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,X=m.div`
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
`,oa=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,$t=m.div`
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
`,Ct=m.div`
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
`,pt=m.button`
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
`,kt=m.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,Lt=m.button`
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
    background: ${({$active:t,theme:i})=>t?i.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$active:t,theme:i})=>t?"#E7F2EC":i.colors.bgSurfaceSubtle};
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
`,ra=m.div`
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
`,na=m(Et)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ia=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$open:t,theme:i})=>t?i.colors.brandPrimary:i.colors.borderStrong};
  background: ${({$open:t})=>t?"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$open:t,theme:i})=>t?i.colors.brandPrimary:i.colors.textPrimary};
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
`,la=m.div`
  padding: 12px 16px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border-top: 1px dashed ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 8px;

  .swm-head {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .swm-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 8px;
  }
`,da=m.div`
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
`,Ue=m.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:i})=>t?i.colors.textPrimary:i.colors.textSecondary};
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
    background: ${({$active:t,theme:i})=>t?i.colors.brandPrimary:"transparent"};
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
    color: ${({$active:t,theme:i})=>t?i.colors.brandPrimary:i.colors.textSecondary};
  }
`,ht=m.div`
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
`,mt=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,ut=m.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,xt=m.table`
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
`,oe=m.span`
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
`,ca=m.button`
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
`,pa=m.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,He=m.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:i,theme:g})=>t?g.colors.status.CRITICAL:i?g.colors.brandPrimary:g.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:t,theme:i})=>t?"rgba(200, 30, 30, 0.08)":i.colors.bgSurfaceHover};
    border-color: ${({$danger:t,theme:i})=>t?"rgba(200, 30, 30, 0.32)":i.colors.borderStrong};
    color: ${({$danger:t,theme:i})=>t?i.colors.status.CRITICAL:i.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,xe=m.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,ha=m.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,ma=m.div`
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
`,ke={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},ua={hostname:"Hostname",ram_total_mb:"Memória RAM (MB)",ram_total_gb:"Memória RAM (GB)",disk_total_gb:"Disco total (GB)",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"};function We(t){let i=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(i)&&(i=`'${i}`),`"${i.replace(/"/g,'""')}"`}function bt(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?"—":i.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function ba({token:t,units:i=[],allMachines:g=[],networkDevices:Ae=[],networkSyncNonce:ee=0,softwareSyncNonce:Ge=0,latestDiscoveryEvent:Ve=null,currentUser:D,latestAgentVersion:W="2.10.0-native-exe",onOpenMachineInMap:h,onOpenUnitInMap:Qe,onUpdateLocation:Ye,onRevokeMachine:Pe,onRefreshFleet:be}){const[S,te]=d.useState("EQUIPMENT"),[ie,k]=d.useState(""),[L,re]=d.useState("ALL"),[v,A]=d.useState("ALL"),[K,P]=d.useState("ALL"),[R,le]=d.useState("ALL"),[M,Ee]=d.useState("ALL"),[I,G]=d.useState("ALL"),[Ie,c]=d.useState(""),[j,ge]=d.useState([]),[Fe,fe]=d.useState(!1),[V,je]=d.useState(""),[B,Q]=d.useState([]),[ae,ze]=d.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[Te,De]=d.useState(!1),[ne,ve]=d.useState(""),[O,de]=d.useState("ALL"),[se,E]=d.useState("ALL"),[Ze,Y]=d.useState(null),[f,F]=d.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[ce,pe]=d.useState(null),_e=(D==null?void 0:D.role)==="ADMIN_N2",w=_e||(D==null?void 0:D.role)==="TECH_N1",ye=async()=>{if(t){fe(!0);try{const s=await H.getInventoryChanges(t,{limit:150});ge(s.changes||[])}catch{ge([])}finally{fe(!1)}}};d.useEffect(()=>{ye()},[t]);const y=async()=>{if(t){De(!0);try{const s=await H.getFleetSoftware(t,{unitId:O!=="ALL"?O:null,scope:se!=="ALL"?se:null});Q(Array.isArray(s==null?void 0:s.catalog)?s.catalog:[]),s!=null&&s.summary&&ze(s.summary)}catch{Q([])}finally{De(!1)}}};d.useEffect(()=>{y()},[t,O,se,Ge]);const z=d.useMemo(()=>{const s=ne.trim().toLowerCase();return s?B.filter(o=>{const l=(o.versions||[]).join(" "),p=(o.machines||[]).map(a=>a.hostname).join(" ");return`${o.software_name||""} ${o.publisher||""} ${l} ${p}`.toLowerCase().includes(s)}):B},[B,ne]),Ne=d.useMemo(()=>{const s=new Map;for(const o of i){const l=jt(o),p=s.get(l)||{key:l,label:Qt(l),count:0};p.count+=1,s.set(l,p)}return[...s.values()].sort((o,l)=>o.key===vt?1:l.key===vt?-1:o.label.localeCompare(l.label,"pt-BR"))},[i]),$=d.useMemo(()=>L==="ALL"?i:i.filter(s=>jt(s)===L),[i,L]),q=d.useMemo(()=>new Set($.map(s=>Number(s.id))),[$]),Z=d.useMemo(()=>{const s=new Map;for(const o of $)s.set(Number(o.id),{id:Number(o.id),name:b(o.name),code:o.code||"",neighborhood:Rt(o),total:0,normal:0,warning:0,critical:0,offline:0});for(const o of g){const l=Number(o.unit_id);if(L!=="ALL"&&!q.has(l))continue;s.has(l)||s.set(l,{id:l,name:b(o.unit_name||`Unidade #${l}`),code:"",neighborhood:b(o.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const p=s.get(l);p.total+=1,o.health_status==="CRITICAL"?p.critical+=1:o.health_status==="WARNING"?p.warning+=1:o.health_status==="OFFLINE"?p.offline+=1:p.normal+=1}return Array.from(s.values()).sort((o,l)=>l.total-o.total||o.name.localeCompare(l.name))},[$,g,L,q]),J=d.useMemo(()=>{const s=new Map,o=v==="ALL"?$:$.filter(l=>Number(l.id)===Number(v));for(const l of o)for(const p of l.sectors||[])s.set(Number(p.id),{id:Number(p.id),unitId:Number(l.id),unitName:b(l.name),name:b(p.name),code:p.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const l of g){if(L!=="ALL"&&!q.has(Number(l.unit_id))||v!=="ALL"&&Number(l.unit_id)!==Number(v))continue;const p=Number(l.sector_id);s.has(p)||s.set(p,{id:p,unitId:Number(l.unit_id),unitName:b(l.unit_name||""),name:b(l.sector_name||`Setor #${p}`),code:l.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const x=s.get(p);x.total+=1,l.health_status==="CRITICAL"?x.critical+=1:l.health_status==="WARNING"?x.warning+=1:l.health_status==="OFFLINE"?x.offline+=1:x.normal+=1}return Array.from(s.values()).sort((l,p)=>p.total-l.total||l.name.localeCompare(p.name))},[$,g,v,L,q]),he=Math.max(1,...Z.map(s=>s.total)),T=Math.max(1,...J.map(s=>s.total)),C=d.useMemo(()=>{let s=0,o=0,l=0,p=0,x=0,a=0;for(const r of g){const n=nt(r);n==="LAPTOP"?a+=1:n==="DESKTOP"&&(x+=1),r.health_status==="OFFLINE"?l+=1:(s+=1,(r.health_status==="WARNING"||r.health_status==="CRITICAL")&&(o+=1)),r.agent_version&&qe(r.agent_version,W)&&(p+=1)}return{total:g.length,online:s,attention:o,offline:l,outdated:p,desktops:x,laptops:a}},[g,W]),Re=d.useMemo(()=>{if(v==="ALL")return $.flatMap(o=>(o.sectors||[]).map(l=>({...l,unitName:b(o.name)})));const s=$.find(o=>Number(o.id)===Number(v));return((s==null?void 0:s.sectors)||[]).map(o=>({...o,unitName:b(s.name)}))},[$,v]),U=d.useMemo(()=>{const s=ie.trim().toLowerCase();return g.filter(o=>{if(L!=="ALL"&&!q.has(Number(o.unit_id))||v!=="ALL"&&Number(o.unit_id)!==Number(v)||K!=="ALL"&&Number(o.sector_id)!==Number(K))return!1;if(R==="REVOKED"){if(!Number(o.is_revoked))return!1}else if(R!=="ALL"&&o.health_status!==R)return!1;if(M!=="ALL"&&nt(o)!==M)return!1;if(I==="OUTDATED"){if(!qe(o.agent_version,W))return!1}else if(I==="CURRENT"&&qe(o.agent_version,W))return!1;return!(s&&![o.hostname,it(o),o.ip_address,o.mac_address,o.serial_number,o.cpu_model,o.model,o.hardware_model,o.os_version,o.unit_name,o.unit_neighborhood,o.sector_name,o.sector_code].map(p=>b(String(p||"")).toLowerCase()).join(" ").includes(s))})},[g,L,q,v,K,R,M,I,ie,W]),Me=d.useMemo(()=>{const s=V.trim().toLowerCase();return s?j.filter(o=>[o.hostname,o.unit_name,o.sector_name,o.field_name,o.old_value,o.new_value].map(l=>b(String(l||"")).toLowerCase()).join(" ").includes(s)):j},[j,V]),Je=L!=="ALL"||v!=="ALL"||K!=="ALL"||R!=="ALL"||M!=="ALL"||I!=="ALL"||ie.trim().length>0,Se=v!=="ALL"?i.find(s=>Number(s.id)===Number(v)):null;function Be(s,o){var l;o&&((l=navigator.clipboard)==null||l.writeText(String(o)).catch(()=>{}),c(s),setTimeout(()=>c(p=>p===s?"":p),1400))}function Xe(){const s=["Hostname","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],o=U.map(n=>{var u;return[n.hostname,it(n),b(n.unit_name||""),b(n.sector_name||""),n.sector_code||"",((u=ke[n.health_status])==null?void 0:u.label)||n.health_status,Number(n.is_revoked)?"Sim":"Nao",n.ip_address||"",n.mac_address||"",n.os_version||"",n.model||n.hardware_model||"",n.serial_number||"",n.cpu_model||"",n.ram_total_mb?Math.round(Number(n.ram_total_mb)/1024):n.ram_total_gb||"",n.disk_total_gb||"",Number(n.cpu_usage_pct||0).toFixed(1),Number(n.ram_usage_pct||0).toFixed(1),Number(n.disk_usage_pct||0).toFixed(1),n.agent_version||"",bt(n.last_seen_at)]}),l=[s.map(We).join(";"),...o.map(n=>n.map(We).join(";"))],p=new Blob([`\uFEFF${l.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(p),a=document.createElement("a");a.href=x;const r=new Date().toISOString().slice(0,10);a.download=`pulso-rmm-inventario-${r}.csv`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function Oe(){const s=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],o=z.map(n=>[b(n.software_name||""),b(n.publisher||"Nao informado"),(n.versions||[]).join(" | ")||"—",(n.scopes||[]).map(u=>u==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",n.machine_count||0,Number(n.avg_size_kb)>0?(Number(n.avg_size_kb)/1024).toFixed(1):"",(n.machines||[]).map(u=>`${u.hostname}${u.version?` [v${u.version}]`:""}`).join(", ")]),l=[s.map(We).join(";"),...o.map(n=>n.map(We).join(";"))],p=new Blob([`\uFEFF${l.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(p),a=document.createElement("a");a.href=x;const r=new Date().toISOString().slice(0,10);a.download=`pulso-rmm-softwares-${r}.csv`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function et(s){var o;F({open:!0,machine:s,unitId:String(s.unit_id||((o=i[0])==null?void 0:o.id)||""),sectorId:String(s.sector_id||""),busy:!1,error:""})}async function tt(){if(!f.machine||!f.unitId||!f.sectorId){F(s=>({...s,error:"Selecione a unidade e o setor de destino."}));return}F(s=>({...s,busy:!0,error:""}));try{await Ye(f.machine.id,{unitId:Number(f.unitId),sectorId:Number(f.sectorId)}),F({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(s){F(o=>({...o,busy:!1,error:s.message||"Não foi possível mover a estação."}))}}async function at(s){if(Pe){pe(s.id);try{await Pe(s.id,!Number(s.is_revoked))}finally{pe(null)}}}const we=i.find(s=>Number(s.id)===Number(f.unitId));return e.jsxs(aa,{children:[e.jsxs(sa,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Ce,{type:"button",onClick:()=>{be==null||be(),ye(),y()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(gt,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(Ce,{type:"button",$primary:!0,onClick:S==="SOFTWARE"?Oe:Xe,disabled:S==="SOFTWARE"?z.length===0:U.length===0,title:S==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Mt,{size:14}),e.jsxs("span",{children:["Exportar CSV (",S==="SOFTWARE"?z.length:U.length,")"]})]})]})]}),e.jsx(ra,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(Ue,{type:"button","data-inventory-tab":"EQUIPMENT",$active:S==="EQUIPMENT",onClick:()=>te("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:U.length})]}),e.jsxs(Ue,{type:"button","data-inventory-tab":"SOFTWARE",$active:S==="SOFTWARE",onClick:()=>te("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:ae.distinct_titles})]}),e.jsxs(Ue,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:S==="NETWORK_DEVICES",onClick:()=>te("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:Ae.length})]}),e.jsxs(Ue,{type:"button","data-inventory-tab":"CHANGES",$active:S==="CHANGES",onClick:()=>te("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),e.jsx("span",{className:"t-badge",children:j.length})]})]})}),S!=="NETWORK_DEVICES"&&S!=="SOFTWARE"&&e.jsxs(e.Fragment,{children:[e.jsxs(Et,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(X,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:C.total}),e.jsxs("span",{className:"k-sub",children:[C.desktops," Desk · ",C.laptops," Note · ",i.length," ",i.length===1?"unidade":"unidades"]})]}),e.jsxs(X,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:C.online}),e.jsx("span",{className:"k-sub",children:C.total?`${Math.round(C.online/C.total*100)}% da frota`:"—"})]}),e.jsxs(X,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:C.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(X,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:C.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(X,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:C.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",W.split("-")[0]]})]})]}),e.jsxs(oa,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs($t,{children:[e.jsxs(Ct,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[v!=="ALL"&&e.jsx(pt,{type:"button",onClick:()=>{A("ALL"),P("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[Z.length," unidades"]})]})]}),e.jsx(kt,{children:Z.map(s=>{const o=String(s.id)===String(v),l=C.total>0?Math.round(s.total/C.total*100):0,p=s.normal+s.warning+s.critical;return e.jsxs(Lt,{type:"button",$active:o,onClick:()=>{o?(A("ALL"),P("ALL")):(A(String(s.id)),P("ALL"))},title:`Clique para filtrar estações de ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),(s.neighborhood||s.code)&&e.jsxs("span",{className:"qr-sub",children:[s.neighborhood||s.code,s.neighborhood&&s.code?` · ${s.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[l,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/he*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/he*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/he*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/he*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Sem estações":`${p} on · ${s.offline} off`})]})]},s.id)})})]}),e.jsxs($t,{children:[e.jsxs(Ct,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ot,{size:14}),e.jsx("span",{children:Se?`Setores — ${b(Se.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[K!=="ALL"&&e.jsx(pt,{type:"button",onClick:()=>P("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[J.length," setores"]})]})]}),e.jsx(kt,{children:J.length===0?e.jsx(xe,{children:"Nenhum setor cadastrado nesta unidade."}):J.map(s=>{const o=String(s.id)===String(K),l=s.normal+s.warning+s.critical;return e.jsxs(Lt,{type:"button",$active:o,onClick:()=>{o?P("ALL"):(A(String(s.unitId)),P(String(s.id)))},title:`Clique para filtrar estações do setor ${s.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:s.name}),e.jsxs("span",{className:"qr-sub",children:[s.code,v==="ALL"&&s.unitName?` · ${s.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[s.total," ",s.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${s.normal/T*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.warning/T*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.critical/T*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${s.offline/T*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:s.total===0?"Vazio":`${l} on · ${s.offline} off`})]})]},s.id)})})]})]})]}),S==="NETWORK_DEVICES"?e.jsx(ta,{token:t,units:i,currentUser:D,networkSyncNonce:ee,latestDiscoveryEvent:Ve,onOpenUnitInMap:Qe,onOpenMachineInMap:s=>{const o=g.find(l=>Number(l.id)===Number(s));o&&h&&h(o)}}):S==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(na,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(X,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:z.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(X,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:ae.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(X,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[ae.inventoried_machines,"/",ae.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(X,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:ae.user_scope_installations}),e.jsx("span",{className:"k-sub",children:"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsxs(ht,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:ne,onChange:s=>ve(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:O,onChange:s=>{de(s.target.value),Y(null)},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",i.length,")"]}),i.map(s=>e.jsx("option",{value:String(s.id),children:b(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:se,onChange:s=>{E(s.target.value),Y(null)},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),(ne.trim()||O!=="ALL"||se!=="ALL")&&e.jsxs(Ce,{type:"button",onClick:()=>{ve(""),de("ALL"),E("ALL"),Y(null)},children:[e.jsx(Le,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsx(mt,{"data-fleet-software-table":"true",children:e.jsx(ut,{children:Te?e.jsx(xe,{children:"Carregando catálogo de softwares instalados na frota..."}):z.length===0?e.jsx(xe,{children:B.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(xt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:z.map(s=>{const o=Ze===s.key,l=s.versions||[],p=l.length===0?"—":l.length<=2?l.map(n=>`v${n}`).join(", "):`v${l[0]} (+${l.length-1} versões)`,x=(s.scopes||[]).includes("USER"),a=(s.scopes||[]).includes("MACHINE"),r=Number(s.avg_size_kb)>0?`${(Number(s.avg_size_kb)/1024).toFixed(Number(s.avg_size_kb)>=10240?0:1)} MB`:"—";return e.jsxs(qt.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:()=>Y(n=>n===s.key?null:s.key),style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:b(s.software_name)}),e.jsx("td",{style:{color:"#526058"},children:b(s.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:l.join(", "),children:p}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[a&&e.jsx(oe,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),x&&e.jsx(oe,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:r}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs(ia,{type:"button","data-software-expand-btn":"true",$open:o,onClick:n=>{n.stopPropagation(),Y(u=>u===s.key?null:s.key)},children:[o?e.jsx(Ut,{size:13}):e.jsx(Ht,{size:13}),e.jsx("span",{className:"sw-cnt",children:s.machine_count}),e.jsx("span",{children:s.machine_count===1?"estação":"estações"})]})})]}),o&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(la,{children:[e.jsxs("div",{className:"swm-head",children:["Instalado em ",s.machines.length," ",s.machines.length===1?"estação":"estações"," — clique no hostname para abrir no Mapa 3D:"]}),e.jsx("div",{className:"swm-grid",children:s.machines.map((n,u)=>{const _=ke[n.health_status]||ke.OFFLINE;return e.jsxs(da,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const st=g.find(It=>Number(It.id)===Number(n.machine_id))||{id:n.machine_id,unit_id:n.unit_id,sector_id:n.sector_id,hostname:n.hostname};h==null||h(st)},title:`Abrir ${n.hostname} no Mapa 3D`,children:n.hostname}),e.jsxs("span",{className:"swm-loc",children:[b(n.unit_name||"Unidade")," ·"," ",b(n.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:n.version?`v${n.version}`:"Sem versão"}),e.jsx(oe,{$bg:_.bg,$color:_.color,children:_.label})]})]},`${n.machine_id}-${u}`)})})]})})})]},s.key)})})]})})})]}):S==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(ht,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, IP, MAC, serial, modelo ou CPU...",value:ie,onChange:s=>k(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:L,onChange:s=>{re(s.target.value),A("ALL"),P("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",Ne.length,")"]}),Ne.map(s=>e.jsxs("option",{value:s.key,children:[s.label," (",s.count,")"]},s.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:v,onChange:s=>{A(s.target.value),P("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),$.map(s=>e.jsx("option",{value:String(s.id),children:b(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:K,onChange:s=>P(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Re.map(s=>e.jsxs("option",{value:String(s.id),children:[b(s.name),v==="ALL"?` (${s.unitName})`:""]},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:R,onChange:s=>le(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"NORMAL",children:"Online"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"REVOKED",children:"Revogados"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:M,onChange:s=>Ee(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:I,onChange:s=>G(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),Je&&e.jsx(pt,{type:"button",onClick:()=>{k(""),re("ALL"),A("ALL"),P("ALL"),le("ALL"),Ee("ALL"),G("ALL")},children:"Limpar filtros"})]}),e.jsx(mt,{children:e.jsx(ut,{children:U.length===0?e.jsx(xe,{children:"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(xt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:U.map(s=>{const o=ke[s.health_status]||ke.OFFLINE,l=s.agent_version&&qe(s.agent_version,W),p=!!Number(s.is_revoked),x=nt(s),a=it(x),r=`ip-${s.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>h==null?void 0:h(s),title:"Abrir esta estação no mapa",children:[e.jsx("span",{children:s.hostname}),e.jsx(oe,{$bg:x==="LAPTOP"?"rgba(37, 99, 235, 0.11)":x==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:x==="LAPTOP"?"#1D4ED8":x==="SERVER"?"#6D28D9":"#475569",children:a}),p&&e.jsx(oe,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:s.os_version||"",children:s.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:b(s.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[b(s.sector_name||"—"),s.sector_code?` · ${s.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(oe,{$bg:o.bg,$color:o.color,children:[e.jsx("i",{}),o.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(s.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(s.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(s.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(ca,{type:"button",onClick:()=>Be(r,s.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:s.ip_address||"—"}),Ie===r?e.jsx(Pt,{size:12}):e.jsx(Wt,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:s.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const n=s.ram_total_mb?Math.round(Number(s.ram_total_mb)/1024):s.ram_total_gb||null,u=s.model||s.hardware_model||s.cpu_model||"—",_=[n?`${n}GB RAM`:null,s.disk_total_gb?`${s.disk_total_gb}GB${s.disk_type&&s.disk_type!=="UNKNOWN"?` ${s.disk_type}`:""}`:null,s.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${u}${s.cpu_model&&u!==s.cpu_model?` · ${s.cpu_model}`:""}`,children:u}),e.jsx("div",{className:"sub-line mono",title:_,children:_||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(oe,{$bg:l?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:l?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(s.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:bt(s.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(pa,{children:[e.jsxs(He,{type:"button",$accent:!0,onClick:()=>h==null?void 0:h(s),title:"Focar estação no mapa",children:[e.jsx(At,{size:12}),e.jsx("span",{children:"Mapa"})]}),w&&e.jsxs(He,{type:"button",onClick:()=>et(s),title:"Mover estação de unidade ou setor",children:[e.jsx(Kt,{size:12}),e.jsx("span",{children:"Mover"})]}),_e&&e.jsxs(He,{type:"button",$danger:!p,$accent:p,disabled:ce===s.id,onClick:()=>at(s),title:p?"Reativar comunicação do agente":"Revogar credencial do agente",children:[p?e.jsx(Gt,{size:12}):e.jsx(Vt,{size:12}),e.jsx("span",{children:p?"Reativar":"Revogar"})]})]})})]},s.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(ht,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:V,onChange:s=>je(s.target.value)})]})}),e.jsx(mt,{children:e.jsx(ut,{children:Fe?e.jsx(xe,{children:"Carregando histórico de alterações de hardware..."}):Me.length===0?e.jsx(xe,{children:"Nenhuma troca de componente ou alteração de hardware registrada até o momento."}):e.jsxs(xt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Campo alterado"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Me.map(s=>e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:bt(s.changed_at)}),e.jsx("td",{style:{fontWeight:700},children:s.hostname||`PC #${s.machine_id}`}),e.jsxs("td",{children:[b(s.unit_name||"—"),s.sector_name?` · ${b(s.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(oe,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:ua[s.field_name]||s.field_name})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:s.old_value||"—"})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:s.new_value||"—"})]})]},s.id))})]})})})]}),f.open&&f.machine&&e.jsx(ha,{onClick:()=>!f.busy&&F({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(ma,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",f.machine.hostname]}),e.jsx(He,{type:"button",onClick:()=>F({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Le,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:f.unitId,onChange:s=>{const o=s.target.value,l=i.find(p=>Number(p.id)===Number(o));F(p=>{var x,a;return{...p,unitId:o,sectorId:String(((a=(x=l==null?void 0:l.sectors)==null?void 0:x[0])==null?void 0:a.id)||"")}})},children:i.map(s=>e.jsx("option",{value:String(s.id),children:b(s.name)},s.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:f.sectorId,onChange:s=>F(o=>({...o,sectorId:s.target.value})),children:((we==null?void 0:we.sectors)||[]).map(s=>e.jsxs("option",{value:String(s.id),children:[b(s.name)," (",s.code,")"]},s.id))})]}),f.error&&e.jsx("div",{className:"m-err",children:f.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ce,{type:"button",disabled:f.busy,onClick:()=>F({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ce,{type:"button",$primary:!0,disabled:f.busy,onClick:tt,children:f.busy?"Movendo...":"Salvar localização"})]})]})})]})}export{ba as InventoryView};
