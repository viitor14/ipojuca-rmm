import{r as l,z as Q,j as e,A as Ke,B as ne,C as Qe,E as Me,G as At,H as Re,J as rt,K as Pt,L as jt,N as It,O as Pe,k as Et,P as _t,e as p,Q as st,T as ot,U as zt,f as j,V as $e,X as Ft,Y as Tt,Z as Dt,_ as Mt,$ as Rt,a0 as Bt,a1 as qt,a2 as Ot}from"./index-HIT0mVEq.js";const Ht=p.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Ut=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,be=p.div`
  padding: 13px 16px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 3px;

  &:last-child {
    border-right: none;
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
`,Wt=p.div`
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
`,w=p.button`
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
`,nt=p.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow-x: auto;
`,it=p.table`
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
`,Gt=p.div`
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
`,lt=p.span`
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
`,Kt=p.div`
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
`,dt=p.div`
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
`,Be=p.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,qe=p.div`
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
`,Oe=p.div`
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
`,ie=p.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,ct={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function Qt({token:t,units:o=[],currentUser:h,networkSyncNonce:fe=0,latestDiscoveryEvent:V=null,onOpenUnitInMap:Ie,onOpenMachineInMap:M}){var Je,Xe,et,tt,at;const[z,T]=l.useState([]),[u,Ee]=l.useState(null),[ve,le]=l.useState({}),[Y,de]=l.useState(!0),[Z,je]=l.useState(""),[v,_e]=l.useState("ALL"),[b,R]=l.useState("ALL"),[L,E]=l.useState("ALL"),[B,te]=l.useState(null),[q,J]=l.useState(null),[ze,O]=l.useState(!1),[F,ce]=l.useState(null),[d,N]=l.useState(ct),[se,ye]=l.useState(!1),[_,$]=l.useState(""),[pe,X]=l.useState(!1),[H,Ne]=l.useState(""),[ue,me]=l.useState(""),[A,U]=l.useState(!1),[oe,W]=l.useState(!1),[ee,ae]=l.useState([]),[y,Fe]=l.useState(null),[D,G]=l.useState(null),[Te,re]=l.useState(!1),[he,Se]=l.useState(""),[C,we]=l.useState(null),[S,K]=l.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[r,s]=l.useState(!1),[i,c]=l.useState(null),x=(h==null?void 0:h.role)==="TECH_N1"||(h==null?void 0:h.role)==="ADMIN_N2",P=(h==null?void 0:h.role)==="ADMIN_N2",I=l.useCallback(async()=>{if(t)try{const a=await Q.getNetworkDevices(t);T(a.devices||[]),Ee(a.summary||null),le(a.unit_probes||{})}catch(a){J({err:!0,text:a.message||"Erro ao carregar ativos de rede."})}finally{de(!1)}},[t]);l.useEffect(()=>{I()},[I,fe]),l.useEffect(()=>{!V||!pe||Number(V.unit_id)===Number(H)&&(ae(V.discovered||[]),W(!1),G({err:!1,text:`Varredura concluída pela sonda ${V.probe_hostname}: ${(V.discovered||[]).length} ativo(s) encontrado(s).`}))},[V,pe,H]);const m=l.useMemo(()=>{const a=o.find(n=>Number(n.id)===Number(d.unit_id));return(a==null?void 0:a.sectors)||[]},[o,d.unit_id]),xe=l.useMemo(()=>{const a=Z.trim().toLowerCase();return z.filter(n=>{if(v!=="ALL"&&Number(n.unit_id)!==Number(v)||b!=="ALL"&&n.device_type!==b)return!1;if(L!=="ALL"){if(L==="ATTENTION"){if(n.health_status!=="WARNING"&&n.health_status!=="CRITICAL")return!1}else if(n.health_status!==L)return!1}return a?String(n.name||"").toLowerCase().includes(a)||String(n.ip_address||"").toLowerCase().includes(a)||String(n.hostname||"").toLowerCase().includes(a)||String(n.mac_address||"").toLowerCase().includes(a)||String(n.vendor||"").toLowerCase().includes(a)||String(n.model||"").toLowerCase().includes(a)||String(n.unit_name||"").toLowerCase().includes(a)||String(n.sector_name||"").toLowerCase().includes(a):!0})},[z,Z,v,b,L]),De=(a=null)=>{var g;const n=(a==null?void 0:a.unit_id)||(v!=="ALL"?Number(v):((g=o[0])==null?void 0:g.id)||"");ce(null),$(""),N({...ct,unit_id:String(n),sector_id:"",name:(a==null?void 0:a.name)||"",device_type:(a==null?void 0:a.device_type)||"PRINTER",ip_address:(a==null?void 0:a.ip_address)||"",hostname:(a==null?void 0:a.hostname)||"",vendor:(a==null?void 0:a.vendor)||"",model:(a==null?void 0:a.model)||"",mac_address:(a==null?void 0:a.mac_address)||"",snmp_community:"public"}),O(!0)},yt=a=>{ce(a),$(""),N({unit_id:String(a.unit_id),sector_id:a.sector_id?String(a.sector_id):"",name:a.name||"",device_type:a.device_type||"PRINTER",ip_address:a.ip_address||"",hostname:a.hostname||"",vendor:a.vendor||"",model:a.model||"",mac_address:a.mac_address||"",check_mode:a.check_mode||"AUTO",snmp_enabled:!!a.snmp_enabled,snmp_version:a.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(a.poll_interval_sec||60),toner_warn_pct:Number(a.toner_warn_pct??15),toner_crit_pct:Number(a.toner_crit_pct??5),sync_approved_printer:!!a.sync_approved_printer}),O(!0)},Nt=async a=>{a.preventDefault();const n=d.ip_address.trim(),g=d.hostname.trim();if(!n&&!g){$("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}ye(!0),$("");try{const f={unit_id:Number(d.unit_id),sector_id:d.sector_id?Number(d.sector_id):null,name:d.name.trim(),device_type:d.device_type,ip_address:n||null,hostname:g||null,vendor:d.vendor.trim()||null,model:d.model.trim()||null,mac_address:d.mac_address.trim()||null,check_mode:d.check_mode,snmp_enabled:d.snmp_enabled,snmp_version:d.snmp_version,poll_interval_sec:Number(d.poll_interval_sec||60),toner_warn_pct:Number(d.toner_warn_pct||15),toner_crit_pct:Number(d.toner_crit_pct||5),sync_approved_printer:d.sync_approved_printer};d.snmp_community.trim()&&(f.snmp_community=d.snmp_community.trim()),F?(await Q.updateNetworkDevice(t,F.id,f),J({err:!1,text:`Ativo "${f.name}" atualizado com sucesso.`})):(await Q.createNetworkDevice(t,f),J({err:!1,text:`Ativo "${f.name}" cadastrado e agendado para 1ª sondagem imediata.`})),O(!1),await I()}catch(f){$(f.message||"Falha ao salvar ativo de rede.")}finally{ye(!1)}},Ve=l.useCallback(async a=>{if(a){U(!0);try{const n=await Q.getDiscoveredNetworkDevices(t,a);ae(n.discovered||[]),Fe(n.probe||null)}catch(n){G({err:!0,text:n.message})}finally{U(!1)}}},[t]),Ye=()=>{var n;const a=String(v!=="ALL"?v:((n=o[0])==null?void 0:n.id)||"");Ne(a),me(""),G(null),W(!1),X(!0),a&&Ve(a)},St=async()=>{var a;if(H){W(!0),G(null);try{const n=await Q.triggerUnitNetworkDiscovery(t,H,{subnet_cidr:ue.trim()||null});G({err:!1,text:`Descoberta enviada para a sonda ${((a=n.probe_machine)==null?void 0:a.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(n){W(!1),G({err:!0,text:n.message})}}},Ze=l.useCallback(async a=>{var n,g,f;if(a){c(null);try{const k=await Q.getUnitProbeSettings(t,a);we(k),K({probe_mode:((n=k.settings)==null?void 0:n.probe_mode)||"AUTO",preferred_machine_id:(g=k.settings)!=null&&g.preferred_machine_id?String(k.settings.preferred_machine_id):"",subnet_cidr:((f=k.settings)==null?void 0:f.subnet_cidr)||"",default_snmp_community:""})}catch(k){c({err:!0,text:k.message})}}},[t]),wt=()=>{var n;const a=String(v!=="ALL"?v:((n=o[0])==null?void 0:n.id)||"");Se(a),re(!0),a&&Ze(a)},$t=async a=>{if(a.preventDefault(),!!he){s(!0),c(null);try{const n={probe_mode:S.probe_mode,preferred_machine_id:S.preferred_machine_id?Number(S.preferred_machine_id):null,subnet_cidr:S.subnet_cidr.trim()||null};S.default_snmp_community.trim()&&(n.default_snmp_community=S.default_snmp_community.trim());const g=await Q.updateUnitProbeSettings(t,he,n);we(g),c({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await I()}catch(n){c({err:!0,text:n.message})}finally{s(!1)}}},Ct=async(a,n)=>{var g;a.stopPropagation();try{const f=await Q.probeNetworkDeviceNow(t,n);J({err:!1,text:`Sondagem imediata agendada na sonda ${((g=f.probe_machine)==null?void 0:g.hostname)||"da unidade"}.`})}catch(f){J({err:!0,text:f.message})}},kt=a=>{const n=a.metrics||{};if(a.device_type==="PRINTER"){const g=Number(a.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[a.queue_count," na fila"]}):null,f=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[n.page_count?`${Number(n.page_count).toLocaleString("pt-BR")} págs`:"",n.page_count&&Number(a.pages_today||0)>0?" · ":"",Number(a.pages_today||0)>0?`${a.pages_today} hoje`:"",g]});if(n.min_toner_pct!==null&&n.min_toner_pct!==void 0){const k=Number(n.min_toner_pct),Lt=k<=Number(a.toner_crit_pct??5)?"#C81E1E":k<=Number(a.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(Kt,{$color:Lt,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${k}%`}})}),e.jsxs("span",{className:"txt",children:[k,"%"]})]}),f]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:n.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(a.pages_today||0)>0||Number(a.queue_count||0)>0)&&f]})}return a.device_type==="SWITCH"||a.device_type==="ROUTER"||a.device_type==="ACCESS_POINT"?n.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[n.ports_up??0,"/",n.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):a.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:n.on_battery?"#C81E1E":"#166534"},children:n.on_battery?"Em bateria":"Rede elétrica"}),n.battery_pct!==null&&n.battery_pct!==void 0?` · ${n.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(n.open_ports)&&n.open_ports.length>0?`Portas ${n.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Ht,{"data-network-devices-view":"true",children:[e.jsxs(Ut,{children:[e.jsxs(be,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.total)??z.length}),e.jsxs("span",{className:"k-sub",children:[((Je=u==null?void 0:u.by_type)==null?void 0:Je.PRINTER)||0," imp · ",(((Xe=u==null?void 0:u.by_type)==null?void 0:Xe.SWITCH)||0)+(((et=u==null?void 0:u.by_type)==null?void 0:et.ROUTER)||0)," rede · ",((tt=u==null?void 0:u.by_type)==null?void 0:tt.UPS)||0," nobreak"]})]}),e.jsxs(be,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(be,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((u==null?void 0:u.warning)??0)+((u==null?void 0:u.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(u==null?void 0:u.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(be,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(be,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",o.length," unidade(s)"]})]})]}),q&&e.jsx(ie,{$err:q.err,children:q.text}),e.jsxs(Wt,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:Z,onChange:a=>je(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:v,onChange:a=>_e(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",o.length,")"]}),o.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:b,onChange:a=>R(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(ne).map(([a,n])=>e.jsx("option",{value:a,children:n.label},a))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:L,onChange:a=>E(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(w,{type:"button",onClick:I,title:"Atualizar lista",children:[e.jsx(Qe,{size:14})," Atualizar"]}),x&&e.jsxs(w,{type:"button",onClick:Ye,"data-netdev-action":"discover",children:[e.jsx(Me,{size:14})," Descobrir na LAN"]}),P&&e.jsxs(w,{type:"button",onClick:wt,"data-netdev-action":"probes",children:[e.jsx(At,{size:14})," Sondas"]}),x&&e.jsxs(w,{type:"button",$primary:!0,onClick:()=>De(),"data-netdev-action":"create",children:[e.jsx(Re,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(nt,{children:Y?e.jsx(dt,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):xe.length===0?e.jsxs(dt,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),x&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(w,{type:"button",onClick:Ye,children:[e.jsx(Me,{size:14})," Descobrir na LAN"]}),e.jsxs(w,{type:"button",$primary:!0,onClick:()=>De(),children:[e.jsx(Re,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(it,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:xe.map(a=>{const n=ne[a.device_type]||ne.OTHER,g=a.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:rt[a.health_status]||rt.UNKNOWN,f=ve[a.unit_id];return e.jsxs("tr",{onClick:()=>te(a.id),"data-netdev-row":a.id,children:[e.jsx("td",{children:e.jsxs(Gt,{$tint:n.color,children:[e.jsx("span",{className:"ico-box",children:Pt(a.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:a.name}),e.jsxs("div",{className:"meta",children:[n.short,a.vendor||a.model?` · ${[a.vendor,a.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:a.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(jt,{size:11})," ",a.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:a.ip_address||a.hostname||"Aguardando DHCP"}),a.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:a.hostname&&a.ip_address?`${a.hostname}${a.mac_address?` · ${a.mac_address}`:""}`:a.mac_address||(a.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:kt(a)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:a.latency_ms!==null&&a.latency_ms!==void 0?`${a.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:f!=null&&f.elected_machine?`Sonda: ${f.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(lt,{$bg:g.bg,$fg:g.fg,$dot:g.dot,children:[e.jsx("span",{className:"dot"}),g.label]})}),e.jsx("td",{style:{textAlign:"right"},children:x&&e.jsxs(w,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:k=>Ct(k,a.id),children:[e.jsx(Qe,{size:12})," Testar"]})})]},a.id)})})]})}),B&&e.jsx(It,{token:t,deviceId:B,currentUser:h,syncNonce:fe,onClose:()=>te(null),onEditDevice:a=>{te(null),yt(a)},onDeletedDevice:()=>{te(null),I()},onUpdatedDevice:()=>I(),onOpenUnitInMap:Ie,onOpenProbeMachine:M}),ze&&e.jsx(Be,{onClick:()=>O(!1),children:e.jsxs(qe,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:F?`Editar ativo: ${F.name}`:"Cadastrar ativo de rede"}),e.jsx(w,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>O(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("form",{onSubmit:Nt,children:[e.jsxs("div",{className:"m-body",children:[_&&e.jsx(ie,{$err:!0,children:_}),e.jsxs(Oe,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:d.unit_id,onChange:a=>N({...d,unit_id:a.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),o.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:d.sector_id,onChange:a=>N({...d,sector_id:a.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),m.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:d.device_type,onChange:a=>N({...d,device_type:a.target.value}),children:Object.entries(ne).map(([a,n])=>e.jsx("option",{value:a,children:n.label},a))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:d.name,onChange:a=>N({...d,name:a.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:d.hostname,onChange:a=>N({...d,hostname:a.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",d.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!d.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:d.ip_address,onChange:a=>N({...d,ip_address:a.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:d.check_mode,onChange:a=>N({...d,check_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:d.mac_address,onChange:a=>N({...d,mac_address:a.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:d.vendor,onChange:a=>N({...d,vendor:a.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:d.model,onChange:a=>N({...d,model:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:F?"(deixe vazio para manter atual)":"public",value:d.snmp_community,onChange:a=>N({...d,snmp_community:a.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:d.poll_interval_sec,onChange:a=>N({...d,poll_interval_sec:a.target.value})})]}),d.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:d.toner_warn_pct,onChange:a=>N({...d,toner_warn_pct:a.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:d.toner_crit_pct,onChange:a=>N({...d,toner_crit_pct:a.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:d.sync_approved_printer,onChange:a=>N({...d,sync_approved_printer:a.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(w,{type:"button",onClick:()=>O(!1),children:"Cancelar"}),e.jsx(w,{type:"submit",$primary:!0,disabled:se,children:se?"Salvando...":F?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),pe&&e.jsx(Be,{onClick:()=>X(!1),children:e.jsxs(qe,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(w,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>X(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Oe,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:H,onChange:a=>{Ne(a.target.value),Ve(a.target.value)},children:o.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:ue,onChange:a=>me(a.target.value)})]})]}),y&&e.jsx(ie,{$err:!y.elected_machine,children:y.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",y.elected_machine.hostname," (",y.elected_machine.ip_address," · v",y.elected_machine.agent_version,")",!y.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Et,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),D&&e.jsx(ie,{$err:D.err,children:D.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:A?"Carregando resultados...":`${ee.length} equipamento(s) descoberto(s)`}),e.jsxs(w,{type:"button",$primary:!0,disabled:oe||!(y!=null&&y.elected_machine),onClick:St,children:[e.jsx(Me,{size:14})," ",oe?"Varrendo LAN...":"Iniciar varredura"]})]}),ee.length>0&&e.jsx(nt,{children:e.jsxs(it,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:ee.map(a=>{const n=ne[a.suggested_type]||ne.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[a.ip_address,a.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:a.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:n.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.vendor,a.model||a.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(a.open_ports||[]).join(", ")||"—",a.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:a.already_monitored?e.jsxs(lt,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(_t,{size:11})," Monitorado"]}):e.jsxs(w,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{X(!1);const g=String(a.hostname_hint||"").trim(),f=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(g)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(g)?g:"";De({unit_id:Number(H),device_type:a.suggested_type,ip_address:a.ip_address,hostname:f,mac_address:a.mac_address||"",vendor:a.vendor||"",model:a.model||"",name:a.hostname_hint||`${n.short} ${a.vendor||a.ip_address}`.trim()})},children:[e.jsx(Re,{size:12})," Monitorar"]})})]},a.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(w,{type:"button",onClick:()=>X(!1),children:"Fechar"})})]})}),Te&&e.jsx(Be,{onClick:()=>re(!1),children:e.jsxs(qe,{onClick:a=>a.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(w,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>re(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("form",{onSubmit:$t,children:[e.jsxs("div",{className:"m-body",children:[i&&e.jsx(ie,{$err:i.err,children:i.text}),e.jsxs(Oe,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:he,onChange:a=>{Se(a.target.value),Ze(a.target.value)},children:o.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:S.probe_mode,onChange:a=>K({...S,probe_mode:a.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:S.preferred_machine_id,onChange:a=>K({...S,preferred_machine_id:a.target.value}),disabled:S.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),((C==null?void 0:C.candidates)||[]).map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",a.ip_address," · ",a.health_status,")"]},a.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:S.subnet_cidr,onChange:a=>K({...S,subnet_cidr:a.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(at=C==null?void 0:C.settings)!=null&&at.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:S.default_snmp_community,onChange:a=>K({...S,default_snmp_community:a.target.value})})]})]}),C&&e.jsx(ie,{$err:!C.elected_machine,children:C.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",C.elected_machine.hostname," (",C.elected_machine.ip_address,") · ",C.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(w,{type:"button",onClick:()=>re(!1),children:"Fechar"}),e.jsx(w,{type:"submit",$primary:!0,disabled:r,children:r?"Salvando...":"Salvar configuração"})]})]})]})})]})}const Vt=p.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:t})=>t.colors.textPrimary};
`,Yt=p.div`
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
`,Ce=p.button`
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
`,Zt=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ge=p.div`
  padding: 15px 18px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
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
`,Jt=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,pt=p.div`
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
`,ut=p.div`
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
`,He=p.button`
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
`,mt=p.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;
`,ht=p.button`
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
`,Xt=p.div`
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
  }
`,Ue=p.button`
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
`,xt=p.div`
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
`,bt=p.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,gt=p.div`
  width: 100%;
  overflow-x: auto;
`,ft=p.table`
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
`,ke=p.span`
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
`,ea=p.button`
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
`,ta=p.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,Le=p.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({$danger:t,$accent:o,theme:h})=>t?h.colors.status.CRITICAL:o?h.colors.brandPrimary:h.colors.textSecondary};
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
`,Ae=p.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,aa=p.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,ra=p.div`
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
`,We={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},sa={hostname:"Hostname",ram_total_mb:"Memória RAM (MB)",ram_total_gb:"Memória RAM (GB)",disk_total_gb:"Disco total (GB)",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"};function vt(t){let o=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function Ge(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function na({token:t,units:o=[],allMachines:h=[],networkDevices:fe=[],networkSyncNonce:V=0,latestDiscoveryEvent:Ie=null,currentUser:M,latestAgentVersion:z="2.10.0-native-exe",onOpenMachineInMap:T,onOpenUnitInMap:u,onUpdateLocation:Ee,onRevokeMachine:ve,onRefreshFleet:le}){const[Y,de]=l.useState("EQUIPMENT"),[Z,je]=l.useState(""),[v,_e]=l.useState("ALL"),[b,R]=l.useState("ALL"),[L,E]=l.useState("ALL"),[B,te]=l.useState("ALL"),[q,J]=l.useState("ALL"),[ze,O]=l.useState(""),[F,ce]=l.useState([]),[d,N]=l.useState(!1),[se,ye]=l.useState(""),[_,$]=l.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[pe,X]=l.useState(null),H=(M==null?void 0:M.role)==="ADMIN_N2",Ne=H||(M==null?void 0:M.role)==="TECH_N1",ue=async()=>{if(t){N(!0);try{const r=await Q.getInventoryChanges(t,{limit:150});ce(r.changes||[])}catch{ce([])}finally{N(!1)}}};l.useEffect(()=>{ue()},[t]);const me=l.useMemo(()=>{const r=new Map;for(const s of o){const i=st(s),c=r.get(i)||{key:i,label:Ot(i),count:0};c.count+=1,r.set(i,c)}return[...r.values()].sort((s,i)=>s.key===ot?1:i.key===ot?-1:s.label.localeCompare(i.label,"pt-BR"))},[o]),A=l.useMemo(()=>v==="ALL"?o:o.filter(r=>st(r)===v),[o,v]),U=l.useMemo(()=>new Set(A.map(r=>Number(r.id))),[A]),oe=l.useMemo(()=>{const r=new Map;for(const s of A)r.set(Number(s.id),{id:Number(s.id),name:j(s.name),code:s.code||"",neighborhood:zt(s),total:0,normal:0,warning:0,critical:0,offline:0});for(const s of h){const i=Number(s.unit_id);if(v!=="ALL"&&!U.has(i))continue;r.has(i)||r.set(i,{id:i,name:j(s.unit_name||`Unidade #${i}`),code:"",neighborhood:j(s.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const c=r.get(i);c.total+=1,s.health_status==="CRITICAL"?c.critical+=1:s.health_status==="WARNING"?c.warning+=1:s.health_status==="OFFLINE"?c.offline+=1:c.normal+=1}return Array.from(r.values()).sort((s,i)=>i.total-s.total||s.name.localeCompare(i.name))},[A,h,v,U]),W=l.useMemo(()=>{const r=new Map,s=b==="ALL"?A:A.filter(i=>Number(i.id)===Number(b));for(const i of s)for(const c of i.sectors||[])r.set(Number(c.id),{id:Number(c.id),unitId:Number(i.id),unitName:j(i.name),name:j(c.name),code:c.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const i of h){if(v!=="ALL"&&!U.has(Number(i.unit_id))||b!=="ALL"&&Number(i.unit_id)!==Number(b))continue;const c=Number(i.sector_id);r.has(c)||r.set(c,{id:c,unitId:Number(i.unit_id),unitName:j(i.unit_name||""),name:j(i.sector_name||`Setor #${c}`),code:i.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const x=r.get(c);x.total+=1,i.health_status==="CRITICAL"?x.critical+=1:i.health_status==="WARNING"?x.warning+=1:i.health_status==="OFFLINE"?x.offline+=1:x.normal+=1}return Array.from(r.values()).sort((i,c)=>c.total-i.total||i.name.localeCompare(c.name))},[A,h,b,v,U]),ee=Math.max(1,...oe.map(r=>r.total)),ae=Math.max(1,...W.map(r=>r.total)),y=l.useMemo(()=>{let r=0,s=0,i=0,c=0;for(const x of h)x.health_status==="OFFLINE"?i+=1:(r+=1,(x.health_status==="WARNING"||x.health_status==="CRITICAL")&&(s+=1)),x.agent_version&&$e(x.agent_version,z)&&(c+=1);return{total:h.length,online:r,attention:s,offline:i,outdated:c}},[h,z]),Fe=l.useMemo(()=>{if(b==="ALL")return A.flatMap(s=>(s.sectors||[]).map(i=>({...i,unitName:j(s.name)})));const r=A.find(s=>Number(s.id)===Number(b));return((r==null?void 0:r.sectors)||[]).map(s=>({...s,unitName:j(r.name)}))},[A,b]),D=l.useMemo(()=>{const r=Z.trim().toLowerCase();return h.filter(s=>{if(v!=="ALL"&&!U.has(Number(s.unit_id))||b!=="ALL"&&Number(s.unit_id)!==Number(b)||L!=="ALL"&&Number(s.sector_id)!==Number(L))return!1;if(B==="REVOKED"){if(!Number(s.is_revoked))return!1}else if(B!=="ALL"&&s.health_status!==B)return!1;if(q==="OUTDATED"){if(!$e(s.agent_version,z))return!1}else if(q==="CURRENT"&&$e(s.agent_version,z))return!1;return!(r&&![s.hostname,s.ip_address,s.mac_address,s.serial_number,s.cpu_model,s.model,s.hardware_model,s.os_version,s.unit_name,s.unit_neighborhood,s.sector_name,s.sector_code].map(c=>j(String(c||"")).toLowerCase()).join(" ").includes(r))})},[h,v,U,b,L,B,q,Z,z]),G=l.useMemo(()=>{const r=se.trim().toLowerCase();return r?F.filter(s=>[s.hostname,s.unit_name,s.sector_name,s.field_name,s.old_value,s.new_value].map(i=>j(String(i||"")).toLowerCase()).join(" ").includes(r)):F},[F,se]),Te=v!=="ALL"||b!=="ALL"||L!=="ALL"||B!=="ALL"||q!=="ALL"||Z.trim().length>0,re=b!=="ALL"?o.find(r=>Number(r.id)===Number(b)):null;function he(r,s){var i;s&&((i=navigator.clipboard)==null||i.writeText(String(s)).catch(()=>{}),O(r),setTimeout(()=>O(c=>c===r?"":c),1400))}function Se(){const r=["Hostname","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],s=D.map(m=>{var xe;return[m.hostname,j(m.unit_name||""),j(m.sector_name||""),m.sector_code||"",((xe=We[m.health_status])==null?void 0:xe.label)||m.health_status,Number(m.is_revoked)?"Sim":"Nao",m.ip_address||"",m.mac_address||"",m.os_version||"",m.model||m.hardware_model||"",m.serial_number||"",m.cpu_model||"",m.ram_total_mb?Math.round(Number(m.ram_total_mb)/1024):m.ram_total_gb||"",m.disk_total_gb||"",Number(m.cpu_usage_pct||0).toFixed(1),Number(m.ram_usage_pct||0).toFixed(1),Number(m.disk_usage_pct||0).toFixed(1),m.agent_version||"",Ge(m.last_seen_at)]}),i=[r.map(vt).join(";"),...s.map(m=>m.map(vt).join(";"))],c=new Blob([`\uFEFF${i.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(c),P=document.createElement("a");P.href=x;const I=new Date().toISOString().slice(0,10);P.download=`pulso-rmm-inventario-${I}.csv`,document.body.appendChild(P),P.click(),P.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function C(r){var s;$({open:!0,machine:r,unitId:String(r.unit_id||((s=o[0])==null?void 0:s.id)||""),sectorId:String(r.sector_id||""),busy:!1,error:""})}async function we(){if(!_.machine||!_.unitId||!_.sectorId){$(r=>({...r,error:"Selecione a unidade e o setor de destino."}));return}$(r=>({...r,busy:!0,error:""}));try{await Ee(_.machine.id,{unitId:Number(_.unitId),sectorId:Number(_.sectorId)}),$({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(r){$(s=>({...s,busy:!1,error:r.message||"Não foi possível mover a estação."}))}}async function S(r){if(ve){X(r.id);try{await ve(r.id,!Number(r.is_revoked))}finally{X(null)}}}const K=o.find(r=>Number(r.id)===Number(_.unitId));return e.jsxs(Vt,{children:[e.jsxs(Yt,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Ce,{type:"button",onClick:()=>{le==null||le(),ue()},title:"Sincronizar inventário e histórico agora",children:[e.jsx(Qe,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(Ce,{type:"button",$primary:!0,onClick:Se,disabled:D.length===0,title:"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Ft,{size:14}),e.jsxs("span",{children:["Exportar CSV (",D.length,")"]})]})]})]}),e.jsx(Xt,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(Ue,{type:"button","data-inventory-tab":"EQUIPMENT",$active:Y==="EQUIPMENT",onClick:()=>de("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:D.length})]}),e.jsxs(Ue,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:Y==="NETWORK_DEVICES",onClick:()=>de("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:fe.length})]}),e.jsxs(Ue,{type:"button","data-inventory-tab":"CHANGES",$active:Y==="CHANGES",onClick:()=>de("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),e.jsx("span",{className:"t-badge",children:F.length})]})]})}),Y!=="NETWORK_DEVICES"&&e.jsxs(e.Fragment,{children:[e.jsxs(Zt,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(ge,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:y.total}),e.jsxs("span",{className:"k-sub",children:[o.length," ",o.length===1?"unidade":"unidades"]})]}),e.jsxs(ge,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:y.online}),e.jsx("span",{className:"k-sub",children:y.total?`${Math.round(y.online/y.total*100)}% da frota`:"—"})]}),e.jsxs(ge,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:y.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(ge,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:y.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(ge,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:y.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",z.split("-")[0]]})]})]}),e.jsxs(Jt,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(pt,{children:[e.jsxs(ut,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Tt,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[b!=="ALL"&&e.jsx(He,{type:"button",onClick:()=>{R("ALL"),E("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[oe.length," unidades"]})]})]}),e.jsx(mt,{children:oe.map(r=>{const s=String(r.id)===String(b),i=y.total>0?Math.round(r.total/y.total*100):0,c=r.normal+r.warning+r.critical;return e.jsxs(ht,{type:"button",$active:s,onClick:()=>{s?(R("ALL"),E("ALL")):(R(String(r.id)),E("ALL"))},title:`Clique para filtrar estações de ${r.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:r.name}),(r.neighborhood||r.code)&&e.jsxs("span",{className:"qr-sub",children:[r.neighborhood||r.code,r.neighborhood&&r.code?` · ${r.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[r.total," ",r.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[i,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${r.normal/ee*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${r.warning/ee*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${r.critical/ee*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${r.offline/ee*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:r.total===0?"Sem estações":`${c} on · ${r.offline} off`})]})]},r.id)})})]}),e.jsxs(pt,{children:[e.jsxs(ut,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Dt,{size:14}),e.jsx("span",{children:re?`Setores — ${j(re.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[L!=="ALL"&&e.jsx(He,{type:"button",onClick:()=>E("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[W.length," setores"]})]})]}),e.jsx(mt,{children:W.length===0?e.jsx(Ae,{children:"Nenhum setor cadastrado nesta unidade."}):W.map(r=>{const s=String(r.id)===String(L),i=r.normal+r.warning+r.critical;return e.jsxs(ht,{type:"button",$active:s,onClick:()=>{s?E("ALL"):(R(String(r.unitId)),E(String(r.id)))},title:`Clique para filtrar estações do setor ${r.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:r.name}),e.jsxs("span",{className:"qr-sub",children:[r.code,b==="ALL"&&r.unitName?` · ${r.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[r.total," ",r.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${r.normal/ae*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${r.warning/ae*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${r.critical/ae*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${r.offline/ae*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:r.total===0?"Vazio":`${i} on · ${r.offline} off`})]})]},r.id)})})]})]})]}),Y==="NETWORK_DEVICES"?e.jsx(Qt,{token:t,units:o,currentUser:M,networkSyncNonce:V,latestDiscoveryEvent:Ie,onOpenUnitInMap:u,onOpenMachineInMap:r=>{const s=h.find(i=>Number(i.id)===Number(r));s&&T&&T(s)}}):Y==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(xt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, IP, MAC, serial, modelo ou CPU...",value:Z,onChange:r=>je(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:v,onChange:r=>{_e(r.target.value),R("ALL"),E("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",me.length,")"]}),me.map(r=>e.jsxs("option",{value:r.key,children:[r.label," (",r.count,")"]},r.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:b,onChange:r=>{R(r.target.value),E("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),A.map(r=>e.jsx("option",{value:String(r.id),children:j(r.name)},r.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:L,onChange:r=>E(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Fe.map(r=>e.jsxs("option",{value:String(r.id),children:[j(r.name),b==="ALL"?` (${r.unitName})`:""]},r.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:B,onChange:r=>te(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"NORMAL",children:"Online"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"REVOKED",children:"Revogados"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:q,onChange:r=>J(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),Te&&e.jsx(He,{type:"button",onClick:()=>{je(""),_e("ALL"),R("ALL"),E("ALL"),te("ALL"),J("ALL")},children:"Limpar filtros"})]}),e.jsx(bt,{children:e.jsx(gt,{children:D.length===0?e.jsx(Ae,{children:"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(ft,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:D.map(r=>{const s=We[r.health_status]||We.OFFLINE,i=r.agent_version&&$e(r.agent_version,z),c=!!Number(r.is_revoked),x=`ip-${r.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>T==null?void 0:T(r),title:"Abrir esta estação no mapa",children:[e.jsx("span",{children:r.hostname}),c&&e.jsx(ke,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:r.os_version||"",children:r.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:j(r.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[j(r.sector_name||"—"),r.sector_code?` · ${r.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(ke,{$bg:s.bg,$color:s.color,children:[e.jsx("i",{}),s.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(r.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(r.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(r.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(ea,{type:"button",onClick:()=>he(x,r.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:r.ip_address||"—"}),ze===x?e.jsx(_t,{size:12}):e.jsx(Mt,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:r.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const P=r.ram_total_mb?Math.round(Number(r.ram_total_mb)/1024):r.ram_total_gb||null,I=r.model||r.hardware_model||r.cpu_model||"—",m=[P?`${P}GB RAM`:null,r.disk_total_gb?`${r.disk_total_gb}GB${r.disk_type&&r.disk_type!=="UNKNOWN"?` ${r.disk_type}`:""}`:null,r.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${I}${r.cpu_model&&I!==r.cpu_model?` · ${r.cpu_model}`:""}`,children:I}),e.jsx("div",{className:"sub-line mono",title:m,children:m||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(ke,{$bg:i?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:i?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(r.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Ge(r.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(ta,{children:[e.jsxs(Le,{type:"button",$accent:!0,onClick:()=>T==null?void 0:T(r),title:"Focar estação no mapa",children:[e.jsx(jt,{size:12}),e.jsx("span",{children:"Mapa"})]}),Ne&&e.jsxs(Le,{type:"button",onClick:()=>C(r),title:"Mover estação de unidade ou setor",children:[e.jsx(Rt,{size:12}),e.jsx("span",{children:"Mover"})]}),H&&e.jsxs(Le,{type:"button",$danger:!c,$accent:c,disabled:pe===r.id,onClick:()=>S(r),title:c?"Reativar comunicação do agente":"Revogar credencial do agente",children:[c?e.jsx(Bt,{size:12}):e.jsx(qt,{size:12}),e.jsx("span",{children:c?"Reativar":"Revogar"})]})]})})]},r.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(xt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:se,onChange:r=>ye(r.target.value)})]})}),e.jsx(bt,{children:e.jsx(gt,{children:d?e.jsx(Ae,{children:"Carregando histórico de alterações de hardware..."}):G.length===0?e.jsx(Ae,{children:"Nenhuma troca de componente ou alteração de hardware registrada até o momento."}):e.jsxs(ft,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Campo alterado"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:G.map(r=>e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Ge(r.changed_at)}),e.jsx("td",{style:{fontWeight:700},children:r.hostname||`PC #${r.machine_id}`}),e.jsxs("td",{children:[j(r.unit_name||"—"),r.sector_name?` · ${j(r.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(ke,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:sa[r.field_name]||r.field_name})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:r.old_value||"—"})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:r.new_value||"—"})]})]},r.id))})]})})})]}),_.open&&_.machine&&e.jsx(aa,{onClick:()=>!_.busy&&$({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(ra,{onClick:r=>r.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",_.machine.hostname]}),e.jsx(Le,{type:"button",onClick:()=>$({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Pe,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:_.unitId,onChange:r=>{const s=r.target.value,i=o.find(c=>Number(c.id)===Number(s));$(c=>{var x,P;return{...c,unitId:s,sectorId:String(((P=(x=i==null?void 0:i.sectors)==null?void 0:x[0])==null?void 0:P.id)||"")}})},children:o.map(r=>e.jsx("option",{value:String(r.id),children:j(r.name)},r.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:_.sectorId,onChange:r=>$(s=>({...s,sectorId:r.target.value})),children:((K==null?void 0:K.sectors)||[]).map(r=>e.jsxs("option",{value:String(r.id),children:[j(r.name)," (",r.code,")"]},r.id))})]}),_.error&&e.jsx("div",{className:"m-err",children:_.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ce,{type:"button",disabled:_.busy,onClick:()=>$({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ce,{type:"button",$primary:!0,disabled:_.busy,onClick:we,children:_.busy?"Movendo...":"Salvar localização"})]})]})})]})}export{na as InventoryView};
