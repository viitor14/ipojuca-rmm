import{r as d,z as pe,N as he,A as Re,f as c,B as T,j as e,C as Be,E as Me,G as De,H as Oe,J as xe,K as Ue,L as Ge,O as He,P as Qe,Q as We,T as Ke,U as Ve,V as Je,X as Xe,g as l}from"./index-aINqPnPk.js";const Ye=l.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:r})=>r.colors.textPrimary};
`,Ze=l.div`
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
    color: ${({theme:r})=>r.colors.textPrimary};
  }

  p {
    font-size: 0.82rem;
    color: ${({theme:r})=>r.colors.textSecondary};
  }

  .head-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`,R=l.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:r})=>r.radius.sm};
  border: 1px solid
    ${({$primary:r,theme:s})=>r?s.colors.brandPrimary:s.colors.borderStrong};
  background: ${({$primary:r,theme:s})=>r?s.colors.brandPrimary:s.colors.bgSurface};
  color: ${({$primary:r,theme:s})=>r?"#FFFFFF":s.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:r,theme:s})=>r?s.colors.brandPrimaryHover:s.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,eo=l.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,I=l.div`
  padding: 15px 18px;
  border-right: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  .k-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$color:r})=>r||"#1E2420"};
  }

  .k-val {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:r})=>r.colors.textPrimary};
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.71rem;
    color: ${({theme:r})=>r.colors.textMuted};
    font-variant-numeric: tabular-nums;
  }
`,oo=l.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,me=l.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-right: 1px solid ${({theme:r})=>r.colors.borderSubtle};

  &:last-child {
    border-right: none;
  }

  @media (max-width: 980px) {
    border-right: none;
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    &:last-child {
      border-bottom: none;
    }
  }
`,be=l.div`
  padding: 13px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};

  .q-title {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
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
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textSecondary};
  }
`,W=l.button`
  border: 1px solid rgba(45, 106, 79, 0.28);
  background: rgba(45, 106, 79, 0.08);
  color: ${({theme:r})=>r.colors.brandPrimary};
  border-radius: 999px;
  padding: 2px 8px;
  font-size: 0.69rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: rgba(45, 106, 79, 0.16);
  }
`,ge=l.div`
  display: flex;
  flex-direction: column;
  max-height: 274px;
  overflow-y: auto;
`,fe=l.button`
  position: relative;
  width: 100%;
  text-align: left;
  border: none;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  background: ${({$active:r})=>r?"#F1F7F4":"transparent"};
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
    background: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$active:r,theme:s})=>r?"#E7F2EC":s.colors.bgSurfaceSubtle};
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
    color: ${({theme:r})=>r.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-sub {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-size: 0.68rem;
    color: ${({theme:r})=>r.colors.textMuted};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-total {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
    flex-shrink: 0;
  }

  .qr-pct {
    font-weight: 500;
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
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
    color: ${({theme:r})=>r.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    flex-shrink: 0;
  }
`,ro=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  flex-wrap: wrap;

  .tabs-left {
    display: flex;
    align-items: center;
    gap: 20px;
  }
`,je=l.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:r})=>r?700:500};
  color: ${({$active:r,theme:s})=>r?s.colors.textPrimary:s.colors.textSecondary};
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
    background: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:"transparent"};
    border-radius: 2px 2px 0 0;
  }

  .t-badge {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:r})=>r?"rgba(45, 106, 79, 0.12)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.textSecondary};
  }
`,ve=l.div`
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
    color: ${({theme:r})=>r.colors.textMuted};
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
    border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    border-radius: ${({theme:r})=>r.radius.sm};
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textPrimary};
    font-size: 0.78rem;
    padding: 0 10px;

    &:focus {
      outline: none;
      border-color: ${({theme:r})=>r.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.1);
    }
  }

  input {
    width: 100%;
    padding-left: 32px;
  }
`,ye=l.div`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Ne=l.div`
  width: 100%;
  overflow-x: auto;
`,we=l.table`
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
    color: ${({theme:r})=>r.colors.textSecondary};
    background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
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
    color: ${({theme:r})=>r.colors.textPrimary};
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    text-align: left;

    &:hover {
      color: ${({theme:r})=>r.colors.brandPrimary};
      text-decoration: underline;
    }
  }

  .sub-line {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textSecondary};
    margin-top: 2px;
    max-width: 190px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mono {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
  }
