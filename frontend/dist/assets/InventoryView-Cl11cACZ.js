import{r as i,A as K,j as e,B as dt,C as Ee,E as It,G as jt,H as pa,J as _t,K as Tt,L as ua,N as Xt,O as ha,P as Te,l as ma,Q as ea,h as m,f as g,T as zt,U as Rt,V as xa,a as yt,X as it,Y as ct,Z as Nt,_ as Dt,$ as ba,a0 as ga,R as fa,a1 as va,a2 as ja,a3 as Mt,a4 as _a,a5 as ya,a6 as Na,a7 as wa,a8 as Sa}from"./index-BHSvrU6L.js";const $a=m.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Ca=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Xe=m.div`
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
`,La=m.div`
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
`,A=m.button`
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
`,Ot=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,Bt=m.table`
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
`,ka=m.div`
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
`,qt=m.span`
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
`,Aa=m.div`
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
`,Ut=m.div`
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
`,wt=m.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,St=m.div`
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
`,$t=m.div`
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
`,Pe=m.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ht={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function Ea({token:t,units:r=[],currentUser:h,networkSyncNonce:se=0,latestDiscoveryEvent:re=null,onOpenUnitInMap:pt,onOpenMachineInMap:ut}){var Ae,_e,ye,Ne,R;const[O,V]=i.useState([]),[u,ht]=i.useState(null),[mt,et]=i.useState({}),[ze,Re]=i.useState(!0),[L,Ce]=i.useState(""),[F,tt]=i.useState("ALL"),[E,at]=i.useState("ALL"),[_,G]=i.useState("ALL"),[W,T]=i.useState(null),[z,Q]=i.useState(null),[he,Y]=i.useState(!1),[B,De]=i.useState(null),[c,w]=i.useState(Ht),[me,Me]=i.useState(!1),[oe,ne]=i.useState(""),[Oe,ie]=i.useState(!1),[q,Be]=i.useState(""),[st,qe]=i.useState(""),[Ue,rt]=i.useState(!1),[xe,be]=i.useState(!1),[Le,He]=i.useState([]),[P,xt]=i.useState(null),[We,Z]=i.useState(null),[ke,ge]=i.useState(!1),[J,Ke]=i.useState(""),[C,Ve]=i.useState(null),[$,fe]=i.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[ot,ve]=i.useState(!1),[le,X]=i.useState(null),y=(h==null?void 0:h.role)==="TECH_N1"||(h==null?void 0:h.role)==="ADMIN_N2",M=(h==null?void 0:h.role)==="ADMIN_N2",ee=i.useCallback(async()=>{if(t)try{const s=await K.getNetworkDevices(t);V(s.devices||[]),ht(s.summary||null),et(s.unit_probes||{})}catch(s){Q({err:!0,text:s.message||"Erro ao carregar ativos de rede."})}finally{Re(!1)}},[t]);i.useEffect(()=>{ee()},[ee,se]),i.useEffect(()=>{!re||!Oe||Number(re.unit_id)===Number(q)&&(He(re.discovered||[]),be(!1),Z({err:!1,text:`Varredura concluída pela sonda ${re.probe_hostname}: ${(re.discovered||[]).length} ativo(s) encontrado(s).`}))},[re,Oe,q]);const nt=i.useMemo(()=>{const s=r.find(l=>Number(l.id)===Number(c.unit_id));return(s==null?void 0:s.sectors)||[]},[r,c.unit_id]),I=i.useMemo(()=>{const s=L.trim().toLowerCase();return O.filter(l=>{if(F!=="ALL"&&Number(l.unit_id)!==Number(F)||E!=="ALL"&&l.device_type!==E)return!1;if(_!=="ALL"){if(_==="ATTENTION"){if(l.health_status!=="WARNING"&&l.health_status!=="CRITICAL")return!1}else if(l.health_status!==_)return!1}return s?String(l.name||"").toLowerCase().includes(s)||String(l.ip_address||"").toLowerCase().includes(s)||String(l.hostname||"").toLowerCase().includes(s)||String(l.mac_address||"").toLowerCase().includes(s)||String(l.vendor||"").toLowerCase().includes(s)||String(l.model||"").toLowerCase().includes(s)||String(l.unit_name||"").toLowerCase().includes(s)||String(l.sector_name||"").toLowerCase().includes(s):!0})},[O,L,F,E,_]),U=(s=null)=>{var j;const l=(s==null?void 0:s.unit_id)||(F!=="ALL"?Number(F):((j=r[0])==null?void 0:j.id)||"");De(null),ne(""),w({...Ht,unit_id:String(l),sector_id:"",name:(s==null?void 0:s.name)||"",device_type:(s==null?void 0:s.device_type)||"PRINTER",ip_address:(s==null?void 0:s.ip_address)||"",hostname:(s==null?void 0:s.hostname)||"",vendor:(s==null?void 0:s.vendor)||"",model:(s==null?void 0:s.model)||"",mac_address:(s==null?void 0:s.mac_address)||"",snmp_community:"public"}),Y(!0)},Ge=s=>{De(s),ne(""),w({unit_id:String(s.unit_id),sector_id:s.sector_id?String(s.sector_id):"",name:s.name||"",device_type:s.device_type||"PRINTER",ip_address:s.ip_address||"",hostname:s.hostname||"",vendor:s.vendor||"",model:s.model||"",mac_address:s.mac_address||"",check_mode:s.check_mode||"AUTO",snmp_enabled:!!s.snmp_enabled,snmp_version:s.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(s.poll_interval_sec||60),toner_warn_pct:Number(s.toner_warn_pct??15),toner_crit_pct:Number(s.toner_crit_pct??5),sync_approved_printer:!!s.sync_approved_printer}),Y(!0)},bt=async s=>{s.preventDefault();const l=c.ip_address.trim(),j=c.hostname.trim();if(!l&&!j){ne("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}Me(!0),ne("");try{const v={unit_id:Number(c.unit_id),sector_id:c.sector_id?Number(c.sector_id):null,name:c.name.trim(),device_type:c.device_type,ip_address:l||null,hostname:j||null,vendor:c.vendor.trim()||null,model:c.model.trim()||null,mac_address:c.mac_address.trim()||null,check_mode:c.check_mode,snmp_enabled:c.snmp_enabled,snmp_version:c.snmp_version,poll_interval_sec:Number(c.poll_interval_sec||60),toner_warn_pct:Number(c.toner_warn_pct||15),toner_crit_pct:Number(c.toner_crit_pct||5),sync_approved_printer:c.sync_approved_printer};c.snmp_community.trim()&&(v.snmp_community=c.snmp_community.trim()),B?(await K.updateNetworkDevice(t,B.id,v),Q({err:!1,text:`Ativo "${v.name}" atualizado com sucesso.`})):(await K.createNetworkDevice(t,v),Q({err:!1,text:`Ativo "${v.name}" cadastrado e agendado para 1ª sondagem imediata.`})),Y(!1),await ee()}catch(v){ne(v.message||"Falha ao salvar ativo de rede.")}finally{Me(!1)}},Qe=i.useCallback(async s=>{if(s){rt(!0);try{const l=await K.getDiscoveredNetworkDevices(t,s);He(l.discovered||[]),xt(l.probe||null)}catch(l){Z({err:!0,text:l.message})}finally{rt(!1)}}},[t]),Ye=()=>{var l;const s=String(F!=="ALL"?F:((l=r[0])==null?void 0:l.id)||"");Be(s),qe(""),Z(null),be(!1),ie(!0),s&&Qe(s)},de=async()=>{var s;if(q){be(!0),Z(null);try{const l=await K.triggerUnitNetworkDiscovery(t,q,{subnet_cidr:st.trim()||null});Z({err:!1,text:`Descoberta enviada para a sonda ${((s=l.probe_machine)==null?void 0:s.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(l){be(!1),Z({err:!0,text:l.message})}}},Ze=i.useCallback(async s=>{var l,j,v;if(s){X(null);try{const k=await K.getUnitProbeSettings(t,s);Ve(k),fe({probe_mode:((l=k.settings)==null?void 0:l.probe_mode)||"AUTO",preferred_machine_id:(j=k.settings)!=null&&j.preferred_machine_id?String(k.settings.preferred_machine_id):"",subnet_cidr:((v=k.settings)==null?void 0:v.subnet_cidr)||"",default_snmp_community:""})}catch(k){X({err:!0,text:k.message})}}},[t]),D=()=>{var l;const s=String(F!=="ALL"?F:((l=r[0])==null?void 0:l.id)||"");Ke(s),ge(!0),s&&Ze(s)},ce=async s=>{if(s.preventDefault(),!!J){ve(!0),X(null);try{const l={probe_mode:$.probe_mode,preferred_machine_id:$.preferred_machine_id?Number($.preferred_machine_id):null,subnet_cidr:$.subnet_cidr.trim()||null};$.default_snmp_community.trim()&&(l.default_snmp_community=$.default_snmp_community.trim());const j=await K.updateUnitProbeSettings(t,J,l);Ve(j),X({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await ee()}catch(l){X({err:!0,text:l.message})}finally{ve(!1)}}},H=async(s,l)=>{var j;s.stopPropagation();try{const v=await K.probeNetworkDeviceNow(t,l);Q({err:!1,text:`Sondagem imediata agendada na sonda ${((j=v.probe_machine)==null?void 0:j.hostname)||"da unidade"}.`})}catch(v){Q({err:!0,text:v.message})}},je=s=>{const l=s.metrics||{};if(s.device_type==="PRINTER"){const j=Number(s.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[s.queue_count," na fila"]}):null,v=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[l.page_count?`${Number(l.page_count).toLocaleString("pt-BR")} págs`:"",l.page_count&&Number(s.pages_today||0)>0?" · ":"",Number(s.pages_today||0)>0?`${s.pages_today} hoje`:"",j]});if(l.min_toner_pct!==null&&l.min_toner_pct!==void 0){const k=Number(l.min_toner_pct),gt=k<=Number(s.toner_crit_pct??5)?"#C81E1E":k<=Number(s.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(Aa,{$color:gt,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${k}%`}})}),e.jsxs("span",{className:"txt",children:[k,"%"]})]}),v]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:l.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(s.pages_today||0)>0||Number(s.queue_count||0)>0)&&v]})}return s.device_type==="SWITCH"||s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?l.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[l.ports_up??0,"/",l.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):s.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:l.on_battery?"#C81E1E":"#166534"},children:l.on_battery?"Em bateria":"Rede elétrica"}),l.battery_pct!==null&&l.battery_pct!==void 0?` · ${l.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(l.open_ports)&&l.open_ports.length>0?`Portas ${l.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs($a,{"data-network-devices-view":"true",children:[e.jsxs(Ca,{children:[e.jsxs(Xe,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.total)??O.length}),e.jsxs("span",{className:"k-sub",children:[((Ae=u==null?void 0:u.by_type)==null?void 0:Ae.PRINTER)||0," imp · ",(((_e=u==null?void 0:u.by_type)==null?void 0:_e.SWITCH)||0)+(((ye=u==null?void 0:u.by_type)==null?void 0:ye.ROUTER)||0)," rede · ",((Ne=u==null?void 0:u.by_type)==null?void 0:Ne.UPS)||0," nobreak"]})]}),e.jsxs(Xe,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(Xe,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((u==null?void 0:u.warning)??0)+((u==null?void 0:u.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(u==null?void 0:u.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(Xe,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(Xe,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",r.length," unidade(s)"]})]})]}),z&&e.jsx(Pe,{$err:z.err,children:z.text}),e.jsxs(La,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(dt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:L,onChange:s=>Ce(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:F,onChange:s=>tt(s.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:E,onChange:s=>at(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(Ee).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:_,onChange:s=>G(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(A,{type:"button",onClick:ee,title:"Atualizar lista",children:[e.jsx(It,{size:14})," Atualizar"]}),y&&e.jsxs(A,{type:"button",onClick:Ye,"data-netdev-action":"discover",children:[e.jsx(jt,{size:14})," Descobrir na LAN"]}),M&&e.jsxs(A,{type:"button",onClick:D,"data-netdev-action":"probes",children:[e.jsx(pa,{size:14})," Sondas"]}),y&&e.jsxs(A,{type:"button",$primary:!0,onClick:()=>U(),"data-netdev-action":"create",children:[e.jsx(_t,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(Ot,{children:ze?e.jsx(Ut,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):I.length===0?e.jsxs(Ut,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),y&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(A,{type:"button",onClick:Ye,children:[e.jsx(jt,{size:14})," Descobrir na LAN"]}),e.jsxs(A,{type:"button",$primary:!0,onClick:()=>U(),children:[e.jsx(_t,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(Bt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:I.map(s=>{const l=Ee[s.device_type]||Ee.OTHER,j=s.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Tt[s.health_status]||Tt.UNKNOWN,v=mt[s.unit_id];return e.jsxs("tr",{onClick:()=>T(s.id),"data-netdev-row":s.id,children:[e.jsx("td",{children:e.jsxs(ka,{$tint:l.color,children:[e.jsx("span",{className:"ico-box",children:ua(s.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:s.name}),e.jsxs("div",{className:"meta",children:[l.short,s.vendor||s.model?` · ${[s.vendor,s.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:s.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:s.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Xt,{size:11})," ",s.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:s.ip_address||s.hostname||"Aguardando DHCP"}),s.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:s.hostname&&s.ip_address?`${s.hostname}${s.mac_address?` · ${s.mac_address}`:""}`:s.mac_address||(s.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:je(s)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:s.latency_ms!==null&&s.latency_ms!==void 0?`${s.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:v!=null&&v.elected_machine?`Sonda: ${v.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(qt,{$bg:j.bg,$fg:j.fg,$dot:j.dot,children:[e.jsx("span",{className:"dot"}),j.label]})}),e.jsx("td",{style:{textAlign:"right"},children:y&&e.jsxs(A,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:k=>H(k,s.id),children:[e.jsx(It,{size:12})," Testar"]})})]},s.id)})})]})}),W&&e.jsx(ha,{token:t,deviceId:W,currentUser:h,syncNonce:se,onClose:()=>T(null),onEditDevice:s=>{T(null),Ge(s)},onDeletedDevice:()=>{T(null),ee()},onUpdatedDevice:()=>ee(),onOpenUnitInMap:pt,onOpenProbeMachine:ut}),he&&e.jsx(wt,{onClick:()=>Y(!1),children:e.jsxs(St,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:B?`Editar ativo: ${B.name}`:"Cadastrar ativo de rede"}),e.jsx(A,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Y(!1),children:e.jsx(Te,{size:14})})]}),e.jsxs("form",{onSubmit:bt,children:[e.jsxs("div",{className:"m-body",children:[oe&&e.jsx(Pe,{$err:!0,children:oe}),e.jsxs($t,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:c.unit_id,onChange:s=>w({...c,unit_id:s.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:c.sector_id,onChange:s=>w({...c,sector_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),nt.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:c.device_type,onChange:s=>w({...c,device_type:s.target.value}),children:Object.entries(Ee).map(([s,l])=>e.jsx("option",{value:s,children:l.label},s))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:c.name,onChange:s=>w({...c,name:s.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:c.hostname,onChange:s=>w({...c,hostname:s.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",c.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!c.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:c.ip_address,onChange:s=>w({...c,ip_address:s.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:c.check_mode,onChange:s=>w({...c,check_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:c.mac_address,onChange:s=>w({...c,mac_address:s.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:c.vendor,onChange:s=>w({...c,vendor:s.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:c.model,onChange:s=>w({...c,model:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:B?"(deixe vazio para manter atual)":"public",value:c.snmp_community,onChange:s=>w({...c,snmp_community:s.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:c.poll_interval_sec,onChange:s=>w({...c,poll_interval_sec:s.target.value})})]}),c.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:c.toner_warn_pct,onChange:s=>w({...c,toner_warn_pct:s.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:c.toner_crit_pct,onChange:s=>w({...c,toner_crit_pct:s.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:c.sync_approved_printer,onChange:s=>w({...c,sync_approved_printer:s.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(A,{type:"button",onClick:()=>Y(!1),children:"Cancelar"}),e.jsx(A,{type:"submit",$primary:!0,disabled:me,children:me?"Salvando...":B?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),Oe&&e.jsx(wt,{onClick:()=>ie(!1),children:e.jsxs(St,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(A,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>ie(!1),children:e.jsx(Te,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs($t,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:q,onChange:s=>{Be(s.target.value),Qe(s.target.value)},children:r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:st,onChange:s=>qe(s.target.value)})]})]}),P&&e.jsx(Pe,{$err:!P.elected_machine,children:P.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",P.elected_machine.hostname," (",P.elected_machine.ip_address," · v",P.elected_machine.agent_version,")",!P.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(ma,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),We&&e.jsx(Pe,{$err:We.err,children:We.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:Ue?"Carregando resultados...":`${Le.length} equipamento(s) descoberto(s)`}),e.jsxs(A,{type:"button",$primary:!0,disabled:xe||!(P!=null&&P.elected_machine),onClick:de,children:[e.jsx(jt,{size:14})," ",xe?"Varrendo LAN...":"Iniciar varredura"]})]}),Le.length>0&&e.jsx(Ot,{children:e.jsxs(Bt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:Le.map(s=>{const l=Ee[s.suggested_type]||Ee.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[s.ip_address,s.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:s.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:l.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.vendor,s.model||s.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(s.open_ports||[]).join(", ")||"—",s.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:s.already_monitored?e.jsxs(qt,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(ea,{size:11})," Monitorado"]}):e.jsxs(A,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{ie(!1);const j=String(s.hostname_hint||"").trim(),v=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(j)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(j)?j:"";U({unit_id:Number(q),device_type:s.suggested_type,ip_address:s.ip_address,hostname:v,mac_address:s.mac_address||"",vendor:s.vendor||"",model:s.model||"",name:s.hostname_hint||`${l.short} ${s.vendor||s.ip_address}`.trim()})},children:[e.jsx(_t,{size:12})," Monitorar"]})})]},s.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(A,{type:"button",onClick:()=>ie(!1),children:"Fechar"})})]})}),ke&&e.jsx(wt,{onClick:()=>ge(!1),children:e.jsxs(St,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(A,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>ge(!1),children:e.jsx(Te,{size:14})})]}),e.jsxs("form",{onSubmit:ce,children:[e.jsxs("div",{className:"m-body",children:[le&&e.jsx(Pe,{$err:le.err,children:le.text}),e.jsxs($t,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:J,onChange:s=>{Ke(s.target.value),Ze(s.target.value)},children:r.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:$.probe_mode,onChange:s=>fe({...$,probe_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:$.preferred_machine_id,onChange:s=>fe({...$,preferred_machine_id:s.target.value}),disabled:$.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),((C==null?void 0:C.candidates)||[]).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",s.ip_address," · ",s.health_status,")"]},s.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:$.subnet_cidr,onChange:s=>fe({...$,subnet_cidr:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(R=C==null?void 0:C.settings)!=null&&R.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:$.default_snmp_community,onChange:s=>fe({...$,default_snmp_community:s.target.value})})]})]}),C&&e.jsx(Pe,{$err:!C.elected_machine,children:C.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",C.elected_machine.hostname," (",C.elected_machine.ip_address,") · ",C.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(A,{type:"button",onClick:()=>ge(!1),children:"Fechar"}),e.jsx(A,{type:"submit",$primary:!0,disabled:ot,children:ot?"Salvando...":"Salvar configuração"})]})]})]})})]})}const Pa=m.div`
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
`,Ia=m.div`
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
`,Se=m.button`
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
`,ta=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,te=m.div`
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
`,Fa=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Wt=m.div`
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
`,Kt=m.div`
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
`,Ct=m.button`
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
`,Vt=m.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,Gt=m.button`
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
`,Ta=m.div`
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
`,za=m(ta)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ra=m.button`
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
`,Da=m.div`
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
`,Qt=m.div`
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
`,lt=m.button`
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
`,Lt=m.div`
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
`,Ma=m.button`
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
`,kt=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,At=m.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,Et=m.table`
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
`,ae=m.span`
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
`,Oa=m.button`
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
`,Ba=m.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,$e=m.button`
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
`,Ie=m.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Yt=m.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Zt=m.div`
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
`,Jt=m.button`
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
`;function qa(t,r){if(!r||r==="ALL")return!0;const h=ct(t);if(r==="UNKNOWN")return h<=0;const se=Number(r);return!Number.isFinite(se)||se<=0?!0:h===se}function Ua(t,r){if(!r||r==="ALL")return!0;const h=String((t==null?void 0:t.disk_type)||"").toLowerCase();return r==="HDD"?/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(h):r==="NVME"?h.includes("nvme"):r==="SSD"?h.includes("ssd")||h.includes("nvme"):!0}function Ha(t,r){if(!r||r==="ALL")return!0;const h=String((t==null?void 0:t.os_version)||"").toLowerCase();return r==="WIN11"?/windows\s*11/.test(h):r==="WIN10"?/windows\s*10/.test(h):r==="SERVER"?/server/.test(h):r==="OTHER"?!/windows\s*11/.test(h)&&!/windows\s*10/.test(h)&&!/server/.test(h):!0}const ue={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},Wa={hostname:"Hostname",ram_total_mb:"Memória RAM (MB)",ram_total_gb:"Memória RAM (GB)",disk_total_gb:"Disco total (GB)",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"};function Fe(t){let r=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function Pt(t){if(!t)return"—";const r=new Date(t);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function Va({token:t,units:r=[],allMachines:h=[],networkDevices:se=[],networkSyncNonce:re=0,softwareSyncNonce:pt=0,latestDiscoveryEvent:ut=null,currentUser:O,latestAgentVersion:V="2.10.0-native-exe",onOpenMachineInMap:u,onOpenUnitInMap:ht,onUpdateLocation:mt,onRevokeMachine:et,onDeleteMachine:ze,onRefreshFleet:Re}){const[L,Ce]=i.useState("EQUIPMENT"),[F,tt]=i.useState(""),[E,at]=i.useState("ALL"),[_,G]=i.useState("ALL"),[W,T]=i.useState("ALL"),[z,Q]=i.useState("ALL"),[he,Y]=i.useState("ALL"),[B,De]=i.useState("ALL"),[c,w]=i.useState("ALL"),[me,Me]=i.useState("ALL"),[oe,ne]=i.useState("ALL"),[Oe,ie]=i.useState(""),[q,Be]=i.useState([]),[st,qe]=i.useState(!1),[Ue,rt]=i.useState(""),[xe,be]=i.useState([]),[Le,He]=i.useState([]),[P,xt]=i.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[We,Z]=i.useState(!1),[ke,ge]=i.useState(""),[J,Ke]=i.useState("ALL"),[C,Ve]=i.useState("ALL"),[$,fe]=i.useState("ALPHA"),[ot,ve]=i.useState(null),[le,X]=i.useState("INSTALLED"),[y,M]=i.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[ee,nt]=i.useState(null),[I,U]=i.useState({open:!1,machine:null,busy:!1,error:""}),Ge=(O==null?void 0:O.role)==="ADMIN_N2",bt=Ge||(O==null?void 0:O.role)==="TECH_N1",Qe=async()=>{if(t){qe(!0);try{const a=await K.getInventoryChanges(t,{limit:150});Be(a.changes||[])}catch{Be([])}finally{qe(!1)}}};i.useEffect(()=>{Qe()},[t]);const Ye=async()=>{if(t){Z(!0);try{const a=await K.getFleetSoftware(t,{unitId:J!=="ALL"?J:null,scope:C!=="ALL"?C:null});be(Array.isArray(a==null?void 0:a.catalog)?a.catalog:[]),He(Array.isArray(a==null?void 0:a.inventoried_machines_list)?a.inventoried_machines_list:[]),a!=null&&a.summary&&xt(a.summary)}catch{be([]),He([])}finally{Z(!1)}}};i.useEffect(()=>{Ye()},[t,J,C,pt]);const de=i.useMemo(()=>{const a=ke.trim().toLowerCase();return[...a?xe.filter(n=>{const d=(n.versions||[]).join(" "),b=(n.machines||[]).map(S=>S.hostname).join(" ");return`${n.software_name||""} ${n.publisher||""} ${d} ${b}`.toLowerCase().includes(a)}):xe].sort((n,d)=>{if($==="COUNT"){const b=Number(d.machine_count||0)-Number(n.machine_count||0);if(b!==0)return b}return g(n.software_name||"").localeCompare(g(d.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})})},[xe,ke,$]),Ze=i.useMemo(()=>{const a=new Map;for(const o of r){const n=zt(o),d=a.get(n)||{key:n,label:Sa(n),count:0};d.count+=1,a.set(n,d)}return[...a.values()].sort((o,n)=>o.key===Rt?1:n.key===Rt?-1:o.label.localeCompare(n.label,"pt-BR"))},[r]),D=i.useMemo(()=>E==="ALL"?r:r.filter(a=>zt(a)===E),[r,E]),ce=i.useMemo(()=>new Set(D.map(a=>Number(a.id))),[D]),H=i.useMemo(()=>h.filter(a=>!Number(a.is_revoked)),[h]),je=i.useMemo(()=>h.filter(a=>Number(a.is_revoked)),[h]),Ae=i.useMemo(()=>{const a=new Map;for(const o of D)a.set(Number(o.id),{id:Number(o.id),name:g(o.name),code:o.code||"",neighborhood:xa(o),total:0,normal:0,warning:0,critical:0,offline:0});for(const o of H){const n=Number(o.unit_id);if(E!=="ALL"&&!ce.has(n))continue;a.has(n)||a.set(n,{id:n,name:g(o.unit_name||`Unidade #${n}`),code:"",neighborhood:g(o.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const d=a.get(n);d.total+=1,o.health_status==="CRITICAL"?d.critical+=1:o.health_status==="WARNING"?d.warning+=1:o.health_status==="OFFLINE"?d.offline+=1:d.normal+=1}return Array.from(a.values()).sort((o,n)=>n.total-o.total||o.name.localeCompare(n.name))},[D,H,E,ce]),_e=i.useMemo(()=>{const a=new Map,o=_==="ALL"?D:D.filter(n=>Number(n.id)===Number(_));for(const n of o)for(const d of n.sectors||[])a.set(Number(d.id),{id:Number(d.id),unitId:Number(n.id),unitName:g(n.name),name:g(d.name),code:d.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const n of H){if(E!=="ALL"&&!ce.has(Number(n.unit_id))||_!=="ALL"&&Number(n.unit_id)!==Number(_))continue;const d=Number(n.sector_id);a.has(d)||a.set(d,{id:d,unitId:Number(n.unit_id),unitName:g(n.unit_name||""),name:g(n.sector_name||`Setor #${d}`),code:n.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const b=a.get(d);b.total+=1,n.health_status==="CRITICAL"?b.critical+=1:n.health_status==="WARNING"?b.warning+=1:n.health_status==="OFFLINE"?b.offline+=1:b.normal+=1}return Array.from(a.values()).sort((n,d)=>d.total-n.total||n.name.localeCompare(d.name))},[D,H,_,E,ce]),ye=Math.max(1,...Ae.map(a=>a.total)),Ne=Math.max(1,..._e.map(a=>a.total)),R=i.useMemo(()=>{let a=0,o=0,n=0,d=0,b=0,f=0;for(const S of H){const p=yt(S);p==="LAPTOP"?f+=1:p==="DESKTOP"&&(b+=1),S.health_status==="OFFLINE"?n+=1:(a+=1,(S.health_status==="WARNING"||S.health_status==="CRITICAL")&&(o+=1)),S.agent_version&&it(S.agent_version,V)&&(d+=1)}return{total:H.length,online:a,attention:o,offline:n,outdated:d,desktops:b,laptops:f}},[H,V]),s=i.useMemo(()=>{if(_==="ALL")return D.flatMap(o=>(o.sectors||[]).map(n=>({...n,unitName:g(o.name)})));const a=D.find(o=>Number(o.id)===Number(_));return((a==null?void 0:a.sectors)||[]).map(o=>({...o,unitName:g(a.name)}))},[D,_]),{availableRamOptions:l,hasUnknownRam:j}=i.useMemo(()=>{const a=z==="REVOKED"?je:H,o=new Map;let n=!1;for(const b of a){const f=ct(b);f>0?o.set(f,(o.get(f)||0)+1):n=!0}return{availableRamOptions:Array.from(o.entries()).sort((b,f)=>b[0]-f[0]).map(([b,f])=>({gb:b,count:f})),hasUnknownRam:n}},[H,je,z]),v=i.useMemo(()=>{const a=F.trim().toLowerCase();return h.filter(o=>{if(E!=="ALL"&&!ce.has(Number(o.unit_id))||_!=="ALL"&&Number(o.unit_id)!==Number(_)||W!=="ALL"&&Number(o.sector_id)!==Number(W))return!1;if(z==="REVOKED"){if(!Number(o.is_revoked))return!1}else{if(Number(o.is_revoked))return!1;if(z==="ONLINE"){if(o.health_status==="OFFLINE")return!1}else if(z!=="ALL"&&o.health_status!==z)return!1}if(he!=="ALL"&&yt(o)!==he||!qa(o,B)||!Ua(o,c)||!Ha(o,me))return!1;if(oe==="OUTDATED"){if(!it(o.agent_version,V))return!1}else if(oe==="CURRENT"&&it(o.agent_version,V))return!1;return!(a&&![o.hostname,o.logged_user,o.logged_user_display,Nt(o),o.ip_address,o.mac_address,o.serial_number,o.cpu_model,o.model,o.hardware_model,o.disk_type,o.os_version,o.unit_name,o.unit_neighborhood,o.sector_name,o.sector_code].map(d=>g(String(d||"")).toLowerCase()).join(" ").includes(a))})},[h,E,ce,_,W,z,he,B,c,me,oe,F,V]),k=i.useMemo(()=>{const a=Ue.trim().toLowerCase();return a?q.filter(o=>[o.hostname,o.unit_name,o.sector_name,o.field_name,o.old_value,o.new_value].map(n=>g(String(n||"")).toLowerCase()).join(" ").includes(a)):q},[q,Ue]),gt=E!=="ALL"||_!=="ALL"||W!=="ALL"||z!=="ALL"||he!=="ALL"||B!=="ALL"||c!=="ALL"||me!=="ALL"||oe!=="ALL"||F.trim().length>0,Ft=_!=="ALL"?r.find(a=>Number(a.id)===Number(_)):null;function aa(a,o){var n;o&&((n=navigator.clipboard)==null||n.writeText(String(o)).catch(()=>{}),ie(a),setTimeout(()=>ie(d=>d===a?"":d),1400))}function sa(){const a=["Hostname","Usuario Logado","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],o=v.map(p=>{var N;return[p.hostname,p.health_status==="OFFLINE"?"":p.logged_user||"",Nt(p),g(p.unit_name||""),g(p.sector_name||""),p.sector_code||"",((N=ue[p.health_status])==null?void 0:N.label)||p.health_status,Number(p.is_revoked)?"Sim":"Nao",p.ip_address||"",p.mac_address||"",p.os_version||"",p.model||p.hardware_model||"",p.serial_number||"",p.cpu_model||"",ct(p)||"",p.disk_total_gb||"",Number(p.cpu_usage_pct||0).toFixed(1),Number(p.ram_usage_pct||0).toFixed(1),Number(p.disk_usage_pct||0).toFixed(1),p.agent_version||"",Pt(p.last_seen_at)]}),n=[a.map(Fe).join(";"),...o.map(p=>p.map(Fe).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),b=window.URL.createObjectURL(d),f=document.createElement("a");f.href=b;const S=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-inventario-${S}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(b),4e3)}function ra(){const a=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],o=de.map(p=>[g(p.software_name||""),g(p.publisher||"Nao informado"),(p.versions||[]).join(" | ")||"—",(p.scopes||[]).map(N=>N==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",p.machine_count||0,Number(p.avg_size_kb)>0?(Number(p.avg_size_kb)/1024).toFixed(1):"",(p.machines||[]).map(N=>`${N.hostname}${N.version?` [v${N.version}]`:""}`).join(", ")]),n=[a.map(Fe).join(";"),...o.map(p=>p.map(Fe).join(";"))],d=new Blob([`\uFEFF${n.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),b=window.URL.createObjectURL(d),f=document.createElement("a");f.href=b;const S=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-softwares-${S}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(b),4e3)}function oa(a,o){const n=["Programa Ausente","Estacao","Unidade","Setor","IPv4","Status"],d=(o||[]).map(x=>{var pe;return[g(a.software_name||""),x.hostname||"",g(x.unit_name||""),g(x.sector_name||""),x.ip_address||"",((pe=ue[x.health_status])==null?void 0:pe.label)||x.health_status||""]}),b=[n.map(Fe).join(";"),...d.map(x=>x.map(Fe).join(";"))],f=new Blob([`\uFEFF${b.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),S=window.URL.createObjectURL(f),p=document.createElement("a");p.href=S;const N=String(a.software_name||"software").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,32),we=new Date().toISOString().slice(0,10);p.download=`pulso-rmm-sem-${N||"programa"}-${we}.csv`,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>window.URL.revokeObjectURL(S),4e3)}function na(a){var o;M({open:!0,machine:a,unitId:String(a.unit_id||((o=r[0])==null?void 0:o.id)||""),sectorId:String(a.sector_id||""),busy:!1,error:""})}async function ia(){if(!y.machine||!y.unitId||!y.sectorId){M(a=>({...a,error:"Selecione a unidade e o setor de destino."}));return}M(a=>({...a,busy:!0,error:""}));try{await mt(y.machine.id,{unitId:Number(y.unitId),sectorId:Number(y.sectorId)}),M({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(a){M(o=>({...o,busy:!1,error:a.message||"Não foi possível mover a estação."}))}}async function la(){if(!(!I.machine||!ze)){U(a=>({...a,busy:!0,error:""}));try{await ze(I.machine.id,{permanent:!0}),U({open:!1,machine:null,busy:!1,error:""})}catch(a){U(o=>({...o,busy:!1,error:a.message||"Não foi possível excluir definitivamente a estação."}))}}}async function da(a){if(et){nt(a.id);try{await et(a.id,!Number(a.is_revoked))}finally{nt(null)}}}const ft=r.find(a=>Number(a.id)===Number(y.unitId));return e.jsxs(Pa,{children:[e.jsxs(Ia,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Se,{type:"button",onClick:()=>{Re==null||Re(),Qe(),Ye()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(It,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(Se,{type:"button",$primary:!0,onClick:L==="SOFTWARE"?ra:sa,disabled:L==="SOFTWARE"?de.length===0:v.length===0,title:L==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Dt,{size:14}),e.jsxs("span",{children:["Exportar CSV (",L==="SOFTWARE"?de.length:v.length,")"]})]})]})]}),e.jsx(Ta,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(lt,{type:"button","data-inventory-tab":"EQUIPMENT",$active:L==="EQUIPMENT",onClick:()=>Ce("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:v.length})]}),e.jsxs(lt,{type:"button","data-inventory-tab":"SOFTWARE",$active:L==="SOFTWARE",onClick:()=>Ce("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:P.distinct_titles})]}),e.jsxs(lt,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:L==="NETWORK_DEVICES",onClick:()=>Ce("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:se.length})]}),e.jsxs(lt,{type:"button","data-inventory-tab":"CHANGES",$active:L==="CHANGES",onClick:()=>Ce("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),e.jsx("span",{className:"t-badge",children:q.length})]})]})}),L!=="NETWORK_DEVICES"&&L!=="SOFTWARE"&&e.jsxs(e.Fragment,{children:[e.jsxs(ta,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(te,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:R.total}),e.jsxs("span",{className:"k-sub",children:[R.desktops," Desk · ",R.laptops," Note · ",r.length," ",r.length===1?"unidade":"unidades"]})]}),e.jsxs(te,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:R.online}),e.jsx("span",{className:"k-sub",children:R.total?`${Math.round(R.online/R.total*100)}% da frota`:"—"})]}),e.jsxs(te,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:R.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(te,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:R.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(te,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:R.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",V.split("-")[0]]})]})]}),e.jsxs(Fa,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(Wt,{children:[e.jsxs(Kt,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(ba,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[_!=="ALL"&&e.jsx(Ct,{type:"button",onClick:()=>{G("ALL"),T("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[Ae.length," unidades"]})]})]}),e.jsx(Vt,{children:Ae.map(a=>{const o=String(a.id)===String(_),n=R.total>0?Math.round(a.total/R.total*100):0,d=a.normal+a.warning+a.critical;return e.jsxs(Gt,{type:"button",$active:o,onClick:()=>{o?(G("ALL"),T("ALL")):(G(String(a.id)),T("ALL"))},title:`Clique para filtrar estações de ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),(a.neighborhood||a.code)&&e.jsxs("span",{className:"qr-sub",children:[a.neighborhood||a.code,a.neighborhood&&a.code?` · ${a.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[n,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/ye*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/ye*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/ye*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/ye*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Sem estações":`${d} ${d===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]}),e.jsxs(Wt,{children:[e.jsxs(Kt,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(ga,{size:14}),e.jsx("span",{children:Ft?`Setores — ${g(Ft.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[W!=="ALL"&&e.jsx(Ct,{type:"button",onClick:()=>T("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[_e.length," setores"]})]})]}),e.jsx(Vt,{children:_e.length===0?e.jsx(Ie,{children:"Nenhum setor cadastrado nesta unidade."}):_e.map(a=>{const o=String(a.id)===String(W),n=a.normal+a.warning+a.critical;return e.jsxs(Gt,{type:"button",$active:o,onClick:()=>{o?T("ALL"):(G(String(a.unitId)),T(String(a.id)))},title:`Clique para filtrar estações do setor ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),e.jsxs("span",{className:"qr-sub",children:[a.code,_==="ALL"&&a.unitName?` · ${a.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/Ne*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/Ne*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/Ne*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/Ne*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Vazio":`${n} ${n===1?"ligado":"ligados"} · ${a.offline} ${a.offline===1?"desligado":"desligados"}`})]})]},a.id)})})]})]})]}),L==="NETWORK_DEVICES"?e.jsx(Ea,{token:t,units:r,currentUser:O,networkSyncNonce:re,latestDiscoveryEvent:ut,onOpenUnitInMap:ht,onOpenMachineInMap:a=>{const o=h.find(n=>Number(n.id)===Number(a));o&&u&&u(o)}}):L==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(za,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(te,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:de.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(te,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:P.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(te,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[P.inventoried_machines,"/",P.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(te,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:P.user_scope_installations}),e.jsx("span",{className:"k-sub",children:"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsxs(Lt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(dt,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:ke,onChange:a=>ge(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:J,onChange:a=>{Ke(a.target.value),ve(null)},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:C,onChange:a=>{Ve(a.target.value),ve(null)},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),e.jsxs("select",{"aria-label":"Ordenar lista de softwares","data-fleet-software-sort":"true",value:$,onChange:a=>fe(a.target.value),children:[e.jsx("option",{value:"ALPHA",children:"Ordem alfabética (A → Z)"}),e.jsx("option",{value:"COUNT",children:"Mais instalados primeiro"})]}),(ke.trim()||J!=="ALL"||C!=="ALL")&&e.jsxs(Se,{type:"button",onClick:()=>{ge(""),Ke("ALL"),Ve("ALL"),ve(null)},children:[e.jsx(Te,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsx(kt,{"data-fleet-software-table":"true",children:e.jsx(At,{children:We?e.jsx(Ie,{children:"Carregando catálogo de softwares instalados na frota..."}):de.length===0?e.jsx(Ie,{children:xe.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(Et,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:de.map(a=>{const o=ot===a.key,n=a.versions||[],d=n.length===0?"—":n.length<=2?n.map(x=>`v${x}`).join(", "):`v${n[0]} (+${n.length-1} versões)`,b=(a.scopes||[]).includes("USER"),f=(a.scopes||[]).includes("MACHINE"),S=Number(a.avg_size_kb)>0?`${(Number(a.avg_size_kb)/1024).toFixed(Number(a.avg_size_kb)>=10240?0:1)} MB`:"—",p=new Set((a.machines||[]).map(x=>Number(x.machine_id))),N=Le.filter(x=>!p.has(Number(x.machine_id))),we=()=>{ve(x=>x===a.key?null:(X("INSTALLED"),a.key))};return e.jsxs(fa.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:we,style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:g(a.software_name)}),e.jsx("td",{style:{color:"#526058"},children:g(a.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:n.join(", "),children:d}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[f&&e.jsx(ae,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),b&&e.jsx(ae,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:S}),e.jsxs("td",{style:{textAlign:"right"},children:[e.jsxs(Ra,{type:"button","data-software-expand-btn":"true",$open:o,onClick:x=>{x.stopPropagation(),we()},children:[o?e.jsx(va,{size:13}):e.jsx(ja,{size:13}),e.jsx("span",{className:"sw-cnt",children:a.machine_count}),e.jsx("span",{children:a.machine_count===1?"estação":"estações"})]}),N.length>0&&e.jsxs("div",{className:"sub-line",style:{maxWidth:"none",textAlign:"right"},children:["Falta em ",N.length]})]})]}),o&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(Da,{children:[e.jsxs("div",{className:"swm-head",children:[e.jsxs("div",{className:"swm-tabs",children:[e.jsxs(Jt,{type:"button","data-software-view-installed":"true",$active:le==="INSTALLED",onClick:()=>X("INSTALLED"),children:["Instalado em (",a.machines.length,")"]}),e.jsxs(Jt,{type:"button","data-software-view-missing":"true",$warn:!0,$active:le==="MISSING",onClick:()=>X("MISSING"),children:["Não instalado em (",N.length,")"]})]}),le==="MISSING"&&N.length>0&&e.jsxs($e,{type:"button",onClick:()=>oa(a,N),title:"Exportar estações sem este programa em CSV",children:[e.jsx(Dt,{size:12}),e.jsx("span",{children:"Exportar ausentes"})]})]}),le==="INSTALLED"?e.jsx("div",{className:"swm-grid",children:a.machines.map((x,pe)=>{const Je=ue[x.health_status]||ue.OFFLINE;return e.jsxs(Qt,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const vt=h.find(ca=>Number(ca.id)===Number(x.machine_id))||{id:x.machine_id,unit_id:x.unit_id,sector_id:x.sector_id,hostname:x.hostname};u==null||u(vt)},title:`Abrir ${x.hostname} no Mapa 3D`,children:x.hostname}),e.jsxs("span",{className:"swm-loc",children:[g(x.unit_name||"Unidade")," ·"," ",g(x.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:x.version?`v${x.version}`:"Sem versão"}),e.jsx(ae,{$bg:Je.bg,$color:Je.color,children:Je.label})]})]},`${x.machine_id}-${pe}`)})}):N.length===0?e.jsxs("div",{style:{fontSize:"0.76rem",color:"#2D6A4F",fontWeight:600},children:["Todas as ",Le.length," estações sincronizadas já possuem este programa instalado."]}):e.jsx("div",{className:"swm-grid",children:N.map(x=>{const pe=ue[x.health_status]||ue.OFFLINE;return e.jsxs(Qt,{"data-software-missing-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Je=h.find(vt=>Number(vt.id)===Number(x.machine_id))||{id:x.machine_id,unit_id:x.unit_id,sector_id:x.sector_id,hostname:x.hostname};u==null||u(Je)},title:`Abrir ${x.hostname} no Mapa 3D`,children:x.hostname}),e.jsxs("span",{className:"swm-loc",children:[g(x.unit_name||"Unidade")," ·"," ",g(x.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",style:{color:"#B45309"},children:"Ausente"}),e.jsx(ae,{$bg:pe.bg,$color:pe.color,children:pe.label})]})]},`miss-${x.machine_id}`)})})]})})})]},a.key)})})]})})})]}):L==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(Lt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(dt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, usuário, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, usuário, IP, MAC, serial ou CPU...",value:F,onChange:a=>tt(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:E,onChange:a=>{at(a.target.value),G("ALL"),T("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",Ze.length,")"]}),Ze.map(a=>e.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:_,onChange:a=>{G(a.target.value),T("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),D.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:W,onChange:a=>T(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),s.map(a=>e.jsxs("option",{value:String(a.id),children:[g(a.name),_==="ALL"?` (${a.unitName})`:""]},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:z,onChange:a=>Q(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"NORMAL",children:"Online (saudável)"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",je.length,")"]})]}),e.jsxs(Ma,{type:"button","data-inventory-revoked-btn":"true",$active:z==="REVOKED",onClick:()=>Q(a=>a==="REVOKED"?"ALL":"REVOKED"),title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx(Mt,{size:13}),e.jsxs("span",{children:["Revogados (",je.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:he,onChange:a=>Y(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por memória RAM","data-inventory-filter":"ram",value:B,onChange:a=>De(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as RAMs"}),l.map(a=>e.jsxs("option",{value:String(a.gb),children:[a.gb," GB RAM (",a.count,")"]},a.gb)),j&&e.jsx("option",{value:"UNKNOWN",children:"RAM não informada"})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de disco","data-inventory-filter":"disk",value:c,onChange:a=>w(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os discos"}),e.jsx("option",{value:"HDD",children:"HD / HDD"}),e.jsx("option",{value:"SSD",children:"SSD (todos)"}),e.jsx("option",{value:"NVME",children:"NVMe"})]}),e.jsxs("select",{"aria-label":"Filtrar por sistema operacional","data-inventory-filter":"os",value:me,onChange:a=>Me(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os sistemas"}),e.jsx("option",{value:"WIN11",children:"Windows 11"}),e.jsx("option",{value:"WIN10",children:"Windows 10"}),e.jsx("option",{value:"SERVER",children:"Windows Server"}),e.jsx("option",{value:"OTHER",children:"Legado / Outros"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:oe,onChange:a=>ne(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),gt&&e.jsx(Ct,{type:"button",onClick:()=>{tt(""),at("ALL"),G("ALL"),T("ALL"),Q("ALL"),Y("ALL"),De("ALL"),w("ALL"),Me("ALL"),ne("ALL")},children:"Limpar filtros"})]}),e.jsx(kt,{children:e.jsx(At,{children:v.length===0?e.jsx(Ie,{children:z==="REVOKED"&&je.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(Et,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:v.map(a=>{const o=ue[a.health_status]||ue.OFFLINE,n=a.agent_version&&it(a.agent_version,V),d=!!Number(a.is_revoked),b=yt(a),f=Nt(b),S=`ip-${a.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>!d&&(u==null?void 0:u(a)),style:d?{cursor:"default"}:void 0,title:d?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir esta estação no mapa",children:[e.jsx("span",{children:a.hostname}),e.jsx(ae,{$bg:b==="LAPTOP"?"rgba(37, 99, 235, 0.11)":b==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:b==="LAPTOP"?"#1D4ED8":b==="SERVER"?"#6D28D9":"#475569",children:f}),d&&e.jsx(ae,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:a.os_version||"",children:a.health_status!=="OFFLINE"&&a.logged_user?`${a.logged_user} · ${a.os_version||"Windows"}`:a.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(a.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[g(a.sector_name||"—"),a.sector_code?` · ${a.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(ae,{$bg:o.bg,$color:o.color,children:[e.jsx("i",{}),o.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(a.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(a.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(a.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(Oa,{type:"button",onClick:()=>aa(S,a.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:a.ip_address||"—"}),Oe===S?e.jsx(ea,{size:12}):e.jsx(_a,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:a.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const p=ct(a)||null,N=a.model||a.hardware_model||a.cpu_model||"—",we=[p?`${p}GB RAM`:null,a.disk_total_gb?`${a.disk_total_gb}GB${a.disk_type&&a.disk_type!=="UNKNOWN"?` ${a.disk_type}`:""}`:null,a.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${N}${a.cpu_model&&N!==a.cpu_model?` · ${a.cpu_model}`:""}`,children:N}),e.jsx("div",{className:"sub-line mono",title:we,children:we||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(ae,{$bg:n?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:n?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(a.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Pt(a.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(Ba,{children:[!d&&e.jsxs($e,{type:"button",$accent:!0,onClick:()=>u==null?void 0:u(a),title:"Focar estação no mapa",children:[e.jsx(Xt,{size:12}),e.jsx("span",{children:"Mapa"})]}),!d&&bt&&e.jsxs($e,{type:"button",onClick:()=>na(a),title:"Mover estação de unidade ou setor",children:[e.jsx(ya,{size:12}),e.jsx("span",{children:"Mover"})]}),Ge&&e.jsxs($e,{type:"button","data-inventory-reactivate-btn":d?"true":void 0,$danger:!d,$accent:d,disabled:ee===a.id,onClick:()=>da(a),title:d?"Reativar comunicação do agente e restaurar no Mapa 3D":"Revogar credencial do agente",children:[d?e.jsx(Na,{size:12}):e.jsx(Mt,{size:12}),e.jsx("span",{children:d?"Reativar":"Revogar"})]}),d&&Ge&&ze&&e.jsxs($e,{type:"button","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>U({open:!0,machine:a,busy:!1,error:""}),title:"Excluir definitivamente esta estação e todo o histórico do banco",children:[e.jsx(wa,{size:12}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})]},a.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(Lt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(dt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:Ue,onChange:a=>rt(a.target.value)})]})}),e.jsx(kt,{children:e.jsx(At,{children:st?e.jsx(Ie,{children:"Carregando histórico de alterações de hardware..."}):k.length===0?e.jsx(Ie,{children:"Nenhuma troca de componente ou alteração de hardware registrada até o momento."}):e.jsxs(Et,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Campo alterado"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:k.map(a=>e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Pt(a.changed_at)}),e.jsx("td",{style:{fontWeight:700},children:a.hostname||`PC #${a.machine_id}`}),e.jsxs("td",{children:[g(a.unit_name||"—"),a.sector_name?` · ${g(a.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(ae,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:Wa[a.field_name]||a.field_name})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:a.old_value||"—"})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:a.new_value||"—"})]})]},a.id))})]})})})]}),y.open&&y.machine&&e.jsx(Yt,{onClick:()=>!y.busy&&M({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(Zt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",y.machine.hostname]}),e.jsx($e,{type:"button",onClick:()=>M({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Te,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:y.unitId,onChange:a=>{const o=a.target.value,n=r.find(d=>Number(d.id)===Number(o));M(d=>{var b,f;return{...d,unitId:o,sectorId:String(((f=(b=n==null?void 0:n.sectors)==null?void 0:b[0])==null?void 0:f.id)||"")}})},children:r.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:y.sectorId,onChange:a=>M(o=>({...o,sectorId:a.target.value})),children:((ft==null?void 0:ft.sectors)||[]).map(a=>e.jsxs("option",{value:String(a.id),children:[g(a.name)," (",a.code,")"]},a.id))})]}),y.error&&e.jsx("div",{className:"m-err",children:y.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Se,{type:"button",disabled:y.busy,onClick:()=>M({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Se,{type:"button",$primary:!0,disabled:y.busy,onClick:ia,children:y.busy?"Movendo...":"Salvar localização"})]})]})}),I.open&&I.machine&&e.jsx(Yt,{onClick:()=>!I.busy&&U({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(Zt,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",I.machine.hostname,"?"]}),e.jsx($e,{type:"button",onClick:()=>!I.busy&&U({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Te,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:I.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),I.error&&e.jsx("div",{className:"m-err",children:I.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Se,{type:"button",disabled:I.busy,onClick:()=>U({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(Se,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:I.busy,onClick:la,children:I.busy?"Excluindo...":"Excluir definitivamente"})]})]})})]})}export{Va as InventoryView};
