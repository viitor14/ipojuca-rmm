import{r as i,A as Z,j as e,B as bt,C as Ee,E as Ot,G as Ct,H as Sa,J as Lt,K as Ut,L as wa,N as la,O as $a,P as Re,l as Ca,Q as da,h,f,T as Ht,U as Wt,V as La,a as kt,X as ht,Y as tt,Z as At,_ as Gt,$ as ka,a0 as Aa,R as Ea,a1 as Pa,a2 as Fa,a3 as Kt,a4 as Ia,a5 as Ra,a6 as Ta,a7 as Da,a8 as za}from"./index-D4AvMgh8.js";const Ma=h.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Oa=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,et=h.div`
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
`,Ba=h.div`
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
`,P=h.button`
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
`,Vt=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,Qt=h.table`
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
`,qa=h.div`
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
`,Yt=h.span`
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
`,Ua=h.div`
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
`,Zt=h.div`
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
`,Et=h.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,Pt=h.div`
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
`,Ft=h.div`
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
`,Pe=h.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Jt={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function Ha({token:t,units:r=[],currentUser:u,networkSyncNonce:C=0,latestDiscoveryEvent:q=null,onOpenUnitInMap:gt,onOpenMachineInMap:ft}){var Q,ke,dt,Ze,Je;const[ye,Ne]=i.useState([]),[b,Te]=i.useState(null),[vt,J]=i.useState({}),[X,L]=i.useState(!0),[De,jt]=i.useState(""),[z,ze]=i.useState("ALL"),[re,A]=i.useState("ALL"),[U,Se]=i.useState("ALL"),[Me,F]=i.useState(null),[we,_]=i.useState(null),[ee,T]=i.useState(!1),[E,D]=i.useState(null),[c,N]=i.useState(Jt),[Oe,ce]=i.useState(!1),[Be,W]=i.useState(""),[$e,G]=i.useState(!1),[te,oe]=i.useState(""),[qe,at]=i.useState(""),[st,Ce]=i.useState(!1),[Ue,ae]=i.useState(!1),[He,We]=i.useState([]),[M,rt]=i.useState(null),[Ge,ne]=i.useState(null),[ot,ie]=i.useState(!1),[Ke,ue]=i.useState(""),[I,Ve]=i.useState(null),[k,H]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[nt,it]=i.useState(!1),[Le,K]=i.useState(null),pe=(u==null?void 0:u.role)==="TECH_N1"||(u==null?void 0:u.role)==="ADMIN_N2",he=(u==null?void 0:u.role)==="ADMIN_N2",V=i.useCallback(async()=>{if(t)try{const s=await Z.getNetworkDevices(t);Ne(s.devices||[]),Te(s.summary||null),J(s.unit_probes||{})}catch(s){_({err:!0,text:s.message||"Erro ao carregar ativos de rede."})}finally{L(!1)}},[t]);i.useEffect(()=>{V()},[V,C]),i.useEffect(()=>{!q||!$e||Number(q.unit_id)===Number(te)&&(We(q.discovered||[]),ae(!1),ne({err:!1,text:`Varredura concluída pela sonda ${q.probe_hostname}: ${(q.discovered||[]).length} ativo(s) encontrado(s).`}))},[q,$e,te]);const me=i.useMemo(()=>{const s=r.find(l=>Number(l.id)===Number(c.unit_id));return(s==null?void 0:s.sectors)||[]},[r,c.unit_id]),Qe=i.useMemo(()=>{const s=De.trim().toLowerCase();return ye.filter(l=>{if(z!=="ALL"&&Number(l.unit_id)!==Number(z)||re!=="ALL"&&l.device_type!==re)return!1;if(U!=="ALL"){if(U==="ATTENTION"){if(l.health_status!=="WARNING"&&l.health_status!=="CRITICAL")return!1}else if(l.health_status!==U)return!1}return s?String(l.name||"").toLowerCase().includes(s)||String(l.ip_address||"").toLowerCase().includes(s)||String(l.hostname||"").toLowerCase().includes(s)||String(l.mac_address||"").toLowerCase().includes(s)||String(l.vendor||"").toLowerCase().includes(s)||String(l.model||"").toLowerCase().includes(s)||String(l.unit_name||"").toLowerCase().includes(s)||String(l.sector_name||"").toLowerCase().includes(s):!0})},[ye,De,z,re,U]),xe=(s=null)=>{var g;const l=(s==null?void 0:s.unit_id)||(z!=="ALL"?Number(z):((g=r[0])==null?void 0:g.id)||"");D(null),W(""),N({...Jt,unit_id:String(l),sector_id:"",name:(s==null?void 0:s.name)||"",device_type:(s==null?void 0:s.device_type)||"PRINTER",ip_address:(s==null?void 0:s.ip_address)||"",hostname:(s==null?void 0:s.hostname)||"",vendor:(s==null?void 0:s.vendor)||"",model:(s==null?void 0:s.model)||"",mac_address:(s==null?void 0:s.mac_address)||"",snmp_community:"public"}),T(!0)},_t=s=>{D(s),W(""),N({unit_id:String(s.unit_id),sector_id:s.sector_id?String(s.sector_id):"",name:s.name||"",device_type:s.device_type||"PRINTER",ip_address:s.ip_address||"",hostname:s.hostname||"",vendor:s.vendor||"",model:s.model||"",mac_address:s.mac_address||"",check_mode:s.check_mode||"AUTO",snmp_enabled:!!s.snmp_enabled,snmp_version:s.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(s.poll_interval_sec||60),toner_warn_pct:Number(s.toner_warn_pct??15),toner_crit_pct:Number(s.toner_crit_pct??5),sync_approved_printer:!!s.sync_approved_printer}),T(!0)},yt=async s=>{s.preventDefault();const l=c.ip_address.trim(),g=c.hostname.trim();if(!l&&!g){W("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}ce(!0),W("");try{const j={unit_id:Number(c.unit_id),sector_id:c.sector_id?Number(c.sector_id):null,name:c.name.trim(),device_type:c.device_type,ip_address:l||null,hostname:g||null,vendor:c.vendor.trim()||null,model:c.model.trim()||null,mac_address:c.mac_address.trim()||null,check_mode:c.check_mode,snmp_enabled:c.snmp_enabled,snmp_version:c.snmp_version,poll_interval_sec:Number(c.poll_interval_sec||60),toner_warn_pct:Number(c.toner_warn_pct||15),toner_crit_pct:Number(c.toner_crit_pct||5),sync_approved_printer:c.sync_approved_printer};c.snmp_community.trim()&&(j.snmp_community=c.snmp_community.trim()),E?(await Z.updateNetworkDevice(t,E.id,j),_({err:!1,text:`Ativo "${j.name}" atualizado com sucesso.`})):(await Z.createNetworkDevice(t,j),_({err:!1,text:`Ativo "${j.name}" cadastrado e agendado para 1ª sondagem imediata.`})),T(!1),await V()}catch(j){W(j.message||"Falha ao salvar ativo de rede.")}finally{ce(!1)}},be=i.useCallback(async s=>{if(s){Ce(!0);try{const l=await Z.getDiscoveredNetworkDevices(t,s);We(l.discovered||[]),rt(l.probe||null)}catch(l){ne({err:!0,text:l.message})}finally{Ce(!1)}}},[t]),ge=()=>{var l;const s=String(z!=="ALL"?z:((l=r[0])==null?void 0:l.id)||"");oe(s),at(""),ne(null),ae(!1),G(!0),s&&be(s)},Ye=async()=>{var s;if(te){ae(!0),ne(null);try{const l=await Z.triggerUnitNetworkDiscovery(t,te,{subnet_cidr:qe.trim()||null});ne({err:!1,text:`Descoberta enviada para a sonda ${((s=l.probe_machine)==null?void 0:s.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(l){ae(!1),ne({err:!0,text:l.message})}}},w=i.useCallback(async s=>{var l,g,j;if(s){K(null);try{const y=await Z.getUnitProbeSettings(t,s);Ve(y),H({probe_mode:((l=y.settings)==null?void 0:l.probe_mode)||"AUTO",preferred_machine_id:(g=y.settings)!=null&&g.preferred_machine_id?String(y.settings.preferred_machine_id):"",subnet_cidr:((j=y.settings)==null?void 0:j.subnet_cidr)||"",default_snmp_community:""})}catch(y){K({err:!0,text:y.message})}}},[t]),O=()=>{var l;const s=String(z!=="ALL"?z:((l=r[0])==null?void 0:l.id)||"");ue(s),ie(!0),s&&w(s)},Nt=async s=>{if(s.preventDefault(),!!Ke){it(!0),K(null);try{const l={probe_mode:k.probe_mode,preferred_machine_id:k.preferred_machine_id?Number(k.preferred_machine_id):null,subnet_cidr:k.subnet_cidr.trim()||null};k.default_snmp_community.trim()&&(l.default_snmp_community=k.default_snmp_community.trim());const g=await Z.updateUnitProbeSettings(t,Ke,l);Ve(g),K({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await V()}catch(l){K({err:!0,text:l.message})}finally{it(!1)}}},lt=async(s,l)=>{var g;s.stopPropagation();try{const j=await Z.probeNetworkDeviceNow(t,l);_({err:!1,text:`Sondagem imediata agendada na sonda ${((g=j.probe_machine)==null?void 0:g.hostname)||"da unidade"}.`})}catch(j){_({err:!0,text:j.message})}},R=s=>{const l=s.metrics||{};if(s.device_type==="PRINTER"){const g=Number(s.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[s.queue_count," na fila"]}):null,j=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[l.page_count?`${Number(l.page_count).toLocaleString("pt-BR")} págs`:"",l.page_count&&Number(s.pages_today||0)>0?" · ":"",Number(s.pages_today||0)>0?`${s.pages_today} hoje`:"",g]});if(l.min_toner_pct!==null&&l.min_toner_pct!==void 0){const y=Number(l.min_toner_pct),fe=y<=Number(s.toner_crit_pct??5)?"#C81E1E":y<=Number(s.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(Ua,{$color:fe,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${y}%`}})}),e.jsxs("span",{className:"txt",children:[y,"%"]})]}),j]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:l.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(s.pages_today||0)>0||Number(s.queue_count||0)>0)&&j]})}return s.device_type==="SWITCH"||s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?l.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[l.ports_up??0,"/",l.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):s.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:l.on_battery?"#C81E1E":"#166534"},children:l.on_battery?"Em bateria":"Rede elétrica"}),l.battery_pct!==null&&l.battery_pct!==void 0?` · ${l.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(l.open_ports)&&l.open_ports.length>0?`Portas ${l.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Ma,{"data-network-devices-view":"true",children:[e.jsxs(Oa,{children:[e.jsxs(et,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(b==null?void 0:b.total)??ye.length}),e.jsxs("span",{className:"k-sub",children:[((Q=b==null?void 0:b.by_type)==null?void 0:Q.PRINTER)||0," imp · ",(((ke=b==null?void 0:b.by_type)==null?void 0:ke.SWITCH)||0)+(((dt=b==null?void 0:b.by_type)==null?void 0:dt.ROUTER)||0)," rede · ",((Ze=b==null?void 0:b.by_type)==null?void 0:Ze.UPS)||0," nobreak"]})]}),e.jsxs(et,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(b==null?void 0:b.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(et,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((b==null?void 0:b.warning)??0)+((b==null?void 0:b.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(b==null?void 0:b.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(et,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(b==null?void 0:b.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(et,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(b==null?void 0:b.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",r.length," unidade(s)"]})]})]}),we&&e.jsx(Pe,{$err:we.err,children:we.text}),e.jsxs(Ba,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(bt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:De,onChange:s=>jt(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:z,onChange:s=>ze(s.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:re,onChange:s=>A(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(Ee).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:U,onChange:s=>Se(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(P,{type:"button",onClick:V,title:"Atualizar lista",children:[e.jsx(Ot,{size:14})," Atualizar"]}),pe&&e.jsxs(P,{type:"button",onClick:ge,"data-netdev-action":"discover",children:[e.jsx(Ct,{size:14})," Descobrir na LAN"]}),he&&e.jsxs(P,{type:"button",onClick:O,"data-netdev-action":"probes",children:[e.jsx(Sa,{size:14})," Sondas"]}),pe&&e.jsxs(P,{type:"button",$primary:!0,onClick:()=>xe(),"data-netdev-action":"create",children:[e.jsx(Lt,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(Vt,{children:X?e.jsx(Zt,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):Qe.length===0?e.jsxs(Zt,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),pe&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(P,{type:"button",onClick:ge,children:[e.jsx(Ct,{size:14})," Descobrir na LAN"]}),e.jsxs(P,{type:"button",$primary:!0,onClick:()=>xe(),children:[e.jsx(Lt,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(Qt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:Qe.map(s=>{const l=Ee[s.device_type]||Ee.OTHER,g=s.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Ut[s.health_status]||Ut.UNKNOWN,j=vt[s.unit_id];return e.jsxs("tr",{onClick:()=>F(s.id),"data-netdev-row":s.id,children:[e.jsx("td",{children:e.jsxs(qa,{$tint:l.color,children:[e.jsx("span",{className:"ico-box",children:wa(s.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:s.name}),e.jsxs("div",{className:"meta",children:[l.short,s.vendor||s.model?` · ${[s.vendor,s.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:s.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:s.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(la,{size:11})," ",s.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:s.ip_address||s.hostname||"Aguardando DHCP"}),s.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:s.hostname&&s.ip_address?`${s.hostname}${s.mac_address?` · ${s.mac_address}`:""}`:s.mac_address||(s.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:R(s)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:s.latency_ms!==null&&s.latency_ms!==void 0?`${s.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:j!=null&&j.elected_machine?`Sonda: ${j.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(Yt,{$bg:g.bg,$fg:g.fg,$dot:g.dot,children:[e.jsx("span",{className:"dot"}),g.label]})}),e.jsx("td",{style:{textAlign:"right"},children:pe&&e.jsxs(P,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:y=>lt(y,s.id),children:[e.jsx(Ot,{size:12})," Testar"]})})]},s.id)})})]})}),Me&&e.jsx($a,{token:t,deviceId:Me,currentUser:u,syncNonce:C,onClose:()=>F(null),onEditDevice:s=>{F(null),_t(s)},onDeletedDevice:()=>{F(null),V()},onUpdatedDevice:()=>V(),onOpenUnitInMap:gt,onOpenProbeMachine:ft}),ee&&e.jsx(Et,{onClick:()=>T(!1),children:e.jsxs(Pt,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:E?`Editar ativo: ${E.name}`:"Cadastrar ativo de rede"}),e.jsx(P,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>T(!1),children:e.jsx(Re,{size:14})})]}),e.jsxs("form",{onSubmit:yt,children:[e.jsxs("div",{className:"m-body",children:[Be&&e.jsx(Pe,{$err:!0,children:Be}),e.jsxs(Ft,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:c.unit_id,onChange:s=>N({...c,unit_id:s.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:c.sector_id,onChange:s=>N({...c,sector_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),me.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:c.device_type,onChange:s=>N({...c,device_type:s.target.value}),children:Object.entries(Ee).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:c.name,onChange:s=>N({...c,name:s.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:c.hostname,onChange:s=>N({...c,hostname:s.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",c.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!c.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:c.ip_address,onChange:s=>N({...c,ip_address:s.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:c.check_mode,onChange:s=>N({...c,check_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:c.mac_address,onChange:s=>N({...c,mac_address:s.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:c.vendor,onChange:s=>N({...c,vendor:s.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:c.model,onChange:s=>N({...c,model:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:E?"(deixe vazio para manter atual)":"public",value:c.snmp_community,onChange:s=>N({...c,snmp_community:s.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:c.poll_interval_sec,onChange:s=>N({...c,poll_interval_sec:s.target.value})})]}),c.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:c.toner_warn_pct,onChange:s=>N({...c,toner_warn_pct:s.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:c.toner_crit_pct,onChange:s=>N({...c,toner_crit_pct:s.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:c.sync_approved_printer,onChange:s=>N({...c,sync_approved_printer:s.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(P,{type:"button",onClick:()=>T(!1),children:"Cancelar"}),e.jsx(P,{type:"submit",$primary:!0,disabled:Oe,children:Oe?"Salvando...":E?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),$e&&e.jsx(Et,{onClick:()=>G(!1),children:e.jsxs(Pt,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(P,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>G(!1),children:e.jsx(Re,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Ft,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:te,onChange:s=>{oe(s.target.value),be(s.target.value)},children:r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:qe,onChange:s=>at(s.target.value)})]})]}),M&&e.jsx(Pe,{$err:!M.elected_machine,children:M.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",M.elected_machine.hostname," (",M.elected_machine.ip_address," · v",M.elected_machine.agent_version,")",!M.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Ca,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),Ge&&e.jsx(Pe,{$err:Ge.err,children:Ge.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:st?"Carregando resultados...":`${He.length} equipamento(s) descoberto(s)`}),e.jsxs(P,{type:"button",$primary:!0,disabled:Ue||!(M!=null&&M.elected_machine),onClick:Ye,children:[e.jsx(Ct,{size:14})," ",Ue?"Varrendo LAN...":"Iniciar varredura"]})]}),He.length>0&&e.jsx(Vt,{children:e.jsxs(Qt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:He.map(s=>{const l=Ee[s.suggested_type]||Ee.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[s.ip_address,s.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:s.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:l.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.vendor,s.model||s.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(s.open_ports||[]).join(", ")||"—",s.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:s.already_monitored?e.jsxs(Yt,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(da,{size:11})," Monitorado"]}):e.jsxs(P,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{G(!1);const g=String(s.hostname_hint||"").trim(),j=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(g)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(g)?g:"";xe({unit_id:Number(te),device_type:s.suggested_type,ip_address:s.ip_address,hostname:j,mac_address:s.mac_address||"",vendor:s.vendor||"",model:s.model||"",name:s.hostname_hint||`${l.short} ${s.vendor||s.ip_address}`.trim()})},children:[e.jsx(Lt,{size:12})," Monitorar"]})})]},s.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(P,{type:"button",onClick:()=>G(!1),children:"Fechar"})})]})}),ot&&e.jsx(Et,{onClick:()=>ie(!1),children:e.jsxs(Pt,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(P,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>ie(!1),children:e.jsx(Re,{size:14})})]}),e.jsxs("form",{onSubmit:Nt,children:[e.jsxs("div",{className:"m-body",children:[Le&&e.jsx(Pe,{$err:Le.err,children:Le.text}),e.jsxs(Ft,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:Ke,onChange:s=>{ue(s.target.value),w(s.target.value)},children:r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:k.probe_mode,onChange:s=>H({...k,probe_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:k.preferred_machine_id,onChange:s=>H({...k,preferred_machine_id:s.target.value}),disabled:k.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),((I==null?void 0:I.candidates)||[]).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",s.ip_address," · ",s.health_status,")"]},s.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:k.subnet_cidr,onChange:s=>H({...k,subnet_cidr:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(Je=I==null?void 0:I.settings)!=null&&Je.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:k.default_snmp_community,onChange:s=>H({...k,default_snmp_community:s.target.value})})]})]}),I&&e.jsx(Pe,{$err:!I.elected_machine,children:I.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",I.elected_machine.hostname," (",I.elected_machine.ip_address,") · ",I.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(P,{type:"button",onClick:()=>ie(!1),children:"Fechar"}),e.jsx(P,{type:"submit",$primary:!0,disabled:nt,children:nt?"Salvando...":"Salvar configuração"})]})]})]})})]})}const Wa=h.div`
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
`,Ga=h.div`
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
`,je=h.button`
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
`,ca=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,se=h.div`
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
`,Ka=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Xt=h.div`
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
`,ea=h.div`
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
`,It=h.button`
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
`,ta=h.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,aa=h.button`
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
`,Va=h.div`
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
`,Qa=h(ca)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ya=h.button`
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
`,Za=h.div`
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
`,sa=h.div`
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
`,mt=h.button`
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
`,Rt=h.div`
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
`,Ja=h.button`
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
`,Xa=h.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
`,es=h.button`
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
`,ts=h.button`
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
`,Tt=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Dt=h.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,zt=h.table`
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
`,Y=h.span`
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
`,as=h.button`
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
`,ss=h.div`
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
`,Fe=h.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,ra=h.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,oa=h.div`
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
`,na=h.button`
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
`;function rs(t,r){if(!r||r==="ALL")return!0;const u=tt(t);if(r==="UNKNOWN")return u<=0;const C=Number(r);return!Number.isFinite(C)||C<=0?!0:u===C}function os(t,r){if(!r||r==="ALL")return!0;const u=String((t==null?void 0:t.disk_type)||"").toLowerCase();return r==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(u):r==="NVME"?u.includes("nvme"):r==="SSD"?u.includes("ssd")||u.includes("nvme"):!0}function ns(t,r){if(!r||r==="ALL")return!0;const u=String((t==null?void 0:t.os_version)||"").toLowerCase();return r==="WIN11"?/windows\s*11/.test(u):r==="WIN10"?/windows\s*10/.test(u):r==="SERVER"?/server/.test(u):r==="OTHER"?!/windows\s*11/.test(u)&&!/windows\s*10/.test(u)&&!/server/.test(u):!0}const de={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},ia={hostname:"Hostname",ram_total_mb:"Memória RAM",ram_total_gb:"Memória RAM",disk_total_gb:"Disco total",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",ip_address:"Endereço IP",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"},is=[{key:"HARDWARE",label:"Peças físicas"},{key:"MEMORY",label:"Memória RAM"},{key:"STORAGE",label:"Disco / SSD"},{key:"CPU",label:"Processador"},{key:"IDENTITY",label:"Modelo / Serial"},{key:"NETWORK",label:"IP / Rede"},{key:"SYSTEM",label:"Sistema / Host"},{key:"ALL",label:"Todas"}];function xt(t,r){if(r==null||r==="")return"—";const u=String(t||"").toLowerCase();if(u==="ram_total_mb"){const C=Number(r);if(Number.isFinite(C)&&C>0){const q=tt({ram_total_mb:C});return q?`${q} GB (${C} MB)`:`${C} MB`}}if(u==="ram_total_gb"||u==="disk_total_gb"){const C=Number(r);if(Number.isFinite(C)&&C>0)return`${C} GB`}return String(r)}function ls(t){return t?t.is_hardware===!1?{label:"Rotina",bg:"rgba(100, 116, 139, 0.1)",color:"#475569"}:t.direction==="DOWNGRADE"?{label:"Redução / Remoção",bg:"rgba(185, 28, 28, 0.12)",color:"#B91C1C"}:t.direction==="UPGRADE"?{label:"Upgrade",bg:"rgba(45, 106, 79, 0.11)",color:"#2D6A4F"}:{label:"Troca física",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}:{label:"Troca",bg:"rgba(180, 83, 9, 0.1)",color:"#B45309"}}function Ie(t){let r=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function Mt(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function cs({token:t,units:r=[],allMachines:u=[],networkDevices:C=[],networkSyncNonce:q=0,softwareSyncNonce:gt=0,hardwareSyncNonce:ft=0,initialTab:ye=null,onConsumeInitialTab:Ne=null,unseenHardwareCount:b=0,onMarkHardwareChangesSeen:Te=null,latestDiscoveryEvent:vt=null,currentUser:J,latestAgentVersion:X="2.10.0-native-exe",onOpenMachineInMap:L,onOpenUnitInMap:De,onUpdateLocation:jt,onRevokeMachine:z,onDeleteMachine:ze,onRefreshFleet:re}){const[A,U]=i.useState("EQUIPMENT"),[Se,Me]=i.useState(""),[F,we]=i.useState("ALL"),[_,ee]=i.useState("ALL"),[T,E]=i.useState("ALL"),[D,c]=i.useState("ALL"),[N,Oe]=i.useState("ALL"),[ce,Be]=i.useState("ALL"),[W,$e]=i.useState("ALL"),[G,te]=i.useState("ALL"),[oe,qe]=i.useState("ALL"),[at,st]=i.useState(""),[Ce,Ue]=i.useState([]),[ae,He]=i.useState("HARDWARE"),[We,M]=i.useState({ALL:0,HARDWARE:0,MEMORY:0,STORAGE:0,CPU:0,IDENTITY:0,NETWORK:0,SYSTEM:0,DOWNGRADE:0}),[rt,Ge]=i.useState(0),[ne,ot]=i.useState(!1),[ie,Ke]=i.useState(""),[ue,I]=i.useState([]),[Ve,k]=i.useState([]),[H,nt]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[it,Le]=i.useState(!1),[K,pe]=i.useState(""),[he,V]=i.useState("ALL"),[me,Qe]=i.useState("ALL"),[xe,_t]=i.useState("ALPHA"),[yt,be]=i.useState(null),[ge,Ye]=i.useState("INSTALLED"),[w,O]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[Nt,lt]=i.useState(null),[R,Q]=i.useState({open:!1,machine:null,busy:!1,error:""}),ke=(J==null?void 0:J.role)==="ADMIN_N2",dt=ke||(J==null?void 0:J.role)==="TECH_N1",Ze=async()=>{if(t){ot(!0);try{const a=await Z.getInventoryChanges(t,{category:ae,limit:200});Ue(a.changes||[]),a.counts&&M(o=>({...o,...a.counts})),typeof a.latest_hardware_change_id=="number"&&Ge(a.latest_hardware_change_id)}catch{Ue([])}finally{ot(!1)}}};i.useEffect(()=>{Ze()},[t,ae,ft]),i.useEffect(()=>{ye==="CHANGES"&&(U("CHANGES"),Ne==null||Ne())},[ye,Ne]),i.useEffect(()=>{A==="CHANGES"&&Te&&Te(rt)},[A,rt,Te]);const Je=async()=>{if(t){Le(!0);try{const a=await Z.getFleetSoftware(t,{unitId:he!=="ALL"?he:null,scope:me!=="ALL"?me:null});I(Array.isArray(a==null?void 0:a.catalog)?a.catalog:[]),k(Array.isArray(a==null?void 0:a.inventoried_machines_list)?a.inventoried_machines_list:[]),a!=null&&a.summary&&nt(a.summary)}catch{I([]),k([])}finally{Le(!1)}}};i.useEffect(()=>{Je()},[t,he,me,gt]);const s=i.useMemo(()=>{const a=K.trim().toLowerCase();return[...a?ue.filter(n=>{const d=(n.versions||[]).join(" "),x=(n.machines||[]).map($=>$.hostname).join(" ");return`${n.software_name||""} ${n.publisher||""} ${d} ${x}`.toLowerCase().includes(a)}):ue].sort((n,d)=>{if(xe==="COUNT"){const x=Number(d.machine_count||0)-Number(n.machine_count||0);if(x!==0)return x}return f(n.software_name||"").localeCompare(f(d.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[ue,K,xe]),l=i.useMemo(()=>{const a=new Map;for(const o of r){const n=Ht(o),d=a.get(n)||{key:n,label:za(n),count:0};d.count+=1,a.set(n,d)}return[...a.values()].sort((o,n)=>o.key===Wt?1:n.key===Wt?-1:o.label.localeCompare(n.label,"pt-BR"))},[r]),g=i.useMemo(()=>F==="ALL"?r:r.filter(a=>Ht(a)===F),[r,F]),j=i.useMemo(()=>new Set(g.map(a=>Number(a.id))),[g]),y=i.useMemo(()=>u.filter(a=>!Number(a.is_revoked)),[u]),fe=i.useMemo(()=>u.filter(a=>Number(a.is_revoked)),[u]),St=i.useMemo(()=>{const a=new Map;for(const o of g)a.set(Number(o.id),{id:Number(o.id),name:f(o.name),code:o.code||"",neighborhood:La(o),total:0,normal:0,warning:0,critical:0,offline:0});for(const o of y){const n=Number(o.unit_id);if(F!=="ALL"&&!j.has(n))continue;a.has(n)||a.set(n,{id:n,name:f(o.unit_name||`Unidade #${n}`),code:"",neighborhood:f(o.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const d=a.get(n);d.total+=1,o.health_status==="CRITICAL"?d.critical+=1:o.health_status==="WARNING"?d.warning+=1:o.health_status==="OFFLINE"?d.offline+=1:d.normal+=1}return Array.from(a.values()).sort((o,n)=>n.total-o.total||o.name.localeCompare(n.name))},[g,y,F,j]),ct=i.useMemo(()=>{const a=new Map,o=_==="ALL"?g:g.filter(n=>Number(n.id)===Number(_));for(const n of o)for(const d of n.sectors||[])a.set(Number(d.id),{id:Number(d.id),unitId:Number(n.id),unitName:f(n.name),name:f(d.name),code:d.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const n of y){if(F!=="ALL"&&!j.has(Number(n.unit_id))||_!=="ALL"&&Number(n.unit_id)!==Number(_))continue;const d=Number(n.sector_id);a.has(d)||a.set(d,{id:d,unitId:Number(n.unit_id),unitName:f(n.unit_name||""),name:f(n.sector_name||`Setor #${d}`),code:n.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const x=a.get(d);x.total+=1,n.health_status==="CRITICAL"?x.critical+=1:n.health_status==="WARNING"?x.warning+=1:n.health_status==="OFFLINE"?x.offline+=1:x.normal+=1}return Array.from(a.values()).sort((n,d)=>d.total-n.total||n.name.localeCompare(d.name))},[g,y,_,F,j]),ut=Math.max(1,...St.map(a=>a.total)),pt=Math.max(1,...ct.map(a=>a.total)),B=i.useMemo(()=>{let a=0,o=0,n=0,d=0,x=0,v=0;for(const $ of y){const p=kt($);p==="LAPTOP"?v+=1:p==="DESKTOP"&&(x+=1),$.health_status==="OFFLINE"?n+=1:(a+=1,($.health_status==="WARNING"||$.health_status==="CRITICAL")&&(o+=1)),$.agent_version&&ht($.agent_version,X)&&(d+=1)}return{total:y.length,online:a,attention:o,offline:n,outdated:d,desktops:x,laptops:v}},[y,X]),ua=i.useMemo(()=>{if(_==="ALL")return g.flatMap(o=>(o.sectors||[]).map(n=>({...n,unitName:f(o.name)})));const a=g.find(o=>Number(o.id)===Number(_));return((a==null?void 0:a.sectors)||[]).map(o=>({...o,unitName:f(a.name)}))},[g,_]),{availableRamOptions:pa,hasUnknownRam:ha}=i.useMemo(()=>{const a=D==="REVOKED"?fe:y,o=new Map;let n=!1;for(const x of a){const v=tt(x);v>0?o.set(v,(o.get(v)||0)+1):n=!0}return{availableRamOptions:Array.from(o.entries()).sort((x,v)=>x[0]-v[0]).map(([x,v])=>({gb:x,count:v})),hasUnknownRam:n}},[y,fe,D]),Ae=i.useMemo(()=>{const a=Se.trim().toLowerCase();return u.filter(o=>{if(F!=="ALL"&&!j.has(Number(o.unit_id))||_!=="ALL"&&Number(o.unit_id)!==Number(_)||T!=="ALL"&&Number(o.sector_id)!==Number(T))return!1;if(D==="REVOKED"){if(!Number(o.is_revoked))return!1}else{if(Number(o.is_revoked))return!1;if(D==="ONLINE"){if(o.health_status==="OFFLINE")return!1}else if(D!=="ALL"&&o.health_status!==D)return!1}if(N!=="ALL"&&kt(o)!==N||!rs(o,ce)||!os(o,W)||!ns(o,G))return!1;if(oe==="OUTDATED"){if(!ht(o.agent_version,X))return!1}else if(oe==="CURRENT"&&ht(o.agent_version,X))return!1;return!(a&&![o.hostname,o.logged_user,o.logged_user_display,At(o),o.ip_address,o.mac_address,o.serial_number,o.cpu_model,o.model,o.hardware_model,o.disk_type,o.os_version,o.unit_name,o.unit_neighborhood,o.sector_name,o.sector_code].map(d=>f(String(d||"")).toLowerCase()).join(" ").includes(a))})},[u,F,j,_,T,D,N,ce,W,G,oe,Se,X]),Bt=i.useMemo(()=>{const a=ie.trim().toLowerCase();return a?Ce.filter(o=>[o.hostname,o.unit_name,o.sector_name,o.field_name,ia[o.field_name],o.category_label,o.old_value,o.new_value,xt(o.field_name,o.old_value),xt(o.field_name,o.new_value)].map(n=>f(String(n||"")).toLowerCase()).join(" ").includes(a)):Ce},[Ce,ie]),ma=F!=="ALL"||_!=="ALL"||T!=="ALL"||D!=="ALL"||N!=="ALL"||ce!=="ALL"||W!=="ALL"||G!=="ALL"||oe!=="ALL"||Se.trim().length>0,qt=_!=="ALL"?r.find(a=>Number(a.id)===Number(_)):null;function xa(a,o){var n;o&&((n=navigator.clipboard)==null||n.writeText(String(o)).catch(()=>{}),st(a),setTimeout(()=>st(d=>d===a?"":d),1400))}function ba(){const a=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],o=Ae.map(p=>{var S;return[p.hostname,p.health_status==="OFFLINE"?"":p.logged_user||"",At(p),f(p.unit_name||""),f(p.sector_name||""),p.sector_code||"",((S=de[p.health_status])==null?void 0:S.label)||p.health_status,Number(p.is_revoked)?"Sim":"Nao",p.ip_address||"",p.mac_address||"",p.os_version||"",p.model||p.hardware_model||"",p.serial_number||"",p.cpu_model||"",tt(p)||"",p.disk_total_gb||"",Number(p.cpu_usage_pct||0).toFixed(1),Number(p.ram_usage_pct||0).toFixed(1),Number(p.disk_usage_pct||0).toFixed(1),p.agent_version||"",Mt(p.last_seen_at)]}),n=[a.map(Ie).join(";"),...o.map(p=>p.map(Ie).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(d),v=document.createElement("a");v.href=x;const $=new Date().toISOString().slice(0,10);v.download=`pulso-rmm-inventario-${$}.csv`,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function ga(){const a=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],o=s.map(p=>[f(p.software_name||""),f(p.publisher||"Nao informado"),(p.versions||[]).join(" | ")||"—",(p.scopes||[]).map(S=>S==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",p.machine_count||0,Number(p.avg_size_kb)>0?(Number(p.avg_size_kb)/1024).toFixed(1):"",(p.machines||[]).map(S=>`${S.hostname}${S.version?` [v${S.version}]`:""}`).join(", ")]),n=[a.map(Ie).join(";"),...o.map(p=>p.map(Ie).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(d),v=document.createElement("a");v.href=x;const $=new Date().toISOString().slice(0,10);v.download=`pulso-rmm-softwares-${$}.csv`,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function fa(a,o){const n=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],d=(o||[]).map(m=>{var le;return[f(a.software_name||""),m.hostname||"",f(m.unit_name||""),f(m.sector_name||""),m.ip_address||"",((le=de[m.health_status])==null?void 0:le.label)||m.health_status||""]}),x=[n.map(Ie).join(";"),...d.map(m=>m.map(Ie).join(";"))],v=new Blob([`\uFEFF${x.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),$=window.URL.createObjectURL(v),p=document.createElement("a");p.href=$;const S=String(a.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),ve=new Date().toISOString().slice(0,10);p.download=`pulso-rmm-sem-${S||"programa"}-${ve}.csv`,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>window.URL.revokeObjectURL($),4e3)}function va(a){var o;O({open:!0,machine:a,unitId:String(a.unit_id||((o=r[0])==null?void 0:o.id)||""),sectorId:String(a.sector_id||""),busy:!1,error:""})}async function ja(){if(!w.machine||!w.unitId||!w.sectorId){O(a=>({...a,error:"Selecione a unidade e o setor de destino."}));return}O(a=>({...a,busy:!0,error:""}));try{await jt(w.machine.id,{unitId:Number(w.unitId),sectorId:Number(w.sectorId)}),O({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(a){O(o=>({...o,busy:!1,error:a.message||"Não foi possível mover a estação."}))}}async function _a(){if(!(!R.machine||!ze)){Q(a=>({...a,busy:!0,error:""}));try{await ze(R.machine.id,{permanent:!0}),Q({open:!1,machine:null,busy:!1,error:""})}catch(a){Q(o=>({...o,busy:!1,error:a.message||"Não foi possível excluir definitivamente a estação."}))}}}async function ya(a){if(z){lt(a.id);try{await z(a.id,!Number(a.is_revoked))}finally{lt(null)}}}const wt=r.find(a=>Number(a.id)===Number(w.unitId));return e.jsxs(Wa,{children:[e.jsxs(Ga,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(je,{type:"button",onClick:()=>{re==null||re(),Ze(),Je()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(Ot,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(je,{type:"button",$primary:!0,onClick:A==="SOFTWARE"?ga:ba,disabled:A==="SOFTWARE"?s.length===0:Ae.length===0,title:A==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Gt,{size:14}),e.jsxs("span",{children:["Exportar CSV (",A==="SOFTWARE"?s.length:Ae.length,")"]})]})]})]}),e.jsx(Va,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(mt,{type:"button","data-inventory-tab":"EQUIPMENT",$active:A==="EQUIPMENT",onClick:()=>U("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:Ae.length})]}),e.jsxs(mt,{type:"button","data-inventory-tab":"SOFTWARE",$active:A==="SOFTWARE",onClick:()=>U("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:H.distinct_titles})]}),e.jsxs(mt,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:A==="NETWORK_DEVICES",onClick:()=>U("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:C.length})]}),e.jsxs(mt,{type:"button","data-inventory-tab":"CHANGES",$active:A==="CHANGES",onClick:()=>U("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),b>0&&e.jsx("span",{className:"t-badge",children:b})]})]})}),A!=="NETWORK_DEVICES"&&A!=="SOFTWARE"&&e.jsxs(e.Fragment,{children:[e.jsxs(ca,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(se,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:B.total}),e.jsxs("span",{className:"k-sub",children:[B.desktops," Desk · ",B.laptops," Note · ",r.length," ",r.length===1?"unidade":"unidades"]})]}),e.jsxs(se,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:B.online}),e.jsx("span",{className:"k-sub",children:B.total?`${Math.round(B.online/B.total*100)}% da frota`:"—"})]}),e.jsxs(se,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:B.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(se,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:B.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(se,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:B.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",X.split("-")[0]]})]})]}),e.jsxs(Ka,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(Xt,{children:[e.jsxs(ea,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(ka,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[_!=="ALL"&&e.jsx(It,{type:"button",onClick:()=>{ee("ALL"),E("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[St.length," unidades"]})]})]}),e.jsx(ta,{children:St.map(a=>{const o=String(a.id)===String(_),n=B.total>0?Math.round(a.total/B.total*100):0,d=a.normal+a.warning+a.critical;return e.jsxs(aa,{type:"button",$active:o,onClick:()=>{o?(ee("ALL"),E("ALL")):(ee(String(a.id)),E("ALL"))},title:`Clique para filtrar estações de ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),(a.neighborhood||a.code)&&e.jsxs("span",{className:"qr-sub",children:[a.neighborhood||a.code,a.neighborhood&&a.code?` · ${a.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[n,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/ut*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/ut*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/ut*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/ut*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Sem estações":`${d} ${d===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]}),e.jsxs(Xt,{children:[e.jsxs(ea,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Aa,{size:14}),e.jsx("span",{children:qt?`Setores — ${f(qt.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[T!=="ALL"&&e.jsx(It,{type:"button",onClick:()=>E("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[ct.length," setores"]})]})]}),e.jsx(ta,{children:ct.length===0?e.jsx(Fe,{children:"Nenhum setor cadastrado nesta unidade."}):ct.map(a=>{const o=String(a.id)===String(T),n=a.normal+a.warning+a.critical;return e.jsxs(aa,{type:"button",$active:o,onClick:()=>{o?E("ALL"):(ee(String(a.unitId)),E(String(a.id)))},title:`Clique para filtrar estações do setor ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),e.jsxs("span",{className:"qr-sub",children:[a.code,_==="ALL"&&a.unitName?` · ${a.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/pt*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/pt*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/pt*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/pt*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Vazio":`${n} ${n===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]})]})]}),A==="NETWORK_DEVICES"?e.jsx(Ha,{token:t,units:r,currentUser:J,networkSyncNonce:q,latestDiscoveryEvent:vt,onOpenUnitInMap:De,onOpenMachineInMap:a=>{const o=u.find(n=>Number(n.id)===Number(a));o&&L&&L(o)}}):A==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(Qa,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(se,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:s.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(se,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:H.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(se,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[H.inventoried_machines,"/",H.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(se,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:H.user_scope_installations}),e.jsx("span",{className:"k-sub",children:"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsxs(Rt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(bt,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:K,onChange:a=>pe(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:he,onChange:a=>{V(a.target.value),be(null)},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(a=>e.jsx("option",{value:String(a.id),children:f(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:me,onChange:a=>{Qe(a.target.value),be(null)},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:xe,onChange:a=>_t(a.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(K.trim()||he!=="ALL"||me!=="ALL")&&e.jsxs(je,{type:"button",onClick:()=>{pe(""),V("ALL"),Qe("ALL"),be(null)},children:[e.jsx(Re,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsx(Tt,{"data-fleet-software-table":"true",children:e.jsx(Dt,{children:it?e.jsx(Fe,{children:"Carregando catálogo de softwares instalados na frota..."}):s.length===0?e.jsx(Fe,{children:ue.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(zt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:s.map(a=>{const o=yt===a.key,n=a.versions||[],d=n.length===0?"—":n.length<=2?n.map(m=>`v${m}`).join(", "):`v${n[0]} (+${n.length-1} versões)`,x=(a.scopes||[]).includes("USER"),v=(a.scopes||[]).includes("MACHINE"),$=Number(a.avg_size_kb)>0?`${(Number(a.avg_size_kb)/1024).toFixed(Number(a.avg_size_kb)>=10240?0:1)} MB`:"—",p=new Set((a.machines||[]).map(m=>Number(m.machine_id))),S=Ve.filter(m=>!p.has(Number(m.machine_id))),ve=()=>{be(m=>m===a.key?null:(Ye("INSTALLED"),a.key))};return e.jsxs(Ea.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:ve,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:f(a.software_name)}),e.jsx("td",{style:{color:"#526058"},children:f(a.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:n.join(", "),children:d}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[v&&e.jsx(Y,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),x&&e.jsx(Y,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:$}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(Ya,{type:"button","data-software-expand-btn":"true",$open:o,onClick:m=>{m.stopPropagation(),ve()},children:[o?e.jsx(Pa,{size:13}):e.jsx(Fa,{size:13}),e.jsx("span",{className:"sw-cnt",children:a.machine_count}),e.jsx("span",{children:a.machine_count===1?"estação":"estações"})]}),S.length>0&&e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right"},children:["Falta em ",S.length]})]})]}),o&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(Za,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(na,{type:"button","data-software-view-installed":"true",$active:ge==="INSTALLED",onClick:()=>Ye("INSTALLED"),children:["Instalado em (",a.machines.length,")"]}),e.jsxs(na,{type:"button","data-software-view-missing":"true",$warn:!0,$active:ge==="MISSING",onClick:()=>Ye("MISSING"),children:["Não instalado em (",S.length,")"]})]}),ge==="MISSING"&&S.length>0&&e.jsxs(_e,{type:"button",onClick:()=>fa(a,S),title:"Exportar estações sem este programa em CSV",children:[e.jsx(Gt,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]}),ge==="INSTALLED"?e.jsx("div",{className:"swm-grid",children:a.machines.map((m,le)=>{const Xe=de[m.health_status]||de.OFFLINE;return e.jsxs(sa,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const $t=u.find(Na=>Number(Na.id)===Number(m.machine_id))||{id:m.machine_id,unit_id:m.unit_id,sector_id:m.sector_id,hostname:m.hostname};L==null||L($t)},title:`Abrir ${m.hostname} no Mapa 3D`,children:m.hostname}),e.jsxs("span",{className:"swm-loc",children:[f(m.unit_name||"Unidade")," ·"," ",f(m.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:m.version?`v${m.version}`:"Sem versão"}),e.jsx(Y,{$bg:Xe.bg,$color:Xe.color,children:Xe.label})]})]},`${m.machine_id}-${le}`)})}):S.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",Ve.length," estações sincronizadas já possuem este programa instalado."]}):e.jsx("div",{className:"swm-grid",children:S.map(m=>{const le=de[m.health_status]||de.OFFLINE;return e.jsxs(sa,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Xe=u.find($t=>Number($t.id)===Number(m.machine_id))||{id:m.machine_id,unit_id:m.unit_id,sector_id:m.sector_id,hostname:m.hostname};L==null||L(Xe)},title:`Abrir ${m.hostname} no Mapa 3D`,children:m.hostname}),e.jsxs("span",{className:"swm-loc",children:[f(m.unit_name||"Unidade")," ·"," ",f(m.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(Y,{$bg:le.bg,$color:le.color,children:le.label})]})]},`miss-${m.machine_id}`)})})]})})})]},a.key)})})]})})})]}):A==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(Rt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(bt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:Se,onChange:a=>Me(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:F,onChange:a=>{we(a.target.value),ee("ALL"),E("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",l.length,")"]}),l.map(a=>e.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:_,onChange:a=>{ee(a.target.value),E("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),g.map(a=>e.jsx("option",{value:String(a.id),children:f(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:T,onChange:a=>E(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),ua.map(a=>e.jsxs("option",{value:String(a.id),children:[f(a.name),_==="ALL"?` (${a.unitName})`:""]},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:D,onChange:a=>c(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"NORMAL",children:"Online (saudável)"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",fe.length,")"]})]}),e.jsxs(Ja,{type:"button","data-inventory-revoked-btn":"true",$active:D==="REVOKED",onClick:()=>c(a=>a==="REVOKED"?"ALL":"REVOKED"),title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(Kt,{size:13}),e.jsxs("span",{children:["Revogados (",fe.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:N,onChange:a=>Oe(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:ce,onChange:a=>Be(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),pa.map(a=>e.jsxs("option",{value:String(a.gb),children:[a.gb," GB RAM (",a.count,")"]},a.gb)),ha&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:W,onChange:a=>$e(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:G,onChange:a=>te(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:oe,onChange:a=>qe(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),ma&&e.jsx(It,{type:"button",onClick:()=>{Me(""),we("ALL"),ee("ALL"),E("ALL"),c("ALL"),Oe("ALL"),Be("ALL"),$e("ALL"),te("ALL"),qe("ALL")},children:"Limpar filtros"})]}),e.jsx(Tt,{children:e.jsx(Dt,{children:Ae.length===0?e.jsx(Fe,{children:D==="REVOKED"&&fe.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(zt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:Ae.map(a=>{const o=de[a.health_status]||de.OFFLINE,n=a.agent_version&&ht(a.agent_version,X),d=!!Number(a.is_revoked),x=kt(a),v=At(x),$=`ip-${a.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>!d&&(L==null?void 0:L(a)),style:d?{cursor:"default"}:void 0,title:d?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir esta estação no mapa",children:[e.jsx("span",{children:a.hostname}),e.jsx(Y,{$bg:x==="LAPTOP"?"rgba(37, 99, 235, 0.11)":x==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:x==="LAPTOP"?"#1D4ED8":x==="SERVER"?"#6D28D9":"#475569",children:v}),d&&e.jsx(Y,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:a.os_version||"",children:a.health_status!=="OFFLINE"&&a.logged_user?`${a.logged_user} · ${a.os_version||"Windows"}`:a.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:f(a.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[f(a.sector_name||"—"),a.sector_code?` · ${a.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(Y,{$bg:o.bg,$color:o.color,children:[e.jsx("i",{}),o.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(a.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(a.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(a.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(as,{type:"button",onClick:()=>xa($,a.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:a.ip_address||"—"}),at===$?e.jsx(da,{size:12}):e.jsx(Ia,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:a.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const p=tt(a)||null,S=a.model||a.hardware_model||a.cpu_model||"—",ve=[p?`${p}GB RAM`:null,a.disk_total_gb?`${a.disk_total_gb}GB${a.disk_type&&a.disk_type!=="UNKNOWN"?` ${a.disk_type}`:""}`:null,a.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${S}${a.cpu_model&&S!==a.cpu_model?` · ${a.cpu_model}`:""}`,children:S}),e.jsx("div",{className:"sub-line mono",title:ve,children:ve||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(Y,{$bg:n?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:n?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(a.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Mt(a.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(ss,{children:[!d&&e.jsxs(_e,{type:"button",$accent:!0,onClick:()=>L==null?void 0:L(a),title:"Focar estação no mapa",children:[e.jsx(la,{size:12}),e.jsx("span",{children:"Mapa"})]}),!d&&dt&&e.jsxs(_e,{type:"button",onClick:()=>va(a),title:"Mover estação de unidade ou setor",children:[e.jsx(Ra,{size:12}),e.jsx("span",{children:"Mover"})]}),ke&&e.jsxs(_e,{type:"button","data-inventory-reactivate-btn":d?"true":void 0,$danger:!d,$accent:d,disabled:Nt===a.id,onClick:()=>ya(a),title:d?"Reativar comunicação do agente e restaurar no Mapa 3D":"Revogar credencial do agente",children:[d?e.jsx(Ta,{size:12}):e.jsx(Kt,{size:12}),e.jsx("span",{children:d?"Reativar":"Revogar"})]}),d&&ke&&ze&&e.jsxs(_e,{type:"button","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>Q({open:!0,machine:a,busy:!1,error:""}),title:"Excluir definitivamente esta estação e todo o histórico do banco",children:[e.jsx(Da,{size:12}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})]},a.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(Xa,{role:"tablist","aria-label":"Categorias de alterações de hardware",children:is.map(a=>e.jsxs(es,{type:"button",role:"tab","aria-selected":ae===a.key,$active:ae===a.key,$warn:a.key==="HARDWARE"&&Number(We.DOWNGRADE||0)>0,onClick:()=>He(a.key),children:[e.jsx("span",{children:a.label}),e.jsx("span",{className:"p-count",children:Number(We[a.key]||0)})]},a.key))}),e.jsx(Rt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(bt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:ie,onChange:a=>Ke(a.target.value)})]})}),e.jsx(Tt,{children:e.jsx(Dt,{children:ne?e.jsx(Fe,{children:"Carregando histórico de alterações de hardware..."}):Bt.length===0?e.jsx(Fe,{children:"Nenhuma alteração encontrada nesta categoria até o momento."}):e.jsxs(zt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Componente / Campo"}),e.jsx("th",{children:"Classificação"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Bt.map(a=>{const o=ls(a),n=u.find(d=>Number(d.id)===Number(a.machine_id));return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Mt(a.changed_at)}),e.jsx("td",{children:n&&L?e.jsx(ts,{type:"button",title:"Abrir estação no mapa 3D",onClick:()=>L(n),children:a.hostname||`PC #${a.machine_id}`}):e.jsx("span",{style:{fontWeight:700},children:a.hostname||`PC #${a.machine_id}`})}),e.jsxs("td",{children:[f(a.unit_name||"—"),a.sector_name?` · ${f(a.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(Y,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:ia[a.field_name]||a.field_name})}),e.jsx("td",{children:e.jsx(Y,{$bg:o.bg,$color:o.color,children:o.label})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:xt(a.field_name,a.old_value)})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:xt(a.field_name,a.new_value)})]})]},a.id)})})]})})})]}),w.open&&w.machine&&e.jsx(ra,{onClick:()=>!w.busy&&O({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(oa,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",w.machine.hostname]}),e.jsx(_e,{type:"button",onClick:()=>O({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Re,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:w.unitId,onChange:a=>{const o=a.target.value,n=r.find(d=>Number(d.id)===Number(o));O(d=>{var x,v;return{...d,unitId:o,sectorId:String(((v=(x=n==null?void 0:n.sectors)==null?void 0:x[0])==null?void 0:v.id)||"")}})},children:r.map(a=>e.jsx("option",{value:String(a.id),children:f(a.name)},a.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:w.sectorId,onChange:a=>O(o=>({...o,sectorId:a.target.value})),children:((wt==null?void 0:wt.sectors)||[]).map(a=>e.jsxs("option",{value:String(a.id),children:[f(a.name)," (",a.code,")"]},a.id))})]}),w.error&&e.jsx("div",{className:"m-err",children:w.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(je,{type:"button",disabled:w.busy,onClick:()=>O({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(je,{type:"button",$primary:!0,disabled:w.busy,onClick:ja,children:w.busy?"Movendo...":"Salvar localização"})]})]})}),R.open&&R.machine&&e.jsx(ra,{onClick:()=>!R.busy&&Q({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(oa,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",R.machine.hostname,"?"]}),e.jsx(_e,{type:"button",onClick:()=>!R.busy&&Q({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Re,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:R.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),R.error&&e.jsx("div",{className:"m-err",children:R.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(je,{type:"button",disabled:R.busy,onClick:()=>Q({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(je,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:R.busy,onClick:_a,children:R.busy?"Excluindo...":"Excluir definitivamente"})]})]})})]})}export{cs as InventoryView};
