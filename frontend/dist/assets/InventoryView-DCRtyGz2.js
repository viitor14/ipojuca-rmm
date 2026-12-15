import{r as l,A as q,j as e,B as ea,C as be,E as ya,G as da,H as Ua,J as ca,K as Na,L as Ha,N as Ra,O as Wa,P as je,l as Ka,Q as Ma,h as u,T as Sa,U as wa,V as Ga,f as h,a as pa,X as Ze,Y as ua,Z as Va,_ as Qa,$ as Ya,R as Za,a0 as Ja,a1 as Xa,a2 as $a,a3 as et,a4 as at,a5 as tt,a6 as st,a7 as rt}from"./index-DGaoY07d.js";const ot=u.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,nt=u.section`
  background: ${({theme:a})=>a.colors.bgSurface};
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  border-radius: ${({theme:a})=>a.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ze=u.div`
  padding: 13px 16px;
  border-right: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 3px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 900px) {
    border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};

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
    color: ${({theme:a})=>a.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$dot:a})=>a||"#1E2420"};
  }

  .k-val {
    font-family: ${({theme:a})=>a.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.42rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:a})=>a.colors.textPrimary};
  }

  .k-sub {
    font-size: 0.7rem;
    color: ${({theme:a})=>a.colors.textMuted};
  }
`,it=u.div`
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
      color: ${({theme:a})=>a.colors.textMuted};
      display: inline-flex;
    }

    input {
      width: 100%;
      height: 34px;
      padding: 0 10px 0 30px;
      border-radius: ${({theme:a})=>a.radius.sm};
      border: 1px solid ${({theme:a})=>a.colors.borderStrong};
      background: ${({theme:a})=>a.colors.bgSurface};
      color: ${({theme:a})=>a.colors.textPrimary};
      font-size: 0.78rem;
    }
  }

  select {
    height: 34px;
    padding: 0 10px;
    border-radius: ${({theme:a})=>a.radius.sm};
    border: 1px solid ${({theme:a})=>a.colors.borderStrong};
    background: ${({theme:a})=>a.colors.bgSurface};
    color: ${({theme:a})=>a.colors.textPrimary};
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
`,N=u.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({theme:a})=>a.radius.sm};
  border: 1px solid
    ${({$primary:a,theme:n})=>a?n.colors.brandPrimary:n.colors.borderStrong};
  background: ${({$primary:a,theme:n})=>a?n.colors.brandPrimary:n.colors.bgSurface};
  color: ${({$primary:a,theme:n})=>a?"#FFFFFF":n.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:a,theme:n})=>a?n.colors.brandPrimaryHover:n.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,Ca=u.div`
  background: ${({theme:a})=>a.colors.bgSurface};
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  border-radius: ${({theme:a})=>a.radius.lg};
  overflow-x: auto;
`,ka=u.table`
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
    color: ${({theme:a})=>a.colors.textMuted};
    border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};
    background: ${({theme:a})=>a.colors.bgSurfaceSubtle};
    white-space: nowrap;
  }

  tbody tr {
    border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};
    cursor: pointer;
    transition: background 120ms ease;

    &:hover {
      background: ${({theme:a})=>a.colors.bgSurfaceHover};
    }

    &:last-child {
      border-bottom: none;
    }
  }

  tbody td {
    padding: 11px 14px;
    vertical-align: middle;
  }
