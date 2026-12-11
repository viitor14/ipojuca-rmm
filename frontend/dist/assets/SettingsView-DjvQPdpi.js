import{r as c,A as T,f as w,j as e,E as Ar,J as ce,a2 as ye,l as Fe,o as Or,a1 as Ee,u as qr,ab as He,a3 as We,Q as le,m as nr,P as fe,ac as pe,h as i,ad as Tr,ae as Gr,a0 as Fr,Z as Rr,aa as Br,n as Ve,I as Dr,af as Hr,ag as cr,ah as Wr,ai as _e,B as Vr}from"./index-CCZEN7v0.js";import{R as Ur}from"./RemoteRecordingPlayerModal-CVXF3vls.js";const Kr={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},pr={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},Yr=i.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Qr=i.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Re=i.div`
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
    color: ${({$tone:r,theme:o})=>r||o.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,Xr=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Jr=i.div`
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
`,Zr=i.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ea=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,ra=i.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,aa=i.button`
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:r,theme:o})=>r?o.colors.brandPrimary:o.colors.borderSubtle};
  background: ${({$active:r,theme:o})=>r?o.colors.brandPrimarySubtle:o.colors.bgSurface};
  color: ${({$active:r,theme:o})=>r?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
    color: ${({theme:r})=>r.colors.textPrimary};
  }
`,de=i.button`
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
`,U=i.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 7px;
  border: 1px solid ${({$danger:r,theme:o})=>r?"rgba(200, 30, 30, 0.28)":o.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,theme:o})=>r?"#C81E1E":o.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:o})=>r?"rgba(200, 30, 30, 0.06)":o.colors.bgSurfaceHover};
    color: ${({$danger:r,theme:o})=>r?"#B91C1C":o.colors.textPrimary};
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,ve=i.div`
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.78rem;
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({$type:r})=>r==="error"?"rgba(200, 30, 30, 0.08)":r==="success"?"rgba(45, 106, 79, 0.10)":"rgba(15, 23, 42, 0.04)"};
  color: ${({$type:r,theme:o})=>r==="error"?"#B91C1C":r==="success"?"#1F513B":o.colors.textSecondary};
  border: 1px solid
    ${({$type:r,theme:o})=>r==="error"?"rgba(200, 30, 30, 0.22)":r==="success"?"rgba(45, 106, 79, 0.22)":o.colors.borderSubtle};
`,oa=i.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,sa=i.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:r,theme:o})=>r?"#F8F9F7":o.colors.bgSurface};
  opacity: ${({$paused:r})=>r?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ta=i.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ia=i.div`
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
`,we=i.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$bg:r})=>r||"rgba(15, 23, 42, 0.06)"};
  color: ${({$color:r,theme:o})=>r||o.colors.textPrimary};
  white-space: nowrap;
`,Ke=i.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Se=i.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:r})=>r==="allow"?"rgba(45, 106, 79, 0.10)":r==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:r})=>r==="allow"?"#1F513B":r==="app"?"#9A3412":"#991B1B"};
`,Ye=i.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,na=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:r})=>r.colors.textMuted};
`,la=i.div`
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
`,Be=i.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,De=i.div`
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
`,ke=i.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,K=i.div`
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
`,Qe=i.div`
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
`,da=i.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:r,$tone:o,theme:$})=>r?o==="app"?"#B45309":$.colors.brandPrimary:$.colors.borderSubtle};
  background: ${({$active:r,$tone:o,theme:$})=>r?o==="app"?"rgba(180, 83, 9, 0.12)":$.colors.brandPrimarySubtle:"#FFFFFF"};
  color: ${({$active:r,$tone:o,theme:$})=>r?o==="app"?"#9A3412":$.colors.brandPrimary:$.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
  }