`,B=l.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`,to=l.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 4px;
  font-family: ${({theme:r})=>r.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.75rem;
  color: ${({theme:r})=>r.colors.textPrimary};
  cursor: pointer;

  &:hover {
    background: ${({theme:r})=>r.colors.bgSurfaceHover};
    color: ${({theme:r})=>r.colors.brandPrimary};
  }
`,ao=l.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`,M=l.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,$accent:s,theme:x})=>r?x.colors.status.CRITICAL:s?x.colors.brandPrimary:x.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.08)":s.colors.bgSurfaceHover};
    border-color: ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.32)":s.colors.borderStrong};
    color: ${({$danger:r,theme:s})=>r?s.colors.status.CRITICAL:s.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,D=l.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:r})=>r.colors.textSecondary};
  font-size: 0.82rem;
`,so=l.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,no=l.div`
  width: 100%;
  max-width: 440px;
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  box-shadow: ${({theme:r})=>r.shadows.lg};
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
      color: ${({theme:r})=>r.colors.textSecondary};
    }
    select {
      height: 36px;
      border-radius: 7px;
      border: 1px solid ${({theme:r})=>r.colors.borderStrong};
      background: ${({theme:r})=>r.colors.bgSurface};
      color: ${({theme:r})=>r.colors.textPrimary};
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
    border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  }
