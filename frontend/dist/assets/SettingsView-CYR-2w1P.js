import{r as p,A as P,f as w,j as e,E as Ar,J as xe,a2 as _e,l as Re,o as qr,a1 as Pe,u as Or,ab as He,a3 as We,Q as le,m as nr,P as je,ac as ue,h as n,ad as Fr,ae as Gr,a0 as Rr,Z as Tr,aa as Br,n as Ve,I as Dr,af as Hr,ag as cr,ah as Wr,ai as Se,B as Vr}from"./index-pmycE1ao.js";import{R as Ur}from"./RemoteRecordingPlayerModal-B9b5hZAI.js";const Kr={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},pr={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},Yr=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Qr=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Te=n.div`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  padding: 13px 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;

  .kpi-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textSecondary};
  }
  .kpi-val {
    font-size: 1.32rem;
    font-weight: 700;
    font-family: ${({theme:r})=>r.fonts.mono};
    letter-spacing: -0.02em;
    color: ${({$tone:r,theme:a})=>r||a.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,Xr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Jr=n.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  p {
    font-size: 0.76rem;
    color: ${({theme:r})=>r.colors.textSecondary};
    margin-top: 2px;
  }
`,Zr=n.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,eo=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,ro=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,oo=n.button`
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:r,theme:a})=>r?a.colors.brandPrimary:a.colors.borderSubtle};
  background: ${({$active:r,theme:a})=>r?a.colors.brandPrimarySubtle:a.colors.bgSurface};
  color: ${({$active:r,theme:a})=>r?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
    color: ${({theme:r})=>r.colors.textPrimary};
  }
`,pe=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: ${({theme:r})=>r.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    filter: brightness(0.95);
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,K=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 7px;
  border: 1px solid ${({$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.28)":a.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,theme:a})=>r?"#C81E1E":a.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.06)":a.colors.bgSurfaceHover};
    color: ${({$danger:r,theme:a})=>r?"#B91C1C":a.colors.textPrimary};
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,ke=n.div`
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.78rem;
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({$type:r})=>r==="error"?"rgba(200, 30, 30, 0.08)":r==="success"?"rgba(45, 106, 79, 0.10)":"rgba(15, 23, 42, 0.04)"};
  color: ${({$type:r,theme:a})=>r==="error"?"#B91C1C":r==="success"?"#1F513B":a.colors.textSecondary};
  border: 1px solid
    ${({$type:r,theme:a})=>r==="error"?"rgba(200, 30, 30, 0.22)":r==="success"?"rgba(45, 106, 79, 0.22)":a.colors.borderSubtle};
`,ao=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,so=n.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:r,theme:a})=>r?"#F8F9F7":a.colors.bgSurface};
  opacity: ${({$paused:r})=>r?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,to=n.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,io=n.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;

  .p-title-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  h3 {
    font-size: 0.88rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
  }
  .p-desc {
    font-size: 0.76rem;
    color: ${({theme:r})=>r.colors.textSecondary};
  }
  .p-target {
    font-size: 0.74rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,$e=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$bg:r})=>r||"rgba(15, 23, 42, 0.06)"};
  color: ${({$color:r,theme:a})=>r||a.colors.textPrimary};
  white-space: nowrap;
`,Ke=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Ce=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:r})=>r==="allow"?"rgba(45, 106, 79, 0.10)":r==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:r})=>r==="allow"?"#1F513B":r==="app"?"#9A3412":"#991B1B"};
`,Ye=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,no=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:r})=>r.colors.textMuted};
`,lo=n.div`
  padding: 28px 20px;
  text-align: center;
  border: 1px dashed ${({theme:r})=>r.colors.borderStrong};
  border-radius: 10px;
  color: ${({theme:r})=>r.colors.textSecondary};

  h3 {
    font-size: 0.9rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
    margin-bottom: 4px;
  }
  p {
    font-size: 0.78rem;
    max-width: 480px;
    margin: 0 auto 14px;
    line-height: 1.45;
  }
`,Be=n.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,De=n.div`
  width: min(760px, 100%);
  max-height: calc(100vh - 40px);
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 12px;
  box-shadow: 0 22px 50px rgba(15, 23, 20, 0.22);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .m-head {
    padding: 15px 20px;
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    h3 {
      font-size: 0.96rem;
      font-weight: 700;
    }
  }
  .m-body {
    padding: 18px 20px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .m-foot {
    padding: 13px 20px;
    border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    background: #f8f9f7;
  }
`,Ee=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,Q=n.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 0.74rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
  }
  .hint {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
  input,
  select,
  textarea {
    width: 100%;
    padding: 8px 10px;
    border-radius: 7px;
    border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    background: #ffffff;
    color: ${({theme:r})=>r.colors.textPrimary};
    font-size: 0.8rem;
    font-family: inherit;
  }
  textarea {
    min-height: 70px;
    resize: vertical;
    font-family: ${({theme:r})=>r.fonts.mono};
    font-size: 0.75rem;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: ${({theme:r})=>r.colors.brandPrimary};
  }
`,Qe=n.div`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 9px;
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: #fbfcfa;

  .sec-title {
    font-size: 0.79rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
`,co=n.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:r,$tone:a,theme:$})=>r?a==="app"?"#B45309":$.colors.brandPrimary:$.colors.borderSubtle};
  background: ${({$active:r,$tone:a,theme:$})=>r?a==="app"?"rgba(180, 83, 9, 0.12)":$.colors.brandPrimarySubtle:"#FFFFFF"};
  color: ${({$active:r,$tone:a,theme:$})=>r?a==="app"?"#9A3412":$.colors.brandPrimary:$.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
  }
`,Xe=n.label`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.76rem;
  color: ${({theme:r})=>r.colors.textPrimary};
  cursor: pointer;

  input {
    margin-top: 2px;
    accent-color: #2d6a4f;
  }
  span.sub {
    display: block;
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,po=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,xr=n.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 11px 12px;
  font-size: 0.8rem;
  font-weight: ${({$active:r})=>r?700:600};
  color: ${({$active:r,theme:a})=>r?a.colors.brandPrimary:a.colors.textSecondary};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: ${({$active:r,theme:a})=>r?a.colors.brandPrimary:"transparent"};
  }

  &:hover {
    color: ${({$active:r,theme:a})=>r?a.colors.brandPrimary:a.colors.textPrimary};
  }
`,xo=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,uo=n.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({theme:r})=>r.colors.bgSurface};
  display: flex;
  flex-direction: column;
  gap: 10px;

  .cat-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }
  .cat-title-row {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  h3 {
    font-size: 0.88rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
  }
  .cat-desc {
    font-size: 0.74rem;
    color: ${({theme:r})=>r.colors.textSecondary};
    margin-top: 2px;
  }
  .cat-meta {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
    margin-top: 2px;
  }
`,Je=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,Ze=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 5px;
  background: #ffffff;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-family: ${({theme:r})=>r.fonts.mono};
  font-size: 0.69rem;
  color: ${({theme:r})=>r.colors.textPrimary};

  button {
    border: none;
    background: transparent;
    color: #9ca3af;
    cursor: pointer;
    padding: 0 1px;
    display: inline-flex;
    align-items: center;
    line-height: 1;
    &:hover {
      color: #c81e1e;
    }
  }
`,mo=n.div`
  display: inline-flex;
  align-items: stretch;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid
    ${({$active:r,theme:a})=>r?a.colors.brandPrimary:a.colors.borderSubtle};
  background: ${({$active:r,theme:a})=>r?a.colors.brandPrimarySubtle:"#FFFFFF"};

  .cat-main-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: none;
    background: transparent;
    color: ${({$active:r,theme:a})=>r?a.colors.brandPrimary:a.colors.textSecondary};
    font-size: 0.74rem;
    font-weight: ${({$active:r})=>r?700:500};
    cursor: pointer;
  }
  .cat-eye-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 7px;
    border: none;
    border-left: 1px solid
      ${({$active:r,theme:a})=>r?"rgba(45, 106, 79, 0.25)":a.colors.borderSubtle};
    background: ${({$inspected:r})=>r?"rgba(45, 106, 79, 0.16)":"transparent"};
    color: ${({$inspected:r,theme:a})=>r?a.colors.brandPrimary:a.colors.textMuted};
    cursor: pointer;
    &:hover {
      background: rgba(45, 106, 79, 0.12);
      color: ${({theme:r})=>r.colors.brandPrimary};
    }
  }
`,ho=n.div`
  margin-top: 6px;
  padding: 10px 12px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 8px;

  .ip-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 0.74rem;
    color: ${({theme:r})=>r.colors.textPrimary};
  }
  .ip-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
`,Ne=n.button`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: #ffffff;
  color: ${({theme:r})=>r.colors.brandPrimary};
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;

  &:hover {
    background: ${({theme:r})=>r.colors.brandPrimarySubtle};
  }
