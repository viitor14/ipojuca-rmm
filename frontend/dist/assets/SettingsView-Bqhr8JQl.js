import{r as c,A as T,f as k,j as e,E as Vr,J as be,a7 as Ce,l as Le,o as ra,a6 as qe,u as aa,a8 as rr,a4 as ar,Q as pe,m as vr,P as $e,af as fe,h as n,ag as Ur,ah as oa,a5 as Yr,$ as Qr,ae as Xr,n as Ee,I as Jr,ai as sa,aj as Sr,ak as ta,aa as ia,al as Ae,B as na}from"./index-DIqvEJmj.js";import{R as la}from"./RemoteRecordingPlayerModal-zNSSaQ45.js";const da={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},kr={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},ca=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,pa=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ye=n.div`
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
`,ua=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,xa=n.div`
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
`,ma=n.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ha=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,ga=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,ba=n.button`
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
`,he=n.button`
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
`,X=n.button`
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
`,Te=n.div`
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
`,fa=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ya=n.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:r,theme:o})=>r?"#F8F9F7":o.colors.bgSurface};
  opacity: ${({$paused:r})=>r?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,_a=n.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ja=n.div`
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
`,Fe=n.span`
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
`,tr=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Re=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:r})=>r==="allow"?"rgba(45, 106, 79, 0.10)":r==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:r})=>r==="allow"?"#1F513B":r==="app"?"#9A3412":"#991B1B"};
`,ir=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,va=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:r})=>r.colors.textMuted};
`,wa=n.div`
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
`,Qe=n.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Xe=n.div`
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
`,Be=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,Z=n.div`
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
`,nr=n.div`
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
`,Sa=n.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:r,$tone:o,theme:C})=>r?o==="app"?"#B45309":C.colors.brandPrimary:C.colors.borderSubtle};
  background: ${({$active:r,$tone:o,theme:C})=>r?o==="app"?"rgba(180, 83, 9, 0.12)":C.colors.brandPrimarySubtle:"#FFFFFF"};
  color: ${({$active:r,$tone:o,theme:C})=>r?o==="app"?"#9A3412":C.colors.brandPrimary:C.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
  }