`,lt=u.div`
  display: flex;
  align-items: center;
  gap: 10px;

  .ico-box {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: ${({$tint:a})=>`${a}14`};
    color: ${({$tint:a})=>a};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .name {
    font-weight: 700;
    color: ${({theme:a})=>a.colors.textPrimary};
  }

  .meta {
    font-size: 0.71rem;
    color: ${({theme:a})=>a.colors.textMuted};
  }
`,La=u.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  background: ${({$bg:a})=>a};
  color: ${({$fg:a})=>a};
  white-space: nowrap;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$dot:a})=>a};
  }
`,dt=u.div`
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
    background: ${({$color:a})=>a};
  }

  .txt {
    font-family: ${({theme:a})=>a.fonts.mono};
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({theme:a})=>a.colors.textPrimary};
  }
`,Aa=u.div`
  padding: 42px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: ${({theme:a})=>a.colors.textSecondary};

  h3 {
    margin: 0;
    font-size: 0.96rem;
    color: ${({theme:a})=>a.colors.textPrimary};
  }

  p {
    margin: 0;
    max-width: 480px;
    font-size: 0.8rem;
    line-height: 1.45;
  }
`,ha=u.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(15, 23, 42, 0.38);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  pointer-events: auto;
`,ma=u.div`
  width: min(640px, 96vw);
  max-height: 88vh;
  background: ${({theme:a})=>a.colors.bgSurface};
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  border-radius: ${({theme:a})=>a.radius.lg};
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .m-head {
    padding: 15px 18px;
    border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: ${({theme:a})=>a.colors.bgSurfaceSubtle};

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
    border-top: 1px solid ${({theme:a})=>a.colors.borderSubtle};
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
`,xa=u.div`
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
    color: ${({theme:a})=>a.colors.textSecondary};
  }

  input,
  select {
    height: 34px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid ${({theme:a})=>a.colors.borderStrong};
    background: ${({theme:a})=>a.colors.bgSurface};
    color: ${({theme:a})=>a.colors.textPrimary};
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
`,ge=u.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:a})=>a?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:a})=>a?"#991B1B":"#166534"};
  border: 1px solid ${({$err:a})=>a?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ea={unit_id:"",sector_id:"",name:"",device_type:"PRINTER",ip_address:"",hostname:"",vendor:"",model:"",mac_address:"",check_mode:"AUTO",snmp_enabled:!0,snmp_version:"2c",snmp_community:"public",poll_interval_sec:60,toner_warn_pct:15,toner_crit_pct:5,sync_approved_printer:!0};function ct({token:a,units:n=[],currentUser:g,networkSyncNonce:De=0,latestDiscoveryEvent:Q=null,onOpenUnitInMap:aa,onOpenMachineInMap:ta}){var Ke,Ge,Ve,Qe,Ye;const[D,U]=l.useState([]),[p,sa]=l.useState(null),[ra,Re]=l.useState({}),[_e,ye]=l.useState(!0),[y,pe]=l.useState(""),[k,Me]=l.useState("ALL"),[S,Oe]=l.useState("ALL"),[b,H]=l.useState("ALL"),[M,L]=l.useState(null),[I,W]=l.useState(null),[se,K]=l.useState(!1),[z,Ne]=l.useState(null),[c,v]=l.useState(Ea),[re,Se]=l.useState(!1),[Be,Y]=l.useState(""),[oe,ne]=l.useState(!1),[R,we]=l.useState(""),[Z,qe]=l.useState(""),[oa,$e]=l.useState(!1),[ie,le]=l.useState(!1),[G,Ce]=l.useState([]),[w,Ue]=l.useState(null),[ke,T]=l.useState(null),[j,A]=l.useState(!1),[Le,Ae]=l.useState(""),[x,O]=l.useState(null),[_,de]=l.useState({probe_mode:"AUTO",preferred_machine_id:"",subnet_cidr:"",default_snmp_community:""}),[Ee,Pe]=l.useState(!1),[B,J]=l.useState(null),$=(g==null?void 0:g.role)==="TECH_N1"||(g==null?void 0:g.role)==="ADMIN_N2",X=(g==null?void 0:g.role)==="ADMIN_N2",E=l.useCallback(async()=>{if(a)try{const s=await q.getNetworkDevices(a);U(s.devices||[]),sa(s.summary||null),Re(s.unit_probes||{})}catch(s){W({err:!0,text:s.message||"Erro ao carregar ativos de rede."})}finally{ye(!1)}},[a]);l.useEffect(()=>{E()},[E,De]),l.useEffect(()=>{!Q||!oe||Number(Q.unit_id)===Number(R)&&(Ce(Q.discovered||[]),le(!1),T({err:!1,text:`Varredura concluída pela sonda ${Q.probe_hostname}: ${(Q.discovered||[]).length} ativo(s) encontrado(s).`}))},[Q,oe,R]);const Fe=l.useMemo(()=>{const s=n.find(t=>Number(t.id)===Number(c.unit_id));return(s==null?void 0:s.sectors)||[]},[n,c.unit_id]),ue=l.useMemo(()=>{const s=y.trim().toLowerCase();return D.filter(t=>{if(k!=="ALL"&&Number(t.unit_id)!==Number(k)||S!=="ALL"&&t.device_type!==S)return!1;if(b!=="ALL"){if(b==="ATTENTION"){if(t.health_status!=="WARNING"&&t.health_status!=="CRITICAL")return!1}else if(t.health_status!==b)return!1}return s?String(t.name||"").toLowerCase().includes(s)||String(t.ip_address||"").toLowerCase().includes(s)||String(t.hostname||"").toLowerCase().includes(s)||String(t.mac_address||"").toLowerCase().includes(s)||String(t.vendor||"").toLowerCase().includes(s)||String(t.model||"").toLowerCase().includes(s)||String(t.unit_name||"").toLowerCase().includes(s)||String(t.sector_name||"").toLowerCase().includes(s):!0})},[D,y,k,S,b]),ee=(s=null)=>{var r;const t=(s==null?void 0:s.unit_id)||(k!=="ALL"?Number(k):((r=n[0])==null?void 0:r.id)||"");Ne(null),Y(""),v({...Ea,unit_id:String(t),sector_id:"",name:(s==null?void 0:s.name)||"",device_type:(s==null?void 0:s.device_type)||"PRINTER",ip_address:(s==null?void 0:s.ip_address)||"",hostname:(s==null?void 0:s.hostname)||"",vendor:(s==null?void 0:s.vendor)||"",model:(s==null?void 0:s.model)||"",mac_address:(s==null?void 0:s.mac_address)||"",snmp_community:"public"}),K(!0)},he=s=>{Ne(s),Y(""),v({unit_id:String(s.unit_id),sector_id:s.sector_id?String(s.sector_id):"",name:s.name||"",device_type:s.device_type||"PRINTER",ip_address:s.ip_address||"",hostname:s.hostname||"",vendor:s.vendor||"",model:s.model||"",mac_address:s.mac_address||"",check_mode:s.check_mode||"AUTO",snmp_enabled:!!s.snmp_enabled,snmp_version:s.snmp_version||"2c",snmp_community:"",poll_interval_sec:Number(s.poll_interval_sec||60),toner_warn_pct:Number(s.toner_warn_pct??15),toner_crit_pct:Number(s.toner_crit_pct??5),sync_approved_printer:!!s.sync_approved_printer}),K(!0)},me=async s=>{s.preventDefault();const t=c.ip_address.trim(),r=c.hostname.trim();if(!t&&!r){Y("Informe o Hostname/Hostport ou um endereço IP privado da rede local.");return}Se(!0),Y("");try{const o={unit_id:Number(c.unit_id),sector_id:c.sector_id?Number(c.sector_id):null,name:c.name.trim(),device_type:c.device_type,ip_address:t||null,hostname:r||null,vendor:c.vendor.trim()||null,model:c.model.trim()||null,mac_address:c.mac_address.trim()||null,check_mode:c.check_mode,snmp_enabled:c.snmp_enabled,snmp_version:c.snmp_version,poll_interval_sec:Number(c.poll_interval_sec||60),toner_warn_pct:Number(c.toner_warn_pct||15),toner_crit_pct:Number(c.toner_crit_pct||5),sync_approved_printer:c.sync_approved_printer};c.snmp_community.trim()&&(o.snmp_community=c.snmp_community.trim()),z?(await q.updateNetworkDevice(a,z.id,o),W({err:!1,text:`Ativo "${o.name}" atualizado com sucesso.`})):(await q.createNetworkDevice(a,o),W({err:!1,text:`Ativo "${o.name}" cadastrado e agendado para 1ª sondagem imediata.`})),K(!1),await E()}catch(o){Y(o.message||"Falha ao salvar ativo de rede.")}finally{Se(!1)}},P=l.useCallback(async s=>{if(s){$e(!0);try{const t=await q.getDiscoveredNetworkDevices(a,s);Ce(t.discovered||[]),Ue(t.probe||null)}catch(t){T({err:!0,text:t.message})}finally{$e(!1)}}},[a]),He=()=>{var t;const s=String(k!=="ALL"?k:((t=n[0])==null?void 0:t.id)||"");we(s),qe(""),T(null),le(!1),ne(!0),s&&P(s)},ae=async()=>{var s;if(R){le(!0),T(null);try{const t=await q.triggerUnitNetworkDiscovery(a,R,{subnet_cidr:Z.trim()||null});T({err:!1,text:`Descoberta enviada para a sonda ${((s=t.probe_machine)==null?void 0:s.hostname)||""}. Aguardando retorno da LAN (cerca de 10–20s)...`})}catch(t){le(!1),T({err:!0,text:t.message})}}},Ie=l.useCallback(async s=>{var t,r,o;if(s){J(null);try{const i=await q.getUnitProbeSettings(a,s);O(i),de({probe_mode:((t=i.settings)==null?void 0:t.probe_mode)||"AUTO",preferred_machine_id:(r=i.settings)!=null&&r.preferred_machine_id?String(i.settings.preferred_machine_id):"",subnet_cidr:((o=i.settings)==null?void 0:o.subnet_cidr)||"",default_snmp_community:""})}catch(i){J({err:!0,text:i.message})}}},[a]),na=()=>{var t;const s=String(k!=="ALL"?k:((t=n[0])==null?void 0:t.id)||"");Ae(s),A(!0),s&&Ie(s)},We=async s=>{if(s.preventDefault(),!!Le){Pe(!0),J(null);try{const t={probe_mode:_.probe_mode,preferred_machine_id:_.preferred_machine_id?Number(_.preferred_machine_id):null,subnet_cidr:_.subnet_cidr.trim()||null};_.default_snmp_community.trim()&&(t.default_snmp_community=_.default_snmp_community.trim());const r=await q.updateUnitProbeSettings(a,Le,t);O(r),J({err:!1,text:"Configuração da Sonda Local salva com sucesso."}),await E()}catch(t){J({err:!0,text:t.message})}finally{Pe(!1)}}},ia=async(s,t)=>{var r;s.stopPropagation();try{const o=await q.probeNetworkDeviceNow(a,t);W({err:!1,text:`Sondagem imediata agendada na sonda ${((r=o.probe_machine)==null?void 0:r.hostname)||"da unidade"}.`})}catch(o){W({err:!0,text:o.message})}},la=s=>{const t=s.metrics||{};if(s.device_type==="PRINTER"){const r=Number(s.queue_count||0)>0?e.jsxs("span",{style:{display:"inline-block",marginLeft:6,padding:"1px 6px",borderRadius:999,fontSize:"0.66rem",fontWeight:700,background:"rgba(29, 78, 216, 0.12)",color:"#1D4ED8"},children:[s.queue_count," na fila"]}):null,o=e.jsxs("div",{style:{fontSize:"0.69rem",color:"#64748B",marginTop:2},children:[t.page_count?`${Number(t.page_count).toLocaleString("pt-BR")} págs`:"",t.page_count&&Number(s.pages_today||0)>0?" · ":"",Number(s.pages_today||0)>0?`${s.pages_today} hoje`:"",r]});if(t.min_toner_pct!==null&&t.min_toner_pct!==void 0){const i=Number(t.min_toner_pct),m=i<=Number(s.toner_crit_pct??5)?"#C81E1E":i<=Number(s.toner_warn_pct??15)?"#D97706":"#1F7A54";return e.jsxs("div",{children:[e.jsxs(dt,{$color:m,children:[e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill",style:{width:`${i}%`}})}),e.jsxs("span",{className:"txt",children:[i,"%"]})]}),o]})}return e.jsxs("div",{children:[e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:t.ipp_ok?"IPP ativo":"Ping / Porta"}),(Number(s.pages_today||0)>0||Number(s.queue_count||0)>0)&&o]})}return s.device_type==="SWITCH"||s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?t.ports_total?e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.76rem"},children:[t.ports_up??0,"/",t.ports_total," portas UP"]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:"ICMP / TCP"}):s.device_type==="UPS"?e.jsxs("div",{style:{fontSize:"0.74rem"},children:[e.jsx("strong",{style:{color:t.on_battery?"#C81E1E":"#166534"},children:t.on_battery?"Em bateria":"Rede elétrica"}),t.battery_pct!==null&&t.battery_pct!==void 0?` · ${t.battery_pct}%`:""]}):e.jsx("span",{style:{color:"#64748B",fontSize:"0.73rem"},children:Array.isArray(t.open_ports)&&t.open_ports.length>0?`Portas ${t.open_ports.slice(0,3).join(", ")}`:"Ping ICMP"})};return e.jsxs(ot,{"data-network-devices-view":"true",children:[e.jsxs(nt,{children:[e.jsxs(ze,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Ativos monitorados"]}),e.jsx("span",{className:"k-val",children:(p==null?void 0:p.total)??D.length}),e.jsxs("span",{className:"k-sub",children:[((Ke=p==null?void 0:p.by_type)==null?void 0:Ke.PRINTER)||0," imp · ",(((Ge=p==null?void 0:p.by_type)==null?void 0:Ge.SWITCH)||0)+(((Ve=p==null?void 0:p.by_type)==null?void 0:Ve.ROUTER)||0)," rede · ",((Qe=p==null?void 0:p.by_type)==null?void 0:Qe.UPS)||0," nobreak"]})]}),e.jsxs(ze,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Online"]}),e.jsx("span",{className:"k-val",children:(p==null?void 0:p.online)??0}),e.jsx("span",{className:"k-sub",children:"Operacionais na LAN"})]}),e.jsxs(ze,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Alertas / Toner"]}),e.jsx("span",{className:"k-val",children:((p==null?void 0:p.warning)??0)+((p==null?void 0:p.critical)??0)}),e.jsxs("span",{className:"k-sub",children:[(p==null?void 0:p.open_alerts)??0," alerta(s) aberto(s)"]})]}),e.jsxs(ze,{$dot:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Offline"]}),e.jsx("span",{className:"k-val",children:(p==null?void 0:p.offline)??0}),e.jsx("span",{className:"k-sub",children:"Após 2 falhas consecutivas"})]}),e.jsxs(ze,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Sondas ativas"]}),e.jsx("span",{className:"k-val",children:(p==null?void 0:p.active_probes)??0}),e.jsxs("span",{className:"k-sub",children:["De ",n.length," unidade(s)"]})]})]}),I&&e.jsx(ge,{$err:I.err,children:I.text}),e.jsxs(it,{children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"ico",children:e.jsx(ea,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar ativo de rede por nome, IP, hostname, modelo ou unidade",placeholder:"Buscar nome, IP, hostname, MAC, modelo ou setor...",value:y,onChange:s=>pe(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:k,onChange:s=>Me(s.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",n.length,")"]}),n.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento",value:S,onChange:s=>Oe(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),Object.entries(be).map(([s,t])=>e.jsx("option",{value:s,children:t.label},s))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:b,onChange:s=>H(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"ONLINE",children:"Online"}),e.jsx("option",{value:"ATTENTION",children:"Atenção / Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"UNKNOWN",children:"Aguardando"})]})]}),e.jsxs("div",{className:"actions",children:[e.jsxs(N,{type:"button",onClick:E,title:"Atualizar lista",children:[e.jsx(ya,{size:14})," Atualizar"]}),$&&e.jsxs(N,{type:"button",onClick:He,"data-netdev-action":"discover",children:[e.jsx(da,{size:14})," Descobrir na LAN"]}),X&&e.jsxs(N,{type:"button",onClick:na,"data-netdev-action":"probes",children:[e.jsx(Ua,{size:14})," Sondas"]}),$&&e.jsxs(N,{type:"button",$primary:!0,onClick:()=>ee(),"data-netdev-action":"create",children:[e.jsx(ca,{size:14})," Cadastrar ativo"]})]})]}),e.jsx(Ca,{children:_e?e.jsx(Aa,{children:e.jsx("p",{children:"Carregando ativos de rede monitorados..."})}):ue.length===0?e.jsxs(Aa,{children:[e.jsx("h3",{children:"Nenhum ativo de rede cadastrado neste filtro"}),e.jsxs("p",{children:["Use ",e.jsx("strong",{children:"Descobrir na LAN"})," para varrer automaticamente impressoras, switches, roteadores e nobreaks através de qualquer estação com PulsoRMMService na unidade — ou cadastre pelo Hostname/Hostport (ideal para DHCP) ou IP privado."]}),$&&e.jsxs("div",{style:{display:"flex",gap:8,marginTop:6},children:[e.jsxs(N,{type:"button",onClick:He,children:[e.jsx(da,{size:14})," Descobrir na LAN"]}),e.jsxs(N,{type:"button",$primary:!0,onClick:()=>ee(),children:[e.jsx(ca,{size:14})," Cadastrar ativo"]})]})]}):e.jsxs(ka,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Endereço (IP / Hostname)"}),e.jsx("th",{children:"Saúde & Métricas"}),e.jsx("th",{children:"Latência / Sonda"}),e.jsx("th",{children:"Status"}),e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:ue.map(s=>{const t=be[s.device_type]||be.OTHER,r=s.maintenance_mode?{label:"Manutenção",bg:"rgba(100,116,139,0.14)",fg:"#334155",dot:"#64748B"}:Na[s.health_status]||Na.UNKNOWN,o=ra[s.unit_id];return e.jsxs("tr",{onClick:()=>L(s.id),"data-netdev-row":s.id,children:[e.jsx("td",{children:e.jsxs(lt,{$tint:t.color,children:[e.jsx("span",{className:"ico-box",children:Ha(s.device_type,16)}),e.jsxs("div",{children:[e.jsx("div",{className:"name",children:s.name}),e.jsxs("div",{className:"meta",children:[t.short,s.vendor||s.model?` · ${[s.vendor,s.model].filter(Boolean).join(" ")}`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:s.unit_name}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B",display:"flex",alignItems:"center",gap:4},children:s.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Ra,{size:11})," ",s.sector_name]}):"Sem setor 3D vinculado"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"monospace",fontWeight:700},children:s.ip_address||s.hostname||"Aguardando DHCP"}),s.hostname&&e.jsx("span",{title:"A sonda acompanha trocas de IP DHCP automaticamente via Hostname/DNS e MAC Address",style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 5px",borderRadius:4,background:"rgba(31, 122, 84, 0.1)",color:"#166534",letterSpacing:"0.02em"},children:"DHCP"})]}),e.jsx("div",{style:{fontFamily:"monospace",fontSize:"0.69rem",color:"#64748B"},children:s.hostname&&s.ip_address?`${s.hostname}${s.mac_address?` · ${s.mac_address}`:""}`:s.mac_address||(s.hostname?"Resolvendo IP via DNS/DHCP":"—")})]}),e.jsx("td",{children:la(s)}),e.jsxs("td",{children:[e.jsx("div",{style:{fontFamily:"monospace",fontWeight:600},children:s.latency_ms!==null&&s.latency_ms!==void 0?`${s.latency_ms} ms`:"—"}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B"},children:o!=null&&o.elected_machine?`Sonda: ${o.elected_machine.hostname}`:"Sem sonda online"})]}),e.jsx("td",{children:e.jsxs(La,{$bg:r.bg,$fg:r.fg,$dot:r.dot,children:[e.jsx("span",{className:"dot"}),r.label]})}),e.jsx("td",{style:{textAlign:"right"},children:$&&e.jsxs(N,{type:"button",style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:i=>ia(i,s.id),children:[e.jsx(ya,{size:12})," Testar"]})})]},s.id)})})]})}),M&&e.jsx(Wa,{token:a,deviceId:M,currentUser:g,syncNonce:De,onClose:()=>L(null),onEditDevice:s=>{L(null),he(s)},onDeletedDevice:()=>{L(null),E()},onUpdatedDevice:()=>E(),onOpenUnitInMap:aa,onOpenProbeMachine:ta}),se&&e.jsx(ha,{onClick:()=>K(!1),children:e.jsxs(ma,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"editor",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:z?`Editar ativo: ${z.name}`:"Cadastrar ativo de rede"}),e.jsx(N,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>K(!1),children:e.jsx(je,{size:14})})]}),e.jsxs("form",{onSubmit:me,children:[e.jsxs("div",{className:"m-body",children:[Be&&e.jsx(ge,{$err:!0,children:Be}),e.jsxs(xa,{children:[e.jsxs("label",{children:["Unidade de saúde *",e.jsxs("select",{required:!0,value:c.unit_id,onChange:s=>v({...c,unit_id:s.target.value,sector_id:""}),children:[e.jsx("option",{value:"",children:"Selecione..."}),n.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Setor no Mapa 3D (opcional)",e.jsxs("select",{value:c.sector_id,onChange:s=>v({...c,sector_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Sem vínculo 3D"}),Fe.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))]})]}),e.jsxs("label",{children:["Tipo de equipamento *",e.jsx("select",{value:c.device_type,onChange:s=>v({...c,device_type:s.target.value}),children:Object.entries(be).map(([s,t])=>e.jsx("option",{value:s,children:t.label},s))})]}),e.jsxs("label",{children:["Nome do equipamento *",e.jsx("input",{required:!0,placeholder:"Ex.: HP LaserJet Recepção ou Switch Core 24P",value:c.name,onChange:s=>v({...c,name:s.target.value})})]}),e.jsxs("label",{children:["Hostname / Hostport (recomendado p/ DHCP)",e.jsx("input",{"data-netdev-field":"hostname",placeholder:"Ex.: NPI112250 ou BRN30055C",value:c.hostname,onChange:s=>v({...c,hostname:s.target.value})})]}),e.jsxs("label",{children:["Endereço IP privado ",c.hostname.trim()?"(opcional)":"*",e.jsx("input",{"data-netdev-field":"ip_address",required:!c.hostname.trim(),placeholder:"Ex.: 10.200.33.50",value:c.ip_address,onChange:s=>v({...c,ip_address:s.target.value})})]}),e.jsxs("div",{className:"full",style:{fontSize:"0.71rem",color:"#475569",background:"rgba(31, 122, 84, 0.06)",border:"1px solid rgba(31, 122, 84, 0.16)",borderRadius:6,padding:"7px 10px",lineHeight:1.4},children:[e.jsx("strong",{children:"Resiliência a DHCP:"})," informe o ",e.jsx("strong",{children:"Hostname/Hostport"})," usado na instalação Windows (ou cadastre via Descoberta LAN). Se o roteador trocar o IP, a sonda local resolve o novo IP automaticamente via DNS/mDNS e MAC Address sem perder o histórico."]}),e.jsxs("label",{children:["Modo de monitoramento",e.jsxs("select",{value:c.check_mode,onChange:s=>v({...c,check_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Ping + TCP + SNMP)"}),e.jsx("option",{value:"PING_SNMP",children:"Ping + SNMP"}),e.jsx("option",{value:"PING_TCP",children:"Ping + Portas TCP"}),e.jsx("option",{value:"PING_ONLY",children:"Somente Ping ICMP"})]})]}),e.jsxs("label",{children:["MAC Address (auto-detectado / rastreamento DHCP)",e.jsx("input",{placeholder:"Ex.: 3C:D9:2B:11:22:33 (preenchido pela sonda)",value:c.mac_address,onChange:s=>v({...c,mac_address:s.target.value})})]}),e.jsxs("label",{children:["Fabricante (opcional)",e.jsx("input",{placeholder:"HP, Brother, TP-Link, Intelbras, APC...",value:c.vendor,onChange:s=>v({...c,vendor:s.target.value})})]}),e.jsxs("label",{children:["Modelo (opcional)",e.jsx("input",{placeholder:"Ex.: LaserJet Pro M404dn / TL-SG1024DE",value:c.model,onChange:s=>v({...c,model:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP (somente leitura)",e.jsx("input",{type:"password",placeholder:z?"(deixe vazio para manter atual)":"public",value:c.snmp_community,onChange:s=>v({...c,snmp_community:s.target.value})})]}),e.jsxs("label",{children:["Intervalo de sondagem (segundos)",e.jsx("input",{type:"number",min:30,max:3600,value:c.poll_interval_sec,onChange:s=>v({...c,poll_interval_sec:s.target.value})})]}),c.device_type==="PRINTER"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Alerta Toner Baixo (%)",e.jsx("input",{type:"number",min:2,max:90,value:c.toner_warn_pct,onChange:s=>v({...c,toner_warn_pct:s.target.value})})]}),e.jsxs("label",{children:["Alerta Toner Crítico (%)",e.jsx("input",{type:"number",min:1,max:80,value:c.toner_crit_pct,onChange:s=>v({...c,toner_crit_pct:s.target.value})})]}),e.jsxs("label",{className:"full check-line",children:[e.jsx("input",{type:"checkbox",checked:c.sync_approved_printer,onChange:s=>v({...c,sync_approved_printer:s.target.checked})}),"Disponibilizar também no catálogo de impressoras homologadas para instalação remota nos PCs da unidade"]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(N,{type:"button",onClick:()=>K(!1),children:"Cancelar"}),e.jsx(N,{type:"submit",$primary:!0,disabled:re,children:re?"Salvando...":z?"Salvar alterações":"Cadastrar e sondar"})]})]})]})}),oe&&e.jsx(ha,{onClick:()=>ne(!1),children:e.jsxs(ma,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"discovery",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Descobrir equipamentos na LAN da unidade"}),e.jsx(N,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>ne(!1),children:e.jsx(je,{size:14})})]}),e.jsxs("div",{className:"m-body",children:[e.jsxs(xa,{children:[e.jsxs("label",{children:["Unidade de saúde",e.jsx("select",{value:R,onChange:s=>{we(s.target.value),P(s.target.value)},children:n.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Sub-rede /24 (opcional — vazio usa a rede da sonda)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:Z,onChange:s=>qe(s.target.value)})]})]}),w&&e.jsx(ge,{$err:!w.elected_machine,children:w.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda Local ativa:"})," ",w.elected_machine.hostname," (",w.elected_machine.ip_address," · v",w.elected_machine.agent_version,")",!w.capable&&e.jsx("span",{children:" — aguarde atualização automática para v2.10.0 para varrer a LAN."})]}):e.jsxs(e.Fragment,{children:[e.jsx(Ka,{size:13,style:{verticalAlign:"middle",marginRight:5}}),"Nenhuma estação ONLINE nesta unidade para executar a varredura local."]})}),ke&&e.jsx(ge,{$err:ke.err,children:ke.text}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"0.76rem",color:"#64748B"},children:oa?"Carregando resultados...":`${G.length} equipamento(s) descoberto(s)`}),e.jsxs(N,{type:"button",$primary:!0,disabled:ie||!(w!=null&&w.elected_machine),onClick:ae,children:[e.jsx(da,{size:14})," ",ie?"Varrendo LAN...":"Iniciar varredura"]})]}),G.length>0&&e.jsx(Ca,{children:e.jsxs(ka,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Tipo / Modelo"}),e.jsx("th",{children:"Portas / SNMP"}),e.jsx("th",{style:{textAlign:"right"},children:"Ação"})]})}),e.jsx("tbody",{children:G.map(s=>{const t=be[s.suggested_type]||be.OTHER;return e.jsxs("tr",{style:{cursor:"default"},children:[e.jsxs("td",{style:{fontFamily:"monospace",fontWeight:700},children:[s.ip_address,s.mac_address&&e.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:s.mac_address})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:t.label}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.vendor,s.model||s.hostname_hint].filter(Boolean).join(" · ")||"—"})]}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:[(s.open_ports||[]).join(", ")||"—",s.snmp_responsive?" · SNMP":""]}),e.jsx("td",{style:{textAlign:"right"},children:s.already_monitored?e.jsxs(La,{$bg:"rgba(31,122,84,0.12)",$fg:"#166534",$dot:"#1F7A54",children:[e.jsx(Ma,{size:11})," Monitorado"]}):e.jsxs(N,{type:"button",$primary:!0,style:{height:28,padding:"0 9px",fontSize:"0.72rem"},onClick:()=>{ne(!1);const r=String(s.hostname_hint||"").trim(),o=/^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$/.test(r)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(r)?r:"";ee({unit_id:Number(R),device_type:s.suggested_type,ip_address:s.ip_address,hostname:o,mac_address:s.mac_address||"",vendor:s.vendor||"",model:s.model||"",name:s.hostname_hint||`${t.short} ${s.vendor||s.ip_address}`.trim()})},children:[e.jsx(ca,{size:12})," Monitorar"]})})]},s.ip_address)})})]})})]}),e.jsx("div",{className:"m-foot",children:e.jsx(N,{type:"button",onClick:()=>ne(!1),children:"Fechar"})})]})}),j&&e.jsx(ha,{onClick:()=>A(!1),children:e.jsxs(ma,{onClick:s=>s.stopPropagation(),"data-netdev-modal":"probe-config",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Configurar Sonda Local por unidade"}),e.jsx(N,{type:"button",style:{height:28,padding:"0 8px"},onClick:()=>A(!1),children:e.jsx(je,{size:14})})]}),e.jsxs("form",{onSubmit:We,children:[e.jsxs("div",{className:"m-body",children:[B&&e.jsx(ge,{$err:B.err,children:B.text}),e.jsxs(xa,{children:[e.jsxs("label",{className:"full",children:["Unidade de saúde",e.jsx("select",{value:Le,onChange:s=>{Ae(s.target.value),Ie(s.target.value)},children:n.map(s=>e.jsx("option",{value:s.id,children:s.name},s.id))})]}),e.jsxs("label",{children:["Modo de eleição da sonda",e.jsxs("select",{value:_.probe_mode,onChange:s=>de({..._,probe_mode:s.target.value}),children:[e.jsx("option",{value:"AUTO",children:"Automático (Failover entre PCs online)"}),e.jsx("option",{value:"PINNED",children:"Estação preferencial (com failover)"})]})]}),e.jsxs("label",{children:["Estação preferencial",e.jsxs("select",{value:_.preferred_machine_id,onChange:s=>de({..._,preferred_machine_id:s.target.value}),disabled:_.probe_mode!=="PINNED",children:[e.jsx("option",{value:"",children:"Automática"}),((x==null?void 0:x.candidates)||[]).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",s.ip_address," · ",s.health_status,")"]},s.id))]})]}),e.jsxs("label",{children:["Sub-rede padrão /24 (opcional)",e.jsx("input",{placeholder:"Ex.: 10.200.33.0/24",value:_.subnet_cidr,onChange:s=>de({..._,subnet_cidr:s.target.value})})]}),e.jsxs("label",{children:["Community SNMP padrão (AES-256-GCM)",e.jsx("input",{type:"password",placeholder:(Ye=x==null?void 0:x.settings)!=null&&Ye.has_default_snmp_community?"(configurada — vazio mantém atual)":"public",value:_.default_snmp_community,onChange:s=>de({..._,default_snmp_community:s.target.value})})]})]}),x&&e.jsx(ge,{$err:!x.elected_machine,children:x.elected_machine?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"Sonda ativa agora:"})," ",x.elected_machine.hostname," (",x.elected_machine.ip_address,") · ",x.online_candidates," ","estação(ões) online disponível(is) para failover."]}):"Nenhuma estação ONLINE nesta unidade no momento."})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(N,{type:"button",onClick:()=>A(!1),children:"Fechar"}),e.jsx(N,{type:"submit",$primary:!0,disabled:Ee,children:Ee?"Salvando...":"Salvar configuração"})]})]})]})})]})}const pt=u.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:a})=>a.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 16px 20px 32px;
    gap: 14px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 28px;
    gap: 12px;
  }
`,ut=u.div`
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
    color: ${({theme:a})=>a.colors.textPrimary};
  }

  p {
    font-size: 0.82rem;
    color: ${({theme:a})=>a.colors.textSecondary};
  }

  .head-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`,ce=u.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:a})=>a.radius.sm};
  border: 1px solid
    ${({$primary:a,theme:n})=>a?n.colors.brandPrimary:n.colors.borderStrong};
  background: ${({$primary:a,theme:n})=>a?n.colors.brandPrimary:n.colors.bgSurface};
  color: ${({$primary:a,theme:n})=>a?"#FFFFFF":n.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:a,theme:n})=>a?n.colors.brandPrimaryHover:n.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Oa=u.section`
  background: ${({theme:a})=>a.colors.bgSurface};
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  border-radius: ${({theme:a})=>a.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,V=u.div`
  padding: 15px 18px;
  border-right: 1px solid ${({theme:a})=>a.colors.borderSubtle};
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
    border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};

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
    color: ${({theme:a})=>a.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$color:a})=>a||"#1E2420"};
  }

  .k-val {
    font-family: ${({theme:a})=>a.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:a})=>a.colors.textPrimary};
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.71rem;
    color: ${({theme:a})=>a.colors.textMuted};
    font-variant-numeric: tabular-nums;
  }