`,K={NORMAL:{label:"Online",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"},WARNING:{label:"Atenção",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"},CRITICAL:{label:"Crítico",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"},OFFLINE:{label:"Offline",color:"#64748B",bg:"rgba(100, 116, 139, 0.12)"}},io={hostname:"Hostname",ram_total_mb:"Memória RAM (MB)",ram_total_gb:"Memória RAM (GB)",disk_total_gb:"Disco total (GB)",disk_type:"Tipo de disco",cpu_model:"Processador",manufacturer:"Fabricante",model:"Modelo do equipamento",hardware_model:"Modelo do equipamento",serial_number:"Número de série",mac_address:"Endereço MAC",os_version:"Sistema Operacional",agent_uuid:"Rebind de agente"};function _e(r){let s=String(r??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(s)&&(s=`'${s}`),`"${s.replace(/"/g,'""')}"`}function V(r){if(!r)return"—";const s=new Date(r);return Number.isNaN(s.getTime())?"—":s.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function co({token:r,units:s=[],allMachines:x=[],currentUser:_,latestAgentVersion:y="2.7.0-native-exe",onOpenMachineInMap:$,onUpdateLocation:$e,onRevokeMachine:J,onRefreshFleet:O}){const[U,X]=d.useState("EQUIPMENT"),[F,Y]=d.useState(""),[m,Z]=d.useState("ALL"),[p,N]=d.useState("ALL"),[w,f]=d.useState("ALL"),[L,ee]=d.useState("ALL"),[C,oe]=d.useState("ALL"),[Le,re]=d.useState(""),[E,te]=d.useState([]),[Se,ae]=d.useState(!1),[G,ke]=d.useState(""),[h,j]=d.useState({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),[Ce,se]=d.useState(null),ne=(_==null?void 0:_.role)==="ADMIN_N2",Ae=ne||(_==null?void 0:_.role)==="TECH_N1",ie=async()=>{if(r){ae(!0);try{const o=await Je.getInventoryChanges(r,{limit:150});te(o.changes||[])}catch{te([])}finally{ae(!1)}}};d.useEffect(()=>{ie()},[r]);const le=d.useMemo(()=>{const o=new Map;for(const t of s){const a=pe(t),n=o.get(a)||{key:a,label:Xe(a),count:0};n.count+=1,o.set(a,n)}return[...o.values()].sort((t,a)=>t.key===he?1:a.key===he?-1:t.label.localeCompare(a.label,"pt-BR"))},[s]),b=d.useMemo(()=>m==="ALL"?s:s.filter(o=>pe(o)===m),[s,m]),S=d.useMemo(()=>new Set(b.map(o=>Number(o.id))),[b]),H=d.useMemo(()=>{const o=new Map;for(const t of b)o.set(Number(t.id),{id:Number(t.id),name:c(t.name),code:t.code||"",neighborhood:Re(t),total:0,normal:0,warning:0,critical:0,offline:0});for(const t of x){const a=Number(t.unit_id);if(m!=="ALL"&&!S.has(a))continue;o.has(a)||o.set(a,{id:a,name:c(t.unit_name||`Unidade #${a}`),code:"",neighborhood:c(t.unit_neighborhood||""),total:0,normal:0,warning:0,critical:0,offline:0});const n=o.get(a);n.total+=1,t.health_status==="CRITICAL"?n.critical+=1:t.health_status==="WARNING"?n.warning+=1:t.health_status==="OFFLINE"?n.offline+=1:n.normal+=1}return Array.from(o.values()).sort((t,a)=>a.total-t.total||t.name.localeCompare(a.name))},[b,x,m,S]),z=d.useMemo(()=>{const o=new Map,t=p==="ALL"?b:b.filter(a=>Number(a.id)===Number(p));for(const a of t)for(const n of a.sectors||[])o.set(Number(n.id),{id:Number(n.id),unitId:Number(a.id),unitName:c(a.name),name:c(n.name),code:n.code||"",total:0,normal:0,warning:0,critical:0,offline:0});for(const a of x){if(m!=="ALL"&&!S.has(Number(a.unit_id))||p!=="ALL"&&Number(a.unit_id)!==Number(p))continue;const n=Number(a.sector_id);o.has(n)||o.set(n,{id:n,unitId:Number(a.unit_id),unitName:c(a.unit_name||""),name:c(a.sector_name||`Setor #${n}`),code:a.sector_code||"",total:0,normal:0,warning:0,critical:0,offline:0});const u=o.get(n);u.total+=1,a.health_status==="CRITICAL"?u.critical+=1:a.health_status==="WARNING"?u.warning+=1:a.health_status==="OFFLINE"?u.offline+=1:u.normal+=1}return Array.from(o.values()).sort((a,n)=>n.total-a.total||a.name.localeCompare(n.name))},[b,x,p,m,S]),q=Math.max(1,...H.map(o=>o.total)),P=Math.max(1,...z.map(o=>o.total)),v=d.useMemo(()=>{let o=0,t=0,a=0,n=0;for(const u of x)u.health_status==="OFFLINE"?a+=1:(o+=1,(u.health_status==="WARNING"||u.health_status==="CRITICAL")&&(t+=1)),u.agent_version&&T(u.agent_version,y)&&(n+=1);return{total:x.length,online:o,attention:t,offline:a,outdated:n}},[x,y]),Ie=d.useMemo(()=>{if(p==="ALL")return b.flatMap(t=>(t.sectors||[]).map(a=>({...a,unitName:c(t.name)})));const o=b.find(t=>Number(t.id)===Number(p));return((o==null?void 0:o.sectors)||[]).map(t=>({...t,unitName:c(o.name)}))},[b,p]),k=d.useMemo(()=>{const o=F.trim().toLowerCase();return x.filter(t=>{if(m!=="ALL"&&!S.has(Number(t.unit_id))||p!=="ALL"&&Number(t.unit_id)!==Number(p)||w!=="ALL"&&Number(t.sector_id)!==Number(w))return!1;if(L==="REVOKED"){if(!Number(t.is_revoked))return!1}else if(L!=="ALL"&&t.health_status!==L)return!1;if(C==="OUTDATED"){if(!T(t.agent_version,y))return!1}else if(C==="CURRENT"&&T(t.agent_version,y))return!1;return!(o&&![t.hostname,t.ip_address,t.mac_address,t.serial_number,t.cpu_model,t.model,t.hardware_model,t.os_version,t.unit_name,t.unit_neighborhood,t.sector_name,t.sector_code].map(n=>c(String(n||"")).toLowerCase()).join(" ").includes(o))})},[x,m,S,p,w,L,C,F,y]),de=d.useMemo(()=>{const o=G.trim().toLowerCase();return o?E.filter(t=>[t.hostname,t.unit_name,t.sector_name,t.field_name,t.old_value,t.new_value].map(a=>c(String(a||"")).toLowerCase()).join(" ").includes(o)):E},[E,G]),Fe=m!=="ALL"||p!=="ALL"||w!=="ALL"||L!=="ALL"||C!=="ALL"||F.trim().length>0,ce=p!=="ALL"?s.find(o=>Number(o.id)===Number(p)):null;function Ee(o,t){var a;t&&((a=navigator.clipboard)==null||a.writeText(String(t)).catch(()=>{}),re(o),setTimeout(()=>re(n=>n===o?"":n),1400))}function ze(){const o=["Hostname","Unidade","Setor","Codigo Setor","Status","Revogado","IPv4","MAC","Sistema Operacional","Modelo","Numero de Serie","Processador","RAM Total (GB)","Disco Total (GB)","CPU (%)","RAM (%)","Disco (%)","Versao Agente","Ultima Comunicacao"],t=k.map(i=>{var ue;return[i.hostname,c(i.unit_name||""),c(i.sector_name||""),i.sector_code||"",((ue=K[i.health_status])==null?void 0:ue.label)||i.health_status,Number(i.is_revoked)?"Sim":"Nao",i.ip_address||"",i.mac_address||"",i.os_version||"",i.model||i.hardware_model||"",i.serial_number||"",i.cpu_model||"",i.ram_total_mb?Math.round(Number(i.ram_total_mb)/1024):i.ram_total_gb||"",i.disk_total_gb||"",Number(i.cpu_usage_pct||0).toFixed(1),Number(i.ram_usage_pct||0).toFixed(1),Number(i.disk_usage_pct||0).toFixed(1),i.agent_version||"",V(i.last_seen_at)]}),a=[o.map(_e).join(";"),...t.map(i=>i.map(_e).join(";"))],n=new Blob([`\uFEFF${a.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),u=window.URL.createObjectURL(n),g=document.createElement("a");g.href=u;const A=new Date().toISOString().slice(0,10);g.download=`pulso-rmm-inventario-${A}.csv`,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>window.URL.revokeObjectURL(u),4e3)}function qe(o){var t;j({open:!0,machine:o,unitId:String(o.unit_id||((t=s[0])==null?void 0:t.id)||""),sectorId:String(o.sector_id||""),busy:!1,error:""})}async function Pe(){if(!h.machine||!h.unitId||!h.sectorId){j(o=>({...o,error:"Selecione a unidade e o setor de destino."}));return}j(o=>({...o,busy:!0,error:""}));try{await $e(h.machine.id,{unitId:Number(h.unitId),sectorId:Number(h.sectorId)}),j({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""})}catch(o){j(t=>({...t,busy:!1,error:o.message||"Não foi possível mover a estação."}))}}async function Te(o){if(J){se(o.id);try{await J(o.id,!Number(o.is_revoked))}finally{se(null)}}}const Q=s.find(o=>Number(o.id)===Number(h.unitId));return e.jsxs(Ye,{children:[e.jsxs(Ze,{children:[e.jsxs("div",{className:"head-copy",children:[e.jsx("h1",{children:"Inventário da frota"}),e.jsx("p",{children:"Quantitativo de estações por unidade e setor, especificações de hardware e histórico de alterações."})]}),e.jsxs("div",{className:"head-actions",children:[e.jsxs(R,{type:"button",onClick:()=>{O==null||O(),ie()},title:"Sincronizar inventário e histórico agora",children:[e.jsx(Be,{size:14}),e.jsx("span",{children:"Atualizar"})]}),e.jsxs(R,{type:"button",$primary:!0,onClick:ze,disabled:k.length===0,title:"Exportar estações filtradas em CSV (compatível com Excel)",children:[e.jsx(Me,{size:14}),e.jsxs("span",{children:["Exportar CSV (",k.length,")"]})]})]})]}),e.jsxs(eo,{"aria-label":"Resumo quantitativo da frota",children:[e.jsxs(I,{$color:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Total de estações"]}),e.jsx("span",{className:"k-val",children:v.total}),e.jsxs("span",{className:"k-sub",children:[s.length," ",s.length===1?"unidade":"unidades"]})]}),e.jsxs(I,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Online"]}),e.jsx("span",{className:"k-val",children:v.online}),e.jsx("span",{className:"k-sub",children:v.total?`${Math.round(v.online/v.total*100)}% da frota`:"—"})]}),e.jsxs(I,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),e.jsx("span",{className:"k-val",children:v.attention}),e.jsx("span",{className:"k-sub",children:"Uso elevado ou falha ativa"})]}),e.jsxs(I,{$color:"#64748B",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Offline"]}),e.jsx("span",{className:"k-val",children:v.offline}),e.jsx("span",{className:"k-sub",children:"Sem heartbeat recente"})]}),e.jsxs(I,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Agentes desatualizados"]}),e.jsx("span",{className:"k-val",children:v.outdated}),e.jsxs("span",{className:"k-sub",children:["Versão oficial v",y.split("-")[0]]})]})]}),e.jsxs(oo,{"aria-label":"Quantitativo de computadores por unidade e setor",children:[e.jsxs(me,{children:[e.jsxs(be,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(De,{size:14}),e.jsx("span",{children:"Quantitativo por unidade"})]}),e.jsxs("div",{className:"q-meta",children:[p!=="ALL"&&e.jsx(W,{type:"button",onClick:()=>{N("ALL"),f("ALL")},children:"Todas"}),e.jsxs("span",{className:"q-count",children:[H.length," unidades"]})]})]}),e.jsx(ge,{children:H.map(o=>{const t=String(o.id)===String(p),a=v.total>0?Math.round(o.total/v.total*100):0,n=o.normal+o.warning+o.critical;return e.jsxs(fe,{type:"button",$active:t,onClick:()=>{t?(N("ALL"),f("ALL")):(N(String(o.id)),f("ALL"))},title:`Clique para filtrar estações de ${o.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:o.name}),(o.neighborhood||o.code)&&e.jsxs("span",{className:"qr-sub",children:[o.neighborhood||o.code,o.neighborhood&&o.code?` · ${o.code}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[o.total," ",o.total===1?"PC":"PCs",e.jsxs("span",{className:"qr-pct",children:[a,"%"]})]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${o.normal/q*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.warning/q*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.critical/q*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.offline/q*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:o.total===0?"Sem estações":`${n} on · ${o.offline} off`})]})]},o.id)})})]}),e.jsxs(me,{children:[e.jsxs(be,{children:[e.jsxs("div",{className:"q-title",children:[e.jsx(Oe,{size:14}),e.jsx("span",{children:ce?`Setores — ${c(ce.name)}`:"Quantitativo por setor"})]}),e.jsxs("div",{className:"q-meta",children:[w!=="ALL"&&e.jsx(W,{type:"button",onClick:()=>f("ALL"),children:"Limpar setor"}),e.jsxs("span",{className:"q-count",children:[z.length," setores"]})]})]}),e.jsx(ge,{children:z.length===0?e.jsx(D,{children:"Nenhum setor cadastrado nesta unidade."}):z.map(o=>{const t=String(o.id)===String(w),a=o.normal+o.warning+o.critical;return e.jsxs(fe,{type:"button",$active:t,onClick:()=>{t?f("ALL"):(N(String(o.unitId)),f(String(o.id)))},title:`Clique para filtrar estações do setor ${o.name}`,children:[e.jsxs("div",{className:"qr-top",children:[e.jsxs("div",{className:"qr-name-wrap",children:[e.jsx("span",{className:"qr-name",children:o.name}),e.jsxs("span",{className:"qr-sub",children:[o.code,p==="ALL"&&o.unitName?` · ${o.unitName}`:""]})]}),e.jsxs("span",{className:"qr-total",children:[o.total," ",o.total===1?"PC":"PCs"]})]}),e.jsxs("div",{className:"qr-bar-row",children:[e.jsxs("div",{className:"qr-track",children:[e.jsx("div",{className:"qr-seg",style:{width:`${o.normal/P*100}%`,background:"#2D6A4F"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.warning/P*100}%`,background:"#B45309"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.critical/P*100}%`,background:"#C81E1E"}}),e.jsx("div",{className:"qr-seg",style:{width:`${o.offline/P*100}%`,background:"#94A3B8"}})]}),e.jsx("span",{className:"qr-breakdown",children:o.total===0?"Vazio":`${a} on · ${o.offline} off`})]})]},o.id)})})]})]}),e.jsx(ro,{children:e.jsxs("div",{className:"tabs-left",children:[e.jsxs(je,{type:"button",$active:U==="EQUIPMENT",onClick:()=>X("EQUIPMENT"),children:[e.jsx("span",{children:"Equipamentos"}),e.jsx("span",{className:"t-badge",children:k.length})]}),e.jsxs(je,{type:"button",$active:U==="CHANGES",onClick:()=>X("CHANGES"),children:[e.jsx("span",{children:"Alterações de hardware"}),e.jsx("span",{className:"t-badge",children:E.length})]})]})}),U==="EQUIPMENT"?e.jsxs(e.Fragment,{children:[e.jsxs(ve,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(xe,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar estação por hostname, IP, MAC, serial ou CPU",placeholder:"Buscar hostname, IP, MAC, serial, modelo ou CPU...",value:F,onChange:o=>Y(o.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por bairro","data-inventory-filter":"neighborhood",value:m,onChange:o=>{Z(o.target.value),N("ALL"),f("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todos os bairros (",le.length,")"]}),le.map(o=>e.jsxs("option",{value:o.key,children:[o.label," (",o.count,")"]},o.key))]}),e.jsxs("select",{"aria-label":"Filtrar por unidade",value:p,onChange:o=>{N(o.target.value),f("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),b.map(o=>e.jsx("option",{value:String(o.id),children:c(o.name)},o.id))]}),e.jsxs("select",{"aria-label":"Filtrar por setor",value:w,onChange:o=>f(o.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os setores"}),Ie.map(o=>e.jsxs("option",{value:String(o.id),children:[c(o.name),p==="ALL"?` (${o.unitName})`:""]},o.id))]}),e.jsxs("select",{"aria-label":"Filtrar por status",value:L,onChange:o=>ee(o.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos os status"}),e.jsx("option",{value:"NORMAL",children:"Online"}),e.jsx("option",{value:"WARNING",children:"Atenção"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"OFFLINE",children:"Offline"}),e.jsx("option",{value:"REVOKED",children:"Revogados"})]}),e.jsxs("select",{"aria-label":"Filtrar por versão do agente",value:C,onChange:o=>oe(o.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as versões"}),e.jsx("option",{value:"CURRENT",children:"Agente atualizado"}),e.jsx("option",{value:"OUTDATED",children:"Agente desatualizado"})]}),Fe&&e.jsx(W,{type:"button",onClick:()=>{Y(""),Z("ALL"),N("ALL"),f("ALL"),ee("ALL"),oe("ALL")},children:"Limpar filtros"})]}),e.jsx(ye,{children:e.jsx(Ne,{children:k.length===0?e.jsx(D,{children:"Nenhuma estação corresponde aos filtros atuais."}):e.jsxs(we,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Status & Recursos"}),e.jsx("th",{children:"IPv4 / MAC"}),e.jsx("th",{children:"Hardware"}),e.jsx("th",{children:"Agente"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:k.map(o=>{const t=K[o.health_status]||K.OFFLINE,a=o.agent_version&&T(o.agent_version,y),n=!!Number(o.is_revoked),u=`ip-${o.id}`;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("button",{type:"button",className:"host-btn",onClick:()=>$==null?void 0:$(o),title:"Abrir esta estação no mapa",children:[e.jsx("span",{children:o.hostname}),n&&e.jsx(B,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogado"})]}),e.jsx("div",{className:"sub-line",title:o.os_version||"",children:o.os_version||"Windows"})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:c(o.unit_name||"—")}),e.jsxs("div",{className:"sub-line",children:[c(o.sector_name||"—"),o.sector_code?` · ${o.sector_code}`:""]})]}),e.jsxs("td",{children:[e.jsxs(B,{$bg:t.bg,$color:t.color,children:[e.jsx("i",{}),t.label]}),e.jsxs("div",{className:"sub-line mono",children:["CPU ",Number(o.cpu_usage_pct||0).toFixed(0),"% · RAM"," ",Number(o.ram_usage_pct||0).toFixed(0),"% · DSK"," ",Number(o.disk_usage_pct||0).toFixed(0),"%"]})]}),e.jsxs("td",{children:[e.jsxs(to,{type:"button",onClick:()=>Ee(u,o.ip_address),title:"Copiar endereço IPv4",children:[e.jsx("span",{children:o.ip_address||"—"}),Le===u?e.jsx(Ue,{size:12}):e.jsx(Ge,{size:12})]}),e.jsx("div",{className:"sub-line mono",children:o.mac_address||"—"})]}),e.jsx("td",{children:(()=>{const g=o.ram_total_mb?Math.round(Number(o.ram_total_mb)/1024):o.ram_total_gb||null,A=o.model||o.hardware_model||o.cpu_model||"—",i=[g?`${g}GB RAM`:null,o.disk_total_gb?`${o.disk_total_gb}GB${o.disk_type&&o.disk_type!=="UNKNOWN"?` ${o.disk_type}`:""}`:null,o.serial_number||null].filter(Boolean).join(" · ");return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"175px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500},title:`${A}${o.cpu_model&&A!==o.cpu_model?` · ${o.cpu_model}`:""}`,children:A}),e.jsx("div",{className:"sub-line mono",title:i,children:i||"—"})]})})()}),e.jsxs("td",{children:[e.jsx(B,{$bg:a?"rgba(180,83,9,0.11)":"rgba(45,106,79,0.09)",$color:a?"#B45309":"#2D6A4F",children:e.jsx("span",{className:"mono",style:{fontSize:"0.68rem"},children:String(o.agent_version||"—").replace(/-native-exe$/i,"")})}),e.jsx("div",{className:"sub-line",children:V(o.last_seen_at)})]}),e.jsx("td",{children:e.jsxs(ao,{children:[e.jsxs(M,{type:"button",$accent:!0,onClick:()=>$==null?void 0:$(o),title:"Focar estação no mapa",children:[e.jsx(He,{size:12}),e.jsx("span",{children:"Mapa"})]}),Ae&&e.jsxs(M,{type:"button",onClick:()=>qe(o),title:"Mover estação de unidade ou setor",children:[e.jsx(Qe,{size:12}),e.jsx("span",{children:"Mover"})]}),ne&&e.jsxs(M,{type:"button",$danger:!n,$accent:n,disabled:Ce===o.id,onClick:()=>Te(o),title:n?"Reativar comunicação do agente":"Revogar credencial do agente",children:[n?e.jsx(We,{size:12}):e.jsx(Ke,{size:12}),e.jsx("span",{children:n?"Reativar":"Revogar"})]})]})})]},o.id)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsx(ve,{children:e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(xe,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alterações de hardware",placeholder:"Filtrar por hostname, unidade, campo ou valor...",value:G,onChange:o=>ke(o.target.value)})]})}),e.jsx(ye,{children:e.jsx(Ne,{children:Se?e.jsx(D,{children:"Carregando histórico de alterações de hardware..."}):de.length===0?e.jsx(D,{children:"Nenhuma troca de componente ou alteração de hardware registrada até o momento."}):e.jsxs(we,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Campo alterado"}),e.jsx("th",{children:"Antes → Depois"})]})}),e.jsx("tbody",{children:de.map(o=>e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:V(o.changed_at)}),e.jsx("td",{style:{fontWeight:700},children:o.hostname||`PC #${o.machine_id}`}),e.jsxs("td",{children:[c(o.unit_name||"—"),o.sector_name?` · ${c(o.sector_name)}`:""]}),e.jsx("td",{children:e.jsx(B,{$bg:"rgba(45,106,79,0.09)",$color:"#2D6A4F",children:io[o.field_name]||o.field_name})}),e.jsxs("td",{className:"mono",children:[e.jsx("span",{style:{color:"#64748B"},children:o.old_value||"—"})," → ",e.jsx("span",{style:{color:"#1E2420",fontWeight:700},children:o.new_value||"—"})]})]},o.id))})]})})})]}),h.open&&h.machine&&e.jsx(so,{onClick:()=>!h.busy&&j({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:e.jsxs(no,{onClick:o=>o.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:["Mover ",h.machine.hostname]}),e.jsx(M,{type:"button",onClick:()=>j({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),"aria-label":"Fechar",children:e.jsx(Ve,{size:13})})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-unit",children:"Unidade de destino"}),e.jsx("select",{id:"inv-move-unit",value:h.unitId,onChange:o=>{const t=o.target.value,a=s.find(n=>Number(n.id)===Number(t));j(n=>{var u,g;return{...n,unitId:t,sectorId:String(((g=(u=a==null?void 0:a.sectors)==null?void 0:u[0])==null?void 0:g.id)||"")}})},children:s.map(o=>e.jsx("option",{value:String(o.id),children:c(o.name)},o.id))})]}),e.jsxs("div",{className:"m-field",children:[e.jsx("label",{htmlFor:"inv-move-sector",children:"Setor de destino"}),e.jsx("select",{id:"inv-move-sector",value:h.sectorId,onChange:o=>j(t=>({...t,sectorId:o.target.value})),children:((Q==null?void 0:Q.sectors)||[]).map(o=>e.jsxs("option",{value:String(o.id),children:[c(o.name)," (",o.code,")"]},o.id))})]}),h.error&&e.jsx("div",{className:"m-err",children:h.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(R,{type:"button",disabled:h.busy,onClick:()=>j({open:!1,machine:null,unitId:"",sectorId:"",busy:!1,error:""}),children:"Cancelar"}),e.jsx(R,{type:"button",$primary:!0,disabled:h.busy,onClick:Pe,children:h.busy?"Movendo...":"Salvar localização"})]})]})})]})}export{co as InventoryView};
