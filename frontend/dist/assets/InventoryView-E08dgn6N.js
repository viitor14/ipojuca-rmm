import{r as l,z as Q,j as e,A as Ke,B as ne,C as Qe,E as De,G as At,H as Re,J as at,K as Pt,L as vt,N as It,O as Pe,k as Et,P as _t,e as p,Q as st,T as ot,U as zt,f,V as $e,X as Ft,Y as Tt,Z as Mt,_ as Dt,$ as Rt,a0 as Bt,a1 as qt,a2 as Ot}from"./index-BeuzfyDD.js";const Ut=p.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Wt=p.section`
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
`,Ht=p.div`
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
`,S=p.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$primary:t,theme:n})=>t?n.colors.brandPrimary:n.colors.borderStrong};
  background: ${({$primary:t,theme:n})=>t?n.colors.brandPrimary:n.colors.bgSurface};
  color: ${({$primary:t,theme:n})=>t?"#FFFFFF":n.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:n})=>t?n.colors.brandPrimaryHover:n.colors.bgSurfaceHover};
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
`,ct={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function Qt({token:t,units:n=[],currentUser:h,networkSyncNonce:fe=0,latestDiscoveryEvent:V=null,onOpenUnitInMap:Ie,onOpenMachineInMap:D}){var Xe,Ze,et,tt,rt;const[z,T]=l.useState([]),[u,Ee]=l.useState(null),[je,le]=l.useState({}),[Y,de]=l.useState(!0),[J,ve]=l.useState(""),[g,_e]=l.useState("ALL"),[b,R]=l.useState("ALL"),[L,E]=l.useState("ALL"),[B,te]=l.useState(null),[q,X]=l.useState(null),[ze,O]=l.useState(!1),[F,ce]=l.useState(null),[c,_]=l.useState(ct),[se,ye]=l.useState(!1),[j,w]=l.useState(""),[pe,Z]=l.useState(!1),[U,Ne]=l.useState(""),[ue,xe]=l.useState(""),[A,W]=l.useState(!1),[oe,H]=l.useState(!1),[ee,re]=l.useState([]),[v,Fe]=l.useState(null),[M,G]=l.useState(null),[Te,ae]=l.useState(!1),[he,Se]=l.useState(""),[$,we]=l.useState(null),[y,K]=l.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[a,s]=l.useState(!1),[i,d]=l.useState(null),m=(h==null?void 0:h.role)==="TECH_N1"||(h==null?void 0:h.role)==="ADMIN_N2",P=(h==null?void 0:h.role)==="ADMIN_N2",I=l.useCallback(async()=>{if(t)try{const r=await Q.getNetworkDevices(t);T(r.devices||[]),Ee(r.summary||null),le(r.unit_probes||{})}catch(r){X({err:!0,text:r.message||"Erro ao carregar ativos de rede."})}finally{de(!1)}},[t]);l.useEffect(()=>{I()},[I,fe]),l.useEffect(()=>{!V||!pe||Number(V.unit_id)===Number(U)&&(re(V.discovered||[]),H(!1),G({err:!1,text:`Varredura concluída pela sonda ${V.probe_hostname}: ${(V.discovered||[]).length} ativo(s) encontrado(s).`}))},[V,pe,U]);const x=l.useMemo(()=>{const r=n.find(o=>Number(o.id)===Number(c.unit_id));return(r==null?void 0:r.sectors)||[]},[n,c.unit_id]),me=l.useMemo(()=>{const r=J.trim().toLowerCase();return z.filter(o=>{if(g!=="ALL"&&Number(o.unit_id)!==Number(g)||b!=="ALL"&&o.device_type!==b)return!1;if(L!=="ALL"){if(L==="ATTENTION"){if(o.health_status!=="WARNING"&&o.health_status!=="CRITICAL")return!1}else if(o.health_status!==L)return!1}return r?String(o.name||"").toLowerCase().includes(r)||String(o.ip_address||"").toLowerCase().includes(r)||String(o.vendor||"").toLowerCase().includes(r)||String(o.model||"").toLowerCase().includes(r)||String(o.unit_name||"").toLowerCase().includes(r)||String(o.sector_name||"").toLowerCase().includes(r):!0})},[z,J,g,b,L]),Me=(r=null)=>{var N;const o=(r==null?void 0:r.unit_id)||(g!=="ALL"?Number(g):((N=n[0])==null?void 0:N.id)||"");ce(null),w(""),_({...ct,unit_id:String(o),sector_id:"",name:(r==null?void 0:r.name)||"",device_type:(r==null?void 0:r.device_type)||"PRINTER",ip_address:(r==null?void 0:r.ip_address)||"",vendor:(r==null?void 0:r.vendor)||"",model:(r==null?void 0:r.model)||"",mac_address:(r==null?void 0:r.mac_address)||"",snmp_community:"public"}),O(!0)},yt=r=>{ce(r),w(""),_({unit_id:String(r.unit_id),sector_id:r.sector_id?String(r.sector_id):"",name:r.name||"",device_type:r.device_type||"PRINTER",ip_address:r.ip_address||"",vendor:r.vendor||"",model:r.model||"",mac_address:r.mac_address||"",check_mode:r.check_mode||"AUTO",snmp_enabled:!!r.snmp_enabled,snmp_version:r.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(r.poll_interval_sec||60),toner_warn_pct:Number(r.toner_warn_pct??15),toner_crit_pct:Number(r.toner_crit_pct??5),sync_approved_printer:!!r.sync_approved_printer}),O(!0)},Nt=async r=>{r.preventDefault(),ye(!0),w("");try{const o={unit_id:Number(c.unit_id),sector_id:c.sector_id?Number(c.sector_id):null,name:c.name.trim(),device_type:c.device_type,ip_address:c.ip_address.trim(),vendor:c.vendor.trim()||null,model:c.model.trim()||null,mac_address:c.mac_address.trim()||null,check_mode:c.check_mode,snmp_enabled:c.snmp_enabled,snmp_version:c.snmp_version,poll_interval_sec:Number(c.poll_interval_sec||60),toner_warn_pct:Number(c.toner_warn_pct||15),toner_crit_pct:Number(c.toner_crit_pct||5),sync_approved_printer:c.sync_approved_printer};c.snmp_community.trim()&&(o.snmp_community=c.snmp_community.trim()),F?(await Q.updateNetworkDevice(t,F.id,o),X({err:!1,text:`Ativo "${o.name}" atualizado com sucesso.`})):(await Q.createNetworkDevice(t,o),X({err:!1,text:`Ativo "${o.name}" cadastrado e agendado para 1ª sondagem imediata.`})),O(!1),await I()}catch(o){w(o.message||"Falha ao salvar ativo de rede.")}finally{ye(!1)}},Ve=l.useCallback(async r=>{if(r){W(!0);try{const o=await Q.getDiscoveredNetworkDevices(t,r);re(o.discovered||[]),Fe(o.probe||null)}catch(o){G({err:!0,text:o.message})}finally{W(!1)}}},[t]),Ye=()=>{var o;const r=String(g!=="ALL"?g:((o=n[0])==null?void 0:o.id)||"");Ne(r),xe(""),G(null),H(!1),Z(!0),r&&Ve(r)},St=async()=>{var r;if(U){H(!0),G(null);try{const o=await Q.triggerUnitNetworkDiscovery(t,U,{subnet_cidr:ue.trim()||null});G({err:!1,text:`Descoberta enviada para a sonda ${((r=o.probe_machine)==null?void 0:r.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(o){H(!1),G({err:!0,text:o.message})}}},Je=l.useCallback(async r=>{var o,N,C;if(r){d(null);try{const k=await Q.getUnitProbeSettings(t,r);we(k),K({probe_mode:((o=k.settings)==null?void 0:o.probe_mode)||"AUTO",preferred_machine_id:(N=k.settings)!=null&&N.preferred_machine_id?String(k.settings.preferred_machine_id):"",subnet_cidr:((C=k.settings)==null?void 0:C.subnet_cidr)||"",default_snmp_community:""})}catch(k){d({err:!0,text:k.message})}}},[t]),wt=()=>{var o;const r=String(g!=="ALL"?g:((o=n[0])==null?void 0:o.id)||"");Se(r),ae(!0),r&&Je(r)},$t=async r=>{if(r.preventDefault(),!!he){s(!0),d(null);try{const o={probe_mode:y.probe_mode,preferred_machine_id:y.preferred_machine_id?Number(y.preferred_machine_id):null,subnet_cidr:y.subnet_cidr.trim()||null};y.default_snmp_community.trim()&&(o.default_snmp_community=y.default_snmp_community.trim());const N=await Q.updateUnitProbeSettings(t,he,o);we(N),d({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await I()}catch(o){d({err:!0,text:o.message})}finally{s(!1)}}},Ct=async(r,o)=>{var N;r.stopPropagation();try{const C=await Q.probeNetworkDeviceNow(t,o);X({err:!1,text:`Sondagem imediata agendada na sonda ${((N=C.probe_machine)==null?void 0:N.hostname)||"da unidade"}.`})}catch(C){X({err:!0,text:C.message})}},kt=r=>{const o=r.metrics||{};if(r.device_type==="PRINTER"){const N=Number(r.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[r.queue_count," na fila"]}):null,C=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[o.page_count?`${Number(o.page_count).toLocaleString("pt-BR")} págs`:"",o.page_count&&Number(r.pages_today||0)>0?" · ":"",Number(r.pages_today||0)>0?`${r.pages_today} hoje`:"",N]});if(o.min_toner_pct!==null&&o.min_toner_pct!==void 0){const k=Number(o.min_toner_pct),Lt=k<=Number(r.toner_crit_pct??5)?"#C81E1E":k<=Number(r.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(Kt,{$color:Lt,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${k}%`}})}),e.jsxs("span",{className:"txt",children:[k,"%"]})]}),C]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:o.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(r.pages_today||0)>0||Number(r.queue_count||0)>0)&&C]})}return r.device_type==="SWITCH"||r.device_type==="ROUTER"||r.device_type==="ACCESS_POINT"?o.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[o.ports_up??0,"/",o.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):r.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:o.on_battery?"#C81E1E":"#166534"},children:o.on_battery?"Em bateria":"Rede elétrica"}),o.battery_pct!==null&&o.battery_pct!==void 0?` · ${o.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(o.open_ports)&&o.open_ports.length>0?`Portas ${o.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Ut,{"data-network-devices-view":"true",children:[e.jsxs(Wt,{children:[e.jsxs(be,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.total)??z.length}),e.jsxs("span",{className:"k-sub",children:[((Xe=u==null?void 0:u.by_type)==null?void 0:Xe.PRINTER)||0," imp · ",(((Ze=u==null?void 0:u.by_type)==null?void 0:Ze.SWITCH)||0)+(((et=u==null?void 0:u.by_type)==null?void 0:et.ROUTER)||0)," rede · ",((tt=u==null?void 0:u.by_type)==null?void 0:tt.UPS)||0," nobreak"]})]}),e.jsxs(be,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(be,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((u==null?void 0:u.warning)??0)+((u==null?void 0:u.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(u==null?void 0:u.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(be,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(be,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",n.length," unidade(s)"]})]})]}),q&&e.jsx(ie,{$err:q.err,children:q.text}),e.jsxs(Ht,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, modelo ou unidade",placeholder:"Buscar nome, IP, fabricante, modelo ou setor...",value:J,onChange:r=>ve(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:g,onChange:r=>_e(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",n.length,")"]}),n.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:b,onChange:r=>R(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(ne).map(([r,o])=>e.jsx("option",{value:r,children:o.label},r))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:L,onChange:r=>E(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(S,{type:"button",onClick:I,title:"Atualizar lista",children:[e.jsx(Qe,{size:14})," Atualizar"]}),m&&e.jsxs(S,{type:"button",onClick:Ye,"data-netdev-action":"discover",children:[e.jsx(De,{size:14})," Descobrir na LAN"]}),P&&e.jsxs(S,{type:"button",onClick:wt,"data-netdev-action":"probes",children:[e.jsx(At,{size:14})," Sondas"]}),m&&e.jsxs(S,{type:"button",$primary:!0,onClick:()=>Me(),"data-netdev-action":"create",children:[e.jsx(Re,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(nt,{children:Y?e.jsx(dt,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):me.length===0?e.jsxs(dt,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre manualmente pelo IP privado."]}),m&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(S,{type:"button",onClick:Ye,children:[e.jsx(De,{size:14})," Descobrir na LAN"]}),e.jsxs(S,{type:"button",$primary:!0,onClick:()=>Me(),children:[e.jsx(Re,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(it,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"IP / MAC"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:me.map(r=>{const o=ne[r.device_type]||ne.OTHER,N=r.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:at[r.health_status]||at.UNKNOWN,C=je[r.unit_id];return e.jsxs("tr",{onClick:()=>te(r.id),"data-netdev-row":r.id,children:[e.jsx("td",{children:e.jsxs(Gt,{$tint:o.color,children:[e.jsx("span",{className:"ico-box",children:Pt(r.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:r.name}),e.jsxs("div",{className:"meta",children:[o.short,r.vendor||r.model?` · ${[r.vendor,r.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:r.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:r.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(vt,{size:11})," ",r.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:700},children:r.ip_address}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:r.mac_address||"—"})]}),e.jsx("td",{children:kt(r)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:r.latency_ms!==null&&r.latency_ms!==void 0?`${r.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:C!=null&&C.elected_machine?`Sonda: ${C.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(lt,{$bg:N.bg,$fg:N.fg,$dot:N.dot,children:[e.jsx("span",{className:"dot"}),N.label]})}),e.jsx("td",{style:{textAlign:"right"},children:m&&e.jsxs(S,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:k=>Ct(k,r.id),children:[e.jsx(Qe,{size:12})," Testar"]})})]},r.id)})})]})}),B&&e.jsx(It,{token:t,deviceId:B,currentUser:h,syncNonce:fe,onClose:()=>te(null),onEditDevice:r=>{te(null),yt(r)},onDeletedDevice:()=>{te(null),I()},onUpdatedDevice:()=>I(),onOpenUnitInMap:Ie,onOpenProbeMachine:D}),ze&&e.jsx(Be,{onClick:()=>O(!1),children:e.jsxs(qe,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:F?`Editar ativo: ${F.name}`:"Cadastrar ativo de rede"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>O(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("form",{onSubmit:Nt,children:[e.jsxs("div",{className:"m-body",children:[j&&e.jsx(ie,{$err:!0,children:j}),e.jsxs(Oe,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:c.unit_id,onChange:r=>_({...c,unit_id:r.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),n.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:c.sector_id,onChange:r=>_({...c,sector_id:r.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),x.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:c.device_type,onChange:r=>_({...c,device_type:r.target.value}),children:Object.entries(ne).map(([r,o])=>e.jsx("option",{value:r,children:o.label},r))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:c.name,onChange:r=>_({...c,name:r.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado (RFC 1918) *",e.jsx("input",{required:!0,placeholder:"Ex.: 10.200.33.50",value:c.ip_address,onChange:r=>_({...c,ip_address:r.target.value})})]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:c.check_mode,onChange:r=>_({...c,check_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:c.vendor,onChange:r=>_({...c,vendor:r.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:c.model,onChange:r=>_({...c,model:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:F?"(deixe vazio para manter atual)":"public",value:c.snmp_community,onChange:r=>_({...c,snmp_community:r.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:c.poll_interval_sec,onChange:r=>_({...c,poll_interval_sec:r.target.value})})]}),c.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:c.toner_warn_pct,onChange:r=>_({...c,toner_warn_pct:r.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:c.toner_crit_pct,onChange:r=>_({...c,toner_crit_pct:r.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:c.sync_approved_printer,onChange:r=>_({...c,sync_approved_printer:r.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(S,{type:"button",onClick:()=>O(!1),children:"Cancelar"}),e.jsx(S,{type:"submit",$primary:!0,disabled:se,children:se?"Salvando...":F?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),pe&&e.jsx(Be,{onClick:()=>Z(!1),children:e.jsxs(qe,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Z(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Oe,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:U,onChange:r=>{Ne(r.target.value),Ve(r.target.value)},children:n.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:ue,onChange:r=>xe(r.target.value)})]})]}),v&&e.jsx(ie,{$err:!v.elected_machine,children:v.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",v.elected_machine.hostname," (",v.elected_machine.ip_address," · v",v.elected_machine.agent_version,")",!v.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Et,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),M&&e.jsx(ie,{$err:M.err,children:M.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:A?"Carregando resultados...":`${ee.length} equipamento(s) descoberto(s)`}),e.jsxs(S,{type:"button",$primary:!0,disabled:oe||!(v!=null&&v.elected_machine),onClick:St,children:[e.jsx(De,{size:14})," ",oe?"Varrendo LAN...":"Iniciar varredura"]})]}),ee.length>0&&e.jsx(nt,{children:e.jsxs(it,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:ee.map(r=>{const o=ne[r.suggested_type]||ne.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[r.ip_address,r.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:r.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:o.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[r.vendor,r.model||r.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(r.open_ports||[]).join(", ")||"—",r.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:r.already_monitored?e.jsxs(lt,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(_t,{size:11})," Monitorado"]}):e.jsxs(S,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{Z(!1),Me({unit_id:Number(U),device_type:r.suggested_type,ip_address:r.ip_address,mac_address:r.mac_address||"",vendor:r.vendor||"",model:r.model||"",name:r.hostname_hint||`${o.short} ${r.vendor||r.ip_address}`.trim()})},children:[e.jsx(Re,{size:12})," Monitorar"]})})]},r.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(S,{type:"button",onClick:()=>Z(!1),children:"Fechar"})})]})}),Te&&e.jsx(Be,{onClick:()=>ae(!1),children:e.jsxs(qe,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>ae(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("form",{onSubmit:$t,children:[e.jsxs("div",{className:"m-body",children:[i&&e.jsx(ie,{$err:i.err,children:i.text}),e.jsxs(Oe,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:he,onChange:r=>{Se(r.target.value),Je(r.target.value)},children:n.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:y.probe_mode,onChange:r=>K({...y,probe_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:y.preferred_machine_id,onChange:r=>K({...y,preferred_machine_id:r.target.value}),disabled:y.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),(($==null?void 0:$.candidates)||[]).map(r=>e.jsxs("option",{value:r.id,children:[r.hostname," (",r.ip_address," · ",r.health_status,")"]},r.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:y.subnet_cidr,onChange:r=>K({...y,subnet_cidr:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(rt=$==null?void 0:$.settings)!=null&&rt.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:y.default_snmp_community,onChange:r=>K({...y,default_snmp_community:r.target.value})})]})]}),$&&e.jsx(ie,{$err:!$.elected_machine,children:$.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",$.elected_machine.hostname," (",$.elected_machine.ip_address,") · ",$.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(S,{type:"button",onClick:()=>ae(!1),children:"Fechar"}),e.jsx(S,{type:"submit",$primary:!0,disabled:a,children:a?"Salvando...":"Salvar configuração"})]})]})]})})]})}const Vt=p.div`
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
    ${({$primary:t,theme:n})=>t?n.colors.brandPrimary:n.colors.borderStrong};
  background: ${({$primary:t,theme:n})=>t?n.colors.brandPrimary:n.colors.bgSurface};
  color: ${({$primary:t,theme:n})=>t?"#FFFFFF":n.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:n})=>t?n.colors.brandPrimaryHover:n.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Jt=p.section`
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
`,Xt=p.section`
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
`,Ue=p.button`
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
`,xt=p.div`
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
    background: ${({$active:t,theme:n})=>t?n.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$active:t,theme:n})=>t?"#E7F2EC":n.colors.bgSurfaceSubtle};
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
`,Zt=p.div`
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
`,We=p.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:n})=>t?n.colors.textPrimary:n.colors.textSecondary};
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
    background: ${({$active:t,theme:n})=>t?n.colors.brandPrimary:"transparent"};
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
    color: ${({$active:t,theme:n})=>t?n.colors.brandPrimary:n.colors.textSecondary};
  }
`,mt=p.div`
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
`,er=p.button`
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
`,tr=p.div`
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
  color: ${({$danger:t,$accent:n,theme:h})=>t?h.colors.status.CRITICAL:n?h.colors.brandPrimary:h.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:t,theme:n})=>t?"rgba(200, 30, 30, 0.08)":n.colors.bgSurfaceHover};
    border-color: ${({$danger:t,theme:n})=>t?"rgba(200, 30, 30, 0.32)":n.colors.borderStrong};
    color: ${({$danger:t,theme:n})=>t?n.colors.status.CRITICAL:n.colors.textPrimary};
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
`,rr=p.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,ar=p.div`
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
`,He={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},sr={hostname:"Hostname",ram_total_mb:"Memória RAM (MB)",ram_total_gb:"Memória RAM (GB)",disk_total_gb:"Disco total (GB)",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"};function jt(t){let n=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(n)&&(n=`'${n}`),`"${n.replace(/"/g,'""')}"`}function Ge(t){if(!t)return"—";const n=new Date(t);return Number.isNaN(n.getTime())?"—":n.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function nr({token:t,units:n=[],allMachines:h=[],networkDevices:fe=[],networkSyncNonce:V=0,latestDiscoveryEvent:Ie=null,currentUser:D,latestAgentVersion:z="2.10.0-native-exe",onOpenMachineInMap:T,onOpenUnitInMap:u,onUpdateLocation:Ee,onRevokeMachine:je,onRefreshFleet:le}){const[Y,de]=l.useState("EQUIPMENT"),[J,ve]=l.useState(""),[g,_e]=l.useState("ALL"),[b,R]=l.useState("ALL"),[L,E]=l.useState("ALL"),[B,te]=l.useState("ALL"),[q,X]=l.useState("ALL"),[ze,O]=l.useState(""),[F,ce]=l.useState([]),[c,_]=l.useState(!1),[se,ye]=l.useState(""),[j,w]=l.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[pe,Z]=l.useState(null),U=(D==null?void 0:D.role)==="ADMIN_N2",Ne=U||(D==null?void 0:D.role)==="TECH_N1",ue=async()=>{if(t){_(!0);try{const a=await Q.getInventoryChanges(t,{limit:150});ce(a.changes||[])}catch{ce([])}finally{_(!1)}}};l.useEffect(()=>{ue()},[t]);const xe=l.useMemo(()=>{const a=new Map;for(const s of n){const i=st(s),d=a.get(i)||{key:i,label:Ot(i),count:0};d.count+=1,a.set(i,d)}return[...a.values()].sort((s,i)=>s.key===ot?1:i.key===ot?-1:s.label.localeCompare(i.label,"pt-BR"))},[n]),A=l.useMemo(()=>g==="ALL"?n:n.filter(a=>st(a)===g),[n,g]),W=l.useMemo(()=>new Set(A.map(a=>Number(a.id))),[A]),oe=l.useMemo(()=>{const a=new Map;for(const s of A)a.set(Number(s.id),{id:Number(s.id),name:f(s.name),code:s.code||"",neighborhood:zt(s),total:0,normal:0,warning:0,critical:0,offline:0});for(const s of h){const i=Number(s.unit_id);if(g!=="ALL"&&!W.has(i))continue;a.has(i)||a.set(i,{id:i,name:f(s.unit_name||`Unidade #${i}`),code:"",neighborhood:f(s.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const d=a.get(i);d.total+=1,s.health_status==="CRITICAL"?d.critical+=1:s.health_status==="WARNING"?d.warning+=1:s.health_status==="OFFLINE"?d.offline+=1:d.normal+=1}return Array.from(a.values()).sort((s,i)=>i.total-s.total||s.name.localeCompare(i.name))},[A,h,g,W]),H=l.useMemo(()=>{const a=new Map,s=b==="ALL"?A:A.filter(i=>Number(i.id)===Number(b));for(const i of s)for(const d of i.sectors||[])a.set(Number(d.id),{id:Number(d.id),unitId:Number(i.id),unitName:f(i.name),name:f(d.name),code:d.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const i of h){if(g!=="ALL"&&!W.has(Number(i.unit_id))||b!=="ALL"&&Number(i.unit_id)!==Number(b))continue;const d=Number(i.sector_id);a.has(d)||a.set(d,{id:d,unitId:Number(i.unit_id),unitName:f(i.unit_name||""),name:f(i.sector_name||`Setor #${d}`),code:i.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const m=a.get(d);m.total+=1,i.health_status==="CRITICAL"?m.critical+=1:i.health_status==="WARNING"?m.warning+=1:i.health_status==="OFFLINE"?m.offline+=1:m.normal+=1}return Array.from(a.values()).sort((i,d)=>d.total-i.total||i.name.localeCompare(d.name))},[A,h,b,g,W]),ee=Math.max(1,...oe.map(a=>a.total)),re=Math.max(1,...H.map(a=>a.total)),v=l.useMemo(()=>{let a=0,s=0,i=0,d=0;for(const m of h)m.health_status==="OFFLINE"?i+=1:(a+=1,(m.health_status==="WARNING"||m.health_status==="CRITICAL")&&(s+=1)),m.agent_version&&$e(m.agent_version,z)&&(d+=1);return{total:h.length,online:a,attention:s,offline:i,outdated:d}},[h,z]),Fe=l.useMemo(()=>{if(b==="ALL")return A.flatMap(s=>(s.sectors||[]).map(i=>({...i,unitName:f(s.name)})));const a=A.find(s=>Number(s.id)===Number(b));return((a==null?void 0:a.sectors)||[]).map(s=>({...s,unitName:f(a.name)}))},[A,b]),M=l.useMemo(()=>{const a=J.trim().toLowerCase();return h.filter(s=>{if(g!=="ALL"&&!W.has(Number(s.unit_id))||b!=="ALL"&&Number(s.unit_id)!==Number(b)||L!=="ALL"&&Number(s.sector_id)!==Number(L))return!1;if(B==="REVOKED"){if(!Number(s.is_revoked))return!1}else if(B!=="ALL"&&s.health_status!==B)return!1;if(q==="OUTDATED"){if(!$e(s.agent_version,z))return!1}else if(q==="CURRENT"&&$e(s.agent_version,z))return!1;return!(a&&![s.hostname,s.ip_address,s.mac_address,s.serial_number,s.cpu_model,s.model,s.hardware_model,s.os_version,s.unit_name,s.unit_neighborhood,s.sector_name,s.sector_code].map(d=>f(String(d||"")).toLowerCase()).join(" ").includes(a))})},[h,g,W,b,L,B,q,J,z]),G=l.useMemo(()=>{const a=se.trim().toLowerCase();return a?F.filter(s=>[s.hostname,s.unit_name,s.sector_name,s.field_name,s.old_value,s.new_value].map(i=>f(String(i||"")).toLowerCase()).join(" ").includes(a)):F},[F,se]),Te=g!=="ALL"||b!=="ALL"||L!=="ALL"||B!=="ALL"||q!=="ALL"||J.trim().length>0,ae=b!=="ALL"?n.find(a=>Number(a.id)===Number(b)):null;function he(a,s){var i;s&&((i=navigator.clipboard)==null||i.writeText(String(s)).catch(()=>{}),O(a),setTimeout(()=>O(d=>d===a?"":d),1400))}function Se(){const a=["Hostname","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],s=M.map(x=>{var me;return[x.hostname,f(x.unit_name||""),f(x.sector_name||""),x.sector_code||"",((me=He[x.health_status])==null?void 0:me.label)||x.health_status,Number(x.is_revoked)?"Sim":"Nao",x.ip_address||"",x.mac_address||"",x.os_version||"",x.model||x.hardware_model||"",x.serial_number||"",x.cpu_model||"",x.ram_total_mb?Math.round(Number(x.ram_total_mb)/1024):x.ram_total_gb||"",x.disk_total_gb||"",Number(x.cpu_usage_pct||0).toFixed(1),Number(x.ram_usage_pct||0).toFixed(1),Number(x.disk_usage_pct||0).toFixed(1),x.agent_version||"",Ge(x.last_seen_at)]}),i=[a.map(jt).join(";"),...s.map(x=>x.map(jt).join(";"))],d=new Blob([`\uFEFF${i.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(d),P=document.createElement("a");P.href=m;const I=new Date().toISOString().slice(0,10);P.download=`pulso-rmm-inventario-${I}.csv`,document.body.appendChild(P),P.click(),P.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function $(a){var s;w({open:!0,machine:a,unitId:String(a.unit_id||((s=n[0])==null?void 0:s.id)||""),sectorId:String(a.sector_id||""),busy:!1,error:""})}async function we(){if(!j.machine||!j.unitId||!j.sectorId){w(a=>({...a,error:"Selecione a unidade e o setor de destino."}));return}w(a=>({...a,busy:!0,error:""}));try{await Ee(j.machine.id,{unitId:Number(j.unitId),sectorId:Number(j.sectorId)}),w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(a){w(s=>({...s,busy:!1,error:a.message||"Não foi possível mover a estação."}))}}async function y(a){if(je){Z(a.id);try{await je(a.id,!Number(a.is_revoked))}finally{Z(null)}}}const K=n.find(a=>Number(a.id)===Number(j.unitId));return e.jsxs(Vt,{children:[e.jsxs(Yt,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Ce,{type:"button",onClick:()=>{le==null||le(),ue()},title:"Sincronizar inventário e histórico agora",children:[e.jsx(Qe,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(Ce,{type:"button",$primary:!0,onClick:Se,disabled:M.length===0,title:"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Ft,{size:14}),e.jsxs("span",{children:["Exportar CSV (",M.length,")"]})]})]})]}),e.jsx(Zt,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(We,{type:"button","data-inventory-tab":"EQUIPMENT",$active:Y==="EQUIPMENT",onClick:()=>de("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:M.length})]}),e.jsxs(We,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:Y==="NETWORK_DEVICES",onClick:()=>de("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:fe.length})]}),e.jsxs(We,{type:"button","data-inventory-tab":"CHANGES",$active:Y==="CHANGES",onClick:()=>de("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),e.jsx("span",{className:"t-badge",children:F.length})]})]})}),Y!=="NETWORK_DEVICES"&&e.jsxs(e.Fragment,{children:[e.jsxs(Jt,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(ge,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:v.total}),e.jsxs("span",{className:"k-sub",children:[n.length," ",n.length===1?"unidade":"unidades"]})]}),e.jsxs(ge,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:v.online}),e.jsx("span",{className:"k-sub",children:v.total?`${Math.round(v.online/v.total*100)}% da frota`:"—"})]}),e.jsxs(ge,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:v.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(ge,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:v.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(ge,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:v.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",z.split("-")[0]]})]})]}),e.jsxs(Xt,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(pt,{children:[e.jsxs(ut,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Tt,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[b!=="ALL"&&e.jsx(Ue,{type:"button",onClick:()=>{R("ALL"),E("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[oe.length," unidades"]})]})]}),e.jsx(xt,{children:oe.map(a=>{const s=String(a.id)===String(b),i=v.total>0?Math.round(a.total/v.total*100):0,d=a.normal+a.warning+a.critical;return e.jsxs(ht,{type:"button",$active:s,onClick:()=>{s?(R("ALL"),E("ALL")):(R(String(a.id)),E("ALL"))},title:`Clique para filtrar estações de ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),(a.neighborhood||a.code)&&e.jsxs("span",{className:"qr-sub",children:[a.neighborhood||a.code,a.neighborhood&&a.code?` · ${a.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[i,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/ee*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/ee*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/ee*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/ee*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Sem estações":`${d} on · ${a.offline} off`})]})]},a.id)})})]}),e.jsxs(pt,{children:[e.jsxs(ut,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Mt,{size:14}),e.jsx("span",{children:ae?`Setores — ${f(ae.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[L!=="ALL"&&e.jsx(Ue,{type:"button",onClick:()=>E("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[H.length," setores"]})]})]}),e.jsx(xt,{children:H.length===0?e.jsx(Ae,{children:"Nenhum setor cadastrado nesta unidade."}):H.map(a=>{const s=String(a.id)===String(L),i=a.normal+a.warning+a.critical;return e.jsxs(ht,{type:"button",$active:s,onClick:()=>{s?E("ALL"):(R(String(a.unitId)),E(String(a.id)))},title:`Clique para filtrar estações do setor ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),e.jsxs("span",{className:"qr-sub",children:[a.code,b==="ALL"&&a.unitName?` · ${a.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/re*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/re*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/re*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/re*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Vazio":`${i} on · ${a.offline} off`})]})]},a.id)})})]})]})]}),Y==="NETWORK_DEVICES"?e.jsx(Qt,{token:t,units:n,currentUser:D,networkSyncNonce:V,latestDiscoveryEvent:Ie,onOpenUnitInMap:u,onOpenMachineInMap:a=>{const s=h.find(i=>Number(i.id)===Number(a));s&&T&&T(s)}}):Y==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(mt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, IP, MAC, serial, modelo ou CPU...",value:J,onChange:a=>ve(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:g,onChange:a=>{_e(a.target.value),R("ALL"),E("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",xe.length,")"]}),xe.map(a=>e.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:b,onChange:a=>{R(a.target.value),E("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),A.map(a=>e.jsx("option",{value:String(a.id),children:f(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:L,onChange:a=>E(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Fe.map(a=>e.jsxs("option",{value:String(a.id),children:[f(a.name),b==="ALL"?` (${a.unitName})`:""]},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:B,onChange:a=>te(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"NORMAL",children:"Online"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"REVOKED",children:"Revogados"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:q,onChange:a=>X(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),Te&&e.jsx(Ue,{type:"button",onClick:()=>{ve(""),_e("ALL"),R("ALL"),E("ALL"),te("ALL"),X("ALL")},children:"Limpar filtros"})]}),e.jsx(bt,{children:e.jsx(gt,{children:M.length===0?e.jsx(Ae,{children:"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(ft,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:M.map(a=>{const s=He[a.health_status]||He.OFFLINE,i=a.agent_version&&$e(a.agent_version,z),d=!!Number(a.is_revoked),m=`ip-${a.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>T==null?void 0:T(a),title:"Abrir esta estação no mapa",children:[e.jsx("span",{children:a.hostname}),d&&e.jsx(ke,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:a.os_version||"",children:a.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:f(a.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[f(a.sector_name||"—"),a.sector_code?` · ${a.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(ke,{$bg:s.bg,$color:s.color,children:[e.jsx("i",{}),s.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(a.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(a.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(a.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(er,{type:"button",onClick:()=>he(m,a.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:a.ip_address||"—"}),ze===m?e.jsx(_t,{size:12}):e.jsx(Dt,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:a.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const P=a.ram_total_mb?Math.round(Number(a.ram_total_mb)/1024):a.ram_total_gb||null,I=a.model||a.hardware_model||a.cpu_model||"—",x=[P?`${P}GB RAM`:null,a.disk_total_gb?`${a.disk_total_gb}GB${a.disk_type&&a.disk_type!=="UNKNOWN"?` ${a.disk_type}`:""}`:null,a.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${I}${a.cpu_model&&I!==a.cpu_model?` · ${a.cpu_model}`:""}`,children:I}),e.jsx("div",{className:"sub-line mono",title:x,children:x||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(ke,{$bg:i?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:i?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(a.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Ge(a.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(tr,{children:[e.jsxs(Le,{type:"button",$accent:!0,onClick:()=>T==null?void 0:T(a),title:"Focar estação no mapa",children:[e.jsx(vt,{size:12}),e.jsx("span",{children:"Mapa"})]}),Ne&&e.jsxs(Le,{type:"button",onClick:()=>$(a),title:"Mover estação de unidade ou setor",children:[e.jsx(Rt,{size:12}),e.jsx("span",{children:"Mover"})]}),U&&e.jsxs(Le,{type:"button",$danger:!d,$accent:d,disabled:pe===a.id,onClick:()=>y(a),title:d?"Reativar comunicação do agente":"Revogar credencial do agente",children:[d?e.jsx(Bt,{size:12}):e.jsx(qt,{size:12}),e.jsx("span",{children:d?"Reativar":"Revogar"})]})]})})]},a.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(mt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:se,onChange:a=>ye(a.target.value)})]})}),e.jsx(bt,{children:e.jsx(gt,{children:c?e.jsx(Ae,{children:"Carregando histórico de alterações de hardware..."}):G.length===0?e.jsx(Ae,{children:"Nenhuma troca de componente ou alteração de hardware registrada até o momento."}):e.jsxs(ft,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Campo alterado"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:G.map(a=>e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Ge(a.changed_at)}),e.jsx("td",{style:{fontWeight:700},children:a.hostname||`PC #${a.machine_id}`}),e.jsxs("td",{children:[f(a.unit_name||"—"),a.sector_name?` · ${f(a.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(ke,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:sr[a.field_name]||a.field_name})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:a.old_value||"—"})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:a.new_value||"—"})]})]},a.id))})]})})})]}),j.open&&j.machine&&e.jsx(rr,{onClick:()=>!j.busy&&w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(ar,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",j.machine.hostname]}),e.jsx(Le,{type:"button",onClick:()=>w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Pe,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:j.unitId,onChange:a=>{const s=a.target.value,i=n.find(d=>Number(d.id)===Number(s));w(d=>{var m,P;return{...d,unitId:s,sectorId:String(((P=(m=i==null?void 0:i.sectors)==null?void 0:m[0])==null?void 0:P.id)||"")}})},children:n.map(a=>e.jsx("option",{value:String(a.id),children:f(a.name)},a.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:j.sectorId,onChange:a=>w(s=>({...s,sectorId:a.target.value})),children:((K==null?void 0:K.sectors)||[]).map(a=>e.jsxs("option",{value:String(a.id),children:[f(a.name)," (",a.code,")"]},a.id))})]}),j.error&&e.jsx("div",{className:"m-err",children:j.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ce,{type:"button",disabled:j.busy,onClick:()=>w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ce,{type:"button",$primary:!0,disabled:j.busy,onClick:we,children:j.busy?"Movendo...":"Salvar localização"})]})]})})]})}export{nr as InventoryView};