`;function ur(r=null){return r?{mode:"CREATE",id:null,name:`Política — ${r.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(r.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function ne(r){return String(r||"").split(/[\n,;]+/).map(a=>a.trim()).filter(Boolean)}function go({token:r,isAdmin:a,units:$=[],allMachines:m=[],policySyncNonce:S=0,presetMachine:I=null,onClearPresetMachine:z=null}){const[F,W]=p.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[f,R]=p.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[Z,ee]=p.useState(!1),[L,h]=p.useState("POLICIES"),[C,O]=p.useState("ALL"),[B,y]=p.useState({type:"",text:""}),[_,Y]=p.useState(null),[x,N]=p.useState(null),[M,g]=p.useState(null),[k,D]=p.useState(null),[G,s]=p.useState(!1),[t,A]=p.useState(null),[c,j]=p.useState(null),[T,re]=p.useState(null),U=p.useCallback(async()=>{if(r){ee(!0);try{const[o,i]=await Promise.all([P.getPolicyCatalog(r),P.getPolicies(r)]);o&&W(o),i&&R(i)}catch(o){y({type:"error",text:o.message||"Falha ao carregar políticas de bloqueio."})}finally{ee(!1)}}},[r]);p.useEffect(()=>{U()},[U,S]),p.useEffect(()=>{I&&a&&(N(ur(I)),z&&z())},[I,a,z]);const ve=p.useMemo(()=>{const o=[];for(const i of $||[])for(const v of i.sectors||[])o.push({id:v.id,name:w(v.name),unitName:w(i.name),floorLevel:Number(v.floor_level||1)});return o},[$]),we=p.useMemo(()=>{const o=new Map;for(const i of F.categories||[])o.set(i.key,i.label);return o},[F.categories]),de=p.useMemo(()=>{const o=f.policies||[];return C==="ALL"?o:o.filter(i=>i.scope_type===C)},[f.policies,C]);function me(){y({type:"",text:""}),g(null),N(ur())}function ce(o){y({type:"",text:""}),g(null),N({mode:"EDIT",id:o.id,name:o.name||"",description:o.description||"",scope_type:o.scope_type||"GLOBAL",scope_id:o.scope_id?String(o.scope_id):"",is_enabled:Number(o.is_enabled)===1,block_categories:Array.isArray(o.block_categories)?[...o.block_categories]:[],blocked_domains_text:(o.blocked_domains||[]).join(`
`),allowed_domains_text:(o.allowed_domains||[]).join(`
`),blocked_apps_text:(o.blocked_apps||[]).join(`
`),allowed_apps_text:(o.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(o.enforce_browser_policies??1)===1,enforce_hosts_file:Number(o.enforce_hosts_file??1)===1,enforce_process_guard:Number(o.enforce_process_guard??1)===1,busy:!1,error:""})}function oe(){N(o=>{if(!o)return o;const i=(F.categories||[]).map(v=>v.key);return{...o,block_categories:i}})}function d(){N(o=>o&&{...o,block_categories:[]})}function b(){y({type:"",text:""}),A({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function E(o){y({type:"",text:""}),A({mode:"EDIT",key:o.key,label:o.label||"",description:o.description||"",domains:Array.isArray(o.domains)?[...o.domains]:[],addInput:"",is_system:!!o.is_system,busy:!1,error:""})}function ae(){A(o=>{if(!o)return o;const i=ne(o.addInput).map(q=>q.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),v=[...new Set([...o.domains,...i.filter(Boolean)])].sort();return{...o,domains:v,addInput:"",error:""}})}function he(o){A(i=>i&&{...i,domains:i.domains.filter(v=>v!==o)})}async function Ue(o){var q,J,ge,dr;if(o.preventDefault(),!t||!a)return;const i=ne(t.addInput),v=[...new Set([...t.domains,...i])];A(ie=>({...ie,busy:!0,error:""}));try{const ie={label:t.label.trim(),description:t.description.trim(),domains:v},V=t.mode==="EDIT"?await P.updatePolicyCategory(r,t.key,ie):await P.createPolicyCategory(r,ie);V!=null&&V.catalog&&W(V.catalog),V!=null&&V.overview&&R(V.overview),y({type:"success",text:t.mode==="EDIT"?`Categoria "${ie.label}" atualizada (${((J=(q=V==null?void 0:V.category)==null?void 0:q.domains)==null?void 0:J.length)||v.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${ie.label}" criada com ${((dr=(ge=V==null?void 0:V.category)==null?void 0:ge.domains)==null?void 0:dr.length)||v.length} sites.`}),A(null)}catch(ie){A(V=>({...V,busy:!1,error:ie.message||"Erro ao salvar categoria."}))}}async function ze(o){if(a){re(o.key),y({type:"",text:""});try{const i=await P.resetPolicyCategory(r,o.key);i!=null&&i.catalog&&W(i.catalog),i!=null&&i.overview&&R(i.overview),y({type:"success",text:`Categoria "${o.label}" restaurada para os sites padrão de fábrica.`})}catch(i){y({type:"error",text:i.message||"Falha ao restaurar categoria."})}finally{re(null)}}}async function Ae(){if(!(!c||!a)){re(c.key);try{const o=await P.deletePolicyCategory(r,c.key);o!=null&&o.catalog&&W(o.catalog),o!=null&&o.overview&&R(o.overview),y({type:"success",text:`Categoria personalizada "${c.label}" excluída.`}),j(null)}catch(o){y({type:"error",text:o.message||"Não foi possível excluir a categoria."}),j(null)}finally{re(null)}}}function Fe(o){N(i=>{if(!i)return i;const v=i.block_categories.includes(o);return{...i,block_categories:v?i.block_categories.filter(q=>q!==o):[...i.block_categories,o]}})}function l(o){N(i=>{if(!i)return i;const v=ne(i.blocked_apps_text).map(ge=>ge.toLowerCase()),q=o.toLowerCase(),J=v.includes(q)?v.filter(ge=>ge!==q):[...v,q];return{...i,blocked_apps_text:J.join(`
`)}})}async function u(o){if(a){Y(o.id),y({type:"",text:""});try{const i=Number(o.is_enabled)!==1,v=await P.updatePolicy(r,o.id,{is_enabled:i});v!=null&&v.overview&&R(v.overview),y({type:"success",text:i?`Política "${o.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${o.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(i){y({type:"error",text:i.message||"Falha ao alternar status da política."})}finally{Y(null)}}}async function H(o){if(o.preventDefault(),!x||!a)return;N(v=>({...v,busy:!0,error:""}));const i={name:x.name.trim(),description:x.description.trim()||null,scope_type:x.scope_type,scope_id:x.scope_type==="GLOBAL"?null:Number(x.scope_id||0),is_enabled:x.is_enabled,block_categories:x.block_categories,blocked_domains:ne(x.blocked_domains_text),allowed_domains:ne(x.allowed_domains_text),blocked_apps:ne(x.blocked_apps_text),allowed_apps:ne(x.allowed_apps_text),enforce_browser_policies:x.enforce_browser_policies,enforce_hosts_file:x.enforce_hosts_file,enforce_process_guard:x.enforce_process_guard};try{const v=x.mode==="EDIT"&&x.id?await P.updatePolicy(r,x.id,i):await P.createPolicy(r,i);v!=null&&v.overview?R(v.overview):await U(),y({type:"success",text:x.mode==="EDIT"?`Política "${i.name}" atualizada e enfileirada para sincronização.`:`Política "${i.name}" criada. Os agentes Windows aplicarão automaticamente.`}),N(null)}catch(v){N(q=>({...q,busy:!1,error:v.message||"Erro ao salvar política."}))}}async function lr(){if(!(!k||!a)){s(!0);try{const o=await P.deletePolicy(r,k.id);o!=null&&o.overview?R(o.overview):await U(),y({type:"success",text:`Política "${k.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),D(null)}catch(o){y({type:"error",text:o.message||"Erro ao excluir política."})}finally{s(!1)}}}const X=f.summary||{},Lr=p.useMemo(()=>new Set(ne(x==null?void 0:x.blocked_apps_text).map(o=>o.toLowerCase())),[x==null?void 0:x.blocked_apps_text]);return e.jsxs(Yr,{"data-policies-section":"true",children:[e.jsxs(Qr,{children:[e.jsxs(Te,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:X.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",X.total_policies??0," cadastradas"]})]}),e.jsxs(Te,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:X.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",X.protected_machines??0," com regras ativas"]})]}),e.jsxs(Te,{$tone:(X.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:X.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Te,{$tone:(X.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:X.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(Xr,{children:[e.jsxs(Jr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(Ye,{children:[e.jsxs(K,{type:"button",onClick:U,disabled:Z,children:[e.jsx(Ar,{size:13}),e.jsx("span",{children:"Atualizar"})]}),a&&L==="POLICIES"&&e.jsxs(pe,{type:"button","data-new-policy-btn":"true",onClick:me,children:[e.jsx(xe,{size:14}),e.jsx("span",{children:"Nova política"})]}),a&&L==="CATEGORIES"&&e.jsxs(pe,{type:"button","data-new-category-btn":"true",onClick:b,children:[e.jsx(xe,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(po,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(xr,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":L==="POLICIES",$active:L==="POLICIES",onClick:()=>h("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx($e,{children:(f.policies||[]).length})]}),e.jsxs(xr,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":L==="CATEGORIES",$active:L==="CATEGORIES",onClick:()=>h("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx($e,{children:(F.categories||[]).length})]})]}),e.jsxs(Zr,{children:[!a&&e.jsxs(ke,{$type:"info","data-policies-readonly":"true",children:[e.jsx(_e,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(X.error_machines??0)>0&&e.jsxs(ke,{$type:"error",children:[e.jsx(Re,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[X.error_machines," ",X.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),B.text&&e.jsxs(ke,{$type:B.type,children:[B.type==="error"?e.jsx(Re,{size:15}):e.jsx(qr,{size:15}),e.jsx("span",{children:B.text})]}),L==="CATEGORIES"?e.jsx(xo,{"data-categories-view":"true",children:(F.categories||[]).map(o=>e.jsxs(uo,{"data-category-card":o.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:w(o.label)}),e.jsx($e,{$bg:o.is_system?o.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:o.is_system?o.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:o.is_system?o.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),o.description&&e.jsx("p",{className:"cat-desc",children:w(o.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(o.domains||[]).length})," ",(o.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",o.policies_using_count??0," ",(o.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),a&&e.jsxs(Ye,{children:[e.jsxs(K,{type:"button","data-category-edit":o.key,onClick:()=>E(o),children:[e.jsx(Pe,{size:13}),e.jsx("span",{children:"Editar sites"})]}),o.is_system&&o.is_customized&&e.jsxs(K,{type:"button","data-category-reset":o.key,disabled:T===o.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>ze(o),children:[e.jsx(Or,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!o.is_system&&e.jsx(K,{type:"button",$danger:!0,"data-category-delete":o.key,disabled:T===o.key,onClick:()=>j(o),children:e.jsx(He,{size:13})})]})]}),e.jsx(Je,{children:(o.domains||[]).map(i=>e.jsx(Ze,{children:i},`${o.key}-${i}`))})]},o.key))}):e.jsxs(e.Fragment,{children:[e.jsx(eo,{children:e.jsx(ro,{children:[{key:"ALL",label:`Todas (${(f.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(o=>e.jsx(oo,{type:"button",$active:C===o.key,onClick:()=>O(o.key),children:o.label},o.key))})}),de.length===0?e.jsxs(lo,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),a&&e.jsxs(pe,{type:"button",onClick:me,children:[e.jsx(xe,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(ao,{children:de.map(o=>{const i=Number(o.is_enabled)===1,v=pr[o.scope_type]||pr.GLOBAL;return e.jsxs(so,{$paused:!i,"data-policy-card":o.id,children:[e.jsxs(to,{children:[e.jsxs(io,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:w(o.name)}),e.jsx($e,{$bg:v.bg,$color:v.color,children:Kr[o.scope_type]||o.scope_type}),e.jsx($e,{$bg:i?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:i?"#1F513B":"#4B5563",children:i?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:w(o.scope_label)}),o.scope_sublabel?` · ${w(o.scope_sublabel)}`:""]}),o.description&&e.jsx("span",{className:"p-desc",children:w(o.description)})]}),a&&e.jsxs(Ye,{children:[e.jsx(K,{type:"button","data-policy-toggle":o.id,disabled:_===o.id,onClick:()=>u(o),children:e.jsx("span",{children:i?"Pausar":"Ativar"})}),e.jsxs(K,{type:"button","data-policy-edit":o.id,onClick:()=>ce(o),children:[e.jsx(Pe,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(K,{type:"button",$danger:!0,"data-policy-delete":o.id,onClick:()=>D(o),children:[e.jsx(He,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(Ke,{children:[(o.block_categories||[]).map(q=>e.jsxs(Ce,{children:[e.jsx(We,{size:11}),e.jsx("span",{children:we.get(q)||q})]},`cat-${q}`)),(o.blocked_domains||[]).length>0&&e.jsx(Ce,{children:e.jsxs("span",{children:["+",o.blocked_domains.length," ",o.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(o.blocked_apps||[]).length>0&&e.jsx(Ce,{$tone:"app",children:e.jsxs("span",{children:[o.blocked_apps.length," ",o.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",o.blocked_apps.slice(0,3).join(", "),o.blocked_apps.length>3?"…":"",")"]})}),(o.allowed_domains||[]).length>0&&e.jsxs(Ce,{$tone:"allow",children:[e.jsx(le,{size:11}),e.jsxs("span",{children:["Libera ",o.allowed_domains.join(", ")]})]}),(o.allowed_apps||[]).length>0&&e.jsxs(Ce,{$tone:"allow",children:[e.jsx(le,{size:11}),e.jsxs("span",{children:["Libera apps: ",o.allowed_apps.join(", ")]})]})]}),e.jsxs(no,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(o.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(o.enforce_hosts_file)?"Arquivo hosts":null,Number(o.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(nr,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:o.synced_machines_count??0})," de"," ",e.jsx("strong",{children:o.affected_machines_count??0})," estações sincronizadas"]})]})]},o.id)})})]})]})]}),x&&e.jsx(Be,{onClick:()=>!x.busy&&N(null),children:e.jsxs(De,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:x.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(K,{type:"button",onClick:()=>!x.busy&&N(null),children:e.jsx(je,{size:14})})]}),e.jsxs("form",{onSubmit:H,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[x.error&&e.jsxs(ke,{$type:"error",children:[e.jsx(Re,{size:15}),e.jsx("span",{children:x.error})]}),e.jsxs(Ee,{children:[e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:x.name,onChange:o=>N(i=>({...i,name:o.target.value}))})]}),e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:x.description,onChange:o=>N(i=>({...i,description:o.target.value}))})]})]}),e.jsxs(Ee,{children:[e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:x.scope_type,onChange:o=>N(i=>({...i,scope_type:o.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),x.scope_type!=="GLOBAL"&&e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:x.scope_type==="UNIT"?"Selecione a unidade":x.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:x.scope_id,onChange:o=>N(i=>({...i,scope_id:o.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),x.scope_type==="UNIT"&&$.map(o=>e.jsxs("option",{value:o.id,children:[w(o.name)," (",o.code,")"]},o.id)),x.scope_type==="SECTOR"&&ve.map(o=>e.jsxs("option",{value:o.id,children:[o.unitName," · ",o.name]},o.id)),x.scope_type==="MACHINE"&&m.map(o=>e.jsxs("option",{value:o.id,children:[o.hostname," (",w(o.unit_name||"")," ·"," ",w(o.sector_name||""),")"]},o.id))]})]})]}),e.jsxs(Qe,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(Q,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(Ne,{type:"button","data-select-all-cats":"true",onClick:x.block_categories.length===(F.categories||[]).length&&(F.categories||[]).length>0?d:oe,children:x.block_categories.length===(F.categories||[]).length&&(F.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),x.block_categories.length>0&&e.jsxs(Ne,{type:"button","data-preview-selected-cats":"true",onClick:()=>g(o=>o==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(ue,{size:12}),e.jsx("span",{children:M==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((F.categories||[]).filter(o=>x.block_categories.includes(o.key)).flatMap(o=>o.domains||[])).size})`})]})]})]}),e.jsx(Ke,{children:(F.categories||[]).map(o=>{const i=x.block_categories.includes(o.key),v=M===o.key;return e.jsxs(mo,{$active:i,$inspected:v,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":o.key,title:o.description,onClick:()=>Fe(o.key),children:[i?e.jsx(le,{size:12}):e.jsx(We,{size:12}),e.jsxs("span",{children:[w(o.label)," (",(o.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":o.key,title:`Ver os ${(o.domains||[]).length} sites dentro de ${w(o.label)}`,"aria-label":`Ver sites de ${w(o.label)}`,onClick:()=>g(q=>q===o.key?null:o.key),children:e.jsx(ue,{size:12})})]},o.key)})}),M&&(()=>{const o=M==="__SELECTED__",i=o?null:(F.categories||[]).find(J=>J.key===M),v=o?[...new Set((F.categories||[]).filter(J=>x.block_categories.includes(J.key)).flatMap(J=>J.domains||[]))].sort():(i==null?void 0:i.domains)||[],q=o?`Sites incluídos nas ${x.block_categories.length} categoria(s) selecionadas (${v.length})`:`${w((i==null?void 0:i.label)||"")} — ${v.length} sites incluídos`;return!o&&!i?null:e.jsxs(ho,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:q}),e.jsxs("div",{className:"ip-actions",children:[a&&i&&e.jsxs(Ne,{type:"button",onClick:()=>E(i),children:[e.jsx(Pe,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(Ne,{type:"button",onClick:()=>g(null),children:"Fechar"})]})]}),e.jsx(Je,{children:v.map(J=>e.jsx(Ze,{children:J},`prev-${J}`))})]})})()]}),e.jsxs(Ee,{children:[e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:x.blocked_domains_text,onChange:o=>N(i=>({...i,blocked_domains_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:x.allowed_domains_text,onChange:o=>N(i=>({...i,allowed_domains_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(Qe,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(Q,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(Ke,{children:(F.suggested_apps||[]).map(o=>{const i=Lr.has(o.exe.toLowerCase());return e.jsxs(co,{type:"button","data-app-chip":o.exe,$active:i,$tone:"app",onClick:()=>l(o.exe),children:[i?e.jsx(le,{size:12}):e.jsx(xe,{size:12}),e.jsx("span",{children:o.label})]},o.exe)})})]}),e.jsxs(Ee,{children:[e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:x.blocked_apps_text,onChange:o=>N(i=>({...i,blocked_apps_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:x.allowed_apps_text,onChange:o=>N(i=>({...i,allowed_apps_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(Qe,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(Xe,{children:[e.jsx("input",{type:"checkbox",checked:x.enforce_browser_policies,onChange:o=>N(i=>({...i,enforce_browser_policies:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(Xe,{children:[e.jsx("input",{type:"checkbox",checked:x.enforce_hosts_file,onChange:o=>N(i=>({...i,enforce_hosts_file:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(Xe,{children:[e.jsx("input",{type:"checkbox",checked:x.enforce_process_guard,onChange:o=>N(i=>({...i,enforce_process_guard:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(K,{type:"button",disabled:x.busy,onClick:()=>N(null),children:"Cancelar"}),e.jsx(pe,{type:"submit","data-policy-save-btn":"true",disabled:x.busy,children:x.busy?"Salvando…":x.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),t&&e.jsx(Be,{style:{zIndex:980},onClick:()=>!t.busy&&A(null),children:e.jsxs(De,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:t.mode==="EDIT"?`Editar categoria — ${w(t.label)}`:"Nova categoria de sites"}),e.jsx(K,{type:"button",onClick:()=>!t.busy&&A(null),children:e.jsx(je,{size:14})})]}),e.jsxs("form",{onSubmit:Ue,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[t.error&&e.jsxs(ke,{$type:"error",children:[e.jsx(Re,{size:15}),e.jsx("span",{children:t.error})]}),e.jsxs(Ee,{children:[e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:t.label,onChange:o=>A(i=>({...i,label:o.target.value}))})]}),e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:t.description,onChange:o=>A(i=>({...i,description:o.target.value}))})]})]}),e.jsxs(Q,{children:[e.jsxs("label",{children:["Sites nesta categoria (",t.domains.length,") — clique no × para remover"]}),t.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(Je,{children:t.domains.map(o=>e.jsxs(Ze,{children:[e.jsx("span",{children:o}),e.jsx("button",{type:"button","data-remove-cat-domain":o,"aria-label":`Remover ${o}`,onClick:()=>he(o),children:"×"})]},`ed-${o}`))})]}),e.jsxs(Q,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:t.addInput,onChange:o=>A(i=>({...i,addInput:o.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(Ne,{type:"button","data-cat-add-btn":"true",onClick:ae,children:[e.jsx(xe,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(K,{type:"button",disabled:t.busy,onClick:()=>A(null),children:"Cancelar"}),e.jsx(pe,{type:"submit","data-category-save-btn":"true",disabled:t.busy,children:t.busy?"Salvando…":"Salvar categoria"})]})]})]})}),c&&e.jsx(Be,{onClick:()=>!T&&j(null),children:e.jsxs(De,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(K,{type:"button",onClick:()=>!T&&j(null),children:e.jsx(je,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:w(c.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(K,{type:"button",disabled:!!T,onClick:()=>j(null),children:"Cancelar"}),e.jsx(pe,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!T,onClick:Ae,children:"Excluir categoria"})]})]})}),k&&e.jsx(Be,{onClick:()=>!G&&D(null),children:e.jsxs(De,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(K,{type:"button",onClick:()=>!G&&D(null),children:e.jsx(je,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:w(k.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(K,{type:"button",disabled:G,onClick:()=>D(null),children:"Cancelar"}),e.jsx(pe,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:G,onClick:lr,children:G?"Excluindo…":"Excluir política"})]})]})})]})}const bo=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,fo=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ie=n.div`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  padding: 13px 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;

  .kpi-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textSecondary};
  }
  .kpi-val {
    font-size: 1.32rem;
    font-weight: 700;
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    color: ${({$tone:r,theme:a})=>r||a.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,er=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,rr=n.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
    font-size: 0.94rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.76rem;
    color: ${({theme:r})=>r.colors.textSecondary};
  }
`,mr=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,hr=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,se=n.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  grid-column: ${({$full:r})=>r?"1 / -1":"auto"};

  label {
    font-size: 0.75rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textPrimary};
  }

  input,
  select {
    width: 100%;
    height: 36px;
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    border-radius: 7px;
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textPrimary};
    font-size: 0.8rem;
    padding: 0 11px;
    font-family: ${({$mono:r,theme:a})=>r?a.fonts.mono:"inherit"};

    &:focus {
      outline: none;
      border-color: ${({theme:r})=>r.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }

    &:disabled {
      background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
      color: ${({theme:r})=>r.colors.textSecondary};
      cursor: not-allowed;
    }
  }

  .hint {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
    line-height: 1.4;
  }
`,be=n.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid ${({$checked:r,theme:a})=>r?"rgba(45, 106, 79, 0.35)":a.colors.borderSubtle};
  background: ${({$checked:r,theme:a})=>r?"rgba(45, 106, 79, 0.05)":a.colors.bgSurfaceSubtle};
  cursor: ${({$disabled:r})=>r?"not-allowed":"pointer"};
  opacity: ${({$disabled:r})=>r?.72:1};

  input {
    margin-top: 2px;
    width: 15px;
    height: 15px;
    accent-color: ${({theme:r})=>r.colors.brandPrimary};
    flex-shrink: 0;
  }

  .tg-copy {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .tg-title {
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
  }

  .tg-desc {
    font-size: 0.72rem;
    color: ${({theme:r})=>r.colors.textSecondary};
    line-height: 1.4;
  }
`,yo=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,gr=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 7px;
  border: none;
  background: ${({theme:r})=>r.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({theme:r})=>r.colors.brandPrimaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,br=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid ${({theme:r})=>r.colors.borderStrong};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({theme:r})=>r.colors.textPrimary};
  font-size: 0.77rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({theme:r})=>r.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,or=n.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid ${({$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.35)":a.colors.borderStrong};
  background: ${({$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.06)":a.colors.bgSurface};
  color: ${({$danger:r,theme:a})=>r?"#B91C1C":a.colors.textPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.12)":a.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,fr=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":r==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":r==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":r==="info"?"#334155":"#166534"};
`,jo=n.div`
  background: #141916;
  color: #e6efe9;
  border-radius: 8px;
  padding: 12px 14px;
  font-family: ${({theme:r})=>r.fonts.mono};
  font-size: 0.73rem;
  line-height: 1.55;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .code-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    color: #9bb3a5;
    font-size: 0.69rem;
    font-family: ${({theme:r})=>r.fonts.sans};
  }

  pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-all;
    font-family: inherit;
  }
`,_o=n.ol`
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.77rem;
  color: ${({theme:r})=>r.colors.textSecondary};
  line-height: 1.45;

  strong {
    color: ${({theme:r})=>r.colors.textPrimary};
  }
`,vo=n.div`
  width: 100%;
  overflow-x: auto;
`,wo=n.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.77rem;

  th {
    text-align: left;
    font-size: 0.69rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${({theme:r})=>r.colors.textMuted};
    padding: 10px 14px;
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
    white-space: nowrap;
  }

  td {
    padding: 10px 14px;
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    color: ${({theme:r})=>r.colors.textPrimary};
    vertical-align: middle;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .mono {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.73rem;
  }
`,ar=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};
  white-space: nowrap;
`;function So(r){if(!r)return"—";const a=new Date(r);return Number.isNaN(a.getTime())?"—":a.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function ko(r){if(r==null)return"Em andamento";const a=Math.max(0,Number(r));if(a<60)return`${a}s`;const $=Math.floor(a/60),m=a%60;return $<60?m>0?`${$}m ${m}s`:`${$}m`:`${Math.floor($/60)}h ${$%60}m`}function $o({token:r,currentUser:a,remoteSyncNonce:$=0}){const m=(a==null?void 0:a.role)==="ADMIN_N2",S=(a==null?void 0:a.role)==="ADMIN_N2"||(a==null?void 0:a.role)==="TECH_N1",[I,z]=p.useState(!0),[F,W]=p.useState(!1),[f,R]=p.useState(!1),[Z,ee]=p.useState(null),[L,h]=p.useState(!1),[C,O]=p.useState(!1),[B,y]=p.useState({type:"",text:""}),[_,Y]=p.useState(null),[x,N]=p.useState(null),[M,g]=p.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[k,D]=p.useState([]),[G,s]=p.useState(!1),[t,A]=p.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0,recording_enabled:!0,recording_fps:8,recording_quality:55,recording_max_width:1280,recording_retention_days:30,recording_max_storage_mb:5120,recording_show_banner:!0,require_session_reason:!0}),c=p.useRef(!1),j=p.useRef(0),T=p.useCallback(d=>{c.current=!0,A(d)},[]),re=p.useCallback((d,{forceForm:b=!1}={})=>{if(d){if(b||!c.current){const E=d.config||{},ae=Number(E.recording_fps||8);A({is_enabled:!!Number(E.is_enabled),server_host:E.server_host||"",relay_host:E.relay_host||E.server_host||"",public_key:E.public_key||"",client_download_url:E.client_download_url||"",client_sha256:E.client_sha256||"",auto_install_client:!!Number(E.auto_install_client),rotate_password_after_session:E.rotate_password_after_session!==void 0?!!Number(E.rotate_password_after_session):!0,recording_enabled:E.recording_enabled!==void 0?!!Number(E.recording_enabled):!0,recording_fps:[1,2,5,8].includes(ae)?ae:8,recording_quality:Number(E.recording_quality||55),recording_max_width:[960,1280,1920].includes(Number(E.recording_max_width))?Number(E.recording_max_width):1280,recording_retention_days:Number(E.recording_retention_days||30),recording_max_storage_mb:Number(E.recording_max_storage_mb||5120),recording_show_banner:E.recording_show_banner!==void 0?!!Number(E.recording_show_banner):!0,require_session_reason:E.require_session_reason!==void 0?!!Number(E.require_session_reason):!0}),b&&(c.current=!1)}d.summary&&g(d.summary),Array.isArray(d.recent_sessions)&&D(d.recent_sessions)}},[]),U=p.useCallback(async({forceForm:d=!1}={})=>{if(!r)return;const b=++j.current;z(!0);try{const[E,ae]=await Promise.all([P.getRemoteConfig(r),m?P.getRemoteRecordingStorage(r).catch(()=>null):Promise.resolve(null)]);if(b!==j.current)return;re(E,{forceForm:d}),ae&&Y(ae)}catch(E){b===j.current&&y({type:"error",text:E.message})}finally{b===j.current&&z(!1)}},[r,m,re]);p.useEffect(()=>{U()},[U,$]);async function ve(d){if(d.preventDefault(),!m)return;const b=++j.current;W(!0),y({type:"",text:""});try{const E=await P.updateRemoteConfig(r,{is_enabled:t.is_enabled,server_host:t.server_host.trim(),relay_host:(t.relay_host||t.server_host).trim(),public_key:t.public_key.trim(),client_download_url:t.client_download_url.trim(),client_sha256:t.client_sha256.trim(),auto_install_client:t.auto_install_client,rotate_password_after_session:t.rotate_password_after_session,recording_enabled:t.recording_enabled,recording_fps:Number(t.recording_fps||8),recording_quality:Number(t.recording_quality||55),recording_max_width:Number(t.recording_max_width||1280),recording_retention_days:Number(t.recording_retention_days||30),recording_max_storage_mb:Number(t.recording_max_storage_mb||5120),recording_show_banner:t.recording_show_banner,require_session_reason:t.require_session_reason,default_access_mode:"UNATTENDED"});b>=j.current&&(re(E,{forceForm:!0}),m&&P.getRemoteRecordingStorage(r).then(Y).catch(()=>{})),y({type:"ok",text:t.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(E){y({type:"error",text:E.message})}finally{W(!1)}}async function we(){if(!(!m||G)){s(!0),y({type:"",text:""});try{const d=await P.recompressRemoteRecordings(r,{limit:15});y({type:"ok",text:`Compactação MP4 H.264 iniciada em segundo plano para ${(d==null?void 0:d.pending_frames_count)||0} gravação(ões) (${Number((d==null?void 0:d.pending_frames_mb)||0).toFixed(1)} MB em quadros brutos). O espaço será liberado automaticamente ao concluir.`}),setTimeout(()=>{m&&P.getRemoteRecordingStorage(r).then(Y).catch(()=>{})},4e3)}catch(d){y({type:"error",text:d.message})}finally{s(!1)}}}async function de(){if(S){R(!0),y({type:"",text:""});try{await P.downloadTechnicianSetupScript(r),y({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(d){y({type:"error",text:d.message})}finally{R(!1)}}}async function me(d){if(!(!S||!d)){ee(d);try{await P.endRemoteSession(r,d),await U(),y({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(b){y({type:"error",text:b.message})}finally{ee(null)}}}const ce=!!(t.server_host.trim()&&t.public_key.trim()),oe="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return e.jsxs(bo,{"data-remote-settings-section":"true",children:[e.jsxs(fo,{children:[e.jsxs(Ie,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[M.ready_machines," / ",M.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(Ie,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:M.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(Ie,{$tone:M.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:M.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(Ie,{$tone:M.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[M.pending_machines," / ",M.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),B.text&&e.jsx(fr,{$type:B.type,role:"status","data-remote-feedback":B.type,children:B.text}),e.jsxs(er,{children:[e.jsxs(rr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Fr,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs(br,{type:"button",onClick:()=>h(d=>!d),children:[e.jsx(Gr,{size:13}),e.jsx("span",{children:L?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs(br,{type:"button",onClick:()=>U({forceForm:!0}),disabled:I,children:[e.jsx(Ar,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(mr,{children:[!m&&e.jsx(fr,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),L&&e.jsxs(jo,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(or,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var d;(d=navigator.clipboard)==null||d.writeText(oe).catch(()=>{}),O(!0),setTimeout(()=>O(!1),1600)},children:[C?e.jsx(le,{size:12}):e.jsx(Rr,{size:12}),e.jsx("span",{children:C?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:oe})]}),e.jsxs("form",{onSubmit:ve,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(be,{$checked:t.is_enabled,$disabled:!m,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:t.is_enabled,disabled:!m,onChange:d=>T(b=>({...b,is_enabled:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(hr,{children:[e.jsxs(se,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!m,value:t.server_host,onChange:d=>T(b=>({...b,server_host:d.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(se,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!m,value:t.relay_host,onChange:d=>T(b=>({...b,relay_host:d.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(se,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!m,value:t.public_key,onChange:d=>T(b=>({...b,public_key:d.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(se,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!m,value:t.client_download_url,onChange:d=>T(b=>({...b,client_download_url:d.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(se,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!m,value:t.client_sha256,onChange:d=>T(b=>({...b,client_sha256:d.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(be,{$checked:t.rotate_password_after_session,$disabled:!m,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:t.rotate_password_after_session,disabled:!m,onChange:d=>T(b=>({...b,rotate_password_after_session:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(be,{$checked:t.auto_install_client,$disabled:!m,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:t.auto_install_client,disabled:!m,onChange:d=>T(b=>({...b,auto_install_client:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),e.jsxs("div",{"data-remote-recording-config":"true",style:{border:"1px solid rgba(15, 118, 110, 0.24)",background:"rgba(15, 118, 110, 0.03)",borderRadius:10,padding:"14px 16px",display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 320px",minWidth:0},children:[e.jsxs("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"#0F172A",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(_e,{size:15}),e.jsx("span",{children:"Gravação Auditável de Sessões (PAM / LGPD)"})]}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#5B655F",marginTop:2},children:"Vídeo MP4 H.264 fluido com cursor real + linha do tempo de janelas (zero keylogger), cifrado em AES-256-GCM na VPS com selo SHA-256."})]}),m&&_&&e.jsxs("div",{"data-remote-recording-storage":"true",style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,minWidth:190},children:[e.jsxs("div",{style:{fontSize:"0.71rem",fontWeight:700,color:"#0F766E",fontFamily:"monospace"},children:[_.used_mb.toFixed(1)," MB / ",(_.quota_mb/1024).toFixed(1)," GB (",_.usage_pct,"%)"]}),e.jsx("div",{style:{width:190,height:6,borderRadius:999,background:"#E2E8F0",overflow:"hidden"},children:e.jsx("div",{style:{width:`${Math.min(100,Math.max(0,Number(_.usage_pct||0)))}%`,height:"100%",background:_.usage_pct>85?"#DC2626":"#0F766E",transition:"width 0.3s ease"}})}),e.jsxs("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:[_.active_recordings_count," gravação(ões) ativa(s) · retenção ",_.retention_days,"d",_.ffmpeg_available?` · FFmpeg${_.ffmpeg_version?` v${_.ffmpeg_version}`:""} ativo`:" · FFmpeg ausente"]}),Number(_.uncompacted_frames_count||0)>0&&_.ffmpeg_available&&e.jsx("button",{type:"button","data-remote-recompress-btn":"true",disabled:G,onClick:we,style:{marginTop:2,height:24,padding:"0 9px",borderRadius:6,border:"1px solid rgba(15, 118, 110, 0.35)",background:"#FFFFFF",color:"#0F766E",fontSize:"0.68rem",fontWeight:700,cursor:G?"wait":"pointer"},children:G?"Iniciando compactação...":`Compactar ${_.uncompacted_frames_count} para MP4 (${Number(_.uncompacted_frames_mb||0).toFixed(1)} MB)`}),Number(_.transcode_queue_size||0)>0&&e.jsxs("div",{style:{fontSize:"0.66rem",color:"#0F766E",fontWeight:600},children:["Compactando ",_.transcode_queue_size," vídeo(s) em MP4..."]})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(be,{$checked:t.recording_enabled,$disabled:!m,children:[e.jsx("input",{id:"remote-recording-enabled-toggle",type:"checkbox",checked:t.recording_enabled,disabled:!m,onChange:d=>T(b=>({...b,recording_enabled:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Gravar tela automaticamente ao acessar"}),e.jsx("span",{className:"tg-desc",children:"Inicia gravação fluida criptografada assim que qualquer sessão remota abre (agentes v2.14.0+ em MP4 H.264)."})]})]}),e.jsxs(be,{$checked:t.recording_show_banner,$disabled:!m||!t.recording_enabled,children:[e.jsx("input",{id:"remote-recording-banner-toggle",type:"checkbox",checked:t.recording_show_banner,disabled:!m||!t.recording_enabled,onChange:d=>T(b=>({...b,recording_show_banner:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exibir banner de transparência LGPD na estação"}),e.jsx("span",{className:"tg-desc",children:"Aviso discreto no topo da tela informando ao usuário que o suporte está gravado para auditoria."})]})]}),e.jsxs(be,{$checked:t.require_session_reason,$disabled:!m,children:[e.jsx("input",{id:"remote-require-reason-toggle","data-remote-require-reason-toggle":"true",type:"checkbox",checked:t.require_session_reason,disabled:!m,onChange:d=>T(b=>({...b,require_session_reason:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exigir motivo / nº do chamado antes de conectar"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): impede abrir acesso remoto sem justificativa mínima de 5 caracteres."})]})]})]}),e.jsxs(hr,{children:[e.jsxs(se,{children:[e.jsx("label",{htmlFor:"remote-recording-fps",children:"Fluidez da gravação (MP4 H.264)"}),e.jsxs("select",{id:"remote-recording-fps",disabled:!m||!t.recording_enabled,value:t.recording_fps,onChange:d=>T(b=>({...b,recording_fps:Number(d.target.value)})),children:[e.jsx("option",{value:8,children:"8 FPS (Ultra-fluido — padrão, ~5 MB / 10 min em MP4)"}),e.jsx("option",{value:5,children:"5 FPS (Fluido econômico — ~3 MB / 10 min em MP4)"}),e.jsx("option",{value:2,children:"2 FPS (Ultra-econômico — ~1,5 MB / 10 min em MP4)"}),Number(t.recording_fps)===1&&e.jsx("option",{value:1,children:"1 FPS (Legado econômico)"})]})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"remote-recording-width",children:"Resolução máxima"}),e.jsxs("select",{id:"remote-recording-width",disabled:!m||!t.recording_enabled,value:t.recording_max_width,onChange:d=>T(b=>({...b,recording_max_width:Number(d.target.value)})),children:[e.jsx("option",{value:960,children:"960px (Ultra-econômico)"}),e.jsx("option",{value:1280,children:"1280px HD (Recomendado)"}),e.jsx("option",{value:1920,children:"1920px Full HD"})]})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"remote-recording-retention",children:"Retenção automática na VPS"}),e.jsxs("select",{id:"remote-recording-retention",disabled:!m,value:t.recording_retention_days,onChange:d=>T(b=>({...b,recording_retention_days:Number(d.target.value)})),children:[e.jsx("option",{value:7,children:"7 dias"}),e.jsx("option",{value:15,children:"15 dias"}),e.jsx("option",{value:30,children:"30 dias (Padrão econômico)"}),e.jsx("option",{value:60,children:"60 dias"}),e.jsx("option",{value:90,children:"90 dias"}),e.jsx("option",{value:180,children:"180 dias (Auditoria estendida)"}),e.jsx("option",{value:365,children:"365 dias"})]})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"remote-recording-quota",children:"Limite máximo de disco (expurgo FIFO)"}),e.jsxs("select",{id:"remote-recording-quota",disabled:!m,value:t.recording_max_storage_mb,onChange:d=>T(b=>({...b,recording_max_storage_mb:Number(d.target.value)})),children:[e.jsx("option",{value:1024,children:"1 GB"}),e.jsx("option",{value:2048,children:"2 GB"}),e.jsx("option",{value:5120,children:"5 GB (Padrão VPS)"}),e.jsx("option",{value:10240,children:"10 GB"}),e.jsx("option",{value:20480,children:"20 GB"}),e.jsx("option",{value:51200,children:"50 GB"})]})]})]})]}),m&&e.jsxs(yo,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(_e,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(gr,{type:"submit",disabled:F,"data-remote-save-btn":"true",children:F?"Salvando...":"Salvar configuração"})]})]})]})]}),S&&e.jsxs(er,{"data-remote-tech-setup-card":"true",children:[e.jsxs(rr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(gr,{type:"button",disabled:!ce||f,onClick:de,"data-remote-download-script-btn":"true",title:ce?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(Tr,{size:14}),e.jsx("span",{children:f?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(mr,{children:e.jsxs(_o,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(er,{"data-remote-sessions-card":"true",children:[e.jsxs(rr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(nr,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[k.length," registro(s) recente(s)"]})]}),e.jsx(vo,{children:e.jsxs(wo,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),m&&e.jsx("th",{children:"Gravação"}),S&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:k.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6+(m?1:0)+(S?1:0),style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):k.map(d=>{const b=d.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:w(d.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[w(d.unit_name||""),d.sector_name?` · ${w(d.sector_name)}`:""]})]}),e.jsx("td",{children:w(d.user_name||"Operador")}),e.jsx("td",{children:d.reason?w(d.reason):"—"}),e.jsx("td",{className:"mono",children:So(d.started_at)}),e.jsx("td",{className:"mono",children:ko(d.duration_seconds)}),e.jsx("td",{children:e.jsx(ar,{$bg:b?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:b?"#1D4ED8":"#1F513B",children:b?"Ativa":"Encerrada"})}),m&&e.jsx("td",{children:d.has_recording?e.jsxs(or,{type:"button","data-settings-watch-recording":d.session_uuid,onClick:()=>N(d.session_uuid),title:d.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado (AES-256-GCM)":`Assistir gravação criptografada (${d.recording_frame_count||0} quadros)`,children:[e.jsx(Br,{size:11}),e.jsx("span",{children:d.recording_media_format==="MP4"?"Assistir (MP4)":`Assistir (${d.recording_frame_count||0}q)`})]}):d.recording_status==="RECORDING"?e.jsx(ar,{$bg:"rgba(220, 38, 38, 0.10)",$color:"#B91C1C",children:"● Gravando"}):d.recording_status==="EXPIRED_PURGED"?e.jsx(ar,{$bg:"rgba(100, 116, 139, 0.12)",$color:"#475569",children:"Expurgada"}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})}),S&&e.jsx("td",{children:b?e.jsxs(or,{type:"button",$danger:!0,disabled:Z===d.session_uuid,onClick:()=>me(d.session_uuid),children:[e.jsx(Ve,{size:12}),e.jsx("span",{children:Z===d.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},d.session_uuid||d.id)})})]})})]}),m&&x&&e.jsx(Ur,{token:r,sessionUuid:x,onClose:()=>N(null)})]})}const Co=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Eo=n.div`
  padding: 12px 15px;
  border-radius: 9px;
  background: rgba(45, 106, 79, 0.08);
  border: 1px solid rgba(45, 106, 79, 0.24);
  color: #164e35;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.77rem;
  line-height: 1.45;

  strong {
    color: #123e2a;
  }
`,yr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,jr=n.div`
  padding: 14px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
    font-size: 0.94rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.76rem;
    color: ${({theme:r})=>r.colors.textSecondary};
  }
`,_r=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: 6px;
  border: 1px solid ${({theme:r})=>r.colors.brandPrimary};
  background: ${({theme:r})=>r.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.77rem;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,Me=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid ${({theme:r})=>r.colors.borderStrong};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,theme:a})=>r?"#B91C1C":a.colors.textPrimary};
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.09)":a.colors.bgSurfaceHover};
  }
`,No=n.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,vr=n.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.77rem;

  thead th {
    text-align: left;
    padding: 9px 12px;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    color: ${({theme:r})=>r.colors.textSecondary};
    background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 10px 12px;
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .mono {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
  }
`,sr=n.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$tone:r})=>r==="ok"?"rgba(31, 122, 84, 0.12)":r==="warn"?"rgba(217, 119, 6, 0.13)":r==="info"?"rgba(29, 78, 216, 0.11)":"rgba(100, 116, 139, 0.13)"};
  color: ${({$tone:r})=>r==="ok"?"#166534":r==="warn"?"#92400E":r==="info"?"#1E40AF":"#475569"};
`,Po=n.form`
  padding: 16px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 12px;
`,zo=n.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
    .span2 {
      grid-column: auto;
    }
  }

  .span2 {
    grid-column: span 2;
  }

  .full {
    grid-column: 1 / -1;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textSecondary};
  }

  input[type='text'],
  input[type='time'],
  input[type='number'],
  select {
    height: 34px;
    border-radius: 6px;
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textPrimary};
    font-size: 0.79rem;
    padding: 0 9px;
  }

  .check-line {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    color: ${({theme:r})=>r.colors.textPrimary};
    font-weight: 600;
  }
`,Ao=n.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;

  button {
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textSecondary};
    border-radius: 6px;
    padding: 4px 10px;
    font-size: 0.73rem;
    font-weight: 600;
    cursor: pointer;

    &.active {
      background: ${({theme:r})=>r.colors.brandPrimary};
      border-color: ${({theme:r})=>r.colors.brandPrimary};
      color: #ffffff;
    }
  }
`,Ir=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}],wr={GLOBAL:"Global",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},Fo={SCHEDULED_SHUTDOWN:{label:"Desligamento executado",tone:"ok"},USER_DEFERRED:{label:"Adiado pelo usuário",tone:"warn"},CANCELLED_ACTIVE_SESSION:{label:"Cancelado (em uso)",tone:"info"},SKIPPED_PROTECTED:{label:"Poupado (protegido)",tone:"muted"}},Sr={id:null,name:"",scope_type:"GLOBAL",scope_id:"",shutdown_time:"18:30",days_of_week:[1,2,3,4,5],action_type:"SHUTDOWN",warning_minutes:5,allow_user_defer:!0,defer_minutes:60,max_defers_per_day:2,respect_unit_24h:!0,is_enabled:!0};function Mr(r){if(Array.isArray(r)){const m=[...new Set(r.map(Number).filter(S=>S>=1&&S<=7))].sort((S,I)=>S-I);return m.length>0?m:[1,2,3,4,5]}const a=String(r||"").trim();if(!a)return[1,2,3,4,5];const $=[...new Set(a.split(",").map(m=>Number(m.trim())).filter(m=>m>=1&&m<=7))].sort((m,S)=>m-S);return $.length>0?$:[1,2,3,4,5]}function Ro(r){const a=Mr(r);return a.join(",")==="1,2,3,4,5"?"Seg–Sex":a.join(",")==="1,2,3,4,5,6,7"?"Todos os dias":a.map($=>{var m;return((m=Ir.find(S=>S.id===$))==null?void 0:m.label)||String($)}).join(", ")}function To(r){return r.scope_type==="MACHINE"?r.machine_hostname||`Estação #${r.machine_id}`:r.scope_type==="SECTOR"?r.sector_name||`Setor #${r.sector_id}`:r.scope_type==="UNIT"?r.unit_name||`Unidade #${r.unit_id}`:"Toda a rede"}function Bo(r){if(!r)return"—";const a=new Date(r);return Number.isNaN(a.getTime())?String(r):a.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Do({token:r,currentUser:a,units:$=[],allMachines:m=[],powerSyncNonce:S=0}){const I=(a==null?void 0:a.role)==="ADMIN_N2",[z,F]=p.useState([]),[W,f]=p.useState([]),[R,Z]=p.useState(!0),[ee,L]=p.useState(!1),[h,C]=p.useState(Sr),[O,B]=p.useState(!1),[y,_]=p.useState(null),Y=p.useMemo(()=>{const s=new Map;for(const t of m)t.sector_id&&!s.has(Number(t.sector_id))&&s.set(Number(t.sector_id),{id:Number(t.sector_id),name:w(t.sector_name||`Setor #${t.sector_id}`),unitName:w(t.unit_name||"")});return[...s.values()].sort((t,A)=>t.name.localeCompare(A.name,"pt-BR"))},[m]),x=p.useCallback(async()=>{if(r)try{const s=await P.getPowerSchedules(r);F(Array.isArray(s.schedules)?s.schedules:[]),f(Array.isArray(s.recent_events)?s.recent_events:[])}catch(s){_({err:!0,text:s.message||"Falha ao carregar agendas de desligamento."})}finally{Z(!1)}},[r]);p.useEffect(()=>{x()},[x,S]);function N(){_(null),C({...Sr}),L(!0)}function M(s){_(null);const t=s.scope_type==="UNIT"?s.unit_id:s.scope_type==="SECTOR"?s.sector_id:s.scope_type==="MACHINE"?s.machine_id:"";C({id:s.id,name:s.name||"",scope_type:s.scope_type||"GLOBAL",scope_id:t?String(t):"",shutdown_time:s.shutdown_time||"18:30",days_of_week:Mr(s.days_of_week),action_type:s.action_type||"SHUTDOWN",warning_minutes:Number(s.warning_minutes??5),allow_user_defer:!!s.allow_user_defer,defer_minutes:Number(s.defer_minutes??60),max_defers_per_day:Number(s.max_defers_per_day??2),respect_unit_24h:!!s.respect_unit_24h,is_enabled:!!s.is_enabled}),L(!0)}function g(s){C(t=>{const c=t.days_of_week.includes(s)?t.days_of_week.filter(j=>j!==s):[...t.days_of_week,s].sort((j,T)=>j-T);return{...t,days_of_week:c.length>0?c:t.days_of_week}})}async function k(s){if(s.preventDefault(),!(!I||O)){B(!0),_(null);try{const t=h.scope_id?Number(h.scope_id):null,A={name:h.name.trim(),scope_type:h.scope_type,unit_id:h.scope_type==="UNIT"?t:null,sector_id:h.scope_type==="SECTOR"?t:null,machine_id:h.scope_type==="MACHINE"?t:null,shutdown_time:h.shutdown_time,days_of_week:h.days_of_week,action_type:h.action_type,warning_minutes:Number(h.warning_minutes),allow_user_defer:!!h.allow_user_defer,defer_minutes:Number(h.defer_minutes),max_defers_per_day:Number(h.max_defers_per_day),respect_unit_24h:!!h.respect_unit_24h,is_enabled:!!h.is_enabled};h.id?(await P.updatePowerShutdownSchedule(r,h.id,A),_({err:!1,text:"Agenda de desligamento atualizada e sincronizada com os agentes."})):(await P.createPowerShutdownSchedule(r,A),_({err:!1,text:"Agenda de desligamento criada. Agentes v2.12+ sincronizam automaticamente."})),L(!1),await x()}catch(t){_({err:!0,text:t.message||"Não foi possível salvar a agenda."})}finally{B(!1)}}}async function D(s){if(I){_(null);try{await P.updatePowerShutdownSchedule(r,s.id,{is_enabled:!s.is_enabled}),await x()}catch(t){_({err:!0,text:t.message||"Falha ao alternar status da agenda."})}}}async function G(s){if(I){_(null);try{await P.deletePowerShutdownSchedule(r,s.id),_({err:!1,text:`Agenda "${s.name}" removida com sucesso.`}),await x()}catch(t){_({err:!0,text:t.message||"Falha ao excluir agenda."})}}}return e.jsxs(Co,{"data-power-schedules-section":"true",children:[e.jsxs(Eo,{children:[e.jsx(_e,{size:18,style:{flexShrink:0,marginTop:1}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Proteção automática ativa:"})," unidades marcadas como ",e.jsx("strong",{children:"24 horas (UPA/Hospital)"})," ","e equipamentos com chassi ",e.jsx("strong",{children:"Servidor"})," nunca são desligados automaticamente. Antes de executar, o agente exibe um ",e.jsx("strong",{children:"aviso com contagem regressiva"})," na tela e permite ao profissional clicar em"," ",e.jsx("strong",{children:"“Adiar”"})," caso ainda esteja em atendimento. Precedência:"," ",e.jsx("strong",{children:"Estação > Setor > Unidade > Global"}),"."]})]}),y&&e.jsx(No,{$err:y.err,children:y.text}),e.jsxs(yr,{children:[e.jsxs(jr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Dr,{size:16})," Agendas de Desligamento Automático"]}),e.jsx("p",{children:"Programe horários fora do expediente para desligar ou hibernar estações automaticamente e reduzir a conta de luz."})]}),I&&e.jsxs(_r,{type:"button",onClick:N,"data-power-new-btn":"true",children:[e.jsx(xe,{size:14}),e.jsx("span",{children:"Nova agenda"})]})]}),ee&&I&&e.jsxs(Po,{onSubmit:k,"data-power-schedule-form":"true",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("strong",{style:{fontSize:"0.84rem"},children:h.id?"Editar agenda de desligamento":"Criar nova agenda de desligamento"}),e.jsx(Me,{type:"button",onClick:()=>L(!1),title:"Fechar formulário",children:e.jsx(je,{size:13})})]}),e.jsxs(zo,{children:[e.jsxs("label",{className:"span2",children:["Nome da agenda",e.jsx("input",{type:"text",required:!0,"data-power-input":"name",placeholder:"Ex.: Desligamento Noturno USFs (18:30)",value:h.name,onChange:s=>C({...h,name:s.target.value})})]}),e.jsxs("label",{children:["Horário local (HH:MM)",e.jsx("input",{type:"time",required:!0,"data-power-input":"time",value:h.shutdown_time,onChange:s=>C({...h,shutdown_time:s.target.value})})]}),e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-power-input":"scope_type",value:h.scope_type,onChange:s=>C({...h,scope_type:s.target.value,scope_id:""}),children:[e.jsx("option",{value:"GLOBAL",children:"Global (toda a rede)"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"MACHINE",children:"Estação específica"})]})]}),h.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",wr[h.scope_type],")",e.jsxs("select",{required:!0,"data-power-input":"scope_id",value:h.scope_id,onChange:s=>C({...h,scope_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Selecione..."}),h.scope_type==="UNIT"&&$.map(s=>e.jsxs("option",{value:s.id,children:[w(s.name)," (",w(s.neighborhood||"Ipojuca"),")"]},s.id)),h.scope_type==="SECTOR"&&Y.map(s=>e.jsxs("option",{value:s.id,children:[s.name," — ",s.unitName]},s.id)),h.scope_type==="MACHINE"&&m.filter(s=>Number(s.is_revoked||0)!==1).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",w(s.unit_name||""),")"]},s.id))]})]}),e.jsxs("label",{children:["Ação no Windows",e.jsxs("select",{value:h.action_type,onChange:s=>C({...h,action_type:s.target.value}),children:[e.jsx("option",{value:"SHUTDOWN",children:"Desligar (economia total)"}),e.jsx("option",{value:"HIBERNATE",children:"Hibernar (preserva abas)"})]})]}),e.jsxs("label",{children:["Aviso prévio na tela (min)",e.jsx("input",{type:"number",min:1,max:30,value:h.warning_minutes,onChange:s=>C({...h,warning_minutes:Number(s.target.value)})})]}),e.jsxs("label",{children:["Adiamento (min) / Máx. por dia",e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("input",{type:"number",min:15,max:180,disabled:!h.allow_user_defer,value:h.defer_minutes,onChange:s=>C({...h,defer_minutes:Number(s.target.value)}),style:{width:"55%"}}),e.jsx("input",{type:"number",min:0,max:5,disabled:!h.allow_user_defer,value:h.max_defers_per_day,onChange:s=>C({...h,max_defers_per_day:Number(s.target.value)}),style:{width:"45%"}})]})]}),e.jsxs("label",{className:"full",children:["Dias da semana",e.jsx(Ao,{children:Ir.map(s=>e.jsx("button",{type:"button",className:h.days_of_week.includes(s.id)?"active":"",onClick:()=>g(s.id),children:s.label},s.id))})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:h.allow_user_defer,onChange:s=>C({...h,allow_user_defer:s.target.checked})}),"Permitir que o profissional clique em “Adiar” na bandeja se estiver em atendimento"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:h.respect_unit_24h,onChange:s=>C({...h,respect_unit_24h:s.target.checked})}),"Poupar automaticamente unidades 24h (UPA / Hospital / Maternidade)"]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:e.jsxs(_r,{type:"submit",disabled:O,"data-power-save-btn":"true",children:[e.jsx(le,{size:14}),e.jsx("span",{children:O?"Salvando...":h.id?"Salvar alterações":"Criar agenda"})]})})]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(vr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Horário & Dias"}),e.jsx("th",{children:"Aviso & Adiamento"}),e.jsx("th",{style:{textAlign:"right"},children:"PCs Alvo"}),e.jsx("th",{children:"Status"}),I&&e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:R?e.jsx("tr",{children:e.jsx("td",{colSpan:I?7:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Carregando agendas de desligamento..."})}):z.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:I?7:6,style:{textAlign:"center",padding:20,color:"#64748B"},children:["Nenhuma agenda de desligamento cadastrada. ",I?"Clique em “Nova agenda” para programar o desligamento fora do expediente.":""]})}):z.map(s=>e.jsxs("tr",{"data-power-schedule-row":s.id,children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:w(s.name)}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.action_type==="HIBERNATE"?"Hibernar":"Desligar",s.respect_unit_24h?" · Poupa 24h/UPA":""]})]}),e.jsxs("td",{children:[e.jsx(sr,{$tone:"info",children:wr[s.scope_type]||s.scope_type}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#475569",marginTop:2},children:w(To(s))})]}),e.jsxs("td",{children:[e.jsx("span",{className:"mono",style:{fontWeight:700,fontSize:"0.84rem"},children:s.shutdown_time}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B"},children:Ro(s.days_of_week)})]}),e.jsxs("td",{style:{fontSize:"0.73rem",color:"#475569"},children:["Aviso ",s.warning_minutes," min",e.jsx("div",{children:s.allow_user_defer?`Adiar ${s.defer_minutes} min (até ${s.max_defers_per_day}×/dia)`:"Sem adiamento"})]}),e.jsx("td",{className:"mono",style:{textAlign:"right",fontWeight:700},children:Number(s.affected_machines_count||0)}),e.jsx("td",{children:e.jsx(sr,{$tone:s.is_enabled?"ok":"muted",children:s.is_enabled?"Ativa":"Pausada"})}),I&&e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:5},children:[e.jsx(Me,{type:"button","data-power-toggle":s.id,title:s.is_enabled?"Pausar agenda":"Reativar agenda",onClick:()=>D(s),children:s.is_enabled?e.jsx(Hr,{size:12}):e.jsx(Br,{size:12})}),e.jsx(Me,{type:"button",title:"Editar agenda",onClick:()=>M(s),children:e.jsx(Pe,{size:12})}),e.jsx(Me,{type:"button",$danger:!0,title:"Excluir agenda",onClick:()=>G(s),children:e.jsx(He,{size:12})})]})})]},s.id))})]})})]}),e.jsxs(yr,{children:[e.jsx(jr,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(nr,{size:16})," Histórico de Desligamentos & Adiamentos"]}),e.jsx("p",{children:"Registro auditável das execuções automáticas e adiamentos solicitados pelos usuários nas unidades."})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(vr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Usuário / Detalhes"})]})}),e.jsx("tbody",{children:W.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Nenhum desligamento automático ou adiamento registrado até o momento."})}):W.slice(0,30).map(s=>{const t=Fo[s.event_type]||{label:s.event_type,tone:"muted"};return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",style:{whiteSpace:"nowrap",fontSize:"0.73rem"},children:Bo(s.occurred_at||s.created_at)}),e.jsx("td",{style:{fontWeight:700},children:s.machine_hostname||s.hostname||`PC #${s.machine_id}`}),e.jsx("td",{style:{color:"#64748B"},children:w(s.unit_name||"—")}),e.jsx("td",{children:e.jsx(sr,{$tone:t.tone,children:t.label})}),e.jsx("td",{children:w(s.schedule_name||"—")}),e.jsx("td",{style:{color:"#475569",fontSize:"0.73rem"},children:[s.user_name?`Usuário: ${s.user_name}`:null,s.details].filter(Boolean).join(" · ")||"—"})]},s.id)})})]})})]})]})}const Io=n.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  border-radius: 9px;
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  align-self: flex-start;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
`,kr=n.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 14px;
  border-radius: 6px;
  border: none;
  background: ${({$active:r,theme:a})=>r?a.colors.brandPrimary:"transparent"};
  color: ${({$active:r,theme:a})=>r?"#FFFFFF":a.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({$active:r,theme:a})=>r?"#FFFFFF":a.colors.textPrimary};
  }
`,$r=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Cr=n.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.78rem;
    color: ${({theme:r})=>r.colors.textSecondary};
  }
`,Mo=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Lo=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 14px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }

  .full {
    grid-column: 1 / -1;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textSecondary};
  }

  input,
  select {
    height: 36px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textPrimary};
    font-size: 0.81rem;
  }

  .check-row {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    cursor: pointer;

    input {
      width: 16px;
      height: 16px;
    }
  }
`,qo=n.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: 8px;
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.74rem;
  color: ${({theme:r})=>r.colors.textSecondary};

  button {
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textPrimary};
    border-radius: 6px;
    padding: 5px 9px;
    font-size: 0.72rem;
    font-weight: 600;
    cursor: pointer;

    &:hover:not(:disabled) {
      border-color: ${({theme:r})=>r.colors.brandPrimary};
      color: ${({theme:r})=>r.colors.brandPrimary};
    }
  }
`,Oo=n.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;

  button {
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textSecondary};
    border-radius: 6px;
    padding: 5px 10px;
    font-size: 0.73rem;
    font-weight: 600;
    cursor: pointer;

    &.active {
      background: ${({theme:r})=>r.colors.brandPrimary};
      border-color: ${({theme:r})=>r.colors.brandPrimary};
      color: #ffffff;
    }
  }
`,Go=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 6px;
  border: 1px solid ${({theme:r})=>r.colors.brandPrimary};
  background: ${({theme:r})=>r.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.79rem;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,Ho=n.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.25)":"rgba(31,122,84,0.25)"};
`,Wo=n.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.78rem;

  th {
    text-align: left;
    padding: 9px 12px;
    font-size: 0.69rem;
    text-transform: uppercase;
    color: ${({theme:r})=>r.colors.textMuted};
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  }

  td {
    padding: 9px 12px;
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    vertical-align: middle;
  }

  tr:last-child td {
    border-bottom: none;
  }

  input[type='number'] {
    width: 68px;
    height: 30px;
    padding: 0 6px;
    border-radius: 5px;
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    font-size: 0.76rem;
  }
`,tr={GREEN:0,YELLOW:.01885,RED_1:.04463,RED_2:.07877},Vo=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}];function Uo({token:r,currentUser:a,units:$=[],allMachines:m=[],initialSubTab:S="TARIFF",powerSyncNonce:I=0}){const z=(a==null?void 0:a.role)==="ADMIN_N2",[F,W]=p.useState(S||"TARIFF");p.useEffect(()=>{S&&W(S)},[S]);const[f,R]=p.useState({city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500",tariff_flag:"GREEN",flag_surcharge_brl:"0.00000",work_start_hour:7,work_end_hour:17,work_days:[1,2,3,4,5],include_network_devices:!0,co2_kg_per_kwh:"0.0385"}),[Z,ee]=p.useState({}),[L,h]=p.useState(!1),[C,O]=p.useState(null),[B,y]=p.useState(null),_=p.useCallback(async()=>{if(r)try{const g=await P.getEnergySettings(r),k=g.settings||{};R({city_name:k.city_name||"Ipojuca - PE",utility_provider:k.utility_provider||"Neoenergia Pernambuco",kwh_tariff_brl:Number(k.kwh_tariff_brl??1.125).toFixed(5),tariff_flag:k.tariff_flag||"GREEN",flag_surcharge_brl:Number(k.flag_surcharge_brl??0).toFixed(5),work_start_hour:Number(k.work_start_hour??7),work_end_hour:Number(k.work_end_hour??17),work_days:String(k.work_days||"1,2,3,4,5").split(",").map(D=>Number(D.trim())).filter(D=>D>=1&&D<=7),include_network_devices:k.include_network_devices!==!1,co2_kg_per_kwh:Number(k.co2_kg_per_kwh??.0385).toFixed(4)}),ee(g.unit_overrides||{})}catch(g){y({err:!0,text:g.message})}},[r]);p.useEffect(()=>{_()},[_]);const Y=Number(f.kwh_tariff_brl||0)+(f.tariff_flag==="CUSTOM"?Number(f.flag_surcharge_brl||0):tr[f.tariff_flag]||0),x=g=>{z&&R(k=>{const G=k.work_days.includes(g)?k.work_days.filter(s=>s!==g):[...k.work_days,g].sort((s,t)=>s-t);return{...k,work_days:G.length>0?G:[1]}})},N=async g=>{if(g.preventDefault(),!!z){h(!0),y(null);try{await P.updateEnergySettings(r,{city_name:f.city_name,utility_provider:f.utility_provider,kwh_tariff_brl:Number(f.kwh_tariff_brl),tariff_flag:f.tariff_flag,flag_surcharge_brl:f.tariff_flag==="CUSTOM"?Number(f.flag_surcharge_brl):tr[f.tariff_flag]||0,work_start_hour:Number(f.work_start_hour),work_end_hour:Number(f.work_end_hour),work_days:f.work_days.join(","),include_network_devices:f.include_network_devices,co2_kg_per_kwh:Number(f.co2_kg_per_kwh)}),y({err:!1,text:"Tarifa municipal e expediente salvos. Os custos do painel foram recalculados."}),await _()}catch(k){y({err:!0,text:k.message})}finally{h(!1)}}},M=async(g,k)=>{if(z){O(g),y(null);try{const D=Z[g]||{};await P.updateUnitEnergySettings(r,g,{...D,is_24h:k}),y({err:!1,text:`Regime de expediente da unidade atualizado (${k?"24 horas":"horário comercial"}).`}),await _()}catch(D){y({err:!0,text:D.message})}finally{O(null)}}};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},"data-energy-settings":"true",children:[e.jsxs(Io,{children:[e.jsxs(kr,{type:"button","data-energy-settings-tab":"TARIFF",$active:F==="TARIFF",onClick:()=>W("TARIFF"),children:[e.jsx(Ve,{size:13}),e.jsx("span",{children:"Tarifa & Expediente"})]}),e.jsxs(kr,{type:"button","data-energy-settings-tab":"SHUTDOWN",$active:F==="SHUTDOWN",onClick:()=>W("SHUTDOWN"),children:[e.jsx(Dr,{size:13}),e.jsx("span",{children:"Desligamento Automático"})]})]}),F==="SHUTDOWN"?e.jsx(Do,{token:r,currentUser:a,units:$,allMachines:m,powerSyncNonce:I}):e.jsxs(e.Fragment,{children:[e.jsxs($r,{children:[e.jsxs(Cr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Ve,{size:16})," Tarifa Elétrica & Expediente Padrão"]}),e.jsx("p",{children:"Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente."})]}),e.jsxs("div",{style:{padding:"6px 12px",borderRadius:8,background:"rgba(45,106,79,0.1)",color:"#166534",fontFamily:"monospace",fontWeight:700,fontSize:"0.84rem"},children:["Tarifa efetiva: R$ ",Y.toFixed(5)," / kWh"]})]}),e.jsxs(Mo,{children:[B&&e.jsx(Ho,{$err:B.err,children:B.text}),e.jsxs(qo,{children:[e.jsx("strong",{children:"Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):"}),e.jsx("button",{type:"button",disabled:!z,onClick:()=>R(g=>({...g,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500"})),children:"Com impostos (~R$ 1,125/kWh)"}),e.jsx("button",{type:"button",disabled:!z,onClick:()=>R(g=>({...g,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"0.84400"})),children:"Base ANEEL s/ tributos (R$ 0,844/kWh)"})]}),e.jsxs("form",{onSubmit:N,children:[e.jsxs(Lo,{children:[e.jsxs("label",{children:["Cidade / Município",e.jsx("input",{disabled:!z,value:f.city_name,onChange:g=>R({...f,city_name:g.target.value})})]}),e.jsxs("label",{children:["Concessionária",e.jsx("input",{disabled:!z,value:f.utility_provider,onChange:g=>R({...f,utility_provider:g.target.value})})]}),e.jsxs("label",{children:["Tarifa base (R$ / kWh)",e.jsx("input",{"data-energy-input":"tariff",type:"number",step:"0.00001",min:"0.05",max:"10",disabled:!z,value:f.kwh_tariff_brl,onChange:g=>R({...f,kwh_tariff_brl:g.target.value})})]}),e.jsxs("label",{children:["Bandeira tarifária ANEEL",e.jsxs("select",{"data-energy-input":"flag",disabled:!z,value:f.tariff_flag,onChange:g=>{const k=g.target.value;R({...f,tariff_flag:k,flag_surcharge_brl:k==="CUSTOM"?f.flag_surcharge_brl:Number(tr[k]||0).toFixed(5)})},children:[e.jsx("option",{value:"GREEN",children:"Verde (+R$ 0,00000 / kWh)"}),e.jsx("option",{value:"YELLOW",children:"Amarela (+R$ 0,01885 / kWh)"}),e.jsx("option",{value:"RED_1",children:"Vermelha Patamar 1 (+R$ 0,04463 / kWh)"}),e.jsx("option",{value:"RED_2",children:"Vermelha Patamar 2 (+R$ 0,07877 / kWh)"}),e.jsx("option",{value:"CUSTOM",children:"Adicional personalizado"})]})]}),f.tariff_flag==="CUSTOM"&&e.jsxs("label",{children:["Adicional de bandeira (R$ / kWh)",e.jsx("input",{type:"number",step:"0.00001",min:"0",max:"2",disabled:!z,value:f.flag_surcharge_brl,onChange:g=>R({...f,flag_surcharge_brl:g.target.value})})]}),e.jsxs("label",{children:["Início do expediente padrão (hora)",e.jsx("input",{type:"number",min:0,max:23,disabled:!z,value:f.work_start_hour,onChange:g=>R({...f,work_start_hour:Number(g.target.value)})})]}),e.jsxs("label",{children:["Fim do expediente padrão (hora)",e.jsx("input",{type:"number",min:1,max:24,disabled:!z,value:f.work_end_hour,onChange:g=>R({...f,work_end_hour:Number(g.target.value)})})]}),e.jsxs("label",{className:"full",children:["Dias úteis padrão",e.jsx(Oo,{children:Vo.map(g=>e.jsx("button",{type:"button",disabled:!z,className:f.work_days.includes(g.id)?"active":"",onClick:()=>x(g.id),children:g.label},g.id))})]}),e.jsxs("label",{children:["Fator de emissão CO₂ (kg / kWh · Brasil SIN)",e.jsx("input",{type:"number",step:"0.0001",min:"0",max:"2",disabled:!z,value:f.co2_kg_per_kwh,onChange:g=>R({...f,co2_kg_per_kwh:g.target.value})})]}),e.jsxs("label",{className:"check-row",style:{alignSelf:"end",paddingBottom:8},children:[e.jsx("input",{type:"checkbox",disabled:!z,checked:f.include_network_devices,onChange:g=>R({...f,include_network_devices:g.target.checked})}),"Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades"]})]}),z&&e.jsx("div",{style:{marginTop:16,display:"flex",justifyContent:"flex-end"},children:e.jsxs(Go,{type:"submit",disabled:L,"data-energy-save-btn":"true",children:[e.jsx(le,{size:14})," ",L?"Salvando...":"Salvar tarifa e expediente"]})})]})]})]}),e.jsxs($r,{children:[e.jsx(Cr,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Regime de Funcionamento por Unidade (24h × Comercial)"}),e.jsxs("p",{children:["Marque UPAs, maternidades ou unidades de plantão como ",e.jsx("strong",{children:"24 horas"})," para que o turno noturno não seja classificado como desperdício fora do expediente."]})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Wo,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{children:"Regime atual"}),e.jsx("th",{style:{textAlign:"right"},children:"Operação 24h"})]})}),e.jsx("tbody",{children:$.map(g=>{const D=!!(Z[g.id]||{}).is_24h;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:w(g.name)}),e.jsx("td",{style:{color:"#64748B"},children:w(g.neighborhood||"Ipojuca")}),e.jsx("td",{children:D?"Plantão 24 horas (7 dias/semana)":`Padrão (${f.work_start_hour}h–${f.work_end_hour}h)`}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,cursor:z?"pointer":"default"},children:[e.jsx("input",{type:"checkbox","data-unit-24h-toggle":g.id,disabled:!z||C===g.id,checked:D,onChange:G=>M(g.id,G.target.checked)}),e.jsx("span",{style:{fontSize:"0.74rem",fontWeight:600},children:"24h"})]})})]},g.id)})})]})})]})]})]})}const Er={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"},Ko=n.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: ${({theme:r})=>r.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 16px 20px 32px;
    gap: 14px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 28px;
    gap: 12px;
  }
`,Yo=n.div`
  h1 {
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  p {
    font-size: 0.82rem;
    color: ${({theme:r})=>r.colors.textSecondary};
    margin-top: 3px;
  }
`,Qo=n.div`
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: 22px;
  align-items: start;

  @media (max-width: 1180px) {
    grid-template-columns: 208px minmax(0, 1fr);
    gap: 16px;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Xo=n.nav`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;

  @media (max-width: 900px) {
    flex-direction: row;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 6px;
    gap: 4px;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`,fe=n.button`
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 9px 11px;
  border-radius: 7px;
  border: none;
  background: ${({$active:r,theme:a})=>r?a.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:r,theme:a})=>r?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.8rem;
  font-weight: ${({$active:r})=>r?700:500};
  text-align: left;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${({$active:r,theme:a})=>r?"rgba(45, 106, 79, 0.14)":a.colors.bgSurfaceHover};
    color: ${({$active:r,theme:a})=>r?a.colors.brandPrimary:a.colors.textPrimary};
  }

  @media (max-width: 900px) {
    width: auto;
    white-space: nowrap;
    flex-shrink: 0;
    padding: 8px 12px;
    font-size: 0.77rem;
  }
`,Jo=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Le=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,qe=n.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 639px) {
    padding: 12px 14px;
  }

  h2 {
    font-size: 0.94rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  p {
    font-size: 0.76rem;
    color: ${({theme:r})=>r.colors.textSecondary};
    margin-top: 2px;
  }
`,Nr=n.div`
  padding: 20px;

  @media (max-width: 639px) {
    padding: 14px;
  }
`,Zo=n.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 18px;
  margin-bottom: 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};

  .avatar {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    background: rgba(45, 106, 79, 0.12);
    color: ${({theme:r})=>r.colors.brandPrimary};
    font-size: 0.96rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .meta {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .name {
    font-size: 0.96rem;
    font-weight: 700;
  }

  .email {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-size: 0.76rem;
    color: ${({theme:r})=>r.colors.textSecondary};
  }
`,ea=n.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,te=n.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textPrimary};
  }

  .input-wrap {
    position: relative;
    display: flex;
    align-items: center;
  }

  input,
  select {
    width: 100%;
    height: 38px;
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    border-radius: 7px;
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textPrimary};
    font-size: 0.82rem;
    padding: 0 38px 0 11px;

    &:focus {
      outline: none;
      border-color: ${({theme:r})=>r.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }
  }

  select {
    padding-right: 11px;
  }

  .eye-btn {
    position: absolute;
    right: 6px;
    width: 28px;
    height: 28px;
    border: none;
    border-radius: 5px;
    background: transparent;
    color: ${({theme:r})=>r.colors.textMuted};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:hover {
      color: ${({theme:r})=>r.colors.textPrimary};
      background: ${({theme:r})=>r.colors.bgSurfaceHover};
    }
  }

  .hint {
    font-size: 0.71rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,ir=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":"#166534"};
`,Oe=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 7px;
  border: none;
  background: ${({$danger:r,theme:a})=>r?a.colors.status.CRITICAL:a.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:a})=>r?"#A61717":a.colors.brandPrimaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,ra=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border-radius: 7px;
  border: 1px solid ${({theme:r})=>r.colors.borderStrong};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({theme:r})=>r.colors.textPrimary};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({theme:r})=>r.colors.bgSurfaceHover};
  }
`,Pr=n.div`
  width: 100%;
  overflow-x: auto;
`,zr=n.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.79rem;

  thead th {
    text-align: left;
    padding: 10px 16px;
    font-size: 0.69rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: ${({theme:r})=>r.colors.textSecondary};
    background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 11px 16px;
    border-bottom: 1px solid rgba(30, 36, 32, 0.06);
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  tbody tr:hover {
    background: #f9faf8;
  }

  .mono {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.74rem;
  }
`,Ge=n.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  background: ${({$bg:r})=>r};
  color: ${({$color:r})=>r};
  white-space: nowrap;
`,ye=n.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,$accent:a,theme:$})=>r?$.colors.status.CRITICAL:a?$.colors.brandPrimary:$.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.08)":a.colors.bgSurfaceHover};
    border-color: ${({$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.35)":a.colors.borderStrong};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,oa=n.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }

  .meta-item {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .m-lbl {
    font-size: 0.7rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textSecondary};
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .m-val {
    font-family: ${({theme:r})=>r.fonts.mono};
    font-size: 0.8rem;
    font-weight: 600;
    color: ${({theme:r})=>r.colors.textPrimary};
    word-break: break-all;
  }
`,aa=n.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,sa=n.div`
  width: 100%;
  max-width: 450px;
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

  .m-foot {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  }
`;function ta(r){const a=String(r||"OP").trim().split(/\s+/).filter(Boolean);return a.length===0?"OP":a.length===1?a[0].slice(0,2).toUpperCase():`${a[0][0]}${a[a.length-1][0]}`.toUpperCase()}function la({token:r,currentUser:a,units:$=[],allMachines:m=[],agentInfo:S=null,onDownloadAgent:I,onRevokeMachine:z,initialSection:F=null,energyInitialSubTab:W="TARIFF",policySyncNonce:f=0,remoteSyncNonce:R=0,powerSyncNonce:Z=0,policyTargetMachine:ee=null,onClearPolicyTarget:L=null}){var ze,Ae,Fe;const h=(a==null?void 0:a.role)==="ADMIN_N2",[C,O]=p.useState(F||(h?"USERS":"ACCOUNT"));p.useEffect(()=>{F&&O(F)},[F]);const[B,y]=p.useState({current:"",next:"",confirm:""}),[_,Y]=p.useState({current:!1,next:!1,confirm:!1}),[x,N]=p.useState(!1),[M,g]=p.useState({type:"",text:""}),[k,D]=p.useState([]),[G,s]=p.useState(!1),[t,A]=p.useState({type:"",text:""}),[c,j]=p.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[T,re]=p.useState(""),[U,ve]=p.useState("ALL"),[we,de]=p.useState(null),[me,ce]=p.useState(!1),oe=p.useCallback(async()=>{if(!(!r||!h)){s(!0);try{const l=await P.getUsers(r);D(l.users||[])}catch(l){A({type:"error",text:l.message||"Falha ao carregar usuários."})}finally{s(!1)}}},[r,h]);p.useEffect(()=>{h&&oe()},[h,oe]);async function d(l){if(l.preventDefault(),g({type:"",text:""}),B.next.length<8){g({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(B.next!==B.confirm){g({type:"error",text:"A confirmação da nova senha não confere."});return}N(!0);try{const u=await P.changePassword(r,{currentPassword:B.current,newPassword:B.next});y({current:"",next:"",confirm:""}),g({type:"success",text:u.message||"Senha atualizada com sucesso."})}catch(u){g({type:"error",text:u.message||"Não foi possível alterar a senha."})}finally{N(!1)}}function b(){j(l=>({...l,mode:null,target:null,error:"",busy:!1}))}async function E(l){if(l.preventDefault(),j(u=>({...u,error:""})),c.mode==="CREATE"){if(!c.name.trim()||!c.email.trim()){j(u=>({...u,error:"Nome e e-mail são obrigatórios."}));return}if(c.password.length<8){j(u=>({...u,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}j(u=>({...u,busy:!0}));try{await P.createUser(r,{name:c.name.trim(),email:c.email.trim(),role:c.role,password:c.password}),await oe(),A({type:"success",text:`Conta ${c.email.trim()} criada com sucesso.`}),b()}catch(u){j(H=>({...H,busy:!1,error:u.message}))}return}if(c.mode==="EDIT"&&c.target){j(u=>({...u,busy:!0}));try{await P.updateUser(r,c.target.id,{name:c.name.trim(),role:c.role,is_active:c.isActive?1:0}),await oe(),A({type:"success",text:`Usuário ${c.target.email} atualizado.`}),b()}catch(u){j(H=>({...H,busy:!1,error:u.message}))}return}if(c.mode==="RESET_PW"&&c.target){if(c.password.length<8){j(u=>({...u,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(c.password!==c.confirmPassword){j(u=>({...u,error:"A confirmação da nova senha não confere."}));return}j(u=>({...u,busy:!0}));try{await P.updateUser(r,c.target.id,{password:c.password}),A({type:"success",text:`Senha de ${c.target.email} redefinida com sucesso.`}),b()}catch(u){j(H=>({...H,busy:!1,error:u.message}))}return}if(c.mode==="DELETE"&&c.target){j(u=>({...u,busy:!0}));try{await P.deleteUser(r,c.target.id),await oe(),A({type:"success",text:`Conta ${c.target.email} removida do sistema.`}),b()}catch(u){j(H=>({...H,busy:!1,error:u.message}))}}}const ae=p.useMemo(()=>{const l=T.trim().toLowerCase();return m.filter(u=>{const H=!!Number(u.is_revoked);return!(U==="REVOKED"&&!H||U==="ACTIVE"&&H||l&&![u.hostname,u.ip_address,u.unit_name,u.sector_name,u.agent_version].map(X=>w(String(X||"")).toLowerCase()).join(" ").includes(l))})},[m,U,T]),he=m.filter(l=>!!Number(l.is_revoked)).length;async function Ue(l){if(z){de(l.id);try{await z(l.id,!Number(l.is_revoked))}finally{de(null)}}}return e.jsxs(Ko,{children:[e.jsxs(Yo,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(Qo,{children:[e.jsxs(Xo,{"aria-label":"Seções de configurações",children:[e.jsxs(fe,{type:"button",$active:C==="ACCOUNT",onClick:()=>O("ACCOUNT"),children:[e.jsx(cr,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),h&&e.jsxs(e.Fragment,{children:[e.jsxs(fe,{type:"button",$active:C==="USERS",onClick:()=>O("USERS"),children:[e.jsx(Wr,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(fe,{type:"button",$active:C==="AGENTS",onClick:()=>O("AGENTS"),children:[e.jsx(_e,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(fe,{type:"button","data-settings-nav":"POLICIES",$active:C==="POLICIES",onClick:()=>O("POLICIES"),children:[e.jsx(We,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),e.jsxs(fe,{type:"button","data-settings-nav":"REMOTE",$active:C==="REMOTE",onClick:()=>O("REMOTE"),children:[e.jsx(Fr,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]}),e.jsxs(fe,{type:"button","data-settings-nav":"ENERGY",$active:C==="ENERGY",onClick:()=>O("ENERGY"),children:[e.jsx(Ve,{size:15}),e.jsx("span",{children:"Energia e Tarifa"})]})]}),e.jsxs(Jo,{children:[C==="ACCOUNT"&&e.jsxs(Le,{children:[e.jsx(qe,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(Nr,{children:[e.jsxs(Zo,{children:[e.jsx("span",{className:"avatar",children:ta(a==null?void 0:a.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:w((a==null?void 0:a.name)||"Operador")}),e.jsxs("span",{className:"email",children:[a==null?void 0:a.email," · ",Er[a==null?void 0:a.role]||(a==null?void 0:a.role)]})]})]}),e.jsxs(ea,{onSubmit:d,children:[e.jsxs(te,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:_.current?"text":"password",autoComplete:"current-password",required:!0,value:B.current,onChange:l=>y(u=>({...u,current:l.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>Y(l=>({...l,current:!l.current})),children:_.current?e.jsx(Se,{size:15}):e.jsx(ue,{size:15})})]})]}),e.jsxs(te,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:_.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:B.next,onChange:l=>y(u=>({...u,next:l.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>Y(l=>({...l,next:!l.next})),children:_.next?e.jsx(Se,{size:15}):e.jsx(ue,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(te,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:_.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:B.confirm,onChange:l=>y(u=>({...u,confirm:l.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>Y(l=>({...l,confirm:!l.confirm})),children:_.confirm?e.jsx(Se,{size:15}):e.jsx(ue,{size:15})})]})]}),M.text&&e.jsx(ir,{$type:M.type,children:M.text}),e.jsx("div",{children:e.jsx(Oe,{type:"submit",disabled:x,children:x?"Salvando...":"Atualizar senha"})})]})]})]}),C==="USERS"&&h&&e.jsxs(Le,{children:[e.jsxs(qe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Oe,{type:"button",onClick:()=>{A({type:"",text:""}),j({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(xe,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),t.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(ir,{$type:t.type,children:t.text})}),e.jsx(Pr,{children:e.jsxs(zr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:G?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):k.map(l=>{const u=Number(l.id)===Number(a==null?void 0:a.id),H=!!Number(l.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[w(l.name),u&&e.jsx(Ge,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:l.email}),e.jsx("td",{children:e.jsx(Ge,{$bg:l.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":l.role==="TECH_N1"?"rgba(180,83,9,0.10)":"rgba(100,116,139,0.11)",$color:l.role==="ADMIN_N2"?"#2D6A4F":l.role==="TECH_N1"?"#B45309":"#475569",children:Er[l.role]||l.role})}),e.jsx("td",{children:e.jsx(Ge,{$bg:H?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:H?"#2D6A4F":"#64748B",children:H?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(ye,{type:"button",onClick:()=>j({mode:"EDIT",target:l,name:w(l.name),email:l.email,role:l.role,isActive:H,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Pe,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(ye,{type:"button",$accent:!0,onClick:()=>j({mode:"RESET_PW",target:l,name:w(l.name),email:l.email,role:l.role,isActive:H,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(cr,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(ye,{type:"button",$danger:!0,disabled:u,title:u?"Você não pode excluir sua própria conta logada":`Excluir conta ${l.email}`,onClick:()=>j({mode:"DELETE",target:l,name:w(l.name),email:l.email,role:l.role,isActive:H,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(He,{size:12})})]})})]},l.id)})})]})})]}),C==="AGENTS"&&h&&e.jsxs(e.Fragment,{children:[e.jsxs(Le,{children:[e.jsxs(qe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(Oe,{type:"button",onClick:I,children:[e.jsx(Tr,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(Nr,{children:e.jsxs(oa,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(S==null?void 0:S.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:S!=null&&S.size_bytes?`${(S.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:S!=null&&S.sha256?`${S.sha256.slice(0,20)}...`:"—"}),(S==null?void 0:S.sha256)&&e.jsx(ye,{type:"button",onClick:()=>{var l;(l=navigator.clipboard)==null||l.writeText(S.sha256).catch(()=>{}),ce(!0),setTimeout(()=>ce(!1),1400)},children:me?e.jsx(le,{size:12}):e.jsx(Rr,{size:12})})]})]})]})})]}),e.jsxs(Le,{children:[e.jsxs(qe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:he===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${he} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(Vr,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:T,onChange:l=>re(l.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:U,onChange:l=>ve(l.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",m.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",he,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",m.length-he,")"]})]})]})]}),e.jsx(Pr,{children:e.jsxs(zr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:ae.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):ae.map(l=>{const u=!!Number(l.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:l.hostname}),e.jsxs("td",{children:[w(l.unit_name||"—")," ·"," ",w(l.sector_name||"—")]}),e.jsx("td",{className:"mono",children:l.agent_version||"—"}),e.jsx("td",{children:e.jsx(Ge,{$bg:u?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:u?"#C81E1E":"#2D6A4F",children:u?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(ye,{type:"button",$danger:!u,$accent:u,disabled:we===l.id,onClick:()=>Ue(l),children:[u?e.jsx(_e,{size:12}):e.jsx(We,{size:12}),e.jsx("span",{children:u?"Reativar acesso":"Revogar agente"})]})})]},l.id)})})]})})]})]}),C==="POLICIES"&&e.jsx(go,{token:r,isAdmin:h,units:$,allMachines:m,policySyncNonce:f,presetMachine:ee,onClearPresetMachine:L}),C==="REMOTE"&&e.jsx($o,{token:r,currentUser:a,remoteSyncNonce:R}),C==="ENERGY"&&e.jsx(Uo,{token:r,currentUser:a,units:$,allMachines:m,initialSubTab:W,powerSyncNonce:Z})]})]}),c.mode&&e.jsx(aa,{onClick:()=>!c.busy&&b(),children:e.jsxs(sa,{onClick:l=>l.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[c.mode==="CREATE"&&"Novo operador",c.mode==="EDIT"&&`Editar ${(ze=c.target)==null?void 0:ze.email}`,c.mode==="RESET_PW"&&`Redefinir senha — ${(Ae=c.target)==null?void 0:Ae.email}`,c.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(ye,{type:"button",onClick:b,"aria-label":"Fechar",children:e.jsx(je,{size:13})})]}),e.jsxs("form",{onSubmit:E,style:{display:"flex",flexDirection:"column",gap:13},children:[(c.mode==="CREATE"||c.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(te,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:c.name,onChange:l=>j(u=>({...u,name:l.target.value}))})]}),c.mode==="CREATE"&&e.jsxs(te,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:c.email,onChange:l=>j(u=>({...u,email:l.target.value}))})]}),e.jsxs(te,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:c.role,onChange:l=>j(u=>({...u,role:l.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"})]})]}),c.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:c.isActive,onChange:l=>j(u=>({...u,isActive:l.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),c.mode==="CREATE"&&e.jsxs(te,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:c.showPassword?"text":"password",required:!0,minLength:8,value:c.password,onChange:l=>j(u=>({...u,password:l.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>j(l=>({...l,showPassword:!l.showPassword})),children:c.showPassword?e.jsx(Se,{size:15}):e.jsx(ue,{size:15})})]})]})]}),c.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(te,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:c.showPassword?"text":"password",required:!0,minLength:8,value:c.password,onChange:l=>j(u=>({...u,password:l.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>j(l=>({...l,showPassword:!l.showPassword})),children:c.showPassword?e.jsx(Se,{size:15}):e.jsx(ue,{size:15})})]})]}),e.jsxs(te,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:c.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:c.confirmPassword,onChange:l=>j(u=>({...u,confirmPassword:l.target.value}))})]})]}),c.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(Fe=c.target)==null?void 0:Fe.email}),"? Essa operação é registrada na trilha de auditoria."]}),c.error&&e.jsx(ir,{$type:"error",children:c.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ra,{type:"button",disabled:c.busy,onClick:b,children:"Cancelar"}),e.jsx(Oe,{type:"submit",$danger:c.mode==="DELETE",disabled:c.busy,children:c.busy?"Processando...":c.mode==="CREATE"?"Criar conta":c.mode==="EDIT"?"Salvar alterações":c.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{la as SettingsView};