`,lr=n.label`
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
`,ka=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,$r=n.button`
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
`,$a=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,Ca=n.article`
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
`,dr=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,cr=n.span`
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
`,Ea=n.div`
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
`,Na=n.div`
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
`,De=n.button`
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
`;function Cr(r=null){return r?{mode:"CREATE",id:null,name:`Política — ${r.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(r.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function ce(r){return String(r||"").split(/[\n,;]+/).map(o=>o.trim()).filter(Boolean)}function Pa({token:r,isAdmin:o,units:C=[],allMachines:m=[],policySyncNonce:E=0,presetMachine:q=null,onClearPresetMachine:F=null}){const[B,Y]=c.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[j,D]=c.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[re,ae]=c.useState(!1),[W,h]=c.useState("POLICIES"),[R,I]=c.useState("ALL"),[H,b]=c.useState({type:"",text:""}),[v,y]=c.useState(null),[u,P]=c.useState(null),[M,g]=c.useState(null),[N,O]=c.useState(null),[G,ee]=c.useState(!1),[x,K]=c.useState(null),[s,_]=c.useState(null),[$,p]=c.useState(null),w=c.useCallback(async()=>{if(r){ae(!0);try{const[a,i]=await Promise.all([T.getPolicyCatalog(r),T.getPolicies(r)]);a&&Y(a),i&&D(i)}catch(a){b({type:"error",text:a.message||"Falha ao carregar políticas de bloqueio."})}finally{ae(!1)}}},[r]);c.useEffect(()=>{w()},[w,E]),c.useEffect(()=>{q&&o&&(P(Cr(q)),F&&F())},[q,o,F]);const V=c.useMemo(()=>{const a=[];for(const i of C||[])for(const S of i.sectors||[])a.push({id:S.id,name:k(S.name),unitName:k(i.name),floorLevel:Number(S.floor_level||1)});return a},[C]),J=c.useMemo(()=>{const a=new Map;for(const i of B.categories||[])a.set(i.key,i.label);return a},[B.categories]),oe=c.useMemo(()=>{const a=j.policies||[];return R==="ALL"?a:a.filter(i=>i.scope_type===R)},[j.policies,R]);function ye(){b({type:"",text:""}),g(null),P(Cr())}function _e(a){b({type:"",text:""}),g(null),P({mode:"EDIT",id:a.id,name:a.name||"",description:a.description||"",scope_type:a.scope_type||"GLOBAL",scope_id:a.scope_id?String(a.scope_id):"",is_enabled:Number(a.is_enabled)===1,block_categories:Array.isArray(a.block_categories)?[...a.block_categories]:[],blocked_domains_text:(a.blocked_domains||[]).join(`
`),allowed_domains_text:(a.allowed_domains||[]).join(`
`),blocked_apps_text:(a.blocked_apps||[]).join(`
`),allowed_apps_text:(a.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(a.enforce_browser_policies??1)===1,enforce_hosts_file:Number(a.enforce_hosts_file??1)===1,enforce_process_guard:Number(a.enforce_process_guard??1)===1,busy:!1,error:""})}function ue(){P(a=>{if(!a)return a;const i=(B.categories||[]).map(S=>S.key);return{...a,block_categories:i}})}function l(){P(a=>a&&{...a,block_categories:[]})}function f(){b({type:"",text:""}),K({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function z(a){b({type:"",text:""}),K({mode:"EDIT",key:a.key,label:a.label||"",description:a.description||"",domains:Array.isArray(a.domains)?[...a.domains]:[],addInput:"",is_system:!!a.is_system,busy:!1,error:""})}function te(){K(a=>{if(!a)return a;const i=ce(a.addInput).map(L=>L.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),S=[...new Set([...a.domains,...i.filter(Boolean)])].sort();return{...a,domains:S,addInput:"",error:""}})}function xe(a){K(i=>i&&{...i,domains:i.domains.filter(S=>S!==a)})}async function Ge(a){var L,Q,ie,Ne;if(a.preventDefault(),!x||!o)return;const i=ce(x.addInput),S=[...new Set([...x.domains,...i])];K(se=>({...se,busy:!0,error:""}));try{const se={label:x.label.trim(),description:x.description.trim(),domains:S},t=x.mode==="EDIT"?await T.updatePolicyCategory(r,x.key,se):await T.createPolicyCategory(r,se);t!=null&&t.catalog&&Y(t.catalog),t!=null&&t.overview&&D(t.overview),b({type:"success",text:x.mode==="EDIT"?`Categoria "${se.label}" atualizada (${((Q=(L=t==null?void 0:t.category)==null?void 0:L.domains)==null?void 0:Q.length)||S.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${se.label}" criada com ${((Ne=(ie=t==null?void 0:t.category)==null?void 0:ie.domains)==null?void 0:Ne.length)||S.length} sites.`}),K(null)}catch(se){K(t=>({...t,busy:!1,error:se.message||"Erro ao salvar categoria."}))}}async function de(a){if(o){p(a.key),b({type:"",text:""});try{const i=await T.resetPolicyCategory(r,a.key);i!=null&&i.catalog&&Y(i.catalog),i!=null&&i.overview&&D(i.overview),b({type:"success",text:`Categoria "${a.label}" restaurada para os sites padrão de fábrica.`})}catch(i){b({type:"error",text:i.message||"Falha ao restaurar categoria."})}finally{p(null)}}}async function He(){if(!(!s||!o)){p(s.key);try{const a=await T.deletePolicyCategory(r,s.key);a!=null&&a.catalog&&Y(a.catalog),a!=null&&a.overview&&D(a.overview),b({type:"success",text:`Categoria personalizada "${s.label}" excluída.`}),_(null)}catch(a){b({type:"error",text:a.message||"Não foi possível excluir a categoria."}),_(null)}finally{p(null)}}}function je(a){P(i=>{if(!i)return i;const S=i.block_categories.includes(a);return{...i,block_categories:S?i.block_categories.filter(L=>L!==a):[...i.block_categories,a]}})}function me(a){P(i=>{if(!i)return i;const S=ce(i.blocked_apps_text).map(ie=>ie.toLowerCase()),L=a.toLowerCase(),Q=S.includes(L)?S.filter(ie=>ie!==L):[...S,L];return{...i,blocked_apps_text:Q.join(`
`)}})}async function We(a){if(o){y(a.id),b({type:"",text:""});try{const i=Number(a.is_enabled)!==1,S=await T.updatePolicy(r,a.id,{is_enabled:i});S!=null&&S.overview&&D(S.overview),b({type:"success",text:i?`Política "${a.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${a.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(i){b({type:"error",text:i.message||"Falha ao alternar status da política."})}finally{y(null)}}}async function or(a){if(a.preventDefault(),!u||!o)return;P(S=>({...S,busy:!0,error:""}));const i={name:u.name.trim(),description:u.description.trim()||null,scope_type:u.scope_type,scope_id:u.scope_type==="GLOBAL"?null:Number(u.scope_id||0),is_enabled:u.is_enabled,block_categories:u.block_categories,blocked_domains:ce(u.blocked_domains_text),allowed_domains:ce(u.allowed_domains_text),blocked_apps:ce(u.blocked_apps_text),allowed_apps:ce(u.allowed_apps_text),enforce_browser_policies:u.enforce_browser_policies,enforce_hosts_file:u.enforce_hosts_file,enforce_process_guard:u.enforce_process_guard};try{const S=u.mode==="EDIT"&&u.id?await T.updatePolicy(r,u.id,i):await T.createPolicy(r,i);S!=null&&S.overview?D(S.overview):await w(),b({type:"success",text:u.mode==="EDIT"?`Política "${i.name}" atualizada e enfileirada para sincronização.`:`Política "${i.name}" criada. Os agentes Windows aplicarão automaticamente.`}),P(null)}catch(S){P(L=>({...L,busy:!1,error:S.message||"Erro ao salvar política."}))}}async function Ke(){if(!(!N||!o)){ee(!0);try{const a=await T.deletePolicy(r,N.id);a!=null&&a.overview?D(a.overview):await w(),b({type:"success",text:`Política "${N.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),O(null)}catch(a){b({type:"error",text:a.message||"Erro ao excluir política."})}finally{ee(!1)}}}const U=j.summary||{},sr=c.useMemo(()=>new Set(ce(u==null?void 0:u.blocked_apps_text).map(a=>a.toLowerCase())),[u==null?void 0:u.blocked_apps_text]);return e.jsxs(ca,{"data-policies-section":"true",children:[e.jsxs(pa,{children:[e.jsxs(Ye,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:U.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",U.total_policies??0," cadastradas"]})]}),e.jsxs(Ye,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:U.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",U.protected_machines??0," com regras ativas"]})]}),e.jsxs(Ye,{$tone:(U.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:U.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Ye,{$tone:(U.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:U.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(ua,{children:[e.jsxs(xa,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(ir,{children:[e.jsxs(X,{type:"button",onClick:w,disabled:re,children:[e.jsx(Vr,{size:13}),e.jsx("span",{children:"Atualizar"})]}),o&&W==="POLICIES"&&e.jsxs(he,{type:"button","data-new-policy-btn":"true",onClick:ye,children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Nova política"})]}),o&&W==="CATEGORIES"&&e.jsxs(he,{type:"button","data-new-category-btn":"true",onClick:f,children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(ka,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs($r,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":W==="POLICIES",$active:W==="POLICIES",onClick:()=>h("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(Fe,{children:(j.policies||[]).length})]}),e.jsxs($r,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":W==="CATEGORIES",$active:W==="CATEGORIES",onClick:()=>h("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(Fe,{children:(B.categories||[]).length})]})]}),e.jsxs(ma,{children:[!o&&e.jsxs(Te,{$type:"info","data-policies-readonly":"true",children:[e.jsx(Ce,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(U.error_machines??0)>0&&e.jsxs(Te,{$type:"error",children:[e.jsx(Le,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[U.error_machines," ",U.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),H.text&&e.jsxs(Te,{$type:H.type,children:[H.type==="error"?e.jsx(Le,{size:15}):e.jsx(ra,{size:15}),e.jsx("span",{children:H.text})]}),W==="CATEGORIES"?e.jsx($a,{"data-categories-view":"true",children:(B.categories||[]).map(a=>e.jsxs(Ca,{"data-category-card":a.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:k(a.label)}),e.jsx(Fe,{$bg:a.is_system?a.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:a.is_system?a.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:a.is_system?a.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),a.description&&e.jsx("p",{className:"cat-desc",children:k(a.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(a.domains||[]).length})," ",(a.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",a.policies_using_count??0," ",(a.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),o&&e.jsxs(ir,{children:[e.jsxs(X,{type:"button","data-category-edit":a.key,onClick:()=>z(a),children:[e.jsx(qe,{size:13}),e.jsx("span",{children:"Editar sites"})]}),a.is_system&&a.is_customized&&e.jsxs(X,{type:"button","data-category-reset":a.key,disabled:$===a.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>de(a),children:[e.jsx(aa,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!a.is_system&&e.jsx(X,{type:"button",$danger:!0,"data-category-delete":a.key,disabled:$===a.key,onClick:()=>_(a),children:e.jsx(rr,{size:13})})]})]}),e.jsx(dr,{children:(a.domains||[]).map(i=>e.jsx(cr,{children:i},`${a.key}-${i}`))})]},a.key))}):e.jsxs(e.Fragment,{children:[e.jsx(ha,{children:e.jsx(ga,{children:[{key:"ALL",label:`Todas (${(j.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(a=>e.jsx(ba,{type:"button",$active:R===a.key,onClick:()=>I(a.key),children:a.label},a.key))})}),oe.length===0?e.jsxs(wa,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),o&&e.jsxs(he,{type:"button",onClick:ye,children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(fa,{children:oe.map(a=>{const i=Number(a.is_enabled)===1,S=kr[a.scope_type]||kr.GLOBAL;return e.jsxs(ya,{$paused:!i,"data-policy-card":a.id,children:[e.jsxs(_a,{children:[e.jsxs(ja,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:k(a.name)}),e.jsx(Fe,{$bg:S.bg,$color:S.color,children:da[a.scope_type]||a.scope_type}),e.jsx(Fe,{$bg:i?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:i?"#1F513B":"#4B5563",children:i?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:k(a.scope_label)}),a.scope_sublabel?` · ${k(a.scope_sublabel)}`:""]}),a.description&&e.jsx("span",{className:"p-desc",children:k(a.description)})]}),o&&e.jsxs(ir,{children:[e.jsx(X,{type:"button","data-policy-toggle":a.id,disabled:v===a.id,onClick:()=>We(a),children:e.jsx("span",{children:i?"Pausar":"Ativar"})}),e.jsxs(X,{type:"button","data-policy-edit":a.id,onClick:()=>_e(a),children:[e.jsx(qe,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(X,{type:"button",$danger:!0,"data-policy-delete":a.id,onClick:()=>O(a),children:[e.jsx(rr,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(tr,{children:[(a.block_categories||[]).map(L=>e.jsxs(Re,{children:[e.jsx(ar,{size:11}),e.jsx("span",{children:J.get(L)||L})]},`cat-${L}`)),(a.blocked_domains||[]).length>0&&e.jsx(Re,{children:e.jsxs("span",{children:["+",a.blocked_domains.length," ",a.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(a.blocked_apps||[]).length>0&&e.jsx(Re,{$tone:"app",children:e.jsxs("span",{children:[a.blocked_apps.length," ",a.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",a.blocked_apps.slice(0,3).join(", "),a.blocked_apps.length>3?"…":"",")"]})}),(a.allowed_domains||[]).length>0&&e.jsxs(Re,{$tone:"allow",children:[e.jsx(pe,{size:11}),e.jsxs("span",{children:["Libera ",a.allowed_domains.join(", ")]})]}),(a.allowed_apps||[]).length>0&&e.jsxs(Re,{$tone:"allow",children:[e.jsx(pe,{size:11}),e.jsxs("span",{children:["Libera apps: ",a.allowed_apps.join(", ")]})]})]}),e.jsxs(va,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(a.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(a.enforce_hosts_file)?"Arquivo hosts":null,Number(a.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(vr,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:a.synced_machines_count??0})," de"," ",e.jsx("strong",{children:a.affected_machines_count??0})," estações sincronizadas"]})]})]},a.id)})})]})]})]}),u&&e.jsx(Qe,{onClick:()=>!u.busy&&P(null),children:e.jsxs(Xe,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:u.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(X,{type:"button",onClick:()=>!u.busy&&P(null),children:e.jsx($e,{size:14})})]}),e.jsxs("form",{onSubmit:or,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[u.error&&e.jsxs(Te,{$type:"error",children:[e.jsx(Le,{size:15}),e.jsx("span",{children:u.error})]}),e.jsxs(Be,{children:[e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:u.name,onChange:a=>P(i=>({...i,name:a.target.value}))})]}),e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:u.description,onChange:a=>P(i=>({...i,description:a.target.value}))})]})]}),e.jsxs(Be,{children:[e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:u.scope_type,onChange:a=>P(i=>({...i,scope_type:a.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),u.scope_type!=="GLOBAL"&&e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:u.scope_type==="UNIT"?"Selecione a unidade":u.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:u.scope_id,onChange:a=>P(i=>({...i,scope_id:a.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),u.scope_type==="UNIT"&&C.map(a=>e.jsxs("option",{value:a.id,children:[k(a.name)," (",a.code,")"]},a.id)),u.scope_type==="SECTOR"&&V.map(a=>e.jsxs("option",{value:a.id,children:[a.unitName," · ",a.name]},a.id)),u.scope_type==="MACHINE"&&m.map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",k(a.unit_name||"")," ·"," ",k(a.sector_name||""),")"]},a.id))]})]})]}),e.jsxs(nr,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(Z,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(De,{type:"button","data-select-all-cats":"true",onClick:u.block_categories.length===(B.categories||[]).length&&(B.categories||[]).length>0?l:ue,children:u.block_categories.length===(B.categories||[]).length&&(B.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),u.block_categories.length>0&&e.jsxs(De,{type:"button","data-preview-selected-cats":"true",onClick:()=>g(a=>a==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(fe,{size:12}),e.jsx("span",{children:M==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((B.categories||[]).filter(a=>u.block_categories.includes(a.key)).flatMap(a=>a.domains||[])).size})`})]})]})]}),e.jsx(tr,{children:(B.categories||[]).map(a=>{const i=u.block_categories.includes(a.key),S=M===a.key;return e.jsxs(Ea,{$active:i,$inspected:S,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":a.key,title:a.description,onClick:()=>je(a.key),children:[i?e.jsx(pe,{size:12}):e.jsx(ar,{size:12}),e.jsxs("span",{children:[k(a.label)," (",(a.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":a.key,title:`Ver os ${(a.domains||[]).length} sites dentro de ${k(a.label)}`,"aria-label":`Ver sites de ${k(a.label)}`,onClick:()=>g(L=>L===a.key?null:a.key),children:e.jsx(fe,{size:12})})]},a.key)})}),M&&(()=>{const a=M==="__SELECTED__",i=a?null:(B.categories||[]).find(Q=>Q.key===M),S=a?[...new Set((B.categories||[]).filter(Q=>u.block_categories.includes(Q.key)).flatMap(Q=>Q.domains||[]))].sort():(i==null?void 0:i.domains)||[],L=a?`Sites incluídos nas ${u.block_categories.length} categoria(s) selecionadas (${S.length})`:`${k((i==null?void 0:i.label)||"")} — ${S.length} sites incluídos`;return!a&&!i?null:e.jsxs(Na,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:L}),e.jsxs("div",{className:"ip-actions",children:[o&&i&&e.jsxs(De,{type:"button",onClick:()=>z(i),children:[e.jsx(qe,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(De,{type:"button",onClick:()=>g(null),children:"Fechar"})]})]}),e.jsx(dr,{children:S.map(Q=>e.jsx(cr,{children:Q},`prev-${Q}`))})]})})()]}),e.jsxs(Be,{children:[e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:u.blocked_domains_text,onChange:a=>P(i=>({...i,blocked_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:u.allowed_domains_text,onChange:a=>P(i=>({...i,allowed_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(nr,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(Z,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(tr,{children:(B.suggested_apps||[]).map(a=>{const i=sr.has(a.exe.toLowerCase());return e.jsxs(Sa,{type:"button","data-app-chip":a.exe,$active:i,$tone:"app",onClick:()=>me(a.exe),children:[i?e.jsx(pe,{size:12}):e.jsx(be,{size:12}),e.jsx("span",{children:a.label})]},a.exe)})})]}),e.jsxs(Be,{children:[e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:u.blocked_apps_text,onChange:a=>P(i=>({...i,blocked_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:u.allowed_apps_text,onChange:a=>P(i=>({...i,allowed_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(nr,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(lr,{children:[e.jsx("input",{type:"checkbox",checked:u.enforce_browser_policies,onChange:a=>P(i=>({...i,enforce_browser_policies:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(lr,{children:[e.jsx("input",{type:"checkbox",checked:u.enforce_hosts_file,onChange:a=>P(i=>({...i,enforce_hosts_file:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(lr,{children:[e.jsx("input",{type:"checkbox",checked:u.enforce_process_guard,onChange:a=>P(i=>({...i,enforce_process_guard:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(X,{type:"button",disabled:u.busy,onClick:()=>P(null),children:"Cancelar"}),e.jsx(he,{type:"submit","data-policy-save-btn":"true",disabled:u.busy,children:u.busy?"Salvando…":u.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),x&&e.jsx(Qe,{style:{zIndex:980},onClick:()=>!x.busy&&K(null),children:e.jsxs(Xe,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:x.mode==="EDIT"?`Editar categoria — ${k(x.label)}`:"Nova categoria de sites"}),e.jsx(X,{type:"button",onClick:()=>!x.busy&&K(null),children:e.jsx($e,{size:14})})]}),e.jsxs("form",{onSubmit:Ge,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[x.error&&e.jsxs(Te,{$type:"error",children:[e.jsx(Le,{size:15}),e.jsx("span",{children:x.error})]}),e.jsxs(Be,{children:[e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:x.label,onChange:a=>K(i=>({...i,label:a.target.value}))})]}),e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:x.description,onChange:a=>K(i=>({...i,description:a.target.value}))})]})]}),e.jsxs(Z,{children:[e.jsxs("label",{children:["Sites nesta categoria (",x.domains.length,") — clique no × para remover"]}),x.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(dr,{children:x.domains.map(a=>e.jsxs(cr,{children:[e.jsx("span",{children:a}),e.jsx("button",{type:"button","data-remove-cat-domain":a,"aria-label":`Remover ${a}`,onClick:()=>xe(a),children:"×"})]},`ed-${a}`))})]}),e.jsxs(Z,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:x.addInput,onChange:a=>K(i=>({...i,addInput:a.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(De,{type:"button","data-cat-add-btn":"true",onClick:te,children:[e.jsx(be,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(X,{type:"button",disabled:x.busy,onClick:()=>K(null),children:"Cancelar"}),e.jsx(he,{type:"submit","data-category-save-btn":"true",disabled:x.busy,children:x.busy?"Salvando…":"Salvar categoria"})]})]})]})}),s&&e.jsx(Qe,{onClick:()=>!$&&_(null),children:e.jsxs(Xe,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(X,{type:"button",onClick:()=>!$&&_(null),children:e.jsx($e,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:k(s.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(X,{type:"button",disabled:!!$,onClick:()=>_(null),children:"Cancelar"}),e.jsx(he,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!$,onClick:He,children:"Excluir categoria"})]})]})}),N&&e.jsx(Qe,{onClick:()=>!G&&O(null),children:e.jsxs(Xe,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(X,{type:"button",onClick:()=>!G&&O(null),children:e.jsx($e,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:k(N.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(X,{type:"button",disabled:G,onClick:()=>O(null),children:"Cancelar"}),e.jsx(he,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:G,onClick:Ke,children:G?"Excluindo…":"Excluir política"})]})]})})]})}const za=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Aa=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Je=n.div`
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
`,pr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,ur=n.div`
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
`,Er=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Nr=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,ne=n.div`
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
`,we=n.label`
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
`,Ta=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,Pr=n.button`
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
`,zr=n.button`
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
`,xr=n.button`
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
`,Ar=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":r==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":r==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":r==="info"?"#334155":"#166534"};
`,Fa=n.div`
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
`,Ra=n.ol`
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
`,Ba=n.div`
  width: 100%;
  overflow-x: auto;
`,Da=n.table`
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
`,mr=n.span`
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
`;function Ia(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function Ma(r){if(r==null)return"Em andamento";const o=Math.max(0,Number(r));if(o<60)return`${o}s`;const C=Math.floor(o/60),m=o%60;return C<60?m>0?`${C}m ${m}s`:`${C}m`:`${Math.floor(C/60)}h ${C%60}m`}function Oa({token:r,currentUser:o,remoteSyncNonce:C=0}){const m=(o==null?void 0:o.role)==="ADMIN_N2",E=(o==null?void 0:o.role)==="ADMIN_N2"||(o==null?void 0:o.role)==="TECH_N1",[q,F]=c.useState(!0),[B,Y]=c.useState(!1),[j,D]=c.useState(!1),[re,ae]=c.useState(null),[W,h]=c.useState(!1),[R,I]=c.useState(!1),[H,b]=c.useState({type:"",text:""}),[v,y]=c.useState(null),[u,P]=c.useState(null),[M,g]=c.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[N,O]=c.useState([]),[G,ee]=c.useState(!1),[x,K]=c.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0,recording_enabled:!0,recording_fps:8,recording_quality:55,recording_max_width:1280,recording_retention_days:30,recording_max_storage_mb:5120,recording_show_banner:!0,require_session_reason:!0}),s=c.useRef(!1),_=c.useRef(0),$=c.useCallback(l=>{s.current=!0,K(l)},[]),p=c.useCallback((l,{forceForm:f=!1}={})=>{if(l){if(f||!s.current){const z=l.config||{},te=Number(z.recording_fps||8);K({is_enabled:!!Number(z.is_enabled),server_host:z.server_host||"",relay_host:z.relay_host||z.server_host||"",public_key:z.public_key||"",client_download_url:z.client_download_url||"",client_sha256:z.client_sha256||"",auto_install_client:!!Number(z.auto_install_client),rotate_password_after_session:z.rotate_password_after_session!==void 0?!!Number(z.rotate_password_after_session):!0,recording_enabled:z.recording_enabled!==void 0?!!Number(z.recording_enabled):!0,recording_fps:[1,2,5,8].includes(te)?te:8,recording_quality:Number(z.recording_quality||55),recording_max_width:[960,1280,1920].includes(Number(z.recording_max_width))?Number(z.recording_max_width):1280,recording_retention_days:Number(z.recording_retention_days||30),recording_max_storage_mb:Number(z.recording_max_storage_mb||5120),recording_show_banner:z.recording_show_banner!==void 0?!!Number(z.recording_show_banner):!0,require_session_reason:z.require_session_reason!==void 0?!!Number(z.require_session_reason):!0}),f&&(s.current=!1)}l.summary&&g(l.summary),Array.isArray(l.recent_sessions)&&O(l.recent_sessions)}},[]),w=c.useCallback(async({forceForm:l=!1}={})=>{if(!r)return;const f=++_.current;F(!0);try{const[z,te]=await Promise.all([T.getRemoteConfig(r),m?T.getRemoteRecordingStorage(r).catch(()=>null):Promise.resolve(null)]);if(f!==_.current)return;p(z,{forceForm:l}),te&&y(te)}catch(z){f===_.current&&b({type:"error",text:z.message})}finally{f===_.current&&F(!1)}},[r,m,p]);c.useEffect(()=>{w()},[w,C]);async function V(l){if(l.preventDefault(),!m)return;const f=++_.current;Y(!0),b({type:"",text:""});try{const z=await T.updateRemoteConfig(r,{is_enabled:x.is_enabled,server_host:x.server_host.trim(),relay_host:(x.relay_host||x.server_host).trim(),public_key:x.public_key.trim(),client_download_url:x.client_download_url.trim(),client_sha256:x.client_sha256.trim(),auto_install_client:x.auto_install_client,rotate_password_after_session:x.rotate_password_after_session,recording_enabled:x.recording_enabled,recording_fps:Number(x.recording_fps||8),recording_quality:Number(x.recording_quality||55),recording_max_width:Number(x.recording_max_width||1280),recording_retention_days:Number(x.recording_retention_days||30),recording_max_storage_mb:Number(x.recording_max_storage_mb||5120),recording_show_banner:x.recording_show_banner,require_session_reason:x.require_session_reason,default_access_mode:"UNATTENDED"});f>=_.current&&(p(z,{forceForm:!0}),m&&T.getRemoteRecordingStorage(r).then(y).catch(()=>{})),b({type:"ok",text:x.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(z){b({type:"error",text:z.message})}finally{Y(!1)}}async function J(){if(!(!m||G)){ee(!0),b({type:"",text:""});try{const l=await T.recompressRemoteRecordings(r,{limit:15});b({type:"ok",text:`Compactação MP4 H.264 iniciada em segundo plano para ${(l==null?void 0:l.pending_frames_count)||0} gravação(ões) (${Number((l==null?void 0:l.pending_frames_mb)||0).toFixed(1)} MB em quadros brutos). O espaço será liberado automaticamente ao concluir.`}),setTimeout(()=>{m&&T.getRemoteRecordingStorage(r).then(y).catch(()=>{})},4e3)}catch(l){b({type:"error",text:l.message})}finally{ee(!1)}}}async function oe(){if(E){D(!0),b({type:"",text:""});try{await T.downloadTechnicianSetupScript(r),b({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(l){b({type:"error",text:l.message})}finally{D(!1)}}}async function ye(l){if(!(!E||!l)){ae(l);try{await T.endRemoteSession(r,l),await w(),b({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(f){b({type:"error",text:f.message})}finally{ae(null)}}}const _e=!!(x.server_host.trim()&&x.public_key.trim()),ue="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return e.jsxs(za,{"data-remote-settings-section":"true",children:[e.jsxs(Aa,{children:[e.jsxs(Je,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[M.ready_machines," / ",M.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(Je,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:M.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(Je,{$tone:M.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:M.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(Je,{$tone:M.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[M.pending_machines," / ",M.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),H.text&&e.jsx(Ar,{$type:H.type,role:"status","data-remote-feedback":H.type,children:H.text}),e.jsxs(pr,{children:[e.jsxs(ur,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Ur,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs(zr,{type:"button",onClick:()=>h(l=>!l),children:[e.jsx(oa,{size:13}),e.jsx("span",{children:W?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs(zr,{type:"button",onClick:()=>w({forceForm:!0}),disabled:q,children:[e.jsx(Vr,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(Er,{children:[!m&&e.jsx(Ar,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),W&&e.jsxs(Fa,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(xr,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var l;(l=navigator.clipboard)==null||l.writeText(ue).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1600)},children:[R?e.jsx(pe,{size:12}):e.jsx(Yr,{size:12}),e.jsx("span",{children:R?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:ue})]}),e.jsxs("form",{onSubmit:V,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(we,{$checked:x.is_enabled,$disabled:!m,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:x.is_enabled,disabled:!m,onChange:l=>$(f=>({...f,is_enabled:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(Nr,{children:[e.jsxs(ne,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!m,value:x.server_host,onChange:l=>$(f=>({...f,server_host:l.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(ne,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!m,value:x.relay_host,onChange:l=>$(f=>({...f,relay_host:l.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(ne,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!m,value:x.public_key,onChange:l=>$(f=>({...f,public_key:l.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(ne,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!m,value:x.client_download_url,onChange:l=>$(f=>({...f,client_download_url:l.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(ne,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!m,value:x.client_sha256,onChange:l=>$(f=>({...f,client_sha256:l.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(we,{$checked:x.rotate_password_after_session,$disabled:!m,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:x.rotate_password_after_session,disabled:!m,onChange:l=>$(f=>({...f,rotate_password_after_session:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(we,{$checked:x.auto_install_client,$disabled:!m,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:x.auto_install_client,disabled:!m,onChange:l=>$(f=>({...f,auto_install_client:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),e.jsxs("div",{"data-remote-recording-config":"true",style:{border:"1px solid rgba(15, 118, 110, 0.24)",background:"rgba(15, 118, 110, 0.03)",borderRadius:10,padding:"14px 16px",display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 320px",minWidth:0},children:[e.jsxs("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"#0F172A",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Ce,{size:15}),e.jsx("span",{children:"Gravação Auditável de Sessões (PAM / LGPD)"})]}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#5B655F",marginTop:2},children:"Vídeo MP4 H.264 fluido com cursor real + linha do tempo de janelas (zero keylogger), cifrado em AES-256-GCM na VPS com selo SHA-256."})]}),m&&v&&e.jsxs("div",{"data-remote-recording-storage":"true",style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,minWidth:190},children:[e.jsxs("div",{style:{fontSize:"0.71rem",fontWeight:700,color:"#0F766E",fontFamily:"monospace"},children:[v.used_mb.toFixed(1)," MB / ",(v.quota_mb/1024).toFixed(1)," GB (",v.usage_pct,"%)"]}),e.jsx("div",{style:{width:190,height:6,borderRadius:999,background:"#E2E8F0",overflow:"hidden"},children:e.jsx("div",{style:{width:`${Math.min(100,Math.max(0,Number(v.usage_pct||0)))}%`,height:"100%",background:v.usage_pct>85?"#DC2626":"#0F766E",transition:"width 0.3s ease"}})}),e.jsxs("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:[v.active_recordings_count," gravação(ões) ativa(s) · retenção ",v.retention_days,"d",v.ffmpeg_available?` · FFmpeg${v.ffmpeg_version?` v${v.ffmpeg_version}`:""} ativo`:" · FFmpeg ausente"]}),Number(v.uncompacted_frames_count||0)>0&&v.ffmpeg_available&&e.jsx("button",{type:"button","data-remote-recompress-btn":"true",disabled:G,onClick:J,style:{marginTop:2,height:24,padding:"0 9px",borderRadius:6,border:"1px solid rgba(15, 118, 110, 0.35)",background:"#FFFFFF",color:"#0F766E",fontSize:"0.68rem",fontWeight:700,cursor:G?"wait":"pointer"},children:G?"Iniciando compactação...":`Compactar ${v.uncompacted_frames_count} para MP4 (${Number(v.uncompacted_frames_mb||0).toFixed(1)} MB)`}),Number(v.transcode_queue_size||0)>0&&e.jsxs("div",{style:{fontSize:"0.66rem",color:"#0F766E",fontWeight:600},children:["Compactando ",v.transcode_queue_size," vídeo(s) em MP4..."]})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(we,{$checked:x.recording_enabled,$disabled:!m,children:[e.jsx("input",{id:"remote-recording-enabled-toggle",type:"checkbox",checked:x.recording_enabled,disabled:!m,onChange:l=>$(f=>({...f,recording_enabled:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Gravar tela automaticamente ao acessar"}),e.jsx("span",{className:"tg-desc",children:"Inicia gravação fluida criptografada assim que qualquer sessão remota abre (agentes v2.14.0+ em MP4 H.264)."})]})]}),e.jsxs(we,{$checked:x.recording_show_banner,$disabled:!m||!x.recording_enabled,children:[e.jsx("input",{id:"remote-recording-banner-toggle",type:"checkbox",checked:x.recording_show_banner,disabled:!m||!x.recording_enabled,onChange:l=>$(f=>({...f,recording_show_banner:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exibir banner de transparência LGPD na estação"}),e.jsx("span",{className:"tg-desc",children:"Aviso discreto no topo da tela informando ao usuário que o suporte está gravado para auditoria."})]})]}),e.jsxs(we,{$checked:x.require_session_reason,$disabled:!m,children:[e.jsx("input",{id:"remote-require-reason-toggle","data-remote-require-reason-toggle":"true",type:"checkbox",checked:x.require_session_reason,disabled:!m,onChange:l=>$(f=>({...f,require_session_reason:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exigir motivo / nº do chamado antes de conectar"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): impede abrir acesso remoto sem justificativa mínima de 5 caracteres."})]})]})]}),e.jsxs(Nr,{children:[e.jsxs(ne,{children:[e.jsx("label",{htmlFor:"remote-recording-fps",children:"Fluidez da gravação (MP4 H.264)"}),e.jsxs("select",{id:"remote-recording-fps",disabled:!m||!x.recording_enabled,value:x.recording_fps,onChange:l=>$(f=>({...f,recording_fps:Number(l.target.value)})),children:[e.jsx("option",{value:8,children:"8 FPS (Ultra-fluido — padrão, ~5 MB / 10 min em MP4)"}),e.jsx("option",{value:5,children:"5 FPS (Fluido econômico — ~3 MB / 10 min em MP4)"}),e.jsx("option",{value:2,children:"2 FPS (Ultra-econômico — ~1,5 MB / 10 min em MP4)"}),Number(x.recording_fps)===1&&e.jsx("option",{value:1,children:"1 FPS (Legado econômico)"})]})]}),e.jsxs(ne,{children:[e.jsx("label",{htmlFor:"remote-recording-width",children:"Resolução máxima"}),e.jsxs("select",{id:"remote-recording-width",disabled:!m||!x.recording_enabled,value:x.recording_max_width,onChange:l=>$(f=>({...f,recording_max_width:Number(l.target.value)})),children:[e.jsx("option",{value:960,children:"960px (Ultra-econômico)"}),e.jsx("option",{value:1280,children:"1280px HD (Recomendado)"}),e.jsx("option",{value:1920,children:"1920px Full HD"})]})]}),e.jsxs(ne,{children:[e.jsx("label",{htmlFor:"remote-recording-retention",children:"Retenção automática na VPS"}),e.jsxs("select",{id:"remote-recording-retention",disabled:!m,value:x.recording_retention_days,onChange:l=>$(f=>({...f,recording_retention_days:Number(l.target.value)})),children:[e.jsx("option",{value:7,children:"7 dias"}),e.jsx("option",{value:15,children:"15 dias"}),e.jsx("option",{value:30,children:"30 dias (Padrão econômico)"}),e.jsx("option",{value:60,children:"60 dias"}),e.jsx("option",{value:90,children:"90 dias"}),e.jsx("option",{value:180,children:"180 dias (Auditoria estendida)"}),e.jsx("option",{value:365,children:"365 dias"})]})]}),e.jsxs(ne,{children:[e.jsx("label",{htmlFor:"remote-recording-quota",children:"Limite máximo de disco (expurgo FIFO)"}),e.jsxs("select",{id:"remote-recording-quota",disabled:!m,value:x.recording_max_storage_mb,onChange:l=>$(f=>({...f,recording_max_storage_mb:Number(l.target.value)})),children:[e.jsx("option",{value:1024,children:"1 GB"}),e.jsx("option",{value:2048,children:"2 GB"}),e.jsx("option",{value:5120,children:"5 GB (Padrão VPS)"}),e.jsx("option",{value:10240,children:"10 GB"}),e.jsx("option",{value:20480,children:"20 GB"}),e.jsx("option",{value:51200,children:"50 GB"})]})]})]})]}),m&&e.jsxs(Ta,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Ce,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(Pr,{type:"submit",disabled:B,"data-remote-save-btn":"true",children:B?"Salvando...":"Salvar configuração"})]})]})]})]}),E&&e.jsxs(pr,{"data-remote-tech-setup-card":"true",children:[e.jsxs(ur,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(Pr,{type:"button",disabled:!_e||j,onClick:oe,"data-remote-download-script-btn":"true",title:_e?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(Qr,{size:14}),e.jsx("span",{children:j?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(Er,{children:e.jsxs(Ra,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(pr,{"data-remote-sessions-card":"true",children:[e.jsxs(ur,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(vr,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[N.length," registro(s) recente(s)"]})]}),e.jsx(Ba,{children:e.jsxs(Da,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),m&&e.jsx("th",{children:"Gravação"}),E&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:N.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6+(m?1:0)+(E?1:0),style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):N.map(l=>{const f=l.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:k(l.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[k(l.unit_name||""),l.sector_name?` · ${k(l.sector_name)}`:""]})]}),e.jsx("td",{children:k(l.user_name||"Operador")}),e.jsx("td",{children:l.reason?k(l.reason):"—"}),e.jsx("td",{className:"mono",children:Ia(l.started_at)}),e.jsx("td",{className:"mono",children:Ma(l.duration_seconds)}),e.jsx("td",{children:e.jsx(mr,{$bg:f?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:f?"#1D4ED8":"#1F513B",children:f?"Ativa":"Encerrada"})}),m&&e.jsx("td",{children:l.has_recording?e.jsxs(xr,{type:"button","data-settings-watch-recording":l.session_uuid,onClick:()=>P(l.session_uuid),title:l.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado (AES-256-GCM)":`Assistir gravação criptografada (${l.recording_frame_count||0} quadros)`,children:[e.jsx(Xr,{size:11}),e.jsx("span",{children:l.recording_media_format==="MP4"?"Assistir (MP4)":`Assistir (${l.recording_frame_count||0}q)`})]}):l.recording_status==="RECORDING"?e.jsx(mr,{$bg:"rgba(220, 38, 38, 0.10)",$color:"#B91C1C",children:"● Gravando"}):l.recording_status==="EXPIRED_PURGED"?e.jsx(mr,{$bg:"rgba(100, 116, 139, 0.12)",$color:"#475569",children:"Expurgada"}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})}),E&&e.jsx("td",{children:f?e.jsxs(xr,{type:"button",$danger:!0,disabled:re===l.session_uuid,onClick:()=>ye(l.session_uuid),children:[e.jsx(Ee,{size:12}),e.jsx("span",{children:re===l.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},l.session_uuid||l.id)})})]})})]}),m&&u&&e.jsx(la,{token:r,sessionUuid:u,onClose:()=>P(null)})]})}const La=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,qa=n.div`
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
`,hr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,gr=n.div`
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
`,br=n.button`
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
`,Ga=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  border-radius: 6px;
  border: 1px solid ${({theme:r})=>r.colors.borderStrong};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({theme:r})=>r.colors.textPrimary};
  font-size: 0.77rem;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,Ze=n.button`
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
`,Ha=n.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Tr=n.table`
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
`,fr=n.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$tone:r})=>r==="ok"?"rgba(31, 122, 84, 0.12)":r==="warn"?"rgba(217, 119, 6, 0.13)":r==="info"?"rgba(29, 78, 216, 0.11)":"rgba(100, 116, 139, 0.13)"};
  color: ${({$tone:r})=>r==="ok"?"#166534":r==="warn"?"#92400E":r==="info"?"#1E40AF":"#475569"};
`,Fr=n.form`
  padding: 16px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Rr=n.div`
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
  input[type='date'],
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
`,Br=n.div`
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
`,Zr=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}],yr={GLOBAL:"Global",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},Wa={SCHEDULED_SHUTDOWN:{label:"Desligamento executado",tone:"ok"},USER_DEFERRED:{label:"Adiado pelo usuário",tone:"warn"},CANCELLED_ACTIVE_SESSION:{label:"Cancelado (em uso)",tone:"info"},SKIPPED_PROTECTED:{label:"Poupado (protegido)",tone:"muted"}},Dr={id:null,name:"",scope_type:"GLOBAL",scope_id:"",schedule_mode:"WEEKLY",shutdown_time:"18:30",days_of_week:[1,2,3,4,5],one_time_date:"",action_type:"SHUTDOWN",warning_minutes:5,allow_user_defer:!0,defer_minutes:60,max_defers_per_day:2,respect_unit_24h:!0,is_enabled:!0};function Ka(r,o=""){const C=String(r||"").replace(/[^\d:]/g,""),m=C.replace(/:/g,"").slice(0,4);return m.length>=3?`${m.slice(0,2)}:${m.slice(2)}`:m.length===2&&C.endsWith(":")&&C.length>=String(o).length?`${m}:`:m}function Ir(r){const o=String(r||"").replace(/\D/g,"").slice(0,4);return o.length===4?`${o.slice(0,2)}:${o.slice(2)}`:o.length===3?`0${o[0]}:${o.slice(1)}`:String(r||"").trim()}function ea(r){if(Array.isArray(r)){const m=[...new Set(r.map(Number).filter(E=>E>=1&&E<=7))].sort((E,q)=>E-q);return m.length>0?m:[1,2,3,4,5]}const o=String(r||"").trim();if(!o)return[1,2,3,4,5];const C=[...new Set(o.split(",").map(m=>Number(m.trim())).filter(m=>m>=1&&m<=7))].sort((m,E)=>m-E);return C.length>0?C:[1,2,3,4,5]}function Va(r){const o=ea(r);return o.join(",")==="1,2,3,4,5"?"Seg–Sex":o.join(",")==="1,2,3,4,5,6,7"?"Todos os dias":o.map(C=>{var m;return((m=Zr.find(E=>E.id===C))==null?void 0:m.label)||String(C)}).join(", ")}function Ua(r){return r.scope_type==="MACHINE"?r.machine_hostname||`Estação #${r.machine_id}`:r.scope_type==="SECTOR"?r.sector_name||`Setor #${r.sector_id}`:r.scope_type==="UNIT"?r.unit_name||`Unidade #${r.unit_id}`:"Toda a rede"}function Ya(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?String(r):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Qa({token:r,currentUser:o,units:C=[],allMachines:m=[],powerSyncNonce:E=0}){const q=(o==null?void 0:o.role)==="ADMIN_N2",[F,B]=c.useState([]),[Y,j]=c.useState([]),[D,re]=c.useState(!0),[ae,W]=c.useState(!1),[h,R]=c.useState(Dr),[I,H]=c.useState(!1),[b,v]=c.useState(null),[y,u]=c.useState({scope_type:"UNIT",scope_id:"",delay_seconds:60,skip_active_users:!0,respect_unit_24h:!0,reason:"",confirmOpen:!1,busy:!1}),P=c.useMemo(()=>{const s=new Map;for(const _ of m)_.sector_id&&!s.has(Number(_.sector_id))&&s.set(Number(_.sector_id),{id:Number(_.sector_id),name:k(_.sector_name||`Setor #${_.sector_id}`),unitName:k(_.unit_name||"")});return[...s.values()].sort((_,$)=>_.name.localeCompare($.name,"pt-BR"))},[m]),M=c.useCallback(async()=>{if(r)try{const s=await T.getPowerSchedules(r);B(Array.isArray(s.schedules)?s.schedules:[]),j(Array.isArray(s.recent_events)?s.recent_events:[])}catch(s){v({err:!0,text:s.message||"Falha ao carregar agendas de desligamento."})}finally{re(!1)}},[r]);c.useEffect(()=>{M()},[M,E]);function g(){v(null),R({...Dr}),W(!0)}function N(s){v(null);const _=s.scope_type==="UNIT"?s.unit_id:s.scope_type==="SECTOR"?s.sector_id:s.scope_type==="MACHINE"?s.machine_id:"",$=!!s.one_time_date;R({id:s.id,name:s.name||"",scope_type:s.scope_type||"GLOBAL",scope_id:_?String(_):"",schedule_mode:$?"ONE_TIME":"WEEKLY",shutdown_time:s.shutdown_time||"18:30",days_of_week:ea(s.days_of_week),one_time_date:s.one_time_date||"",action_type:s.action_type||"SHUTDOWN",warning_minutes:Number(s.warning_minutes??5),allow_user_defer:!!s.allow_user_defer,defer_minutes:Number(s.defer_minutes??60),max_defers_per_day:Number(s.max_defers_per_day??2),respect_unit_24h:!!s.respect_unit_24h,is_enabled:!!s.is_enabled}),W(!0)}function O(s){R(_=>{const p=_.days_of_week.includes(s)?_.days_of_week.filter(w=>w!==s):[..._.days_of_week,s].sort((w,V)=>w-V);return{..._,days_of_week:p.length>0?p:_.days_of_week}})}async function G(s){if(s.preventDefault(),!q||I)return;const _=Ir(h.shutdown_time);if(!/^([01]\d|2[0-3]):([0-5]\d)$/.test(_)){v({err:!0,text:"Horário inválido. Informe no formato 24 horas entre 00:00 e 23:59 (ex.: 11:20 ou 18:30)."});return}H(!0),v(null);try{const $=h.scope_id?Number(h.scope_id):null,p={name:h.name.trim(),scope_type:h.scope_type,unit_id:h.scope_type==="UNIT"?$:null,sector_id:h.scope_type==="SECTOR"?$:null,machine_id:h.scope_type==="MACHINE"?$:null,shutdown_time:_,days_of_week:h.days_of_week,one_time_date:h.schedule_mode==="ONE_TIME"&&h.one_time_date?h.one_time_date:null,action_type:h.action_type,warning_minutes:Number(h.warning_minutes),allow_user_defer:!!h.allow_user_defer,defer_minutes:Number(h.defer_minutes),max_defers_per_day:Number(h.max_defers_per_day),respect_unit_24h:!!h.respect_unit_24h,is_enabled:!!h.is_enabled};h.id?(await T.updatePowerShutdownSchedule(r,h.id,p),v({err:!1,text:"Agenda de desligamento atualizada e sincronizada com os agentes."})):(await T.createPowerShutdownSchedule(r,p),v({err:!1,text:"Agenda de desligamento criada. Agentes v2.12+ sincronizam automaticamente."})),W(!1),await M()}catch($){v({err:!0,text:$.message||"Não foi possível salvar a agenda."})}finally{H(!1)}}async function ee(s){if(q){v(null);try{await T.updatePowerShutdownSchedule(r,s.id,{is_enabled:!s.is_enabled}),await M()}catch(_){v({err:!0,text:_.message||"Falha ao alternar status da agenda."})}}}async function x(s){if(q){v(null);try{await T.deletePowerShutdownSchedule(r,s.id),v({err:!1,text:`Agenda "${s.name}" removida com sucesso.`}),await M()}catch(_){v({err:!0,text:_.message||"Falha ao excluir agenda."})}}}async function K(s){var _,$,p,w;if(s.preventDefault(),!(!q||y.busy)){if(v(null),String(y.reason||"").trim().length<3){v({err:!0,text:"Informe um motivo com ao menos 3 caracteres para o desligamento em lote."});return}if(!y.confirmOpen){u(V=>({...V,confirmOpen:!0}));return}u(V=>({...V,busy:!0}));try{const V=y.scope_id?Number(y.scope_id):null,J=await T.bulkShutdownPower(r,{scope_type:y.scope_type,unit_id:y.scope_type==="UNIT"?V:null,sector_id:y.scope_type==="SECTOR"?V:null,delay_seconds:Number(y.delay_seconds||60),skip_active_users:!!y.skip_active_users,respect_unit_24h:!!y.respect_unit_24h,reason:y.reason.trim()});v({err:!1,text:`Desligamento em lote enviado para ${J.dispatched_count} estação(ões) online. Poupadas: ${J.skipped_count} (offline: ${((_=J.skipped_reasons)==null?void 0:_.offline)||0}, servidor: ${(($=J.skipped_reasons)==null?void 0:$.server_protected)||0}, 24h: ${((p=J.skipped_reasons)==null?void 0:p.unit_24h)||0}, em uso: ${((w=J.skipped_reasons)==null?void 0:w.active_user)||0}).`}),u(oe=>({...oe,busy:!1,confirmOpen:!1,reason:""}))}catch(V){v({err:!0,text:V.message||"Falha ao executar desligamento em lote."}),u(J=>({...J,busy:!1,confirmOpen:!1}))}}}return e.jsxs(La,{"data-power-schedules-section":"true",children:[e.jsxs(qa,{children:[e.jsx(Ce,{size:18,style:{flexShrink:0,marginTop:1}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Proteção automática ativa:"})," unidades marcadas como ",e.jsx("strong",{children:"24 horas (UPA/Hospital)"})," ","e equipamentos com chassi ",e.jsx("strong",{children:"Servidor"})," nunca são desligados automaticamente. Antes de executar, o agente exibe um ",e.jsx("strong",{children:"aviso com contagem regressiva"})," na tela e permite ao profissional clicar em"," ",e.jsx("strong",{children:"“Adiar”"})," caso ainda esteja em atendimento. Precedência:"," ",e.jsx("strong",{children:"Estação > Setor > Unidade > Global"}),"."]})]}),b&&e.jsx(Ha,{$err:b.err,children:b.text}),e.jsxs(hr,{children:[e.jsxs(gr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Jr,{size:16})," Agendas de Desligamento Automático"]}),e.jsx("p",{children:"Programe horários fora do expediente para desligar ou hibernar estações automaticamente e reduzir a conta de luz."})]}),q&&e.jsxs(br,{type:"button",onClick:g,"data-power-new-btn":"true",children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Nova agenda"})]})]}),ae&&q&&e.jsxs(Fr,{onSubmit:G,"data-power-schedule-form":"true",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("strong",{style:{fontSize:"0.84rem"},children:h.id?"Editar agenda de desligamento":"Criar nova agenda de desligamento"}),e.jsx(Ze,{type:"button",onClick:()=>W(!1),title:"Fechar formulário",children:e.jsx($e,{size:13})})]}),e.jsxs(Rr,{children:[e.jsxs("label",{className:"span2",children:["Nome da agenda",e.jsx("input",{type:"text",required:!0,"data-power-input":"name",placeholder:"Ex.: Desligamento Noturno USFs (18:30)",value:h.name,onChange:s=>R({...h,name:s.target.value})})]}),e.jsxs("label",{children:["Horário local (formato 24h)",e.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center"},children:[e.jsx("input",{type:"text",inputMode:"numeric",maxLength:5,required:!0,"data-power-input":"time",placeholder:"18:30",title:"Informe no formato 24 horas (ex.: 11:20 para manhã, 18:30 para noite)",value:h.shutdown_time,onChange:s=>R(_=>({..._,shutdown_time:Ka(s.target.value,_.shutdown_time)})),onBlur:s=>R(_=>({..._,shutdown_time:Ir(s.target.value)})),style:{width:"100%",paddingRight:42,fontVariantNumeric:"tabular-nums"}}),e.jsx("span",{style:{position:"absolute",right:8,fontSize:"0.66rem",fontWeight:700,color:"#64748B",background:"#F1F5F2",borderRadius:4,padding:"2px 5px",pointerEvents:"none"},children:"24h"})]})]}),e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-power-input":"scope_type",value:h.scope_type,onChange:s=>R({...h,scope_type:s.target.value,scope_id:""}),children:[e.jsx("option",{value:"GLOBAL",children:"Global (toda a rede)"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"MACHINE",children:"Estação específica"})]})]}),h.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",yr[h.scope_type],")",e.jsxs("select",{required:!0,"data-power-input":"scope_id",value:h.scope_id,onChange:s=>R({...h,scope_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Selecione..."}),h.scope_type==="UNIT"&&C.map(s=>e.jsxs("option",{value:s.id,children:[k(s.name)," (",k(s.neighborhood||"Ipojuca"),")"]},s.id)),h.scope_type==="SECTOR"&&P.map(s=>e.jsxs("option",{value:s.id,children:[s.name," — ",s.unitName]},s.id)),h.scope_type==="MACHINE"&&m.filter(s=>Number(s.is_revoked||0)!==1).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",k(s.unit_name||""),")"]},s.id))]})]}),e.jsxs("label",{children:["Ação no Windows",e.jsxs("select",{value:h.action_type,onChange:s=>R({...h,action_type:s.target.value}),children:[e.jsx("option",{value:"SHUTDOWN",children:"Desligar (economia total)"}),e.jsx("option",{value:"HIBERNATE",children:"Hibernar (preserva abas)"})]})]}),e.jsxs("label",{children:["Aviso prévio na tela (min)",e.jsx("input",{type:"number",min:1,max:30,value:h.warning_minutes,onChange:s=>R({...h,warning_minutes:Number(s.target.value)})})]}),e.jsxs("label",{children:["Adiamento (min) / Máx. por dia",e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("input",{type:"number",min:15,max:180,disabled:!h.allow_user_defer,value:h.defer_minutes,onChange:s=>R({...h,defer_minutes:Number(s.target.value)}),style:{width:"55%"}}),e.jsx("input",{type:"number",min:0,max:5,disabled:!h.allow_user_defer,value:h.max_defers_per_day,onChange:s=>R({...h,max_defers_per_day:Number(s.target.value)}),style:{width:"45%"}})]})]}),e.jsxs("label",{className:"full",children:["Frequência da programação",e.jsxs(Br,{style:{marginBottom:8},children:[e.jsx("button",{type:"button","data-power-mode":"WEEKLY",className:h.schedule_mode==="WEEKLY"?"active":"",onClick:()=>R({...h,schedule_mode:"WEEKLY",one_time_date:""}),children:"Semanal (recorrente)"}),e.jsx("button",{type:"button","data-power-mode":"ONE_TIME",className:h.schedule_mode==="ONE_TIME"?"active":"",onClick:()=>R({...h,schedule_mode:"ONE_TIME",one_time_date:h.one_time_date||new Date().toISOString().slice(0,10)}),children:"Data única (pontual)"})]}),h.schedule_mode==="ONE_TIME"?e.jsx("input",{type:"date",required:!0,"data-power-input":"one_time_date",min:new Date().toISOString().slice(0,10),value:h.one_time_date,onChange:s=>R({...h,one_time_date:s.target.value}),style:{maxWidth:220}}):e.jsx(Br,{children:Zr.map(s=>e.jsx("button",{type:"button",className:h.days_of_week.includes(s.id)?"active":"",onClick:()=>O(s.id),children:s.label},s.id))})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:h.allow_user_defer,onChange:s=>R({...h,allow_user_defer:s.target.checked})}),"Permitir que o profissional clique em “Adiar” na bandeja se estiver em atendimento"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:h.respect_unit_24h,onChange:s=>R({...h,respect_unit_24h:s.target.checked})}),"Poupar automaticamente unidades 24h (UPA / Hospital / Maternidade)"]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:e.jsxs(br,{type:"submit",disabled:I,"data-power-save-btn":"true",children:[e.jsx(pe,{size:14}),e.jsx("span",{children:I?"Salvando...":h.id?"Salvar alterações":"Criar agenda"})]})})]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Tr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Horário & Dias"}),e.jsx("th",{children:"Aviso & Adiamento"}),e.jsx("th",{style:{textAlign:"right"},children:"PCs Alvo"}),e.jsx("th",{children:"Status"}),q&&e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:D?e.jsx("tr",{children:e.jsx("td",{colSpan:q?7:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Carregando agendas de desligamento..."})}):F.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:q?7:6,style:{textAlign:"center",padding:20,color:"#64748B"},children:["Nenhuma agenda de desligamento cadastrada. ",q?"Clique em “Nova agenda” para programar o desligamento fora do expediente.":""]})}):F.map(s=>e.jsxs("tr",{"data-power-schedule-row":s.id,children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:k(s.name)}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.action_type==="HIBERNATE"?"Hibernar":"Desligar",s.respect_unit_24h?" · Poupa 24h/UPA":""]})]}),e.jsxs("td",{children:[e.jsx(fr,{$tone:"info",children:yr[s.scope_type]||s.scope_type}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#475569",marginTop:2},children:k(Ua(s))})]}),e.jsxs("td",{children:[e.jsx("span",{className:"mono",style:{fontWeight:700,fontSize:"0.84rem"},children:s.shutdown_time}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B"},children:s.one_time_date?`Pontual · ${s.one_time_date.split("-").reverse().join("/")}`:Va(s.days_of_week)})]}),e.jsxs("td",{style:{fontSize:"0.73rem",color:"#475569"},children:["Aviso ",s.warning_minutes," min",e.jsx("div",{children:s.allow_user_defer?`Adiar ${s.defer_minutes} min (até ${s.max_defers_per_day}×/dia)`:"Sem adiamento"})]}),e.jsx("td",{className:"mono",style:{textAlign:"right",fontWeight:700},children:Number(s.affected_machines_count||0)}),e.jsx("td",{children:e.jsx(fr,{$tone:s.is_enabled?"ok":"muted",children:s.is_enabled?"Ativa":"Pausada"})}),q&&e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:5},children:[e.jsx(Ze,{type:"button","data-power-toggle":s.id,title:s.is_enabled?"Pausar agenda":"Reativar agenda",onClick:()=>ee(s),children:s.is_enabled?e.jsx(sa,{size:12}):e.jsx(Xr,{size:12})}),e.jsx(Ze,{type:"button",title:"Editar agenda",onClick:()=>N(s),children:e.jsx(qe,{size:12})}),e.jsx(Ze,{type:"button",$danger:!0,title:"Excluir agenda",onClick:()=>x(s),children:e.jsx(rr,{size:12})})]})})]},s.id))})]})})]}),q&&e.jsxs(hr,{"data-power-bulk-card":"true",children:[e.jsx(gr,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Ee,{size:16})," Desligamento Imediato em Lote (Ação Pontual · Admin N2)"]}),e.jsx("p",{children:"Desliga agora todas as estações online do escopo escolhido com contagem regressiva na tela, pulando automaticamente Servidores e unidades 24h."})]})}),e.jsxs(Fr,{onSubmit:K,style:{borderBottom:"none"},children:[e.jsxs(Rr,{children:[e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-bulk-power-input":"scope_type",value:y.scope_type,onChange:s=>u({...y,scope_type:s.target.value,scope_id:"",confirmOpen:!1}),children:[e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"GLOBAL",children:"Toda a rede (exceto 24h/Servidores)"})]})]}),y.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",yr[y.scope_type],")",e.jsxs("select",{required:!0,"data-bulk-power-input":"scope_id",value:y.scope_id,onChange:s=>u({...y,scope_id:s.target.value,confirmOpen:!1}),children:[e.jsx("option",{value:"",children:"Selecione..."}),y.scope_type==="UNIT"&&C.map(s=>e.jsxs("option",{value:s.id,children:[k(s.name)," (",k(s.neighborhood||"Ipojuca"),")"]},s.id)),y.scope_type==="SECTOR"&&P.map(s=>e.jsxs("option",{value:s.id,children:[s.name," — ",s.unitName]},s.id))]})]}),e.jsxs("label",{children:["Contagem na tela",e.jsxs("select",{value:y.delay_seconds,onChange:s=>u({...y,delay_seconds:Number(s.target.value),confirmOpen:!1}),children:[e.jsx("option",{value:30,children:"30 segundos"}),e.jsx("option",{value:60,children:"60 segundos"}),e.jsx("option",{value:120,children:"120 segundos"})]})]}),e.jsxs("label",{className:"span2",children:["Motivo do desligamento (obrigatório · Auditoria)",e.jsx("input",{type:"text",required:!0,"data-bulk-power-input":"reason",placeholder:"Ex.: Manutenção elétrica programada na unidade...",value:y.reason,onChange:s=>u({...y,reason:s.target.value,confirmOpen:!1})})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:y.skip_active_users,onChange:s=>u({...y,skip_active_users:s.target.checked,confirmOpen:!1})}),"Poupar estações com usuário usando o computador agora (recomendado)"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:y.respect_unit_24h,onChange:s=>u({...y,respect_unit_24h:s.target.checked,confirmOpen:!1})}),"Poupar unidades 24h (UPA / Hospital / Maternidade) e Servidores"]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[e.jsxs("span",{style:{fontSize:"0.74rem",color:y.confirmOpen?"#991B1B":"#526056",display:"inline-flex",alignItems:"center",gap:6,fontWeight:y.confirmOpen?700:500},children:[e.jsx(Le,{size:14}),y.confirmOpen?"Clique novamente em Confirmar desligamento em lote para enviar a ordem agora.":"Servidores nunca são incluídos no desligamento em lote."]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[y.confirmOpen&&e.jsx(Ga,{type:"button",onClick:()=>u(s=>({...s,confirmOpen:!1})),children:"Cancelar"}),e.jsxs(br,{type:"submit",disabled:y.busy,"data-bulk-power-submit":"true",style:y.confirmOpen?{background:"#C81E1E",borderColor:"#C81E1E"}:void 0,children:[e.jsx(Ee,{size:14}),e.jsx("span",{children:y.busy?"Enviando...":y.confirmOpen?"Confirmar desligamento em lote":"Desligar estações online"})]})]})]})]})]}),e.jsxs(hr,{children:[e.jsx(gr,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(vr,{size:16})," Histórico de Desligamentos & Adiamentos"]}),e.jsx("p",{children:"Registro auditável das execuções automáticas e adiamentos solicitados pelos usuários nas unidades."})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Tr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Usuário / Detalhes"})]})}),e.jsx("tbody",{children:Y.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Nenhum desligamento automático ou adiamento registrado até o momento."})}):Y.slice(0,30).map(s=>{const _=Wa[s.event_type]||{label:s.event_type,tone:"muted"};return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",style:{whiteSpace:"nowrap",fontSize:"0.73rem"},children:Ya(s.occurred_at||s.created_at)}),e.jsx("td",{style:{fontWeight:700},children:s.machine_hostname||s.hostname||`PC #${s.machine_id}`}),e.jsx("td",{style:{color:"#64748B"},children:k(s.unit_name||"—")}),e.jsx("td",{children:e.jsx(fr,{$tone:_.tone,children:_.label})}),e.jsx("td",{children:k(s.schedule_name||"—")}),e.jsx("td",{style:{color:"#475569",fontSize:"0.73rem"},children:[s.user_name?`Usuário: ${s.user_name}`:null,s.details].filter(Boolean).join(" · ")||"—"})]},s.id)})})]})})]})]})}const Xa=n.div`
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
`,Mr=n.button`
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
`,Or=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Lr=n.div`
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
`,Ja=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Za=n.div`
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
`,eo=n.div`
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
`,ro=n.div`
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
`,ao=n.button`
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
`,oo=n.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.25)":"rgba(31,122,84,0.25)"};
`,so=n.table`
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
`,_r={GREEN:0,YELLOW:.01885,RED_1:.04463,RED_2:.07877},to=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}];function io({token:r,currentUser:o,units:C=[],allMachines:m=[],initialSubTab:E="TARIFF",powerSyncNonce:q=0}){const F=(o==null?void 0:o.role)==="ADMIN_N2",[B,Y]=c.useState(E||"TARIFF");c.useEffect(()=>{E&&Y(E)},[E]);const[j,D]=c.useState({city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500",tariff_flag:"GREEN",flag_surcharge_brl:"0.00000",work_start_hour:7,work_end_hour:17,work_days:[1,2,3,4,5],include_network_devices:!0,co2_kg_per_kwh:"0.0385"}),[re,ae]=c.useState({}),[W,h]=c.useState(!1),[R,I]=c.useState(null),[H,b]=c.useState(null),v=c.useCallback(async()=>{if(r)try{const g=await T.getEnergySettings(r),N=g.settings||{};D({city_name:N.city_name||"Ipojuca - PE",utility_provider:N.utility_provider||"Neoenergia Pernambuco",kwh_tariff_brl:Number(N.kwh_tariff_brl??1.125).toFixed(5),tariff_flag:N.tariff_flag||"GREEN",flag_surcharge_brl:Number(N.flag_surcharge_brl??0).toFixed(5),work_start_hour:Number(N.work_start_hour??7),work_end_hour:Number(N.work_end_hour??17),work_days:String(N.work_days||"1,2,3,4,5").split(",").map(O=>Number(O.trim())).filter(O=>O>=1&&O<=7),include_network_devices:N.include_network_devices!==!1,co2_kg_per_kwh:Number(N.co2_kg_per_kwh??.0385).toFixed(4)}),ae(g.unit_overrides||{})}catch(g){b({err:!0,text:g.message})}},[r]);c.useEffect(()=>{v()},[v]);const y=Number(j.kwh_tariff_brl||0)+(j.tariff_flag==="CUSTOM"?Number(j.flag_surcharge_brl||0):_r[j.tariff_flag]||0),u=g=>{F&&D(N=>{const G=N.work_days.includes(g)?N.work_days.filter(ee=>ee!==g):[...N.work_days,g].sort((ee,x)=>ee-x);return{...N,work_days:G.length>0?G:[1]}})},P=async g=>{if(g.preventDefault(),!!F){h(!0),b(null);try{await T.updateEnergySettings(r,{city_name:j.city_name,utility_provider:j.utility_provider,kwh_tariff_brl:Number(j.kwh_tariff_brl),tariff_flag:j.tariff_flag,flag_surcharge_brl:j.tariff_flag==="CUSTOM"?Number(j.flag_surcharge_brl):_r[j.tariff_flag]||0,work_start_hour:Number(j.work_start_hour),work_end_hour:Number(j.work_end_hour),work_days:j.work_days.join(","),include_network_devices:j.include_network_devices,co2_kg_per_kwh:Number(j.co2_kg_per_kwh)}),b({err:!1,text:"Tarifa municipal e expediente salvos. Os custos do painel foram recalculados."}),await v()}catch(N){b({err:!0,text:N.message})}finally{h(!1)}}},M=async(g,N)=>{if(F){I(g),b(null);try{const O=re[g]||{};await T.updateUnitEnergySettings(r,g,{...O,is_24h:N}),b({err:!1,text:`Regime de expediente da unidade atualizado (${N?"24 horas":"horário comercial"}).`}),await v()}catch(O){b({err:!0,text:O.message})}finally{I(null)}}};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},"data-energy-settings":"true",children:[e.jsxs(Xa,{children:[e.jsxs(Mr,{type:"button","data-energy-settings-tab":"TARIFF",$active:B==="TARIFF",onClick:()=>Y("TARIFF"),children:[e.jsx(Ee,{size:13}),e.jsx("span",{children:"Tarifa & Expediente"})]}),e.jsxs(Mr,{type:"button","data-energy-settings-tab":"SHUTDOWN",$active:B==="SHUTDOWN",onClick:()=>Y("SHUTDOWN"),children:[e.jsx(Jr,{size:13}),e.jsx("span",{children:"Desligamento Automático"})]})]}),B==="SHUTDOWN"?e.jsx(Qa,{token:r,currentUser:o,units:C,allMachines:m,powerSyncNonce:q}):e.jsxs(e.Fragment,{children:[e.jsxs(Or,{children:[e.jsxs(Lr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Ee,{size:16})," Tarifa Elétrica & Expediente Padrão"]}),e.jsx("p",{children:"Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente."})]}),e.jsxs("div",{style:{padding:"6px 12px",borderRadius:8,background:"rgba(45,106,79,0.1)",color:"#166534",fontFamily:"monospace",fontWeight:700,fontSize:"0.84rem"},children:["Tarifa efetiva: R$ ",y.toFixed(5)," / kWh"]})]}),e.jsxs(Ja,{children:[H&&e.jsx(oo,{$err:H.err,children:H.text}),e.jsxs(eo,{children:[e.jsx("strong",{children:"Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):"}),e.jsx("button",{type:"button",disabled:!F,onClick:()=>D(g=>({...g,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500"})),children:"Com impostos (~R$ 1,125/kWh)"}),e.jsx("button",{type:"button",disabled:!F,onClick:()=>D(g=>({...g,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"0.84400"})),children:"Base ANEEL s/ tributos (R$ 0,844/kWh)"})]}),e.jsxs("form",{onSubmit:P,children:[e.jsxs(Za,{children:[e.jsxs("label",{children:["Cidade / Município",e.jsx("input",{disabled:!F,value:j.city_name,onChange:g=>D({...j,city_name:g.target.value})})]}),e.jsxs("label",{children:["Concessionária",e.jsx("input",{disabled:!F,value:j.utility_provider,onChange:g=>D({...j,utility_provider:g.target.value})})]}),e.jsxs("label",{children:["Tarifa base (R$ / kWh)",e.jsx("input",{"data-energy-input":"tariff",type:"number",step:"0.00001",min:"0.05",max:"10",disabled:!F,value:j.kwh_tariff_brl,onChange:g=>D({...j,kwh_tariff_brl:g.target.value})})]}),e.jsxs("label",{children:["Bandeira tarifária ANEEL",e.jsxs("select",{"data-energy-input":"flag",disabled:!F,value:j.tariff_flag,onChange:g=>{const N=g.target.value;D({...j,tariff_flag:N,flag_surcharge_brl:N==="CUSTOM"?j.flag_surcharge_brl:Number(_r[N]||0).toFixed(5)})},children:[e.jsx("option",{value:"GREEN",children:"Verde (+R$ 0,00000 / kWh)"}),e.jsx("option",{value:"YELLOW",children:"Amarela (+R$ 0,01885 / kWh)"}),e.jsx("option",{value:"RED_1",children:"Vermelha Patamar 1 (+R$ 0,04463 / kWh)"}),e.jsx("option",{value:"RED_2",children:"Vermelha Patamar 2 (+R$ 0,07877 / kWh)"}),e.jsx("option",{value:"CUSTOM",children:"Adicional personalizado"})]})]}),j.tariff_flag==="CUSTOM"&&e.jsxs("label",{children:["Adicional de bandeira (R$ / kWh)",e.jsx("input",{type:"number",step:"0.00001",min:"0",max:"2",disabled:!F,value:j.flag_surcharge_brl,onChange:g=>D({...j,flag_surcharge_brl:g.target.value})})]}),e.jsxs("label",{children:["Início do expediente padrão (hora)",e.jsx("input",{type:"number",min:0,max:23,disabled:!F,value:j.work_start_hour,onChange:g=>D({...j,work_start_hour:Number(g.target.value)})})]}),e.jsxs("label",{children:["Fim do expediente padrão (hora)",e.jsx("input",{type:"number",min:1,max:24,disabled:!F,value:j.work_end_hour,onChange:g=>D({...j,work_end_hour:Number(g.target.value)})})]}),e.jsxs("label",{className:"full",children:["Dias úteis padrão",e.jsx(ro,{children:to.map(g=>e.jsx("button",{type:"button",disabled:!F,className:j.work_days.includes(g.id)?"active":"",onClick:()=>u(g.id),children:g.label},g.id))})]}),e.jsxs("label",{children:["Fator de emissão CO₂ (kg / kWh · Brasil SIN)",e.jsx("input",{type:"number",step:"0.0001",min:"0",max:"2",disabled:!F,value:j.co2_kg_per_kwh,onChange:g=>D({...j,co2_kg_per_kwh:g.target.value})})]}),e.jsxs("label",{className:"check-row",style:{alignSelf:"end",paddingBottom:8},children:[e.jsx("input",{type:"checkbox",disabled:!F,checked:j.include_network_devices,onChange:g=>D({...j,include_network_devices:g.target.checked})}),"Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades"]})]}),F&&e.jsx("div",{style:{marginTop:16,display:"flex",justifyContent:"flex-end"},children:e.jsxs(ao,{type:"submit",disabled:W,"data-energy-save-btn":"true",children:[e.jsx(pe,{size:14})," ",W?"Salvando...":"Salvar tarifa e expediente"]})})]})]})]}),e.jsxs(Or,{children:[e.jsx(Lr,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Regime de Funcionamento por Unidade (24h × Comercial)"}),e.jsxs("p",{children:["Marque UPAs, maternidades ou unidades de plantão como ",e.jsx("strong",{children:"24 horas"})," para que o turno noturno não seja classificado como desperdício fora do expediente."]})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(so,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{children:"Regime atual"}),e.jsx("th",{style:{textAlign:"right"},children:"Operação 24h"})]})}),e.jsx("tbody",{children:C.map(g=>{const O=!!(re[g.id]||{}).is_24h;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:k(g.name)}),e.jsx("td",{style:{color:"#64748B"},children:k(g.neighborhood||"Ipojuca")}),e.jsx("td",{children:O?"Plantão 24 horas (7 dias/semana)":`Padrão (${j.work_start_hour}h–${j.work_end_hour}h)`}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,cursor:F?"pointer":"default"},children:[e.jsx("input",{type:"checkbox","data-unit-24h-toggle":g.id,disabled:!F||R===g.id,checked:O,onChange:G=>M(g.id,G.target.checked)}),e.jsx("span",{style:{fontSize:"0.74rem",fontWeight:600},children:"24h"})]})})]},g.id)})})]})})]})]})]})}const qr={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"},no=n.div`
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
`,lo=n.div`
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
`,co=n.div`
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
`,po=n.nav`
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
`,ge=n.button`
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
`,uo=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Ie=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Me=n.div`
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
`,jr=n.div`
  padding: 20px;

  @media (max-width: 639px) {
    padding: 14px;
  }
`,xo=n.div`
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
`,mo=n.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,le=n.div`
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
`,Se=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":"#166534"};
`,ho=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,go=n.div`
  display: grid;
  grid-template-columns: minmax(170px, 1.4fr) repeat(2, minmax(120px, 1fr));
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};

  .tm-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .tm-title {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:r})=>r.colors.textPrimary};
  }

  .tm-sub {
    font-size: 0.72rem;
    color: ${({theme:r})=>r.colors.textSecondary};
  }

  .tm-input-box {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .tm-label {
    font-size: 0.7rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: ${({theme:r})=>r.colors.textSecondary};
  }

  .tm-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
  }

  input[type='number'] {
    width: 100%;
    height: 36px;
    border-radius: 7px;
    border: 1px solid ${({theme:r})=>r.colors.borderStrong};
    background: ${({theme:r})=>r.colors.bgSurface};
    color: ${({theme:r})=>r.colors.textPrimary};
    font-family: ${({theme:r})=>r.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.84rem;
    font-weight: 600;
    padding: 0 10px;

    &:focus {
      outline: none;
      border-color: ${({theme:r})=>r.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }

    &:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
  }

  @media (max-width: 720px) {
    grid-template-columns: 1fr 1fr;
    .tm-info {
      grid-column: 1 / -1;
    }
  }
`,bo=n.label`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  font-size: 0.82rem;
  font-weight: 600;
  color: ${({theme:r})=>r.colors.textPrimary};
  cursor: pointer;

  input {
    width: 16px;
    height: 16px;
    accent-color: ${({theme:r})=>r.colors.brandPrimary};
    flex-shrink: 0;
  }
`,Gr={cpu_warning_pct:80,cpu_critical_pct:95,ram_warning_pct:85,ram_critical_pct:95,disk_warning_pct:85,disk_critical_pct:95,temp_warning_c:75,temp_critical_c:85,alert_on_spooler_stopped:!0},Oe=n.button`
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
`,Hr=n.button`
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
`,Wr=n.div`
  width: 100%;
  overflow-x: auto;
`,Kr=n.table`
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
`,er=n.span`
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
`,ke=n.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,$accent:o,theme:C})=>r?C.colors.status.CRITICAL:o?C.colors.brandPrimary:C.colors.textSecondary};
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
`,fo=n.div`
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
`,yo=n.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,_o=n.div`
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
`;function jo(r){const o=String(r||"OP").trim().split(/\s+/).filter(Boolean);return o.length===0?"OP":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}function So({token:r,currentUser:o,units:C=[],allMachines:m=[],agentInfo:E=null,onDownloadAgent:q,onRevokeMachine:F,initialSection:B=null,energyInitialSubTab:Y="TARIFF",policySyncNonce:j=0,remoteSyncNonce:D=0,powerSyncNonce:re=0,policyTargetMachine:ae=null,onClearPolicyTarget:W=null,healthThresholds:h=null,onHealthThresholdsUpdated:R=null}){var ie,Ne,se;const I=(o==null?void 0:o.role)==="ADMIN_N2",H=(o==null?void 0:o.role)==="DEMO",[b,v]=c.useState(()=>{const t=B||(I?"USERS":"ACCOUNT");return H&&t==="REMOTE"?"ACCOUNT":t});c.useEffect(()=>{B&&v(H&&B==="REMOTE"?"ACCOUNT":B)},[B,H]);const[y,u]=c.useState({current:"",next:"",confirm:""}),[P,M]=c.useState({current:!1,next:!1,confirm:!1}),[g,N]=c.useState(!1),[O,G]=c.useState({type:"",text:""}),[ee,x]=c.useState([]),[K,s]=c.useState(!1),[_,$]=c.useState({type:"",text:""}),[p,w]=c.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[V,J]=c.useState(""),[oe,ye]=c.useState("ALL"),[_e,ue]=c.useState(null),[l,f]=c.useState(()=>h||{...Gr}),[z,te]=c.useState({...Gr}),[xe,Ge]=c.useState(!1),[de,He]=c.useState(!1),[je,me]=c.useState({type:"",text:""});c.useEffect(()=>{h&&f(h)},[h]),c.useEffect(()=>{if(!r||b!=="ALERTS")return;let t=!1;return Ge(!0),T.getHealthThresholds(r).then(d=>{t||(d!=null&&d.thresholds&&f(d.thresholds),d!=null&&d.defaults&&te(d.defaults))}).catch(()=>{}).finally(()=>{t||Ge(!1)}),()=>{t=!0}},[r,b]);async function We(t){if(!I)return;const d=[["cpu_warning_pct","cpu_critical_pct","CPU (%)",10,100],["ram_warning_pct","ram_critical_pct","Memória RAM (%)",10,100],["disk_warning_pct","disk_critical_pct","Disco (%)",10,100],["temp_warning_c","temp_critical_c","Temperatura (°C)",40,115]];for(const[A,ve,Ve,Ue,wr]of d){const Pe=Number(t[A]),ze=Number(t[ve]);if(!Number.isFinite(Pe)||!Number.isFinite(ze)||Pe<Ue||ze>wr||Pe<Ue||ze<Ue){me({type:"error",text:`${Ve} deve estar entre ${Ue} e ${wr}.`});return}if(Pe>=ze){me({type:"error",text:`Em ${Ve}, o nível de Atenção (${Pe}) precisa ser menor que o nível Crítico (${ze}).`});return}}He(!0),me({type:"",text:""});try{const A=await T.updateHealthThresholds(r,t);A!=null&&A.thresholds&&(f(A.thresholds),R==null||R(A.thresholds));const ve=Number((A==null?void 0:A.reevaluated_count)||0);me({type:"success",text:ve>0?`Limites salvos! ${ve} ${ve===1?"estação online reavaliada":"estações online reavaliadas"} imediatamente.`:"Limites de criticidade e alertas salvos com sucesso."})}catch(A){me({type:"error",text:(A==null?void 0:A.message)||"Não foi possível salvar os limites de criticidade."})}finally{He(!1)}}const[or,Ke]=c.useState(!1),U=c.useCallback(async()=>{if(!(!r||!I)){s(!0);try{const t=await T.getUsers(r);x(t.users||[])}catch(t){$({type:"error",text:t.message||"Falha ao carregar usuários."})}finally{s(!1)}}},[r,I]);c.useEffect(()=>{I&&U()},[I,U]);async function sr(t){if(t.preventDefault(),G({type:"",text:""}),y.next.length<8){G({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(y.next!==y.confirm){G({type:"error",text:"A confirmação da nova senha não confere."});return}N(!0);try{const d=await T.changePassword(r,{currentPassword:y.current,newPassword:y.next});u({current:"",next:"",confirm:""}),G({type:"success",text:d.message||"Senha atualizada com sucesso."})}catch(d){G({type:"error",text:d.message||"Não foi possível alterar a senha."})}finally{N(!1)}}function a(){w(t=>({...t,mode:null,target:null,error:"",busy:!1}))}async function i(t){if(t.preventDefault(),w(d=>({...d,error:""})),p.mode==="CREATE"){if(!p.name.trim()||!p.email.trim()){w(d=>({...d,error:"Nome e e-mail são obrigatórios."}));return}if(p.password.length<8){w(d=>({...d,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}w(d=>({...d,busy:!0}));try{await T.createUser(r,{name:p.name.trim(),email:p.email.trim(),role:p.role,password:p.password}),await U(),$({type:"success",text:`Conta ${p.email.trim()} criada com sucesso.`}),a()}catch(d){w(A=>({...A,busy:!1,error:d.message}))}return}if(p.mode==="EDIT"&&p.target){w(d=>({...d,busy:!0}));try{await T.updateUser(r,p.target.id,{name:p.name.trim(),role:p.role,is_active:p.isActive?1:0}),await U(),$({type:"success",text:`Usuário ${p.target.email} atualizado.`}),a()}catch(d){w(A=>({...A,busy:!1,error:d.message}))}return}if(p.mode==="RESET_PW"&&p.target){if(p.password.length<8){w(d=>({...d,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(p.password!==p.confirmPassword){w(d=>({...d,error:"A confirmação da nova senha não confere."}));return}w(d=>({...d,busy:!0}));try{await T.updateUser(r,p.target.id,{password:p.password}),$({type:"success",text:`Senha de ${p.target.email} redefinida com sucesso.`}),a()}catch(d){w(A=>({...A,busy:!1,error:d.message}))}return}if(p.mode==="DELETE"&&p.target){w(d=>({...d,busy:!0}));try{await T.deleteUser(r,p.target.id),await U(),$({type:"success",text:`Conta ${p.target.email} removida do sistema.`}),a()}catch(d){w(A=>({...A,busy:!1,error:d.message}))}}}const S=c.useMemo(()=>{const t=V.trim().toLowerCase();return m.filter(d=>{const A=!!Number(d.is_revoked);return!(oe==="REVOKED"&&!A||oe==="ACTIVE"&&A||t&&![d.hostname,d.ip_address,d.unit_name,d.sector_name,d.agent_version].map(Ve=>k(String(Ve||"")).toLowerCase()).join(" ").includes(t))})},[m,oe,V]),L=m.filter(t=>!!Number(t.is_revoked)).length;async function Q(t){if(F){ue(t.id);try{await F(t.id,!Number(t.is_revoked))}finally{ue(null)}}}return e.jsxs(no,{children:[e.jsxs(lo,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(co,{children:[e.jsxs(po,{"aria-label":"Seções de configurações",children:[e.jsxs(ge,{type:"button",$active:b==="ACCOUNT",onClick:()=>v("ACCOUNT"),children:[e.jsx(Sr,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),I&&e.jsxs(e.Fragment,{children:[e.jsxs(ge,{type:"button",$active:b==="USERS",onClick:()=>v("USERS"),children:[e.jsx(ta,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(ge,{type:"button",$active:b==="AGENTS",onClick:()=>v("AGENTS"),children:[e.jsx(Ce,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(ge,{type:"button","data-settings-nav":"POLICIES",$active:b==="POLICIES",onClick:()=>v("POLICIES"),children:[e.jsx(ar,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),!H&&e.jsxs(ge,{type:"button","data-settings-nav":"REMOTE",$active:b==="REMOTE",onClick:()=>v("REMOTE"),children:[e.jsx(Ur,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]}),e.jsxs(ge,{type:"button","data-settings-nav":"ENERGY",$active:b==="ENERGY",onClick:()=>v("ENERGY"),children:[e.jsx(Ee,{size:15}),e.jsx("span",{children:"Energia e Tarifa"})]}),e.jsxs(ge,{type:"button","data-settings-nav":"ALERTS",$active:b==="ALERTS",onClick:()=>v("ALERTS"),children:[e.jsx(ia,{size:15}),e.jsx("span",{children:"Alertas e limites"})]})]}),e.jsxs(uo,{children:[b==="ACCOUNT"&&e.jsxs(Ie,{children:[e.jsx(Me,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(jr,{children:[e.jsxs(xo,{children:[e.jsx("span",{className:"avatar",children:jo(o==null?void 0:o.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:k((o==null?void 0:o.name)||"Operador")}),e.jsxs("span",{className:"email",children:[o==null?void 0:o.email," · ",qr[o==null?void 0:o.role]||(o==null?void 0:o.role)]})]})]}),(o==null?void 0:o.role)==="DEMO"?e.jsx(Se,{$type:"info",style:{marginTop:14},children:"Esta conta utiliza o perfil Teste (Demo) somente visualização e não permite alteração de senha ou download do agente."}):e.jsxs(mo,{onSubmit:sr,children:[e.jsxs(le,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:P.current?"text":"password",autoComplete:"current-password",required:!0,value:y.current,onChange:t=>u(d=>({...d,current:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>M(t=>({...t,current:!t.current})),children:P.current?e.jsx(Ae,{size:15}):e.jsx(fe,{size:15})})]})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:P.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:y.next,onChange:t=>u(d=>({...d,next:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>M(t=>({...t,next:!t.next})),children:P.next?e.jsx(Ae,{size:15}):e.jsx(fe,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:P.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:y.confirm,onChange:t=>u(d=>({...d,confirm:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>M(t=>({...t,confirm:!t.confirm})),children:P.confirm?e.jsx(Ae,{size:15}):e.jsx(fe,{size:15})})]})]}),O.text&&e.jsx(Se,{$type:O.type,children:O.text}),e.jsx("div",{children:e.jsx(Oe,{type:"submit",disabled:g,children:g?"Salvando...":"Atualizar senha"})})]})]})]}),b==="USERS"&&I&&e.jsxs(Ie,{children:[e.jsxs(Me,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Oe,{type:"button",onClick:()=>{$({type:"",text:""}),w({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),_.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(Se,{$type:_.type,children:_.text})}),e.jsx(Wr,{children:e.jsxs(Kr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:K?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):ee.map(t=>{const d=Number(t.id)===Number(o==null?void 0:o.id),A=!!Number(t.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[k(t.name),d&&e.jsx(er,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:t.email}),e.jsx("td",{children:e.jsx(er,{$bg:t.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":t.role==="TECH_N1"?"rgba(180,83,9,0.10)":t.role==="DEMO"?"rgba(3,105,161,0.10)":"rgba(100,116,139,0.11)",$color:t.role==="ADMIN_N2"?"#2D6A4F":t.role==="TECH_N1"?"#B45309":t.role==="DEMO"?"#0369A1":"#475569",children:qr[t.role]||t.role})}),e.jsx("td",{children:e.jsx(er,{$bg:A?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:A?"#2D6A4F":"#64748B",children:A?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(ke,{type:"button",onClick:()=>w({mode:"EDIT",target:t,name:k(t.name),email:t.email,role:t.role,isActive:A,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(qe,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(ke,{type:"button",$accent:!0,onClick:()=>w({mode:"RESET_PW",target:t,name:k(t.name),email:t.email,role:t.role,isActive:A,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Sr,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(ke,{type:"button",$danger:!0,disabled:d,title:d?"Você não pode excluir sua própria conta logada":`Excluir conta ${t.email}`,onClick:()=>w({mode:"DELETE",target:t,name:k(t.name),email:t.email,role:t.role,isActive:A,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(rr,{size:12})})]})})]},t.id)})})]})})]}),b==="AGENTS"&&I&&e.jsxs(e.Fragment,{children:[e.jsxs(Ie,{children:[e.jsxs(Me,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(Oe,{type:"button",onClick:q,children:[e.jsx(Qr,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(jr,{children:e.jsxs(fo,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(E==null?void 0:E.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:E!=null&&E.size_bytes?`${(E.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:E!=null&&E.sha256?`${E.sha256.slice(0,20)}...`:"—"}),(E==null?void 0:E.sha256)&&e.jsx(ke,{type:"button",onClick:()=>{var t;(t=navigator.clipboard)==null||t.writeText(E.sha256).catch(()=>{}),Ke(!0),setTimeout(()=>Ke(!1),1400)},children:or?e.jsx(pe,{size:12}):e.jsx(Yr,{size:12})})]})]})]})})]}),e.jsxs(Ie,{children:[e.jsxs(Me,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:L===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${L} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(na,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:V,onChange:t=>J(t.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:oe,onChange:t=>ye(t.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",m.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",L,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",m.length-L,")"]})]})]})]}),e.jsx(Wr,{children:e.jsxs(Kr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:S.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):S.map(t=>{const d=!!Number(t.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.hostname}),e.jsxs("td",{children:[k(t.unit_name||"—")," ·"," ",k(t.sector_name||"—")]}),e.jsx("td",{className:"mono",children:t.agent_version||"—"}),e.jsx("td",{children:e.jsx(er,{$bg:d?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:d?"#C81E1E":"#2D6A4F",children:d?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(ke,{type:"button",$danger:!d,$accent:d,disabled:_e===t.id,onClick:()=>Q(t),children:[d?e.jsx(Ce,{size:12}):e.jsx(ar,{size:12}),e.jsx("span",{children:d?"Reativar acesso":"Revogar agente"})]})})]},t.id)})})]})})]})]}),b==="POLICIES"&&e.jsx(Pa,{token:r,isAdmin:I,units:C,allMachines:m,policySyncNonce:j,presetMachine:ae,onClearPresetMachine:W}),b==="REMOTE"&&!H&&e.jsx(Oa,{token:r,currentUser:o,remoteSyncNonce:D}),b==="ENERGY"&&e.jsx(io,{token:r,currentUser:o,units:C,allMachines:m,initialSubTab:Y,powerSyncNonce:re}),b==="ALERTS"&&e.jsxs(Ie,{"data-settings-alerts-panel":"true",children:[e.jsx(Me,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Alertas e limites de criticidade"}),e.jsxs("p",{children:["Defina a partir de qual percentual de uso (ou temperatura) as estações entram em"," ",e.jsx("strong",{children:"Atenção"})," e ",e.jsx("strong",{children:"Crítico"})," no painel e no Mapa 3D."]})]})}),e.jsxs(jr,{children:[!I&&e.jsx(Se,{$type:"error",style:{marginBottom:14},children:"Modo somente leitura: apenas administradores (Admin N2) podem alterar os limites globais."}),je.text&&e.jsx(Se,{$type:je.type,"data-thresholds-notice":je.type,style:{marginBottom:14},children:je.text}),e.jsxs("form",{onSubmit:t=>{t.preventDefault(),We(l)},style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsx(ho,{children:[{title:"Processador (CPU %)",sub:"Uso sustentado do processador na coleta",warnKey:"cpu_warning_pct",critKey:"cpu_critical_pct",min:10,max:100},{title:"Memória RAM (%)",sub:"Percentual de memória física ocupada",warnKey:"ram_warning_pct",critKey:"ram_critical_pct",min:10,max:100},{title:"Armazenamento / Disco (%)",sub:"Ocupação da unidade principal do sistema",warnKey:"disk_warning_pct",critKey:"disk_critical_pct",min:10,max:100},{title:"Temperatura da CPU (°C)",sub:"Quando o sensor térmico está disponível na estação",warnKey:"temp_warning_c",critKey:"temp_critical_c",min:40,max:115}].map(t=>e.jsxs(go,{children:[e.jsxs("div",{className:"tm-info",children:[e.jsx("span",{className:"tm-title",children:t.title}),e.jsx("span",{className:"tm-sub",children:t.sub})]}),e.jsxs("div",{className:"tm-input-box",children:[e.jsxs("span",{className:"tm-label",children:[e.jsx("span",{className:"tm-dot",style:{background:"#B45309"}}),"Atenção a partir de"]}),e.jsx("input",{type:"number",min:t.min,max:t.max,disabled:!I||de||xe,"data-threshold-input":t.warnKey,"aria-label":`${t.title} — Atenção`,value:l[t.warnKey],onChange:d=>f(A=>({...A,[t.warnKey]:d.target.value===""?"":Number(d.target.value)}))})]}),e.jsxs("div",{className:"tm-input-box",children:[e.jsxs("span",{className:"tm-label",children:[e.jsx("span",{className:"tm-dot",style:{background:"#C81E1E"}}),"Crítico a partir de"]}),e.jsx("input",{type:"number",min:t.min,max:t.max,disabled:!I||de||xe,"data-threshold-input":t.critKey,"aria-label":`${t.title} — Crítico`,value:l[t.critKey],onChange:d=>f(A=>({...A,[t.critKey]:d.target.value===""?"":Number(d.target.value)}))})]})]},t.warnKey))}),e.jsxs(bo,{children:[e.jsx("input",{type:"checkbox",disabled:!I||de||xe,checked:!!l.alert_on_spooler_stopped,onChange:t=>f(d=>({...d,alert_on_spooler_stopped:t.target.checked}))}),e.jsxs("span",{children:["Sinalizar estação em ",e.jsx("strong",{children:"Atenção"})," quando o serviço de Spooler de Impressão estiver parado"]})]}),I&&e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,flexWrap:"wrap",paddingTop:6},children:[e.jsx(Hr,{type:"button",disabled:de||xe,onClick:()=>{f({...z}),We({...z})},children:"Restaurar padrões"}),e.jsx(Oe,{type:"submit","data-save-thresholds-btn":"true",disabled:de||xe,children:de?"Salvando e reavaliando...":"Salvar limites"})]})]})]})]})]})]}),p.mode&&e.jsx(yo,{onClick:()=>!p.busy&&a(),children:e.jsxs(_o,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[p.mode==="CREATE"&&"Novo operador",p.mode==="EDIT"&&`Editar ${(ie=p.target)==null?void 0:ie.email}`,p.mode==="RESET_PW"&&`Redefinir senha — ${(Ne=p.target)==null?void 0:Ne.email}`,p.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(ke,{type:"button",onClick:a,"aria-label":"Fechar",children:e.jsx($e,{size:13})})]}),e.jsxs("form",{onSubmit:i,style:{display:"flex",flexDirection:"column",gap:13},children:[(p.mode==="CREATE"||p.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:p.name,onChange:t=>w(d=>({...d,name:t.target.value}))})]}),p.mode==="CREATE"&&e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:p.email,onChange:t=>w(d=>({...d,email:t.target.value}))})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:p.role,onChange:t=>w(d=>({...d,role:t.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"}),e.jsx("option",{value:"DEMO",children:"Teste / Demonstração (somente visualização, sem download do agente)"})]})]}),p.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:p.isActive,onChange:t=>w(d=>({...d,isActive:t.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),p.mode==="CREATE"&&e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:p.showPassword?"text":"password",required:!0,minLength:8,value:p.password,onChange:t=>w(d=>({...d,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>w(t=>({...t,showPassword:!t.showPassword})),children:p.showPassword?e.jsx(Ae,{size:15}):e.jsx(fe,{size:15})})]})]})]}),p.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:p.showPassword?"text":"password",required:!0,minLength:8,value:p.password,onChange:t=>w(d=>({...d,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>w(t=>({...t,showPassword:!t.showPassword})),children:p.showPassword?e.jsx(Ae,{size:15}):e.jsx(fe,{size:15})})]})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:p.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:p.confirmPassword,onChange:t=>w(d=>({...d,confirmPassword:t.target.value}))})]})]}),p.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(se=p.target)==null?void 0:se.email}),"? Essa operação é registrada na trilha de auditoria."]}),p.error&&e.jsx(Se,{$type:"error",children:p.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Hr,{type:"button",disabled:p.busy,onClick:a,children:"Cancelar"}),e.jsx(Oe,{type:"submit",$danger:p.mode==="DELETE",disabled:p.busy,children:p.busy?"Processando...":p.mode==="CREATE"?"Criar conta":p.mode==="EDIT"?"Salvar alterações":p.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{So as SettingsView};