`,ht=u.section`
  background: ${({theme:a})=>a.colors.bgSurface};
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  border-radius: ${({theme:a})=>a.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Pa=u.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-right: 1px solid ${({theme:a})=>a.colors.borderSubtle};

  &:last-child {
    border-right: none;
  }

  @media (max-width: 980px) {
    border-right: none;
    border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};
    &:last-child {
      border-bottom: none;
    }
  }
`,Fa=u.div`
  padding: 13px 18px;
  border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: ${({theme:a})=>a.colors.bgSurfaceSubtle};

  .q-title {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({theme:a})=>a.colors.textPrimary};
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
    font-family: ${({theme:a})=>a.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({theme:a})=>a.colors.textSecondary};
  }
`,ba=u.button`
  border: 1px solid rgba(45, 106, 79, 0.28);
  background: rgba(45, 106, 79, 0.08);
  color: ${({theme:a})=>a.colors.brandPrimary};
  border-radius: 999px;
  padding: 2px 8px;
  font-size: 0.69rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: rgba(45, 106, 79, 0.16);
  }
`,Ia=u.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;

  @media (max-height: 700px) {
    max-height: 192px;
  }
`,za=u.button`
  position: relative;
  width: 100%;
  text-align: left;
  border: none;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  background: ${({$active:a})=>a?"#F1F7F4":"transparent"};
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
    background: ${({$active:a,theme:n})=>a?n.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$active:a,theme:n})=>a?"#E7F2EC":n.colors.bgSurfaceSubtle};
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
    color: ${({theme:a})=>a.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-sub {
    font-family: ${({theme:a})=>a.fonts.mono};
    font-size: 0.68rem;
    color: ${({theme:a})=>a.colors.textMuted};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-total {
    font-family: ${({theme:a})=>a.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:a})=>a.colors.textPrimary};
    flex-shrink: 0;
  }

  .qr-pct {
    font-weight: 500;
    font-size: 0.7rem;
    color: ${({theme:a})=>a.colors.textMuted};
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
    color: ${({theme:a})=>a.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    flex-shrink: 0;
  }
`,mt=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};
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
`,xt=u(Oa)`
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,bt=u.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid
    ${({$open:a,theme:n})=>a?n.colors.brandPrimary:n.colors.borderStrong};
  background: ${({$open:a})=>a?"rgba(45, 106, 79, 0.10)":"transparent"};
  color: ${({$open:a,theme:n})=>a?n.colors.brandPrimary:n.colors.textPrimary};
  font-size: 0.73rem;
  font-weight: 600;
  font-family: ${({theme:a})=>a.fonts.sans};
  cursor: pointer;
  white-space: nowrap;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({theme:a})=>a.colors.brandPrimary};
    color: ${({theme:a})=>a.colors.brandPrimary};
  }

  .sw-cnt {
    font-family: ${({theme:a})=>a.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 700;
  }
`,gt=u.div`
  padding: 12px 16px;
  background: ${({theme:a})=>a.colors.bgSurfaceSubtle};
  border-top: 1px dashed ${({theme:a})=>a.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 8px;

  .swm-head {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:a})=>a.colors.textSecondary};
  }

  .swm-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 8px;
  }
