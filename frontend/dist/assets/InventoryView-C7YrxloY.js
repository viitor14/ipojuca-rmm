import{r as l,z as Q,j as e,A as Ke,B as ne,C as Qe,E as De,G as Lt,H as Re,J as at,K as At,L as jt,N as Pt,O as Pe,k as It,P as _t,e as p,Q as st,T as ot,U as Et,f,V as $e,X as zt,Y as Ft,Z as Tt,_ as Mt,$ as Dt,a0 as Rt,a1 as Bt,a2 as qt}from"./index-CRfbrZyY.js";const Ot=p.div`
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
`,S=p.button`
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
`,Ht=p.div`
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
`,Gt=p.div`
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
`,ct={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function Kt({token:t,units:o=[],currentUser:h,networkSyncNonce:fe=0,latestDiscoveryEvent:V=null,onOpenUnitInMap:Ie,onOpenMachineInMap:M}){var Xe,Ze,et,tt,rt;const[E,F]=l.useState([]),[u,Ee]=l.useState(null),[ve,le]=l.useState({}),[Y,de]=l.useState(!0),[J,je]=l.useState(""),[g,_e]=l.useState("ALL"),[b,D]=l.useState("ALL"),[C,I]=l.useState("ALL"),[R,te]=l.useState(null),[B,X]=l.useState(null),[ze,q]=l.useState(!1),[z,ce]=l.useState(null),[c,y]=l.useState(ct),[se,ye]=l.useState(!1),[v,w]=l.useState(""),[pe,Z]=l.useState(!1),[O,Ne]=l.useState(""),[ue,xe]=l.useState(""),[k,U]=l.useState(!1),[oe,W]=l.useState(!1),[ee,re]=l.useState([]),[j,Fe]=l.useState(null),[T,H]=l.useState(null),[Te,ae]=l.useState(!1),[he,Se]=l.useState(""),[$,we]=l.useState(null),[N,G]=l.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[a,s]=l.useState(!1),[i,d]=l.useState(null),m=(h==null?void 0:h.role)==="TECH_N1"||(h==null?void 0:h.role)==="ADMIN_N2",L=(h==null?void 0:h.role)==="ADMIN_N2",A=l.useCallback(async()=>{if(t)try{const r=await Q.getNetworkDevices(t);F(r.devices||[]),Ee(r.summary||null),le(r.unit_probes||{})}catch(r){X({err:!0,text:r.message||"Erro ao carregar ativos de rede."})}finally{de(!1)}},[t]);l.useEffect(()=>{A()},[A,fe]),l.useEffect(()=>{!V||!pe||Number(V.unit_id)===Number(O)&&(re(V.discovered||[]),W(!1),H({err:!1,text:`Varredura concluída pela sonda ${V.probe_hostname}: ${(V.discovered||[]).length} ativo(s) encontrado(s).`}))},[V,pe,O]);const x=l.useMemo(()=>{const r=o.find(n=>Number(n.id)===Number(c.unit_id));return(r==null?void 0:r.sectors)||[]},[o,c.unit_id]),me=l.useMemo(()=>{const r=J.trim().toLowerCase();return E.filter(n=>{if(g!=="ALL"&&Number(n.unit_id)!==Number(g)||b!=="ALL"&&n.device_type!==b)return!1;if(C!=="ALL"){if(C==="ATTENTION"){if(n.health_status!=="WARNING"&&n.health_status!=="CRITICAL")return!1}else if(n.health_status!==C)return!1}return r?String(n.name||"").toLowerCase().includes(r)||String(n.ip_address||"").toLowerCase().includes(r)||String(n.vendor||"").toLowerCase().includes(r)||String(n.model||"").toLowerCase().includes(r)||String(n.unit_name||"").toLowerCase().includes(r)||String(n.sector_name||"").toLowerCase().includes(r):!0})},[E,J,g,b,C]),Me=(r=null)=>{var _;const n=(r==null?void 0:r.unit_id)||(g!=="ALL"?Number(g):((_=o[0])==null?void 0:_.id)||"");ce(null),w(""),y({...ct,unit_id:String(n),sector_id:"",name:(r==null?void 0:r.name)||"",device_type:(r==null?void 0:r.device_type)||"PRINTER",ip_address:(r==null?void 0:r.ip_address)||"",vendor:(r==null?void 0:r.vendor)||"",model:(r==null?void 0:r.model)||"",mac_address:(r==null?void 0:r.mac_address)||"",snmp_community:"public"}),q(!0)},yt=r=>{ce(r),w(""),y({unit_id:String(r.unit_id),sector_id:r.sector_id?String(r.sector_id):"",name:r.name||"",device_type:r.device_type||"PRINTER",ip_address:r.ip_address||"",vendor:r.vendor||"",model:r.model||"",mac_address:r.mac_address||"",check_mode:r.check_mode||"AUTO",snmp_enabled:!!r.snmp_enabled,snmp_version:r.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(r.poll_interval_sec||60),toner_warn_pct:Number(r.toner_warn_pct??15),toner_crit_pct:Number(r.toner_crit_pct??5),sync_approved_printer:!!r.sync_approved_printer}),q(!0)},Nt=async r=>{r.preventDefault(),ye(!0),w("");try{const n={unit_id:Number(c.unit_id),sector_id:c.sector_id?Number(c.sector_id):null,name:c.name.trim(),device_type:c.device_type,ip_address:c.ip_address.trim(),vendor:c.vendor.trim()||null,model:c.model.trim()||null,mac_address:c.mac_address.trim()||null,check_mode:c.check_mode,snmp_enabled:c.snmp_enabled,snmp_version:c.snmp_version,poll_interval_sec:Number(c.poll_interval_sec||60),toner_warn_pct:Number(c.toner_warn_pct||15),toner_crit_pct:Number(c.toner_crit_pct||5),sync_approved_printer:c.sync_approved_printer};c.snmp_community.trim()&&(n.snmp_community=c.snmp_community.trim()),z?(await Q.updateNetworkDevice(t,z.id,n),X({err:!1,text:`Ativo "${n.name}" atualizado com sucesso.`})):(await Q.createNetworkDevice(t,n),X({err:!1,text:`Ativo "${n.name}" cadastrado e agendado para 1ª sondagem imediata.`})),q(!1),await A()}catch(n){w(n.message||"Falha ao salvar ativo de rede.")}finally{ye(!1)}},Ve=l.useCallback(async r=>{if(r){U(!0);try{const n=await Q.getDiscoveredNetworkDevices(t,r);re(n.discovered||[]),Fe(n.probe||null)}catch(n){H({err:!0,text:n.message})}finally{U(!1)}}},[t]),Ye=()=>{var n;const r=String(g!=="ALL"?g:((n=o[0])==null?void 0:n.id)||"");Ne(r),xe(""),H(null),W(!1),Z(!0),r&&Ve(r)},St=async()=>{var r;if(O){W(!0),H(null);try{const n=await Q.triggerUnitNetworkDiscovery(t,O,{subnet_cidr:ue.trim()||null});H({err:!1,text:`Descoberta enviada para a sonda ${((r=n.probe_machine)==null?void 0:r.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(n){W(!1),H({err:!0,text:n.message})}}},Je=l.useCallback(async r=>{var n,_,P;if(r){d(null);try{const K=await Q.getUnitProbeSettings(t,r);we(K),G({probe_mode:((n=K.settings)==null?void 0:n.probe_mode)||"AUTO",preferred_machine_id:(_=K.settings)!=null&&_.preferred_machine_id?String(K.settings.preferred_machine_id):"",subnet_cidr:((P=K.settings)==null?void 0:P.subnet_cidr)||"",default_snmp_community:""})}catch(K){d({err:!0,text:K.message})}}},[t]),wt=()=>{var n;const r=String(g!=="ALL"?g:((n=o[0])==null?void 0:n.id)||"");Se(r),ae(!0),r&&Je(r)},$t=async r=>{if(r.preventDefault(),!!he){s(!0),d(null);try{const n={probe_mode:N.probe_mode,preferred_machine_id:N.preferred_machine_id?Number(N.preferred_machine_id):null,subnet_cidr:N.subnet_cidr.trim()||null};N.default_snmp_community.trim()&&(n.default_snmp_community=N.default_snmp_community.trim());const _=await Q.updateUnitProbeSettings(t,he,n);we(_),d({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await A()}catch(n){d({err:!0,text:n.message})}finally{s(!1)}}},Ct=async(r,n)=>{var _;r.stopPropagation();try{const P=await Q.probeNetworkDeviceNow(t,n);X({err:!1,text:`Sondagem imediata agendada na sonda ${((_=P.probe_machine)==null?void 0:_.hostname)||"da unidade"}.`})}catch(P){X({err:!0,text:P.message})}},kt=r=>{const n=r.metrics||{};if(r.device_type==="PRINTER"){if(n.min_toner_pct!==null&&n.min_toner_pct!==void 0){const _=Number(n.min_toner_pct),P=_<=Number(r.toner_crit_pct??5)?"#C81E1E":_<=Number(r.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(Gt,{$color:P,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${_}%`}})}),e.jsxs("span",{className:"txt",children:[_,"%"]})]}),n.page_count?e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[Number(n.page_count).toLocaleString("pt-BR")," págs"]}):null]})}return e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:n.ipp_ok?"IPP ativo":"Ping / Porta"})}return r.device_type==="SWITCH"||r.device_type==="ROUTER"||r.device_type==="ACCESS_POINT"?n.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[n.ports_up??0,"/",n.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):r.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:n.on_battery?"#C81E1E":"#166534"},children:n.on_battery?"Em bateria":"Rede elétrica"}),n.battery_pct!==null&&n.battery_pct!==void 0?` · ${n.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(n.open_ports)&&n.open_ports.length>0?`Portas ${n.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(Ot,{"data-network-devices-view":"true",children:[e.jsxs(Ut,{children:[e.jsxs(be,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.total)??E.length}),e.jsxs("span",{className:"k-sub",children:[((Xe=u==null?void 0:u.by_type)==null?void 0:Xe.PRINTER)||0," imp · ",(((Ze=u==null?void 0:u.by_type)==null?void 0:Ze.SWITCH)||0)+(((et=u==null?void 0:u.by_type)==null?void 0:et.ROUTER)||0)," rede · ",((tt=u==null?void 0:u.by_type)==null?void 0:tt.UPS)||0," nobreak"]})]}),e.jsxs(be,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(be,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((u==null?void 0:u.warning)??0)+((u==null?void 0:u.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(u==null?void 0:u.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(be,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(be,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(u==null?void 0:u.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",o.length," unidade(s)"]})]})]}),B&&e.jsx(ie,{$err:B.err,children:B.text}),e.jsxs(Wt,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, modelo ou unidade",placeholder:"Buscar nome, IP, fabricante, modelo ou setor...",value:J,onChange:r=>je(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:g,onChange:r=>_e(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",o.length,")"]}),o.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:b,onChange:r=>D(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(ne).map(([r,n])=>e.jsx("option",{value:r,children:n.label},r))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:C,onChange:r=>I(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(S,{type:"button",onClick:A,title:"Atualizar lista",children:[e.jsx(Qe,{size:14})," Atualizar"]}),m&&e.jsxs(S,{type:"button",onClick:Ye,"data-netdev-action":"discover",children:[e.jsx(De,{size:14})," Descobrir na LAN"]}),L&&e.jsxs(S,{type:"button",onClick:wt,"data-netdev-action":"probes",children:[e.jsx(Lt,{size:14})," Sondas"]}),m&&e.jsxs(S,{type:"button",$primary:!0,onClick:()=>Me(),"data-netdev-action":"create",children:[e.jsx(Re,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(nt,{children:Y?e.jsx(dt,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):me.length===0?e.jsxs(dt,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre manualmente pelo IP privado."]}),m&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(S,{type:"button",onClick:Ye,children:[e.jsx(De,{size:14})," Descobrir na LAN"]}),e.jsxs(S,{type:"button",$primary:!0,onClick:()=>Me(),children:[e.jsx(Re,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(it,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"IP / MAC"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:me.map(r=>{const n=ne[r.device_type]||ne.OTHER,_=r.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:at[r.health_status]||at.UNKNOWN,P=ve[r.unit_id];return e.jsxs("tr",{onClick:()=>te(r.id),"data-netdev-row":r.id,children:[e.jsx("td",{children:e.jsxs(Ht,{$tint:n.color,children:[e.jsx("span",{className:"ico-box",children:At(r.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:r.name}),e.jsxs("div",{className:"meta",children:[n.short,r.vendor||r.model?` · ${[r.vendor,r.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:r.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:r.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(jt,{size:11})," ",r.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:700},children:r.ip_address}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:r.mac_address||"—"})]}),e.jsx("td",{children:kt(r)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:r.latency_ms!==null&&r.latency_ms!==void 0?`${r.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:P!=null&&P.elected_machine?`Sonda: ${P.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(lt,{$bg:_.bg,$fg:_.fg,$dot:_.dot,children:[e.jsx("span",{className:"dot"}),_.label]})}),e.jsx("td",{style:{textAlign:"right"},children:m&&e.jsxs(S,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:K=>Ct(K,r.id),children:[e.jsx(Qe,{size:12})," Testar"]})})]},r.id)})})]})}),R&&e.jsx(Pt,{token:t,deviceId:R,currentUser:h,syncNonce:fe,onClose:()=>te(null),onEditDevice:r=>{te(null),yt(r)},onDeletedDevice:()=>{te(null),A()},onUpdatedDevice:()=>A(),onOpenUnitInMap:Ie,onOpenProbeMachine:M}),ze&&e.jsx(Be,{onClick:()=>q(!1),children:e.jsxs(qe,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:z?`Editar ativo: ${z.name}`:"Cadastrar ativo de rede"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>q(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("form",{onSubmit:Nt,children:[e.jsxs("div",{className:"m-body",children:[v&&e.jsx(ie,{$err:!0,children:v}),e.jsxs(Oe,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:c.unit_id,onChange:r=>y({...c,unit_id:r.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),o.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:c.sector_id,onChange:r=>y({...c,sector_id:r.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),x.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:c.device_type,onChange:r=>y({...c,device_type:r.target.value}),children:Object.entries(ne).map(([r,n])=>e.jsx("option",{value:r,children:n.label},r))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:c.name,onChange:r=>y({...c,name:r.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado (RFC 1918) *",e.jsx("input",{required:!0,placeholder:"Ex.: 10.200.33.50",value:c.ip_address,onChange:r=>y({...c,ip_address:r.target.value})})]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:c.check_mode,onChange:r=>y({...c,check_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:c.vendor,onChange:r=>y({...c,vendor:r.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:c.model,onChange:r=>y({...c,model:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:z?"(deixe vazio para manter atual)":"public",value:c.snmp_community,onChange:r=>y({...c,snmp_community:r.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:c.poll_interval_sec,onChange:r=>y({...c,poll_interval_sec:r.target.value})})]}),c.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:c.toner_warn_pct,onChange:r=>y({...c,toner_warn_pct:r.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:c.toner_crit_pct,onChange:r=>y({...c,toner_crit_pct:r.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:c.sync_approved_printer,onChange:r=>y({...c,sync_approved_printer:r.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(S,{type:"button",onClick:()=>q(!1),children:"Cancelar"}),e.jsx(S,{type:"submit",$primary:!0,disabled:se,children:se?"Salvando...":z?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),pe&&e.jsx(Be,{onClick:()=>Z(!1),children:e.jsxs(qe,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>Z(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(Oe,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:O,onChange:r=>{Ne(r.target.value),Ve(r.target.value)},children:o.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:ue,onChange:r=>xe(r.target.value)})]})]}),j&&e.jsx(ie,{$err:!j.elected_machine,children:j.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",j.elected_machine.hostname," (",j.elected_machine.ip_address," · v",j.elected_machine.agent_version,")",!j.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(It,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),T&&e.jsx(ie,{$err:T.err,children:T.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:k?"Carregando resultados...":`${ee.length} equipamento(s) descoberto(s)`}),e.jsxs(S,{type:"button",$primary:!0,disabled:oe||!(j!=null&&j.elected_machine),onClick:St,children:[e.jsx(De,{size:14})," ",oe?"Varrendo LAN...":"Iniciar varredura"]})]}),ee.length>0&&e.jsx(nt,{children:e.jsxs(it,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:ee.map(r=>{const n=ne[r.suggested_type]||ne.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[r.ip_address,r.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:r.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:n.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[r.vendor,r.model||r.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(r.open_ports||[]).join(", ")||"—",r.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:r.already_monitored?e.jsxs(lt,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(_t,{size:11})," Monitorado"]}):e.jsxs(S,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{Z(!1),Me({unit_id:Number(O),device_type:r.suggested_type,ip_address:r.ip_address,mac_address:r.mac_address||"",vendor:r.vendor||"",model:r.model||"",name:r.hostname_hint||`${n.short} ${r.vendor||r.ip_address}`.trim()})},children:[e.jsx(Re,{size:12})," Monitorar"]})})]},r.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(S,{type:"button",onClick:()=>Z(!1),children:"Fechar"})})]})}),Te&&e.jsx(Be,{onClick:()=>ae(!1),children:e.jsxs(qe,{onClick:r=>r.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(S,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>ae(!1),children:e.jsx(Pe,{size:14})})]}),e.jsxs("form",{onSubmit:$t,children:[e.jsxs("div",{className:"m-body",children:[i&&e.jsx(ie,{$err:i.err,children:i.text}),e.jsxs(Oe,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:he,onChange:r=>{Se(r.target.value),Je(r.target.value)},children:o.map(r=>e.jsx("option",{value:r.id,children:r.name},r.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:N.probe_mode,onChange:r=>G({...N,probe_mode:r.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:N.preferred_machine_id,onChange:r=>G({...N,preferred_machine_id:r.target.value}),disabled:N.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),(($==null?void 0:$.candidates)||[]).map(r=>e.jsxs("option",{value:r.id,children:[r.hostname," (",r.ip_address," · ",r.health_status,")"]},r.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:N.subnet_cidr,onChange:r=>G({...N,subnet_cidr:r.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(rt=$==null?void 0:$.settings)!=null&&rt.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:N.default_snmp_community,onChange:r=>G({...N,default_snmp_community:r.target.value})})]})]}),$&&e.jsx(ie,{$err:!$.elected_machine,children:$.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",$.elected_machine.hostname," (",$.elected_machine.ip_address,") · ",$.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(S,{type:"button",onClick:()=>ae(!1),children:"Fechar"}),e.jsx(S,{type:"submit",$primary:!0,disabled:a,children:a?"Salvando...":"Salvar configuração"})]})]})]})})]})}const Qt=p.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:t})=>t.colors.textPrimary};
`,Vt=p.div`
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
`,Yt=p.section`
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
`,We=p.button`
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
`,Zt=p.button`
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
`,er=p.div`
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
`,tr=p.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,rr=p.div`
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
`,He={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},ar={hostname:"Hostname",ram_total_mb:"Memória RAM (MB)",ram_total_gb:"Memória RAM (GB)",disk_total_gb:"Disco total (GB)",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"};function vt(t){let o=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function Ge(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function or({token:t,units:o=[],allMachines:h=[],networkDevices:fe=[],networkSyncNonce:V=0,latestDiscoveryEvent:Ie=null,currentUser:M,latestAgentVersion:E="2.10.0-native-exe",onOpenMachineInMap:F,onOpenUnitInMap:u,onUpdateLocation:Ee,onRevokeMachine:ve,onRefreshFleet:le}){const[Y,de]=l.useState("EQUIPMENT"),[J,je]=l.useState(""),[g,_e]=l.useState("ALL"),[b,D]=l.useState("ALL"),[C,I]=l.useState("ALL"),[R,te]=l.useState("ALL"),[B,X]=l.useState("ALL"),[ze,q]=l.useState(""),[z,ce]=l.useState([]),[c,y]=l.useState(!1),[se,ye]=l.useState(""),[v,w]=l.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[pe,Z]=l.useState(null),O=(M==null?void 0:M.role)==="ADMIN_N2",Ne=O||(M==null?void 0:M.role)==="TECH_N1",ue=async()=>{if(t){y(!0);try{const a=await Q.getInventoryChanges(t,{limit:150});ce(a.changes||[])}catch{ce([])}finally{y(!1)}}};l.useEffect(()=>{ue()},[t]);const xe=l.useMemo(()=>{const a=new Map;for(const s of o){const i=st(s),d=a.get(i)||{key:i,label:qt(i),count:0};d.count+=1,a.set(i,d)}return[...a.values()].sort((s,i)=>s.key===ot?1:i.key===ot?-1:s.label.localeCompare(i.label,"pt-BR"))},[o]),k=l.useMemo(()=>g==="ALL"?o:o.filter(a=>st(a)===g),[o,g]),U=l.useMemo(()=>new Set(k.map(a=>Number(a.id))),[k]),oe=l.useMemo(()=>{const a=new Map;for(const s of k)a.set(Number(s.id),{id:Number(s.id),name:f(s.name),code:s.code||"",neighborhood:Et(s),total:0,normal:0,warning:0,critical:0,offline:0});for(const s of h){const i=Number(s.unit_id);if(g!=="ALL"&&!U.has(i))continue;a.has(i)||a.set(i,{id:i,name:f(s.unit_name||`Unidade #${i}`),code:"",neighborhood:f(s.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const d=a.get(i);d.total+=1,s.health_status==="CRITICAL"?d.critical+=1:s.health_status==="WARNING"?d.warning+=1:s.health_status==="OFFLINE"?d.offline+=1:d.normal+=1}return Array.from(a.values()).sort((s,i)=>i.total-s.total||s.name.localeCompare(i.name))},[k,h,g,U]),W=l.useMemo(()=>{const a=new Map,s=b==="ALL"?k:k.filter(i=>Number(i.id)===Number(b));for(const i of s)for(const d of i.sectors||[])a.set(Number(d.id),{id:Number(d.id),unitId:Number(i.id),unitName:f(i.name),name:f(d.name),code:d.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const i of h){if(g!=="ALL"&&!U.has(Number(i.unit_id))||b!=="ALL"&&Number(i.unit_id)!==Number(b))continue;const d=Number(i.sector_id);a.has(d)||a.set(d,{id:d,unitId:Number(i.unit_id),unitName:f(i.unit_name||""),name:f(i.sector_name||`Setor #${d}`),code:i.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const m=a.get(d);m.total+=1,i.health_status==="CRITICAL"?m.critical+=1:i.health_status==="WARNING"?m.warning+=1:i.health_status==="OFFLINE"?m.offline+=1:m.normal+=1}return Array.from(a.values()).sort((i,d)=>d.total-i.total||i.name.localeCompare(d.name))},[k,h,b,g,U]),ee=Math.max(1,...oe.map(a=>a.total)),re=Math.max(1,...W.map(a=>a.total)),j=l.useMemo(()=>{let a=0,s=0,i=0,d=0;for(const m of h)m.health_status==="OFFLINE"?i+=1:(a+=1,(m.health_status==="WARNING"||m.health_status==="CRITICAL")&&(s+=1)),m.agent_version&&$e(m.agent_version,E)&&(d+=1);return{total:h.length,online:a,attention:s,offline:i,outdated:d}},[h,E]),Fe=l.useMemo(()=>{if(b==="ALL")return k.flatMap(s=>(s.sectors||[]).map(i=>({...i,unitName:f(s.name)})));const a=k.find(s=>Number(s.id)===Number(b));return((a==null?void 0:a.sectors)||[]).map(s=>({...s,unitName:f(a.name)}))},[k,b]),T=l.useMemo(()=>{const a=J.trim().toLowerCase();return h.filter(s=>{if(g!=="ALL"&&!U.has(Number(s.unit_id))||b!=="ALL"&&Number(s.unit_id)!==Number(b)||C!=="ALL"&&Number(s.sector_id)!==Number(C))return!1;if(R==="REVOKED"){if(!Number(s.is_revoked))return!1}else if(R!=="ALL"&&s.health_status!==R)return!1;if(B==="OUTDATED"){if(!$e(s.agent_version,E))return!1}else if(B==="CURRENT"&&$e(s.agent_version,E))return!1;return!(a&&![s.hostname,s.ip_address,s.mac_address,s.serial_number,s.cpu_model,s.model,s.hardware_model,s.os_version,s.unit_name,s.unit_neighborhood,s.sector_name,s.sector_code].map(d=>f(String(d||"")).toLowerCase()).join(" ").includes(a))})},[h,g,U,b,C,R,B,J,E]),H=l.useMemo(()=>{const a=se.trim().toLowerCase();return a?z.filter(s=>[s.hostname,s.unit_name,s.sector_name,s.field_name,s.old_value,s.new_value].map(i=>f(String(i||"")).toLowerCase()).join(" ").includes(a)):z},[z,se]),Te=g!=="ALL"||b!=="ALL"||C!=="ALL"||R!=="ALL"||B!=="ALL"||J.trim().length>0,ae=b!=="ALL"?o.find(a=>Number(a.id)===Number(b)):null;function he(a,s){var i;s&&((i=navigator.clipboard)==null||i.writeText(String(s)).catch(()=>{}),q(a),setTimeout(()=>q(d=>d===a?"":d),1400))}function Se(){const a=["Hostname","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],s=T.map(x=>{var me;return[x.hostname,f(x.unit_name||""),f(x.sector_name||""),x.sector_code||"",((me=He[x.health_status])==null?void 0:me.label)||x.health_status,Number(x.is_revoked)?"Sim":"Nao",x.ip_address||"",x.mac_address||"",x.os_version||"",x.model||x.hardware_model||"",x.serial_number||"",x.cpu_model||"",x.ram_total_mb?Math.round(Number(x.ram_total_mb)/1024):x.ram_total_gb||"",x.disk_total_gb||"",Number(x.cpu_usage_pct||0).toFixed(1),Number(x.ram_usage_pct||0).toFixed(1),Number(x.disk_usage_pct||0).toFixed(1),x.agent_version||"",Ge(x.last_seen_at)]}),i=[a.map(vt).join(";"),...s.map(x=>x.map(vt).join(";"))],d=new Blob([`\uFEFF${i.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(d),L=document.createElement("a");L.href=m;const A=new Date().toISOString().slice(0,10);L.download=`pulso-rmm-inventario-${A}.csv`,document.body.appendChild(L),L.click(),L.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function $(a){var s;w({open:!0,machine:a,unitId:String(a.unit_id||((s=o[0])==null?void 0:s.id)||""),sectorId:String(a.sector_id||""),busy:!1,error:""})}async function we(){if(!v.machine||!v.unitId||!v.sectorId){w(a=>({...a,error:"Selecione a unidade e o setor de destino."}));return}w(a=>({...a,busy:!0,error:""}));try{await Ee(v.machine.id,{unitId:Number(v.unitId),sectorId:Number(v.sectorId)}),w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(a){w(s=>({...s,busy:!1,error:a.message||"Não foi possível mover a estação."}))}}async function N(a){if(ve){Z(a.id);try{await ve(a.id,!Number(a.is_revoked))}finally{Z(null)}}}const G=o.find(a=>Number(a.id)===Number(v.unitId));return e.jsxs(Qt,{children:[e.jsxs(Vt,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(Ce,{type:"button",onClick:()=>{le==null||le(),ue()},title:"Sincronizar inventário e histórico agora",children:[e.jsx(Qe,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(Ce,{type:"button",$primary:!0,onClick:Se,disabled:T.length===0,title:"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(zt,{size:14}),e.jsxs("span",{children:["Exportar CSV (",T.length,")"]})]})]})]}),e.jsx(Xt,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(We,{type:"button","data-inventory-tab":"EQUIPMENT",$active:Y==="EQUIPMENT",onClick:()=>de("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:T.length})]}),e.jsxs(We,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:Y==="NETWORK_DEVICES",onClick:()=>de("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:fe.length})]}),e.jsxs(We,{type:"button","data-inventory-tab":"CHANGES",$active:Y==="CHANGES",onClick:()=>de("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),e.jsx("span",{className:"t-badge",children:z.length})]})]})}),Y!=="NETWORK_DEVICES"&&e.jsxs(e.Fragment,{children:[e.jsxs(Yt,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(ge,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:j.total}),e.jsxs("span",{className:"k-sub",children:[o.length," ",o.length===1?"unidade":"unidades"]})]}),e.jsxs(ge,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:j.online}),e.jsx("span",{className:"k-sub",children:j.total?`${Math.round(j.online/j.total*100)}% da frota`:"—"})]}),e.jsxs(ge,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:j.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(ge,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:j.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(ge,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:j.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",E.split("-")[0]]})]})]}),e.jsxs(Jt,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(pt,{children:[e.jsxs(ut,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ft,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[b!=="ALL"&&e.jsx(Ue,{type:"button",onClick:()=>{D("ALL"),I("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[oe.length," unidades"]})]})]}),e.jsx(xt,{children:oe.map(a=>{const s=String(a.id)===String(b),i=j.total>0?Math.round(a.total/j.total*100):0,d=a.normal+a.warning+a.critical;return e.jsxs(ht,{type:"button",$active:s,onClick:()=>{s?(D("ALL"),I("ALL")):(D(String(a.id)),I("ALL"))},title:`Clique para filtrar estações de ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),(a.neighborhood||a.code)&&e.jsxs("span",{className:"qr-sub",children:[a.neighborhood||a.code,a.neighborhood&&a.code?` · ${a.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[i,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/ee*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/ee*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/ee*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/ee*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Sem estações":`${d} on · ${a.offline} off`})]})]},a.id)})})]}),e.jsxs(pt,{children:[e.jsxs(ut,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Tt,{size:14}),e.jsx("span",{children:ae?`Setores — ${f(ae.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[C!=="ALL"&&e.jsx(Ue,{type:"button",onClick:()=>I("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[W.length," setores"]})]})]}),e.jsx(xt,{children:W.length===0?e.jsx(Ae,{children:"Nenhum setor cadastrado nesta unidade."}):W.map(a=>{const s=String(a.id)===String(C),i=a.normal+a.warning+a.critical;return e.jsxs(ht,{type:"button",$active:s,onClick:()=>{s?I("ALL"):(D(String(a.unitId)),I(String(a.id)))},title:`Clique para filtrar estações do setor ${a.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:a.name}),e.jsxs("span",{className:"qr-sub",children:[a.code,b==="ALL"&&a.unitName?` · ${a.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[a.total," ",a.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${a.normal/re*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.warning/re*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.critical/re*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${a.offline/re*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:a.total===0?"Vazio":`${i} on · ${a.offline} off`})]})]},a.id)})})]})]})]}),Y==="NETWORK_DEVICES"?e.jsx(Kt,{token:t,units:o,currentUser:M,networkSyncNonce:V,latestDiscoveryEvent:Ie,onOpenUnitInMap:u,onOpenMachineInMap:a=>{const s=h.find(i=>Number(i.id)===Number(a));s&&F&&F(s)}}):Y==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(mt,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, IP, MAC, serial, modelo ou CPU...",value:J,onChange:a=>je(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:g,onChange:a=>{_e(a.target.value),D("ALL"),I("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",xe.length,")"]}),xe.map(a=>e.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:b,onChange:a=>{D(a.target.value),I("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),k.map(a=>e.jsx("option",{value:String(a.id),children:f(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:C,onChange:a=>I(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Fe.map(a=>e.jsxs("option",{value:String(a.id),children:[f(a.name),b==="ALL"?` (${a.unitName})`:""]},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:R,onChange:a=>te(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"NORMAL",children:"Online"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"REVOKED",children:"Revogados"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:B,onChange:a=>X(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),Te&&e.jsx(Ue,{type:"button",onClick:()=>{je(""),_e("ALL"),D("ALL"),I("ALL"),te("ALL"),X("ALL")},children:"Limpar filtros"})]}),e.jsx(bt,{children:e.jsx(gt,{children:T.length===0?e.jsx(Ae,{children:"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(ft,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:T.map(a=>{const s=He[a.health_status]||He.OFFLINE,i=a.agent_version&&$e(a.agent_version,E),d=!!Number(a.is_revoked),m=`ip-${a.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>F==null?void 0:F(a),title:"Abrir esta estação no mapa",children:[e.jsx("span",{children:a.hostname}),d&&e.jsx(ke,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:a.os_version||"",children:a.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:f(a.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[f(a.sector_name||"—"),a.sector_code?` · ${a.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(ke,{$bg:s.bg,$color:s.color,children:[e.jsx("i",{}),s.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(a.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(a.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(a.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(Zt,{type:"button",onClick:()=>he(m,a.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:a.ip_address||"—"}),ze===m?e.jsx(_t,{size:12}):e.jsx(Mt,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:a.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const L=a.ram_total_mb?Math.round(Number(a.ram_total_mb)/1024):a.ram_total_gb||null,A=a.model||a.hardware_model||a.cpu_model||"—",x=[L?`${L}GB RAM`:null,a.disk_total_gb?`${a.disk_total_gb}GB${a.disk_type&&a.disk_type!=="UNKNOWN"?` ${a.disk_type}`:""}`:null,a.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${A}${a.cpu_model&&A!==a.cpu_model?` · ${a.cpu_model}`:""}`,children:A}),e.jsx("div",{className:"sub-line mono",title:x,children:x||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(ke,{$bg:i?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:i?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(a.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:Ge(a.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(er,{children:[e.jsxs(Le,{type:"button",$accent:!0,onClick:()=>F==null?void 0:F(a),title:"Focar estação no mapa",children:[e.jsx(jt,{size:12}),e.jsx("span",{children:"Mapa"})]}),Ne&&e.jsxs(Le,{type:"button",onClick:()=>$(a),title:"Mover estação de unidade ou setor",children:[e.jsx(Dt,{size:12}),e.jsx("span",{children:"Mover"})]}),O&&e.jsxs(Le,{type:"button",$danger:!d,$accent:d,disabled:pe===a.id,onClick:()=>N(a),title:d?"Reativar comunicação do agente":"Revogar credencial do agente",children:[d?e.jsx(Rt,{size:12}):e.jsx(Bt,{size:12}),e.jsx("span",{children:d?"Reativar":"Revogar"})]})]})})]},a.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(mt,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ke,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:se,onChange:a=>ye(a.target.value)})]})}),e.jsx(bt,{children:e.jsx(gt,{children:c?e.jsx(Ae,{children:"Carregando histórico de alterações de hardware..."}):H.length===0?e.jsx(Ae,{children:"Nenhuma troca de componente ou alteração de hardware registrada até o momento."}):e.jsxs(ft,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Campo alterado"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:H.map(a=>e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Ge(a.changed_at)}),e.jsx("td",{style:{fontWeight:700},children:a.hostname||`PC #${a.machine_id}`}),e.jsxs("td",{children:[f(a.unit_name||"—"),a.sector_name?` · ${f(a.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(ke,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:ar[a.field_name]||a.field_name})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:a.old_value||"—"})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:a.new_value||"—"})]})]},a.id))})]})})})]}),v.open&&v.machine&&e.jsx(tr,{onClick:()=>!v.busy&&w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(rr,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",v.machine.hostname]}),e.jsx(Le,{type:"button",onClick:()=>w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Pe,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:v.unitId,onChange:a=>{const s=a.target.value,i=o.find(d=>Number(d.id)===Number(s));w(d=>{var m,L;return{...d,unitId:s,sectorId:String(((L=(m=i==null?void 0:i.sectors)==null?void 0:m[0])==null?void 0:L.id)||"")}})},children:o.map(a=>e.jsx("option",{value:String(a.id),children:f(a.name)},a.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:v.sectorId,onChange:a=>w(s=>({...s,sectorId:a.target.value})),children:((G==null?void 0:G.sectors)||[]).map(a=>e.jsxs("option",{value:String(a.id),children:[f(a.name)," (",a.code,")"]},a.id))})]}),v.error&&e.jsx("div",{className:"m-err",children:v.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Ce,{type:"button",disabled:v.busy,onClick:()=>w({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(Ce,{type:"button",$primary:!0,disabled:v.busy,onClick:we,children:v.busy?"Movendo...":"Salvar localização"})]})]})})]})}export{or as InventoryView};