`,Xe=i.label`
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
`,ca=i.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,xr=i.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 11px 12px;
  font-size: 0.8rem;
  font-weight: ${({$active:r})=>r?700:600};
  color: ${({$active:r,theme:o})=>r?o.colors.brandPrimary:o.colors.textSecondary};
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
    background: ${({$active:r,theme:o})=>r?o.colors.brandPrimary:"transparent"};
  }

  &:hover {
    color: ${({$active:r,theme:o})=>r?o.colors.brandPrimary:o.colors.textPrimary};
  }
`,pa=i.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,xa=i.article`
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
`,Je=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,Ze=i.span`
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
`,ua=i.div`
  display: inline-flex;
  align-items: stretch;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid
    ${({$active:r,theme:o})=>r?o.colors.brandPrimary:o.colors.borderSubtle};
  background: ${({$active:r,theme:o})=>r?o.colors.brandPrimarySubtle:"#FFFFFF"};

  .cat-main-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: none;
    background: transparent;
    color: ${({$active:r,theme:o})=>r?o.colors.brandPrimary:o.colors.textSecondary};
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
      ${({$active:r,theme:o})=>r?"rgba(45, 106, 79, 0.25)":o.colors.borderSubtle};
    background: ${({$inspected:r})=>r?"rgba(45, 106, 79, 0.16)":"transparent"};
    color: ${({$inspected:r,theme:o})=>r?o.colors.brandPrimary:o.colors.textMuted};
    cursor: pointer;
    &:hover {
      background: rgba(45, 106, 79, 0.12);
      color: ${({theme:r})=>r.colors.brandPrimary};
    }
  }
`,ma=i.div`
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
`,$e=i.button`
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
`;function ur(r=null){return r?{mode:"CREATE",id:null,name:`Política — ${r.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(r.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function ne(r){return String(r||"").split(/[\n,;]+/).map(o=>o.trim()).filter(Boolean)}function ha({token:r,isAdmin:o,units:$=[],allMachines:g=[],policySyncNonce:S=0,presetMachine:I=null,onClearPresetMachine:A=null}){const[F,W]=c.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[f,R]=c.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[Z,ee]=c.useState(!1),[M,u]=c.useState("POLICIES"),[C,q]=c.useState("ALL"),[B,j]=c.useState({type:"",text:""}),[N,Y]=c.useState(null),[p,P]=c.useState(null),[L,h]=c.useState(null),[k,D]=c.useState(null),[b,s]=c.useState(!1),[m,z]=c.useState(null),[l,_]=c.useState(null),[H,se]=c.useState(null),J=c.useCallback(async()=>{if(r){ee(!0);try{const[a,t]=await Promise.all([T.getPolicyCatalog(r),T.getPolicies(r)]);a&&W(a),t&&R(t)}catch(a){j({type:"error",text:a.message||"Falha ao carregar políticas de bloqueio."})}finally{ee(!1)}}},[r]);c.useEffect(()=>{J()},[J,S]),c.useEffect(()=>{I&&o&&(P(ur(I)),A&&A())},[I,o,A]);const je=c.useMemo(()=>{const a=[];for(const t of $||[])for(const v of t.sectors||[])a.push({id:v.id,name:w(v.name),unitName:w(t.name),floorLevel:Number(v.floor_level||1)});return a},[$]),xe=c.useMemo(()=>{const a=new Map;for(const t of F.categories||[])a.set(t.key,t.label);return a},[F.categories]),te=c.useMemo(()=>{const a=f.policies||[];return C==="ALL"?a:a.filter(t=>t.scope_type===C)},[f.policies,C]);function d(){j({type:"",text:""}),h(null),P(ur())}function y(a){j({type:"",text:""}),h(null),P({mode:"EDIT",id:a.id,name:a.name||"",description:a.description||"",scope_type:a.scope_type||"GLOBAL",scope_id:a.scope_id?String(a.scope_id):"",is_enabled:Number(a.is_enabled)===1,block_categories:Array.isArray(a.block_categories)?[...a.block_categories]:[],blocked_domains_text:(a.blocked_domains||[]).join(`
`),allowed_domains_text:(a.allowed_domains||[]).join(`
`),blocked_apps_text:(a.blocked_apps||[]).join(`
`),allowed_apps_text:(a.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(a.enforce_browser_policies??1)===1,enforce_hosts_file:Number(a.enforce_hosts_file??1)===1,enforce_process_guard:Number(a.enforce_process_guard??1)===1,busy:!1,error:""})}function E(){P(a=>{if(!a)return a;const t=(F.categories||[]).map(v=>v.key);return{...a,block_categories:t}})}function ue(){P(a=>a&&{...a,block_categories:[]})}function re(){j({type:"",text:""}),z({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function Ne(a){j({type:"",text:""}),z({mode:"EDIT",key:a.key,label:a.label||"",description:a.description||"",domains:Array.isArray(a.domains)?[...a.domains]:[],addInput:"",is_system:!!a.is_system,busy:!1,error:""})}function Pe(){z(a=>{if(!a)return a;const t=ne(a.addInput).map(O=>O.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),v=[...new Set([...a.domains,...t.filter(Boolean)])].sort();return{...a,domains:v,addInput:"",error:""}})}function me(a){z(t=>t&&{...t,domains:t.domains.filter(v=>v!==a)})}async function Ue(a){var O,X,he,dr;if(a.preventDefault(),!m||!o)return;const t=ne(m.addInput),v=[...new Set([...m.domains,...t])];z(ie=>({...ie,busy:!0,error:""}));try{const ie={label:m.label.trim(),description:m.description.trim(),domains:v},V=m.mode==="EDIT"?await T.updatePolicyCategory(r,m.key,ie):await T.createPolicyCategory(r,ie);V!=null&&V.catalog&&W(V.catalog),V!=null&&V.overview&&R(V.overview),j({type:"success",text:m.mode==="EDIT"?`Categoria "${ie.label}" atualizada (${((X=(O=V==null?void 0:V.category)==null?void 0:O.domains)==null?void 0:X.length)||v.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${ie.label}" criada com ${((dr=(he=V==null?void 0:V.category)==null?void 0:he.domains)==null?void 0:dr.length)||v.length} sites.`}),z(null)}catch(ie){z(V=>({...V,busy:!1,error:ie.message||"Erro ao salvar categoria."}))}}async function ze(a){if(o){se(a.key),j({type:"",text:""});try{const t=await T.resetPolicyCategory(r,a.key);t!=null&&t.catalog&&W(t.catalog),t!=null&&t.overview&&R(t.overview),j({type:"success",text:`Categoria "${a.label}" restaurada para os sites padrão de fábrica.`})}catch(t){j({type:"error",text:t.message||"Falha ao restaurar categoria."})}finally{se(null)}}}async function Ae(){if(!(!l||!o)){se(l.key);try{const a=await T.deletePolicyCategory(r,l.key);a!=null&&a.catalog&&W(a.catalog),a!=null&&a.overview&&R(a.overview),j({type:"success",text:`Categoria personalizada "${l.label}" excluída.`}),_(null)}catch(a){j({type:"error",text:a.message||"Não foi possível excluir a categoria."}),_(null)}finally{se(null)}}}function Te(a){P(t=>{if(!t)return t;const v=t.block_categories.includes(a);return{...t,block_categories:v?t.block_categories.filter(O=>O!==a):[...t.block_categories,a]}})}function n(a){P(t=>{if(!t)return t;const v=ne(t.blocked_apps_text).map(he=>he.toLowerCase()),O=a.toLowerCase(),X=v.includes(O)?v.filter(he=>he!==O):[...v,O];return{...t,blocked_apps_text:X.join(`
`)}})}async function x(a){if(o){Y(a.id),j({type:"",text:""});try{const t=Number(a.is_enabled)!==1,v=await T.updatePolicy(r,a.id,{is_enabled:t});v!=null&&v.overview&&R(v.overview),j({type:"success",text:t?`Política "${a.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${a.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(t){j({type:"error",text:t.message||"Falha ao alternar status da política."})}finally{Y(null)}}}async function G(a){if(a.preventDefault(),!p||!o)return;P(v=>({...v,busy:!0,error:""}));const t={name:p.name.trim(),description:p.description.trim()||null,scope_type:p.scope_type,scope_id:p.scope_type==="GLOBAL"?null:Number(p.scope_id||0),is_enabled:p.is_enabled,block_categories:p.block_categories,blocked_domains:ne(p.blocked_domains_text),allowed_domains:ne(p.allowed_domains_text),blocked_apps:ne(p.blocked_apps_text),allowed_apps:ne(p.allowed_apps_text),enforce_browser_policies:p.enforce_browser_policies,enforce_hosts_file:p.enforce_hosts_file,enforce_process_guard:p.enforce_process_guard};try{const v=p.mode==="EDIT"&&p.id?await T.updatePolicy(r,p.id,t):await T.createPolicy(r,t);v!=null&&v.overview?R(v.overview):await J(),j({type:"success",text:p.mode==="EDIT"?`Política "${t.name}" atualizada e enfileirada para sincronização.`:`Política "${t.name}" criada. Os agentes Windows aplicarão automaticamente.`}),P(null)}catch(v){P(O=>({...O,busy:!1,error:v.message||"Erro ao salvar política."}))}}async function lr(){if(!(!k||!o)){s(!0);try{const a=await T.deletePolicy(r,k.id);a!=null&&a.overview?R(a.overview):await J(),j({type:"success",text:`Política "${k.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),D(null)}catch(a){j({type:"error",text:a.message||"Erro ao excluir política."})}finally{s(!1)}}}const Q=f.summary||{},Mr=c.useMemo(()=>new Set(ne(p==null?void 0:p.blocked_apps_text).map(a=>a.toLowerCase())),[p==null?void 0:p.blocked_apps_text]);return e.jsxs(Yr,{"data-policies-section":"true",children:[e.jsxs(Qr,{children:[e.jsxs(Re,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:Q.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",Q.total_policies??0," cadastradas"]})]}),e.jsxs(Re,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:Q.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",Q.protected_machines??0," com regras ativas"]})]}),e.jsxs(Re,{$tone:(Q.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:Q.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Re,{$tone:(Q.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:Q.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(Xr,{children:[e.jsxs(Jr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(Ye,{children:[e.jsxs(U,{type:"button",onClick:J,disabled:Z,children:[e.jsx(Ar,{size:13}),e.jsx("span",{children:"Atualizar"})]}),o&&M==="POLICIES"&&e.jsxs(de,{type:"button","data-new-policy-btn":"true",onClick:d,children:[e.jsx(ce,{size:14}),e.jsx("span",{children:"Nova política"})]}),o&&M==="CATEGORIES"&&e.jsxs(de,{type:"button","data-new-category-btn":"true",onClick:re,children:[e.jsx(ce,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(ca,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(xr,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":M==="POLICIES",$active:M==="POLICIES",onClick:()=>u("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(we,{children:(f.policies||[]).length})]}),e.jsxs(xr,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":M==="CATEGORIES",$active:M==="CATEGORIES",onClick:()=>u("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(we,{children:(F.categories||[]).length})]})]}),e.jsxs(Zr,{children:[!o&&e.jsxs(ve,{$type:"info","data-policies-readonly":"true",children:[e.jsx(ye,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(Q.error_machines??0)>0&&e.jsxs(ve,{$type:"error",children:[e.jsx(Fe,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[Q.error_machines," ",Q.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),B.text&&e.jsxs(ve,{$type:B.type,children:[B.type==="error"?e.jsx(Fe,{size:15}):e.jsx(Or,{size:15}),e.jsx("span",{children:B.text})]}),M==="CATEGORIES"?e.jsx(pa,{"data-categories-view":"true",children:(F.categories||[]).map(a=>e.jsxs(xa,{"data-category-card":a.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:w(a.label)}),e.jsx(we,{$bg:a.is_system?a.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:a.is_system?a.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:a.is_system?a.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),a.description&&e.jsx("p",{className:"cat-desc",children:w(a.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(a.domains||[]).length})," ",(a.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",a.policies_using_count??0," ",(a.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),o&&e.jsxs(Ye,{children:[e.jsxs(U,{type:"button","data-category-edit":a.key,onClick:()=>Ne(a),children:[e.jsx(Ee,{size:13}),e.jsx("span",{children:"Editar sites"})]}),a.is_system&&a.is_customized&&e.jsxs(U,{type:"button","data-category-reset":a.key,disabled:H===a.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>ze(a),children:[e.jsx(qr,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!a.is_system&&e.jsx(U,{type:"button",$danger:!0,"data-category-delete":a.key,disabled:H===a.key,onClick:()=>_(a),children:e.jsx(He,{size:13})})]})]}),e.jsx(Je,{children:(a.domains||[]).map(t=>e.jsx(Ze,{children:t},`${a.key}-${t}`))})]},a.key))}):e.jsxs(e.Fragment,{children:[e.jsx(ea,{children:e.jsx(ra,{children:[{key:"ALL",label:`Todas (${(f.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(a=>e.jsx(aa,{type:"button",$active:C===a.key,onClick:()=>q(a.key),children:a.label},a.key))})}),te.length===0?e.jsxs(la,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),o&&e.jsxs(de,{type:"button",onClick:d,children:[e.jsx(ce,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(oa,{children:te.map(a=>{const t=Number(a.is_enabled)===1,v=pr[a.scope_type]||pr.GLOBAL;return e.jsxs(sa,{$paused:!t,"data-policy-card":a.id,children:[e.jsxs(ta,{children:[e.jsxs(ia,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:w(a.name)}),e.jsx(we,{$bg:v.bg,$color:v.color,children:Kr[a.scope_type]||a.scope_type}),e.jsx(we,{$bg:t?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:t?"#1F513B":"#4B5563",children:t?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:w(a.scope_label)}),a.scope_sublabel?` · ${w(a.scope_sublabel)}`:""]}),a.description&&e.jsx("span",{className:"p-desc",children:w(a.description)})]}),o&&e.jsxs(Ye,{children:[e.jsx(U,{type:"button","data-policy-toggle":a.id,disabled:N===a.id,onClick:()=>x(a),children:e.jsx("span",{children:t?"Pausar":"Ativar"})}),e.jsxs(U,{type:"button","data-policy-edit":a.id,onClick:()=>y(a),children:[e.jsx(Ee,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(U,{type:"button",$danger:!0,"data-policy-delete":a.id,onClick:()=>D(a),children:[e.jsx(He,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(Ke,{children:[(a.block_categories||[]).map(O=>e.jsxs(Se,{children:[e.jsx(We,{size:11}),e.jsx("span",{children:xe.get(O)||O})]},`cat-${O}`)),(a.blocked_domains||[]).length>0&&e.jsx(Se,{children:e.jsxs("span",{children:["+",a.blocked_domains.length," ",a.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(a.blocked_apps||[]).length>0&&e.jsx(Se,{$tone:"app",children:e.jsxs("span",{children:[a.blocked_apps.length," ",a.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",a.blocked_apps.slice(0,3).join(", "),a.blocked_apps.length>3?"…":"",")"]})}),(a.allowed_domains||[]).length>0&&e.jsxs(Se,{$tone:"allow",children:[e.jsx(le,{size:11}),e.jsxs("span",{children:["Libera ",a.allowed_domains.join(", ")]})]}),(a.allowed_apps||[]).length>0&&e.jsxs(Se,{$tone:"allow",children:[e.jsx(le,{size:11}),e.jsxs("span",{children:["Libera apps: ",a.allowed_apps.join(", ")]})]})]}),e.jsxs(na,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(a.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(a.enforce_hosts_file)?"Arquivo hosts":null,Number(a.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(nr,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:a.synced_machines_count??0})," de"," ",e.jsx("strong",{children:a.affected_machines_count??0})," estações sincronizadas"]})]})]},a.id)})})]})]})]}),p&&e.jsx(Be,{onClick:()=>!p.busy&&P(null),children:e.jsxs(De,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:p.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(U,{type:"button",onClick:()=>!p.busy&&P(null),children:e.jsx(fe,{size:14})})]}),e.jsxs("form",{onSubmit:G,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[p.error&&e.jsxs(ve,{$type:"error",children:[e.jsx(Fe,{size:15}),e.jsx("span",{children:p.error})]}),e.jsxs(ke,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:p.name,onChange:a=>P(t=>({...t,name:a.target.value}))})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:p.description,onChange:a=>P(t=>({...t,description:a.target.value}))})]})]}),e.jsxs(ke,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:p.scope_type,onChange:a=>P(t=>({...t,scope_type:a.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),p.scope_type!=="GLOBAL"&&e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:p.scope_type==="UNIT"?"Selecione a unidade":p.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:p.scope_id,onChange:a=>P(t=>({...t,scope_id:a.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),p.scope_type==="UNIT"&&$.map(a=>e.jsxs("option",{value:a.id,children:[w(a.name)," (",a.code,")"]},a.id)),p.scope_type==="SECTOR"&&je.map(a=>e.jsxs("option",{value:a.id,children:[a.unitName," · ",a.name]},a.id)),p.scope_type==="MACHINE"&&g.map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",w(a.unit_name||"")," ·"," ",w(a.sector_name||""),")"]},a.id))]})]})]}),e.jsxs(Qe,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(K,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx($e,{type:"button","data-select-all-cats":"true",onClick:p.block_categories.length===(F.categories||[]).length&&(F.categories||[]).length>0?ue:E,children:p.block_categories.length===(F.categories||[]).length&&(F.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),p.block_categories.length>0&&e.jsxs($e,{type:"button","data-preview-selected-cats":"true",onClick:()=>h(a=>a==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(pe,{size:12}),e.jsx("span",{children:L==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((F.categories||[]).filter(a=>p.block_categories.includes(a.key)).flatMap(a=>a.domains||[])).size})`})]})]})]}),e.jsx(Ke,{children:(F.categories||[]).map(a=>{const t=p.block_categories.includes(a.key),v=L===a.key;return e.jsxs(ua,{$active:t,$inspected:v,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":a.key,title:a.description,onClick:()=>Te(a.key),children:[t?e.jsx(le,{size:12}):e.jsx(We,{size:12}),e.jsxs("span",{children:[w(a.label)," (",(a.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":a.key,title:`Ver os ${(a.domains||[]).length} sites dentro de ${w(a.label)}`,"aria-label":`Ver sites de ${w(a.label)}`,onClick:()=>h(O=>O===a.key?null:a.key),children:e.jsx(pe,{size:12})})]},a.key)})}),L&&(()=>{const a=L==="__SELECTED__",t=a?null:(F.categories||[]).find(X=>X.key===L),v=a?[...new Set((F.categories||[]).filter(X=>p.block_categories.includes(X.key)).flatMap(X=>X.domains||[]))].sort():(t==null?void 0:t.domains)||[],O=a?`Sites incluídos nas ${p.block_categories.length} categoria(s) selecionadas (${v.length})`:`${w((t==null?void 0:t.label)||"")} — ${v.length} sites incluídos`;return!a&&!t?null:e.jsxs(ma,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:O}),e.jsxs("div",{className:"ip-actions",children:[o&&t&&e.jsxs($e,{type:"button",onClick:()=>Ne(t),children:[e.jsx(Ee,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx($e,{type:"button",onClick:()=>h(null),children:"Fechar"})]})]}),e.jsx(Je,{children:v.map(X=>e.jsx(Ze,{children:X},`prev-${X}`))})]})})()]}),e.jsxs(ke,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:p.blocked_domains_text,onChange:a=>P(t=>({...t,blocked_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:p.allowed_domains_text,onChange:a=>P(t=>({...t,allowed_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(Qe,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(K,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(Ke,{children:(F.suggested_apps||[]).map(a=>{const t=Mr.has(a.exe.toLowerCase());return e.jsxs(da,{type:"button","data-app-chip":a.exe,$active:t,$tone:"app",onClick:()=>n(a.exe),children:[t?e.jsx(le,{size:12}):e.jsx(ce,{size:12}),e.jsx("span",{children:a.label})]},a.exe)})})]}),e.jsxs(ke,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:p.blocked_apps_text,onChange:a=>P(t=>({...t,blocked_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:p.allowed_apps_text,onChange:a=>P(t=>({...t,allowed_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(Qe,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(Xe,{children:[e.jsx("input",{type:"checkbox",checked:p.enforce_browser_policies,onChange:a=>P(t=>({...t,enforce_browser_policies:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(Xe,{children:[e.jsx("input",{type:"checkbox",checked:p.enforce_hosts_file,onChange:a=>P(t=>({...t,enforce_hosts_file:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(Xe,{children:[e.jsx("input",{type:"checkbox",checked:p.enforce_process_guard,onChange:a=>P(t=>({...t,enforce_process_guard:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",disabled:p.busy,onClick:()=>P(null),children:"Cancelar"}),e.jsx(de,{type:"submit","data-policy-save-btn":"true",disabled:p.busy,children:p.busy?"Salvando…":p.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),m&&e.jsx(Be,{style:{zIndex:980},onClick:()=>!m.busy&&z(null),children:e.jsxs(De,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:m.mode==="EDIT"?`Editar categoria — ${w(m.label)}`:"Nova categoria de sites"}),e.jsx(U,{type:"button",onClick:()=>!m.busy&&z(null),children:e.jsx(fe,{size:14})})]}),e.jsxs("form",{onSubmit:Ue,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[m.error&&e.jsxs(ve,{$type:"error",children:[e.jsx(Fe,{size:15}),e.jsx("span",{children:m.error})]}),e.jsxs(ke,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:m.label,onChange:a=>z(t=>({...t,label:a.target.value}))})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:m.description,onChange:a=>z(t=>({...t,description:a.target.value}))})]})]}),e.jsxs(K,{children:[e.jsxs("label",{children:["Sites nesta categoria (",m.domains.length,") — clique no × para remover"]}),m.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(Je,{children:m.domains.map(a=>e.jsxs(Ze,{children:[e.jsx("span",{children:a}),e.jsx("button",{type:"button","data-remove-cat-domain":a,"aria-label":`Remover ${a}`,onClick:()=>me(a),children:"×"})]},`ed-${a}`))})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:m.addInput,onChange:a=>z(t=>({...t,addInput:a.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs($e,{type:"button","data-cat-add-btn":"true",onClick:Pe,children:[e.jsx(ce,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",disabled:m.busy,onClick:()=>z(null),children:"Cancelar"}),e.jsx(de,{type:"submit","data-category-save-btn":"true",disabled:m.busy,children:m.busy?"Salvando…":"Salvar categoria"})]})]})]})}),l&&e.jsx(Be,{onClick:()=>!H&&_(null),children:e.jsxs(De,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(U,{type:"button",onClick:()=>!H&&_(null),children:e.jsx(fe,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:w(l.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",disabled:!!H,onClick:()=>_(null),children:"Cancelar"}),e.jsx(de,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!H,onClick:Ae,children:"Excluir categoria"})]})]})}),k&&e.jsx(Be,{onClick:()=>!b&&D(null),children:e.jsxs(De,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(U,{type:"button",onClick:()=>!b&&D(null),children:e.jsx(fe,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:w(k.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",disabled:b,onClick:()=>D(null),children:"Cancelar"}),e.jsx(de,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:b,onClick:lr,children:b?"Excluindo…":"Excluir política"})]})]})})]})}const ga=i.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ba=i.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ie=i.div`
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
    color: ${({$tone:r,theme:o})=>r||o.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,er=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,rr=i.div`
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
`,mr=i.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,hr=i.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,ae=i.div`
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
    font-family: ${({$mono:r,theme:o})=>r?o.fonts.mono:"inherit"};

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
`,Ce=i.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid ${({$checked:r,theme:o})=>r?"rgba(45, 106, 79, 0.35)":o.colors.borderSubtle};
  background: ${({$checked:r,theme:o})=>r?"rgba(45, 106, 79, 0.05)":o.colors.bgSurfaceSubtle};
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
`,fa=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,gr=i.button`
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
`,br=i.button`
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
`,ar=i.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid ${({$danger:r,theme:o})=>r?"rgba(200, 30, 30, 0.35)":o.colors.borderStrong};
  background: ${({$danger:r,theme:o})=>r?"rgba(200, 30, 30, 0.06)":o.colors.bgSurface};
  color: ${({$danger:r,theme:o})=>r?"#B91C1C":o.colors.textPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:o})=>r?"rgba(200, 30, 30, 0.12)":o.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,fr=i.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":r==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":r==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":r==="info"?"#334155":"#166534"};
`,ya=i.div`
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
`,ja=i.ol`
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
`,_a=i.div`
  width: 100%;
  overflow-x: auto;
`,va=i.table`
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
`,or=i.span`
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
`;function wa(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function Sa(r){if(r==null)return"Em andamento";const o=Math.max(0,Number(r));if(o<60)return`${o}s`;const $=Math.floor(o/60),g=o%60;return $<60?g>0?`${$}m ${g}s`:`${$}m`:`${Math.floor($/60)}h ${$%60}m`}function ka({token:r,currentUser:o,remoteSyncNonce:$=0}){const g=(o==null?void 0:o.role)==="ADMIN_N2",S=(o==null?void 0:o.role)==="ADMIN_N2"||(o==null?void 0:o.role)==="TECH_N1",[I,A]=c.useState(!0),[F,W]=c.useState(!1),[f,R]=c.useState(!1),[Z,ee]=c.useState(null),[M,u]=c.useState(!1),[C,q]=c.useState(!1),[B,j]=c.useState({type:"",text:""}),[N,Y]=c.useState(null),[p,P]=c.useState(null),[L,h]=c.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[k,D]=c.useState([]),[b,s]=c.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0,recording_enabled:!0,recording_fps:1,recording_quality:55,recording_max_width:1280,recording_retention_days:30,recording_max_storage_mb:5120,recording_show_banner:!0}),m=c.useRef(!1),z=c.useRef(0),l=c.useCallback(d=>{m.current=!0,s(d)},[]),_=c.useCallback((d,{forceForm:y=!1}={})=>{if(d){if(y||!m.current){const E=d.config||{};s({is_enabled:!!Number(E.is_enabled),server_host:E.server_host||"",relay_host:E.relay_host||E.server_host||"",public_key:E.public_key||"",client_download_url:E.client_download_url||"",client_sha256:E.client_sha256||"",auto_install_client:!!Number(E.auto_install_client),rotate_password_after_session:E.rotate_password_after_session!==void 0?!!Number(E.rotate_password_after_session):!0,recording_enabled:E.recording_enabled!==void 0?!!Number(E.recording_enabled):!0,recording_fps:Number(E.recording_fps||1)>=2?2:1,recording_quality:Number(E.recording_quality||55),recording_max_width:[960,1280,1920].includes(Number(E.recording_max_width))?Number(E.recording_max_width):1280,recording_retention_days:Number(E.recording_retention_days||30),recording_max_storage_mb:Number(E.recording_max_storage_mb||5120),recording_show_banner:E.recording_show_banner!==void 0?!!Number(E.recording_show_banner):!0}),y&&(m.current=!1)}d.summary&&h(d.summary),Array.isArray(d.recent_sessions)&&D(d.recent_sessions)}},[]),H=c.useCallback(async({forceForm:d=!1}={})=>{if(!r)return;const y=++z.current;A(!0);try{const[E,ue]=await Promise.all([T.getRemoteConfig(r),g?T.getRemoteRecordingStorage(r).catch(()=>null):Promise.resolve(null)]);if(y!==z.current)return;_(E,{forceForm:d}),ue&&Y(ue)}catch(E){y===z.current&&j({type:"error",text:E.message})}finally{y===z.current&&A(!1)}},[r,g,_]);c.useEffect(()=>{H()},[H,$]);async function se(d){if(d.preventDefault(),!g)return;const y=++z.current;W(!0),j({type:"",text:""});try{const E=await T.updateRemoteConfig(r,{is_enabled:b.is_enabled,server_host:b.server_host.trim(),relay_host:(b.relay_host||b.server_host).trim(),public_key:b.public_key.trim(),client_download_url:b.client_download_url.trim(),client_sha256:b.client_sha256.trim(),auto_install_client:b.auto_install_client,rotate_password_after_session:b.rotate_password_after_session,recording_enabled:b.recording_enabled,recording_fps:Number(b.recording_fps||1),recording_quality:Number(b.recording_quality||55),recording_max_width:Number(b.recording_max_width||1280),recording_retention_days:Number(b.recording_retention_days||30),recording_max_storage_mb:Number(b.recording_max_storage_mb||5120),recording_show_banner:b.recording_show_banner,default_access_mode:"UNATTENDED"});y>=z.current&&(_(E,{forceForm:!0}),g&&T.getRemoteRecordingStorage(r).then(Y).catch(()=>{})),j({type:"ok",text:b.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(E){j({type:"error",text:E.message})}finally{W(!1)}}async function J(){if(S){R(!0),j({type:"",text:""});try{await T.downloadTechnicianSetupScript(r),j({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(d){j({type:"error",text:d.message})}finally{R(!1)}}}async function je(d){if(!(!S||!d)){ee(d);try{await T.endRemoteSession(r,d),await H(),j({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(y){j({type:"error",text:y.message})}finally{ee(null)}}}const xe=!!(b.server_host.trim()&&b.public_key.trim()),te="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return e.jsxs(ga,{"data-remote-settings-section":"true",children:[e.jsxs(ba,{children:[e.jsxs(Ie,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[L.ready_machines," / ",L.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(Ie,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:L.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(Ie,{$tone:L.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:L.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(Ie,{$tone:L.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[L.pending_machines," / ",L.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),B.text&&e.jsx(fr,{$type:B.type,role:"status","data-remote-feedback":B.type,children:B.text}),e.jsxs(er,{children:[e.jsxs(rr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Tr,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs(br,{type:"button",onClick:()=>u(d=>!d),children:[e.jsx(Gr,{size:13}),e.jsx("span",{children:M?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs(br,{type:"button",onClick:()=>H({forceForm:!0}),disabled:I,children:[e.jsx(Ar,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(mr,{children:[!g&&e.jsx(fr,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),M&&e.jsxs(ya,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(ar,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var d;(d=navigator.clipboard)==null||d.writeText(te).catch(()=>{}),q(!0),setTimeout(()=>q(!1),1600)},children:[C?e.jsx(le,{size:12}):e.jsx(Fr,{size:12}),e.jsx("span",{children:C?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:te})]}),e.jsxs("form",{onSubmit:se,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(Ce,{$checked:b.is_enabled,$disabled:!g,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:b.is_enabled,disabled:!g,onChange:d=>l(y=>({...y,is_enabled:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(hr,{children:[e.jsxs(ae,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!g,value:b.server_host,onChange:d=>l(y=>({...y,server_host:d.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(ae,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!g,value:b.relay_host,onChange:d=>l(y=>({...y,relay_host:d.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(ae,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!g,value:b.public_key,onChange:d=>l(y=>({...y,public_key:d.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(ae,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!g,value:b.client_download_url,onChange:d=>l(y=>({...y,client_download_url:d.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(ae,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!g,value:b.client_sha256,onChange:d=>l(y=>({...y,client_sha256:d.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(Ce,{$checked:b.rotate_password_after_session,$disabled:!g,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:b.rotate_password_after_session,disabled:!g,onChange:d=>l(y=>({...y,rotate_password_after_session:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(Ce,{$checked:b.auto_install_client,$disabled:!g,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:b.auto_install_client,disabled:!g,onChange:d=>l(y=>({...y,auto_install_client:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),e.jsxs("div",{"data-remote-recording-config":"true",style:{border:"1px solid rgba(15, 118, 110, 0.24)",background:"rgba(15, 118, 110, 0.03)",borderRadius:10,padding:"14px 16px",display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 320px",minWidth:0},children:[e.jsxs("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"#0F172A",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ye,{size:15}),e.jsx("span",{children:"Gravação Auditável de Sessões (PAM / LGPD)"})]}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#5B655F",marginTop:2},children:"Captura inteligente de quadros + linha do tempo de janelas (zero keylogger), cifrada em AES-256-GCM na VPS com selo SHA-256."})]}),g&&N&&e.jsxs("div",{"data-remote-recording-storage":"true",style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,minWidth:190},children:[e.jsxs("div",{style:{fontSize:"0.71rem",fontWeight:700,color:"#0F766E",fontFamily:"monospace"},children:[N.used_mb.toFixed(1)," MB / ",(N.quota_mb/1024).toFixed(1)," GB (",N.usage_pct,"%)"]}),e.jsx("div",{style:{width:190,height:6,borderRadius:999,background:"#E2E8F0",overflow:"hidden"},children:e.jsx("div",{style:{width:`${Math.min(100,Math.max(0,Number(N.usage_pct||0)))}%`,height:"100%",background:N.usage_pct>85?"#DC2626":"#0F766E",transition:"width 0.3s ease"}})}),e.jsxs("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:[N.active_recordings_count," gravação(ões) ativa(s) · retenção ",N.retention_days,"d"]})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(Ce,{$checked:b.recording_enabled,$disabled:!g,children:[e.jsx("input",{id:"remote-recording-enabled-toggle",type:"checkbox",checked:b.recording_enabled,disabled:!g,onChange:d=>l(y=>({...y,recording_enabled:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Gravar tela automaticamente ao acessar"}),e.jsx("span",{className:"tg-desc",children:"Inicia gravação criptografada assim que qualquer sessão remota abre (agentes v2.13.0+)."})]})]}),e.jsxs(Ce,{$checked:b.recording_show_banner,$disabled:!g||!b.recording_enabled,children:[e.jsx("input",{id:"remote-recording-banner-toggle",type:"checkbox",checked:b.recording_show_banner,disabled:!g||!b.recording_enabled,onChange:d=>l(y=>({...y,recording_show_banner:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exibir banner de transparência LGPD na estação"}),e.jsx("span",{className:"tg-desc",children:"Aviso discreto no topo da tela informando ao usuário que o suporte está gravado para auditoria."})]})]})]}),e.jsxs(hr,{children:[e.jsxs(ae,{children:[e.jsx("label",{htmlFor:"remote-recording-fps",children:"Taxa de captura (Smart Frames)"}),e.jsxs("select",{id:"remote-recording-fps",disabled:!g||!b.recording_enabled,value:b.recording_fps,onChange:d=>l(y=>({...y,recording_fps:Number(d.target.value)})),children:[e.jsx("option",{value:1,children:"1 FPS (Econômico — recomendado, ~5 MB / 10 min)"}),e.jsx("option",{value:2,children:"2 FPS (Alta fluidez — ~10 MB / 10 min)"})]})]}),e.jsxs(ae,{children:[e.jsx("label",{htmlFor:"remote-recording-width",children:"Resolução máxima"}),e.jsxs("select",{id:"remote-recording-width",disabled:!g||!b.recording_enabled,value:b.recording_max_width,onChange:d=>l(y=>({...y,recording_max_width:Number(d.target.value)})),children:[e.jsx("option",{value:960,children:"960px (Ultra-econômico)"}),e.jsx("option",{value:1280,children:"1280px HD (Recomendado)"}),e.jsx("option",{value:1920,children:"1920px Full HD"})]})]}),e.jsxs(ae,{children:[e.jsx("label",{htmlFor:"remote-recording-retention",children:"Retenção automática na VPS"}),e.jsxs("select",{id:"remote-recording-retention",disabled:!g,value:b.recording_retention_days,onChange:d=>l(y=>({...y,recording_retention_days:Number(d.target.value)})),children:[e.jsx("option",{value:7,children:"7 dias"}),e.jsx("option",{value:15,children:"15 dias"}),e.jsx("option",{value:30,children:"30 dias (Padrão econômico)"}),e.jsx("option",{value:60,children:"60 dias"}),e.jsx("option",{value:90,children:"90 dias"}),e.jsx("option",{value:180,children:"180 dias (Auditoria estendida)"}),e.jsx("option",{value:365,children:"365 dias"})]})]}),e.jsxs(ae,{children:[e.jsx("label",{htmlFor:"remote-recording-quota",children:"Limite máximo de disco (expurgo FIFO)"}),e.jsxs("select",{id:"remote-recording-quota",disabled:!g,value:b.recording_max_storage_mb,onChange:d=>l(y=>({...y,recording_max_storage_mb:Number(d.target.value)})),children:[e.jsx("option",{value:1024,children:"1 GB"}),e.jsx("option",{value:2048,children:"2 GB"}),e.jsx("option",{value:5120,children:"5 GB (Padrão VPS)"}),e.jsx("option",{value:10240,children:"10 GB"}),e.jsx("option",{value:20480,children:"20 GB"}),e.jsx("option",{value:51200,children:"50 GB"})]})]})]})]}),g&&e.jsxs(fa,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ye,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(gr,{type:"submit",disabled:F,"data-remote-save-btn":"true",children:F?"Salvando...":"Salvar configuração"})]})]})]})]}),S&&e.jsxs(er,{"data-remote-tech-setup-card":"true",children:[e.jsxs(rr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(gr,{type:"button",disabled:!xe||f,onClick:J,"data-remote-download-script-btn":"true",title:xe?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(Rr,{size:14}),e.jsx("span",{children:f?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(mr,{children:e.jsxs(ja,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(er,{"data-remote-sessions-card":"true",children:[e.jsxs(rr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(nr,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[k.length," registro(s) recente(s)"]})]}),e.jsx(_a,{children:e.jsxs(va,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),g&&e.jsx("th",{children:"Gravação"}),S&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:k.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6+(g?1:0)+(S?1:0),style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):k.map(d=>{const y=d.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:w(d.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[w(d.unit_name||""),d.sector_name?` · ${w(d.sector_name)}`:""]})]}),e.jsx("td",{children:w(d.user_name||"Operador")}),e.jsx("td",{children:d.reason?w(d.reason):"—"}),e.jsx("td",{className:"mono",children:wa(d.started_at)}),e.jsx("td",{className:"mono",children:Sa(d.duration_seconds)}),e.jsx("td",{children:e.jsx(or,{$bg:y?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:y?"#1D4ED8":"#1F513B",children:y?"Ativa":"Encerrada"})}),g&&e.jsx("td",{children:d.has_recording?e.jsxs(ar,{type:"button","data-settings-watch-recording":d.session_uuid,onClick:()=>P(d.session_uuid),title:`Assistir gravação criptografada (${d.recording_frame_count||0} quadros)`,children:[e.jsx(Br,{size:11}),e.jsxs("span",{children:["Assistir (",d.recording_frame_count||0,"q)"]})]}):d.recording_status==="RECORDING"?e.jsx(or,{$bg:"rgba(220, 38, 38, 0.10)",$color:"#B91C1C",children:"● Gravando"}):d.recording_status==="EXPIRED_PURGED"?e.jsx(or,{$bg:"rgba(100, 116, 139, 0.12)",$color:"#475569",children:"Expurgada"}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})}),S&&e.jsx("td",{children:y?e.jsxs(ar,{type:"button",$danger:!0,disabled:Z===d.session_uuid,onClick:()=>je(d.session_uuid),children:[e.jsx(Ve,{size:12}),e.jsx("span",{children:Z===d.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},d.session_uuid||d.id)})})]})})]}),g&&p&&e.jsx(Ur,{token:r,sessionUuid:p,onClose:()=>P(null)})]})}const $a=i.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ca=i.div`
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
`,yr=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,jr=i.div`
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
`,_r=i.button`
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
`,Le=i.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid ${({theme:r})=>r.colors.borderStrong};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,theme:o})=>r?"#B91C1C":o.colors.textPrimary};
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:o})=>r?"rgba(200, 30, 30, 0.09)":o.colors.bgSurfaceHover};
  }
`,Ea=i.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,vr=i.table`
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
`,sr=i.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$tone:r})=>r==="ok"?"rgba(31, 122, 84, 0.12)":r==="warn"?"rgba(217, 119, 6, 0.13)":r==="info"?"rgba(29, 78, 216, 0.11)":"rgba(100, 116, 139, 0.13)"};
  color: ${({$tone:r})=>r==="ok"?"#166534":r==="warn"?"#92400E":r==="info"?"#1E40AF":"#475569"};
`,Na=i.form`
  padding: 16px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Pa=i.div`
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
`,za=i.div`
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
`,Ir=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}],wr={GLOBAL:"Global",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},Aa={SCHEDULED_SHUTDOWN:{label:"Desligamento executado",tone:"ok"},USER_DEFERRED:{label:"Adiado pelo usuário",tone:"warn"},CANCELLED_ACTIVE_SESSION:{label:"Cancelado (em uso)",tone:"info"},SKIPPED_PROTECTED:{label:"Poupado (protegido)",tone:"muted"}},Sr={id:null,name:"",scope_type:"GLOBAL",scope_id:"",shutdown_time:"18:30",days_of_week:[1,2,3,4,5],action_type:"SHUTDOWN",warning_minutes:5,allow_user_defer:!0,defer_minutes:60,max_defers_per_day:2,respect_unit_24h:!0,is_enabled:!0};function Lr(r){if(Array.isArray(r)){const g=[...new Set(r.map(Number).filter(S=>S>=1&&S<=7))].sort((S,I)=>S-I);return g.length>0?g:[1,2,3,4,5]}const o=String(r||"").trim();if(!o)return[1,2,3,4,5];const $=[...new Set(o.split(",").map(g=>Number(g.trim())).filter(g=>g>=1&&g<=7))].sort((g,S)=>g-S);return $.length>0?$:[1,2,3,4,5]}function Ta(r){const o=Lr(r);return o.join(",")==="1,2,3,4,5"?"Seg–Sex":o.join(",")==="1,2,3,4,5,6,7"?"Todos os dias":o.map($=>{var g;return((g=Ir.find(S=>S.id===$))==null?void 0:g.label)||String($)}).join(", ")}function Fa(r){return r.scope_type==="MACHINE"?r.machine_hostname||`Estação #${r.machine_id}`:r.scope_type==="SECTOR"?r.sector_name||`Setor #${r.sector_id}`:r.scope_type==="UNIT"?r.unit_name||`Unidade #${r.unit_id}`:"Toda a rede"}function Ra(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?String(r):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Ba({token:r,currentUser:o,units:$=[],allMachines:g=[],powerSyncNonce:S=0}){const I=(o==null?void 0:o.role)==="ADMIN_N2",[A,F]=c.useState([]),[W,f]=c.useState([]),[R,Z]=c.useState(!0),[ee,M]=c.useState(!1),[u,C]=c.useState(Sr),[q,B]=c.useState(!1),[j,N]=c.useState(null),Y=c.useMemo(()=>{const s=new Map;for(const m of g)m.sector_id&&!s.has(Number(m.sector_id))&&s.set(Number(m.sector_id),{id:Number(m.sector_id),name:w(m.sector_name||`Setor #${m.sector_id}`),unitName:w(m.unit_name||"")});return[...s.values()].sort((m,z)=>m.name.localeCompare(z.name,"pt-BR"))},[g]),p=c.useCallback(async()=>{if(r)try{const s=await T.getPowerSchedules(r);F(Array.isArray(s.schedules)?s.schedules:[]),f(Array.isArray(s.recent_events)?s.recent_events:[])}catch(s){N({err:!0,text:s.message||"Falha ao carregar agendas de desligamento."})}finally{Z(!1)}},[r]);c.useEffect(()=>{p()},[p,S]);function P(){N(null),C({...Sr}),M(!0)}function L(s){N(null);const m=s.scope_type==="UNIT"?s.unit_id:s.scope_type==="SECTOR"?s.sector_id:s.scope_type==="MACHINE"?s.machine_id:"";C({id:s.id,name:s.name||"",scope_type:s.scope_type||"GLOBAL",scope_id:m?String(m):"",shutdown_time:s.shutdown_time||"18:30",days_of_week:Lr(s.days_of_week),action_type:s.action_type||"SHUTDOWN",warning_minutes:Number(s.warning_minutes??5),allow_user_defer:!!s.allow_user_defer,defer_minutes:Number(s.defer_minutes??60),max_defers_per_day:Number(s.max_defers_per_day??2),respect_unit_24h:!!s.respect_unit_24h,is_enabled:!!s.is_enabled}),M(!0)}function h(s){C(m=>{const l=m.days_of_week.includes(s)?m.days_of_week.filter(_=>_!==s):[...m.days_of_week,s].sort((_,H)=>_-H);return{...m,days_of_week:l.length>0?l:m.days_of_week}})}async function k(s){if(s.preventDefault(),!(!I||q)){B(!0),N(null);try{const m=u.scope_id?Number(u.scope_id):null,z={name:u.name.trim(),scope_type:u.scope_type,unit_id:u.scope_type==="UNIT"?m:null,sector_id:u.scope_type==="SECTOR"?m:null,machine_id:u.scope_type==="MACHINE"?m:null,shutdown_time:u.shutdown_time,days_of_week:u.days_of_week,action_type:u.action_type,warning_minutes:Number(u.warning_minutes),allow_user_defer:!!u.allow_user_defer,defer_minutes:Number(u.defer_minutes),max_defers_per_day:Number(u.max_defers_per_day),respect_unit_24h:!!u.respect_unit_24h,is_enabled:!!u.is_enabled};u.id?(await T.updatePowerShutdownSchedule(r,u.id,z),N({err:!1,text:"Agenda de desligamento atualizada e sincronizada com os agentes."})):(await T.createPowerShutdownSchedule(r,z),N({err:!1,text:"Agenda de desligamento criada. Agentes v2.12+ sincronizam automaticamente."})),M(!1),await p()}catch(m){N({err:!0,text:m.message||"Não foi possível salvar a agenda."})}finally{B(!1)}}}async function D(s){if(I){N(null);try{await T.updatePowerShutdownSchedule(r,s.id,{is_enabled:!s.is_enabled}),await p()}catch(m){N({err:!0,text:m.message||"Falha ao alternar status da agenda."})}}}async function b(s){if(I){N(null);try{await T.deletePowerShutdownSchedule(r,s.id),N({err:!1,text:`Agenda "${s.name}" removida com sucesso.`}),await p()}catch(m){N({err:!0,text:m.message||"Falha ao excluir agenda."})}}}return e.jsxs($a,{"data-power-schedules-section":"true",children:[e.jsxs(Ca,{children:[e.jsx(ye,{size:18,style:{flexShrink:0,marginTop:1}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Proteção automática ativa:"})," unidades marcadas como ",e.jsx("strong",{children:"24 horas (UPA/Hospital)"})," ","e equipamentos com chassi ",e.jsx("strong",{children:"Servidor"})," nunca são desligados automaticamente. Antes de executar, o agente exibe um ",e.jsx("strong",{children:"aviso com contagem regressiva"})," na tela e permite ao profissional clicar em"," ",e.jsx("strong",{children:"“Adiar”"})," caso ainda esteja em atendimento. Precedência:"," ",e.jsx("strong",{children:"Estação > Setor > Unidade > Global"}),"."]})]}),j&&e.jsx(Ea,{$err:j.err,children:j.text}),e.jsxs(yr,{children:[e.jsxs(jr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Dr,{size:16})," Agendas de Desligamento Automático"]}),e.jsx("p",{children:"Programe horários fora do expediente para desligar ou hibernar estações automaticamente e reduzir a conta de luz."})]}),I&&e.jsxs(_r,{type:"button",onClick:P,"data-power-new-btn":"true",children:[e.jsx(ce,{size:14}),e.jsx("span",{children:"Nova agenda"})]})]}),ee&&I&&e.jsxs(Na,{onSubmit:k,"data-power-schedule-form":"true",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("strong",{style:{fontSize:"0.84rem"},children:u.id?"Editar agenda de desligamento":"Criar nova agenda de desligamento"}),e.jsx(Le,{type:"button",onClick:()=>M(!1),title:"Fechar formulário",children:e.jsx(fe,{size:13})})]}),e.jsxs(Pa,{children:[e.jsxs("label",{className:"span2",children:["Nome da agenda",e.jsx("input",{type:"text",required:!0,"data-power-input":"name",placeholder:"Ex.: Desligamento Noturno USFs (18:30)",value:u.name,onChange:s=>C({...u,name:s.target.value})})]}),e.jsxs("label",{children:["Horário local (HH:MM)",e.jsx("input",{type:"time",required:!0,"data-power-input":"time",value:u.shutdown_time,onChange:s=>C({...u,shutdown_time:s.target.value})})]}),e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-power-input":"scope_type",value:u.scope_type,onChange:s=>C({...u,scope_type:s.target.value,scope_id:""}),children:[e.jsx("option",{value:"GLOBAL",children:"Global (toda a rede)"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"MACHINE",children:"Estação específica"})]})]}),u.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",wr[u.scope_type],")",e.jsxs("select",{required:!0,"data-power-input":"scope_id",value:u.scope_id,onChange:s=>C({...u,scope_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Selecione..."}),u.scope_type==="UNIT"&&$.map(s=>e.jsxs("option",{value:s.id,children:[w(s.name)," (",w(s.neighborhood||"Ipojuca"),")"]},s.id)),u.scope_type==="SECTOR"&&Y.map(s=>e.jsxs("option",{value:s.id,children:[s.name," — ",s.unitName]},s.id)),u.scope_type==="MACHINE"&&g.filter(s=>Number(s.is_revoked||0)!==1).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",w(s.unit_name||""),")"]},s.id))]})]}),e.jsxs("label",{children:["Ação no Windows",e.jsxs("select",{value:u.action_type,onChange:s=>C({...u,action_type:s.target.value}),children:[e.jsx("option",{value:"SHUTDOWN",children:"Desligar (economia total)"}),e.jsx("option",{value:"HIBERNATE",children:"Hibernar (preserva abas)"})]})]}),e.jsxs("label",{children:["Aviso prévio na tela (min)",e.jsx("input",{type:"number",min:1,max:30,value:u.warning_minutes,onChange:s=>C({...u,warning_minutes:Number(s.target.value)})})]}),e.jsxs("label",{children:["Adiamento (min) / Máx. por dia",e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("input",{type:"number",min:15,max:180,disabled:!u.allow_user_defer,value:u.defer_minutes,onChange:s=>C({...u,defer_minutes:Number(s.target.value)}),style:{width:"55%"}}),e.jsx("input",{type:"number",min:0,max:5,disabled:!u.allow_user_defer,value:u.max_defers_per_day,onChange:s=>C({...u,max_defers_per_day:Number(s.target.value)}),style:{width:"45%"}})]})]}),e.jsxs("label",{className:"full",children:["Dias da semana",e.jsx(za,{children:Ir.map(s=>e.jsx("button",{type:"button",className:u.days_of_week.includes(s.id)?"active":"",onClick:()=>h(s.id),children:s.label},s.id))})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:u.allow_user_defer,onChange:s=>C({...u,allow_user_defer:s.target.checked})}),"Permitir que o profissional clique em “Adiar” na bandeja se estiver em atendimento"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:u.respect_unit_24h,onChange:s=>C({...u,respect_unit_24h:s.target.checked})}),"Poupar automaticamente unidades 24h (UPA / Hospital / Maternidade)"]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:e.jsxs(_r,{type:"submit",disabled:q,"data-power-save-btn":"true",children:[e.jsx(le,{size:14}),e.jsx("span",{children:q?"Salvando...":u.id?"Salvar alterações":"Criar agenda"})]})})]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(vr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Horário & Dias"}),e.jsx("th",{children:"Aviso & Adiamento"}),e.jsx("th",{style:{textAlign:"right"},children:"PCs Alvo"}),e.jsx("th",{children:"Status"}),I&&e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:R?e.jsx("tr",{children:e.jsx("td",{colSpan:I?7:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Carregando agendas de desligamento..."})}):A.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:I?7:6,style:{textAlign:"center",padding:20,color:"#64748B"},children:["Nenhuma agenda de desligamento cadastrada. ",I?"Clique em “Nova agenda” para programar o desligamento fora do expediente.":""]})}):A.map(s=>e.jsxs("tr",{"data-power-schedule-row":s.id,children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:w(s.name)}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.action_type==="HIBERNATE"?"Hibernar":"Desligar",s.respect_unit_24h?" · Poupa 24h/UPA":""]})]}),e.jsxs("td",{children:[e.jsx(sr,{$tone:"info",children:wr[s.scope_type]||s.scope_type}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#475569",marginTop:2},children:w(Fa(s))})]}),e.jsxs("td",{children:[e.jsx("span",{className:"mono",style:{fontWeight:700,fontSize:"0.84rem"},children:s.shutdown_time}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B"},children:Ta(s.days_of_week)})]}),e.jsxs("td",{style:{fontSize:"0.73rem",color:"#475569"},children:["Aviso ",s.warning_minutes," min",e.jsx("div",{children:s.allow_user_defer?`Adiar ${s.defer_minutes} min (até ${s.max_defers_per_day}×/dia)`:"Sem adiamento"})]}),e.jsx("td",{className:"mono",style:{textAlign:"right",fontWeight:700},children:Number(s.affected_machines_count||0)}),e.jsx("td",{children:e.jsx(sr,{$tone:s.is_enabled?"ok":"muted",children:s.is_enabled?"Ativa":"Pausada"})}),I&&e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:5},children:[e.jsx(Le,{type:"button","data-power-toggle":s.id,title:s.is_enabled?"Pausar agenda":"Reativar agenda",onClick:()=>D(s),children:s.is_enabled?e.jsx(Hr,{size:12}):e.jsx(Br,{size:12})}),e.jsx(Le,{type:"button",title:"Editar agenda",onClick:()=>L(s),children:e.jsx(Ee,{size:12})}),e.jsx(Le,{type:"button",$danger:!0,title:"Excluir agenda",onClick:()=>b(s),children:e.jsx(He,{size:12})})]})})]},s.id))})]})})]}),e.jsxs(yr,{children:[e.jsx(jr,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(nr,{size:16})," Histórico de Desligamentos & Adiamentos"]}),e.jsx("p",{children:"Registro auditável das execuções automáticas e adiamentos solicitados pelos usuários nas unidades."})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(vr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Usuário / Detalhes"})]})}),e.jsx("tbody",{children:W.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Nenhum desligamento automático ou adiamento registrado até o momento."})}):W.slice(0,30).map(s=>{const m=Aa[s.event_type]||{label:s.event_type,tone:"muted"};return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",style:{whiteSpace:"nowrap",fontSize:"0.73rem"},children:Ra(s.occurred_at||s.created_at)}),e.jsx("td",{style:{fontWeight:700},children:s.machine_hostname||s.hostname||`PC #${s.machine_id}`}),e.jsx("td",{style:{color:"#64748B"},children:w(s.unit_name||"—")}),e.jsx("td",{children:e.jsx(sr,{$tone:m.tone,children:m.label})}),e.jsx("td",{children:w(s.schedule_name||"—")}),e.jsx("td",{style:{color:"#475569",fontSize:"0.73rem"},children:[s.user_name?`Usuário: ${s.user_name}`:null,s.details].filter(Boolean).join(" · ")||"—"})]},s.id)})})]})})]})]})}const Da=i.div`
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
`,kr=i.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 14px;
  border-radius: 6px;
  border: none;
  background: ${({$active:r,theme:o})=>r?o.colors.brandPrimary:"transparent"};
  color: ${({$active:r,theme:o})=>r?"#FFFFFF":o.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({$active:r,theme:o})=>r?"#FFFFFF":o.colors.textPrimary};
  }
`,$r=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Cr=i.div`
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
`,Ia=i.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,La=i.div`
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
`,Ma=i.div`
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
`,Oa=i.div`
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
`,qa=i.button`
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
`,Ga=i.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.25)":"rgba(31,122,84,0.25)"};
`,Ha=i.table`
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
`,tr={GREEN:0,YELLOW:.01885,RED_1:.04463,RED_2:.07877},Wa=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}];function Va({token:r,currentUser:o,units:$=[],allMachines:g=[],initialSubTab:S="TARIFF",powerSyncNonce:I=0}){const A=(o==null?void 0:o.role)==="ADMIN_N2",[F,W]=c.useState(S||"TARIFF");c.useEffect(()=>{S&&W(S)},[S]);const[f,R]=c.useState({city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500",tariff_flag:"GREEN",flag_surcharge_brl:"0.00000",work_start_hour:7,work_end_hour:17,work_days:[1,2,3,4,5],include_network_devices:!0,co2_kg_per_kwh:"0.0385"}),[Z,ee]=c.useState({}),[M,u]=c.useState(!1),[C,q]=c.useState(null),[B,j]=c.useState(null),N=c.useCallback(async()=>{if(r)try{const h=await T.getEnergySettings(r),k=h.settings||{};R({city_name:k.city_name||"Ipojuca - PE",utility_provider:k.utility_provider||"Neoenergia Pernambuco",kwh_tariff_brl:Number(k.kwh_tariff_brl??1.125).toFixed(5),tariff_flag:k.tariff_flag||"GREEN",flag_surcharge_brl:Number(k.flag_surcharge_brl??0).toFixed(5),work_start_hour:Number(k.work_start_hour??7),work_end_hour:Number(k.work_end_hour??17),work_days:String(k.work_days||"1,2,3,4,5").split(",").map(D=>Number(D.trim())).filter(D=>D>=1&&D<=7),include_network_devices:k.include_network_devices!==!1,co2_kg_per_kwh:Number(k.co2_kg_per_kwh??.0385).toFixed(4)}),ee(h.unit_overrides||{})}catch(h){j({err:!0,text:h.message})}},[r]);c.useEffect(()=>{N()},[N]);const Y=Number(f.kwh_tariff_brl||0)+(f.tariff_flag==="CUSTOM"?Number(f.flag_surcharge_brl||0):tr[f.tariff_flag]||0),p=h=>{A&&R(k=>{const b=k.work_days.includes(h)?k.work_days.filter(s=>s!==h):[...k.work_days,h].sort((s,m)=>s-m);return{...k,work_days:b.length>0?b:[1]}})},P=async h=>{if(h.preventDefault(),!!A){u(!0),j(null);try{await T.updateEnergySettings(r,{city_name:f.city_name,utility_provider:f.utility_provider,kwh_tariff_brl:Number(f.kwh_tariff_brl),tariff_flag:f.tariff_flag,flag_surcharge_brl:f.tariff_flag==="CUSTOM"?Number(f.flag_surcharge_brl):tr[f.tariff_flag]||0,work_start_hour:Number(f.work_start_hour),work_end_hour:Number(f.work_end_hour),work_days:f.work_days.join(","),include_network_devices:f.include_network_devices,co2_kg_per_kwh:Number(f.co2_kg_per_kwh)}),j({err:!1,text:"Tarifa municipal e expediente salvos. Os custos do painel foram recalculados."}),await N()}catch(k){j({err:!0,text:k.message})}finally{u(!1)}}},L=async(h,k)=>{if(A){q(h),j(null);try{const D=Z[h]||{};await T.updateUnitEnergySettings(r,h,{...D,is_24h:k}),j({err:!1,text:`Regime de expediente da unidade atualizado (${k?"24 horas":"horário comercial"}).`}),await N()}catch(D){j({err:!0,text:D.message})}finally{q(null)}}};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},"data-energy-settings":"true",children:[e.jsxs(Da,{children:[e.jsxs(kr,{type:"button","data-energy-settings-tab":"TARIFF",$active:F==="TARIFF",onClick:()=>W("TARIFF"),children:[e.jsx(Ve,{size:13}),e.jsx("span",{children:"Tarifa & Expediente"})]}),e.jsxs(kr,{type:"button","data-energy-settings-tab":"SHUTDOWN",$active:F==="SHUTDOWN",onClick:()=>W("SHUTDOWN"),children:[e.jsx(Dr,{size:13}),e.jsx("span",{children:"Desligamento Automático"})]})]}),F==="SHUTDOWN"?e.jsx(Ba,{token:r,currentUser:o,units:$,allMachines:g,powerSyncNonce:I}):e.jsxs(e.Fragment,{children:[e.jsxs($r,{children:[e.jsxs(Cr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Ve,{size:16})," Tarifa Elétrica & Expediente Padrão"]}),e.jsx("p",{children:"Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente."})]}),e.jsxs("div",{style:{padding:"6px 12px",borderRadius:8,background:"rgba(45,106,79,0.1)",color:"#166534",fontFamily:"monospace",fontWeight:700,fontSize:"0.84rem"},children:["Tarifa efetiva: R$ ",Y.toFixed(5)," / kWh"]})]}),e.jsxs(Ia,{children:[B&&e.jsx(Ga,{$err:B.err,children:B.text}),e.jsxs(Ma,{children:[e.jsx("strong",{children:"Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):"}),e.jsx("button",{type:"button",disabled:!A,onClick:()=>R(h=>({...h,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500"})),children:"Com impostos (~R$ 1,125/kWh)"}),e.jsx("button",{type:"button",disabled:!A,onClick:()=>R(h=>({...h,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"0.84400"})),children:"Base ANEEL s/ tributos (R$ 0,844/kWh)"})]}),e.jsxs("form",{onSubmit:P,children:[e.jsxs(La,{children:[e.jsxs("label",{children:["Cidade / Município",e.jsx("input",{disabled:!A,value:f.city_name,onChange:h=>R({...f,city_name:h.target.value})})]}),e.jsxs("label",{children:["Concessionária",e.jsx("input",{disabled:!A,value:f.utility_provider,onChange:h=>R({...f,utility_provider:h.target.value})})]}),e.jsxs("label",{children:["Tarifa base (R$ / kWh)",e.jsx("input",{"data-energy-input":"tariff",type:"number",step:"0.00001",min:"0.05",max:"10",disabled:!A,value:f.kwh_tariff_brl,onChange:h=>R({...f,kwh_tariff_brl:h.target.value})})]}),e.jsxs("label",{children:["Bandeira tarifária ANEEL",e.jsxs("select",{"data-energy-input":"flag",disabled:!A,value:f.tariff_flag,onChange:h=>{const k=h.target.value;R({...f,tariff_flag:k,flag_surcharge_brl:k==="CUSTOM"?f.flag_surcharge_brl:Number(tr[k]||0).toFixed(5)})},children:[e.jsx("option",{value:"GREEN",children:"Verde (+R$ 0,00000 / kWh)"}),e.jsx("option",{value:"YELLOW",children:"Amarela (+R$ 0,01885 / kWh)"}),e.jsx("option",{value:"RED_1",children:"Vermelha Patamar 1 (+R$ 0,04463 / kWh)"}),e.jsx("option",{value:"RED_2",children:"Vermelha Patamar 2 (+R$ 0,07877 / kWh)"}),e.jsx("option",{value:"CUSTOM",children:"Adicional personalizado"})]})]}),f.tariff_flag==="CUSTOM"&&e.jsxs("label",{children:["Adicional de bandeira (R$ / kWh)",e.jsx("input",{type:"number",step:"0.00001",min:"0",max:"2",disabled:!A,value:f.flag_surcharge_brl,onChange:h=>R({...f,flag_surcharge_brl:h.target.value})})]}),e.jsxs("label",{children:["Início do expediente padrão (hora)",e.jsx("input",{type:"number",min:0,max:23,disabled:!A,value:f.work_start_hour,onChange:h=>R({...f,work_start_hour:Number(h.target.value)})})]}),e.jsxs("label",{children:["Fim do expediente padrão (hora)",e.jsx("input",{type:"number",min:1,max:24,disabled:!A,value:f.work_end_hour,onChange:h=>R({...f,work_end_hour:Number(h.target.value)})})]}),e.jsxs("label",{className:"full",children:["Dias úteis padrão",e.jsx(Oa,{children:Wa.map(h=>e.jsx("button",{type:"button",disabled:!A,className:f.work_days.includes(h.id)?"active":"",onClick:()=>p(h.id),children:h.label},h.id))})]}),e.jsxs("label",{children:["Fator de emissão CO₂ (kg / kWh · Brasil SIN)",e.jsx("input",{type:"number",step:"0.0001",min:"0",max:"2",disabled:!A,value:f.co2_kg_per_kwh,onChange:h=>R({...f,co2_kg_per_kwh:h.target.value})})]}),e.jsxs("label",{className:"check-row",style:{alignSelf:"end",paddingBottom:8},children:[e.jsx("input",{type:"checkbox",disabled:!A,checked:f.include_network_devices,onChange:h=>R({...f,include_network_devices:h.target.checked})}),"Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades"]})]}),A&&e.jsx("div",{style:{marginTop:16,display:"flex",justifyContent:"flex-end"},children:e.jsxs(qa,{type:"submit",disabled:M,"data-energy-save-btn":"true",children:[e.jsx(le,{size:14})," ",M?"Salvando...":"Salvar tarifa e expediente"]})})]})]})]}),e.jsxs($r,{children:[e.jsx(Cr,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Regime de Funcionamento por Unidade (24h × Comercial)"}),e.jsxs("p",{children:["Marque UPAs, maternidades ou unidades de plantão como ",e.jsx("strong",{children:"24 horas"})," para que o turno noturno não seja classificado como desperdício fora do expediente."]})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Ha,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{children:"Regime atual"}),e.jsx("th",{style:{textAlign:"right"},children:"Operação 24h"})]})}),e.jsx("tbody",{children:$.map(h=>{const D=!!(Z[h.id]||{}).is_24h;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:w(h.name)}),e.jsx("td",{style:{color:"#64748B"},children:w(h.neighborhood||"Ipojuca")}),e.jsx("td",{children:D?"Plantão 24 horas (7 dias/semana)":`Padrão (${f.work_start_hour}h–${f.work_end_hour}h)`}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,cursor:A?"pointer":"default"},children:[e.jsx("input",{type:"checkbox","data-unit-24h-toggle":h.id,disabled:!A||C===h.id,checked:D,onChange:b=>L(h.id,b.target.checked)}),e.jsx("span",{style:{fontSize:"0.74rem",fontWeight:600},children:"24h"})]})})]},h.id)})})]})})]})]})]})}const Er={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"},Ua=i.div`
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
`,Ka=i.div`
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
`,Ya=i.div`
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
`,Qa=i.nav`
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
`,ge=i.button`
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 9px 11px;
  border-radius: 7px;
  border: none;
  background: ${({$active:r,theme:o})=>r?o.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:r,theme:o})=>r?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.8rem;
  font-weight: ${({$active:r})=>r?700:500};
  text-align: left;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${({$active:r,theme:o})=>r?"rgba(45, 106, 79, 0.14)":o.colors.bgSurfaceHover};
    color: ${({$active:r,theme:o})=>r?o.colors.brandPrimary:o.colors.textPrimary};
  }

  @media (max-width: 900px) {
    width: auto;
    white-space: nowrap;
    flex-shrink: 0;
    padding: 8px 12px;
    font-size: 0.77rem;
  }
`,Xa=i.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Me=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Oe=i.div`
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
`,Nr=i.div`
  padding: 20px;

  @media (max-width: 639px) {
    padding: 14px;
  }
`,Ja=i.div`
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
`,Za=i.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,oe=i.div`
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
`,ir=i.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":"#166534"};
`,qe=i.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 7px;
  border: none;
  background: ${({$danger:r,theme:o})=>r?o.colors.status.CRITICAL:o.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:o})=>r?"#A61717":o.colors.brandPrimaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,eo=i.button`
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
`,Pr=i.div`
  width: 100%;
  overflow-x: auto;
`,zr=i.table`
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
`,Ge=i.span`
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
`,be=i.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,$accent:o,theme:$})=>r?$.colors.status.CRITICAL:o?$.colors.brandPrimary:$.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:o})=>r?"rgba(200, 30, 30, 0.08)":o.colors.bgSurfaceHover};
    border-color: ${({$danger:r,theme:o})=>r?"rgba(200, 30, 30, 0.35)":o.colors.borderStrong};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,ro=i.div`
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
`,ao=i.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,oo=i.div`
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
`;function so(r){const o=String(r||"OP").trim().split(/\s+/).filter(Boolean);return o.length===0?"OP":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}function no({token:r,currentUser:o,units:$=[],allMachines:g=[],agentInfo:S=null,onDownloadAgent:I,onRevokeMachine:A,initialSection:F=null,energyInitialSubTab:W="TARIFF",policySyncNonce:f=0,remoteSyncNonce:R=0,powerSyncNonce:Z=0,policyTargetMachine:ee=null,onClearPolicyTarget:M=null}){var ze,Ae,Te;const u=(o==null?void 0:o.role)==="ADMIN_N2",[C,q]=c.useState(F||(u?"USERS":"ACCOUNT"));c.useEffect(()=>{F&&q(F)},[F]);const[B,j]=c.useState({current:"",next:"",confirm:""}),[N,Y]=c.useState({current:!1,next:!1,confirm:!1}),[p,P]=c.useState(!1),[L,h]=c.useState({type:"",text:""}),[k,D]=c.useState([]),[b,s]=c.useState(!1),[m,z]=c.useState({type:"",text:""}),[l,_]=c.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[H,se]=c.useState(""),[J,je]=c.useState("ALL"),[xe,te]=c.useState(null),[d,y]=c.useState(!1),E=c.useCallback(async()=>{if(!(!r||!u)){s(!0);try{const n=await T.getUsers(r);D(n.users||[])}catch(n){z({type:"error",text:n.message||"Falha ao carregar usuários."})}finally{s(!1)}}},[r,u]);c.useEffect(()=>{u&&E()},[u,E]);async function ue(n){if(n.preventDefault(),h({type:"",text:""}),B.next.length<8){h({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(B.next!==B.confirm){h({type:"error",text:"A confirmação da nova senha não confere."});return}P(!0);try{const x=await T.changePassword(r,{currentPassword:B.current,newPassword:B.next});j({current:"",next:"",confirm:""}),h({type:"success",text:x.message||"Senha atualizada com sucesso."})}catch(x){h({type:"error",text:x.message||"Não foi possível alterar a senha."})}finally{P(!1)}}function re(){_(n=>({...n,mode:null,target:null,error:"",busy:!1}))}async function Ne(n){if(n.preventDefault(),_(x=>({...x,error:""})),l.mode==="CREATE"){if(!l.name.trim()||!l.email.trim()){_(x=>({...x,error:"Nome e e-mail são obrigatórios."}));return}if(l.password.length<8){_(x=>({...x,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}_(x=>({...x,busy:!0}));try{await T.createUser(r,{name:l.name.trim(),email:l.email.trim(),role:l.role,password:l.password}),await E(),z({type:"success",text:`Conta ${l.email.trim()} criada com sucesso.`}),re()}catch(x){_(G=>({...G,busy:!1,error:x.message}))}return}if(l.mode==="EDIT"&&l.target){_(x=>({...x,busy:!0}));try{await T.updateUser(r,l.target.id,{name:l.name.trim(),role:l.role,is_active:l.isActive?1:0}),await E(),z({type:"success",text:`Usuário ${l.target.email} atualizado.`}),re()}catch(x){_(G=>({...G,busy:!1,error:x.message}))}return}if(l.mode==="RESET_PW"&&l.target){if(l.password.length<8){_(x=>({...x,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(l.password!==l.confirmPassword){_(x=>({...x,error:"A confirmação da nova senha não confere."}));return}_(x=>({...x,busy:!0}));try{await T.updateUser(r,l.target.id,{password:l.password}),z({type:"success",text:`Senha de ${l.target.email} redefinida com sucesso.`}),re()}catch(x){_(G=>({...G,busy:!1,error:x.message}))}return}if(l.mode==="DELETE"&&l.target){_(x=>({...x,busy:!0}));try{await T.deleteUser(r,l.target.id),await E(),z({type:"success",text:`Conta ${l.target.email} removida do sistema.`}),re()}catch(x){_(G=>({...G,busy:!1,error:x.message}))}}}const Pe=c.useMemo(()=>{const n=H.trim().toLowerCase();return g.filter(x=>{const G=!!Number(x.is_revoked);return!(J==="REVOKED"&&!G||J==="ACTIVE"&&G||n&&![x.hostname,x.ip_address,x.unit_name,x.sector_name,x.agent_version].map(Q=>w(String(Q||"")).toLowerCase()).join(" ").includes(n))})},[g,J,H]),me=g.filter(n=>!!Number(n.is_revoked)).length;async function Ue(n){if(A){te(n.id);try{await A(n.id,!Number(n.is_revoked))}finally{te(null)}}}return e.jsxs(Ua,{children:[e.jsxs(Ka,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(Ya,{children:[e.jsxs(Qa,{"aria-label":"Seções de configurações",children:[e.jsxs(ge,{type:"button",$active:C==="ACCOUNT",onClick:()=>q("ACCOUNT"),children:[e.jsx(cr,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),u&&e.jsxs(e.Fragment,{children:[e.jsxs(ge,{type:"button",$active:C==="USERS",onClick:()=>q("USERS"),children:[e.jsx(Wr,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(ge,{type:"button",$active:C==="AGENTS",onClick:()=>q("AGENTS"),children:[e.jsx(ye,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(ge,{type:"button","data-settings-nav":"POLICIES",$active:C==="POLICIES",onClick:()=>q("POLICIES"),children:[e.jsx(We,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),e.jsxs(ge,{type:"button","data-settings-nav":"REMOTE",$active:C==="REMOTE",onClick:()=>q("REMOTE"),children:[e.jsx(Tr,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]}),e.jsxs(ge,{type:"button","data-settings-nav":"ENERGY",$active:C==="ENERGY",onClick:()=>q("ENERGY"),children:[e.jsx(Ve,{size:15}),e.jsx("span",{children:"Energia e Tarifa"})]})]}),e.jsxs(Xa,{children:[C==="ACCOUNT"&&e.jsxs(Me,{children:[e.jsx(Oe,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(Nr,{children:[e.jsxs(Ja,{children:[e.jsx("span",{className:"avatar",children:so(o==null?void 0:o.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:w((o==null?void 0:o.name)||"Operador")}),e.jsxs("span",{className:"email",children:[o==null?void 0:o.email," · ",Er[o==null?void 0:o.role]||(o==null?void 0:o.role)]})]})]}),e.jsxs(Za,{onSubmit:ue,children:[e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:N.current?"text":"password",autoComplete:"current-password",required:!0,value:B.current,onChange:n=>j(x=>({...x,current:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>Y(n=>({...n,current:!n.current})),children:N.current?e.jsx(_e,{size:15}):e.jsx(pe,{size:15})})]})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:N.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:B.next,onChange:n=>j(x=>({...x,next:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>Y(n=>({...n,next:!n.next})),children:N.next?e.jsx(_e,{size:15}):e.jsx(pe,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:N.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:B.confirm,onChange:n=>j(x=>({...x,confirm:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>Y(n=>({...n,confirm:!n.confirm})),children:N.confirm?e.jsx(_e,{size:15}):e.jsx(pe,{size:15})})]})]}),L.text&&e.jsx(ir,{$type:L.type,children:L.text}),e.jsx("div",{children:e.jsx(qe,{type:"submit",disabled:p,children:p?"Salvando...":"Atualizar senha"})})]})]})]}),C==="USERS"&&u&&e.jsxs(Me,{children:[e.jsxs(Oe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(qe,{type:"button",onClick:()=>{z({type:"",text:""}),_({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(ce,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),m.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(ir,{$type:m.type,children:m.text})}),e.jsx(Pr,{children:e.jsxs(zr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:b?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):k.map(n=>{const x=Number(n.id)===Number(o==null?void 0:o.id),G=!!Number(n.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[w(n.name),x&&e.jsx(Ge,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:n.email}),e.jsx("td",{children:e.jsx(Ge,{$bg:n.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":n.role==="TECH_N1"?"rgba(180,83,9,0.10)":"rgba(100,116,139,0.11)",$color:n.role==="ADMIN_N2"?"#2D6A4F":n.role==="TECH_N1"?"#B45309":"#475569",children:Er[n.role]||n.role})}),e.jsx("td",{children:e.jsx(Ge,{$bg:G?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:G?"#2D6A4F":"#64748B",children:G?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(be,{type:"button",onClick:()=>_({mode:"EDIT",target:n,name:w(n.name),email:n.email,role:n.role,isActive:G,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Ee,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(be,{type:"button",$accent:!0,onClick:()=>_({mode:"RESET_PW",target:n,name:w(n.name),email:n.email,role:n.role,isActive:G,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(cr,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(be,{type:"button",$danger:!0,disabled:x,title:x?"Você não pode excluir sua própria conta logada":`Excluir conta ${n.email}`,onClick:()=>_({mode:"DELETE",target:n,name:w(n.name),email:n.email,role:n.role,isActive:G,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(He,{size:12})})]})})]},n.id)})})]})})]}),C==="AGENTS"&&u&&e.jsxs(e.Fragment,{children:[e.jsxs(Me,{children:[e.jsxs(Oe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(qe,{type:"button",onClick:I,children:[e.jsx(Rr,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(Nr,{children:e.jsxs(ro,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(S==null?void 0:S.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:S!=null&&S.size_bytes?`${(S.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:S!=null&&S.sha256?`${S.sha256.slice(0,20)}...`:"—"}),(S==null?void 0:S.sha256)&&e.jsx(be,{type:"button",onClick:()=>{var n;(n=navigator.clipboard)==null||n.writeText(S.sha256).catch(()=>{}),y(!0),setTimeout(()=>y(!1),1400)},children:d?e.jsx(le,{size:12}):e.jsx(Fr,{size:12})})]})]})]})})]}),e.jsxs(Me,{children:[e.jsxs(Oe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:me===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${me} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(Vr,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:H,onChange:n=>se(n.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:J,onChange:n=>je(n.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",g.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",me,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",g.length-me,")"]})]})]})]}),e.jsx(Pr,{children:e.jsxs(zr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:Pe.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):Pe.map(n=>{const x=!!Number(n.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.hostname}),e.jsxs("td",{children:[w(n.unit_name||"—")," ·"," ",w(n.sector_name||"—")]}),e.jsx("td",{className:"mono",children:n.agent_version||"—"}),e.jsx("td",{children:e.jsx(Ge,{$bg:x?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:x?"#C81E1E":"#2D6A4F",children:x?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(be,{type:"button",$danger:!x,$accent:x,disabled:xe===n.id,onClick:()=>Ue(n),children:[x?e.jsx(ye,{size:12}):e.jsx(We,{size:12}),e.jsx("span",{children:x?"Reativar acesso":"Revogar agente"})]})})]},n.id)})})]})})]})]}),C==="POLICIES"&&e.jsx(ha,{token:r,isAdmin:u,units:$,allMachines:g,policySyncNonce:f,presetMachine:ee,onClearPresetMachine:M}),C==="REMOTE"&&e.jsx(ka,{token:r,currentUser:o,remoteSyncNonce:R}),C==="ENERGY"&&e.jsx(Va,{token:r,currentUser:o,units:$,allMachines:g,initialSubTab:W,powerSyncNonce:Z})]})]}),l.mode&&e.jsx(ao,{onClick:()=>!l.busy&&re(),children:e.jsxs(oo,{onClick:n=>n.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[l.mode==="CREATE"&&"Novo operador",l.mode==="EDIT"&&`Editar ${(ze=l.target)==null?void 0:ze.email}`,l.mode==="RESET_PW"&&`Redefinir senha — ${(Ae=l.target)==null?void 0:Ae.email}`,l.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(be,{type:"button",onClick:re,"aria-label":"Fechar",children:e.jsx(fe,{size:13})})]}),e.jsxs("form",{onSubmit:Ne,style:{display:"flex",flexDirection:"column",gap:13},children:[(l.mode==="CREATE"||l.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:l.name,onChange:n=>_(x=>({...x,name:n.target.value}))})]}),l.mode==="CREATE"&&e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:l.email,onChange:n=>_(x=>({...x,email:n.target.value}))})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:l.role,onChange:n=>_(x=>({...x,role:n.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"})]})]}),l.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:l.isActive,onChange:n=>_(x=>({...x,isActive:n.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),l.mode==="CREATE"&&e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:l.showPassword?"text":"password",required:!0,minLength:8,value:l.password,onChange:n=>_(x=>({...x,password:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>_(n=>({...n,showPassword:!n.showPassword})),children:l.showPassword?e.jsx(_e,{size:15}):e.jsx(pe,{size:15})})]})]})]}),l.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:l.showPassword?"text":"password",required:!0,minLength:8,value:l.password,onChange:n=>_(x=>({...x,password:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>_(n=>({...n,showPassword:!n.showPassword})),children:l.showPassword?e.jsx(_e,{size:15}):e.jsx(pe,{size:15})})]})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:l.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:l.confirmPassword,onChange:n=>_(x=>({...x,confirmPassword:n.target.value}))})]})]}),l.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(Te=l.target)==null?void 0:Te.email}),"? Essa operação é registrada na trilha de auditoria."]}),l.error&&e.jsx(ir,{$type:"error",children:l.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(eo,{type:"button",disabled:l.busy,onClick:re,children:"Cancelar"}),e.jsx(qe,{type:"submit",$danger:l.mode==="DELETE",disabled:l.busy,children:l.busy?"Processando...":l.mode==="CREATE"?"Criar conta":l.mode==="EDIT"?"Salvar alterações":l.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{no as SettingsView};