`,ft=u.div`
  padding: 8px 11px;
  border-radius: ${({theme:a})=>a.radius.sm};
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  background: ${({theme:a})=>a.colors.bgSurface};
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
    color: ${({theme:a})=>a.colors.brandPrimary};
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
    color: ${({theme:a})=>a.colors.textSecondary};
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
    font-family: ${({theme:a})=>a.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:a})=>a.colors.textPrimary};
  }
`,Je=u.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:a})=>a?700:500};
  color: ${({$active:a,theme:n})=>a?n.colors.textPrimary:n.colors.textSecondary};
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
    background: ${({$active:a,theme:n})=>a?n.colors.brandPrimary:"transparent"};
    border-radius: 2px 2px 0 0;
  }

  .t-badge {
    font-family: ${({theme:a})=>a.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:a})=>a?"rgba(45, 106, 79, 0.12)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:a,theme:n})=>a?n.colors.brandPrimary:n.colors.textSecondary};
  }
`,ga=u.div`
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
    color: ${({theme:a})=>a.colors.textMuted};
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
    border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
    border-radius: ${({theme:a})=>a.radius.sm};
    background: ${({theme:a})=>a.colors.bgSurface};
    color: ${({theme:a})=>a.colors.textPrimary};
    font-size: 0.78rem;
    padding: 0 10px;

    &:focus {
      outline: none;
      border-color: ${({theme:a})=>a.colors.brandPrimary};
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
`,vt=u.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({theme:a})=>a.radius.sm};
  border: 1px solid
    ${({$active:a})=>a?"rgba(200, 30, 30, 0.48)":"rgba(200, 30, 30, 0.24)"};
  background: ${({$active:a})=>a?"rgba(200, 30, 30, 0.13)":"rgba(200, 30, 30, 0.04)"};
  color: #b91c1c;
  font-size: 0.76rem;
  font-weight: ${({$active:a})=>a?700:600};
  cursor: pointer;
  white-space: nowrap;
  transition: all 140ms ease;

  &:hover {
    background: rgba(200, 30, 30, 0.11);
    border-color: rgba(200, 30, 30, 0.44);
  }
`,fa=u.div`
  background: ${({theme:a})=>a.colors.bgSurface};
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  border-radius: ${({theme:a})=>a.radius.lg};
  overflow: hidden;
`,va=u.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,ja=u.table`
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
    color: ${({theme:a})=>a.colors.textSecondary};
    background: ${({theme:a})=>a.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:a})=>a.colors.borderSubtle};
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
    color: ${({theme:a})=>a.colors.textPrimary};
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    text-align: left;

    &:hover {
      color: ${({theme:a})=>a.colors.brandPrimary};
      text-decoration: underline;
    }
  }

  .sub-line {
    font-size: 0.7rem;
    color: ${({theme:a})=>a.colors.textSecondary};
    margin-top: 2px;
    max-width: 190px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mono {
    font-family: ${({theme:a})=>a.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
  }
`,te=u.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({$bg:a})=>a};
  color: ${({$color:a})=>a};

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`,jt=u.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 4px;
  font-family: ${({theme:a})=>a.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.75rem;
  color: ${({theme:a})=>a.colors.textPrimary};
  cursor: pointer;

  &:hover {
    background: ${({theme:a})=>a.colors.bgSurfaceHover};
    color: ${({theme:a})=>a.colors.brandPrimary};
  }
`,_t=u.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,fe=u.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  background: ${({theme:a})=>a.colors.bgSurface};
  color: ${({$danger:a,$accent:n,theme:g})=>a?g.colors.status.CRITICAL:n?g.colors.brandPrimary:g.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:a,theme:n})=>a?"rgba(200, 30, 30, 0.08)":n.colors.bgSurfaceHover};
    border-color: ${({$danger:a,theme:n})=>a?"rgba(200, 30, 30, 0.32)":n.colors.borderStrong};
    color: ${({$danger:a,theme:n})=>a?n.colors.status.CRITICAL:n.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,ve=u.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:a})=>a.colors.textSecondary};
  font-size: 0.82rem;
`,Ta=u.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Da=u.div`
  width: 100%;
  max-width: 440px;
  background: ${({theme:a})=>a.colors.bgSurface};
  border: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  border-radius: ${({theme:a})=>a.radius.lg};
  box-shadow: ${({theme:a})=>a.shadows.lg};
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
      color: ${({theme:a})=>a.colors.textSecondary};
    }
    select {
      height: 36px;
      border-radius: 7px;
      border: 1px solid ${({theme:a})=>a.colors.borderStrong};
      background: ${({theme:a})=>a.colors.bgSurface};
      color: ${({theme:a})=>a.colors.textPrimary};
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
    border-top: 1px solid ${({theme:a})=>a.colors.borderSubtle};
  }
`,Te={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},yt={hostname:"Hostname",ram_total_mb:"Memória RAM (MB)",ram_total_gb:"Memória RAM (GB)",disk_total_gb:"Disco total (GB)",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"};function Xe(a){let n=String(a??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(n)&&(n=`'${n}`),`"${n.replace(/"/g,'""')}"`}function _a(a){if(!a)return"—";const n=new Date(a);return Number.isNaN(n.getTime())?"—":n.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function St({token:a,units:n=[],allMachines:g=[],networkDevices:De=[],networkSyncNonce:Q=0,softwareSyncNonce:aa=0,latestDiscoveryEvent:ta=null,currentUser:D,latestAgentVersion:U="2.10.0-native-exe",onOpenMachineInMap:p,onOpenUnitInMap:sa,onUpdateLocation:ra,onRevokeMachine:Re,onDeleteMachine:_e,onRefreshFleet:ye}){const[y,pe]=l.useState("EQUIPMENT"),[k,Me]=l.useState(""),[S,Oe]=l.useState("ALL"),[b,H]=l.useState("ALL"),[M,L]=l.useState("ALL"),[I,W]=l.useState("ALL"),[se,K]=l.useState("ALL"),[z,Ne]=l.useState("ALL"),[c,v]=l.useState(""),[re,Se]=l.useState([]),[Be,Y]=l.useState(!1),[oe,ne]=l.useState(""),[R,we]=l.useState([]),[Z,qe]=l.useState({distinct_titles:0,total_installations:0,inventoried_machines:0,total_machines:0,user_scope_installations:0}),[oa,$e]=l.useState(!1),[ie,le]=l.useState(""),[G,Ce]=l.useState("ALL"),[w,Ue]=l.useState("ALL"),[ke,T]=l.useState(null),[j,A]=l.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[Le,Ae]=l.useState(null),[x,O]=l.useState({open:!1,machine:null,busy:!1,error:""}),_=(D==null?void 0:D.role)==="ADMIN_N2",de=_||(D==null?void 0:D.role)==="TECH_N1",Ee=async()=>{if(a){Y(!0);try{const t=await q.getInventoryChanges(a,{limit:150});Se(t.changes||[])}catch{Se([])}finally{Y(!1)}}};l.useEffect(()=>{Ee()},[a]);const Pe=async()=>{if(a){$e(!0);try{const t=await q.getFleetSoftware(a,{unitId:G!=="ALL"?G:null,scope:w!=="ALL"?w:null});we(Array.isArray(t==null?void 0:t.catalog)?t.catalog:[]),t!=null&&t.summary&&qe(t.summary)}catch{we([])}finally{$e(!1)}}};l.useEffect(()=>{Pe()},[a,G,w,aa]);const B=l.useMemo(()=>{const t=ie.trim().toLowerCase();return t?R.filter(r=>{const o=(r.versions||[]).join(" "),i=(r.machines||[]).map(f=>f.hostname).join(" ");return`${r.software_name||""} ${r.publisher||""} ${o} ${i}`.toLowerCase().includes(t)}):R},[R,ie]),J=l.useMemo(()=>{const t=new Map;for(const r of n){const o=Sa(r),i=t.get(o)||{key:o,label:rt(o),count:0};i.count+=1,t.set(o,i)}return[...t.values()].sort((r,o)=>r.key===wa?1:o.key===wa?-1:r.label.localeCompare(o.label,"pt-BR"))},[n]),$=l.useMemo(()=>S==="ALL"?n:n.filter(t=>Sa(t)===S),[n,S]),X=l.useMemo(()=>new Set($.map(t=>Number(t.id))),[$]),E=l.useMemo(()=>g.filter(t=>!Number(t.is_revoked)),[g]),Fe=l.useMemo(()=>g.filter(t=>Number(t.is_revoked)),[g]),ue=l.useMemo(()=>{const t=new Map;for(const r of $)t.set(Number(r.id),{id:Number(r.id),name:h(r.name),code:r.code||"",neighborhood:Ga(r),total:0,normal:0,warning:0,critical:0,offline:0});for(const r of E){const o=Number(r.unit_id);if(S!=="ALL"&&!X.has(o))continue;t.has(o)||t.set(o,{id:o,name:h(r.unit_name||`Unidade #${o}`),code:"",neighborhood:h(r.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const i=t.get(o);i.total+=1,r.health_status==="CRITICAL"?i.critical+=1:r.health_status==="WARNING"?i.warning+=1:r.health_status==="OFFLINE"?i.offline+=1:i.normal+=1}return Array.from(t.values()).sort((r,o)=>o.total-r.total||r.name.localeCompare(o.name))},[$,E,S,X]),ee=l.useMemo(()=>{const t=new Map,r=b==="ALL"?$:$.filter(o=>Number(o.id)===Number(b));for(const o of r)for(const i of o.sectors||[])t.set(Number(i.id),{id:Number(i.id),unitId:Number(o.id),unitName:h(o.name),name:h(i.name),code:i.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const o of E){if(S!=="ALL"&&!X.has(Number(o.unit_id))||b!=="ALL"&&Number(o.unit_id)!==Number(b))continue;const i=Number(o.sector_id);t.has(i)||t.set(i,{id:i,unitId:Number(o.unit_id),unitName:h(o.unit_name||""),name:h(o.sector_name||`Setor #${i}`),code:o.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const m=t.get(i);m.total+=1,o.health_status==="CRITICAL"?m.critical+=1:o.health_status==="WARNING"?m.warning+=1:o.health_status==="OFFLINE"?m.offline+=1:m.normal+=1}return Array.from(t.values()).sort((o,i)=>i.total-o.total||o.name.localeCompare(i.name))},[$,E,b,S,X]),he=Math.max(1,...ue.map(t=>t.total)),me=Math.max(1,...ee.map(t=>t.total)),P=l.useMemo(()=>{let t=0,r=0,o=0,i=0,m=0,f=0;for(const F of E){const d=pa(F);d==="LAPTOP"?f+=1:d==="DESKTOP"&&(m+=1),F.health_status==="OFFLINE"?o+=1:(t+=1,(F.health_status==="WARNING"||F.health_status==="CRITICAL")&&(r+=1)),F.agent_version&&Ze(F.agent_version,U)&&(i+=1)}return{total:E.length,online:t,attention:r,offline:o,outdated:i,desktops:m,laptops:f}},[E,U]),He=l.useMemo(()=>{if(b==="ALL")return $.flatMap(r=>(r.sectors||[]).map(o=>({...o,unitName:h(r.name)})));const t=$.find(r=>Number(r.id)===Number(b));return((t==null?void 0:t.sectors)||[]).map(r=>({...r,unitName:h(t.name)}))},[$,b]),ae=l.useMemo(()=>{const t=k.trim().toLowerCase();return g.filter(r=>{if(S!=="ALL"&&!X.has(Number(r.unit_id))||b!=="ALL"&&Number(r.unit_id)!==Number(b)||M!=="ALL"&&Number(r.sector_id)!==Number(M))return!1;if(I==="REVOKED"){if(!Number(r.is_revoked))return!1}else if(Number(r.is_revoked)||I!=="ALL"&&r.health_status!==I)return!1;if(se!=="ALL"&&pa(r)!==se)return!1;if(z==="OUTDATED"){if(!Ze(r.agent_version,U))return!1}else if(z==="CURRENT"&&Ze(r.agent_version,U))return!1;return!(t&&![r.hostname,ua(r),r.ip_address,r.mac_address,r.serial_number,r.cpu_model,r.model,r.hardware_model,r.os_version,r.unit_name,r.unit_neighborhood,r.sector_name,r.sector_code].map(i=>h(String(i||"")).toLowerCase()).join(" ").includes(t))})},[g,S,X,b,M,I,se,z,k,U]),Ie=l.useMemo(()=>{const t=oe.trim().toLowerCase();return t?re.filter(r=>[r.hostname,r.unit_name,r.sector_name,r.field_name,r.old_value,r.new_value].map(o=>h(String(o||"")).toLowerCase()).join(" ").includes(t)):re},[re,oe]),na=S!=="ALL"||b!=="ALL"||M!=="ALL"||I!=="ALL"||se!=="ALL"||z!=="ALL"||k.trim().length>0,We=b!=="ALL"?n.find(t=>Number(t.id)===Number(b)):null;function ia(t,r){var o;r&&((o=navigator.clipboard)==null||o.writeText(String(r)).catch(()=>{}),v(t),setTimeout(()=>v(i=>i===t?"":i),1400))}function la(){const t=["Hostname","Tipo","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],r=ae.map(d=>{var C;return[d.hostname,ua(d),h(d.unit_name||""),h(d.sector_name||""),d.sector_code||"",((C=Te[d.health_status])==null?void 0:C.label)||d.health_status,Number(d.is_revoked)?"Sim":"Nao",d.ip_address||"",d.mac_address||"",d.os_version||"",d.model||d.hardware_model||"",d.serial_number||"",d.cpu_model||"",d.ram_total_mb?Math.round(Number(d.ram_total_mb)/1024):d.ram_total_gb||"",d.disk_total_gb||"",Number(d.cpu_usage_pct||0).toFixed(1),Number(d.ram_usage_pct||0).toFixed(1),Number(d.disk_usage_pct||0).toFixed(1),d.agent_version||"",_a(d.last_seen_at)]}),o=[t.map(Xe).join(";"),...r.map(d=>d.map(Xe).join(";"))],i=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(i),f=document.createElement("a");f.href=m;const F=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-inventario-${F}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function Ke(){const t=["Programa","Fabricante","Versoes Detectadas","Escopo","Qtd Estacoes","Tamanho Medio (MB)","Estacoes Instaladas"],r=B.map(d=>[h(d.software_name||""),h(d.publisher||"Nao informado"),(d.versions||[]).join(" | ")||"—",(d.scopes||[]).map(C=>C==="USER"?"Usuario":"Sistema").join(" + ")||"Sistema",d.machine_count||0,Number(d.avg_size_kb)>0?(Number(d.avg_size_kb)/1024).toFixed(1):"",(d.machines||[]).map(C=>`${C.hostname}${C.version?` [v${C.version}]`:""}`).join(", ")]),o=[t.map(Xe).join(";"),...r.map(d=>d.map(Xe).join(";"))],i=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),m=window.URL.createObjectURL(i),f=document.createElement("a");f.href=m;const F=new Date().toISOString().slice(0,10);f.download=`pulso-rmm-softwares-${F}.csv`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(m),4e3)}function Ge(t){var r;A({open:!0,machine:t,unitId:String(t.unit_id||((r=n[0])==null?void 0:r.id)||""),sectorId:String(t.sector_id||""),busy:!1,error:""})}async function Ve(){if(!j.machine||!j.unitId||!j.sectorId){A(t=>({...t,error:"Selecione a unidade e o setor de destino."}));return}A(t=>({...t,busy:!0,error:""}));try{await ra(j.machine.id,{unitId:Number(j.unitId),sectorId:Number(j.sectorId)}),A({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(t){A(r=>({...r,busy:!1,error:t.message||"Não foi possível mover a estação."}))}}async function Qe(){if(!(!x.machine||!_e)){O(t=>({...t,busy:!0,error:""}));try{await _e(x.machine.id,{permanent:!0}),O({open:!1,machine:null,busy:!1,error:""})}catch(t){O(r=>({...r,busy:!1,error:t.message||"Não foi possível excluir definitivamente a estação."}))}}}async function Ye(t){if(Re){Ae(t.id);try{await Re(t.id,!Number(t.is_revoked))}finally{Ae(null)}}}const s=n.find(t=>Number(t.id)===Number(j.unitId));return e.jsxs(pt,{children:[e.jsxs(ut,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware, softwares instalados e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(ce,{type:"button",onClick:()=>{ye==null||ye(),Ee(),Pe()},title:"Sincronizar inventário, softwares e histórico agora",children:[e.jsx(ya,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(ce,{type:"button",$primary:!0,onClick:y==="SOFTWARE"?Ke:la,disabled:y==="SOFTWARE"?B.length===0:ae.length===0,title:y==="SOFTWARE"?"Exportar catálogo de softwares filtrados em CSV (compatível com Excel)":"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Va,{size:14}),e.jsxs("span",{children:["Exportar CSV (",y==="SOFTWARE"?B.length:ae.length,")"]})]})]})]}),e.jsx(mt,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(Je,{type:"button","data-inventory-tab":"EQUIPMENT",$active:y==="EQUIPMENT",onClick:()=>pe("EQUIPMENT"),children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"t-badge",children:ae.length})]}),e.jsxs(Je,{type:"button","data-inventory-tab":"SOFTWARE",$active:y==="SOFTWARE",onClick:()=>pe("SOFTWARE"),children:[e.jsx("span",{children:"Softwares"}),e.jsx("span",{className:"t-badge",children:Z.distinct_titles})]}),e.jsxs(Je,{type:"button","data-inventory-tab":"NETWORK_DEVICES",$active:y==="NETWORK_DEVICES",onClick:()=>pe("NETWORK_DEVICES"),children:[e.jsx("span",{children:"Ativos de Rede"}),e.jsx("span",{className:"t-badge",children:De.length})]}),e.jsxs(Je,{type:"button","data-inventory-tab":"CHANGES",$active:y==="CHANGES",onClick:()=>pe("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),e.jsx("span",{className:"t-badge",children:re.length})]})]})}),y!=="NETWORK_DEVICES"&&y!=="SOFTWARE"&&e.jsxs(e.Fragment,{children:[e.jsxs(Oa,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(V,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:P.total}),e.jsxs("span",{className:"k-sub",children:[P.desktops," Desk · ",P.laptops," Note · ",n.length," ",n.length===1?"unidade":"unidades"]})]}),e.jsxs(V,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:P.online}),e.jsx("span",{className:"k-sub",children:P.total?`${Math.round(P.online/P.total*100)}% da frota`:"—"})]}),e.jsxs(V,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:P.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(V,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:P.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(V,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:P.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",U.split("-")[0]]})]})]}),e.jsxs(ht,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(Pa,{children:[e.jsxs(Fa,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Qa,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[b!=="ALL"&&e.jsx(ba,{type:"button",onClick:()=>{H("ALL"),L("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[ue.length," unidades"]})]})]}),e.jsx(Ia,{children:ue.map(t=>{const r=String(t.id)===String(b),o=P.total>0?Math.round(t.total/P.total*100):0,i=t.normal+t.warning+t.critical;return e.jsxs(za,{type:"button",$active:r,onClick:()=>{r?(H("ALL"),L("ALL")):(H(String(t.id)),L("ALL"))},title:`Clique para filtrar estações de ${t.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:t.name}),(t.neighborhood||t.code)&&e.jsxs("span",{className:"qr-sub",children:[t.neighborhood||t.code,t.neighborhood&&t.code?` · ${t.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[t.total," ",t.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[o,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${t.normal/he*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${t.warning/he*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${t.critical/he*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${t.offline/he*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:t.total===0?"Sem estações":`${i} on · ${t.offline} off`})]})]},t.id)})})]}),e.jsxs(Pa,{children:[e.jsxs(Fa,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Ya,{size:14}),e.jsx("span",{children:We?`Setores — ${h(We.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[M!=="ALL"&&e.jsx(ba,{type:"button",onClick:()=>L("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[ee.length," setores"]})]})]}),e.jsx(Ia,{children:ee.length===0?e.jsx(ve,{children:"Nenhum setor cadastrado nesta unidade."}):ee.map(t=>{const r=String(t.id)===String(M),o=t.normal+t.warning+t.critical;return e.jsxs(za,{type:"button",$active:r,onClick:()=>{r?L("ALL"):(H(String(t.unitId)),L(String(t.id)))},title:`Clique para filtrar estações do setor ${t.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:t.name}),e.jsxs("span",{className:"qr-sub",children:[t.code,b==="ALL"&&t.unitName?` · ${t.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[t.total," ",t.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${t.normal/me*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${t.warning/me*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${t.critical/me*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${t.offline/me*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:t.total===0?"Vazio":`${o} on · ${t.offline} off`})]})]},t.id)})})]})]})]}),y==="NETWORK_DEVICES"?e.jsx(ct,{token:a,units:n,currentUser:D,networkSyncNonce:Q,latestDiscoveryEvent:ta,onOpenUnitInMap:sa,onOpenMachineInMap:t=>{const r=g.find(o=>Number(o.id)===Number(t));r&&p&&p(r)}}):y==="SOFTWARE"?e.jsxs(e.Fragment,{children:[e.jsxs(xt,{"aria-label":"Resumo de softwares instalados na frota",children:[e.jsxs(V,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Programas distintos"]}),e.jsx("span",{className:"k-val",children:B.length}),e.jsx("span",{className:"k-sub",children:"Catálogo consolidado por título e fabricante"})]}),e.jsxs(V,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de instalações"]}),e.jsx("span",{className:"k-val",children:Z.total_installations}),e.jsx("span",{className:"k-sub",children:"Ocorrências somadas nas estações filtradas"})]}),e.jsxs(V,{$color:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Estações sincronizadas"]}),e.jsxs("span",{className:"k-val",children:[Z.inventoried_machines,"/",Z.total_machines]}),e.jsx("span",{className:"k-sub",children:"Máquinas com coleta de softwares ativa (v2.15+)"})]}),e.jsxs(V,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Perfil do usuário"]}),e.jsx("span",{className:"k-val",children:Z.user_scope_installations}),e.jsx("span",{className:"k-sub",children:"Instalados em AppData / perfil local (HKU)"})]})]}),e.jsxs(ga,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(ea,{size:14})}),e.jsx("input",{type:"text","data-fleet-software-search":"true","aria-label":"Buscar software instalado na frota",placeholder:"Buscar por nome do programa, fabricante, versão ou hostname...",value:ie,onChange:t=>le(t.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar softwares por unidade","data-fleet-software-unit":"true",value:G,onChange:t=>{Ce(t.target.value),T(null)},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",n.length,")"]}),n.map(t=>e.jsx("option",{value:String(t.id),children:h(t.name)},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar softwares por escopo de instalação","data-fleet-software-scope":"true",value:w,onChange:t=>{Ue(t.target.value),T(null)},children:[e.jsx("option",{value:"ALL",children:"Todos os escopos"}),e.jsx("option",{value:"MACHINE",children:"Sistema (HKLM 64/32-bit)"}),e.jsx("option",{value:"USER",children:"Perfil do usuário (AppData)"})]}),(ie.trim()||G!=="ALL"||w!=="ALL")&&e.jsxs(ce,{type:"button",onClick:()=>{le(""),Ce("ALL"),Ue("ALL"),T(null)},children:[e.jsx(je,{size:13}),e.jsx("span",{children:"Limpar filtros"})]})]}),e.jsx(fa,{"data-fleet-software-table":"true",children:e.jsx(va,{children:oa?e.jsx(ve,{children:"Carregando catálogo de softwares instalados na frota..."}):B.length===0?e.jsx(ve,{children:R.length===0?"Nenhum software inventariado ainda. Assim que as estações atualizarem automaticamente para o agente v2.15.0 (OTA), os programas aparecerão aqui.":"Nenhum software corresponde aos filtros selecionados."}):e.jsxs(ja,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Programa"}),e.jsx("th",{children:"Fabricante"}),e.jsx("th",{children:"Versões detectadas"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Tamanho médio"}),e.jsx("th",{style:{textAlign:"right"},children:"Estações"})]})}),e.jsx("tbody",{children:B.map(t=>{const r=ke===t.key,o=t.versions||[],i=o.length===0?"—":o.length<=2?o.map(d=>`v${d}`).join(", "):`v${o[0]} (+${o.length-1} versões)`,m=(t.scopes||[]).includes("USER"),f=(t.scopes||[]).includes("MACHINE"),F=Number(t.avg_size_kb)>0?`${(Number(t.avg_size_kb)/1024).toFixed(Number(t.avg_size_kb)>=10240?0:1)} MB`:"—";return e.jsxs(Za.Fragment,{children:[e.jsxs("tr",{"data-fleet-software-row":"true",onClick:()=>T(d=>d===t.key?null:t.key),style:{cursor:"pointer"},children:[e.jsx("td",{style:{fontWeight:700,color:"#1E2420"},children:h(t.software_name)}),e.jsx("td",{style:{color:"#526058"},children:h(t.publisher||"Não informado")}),e.jsx("td",{className:"mono",title:o.join(", "),children:i}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,flexWrap:"wrap"},children:[f&&e.jsx(te,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:"Sistema"}),m&&e.jsx(te,{$bg:"rgba(180,83,9,0.10)",$color:"#B45309",children:"Usuário"})]})}),e.jsx("td",{className:"mono",children:F}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs(bt,{type:"button","data-software-expand-btn":"true",$open:r,onClick:d=>{d.stopPropagation(),T(C=>C===t.key?null:t.key)},children:[r?e.jsx(Ja,{size:13}):e.jsx(Xa,{size:13}),e.jsx("span",{className:"sw-cnt",children:t.machine_count}),e.jsx("span",{children:t.machine_count===1?"estação":"estações"})]})})]}),r&&e.jsx("tr",{"data-fleet-software-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsxs(gt,{children:[e.jsxs("div",{className:"swm-head",children:["Instalado em ",t.machines.length," ",t.machines.length===1?"estação":"estações"," — clique no hostname para abrir no Mapa 3D:"]}),e.jsx("div",{className:"swm-grid",children:t.machines.map((d,C)=>{const xe=Te[d.health_status]||Te.OFFLINE;return e.jsxs(ft,{"data-software-machine-card":"true",children:[e.jsxs("div",{className:"swm-left",children:[e.jsx("button",{type:"button",className:"swm-host",onClick:()=>{const Ba=g.find(qa=>Number(qa.id)===Number(d.machine_id))||{id:d.machine_id,unit_id:d.unit_id,sector_id:d.sector_id,hostname:d.hostname};p==null||p(Ba)},title:`Abrir ${d.hostname} no Mapa 3D`,children:d.hostname}),e.jsxs("span",{className:"swm-loc",children:[h(d.unit_name||"Unidade")," ·"," ",h(d.sector_name||"Setor")]})]}),e.jsxs("div",{className:"swm-right",children:[e.jsx("span",{className:"swm-ver",children:d.version?`v${d.version}`:"Sem versão"}),e.jsx(te,{$bg:xe.bg,$color:xe.color,children:xe.label})]})]},`${d.machine_id}-${C}`)})})]})})})]},t.key)})})]})})})]}):y==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(ga,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(ea,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, IP, MAC, serial, modelo ou CPU...",value:k,onChange:t=>Me(t.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:S,onChange:t=>{Oe(t.target.value),H("ALL"),L("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",J.length,")"]}),J.map(t=>e.jsxs("option",{value:t.key,children:[t.label," (",t.count,")"]},t.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:b,onChange:t=>{H(t.target.value),L("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),$.map(t=>e.jsx("option",{value:String(t.id),children:h(t.name)},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:M,onChange:t=>L(t.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),He.map(t=>e.jsxs("option",{value:String(t.id),children:[h(t.name),b==="ALL"?` (${t.unitName})`:""]},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status","data-inventory-filter":"status",value:I,onChange:t=>W(t.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"NORMAL",children:"Online"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsxs("option",{value:"REVOKED",children:["Revogados (",Fe.length,")"]})]}),e.jsxs(vt,{type:"button","data-inventory-revoked-btn":"true",$active:I==="REVOKED",onClick:()=>W(t=>t==="REVOKED"?"ALL":"REVOKED"),title:"Exibir estações removidas do painel ou com credencial revogada",children:[e.jsx($a,{size:13}),e.jsxs("span",{children:["Revogados (",Fe.length,")"]})]}),e.jsxs("select",{"aria-label":"Filtrar por tipo de equipamento","data-inventory-filter":"chassis",value:se,onChange:t=>K(t.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os tipos"}),e.jsx("option",{value:"DESKTOP",children:"Desktop"}),e.jsx("option",{value:"LAPTOP",children:"Notebook"}),e.jsx("option",{value:"MINI_PC",children:"Mini PC"}),e.jsx("option",{value:"ALL_IN_ONE",children:"All-in-One"}),e.jsx("option",{value:"SERVER",children:"Servidor"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:z,onChange:t=>Ne(t.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),na&&e.jsx(ba,{type:"button",onClick:()=>{Me(""),Oe("ALL"),H("ALL"),L("ALL"),W("ALL"),K("ALL"),Ne("ALL")},children:"Limpar filtros"})]}),e.jsx(fa,{children:e.jsx(va,{children:ae.length===0?e.jsx(ve,{children:I==="REVOKED"&&Fe.length===0?"Nenhuma estação removida ou revogada no momento.":"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(ja,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:ae.map(t=>{const r=Te[t.health_status]||Te.OFFLINE,o=t.agent_version&&Ze(t.agent_version,U),i=!!Number(t.is_revoked),m=pa(t),f=ua(m),F=`ip-${t.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>!i&&(p==null?void 0:p(t)),style:i?{cursor:"default"}:void 0,title:i?"Estação revogada (clique em Reativar para voltar ao Mapa 3D)":"Abrir esta estação no mapa",children:[e.jsx("span",{children:t.hostname}),e.jsx(te,{$bg:m==="LAPTOP"?"rgba(37, 99, 235, 0.11)":m==="SERVER"?"rgba(124, 58, 237, 0.11)":"rgba(100, 116, 139, 0.11)",$color:m==="LAPTOP"?"#1D4ED8":m==="SERVER"?"#6D28D9":"#475569",children:f}),i&&e.jsx(te,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:t.os_version||"",children:t.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:h(t.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[h(t.sector_name||"—"),t.sector_code?` · ${t.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(te,{$bg:r.bg,$color:r.color,children:[e.jsx("i",{}),r.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(t.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(t.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(t.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(jt,{type:"button",onClick:()=>ia(F,t.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:t.ip_address||"—"}),c===F?e.jsx(Ma,{size:12}):e.jsx(et,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:t.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const d=t.ram_total_mb?Math.round(Number(t.ram_total_mb)/1024):t.ram_total_gb||null,C=t.model||t.hardware_model||t.cpu_model||"—",xe=[d?`${d}GB RAM`:null,t.disk_total_gb?`${t.disk_total_gb}GB${t.disk_type&&t.disk_type!=="UNKNOWN"?` ${t.disk_type}`:""}`:null,t.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${C}${t.cpu_model&&C!==t.cpu_model?` · ${t.cpu_model}`:""}`,children:C}),e.jsx("div",{className:"sub-line mono",title:xe,children:xe||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(te,{$bg:o?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:o?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(t.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:_a(t.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(_t,{children:[!i&&e.jsxs(fe,{type:"button",$accent:!0,onClick:()=>p==null?void 0:p(t),title:"Focar estação no mapa",children:[e.jsx(Ra,{size:12}),e.jsx("span",{children:"Mapa"})]}),!i&&de&&e.jsxs(fe,{type:"button",onClick:()=>Ge(t),title:"Mover estação de unidade ou setor",children:[e.jsx(at,{size:12}),e.jsx("span",{children:"Mover"})]}),_&&e.jsxs(fe,{type:"button","data-inventory-reactivate-btn":i?"true":void 0,$danger:!i,$accent:i,disabled:Le===t.id,onClick:()=>Ye(t),title:i?"Reativar comunicação do agente e restaurar no Mapa 3D":"Revogar credencial do agente",children:[i?e.jsx(tt,{size:12}):e.jsx($a,{size:12}),e.jsx("span",{children:i?"Reativar":"Revogar"})]}),i&&_&&_e&&e.jsxs(fe,{type:"button","data-inventory-perm-delete-btn":"true",$danger:!0,onClick:()=>O({open:!0,machine:t,busy:!1,error:""}),title:"Excluir definitivamente esta estação e todo o histórico do banco",children:[e.jsx(st,{size:12}),e.jsx("span",{children:"Excluir definitivamente"})]})]})})]},t.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(ga,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(ea,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:oe,onChange:t=>ne(t.target.value)})]})}),e.jsx(fa,{children:e.jsx(va,{children:Be?e.jsx(ve,{children:"Carregando histórico de alterações de hardware..."}):Ie.length===0?e.jsx(ve,{children:"Nenhuma troca de componente ou alteração de hardware registrada até o momento."}):e.jsxs(ja,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Campo alterado"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:Ie.map(t=>e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:_a(t.changed_at)}),e.jsx("td",{style:{fontWeight:700},children:t.hostname||`PC #${t.machine_id}`}),e.jsxs("td",{children:[h(t.unit_name||"—"),t.sector_name?` · ${h(t.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(te,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:yt[t.field_name]||t.field_name})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:t.old_value||"—"})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:t.new_value||"—"})]})]},t.id))})]})})})]}),j.open&&j.machine&&e.jsx(Ta,{onClick:()=>!j.busy&&A({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(Da,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",j.machine.hostname]}),e.jsx(fe,{type:"button",onClick:()=>A({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(je,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:j.unitId,onChange:t=>{const r=t.target.value,o=n.find(i=>Number(i.id)===Number(r));A(i=>{var m,f;return{...i,unitId:r,sectorId:String(((f=(m=o==null?void 0:o.sectors)==null?void 0:m[0])==null?void 0:f.id)||"")}})},children:n.map(t=>e.jsx("option",{value:String(t.id),children:h(t.name)},t.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:j.sectorId,onChange:t=>A(r=>({...r,sectorId:t.target.value})),children:((s==null?void 0:s.sectors)||[]).map(t=>e.jsxs("option",{value:String(t.id),children:[h(t.name)," (",t.code,")"]},t.id))})]}),j.error&&e.jsx("div",{className:"m-err",children:j.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ce,{type:"button",disabled:j.busy,onClick:()=>A({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(ce,{type:"button",$primary:!0,disabled:j.busy,onClick:Ve,children:j.busy?"Movendo...":"Salvar localização"})]})]})}),x.open&&x.machine&&e.jsx(Ta,{onClick:()=>!x.busy&&O({open:!1,machine:null,busy:!1,error:""}),children:e.jsxs(Da,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar exclusão definitiva de estação",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Excluir definitivamente ",x.machine.hostname,"?"]}),e.jsx(fe,{type:"button",onClick:()=>!x.busy&&O({open:!1,machine:null,busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(je,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.8rem",color:"#526058",lineHeight:1.45},children:["Esta ação apaga permanentemente o cadastro de"," ",e.jsx("strong",{children:x.machine.hostname}),", telemetria, mensagens e lista de softwares do banco de dados. Se não tiver certeza, clique em ",e.jsx("strong",{children:"Reativar"})," ","para restaurar a estação."]}),x.error&&e.jsx("div",{className:"m-err",children:x.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ce,{type:"button",disabled:x.busy,onClick:()=>O({open:!1,machine:null,busy:!1,error:""}),children:"Cancelar"}),e.jsx(ce,{type:"button","data-inventory-confirm-perm-delete":"true",style:{background:"#C81E1E",borderColor:"#C81E1E",color:"#FFFFFF"},disabled:x.busy,onClick:Qe,children:x.busy?"Excluindo...":"Excluir definitivamente"})]})]})})]})}export{St as InventoryView};
