import{r as p,A as z,f as k,B as $e,j as e,G as Ur,K as be,a9 as Ce,l as qe,o as aa,a8 as Ge,u as oa,aa as ar,a6 as or,T as ue,m as wr,Q as ke,ah as fe,h as n,ai as Yr,aj as sa,a7 as Qr,a1 as Xr,ag as Jr,n as Ee,X as ta,I as Zr,ak as ia,al as kr,am as na,ac as la,an as Te,C as da}from"./index-BSFlSNh7.js";import{R as ca}from"./RemoteRecordingPlayerModal-BZQKwm3S.js";const pa={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},$r={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},ua=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,xa=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Qe=n.div`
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
`,ma=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,ha=n.div`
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
`,ga=n.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ba=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,fa=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,ya=n.button`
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
`,J=n.button`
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
`,Fe=n.div`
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
`,_a=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ja=n.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:r,theme:o})=>r?"#F8F9F7":o.colors.bgSurface};
  opacity: ${({$paused:r})=>r?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,va=n.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,wa=n.div`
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
`,Re=n.span`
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
`,ir=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,De=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:r})=>r==="allow"?"rgba(45, 106, 79, 0.10)":r==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:r})=>r==="allow"?"#1F513B":r==="app"?"#9A3412":"#991B1B"};
`,nr=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Sa=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:r})=>r.colors.textMuted};
`,ka=n.div`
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
`,Xe=n.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Je=n.div`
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
`,ee=n.div`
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
`,lr=n.div`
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
`,$a=n.button`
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
`,dr=n.label`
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
`,Ca=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,Cr=n.button`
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
`,Ea=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,Na=n.article`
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
`,cr=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,pr=n.span`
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
`,Pa=n.div`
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
`,za=n.div`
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
`,Ie=n.button`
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
`;function Er(r=null){return r?{mode:"CREATE",id:null,name:`Política — ${r.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(r.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function pe(r){return String(r||"").split(/[\n,;]+/).map(o=>o.trim()).filter(Boolean)}function Aa({token:r,isAdmin:o,units:$=[],allMachines:x=[],policySyncNonce:N=0,presetMachine:I=null,onClearPresetMachine:R=null}){const[D,Y]=p.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[f,M]=p.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[ae,oe]=p.useState(!1),[H,m]=p.useState("POLICIES"),[B,L]=p.useState("ALL"),[W,y]=p.useState({type:"",text:""}),[v,g]=p.useState(null),[u,C]=p.useState(null),[K,h]=p.useState(null),[E,O]=p.useState(null),[V,Q]=p.useState(!1),[F,b]=p.useState(null),[s,_]=p.useState(null),[A,d]=p.useState(null),S=p.useCallback(async()=>{if(r){oe(!0);try{const[a,i]=await Promise.all([z.getPolicyCatalog(r),z.getPolicies(r)]);a&&Y(a),i&&M(i)}catch(a){y({type:"error",text:a.message||"Falha ao carregar políticas de bloqueio."})}finally{oe(!1)}}},[r]);p.useEffect(()=>{S()},[S,N]),p.useEffect(()=>{I&&o&&(C(Er(I)),R&&R())},[I,o,R]);const G=p.useMemo(()=>{const a=[];for(const i of $||[])for(const w of i.sectors||[])a.push({id:w.id,name:k(w.name),unitName:k(i.name),floorLevel:Number(w.floor_level||1)});return $e(a,i=>`${i.unitName} ${i.name}`)},[$]),Z=p.useMemo(()=>{const a=new Map;for(const i of D.categories||[])a.set(i.key,i.label);return a},[D.categories]),se=p.useMemo(()=>{const a=f.policies||[];return B==="ALL"?a:a.filter(i=>i.scope_type===B)},[f.policies,B]);function ye(){y({type:"",text:""}),h(null),C(Er())}function Ne(a){y({type:"",text:""}),h(null),C({mode:"EDIT",id:a.id,name:a.name||"",description:a.description||"",scope_type:a.scope_type||"GLOBAL",scope_id:a.scope_id?String(a.scope_id):"",is_enabled:Number(a.is_enabled)===1,block_categories:Array.isArray(a.block_categories)?[...a.block_categories]:[],blocked_domains_text:(a.blocked_domains||[]).join(`
`),allowed_domains_text:(a.allowed_domains||[]).join(`
`),blocked_apps_text:(a.blocked_apps||[]).join(`
`),allowed_apps_text:(a.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(a.enforce_browser_policies??1)===1,enforce_hosts_file:Number(a.enforce_hosts_file??1)===1,enforce_process_guard:Number(a.enforce_process_guard??1)===1,busy:!1,error:""})}function xe(){C(a=>{if(!a)return a;const i=(D.categories||[]).map(w=>w.key);return{...a,block_categories:i}})}function ie(){C(a=>a&&{...a,block_categories:[]})}function l(){y({type:"",text:""}),b({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function j(a){y({type:"",text:""}),b({mode:"EDIT",key:a.key,label:a.label||"",description:a.description||"",domains:Array.isArray(a.domains)?[...a.domains]:[],addInput:"",is_system:!!a.is_system,busy:!1,error:""})}function T(){b(a=>{if(!a)return a;const i=pe(a.addInput).map(q=>q.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),w=[...new Set([...a.domains,...i.filter(Boolean)])].sort();return{...a,domains:w,addInput:"",error:""}})}function re(a){b(i=>i&&{...i,domains:i.domains.filter(w=>w!==a)})}async function He(a){var q,X,ne,Pe;if(a.preventDefault(),!F||!o)return;const i=pe(F.addInput),w=[...new Set([...F.domains,...i])];b(te=>({...te,busy:!0,error:""}));try{const te={label:F.label.trim(),description:F.description.trim(),domains:w},t=F.mode==="EDIT"?await z.updatePolicyCategory(r,F.key,te):await z.createPolicyCategory(r,te);t!=null&&t.catalog&&Y(t.catalog),t!=null&&t.overview&&M(t.overview),y({type:"success",text:F.mode==="EDIT"?`Categoria "${te.label}" atualizada (${((X=(q=t==null?void 0:t.category)==null?void 0:q.domains)==null?void 0:X.length)||w.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${te.label}" criada com ${((Pe=(ne=t==null?void 0:t.category)==null?void 0:ne.domains)==null?void 0:Pe.length)||w.length} sites.`}),b(null)}catch(te){b(t=>({...t,busy:!1,error:te.message||"Erro ao salvar categoria."}))}}async function ce(a){if(o){d(a.key),y({type:"",text:""});try{const i=await z.resetPolicyCategory(r,a.key);i!=null&&i.catalog&&Y(i.catalog),i!=null&&i.overview&&M(i.overview),y({type:"success",text:`Categoria "${a.label}" restaurada para os sites padrão de fábrica.`})}catch(i){y({type:"error",text:i.message||"Falha ao restaurar categoria."})}finally{d(null)}}}async function We(){if(!(!s||!o)){d(s.key);try{const a=await z.deletePolicyCategory(r,s.key);a!=null&&a.catalog&&Y(a.catalog),a!=null&&a.overview&&M(a.overview),y({type:"success",text:`Categoria personalizada "${s.label}" excluída.`}),_(null)}catch(a){y({type:"error",text:a.message||"Não foi possível excluir a categoria."}),_(null)}finally{d(null)}}}function _e(a){C(i=>{if(!i)return i;const w=i.block_categories.includes(a);return{...i,block_categories:w?i.block_categories.filter(q=>q!==a):[...i.block_categories,a]}})}function me(a){C(i=>{if(!i)return i;const w=pe(i.blocked_apps_text).map(ne=>ne.toLowerCase()),q=a.toLowerCase(),X=w.includes(q)?w.filter(ne=>ne!==q):[...w,q];return{...i,blocked_apps_text:X.join(`
`)}})}async function Ke(a){if(o){g(a.id),y({type:"",text:""});try{const i=Number(a.is_enabled)!==1,w=await z.updatePolicy(r,a.id,{is_enabled:i});w!=null&&w.overview&&M(w.overview),y({type:"success",text:i?`Política "${a.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${a.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(i){y({type:"error",text:i.message||"Falha ao alternar status da política."})}finally{g(null)}}}async function sr(a){if(a.preventDefault(),!u||!o)return;C(w=>({...w,busy:!0,error:""}));const i={name:u.name.trim(),description:u.description.trim()||null,scope_type:u.scope_type,scope_id:u.scope_type==="GLOBAL"?null:Number(u.scope_id||0),is_enabled:u.is_enabled,block_categories:u.block_categories,blocked_domains:pe(u.blocked_domains_text),allowed_domains:pe(u.allowed_domains_text),blocked_apps:pe(u.blocked_apps_text),allowed_apps:pe(u.allowed_apps_text),enforce_browser_policies:u.enforce_browser_policies,enforce_hosts_file:u.enforce_hosts_file,enforce_process_guard:u.enforce_process_guard};try{const w=u.mode==="EDIT"&&u.id?await z.updatePolicy(r,u.id,i):await z.createPolicy(r,i);w!=null&&w.overview?M(w.overview):await S(),y({type:"success",text:u.mode==="EDIT"?`Política "${i.name}" atualizada e enfileirada para sincronização.`:`Política "${i.name}" criada. Os agentes Windows aplicarão automaticamente.`}),C(null)}catch(w){C(q=>({...q,busy:!1,error:w.message||"Erro ao salvar política."}))}}async function Ve(){if(!(!E||!o)){Q(!0);try{const a=await z.deletePolicy(r,E.id);a!=null&&a.overview?M(a.overview):await S(),y({type:"success",text:`Política "${E.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),O(null)}catch(a){y({type:"error",text:a.message||"Erro ao excluir política."})}finally{Q(!1)}}}const U=f.summary||{},tr=p.useMemo(()=>new Set(pe(u==null?void 0:u.blocked_apps_text).map(a=>a.toLowerCase())),[u==null?void 0:u.blocked_apps_text]);return e.jsxs(ua,{"data-policies-section":"true",children:[e.jsxs(xa,{children:[e.jsxs(Qe,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:U.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",U.total_policies??0," cadastradas"]})]}),e.jsxs(Qe,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:U.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",U.protected_machines??0," com regras ativas"]})]}),e.jsxs(Qe,{$tone:(U.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:U.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Qe,{$tone:(U.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:U.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(ma,{children:[e.jsxs(ha,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(nr,{children:[e.jsxs(J,{type:"button",onClick:S,disabled:ae,children:[e.jsx(Ur,{size:13}),e.jsx("span",{children:"Atualizar"})]}),o&&H==="POLICIES"&&e.jsxs(he,{type:"button","data-new-policy-btn":"true",onClick:ye,children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Nova política"})]}),o&&H==="CATEGORIES"&&e.jsxs(he,{type:"button","data-new-category-btn":"true",onClick:l,children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(Ca,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(Cr,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":H==="POLICIES",$active:H==="POLICIES",onClick:()=>m("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(Re,{children:(f.policies||[]).length})]}),e.jsxs(Cr,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":H==="CATEGORIES",$active:H==="CATEGORIES",onClick:()=>m("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(Re,{children:(D.categories||[]).length})]})]}),e.jsxs(ga,{children:[!o&&e.jsxs(Fe,{$type:"info","data-policies-readonly":"true",children:[e.jsx(Ce,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(U.error_machines??0)>0&&e.jsxs(Fe,{$type:"error",children:[e.jsx(qe,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[U.error_machines," ",U.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),W.text&&e.jsxs(Fe,{$type:W.type,children:[W.type==="error"?e.jsx(qe,{size:15}):e.jsx(aa,{size:15}),e.jsx("span",{children:W.text})]}),H==="CATEGORIES"?e.jsx(Ea,{"data-categories-view":"true",children:(D.categories||[]).map(a=>e.jsxs(Na,{"data-category-card":a.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:k(a.label)}),e.jsx(Re,{$bg:a.is_system?a.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:a.is_system?a.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:a.is_system?a.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),a.description&&e.jsx("p",{className:"cat-desc",children:k(a.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(a.domains||[]).length})," ",(a.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",a.policies_using_count??0," ",(a.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),o&&e.jsxs(nr,{children:[e.jsxs(J,{type:"button","data-category-edit":a.key,onClick:()=>j(a),children:[e.jsx(Ge,{size:13}),e.jsx("span",{children:"Editar sites"})]}),a.is_system&&a.is_customized&&e.jsxs(J,{type:"button","data-category-reset":a.key,disabled:A===a.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>ce(a),children:[e.jsx(oa,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!a.is_system&&e.jsx(J,{type:"button",$danger:!0,"data-category-delete":a.key,disabled:A===a.key,onClick:()=>_(a),children:e.jsx(ar,{size:13})})]})]}),e.jsx(cr,{children:(a.domains||[]).map(i=>e.jsx(pr,{children:i},`${a.key}-${i}`))})]},a.key))}):e.jsxs(e.Fragment,{children:[e.jsx(ba,{children:e.jsx(fa,{children:[{key:"ALL",label:`Todas (${(f.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(a=>e.jsx(ya,{type:"button",$active:B===a.key,onClick:()=>L(a.key),children:a.label},a.key))})}),se.length===0?e.jsxs(ka,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),o&&e.jsxs(he,{type:"button",onClick:ye,children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(_a,{children:se.map(a=>{const i=Number(a.is_enabled)===1,w=$r[a.scope_type]||$r.GLOBAL;return e.jsxs(ja,{$paused:!i,"data-policy-card":a.id,children:[e.jsxs(va,{children:[e.jsxs(wa,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:k(a.name)}),e.jsx(Re,{$bg:w.bg,$color:w.color,children:pa[a.scope_type]||a.scope_type}),e.jsx(Re,{$bg:i?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:i?"#1F513B":"#4B5563",children:i?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:k(a.scope_label)}),a.scope_sublabel?` · ${k(a.scope_sublabel)}`:""]}),a.description&&e.jsx("span",{className:"p-desc",children:k(a.description)})]}),o&&e.jsxs(nr,{children:[e.jsx(J,{type:"button","data-policy-toggle":a.id,disabled:v===a.id,onClick:()=>Ke(a),children:e.jsx("span",{children:i?"Pausar":"Ativar"})}),e.jsxs(J,{type:"button","data-policy-edit":a.id,onClick:()=>Ne(a),children:[e.jsx(Ge,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(J,{type:"button",$danger:!0,"data-policy-delete":a.id,onClick:()=>O(a),children:[e.jsx(ar,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(ir,{children:[(a.block_categories||[]).map(q=>e.jsxs(De,{children:[e.jsx(or,{size:11}),e.jsx("span",{children:Z.get(q)||q})]},`cat-${q}`)),(a.blocked_domains||[]).length>0&&e.jsx(De,{children:e.jsxs("span",{children:["+",a.blocked_domains.length," ",a.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(a.blocked_apps||[]).length>0&&e.jsx(De,{$tone:"app",children:e.jsxs("span",{children:[a.blocked_apps.length," ",a.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",a.blocked_apps.slice(0,3).join(", "),a.blocked_apps.length>3?"…":"",")"]})}),(a.allowed_domains||[]).length>0&&e.jsxs(De,{$tone:"allow",children:[e.jsx(ue,{size:11}),e.jsxs("span",{children:["Libera ",a.allowed_domains.join(", ")]})]}),(a.allowed_apps||[]).length>0&&e.jsxs(De,{$tone:"allow",children:[e.jsx(ue,{size:11}),e.jsxs("span",{children:["Libera apps: ",a.allowed_apps.join(", ")]})]})]}),e.jsxs(Sa,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(a.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(a.enforce_hosts_file)?"Arquivo hosts":null,Number(a.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(wr,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:a.synced_machines_count??0})," de"," ",e.jsx("strong",{children:a.affected_machines_count??0})," estações sincronizadas"]})]})]},a.id)})})]})]})]}),u&&e.jsx(Xe,{onClick:()=>!u.busy&&C(null),children:e.jsxs(Je,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:u.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(J,{type:"button",onClick:()=>!u.busy&&C(null),children:e.jsx(ke,{size:14})})]}),e.jsxs("form",{onSubmit:sr,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[u.error&&e.jsxs(Fe,{$type:"error",children:[e.jsx(qe,{size:15}),e.jsx("span",{children:u.error})]}),e.jsxs(Be,{children:[e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:u.name,onChange:a=>C(i=>({...i,name:a.target.value}))})]}),e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:u.description,onChange:a=>C(i=>({...i,description:a.target.value}))})]})]}),e.jsxs(Be,{children:[e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:u.scope_type,onChange:a=>C(i=>({...i,scope_type:a.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),u.scope_type!=="GLOBAL"&&e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:u.scope_type==="UNIT"?"Selecione a unidade":u.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:u.scope_id,onChange:a=>C(i=>({...i,scope_id:a.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),u.scope_type==="UNIT"&&$e($,a=>a.name).map(a=>e.jsxs("option",{value:a.id,children:[k(a.name)," (",a.code,")"]},a.id)),u.scope_type==="SECTOR"&&G.map(a=>e.jsxs("option",{value:a.id,children:[a.unitName," · ",a.name]},a.id)),u.scope_type==="MACHINE"&&$e(x,a=>a.hostname).map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",k(a.unit_name||"")," ·"," ",k(a.sector_name||""),")"]},a.id))]})]})]}),e.jsxs(lr,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(ee,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(Ie,{type:"button","data-select-all-cats":"true",onClick:u.block_categories.length===(D.categories||[]).length&&(D.categories||[]).length>0?ie:xe,children:u.block_categories.length===(D.categories||[]).length&&(D.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),u.block_categories.length>0&&e.jsxs(Ie,{type:"button","data-preview-selected-cats":"true",onClick:()=>h(a=>a==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(fe,{size:12}),e.jsx("span",{children:K==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((D.categories||[]).filter(a=>u.block_categories.includes(a.key)).flatMap(a=>a.domains||[])).size})`})]})]})]}),e.jsx(ir,{children:(D.categories||[]).map(a=>{const i=u.block_categories.includes(a.key),w=K===a.key;return e.jsxs(Pa,{$active:i,$inspected:w,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":a.key,title:a.description,onClick:()=>_e(a.key),children:[i?e.jsx(ue,{size:12}):e.jsx(or,{size:12}),e.jsxs("span",{children:[k(a.label)," (",(a.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":a.key,title:`Ver os ${(a.domains||[]).length} sites dentro de ${k(a.label)}`,"aria-label":`Ver sites de ${k(a.label)}`,onClick:()=>h(q=>q===a.key?null:a.key),children:e.jsx(fe,{size:12})})]},a.key)})}),K&&(()=>{const a=K==="__SELECTED__",i=a?null:(D.categories||[]).find(X=>X.key===K),w=a?[...new Set((D.categories||[]).filter(X=>u.block_categories.includes(X.key)).flatMap(X=>X.domains||[]))].sort():(i==null?void 0:i.domains)||[],q=a?`Sites incluídos nas ${u.block_categories.length} categoria(s) selecionadas (${w.length})`:`${k((i==null?void 0:i.label)||"")} — ${w.length} sites incluídos`;return!a&&!i?null:e.jsxs(za,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:q}),e.jsxs("div",{className:"ip-actions",children:[o&&i&&e.jsxs(Ie,{type:"button",onClick:()=>j(i),children:[e.jsx(Ge,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(Ie,{type:"button",onClick:()=>h(null),children:"Fechar"})]})]}),e.jsx(cr,{children:w.map(X=>e.jsx(pr,{children:X},`prev-${X}`))})]})})()]}),e.jsxs(Be,{children:[e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:u.blocked_domains_text,onChange:a=>C(i=>({...i,blocked_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:u.allowed_domains_text,onChange:a=>C(i=>({...i,allowed_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(lr,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(ee,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(ir,{children:(D.suggested_apps||[]).map(a=>{const i=tr.has(a.exe.toLowerCase());return e.jsxs($a,{type:"button","data-app-chip":a.exe,$active:i,$tone:"app",onClick:()=>me(a.exe),children:[i?e.jsx(ue,{size:12}):e.jsx(be,{size:12}),e.jsx("span",{children:a.label})]},a.exe)})})]}),e.jsxs(Be,{children:[e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:u.blocked_apps_text,onChange:a=>C(i=>({...i,blocked_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:u.allowed_apps_text,onChange:a=>C(i=>({...i,allowed_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(lr,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(dr,{children:[e.jsx("input",{type:"checkbox",checked:u.enforce_browser_policies,onChange:a=>C(i=>({...i,enforce_browser_policies:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(dr,{children:[e.jsx("input",{type:"checkbox",checked:u.enforce_hosts_file,onChange:a=>C(i=>({...i,enforce_hosts_file:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(dr,{children:[e.jsx("input",{type:"checkbox",checked:u.enforce_process_guard,onChange:a=>C(i=>({...i,enforce_process_guard:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(J,{type:"button",disabled:u.busy,onClick:()=>C(null),children:"Cancelar"}),e.jsx(he,{type:"submit","data-policy-save-btn":"true",disabled:u.busy,children:u.busy?"Salvando…":u.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),F&&e.jsx(Xe,{style:{zIndex:980},onClick:()=>!F.busy&&b(null),children:e.jsxs(Je,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:F.mode==="EDIT"?`Editar categoria — ${k(F.label)}`:"Nova categoria de sites"}),e.jsx(J,{type:"button",onClick:()=>!F.busy&&b(null),children:e.jsx(ke,{size:14})})]}),e.jsxs("form",{onSubmit:He,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[F.error&&e.jsxs(Fe,{$type:"error",children:[e.jsx(qe,{size:15}),e.jsx("span",{children:F.error})]}),e.jsxs(Be,{children:[e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:F.label,onChange:a=>b(i=>({...i,label:a.target.value}))})]}),e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:F.description,onChange:a=>b(i=>({...i,description:a.target.value}))})]})]}),e.jsxs(ee,{children:[e.jsxs("label",{children:["Sites nesta categoria (",F.domains.length,") — clique no × para remover"]}),F.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(cr,{children:F.domains.map(a=>e.jsxs(pr,{children:[e.jsx("span",{children:a}),e.jsx("button",{type:"button","data-remove-cat-domain":a,"aria-label":`Remover ${a}`,onClick:()=>re(a),children:"×"})]},`ed-${a}`))})]}),e.jsxs(ee,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:F.addInput,onChange:a=>b(i=>({...i,addInput:a.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(Ie,{type:"button","data-cat-add-btn":"true",onClick:T,children:[e.jsx(be,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(J,{type:"button",disabled:F.busy,onClick:()=>b(null),children:"Cancelar"}),e.jsx(he,{type:"submit","data-category-save-btn":"true",disabled:F.busy,children:F.busy?"Salvando…":"Salvar categoria"})]})]})]})}),s&&e.jsx(Xe,{onClick:()=>!A&&_(null),children:e.jsxs(Je,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(J,{type:"button",onClick:()=>!A&&_(null),children:e.jsx(ke,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:k(s.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(J,{type:"button",disabled:!!A,onClick:()=>_(null),children:"Cancelar"}),e.jsx(he,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!A,onClick:We,children:"Excluir categoria"})]})]})}),E&&e.jsx(Xe,{onClick:()=>!V&&O(null),children:e.jsxs(Je,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(J,{type:"button",onClick:()=>!V&&O(null),children:e.jsx(ke,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:k(E.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(J,{type:"button",disabled:V,onClick:()=>O(null),children:"Cancelar"}),e.jsx(he,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:V,onClick:Ve,children:V?"Excluindo…":"Excluir política"})]})]})})]})}const Ta=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Fa=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ze=n.div`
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
`,ur=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,xr=n.div`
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
`,Nr=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Pr=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,le=n.div`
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
`,ve=n.label`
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
`,Ra=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,zr=n.button`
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
`,Ar=n.button`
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
`,mr=n.button`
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
`,Tr=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":r==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":r==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":r==="info"?"#334155":"#166534"};
`,Da=n.div`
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
`,Ba=n.ol`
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
`,Ia=n.div`
  width: 100%;
  overflow-x: auto;
`,Ma=n.table`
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
`,hr=n.span`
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
`;function Oa(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function La(r){if(r==null)return"Em andamento";const o=Math.max(0,Number(r));if(o<60)return`${o}s`;const $=Math.floor(o/60),x=o%60;return $<60?x>0?`${$}m ${x}s`:`${$}m`:`${Math.floor($/60)}h ${$%60}m`}function qa({token:r,currentUser:o,remoteSyncNonce:$=0}){const x=(o==null?void 0:o.role)==="ADMIN_N2",N=(o==null?void 0:o.role)==="DEMO",I=(o==null?void 0:o.role)==="ADMIN_N2"||(o==null?void 0:o.role)==="TECH_N1",[R,D]=p.useState(!0),[Y,f]=p.useState(!1),[M,ae]=p.useState(!1),[oe,H]=p.useState(null),[m,B]=p.useState(!1),[L,W]=p.useState(!1),[y,v]=p.useState({type:"",text:""}),[g,u]=p.useState(null),[C,K]=p.useState(null),[h,E]=p.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[O,V]=p.useState([]),[Q,F]=p.useState(!1),[b,s]=p.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0,recording_enabled:!0,recording_fps:8,recording_quality:55,recording_max_width:1280,recording_retention_days:30,recording_max_storage_mb:5120,recording_show_banner:!0,require_session_reason:!0}),_=p.useRef(!1),A=p.useRef(0),d=p.useCallback(l=>{_.current=!0,s(l)},[]),S=p.useCallback((l,{forceForm:j=!1}={})=>{if(l){if(j||!_.current){const T=l.config||{},re=Number(T.recording_fps||8);s({is_enabled:!!Number(T.is_enabled),server_host:T.server_host||"",relay_host:T.relay_host||T.server_host||"",public_key:T.public_key||"",client_download_url:T.client_download_url||"",client_sha256:T.client_sha256||"",auto_install_client:!!Number(T.auto_install_client),rotate_password_after_session:T.rotate_password_after_session!==void 0?!!Number(T.rotate_password_after_session):!0,recording_enabled:T.recording_enabled!==void 0?!!Number(T.recording_enabled):!0,recording_fps:[1,2,5,8].includes(re)?re:8,recording_quality:Number(T.recording_quality||55),recording_max_width:[960,1280,1920].includes(Number(T.recording_max_width))?Number(T.recording_max_width):1280,recording_retention_days:Number(T.recording_retention_days||30),recording_max_storage_mb:Number(T.recording_max_storage_mb||5120),recording_show_banner:T.recording_show_banner!==void 0?!!Number(T.recording_show_banner):!0,require_session_reason:T.require_session_reason!==void 0?!!Number(T.require_session_reason):!0}),j&&(_.current=!1)}l.summary&&E(l.summary),Array.isArray(l.recent_sessions)&&V(l.recent_sessions)}},[]),G=p.useCallback(async({forceForm:l=!1}={})=>{if(!r||N){D(!1);return}const j=++A.current;D(!0);try{const[T,re]=await Promise.all([z.getRemoteConfig(r),x?z.getRemoteRecordingStorage(r).catch(()=>null):Promise.resolve(null)]);if(j!==A.current)return;S(T,{forceForm:l}),re&&u(re)}catch(T){j===A.current&&v({type:"error",text:T.message})}finally{j===A.current&&D(!1)}},[r,x,S]);p.useEffect(()=>{G()},[G,$]);async function Z(l){if(l.preventDefault(),!x)return;const j=++A.current;f(!0),v({type:"",text:""});try{const T=await z.updateRemoteConfig(r,{is_enabled:b.is_enabled,server_host:b.server_host.trim(),relay_host:(b.relay_host||b.server_host).trim(),public_key:b.public_key.trim(),client_download_url:b.client_download_url.trim(),client_sha256:b.client_sha256.trim(),auto_install_client:b.auto_install_client,rotate_password_after_session:b.rotate_password_after_session,recording_enabled:b.recording_enabled,recording_fps:Number(b.recording_fps||8),recording_quality:Number(b.recording_quality||55),recording_max_width:Number(b.recording_max_width||1280),recording_retention_days:Number(b.recording_retention_days||30),recording_max_storage_mb:Number(b.recording_max_storage_mb||5120),recording_show_banner:b.recording_show_banner,require_session_reason:b.require_session_reason,default_access_mode:"UNATTENDED"});j>=A.current&&(S(T,{forceForm:!0}),x&&z.getRemoteRecordingStorage(r).then(u).catch(()=>{})),v({type:"ok",text:b.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(T){v({type:"error",text:T.message})}finally{f(!1)}}async function se(){if(!(!x||Q)){F(!0),v({type:"",text:""});try{const l=await z.recompressRemoteRecordings(r,{limit:15});v({type:"ok",text:`Compactação MP4 H.264 iniciada em segundo plano para ${(l==null?void 0:l.pending_frames_count)||0} gravação(ões) (${Number((l==null?void 0:l.pending_frames_mb)||0).toFixed(1)} MB em quadros brutos). O espaço será liberado automaticamente ao concluir.`}),setTimeout(()=>{x&&z.getRemoteRecordingStorage(r).then(u).catch(()=>{})},4e3)}catch(l){v({type:"error",text:l.message})}finally{F(!1)}}}async function ye(){if(I){ae(!0),v({type:"",text:""});try{await z.downloadTechnicianSetupScript(r),v({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(l){v({type:"error",text:l.message})}finally{ae(!1)}}}async function Ne(l){if(!(!I||!l)){H(l);try{await z.endRemoteSession(r,l),await G(),v({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(j){v({type:"error",text:j.message})}finally{H(null)}}}const xe=!!(b.server_host.trim()&&b.public_key.trim()),ie="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return N?null:e.jsxs(Ta,{"data-remote-settings-section":"true",children:[e.jsxs(Fa,{children:[e.jsxs(Ze,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[h.ready_machines," / ",h.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(Ze,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:h.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(Ze,{$tone:h.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:h.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(Ze,{$tone:h.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[h.pending_machines," / ",h.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),y.text&&e.jsx(Tr,{$type:y.type,role:"status","data-remote-feedback":y.type,children:y.text}),e.jsxs(ur,{children:[e.jsxs(xr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Yr,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[x&&e.jsxs(Ar,{type:"button",onClick:()=>B(l=>!l),children:[e.jsx(sa,{size:13}),e.jsx("span",{children:m?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs(Ar,{type:"button",onClick:()=>G({forceForm:!0}),disabled:R,children:[e.jsx(Ur,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(Nr,{children:[!x&&e.jsx(Tr,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),x&&m&&e.jsxs(Da,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(mr,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var l;(l=navigator.clipboard)==null||l.writeText(ie).catch(()=>{}),W(!0),setTimeout(()=>W(!1),1600)},children:[L?e.jsx(ue,{size:12}):e.jsx(Qr,{size:12}),e.jsx("span",{children:L?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:ie})]}),e.jsxs("form",{onSubmit:Z,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(ve,{$checked:b.is_enabled,$disabled:!x,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:b.is_enabled,disabled:!x,onChange:l=>d(j=>({...j,is_enabled:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(Pr,{children:[e.jsxs(le,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!x,value:b.server_host,onChange:l=>d(j=>({...j,server_host:l.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(le,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!x,value:b.relay_host,onChange:l=>d(j=>({...j,relay_host:l.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(le,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!x,value:b.public_key,onChange:l=>d(j=>({...j,public_key:l.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(le,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!x,value:b.client_download_url,onChange:l=>d(j=>({...j,client_download_url:l.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(le,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!x,value:b.client_sha256,onChange:l=>d(j=>({...j,client_sha256:l.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(ve,{$checked:b.rotate_password_after_session,$disabled:!x,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:b.rotate_password_after_session,disabled:!x,onChange:l=>d(j=>({...j,rotate_password_after_session:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(ve,{$checked:b.auto_install_client,$disabled:!x,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:b.auto_install_client,disabled:!x,onChange:l=>d(j=>({...j,auto_install_client:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),e.jsxs("div",{"data-remote-recording-config":"true",style:{border:"1px solid rgba(15, 118, 110, 0.24)",background:"rgba(15, 118, 110, 0.03)",borderRadius:10,padding:"14px 16px",display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 320px",minWidth:0},children:[e.jsxs("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"#0F172A",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Ce,{size:15}),e.jsx("span",{children:"Gravação Auditável de Sessões (PAM / LGPD)"})]}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#5B655F",marginTop:2},children:"Vídeo MP4 H.264 fluido com cursor real + linha do tempo de janelas (zero keylogger), cifrado em AES-256-GCM na VPS com selo SHA-256."})]}),x&&g&&e.jsxs("div",{"data-remote-recording-storage":"true",style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,minWidth:190},children:[e.jsxs("div",{style:{fontSize:"0.71rem",fontWeight:700,color:"#0F766E",fontFamily:"monospace"},children:[g.used_mb.toFixed(1)," MB / ",(g.quota_mb/1024).toFixed(1)," GB (",g.usage_pct,"%)"]}),e.jsx("div",{style:{width:190,height:6,borderRadius:999,background:"#E2E8F0",overflow:"hidden"},children:e.jsx("div",{style:{width:`${Math.min(100,Math.max(0,Number(g.usage_pct||0)))}%`,height:"100%",background:g.usage_pct>85?"#DC2626":"#0F766E",transition:"width 0.3s ease"}})}),e.jsxs("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:[g.active_recordings_count," gravação(ões) ativa(s) · retenção ",g.retention_days,"d",g.ffmpeg_available?` · FFmpeg${g.ffmpeg_version?` v${g.ffmpeg_version}`:""} ativo`:" · FFmpeg ausente"]}),Number(g.uncompacted_frames_count||0)>0&&g.ffmpeg_available&&e.jsx("button",{type:"button","data-remote-recompress-btn":"true",disabled:Q,onClick:se,style:{marginTop:2,height:24,padding:"0 9px",borderRadius:6,border:"1px solid rgba(15, 118, 110, 0.35)",background:"#FFFFFF",color:"#0F766E",fontSize:"0.68rem",fontWeight:700,cursor:Q?"wait":"pointer"},children:Q?"Iniciando compactação...":`Compactar ${g.uncompacted_frames_count} para MP4 (${Number(g.uncompacted_frames_mb||0).toFixed(1)} MB)`}),Number(g.transcode_queue_size||0)>0&&e.jsxs("div",{style:{fontSize:"0.66rem",color:"#0F766E",fontWeight:600},children:["Compactando ",g.transcode_queue_size," vídeo(s) em MP4..."]})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(ve,{$checked:b.recording_enabled,$disabled:!x,children:[e.jsx("input",{id:"remote-recording-enabled-toggle",type:"checkbox",checked:b.recording_enabled,disabled:!x,onChange:l=>d(j=>({...j,recording_enabled:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Gravar tela automaticamente ao acessar"}),e.jsx("span",{className:"tg-desc",children:"Inicia gravação fluida criptografada assim que qualquer sessão remota abre (agentes v2.14.0+ em MP4 H.264)."})]})]}),e.jsxs(ve,{$checked:b.recording_show_banner,$disabled:!x||!b.recording_enabled,children:[e.jsx("input",{id:"remote-recording-banner-toggle",type:"checkbox",checked:b.recording_show_banner,disabled:!x||!b.recording_enabled,onChange:l=>d(j=>({...j,recording_show_banner:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exibir banner de transparência LGPD na estação"}),e.jsx("span",{className:"tg-desc",children:"Aviso discreto no topo da tela informando ao usuário que o suporte está gravado para auditoria."})]})]}),e.jsxs(ve,{$checked:b.require_session_reason,$disabled:!x,children:[e.jsx("input",{id:"remote-require-reason-toggle","data-remote-require-reason-toggle":"true",type:"checkbox",checked:b.require_session_reason,disabled:!x,onChange:l=>d(j=>({...j,require_session_reason:l.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exigir motivo / nº do chamado antes de conectar"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): impede abrir acesso remoto sem justificativa mínima de 5 caracteres."})]})]})]}),e.jsxs(Pr,{children:[e.jsxs(le,{children:[e.jsx("label",{htmlFor:"remote-recording-fps",children:"Fluidez da gravação (MP4 H.264)"}),e.jsxs("select",{id:"remote-recording-fps",disabled:!x||!b.recording_enabled,value:b.recording_fps,onChange:l=>d(j=>({...j,recording_fps:Number(l.target.value)})),children:[e.jsx("option",{value:8,children:"8 FPS (Ultra-fluido — padrão, ~5 MB / 10 min em MP4)"}),e.jsx("option",{value:5,children:"5 FPS (Fluido econômico — ~3 MB / 10 min em MP4)"}),e.jsx("option",{value:2,children:"2 FPS (Ultra-econômico — ~1,5 MB / 10 min em MP4)"}),Number(b.recording_fps)===1&&e.jsx("option",{value:1,children:"1 FPS (Legado econômico)"})]})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"remote-recording-width",children:"Resolução máxima"}),e.jsxs("select",{id:"remote-recording-width",disabled:!x||!b.recording_enabled,value:b.recording_max_width,onChange:l=>d(j=>({...j,recording_max_width:Number(l.target.value)})),children:[e.jsx("option",{value:960,children:"960px (Ultra-econômico)"}),e.jsx("option",{value:1280,children:"1280px HD (Recomendado)"}),e.jsx("option",{value:1920,children:"1920px Full HD"})]})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"remote-recording-retention",children:"Retenção automática na VPS"}),e.jsxs("select",{id:"remote-recording-retention",disabled:!x,value:b.recording_retention_days,onChange:l=>d(j=>({...j,recording_retention_days:Number(l.target.value)})),children:[e.jsx("option",{value:7,children:"7 dias"}),e.jsx("option",{value:15,children:"15 dias"}),e.jsx("option",{value:30,children:"30 dias (Padrão econômico)"}),e.jsx("option",{value:60,children:"60 dias"}),e.jsx("option",{value:90,children:"90 dias"}),e.jsx("option",{value:180,children:"180 dias (Auditoria estendida)"}),e.jsx("option",{value:365,children:"365 dias"})]})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"remote-recording-quota",children:"Limite máximo de disco (expurgo FIFO)"}),e.jsxs("select",{id:"remote-recording-quota",disabled:!x,value:b.recording_max_storage_mb,onChange:l=>d(j=>({...j,recording_max_storage_mb:Number(l.target.value)})),children:[e.jsx("option",{value:1024,children:"1 GB"}),e.jsx("option",{value:2048,children:"2 GB"}),e.jsx("option",{value:5120,children:"5 GB (Padrão VPS)"}),e.jsx("option",{value:10240,children:"10 GB"}),e.jsx("option",{value:20480,children:"20 GB"}),e.jsx("option",{value:51200,children:"50 GB"})]})]})]})]}),x&&e.jsxs(Ra,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Ce,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(zr,{type:"submit",disabled:Y,"data-remote-save-btn":"true",children:Y?"Salvando...":"Salvar configuração"})]})]})]})]}),I&&e.jsxs(ur,{"data-remote-tech-setup-card":"true",children:[e.jsxs(xr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(zr,{type:"button",disabled:!xe||M,onClick:ye,"data-remote-download-script-btn":"true",title:xe?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(Xr,{size:14}),e.jsx("span",{children:M?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(Nr,{children:e.jsxs(Ba,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(ur,{"data-remote-sessions-card":"true",children:[e.jsxs(xr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(wr,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[O.length," registro(s) recente(s)"]})]}),e.jsx(Ia,{children:e.jsxs(Ma,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),x&&e.jsx("th",{children:"Gravação"}),I&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:O.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6+(x?1:0)+(I?1:0),style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):O.map(l=>{const j=l.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:k(l.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[k(l.unit_name||""),l.sector_name?` · ${k(l.sector_name)}`:""]})]}),e.jsx("td",{children:k(l.user_name||"Operador")}),e.jsx("td",{children:l.reason?k(l.reason):"—"}),e.jsx("td",{className:"mono",children:Oa(l.started_at)}),e.jsx("td",{className:"mono",children:La(l.duration_seconds)}),e.jsx("td",{children:e.jsx(hr,{$bg:j?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:j?"#1D4ED8":"#1F513B",children:j?"Ativa":"Encerrada"})}),x&&e.jsx("td",{children:l.has_recording?e.jsxs(mr,{type:"button","data-settings-watch-recording":l.session_uuid,onClick:()=>K(l.session_uuid),title:l.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado (AES-256-GCM)":`Assistir gravação criptografada (${l.recording_frame_count||0} quadros)`,children:[e.jsx(Jr,{size:11}),e.jsx("span",{children:l.recording_media_format==="MP4"?"Assistir (MP4)":`Assistir (${l.recording_frame_count||0}q)`})]}):l.recording_status==="RECORDING"?e.jsx(hr,{$bg:"rgba(220, 38, 38, 0.10)",$color:"#B91C1C",children:"● Gravando"}):l.recording_status==="EXPIRED_PURGED"?e.jsx(hr,{$bg:"rgba(100, 116, 139, 0.12)",$color:"#475569",children:"Expurgada"}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})}),I&&e.jsx("td",{children:j?e.jsxs(mr,{type:"button",$danger:!0,disabled:oe===l.session_uuid,onClick:()=>Ne(l.session_uuid),children:[e.jsx(Ee,{size:12}),e.jsx("span",{children:oe===l.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},l.session_uuid||l.id)})})]})})]}),x&&C&&e.jsx(ca,{token:r,sessionUuid:C,onClose:()=>K(null)})]})}const Ga=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ha=n.div`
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
`,gr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,br=n.div`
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
`,fr=n.button`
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
`,Wa=n.button`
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
`,er=n.button`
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
`,Ka=n.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Fr=n.table`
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
`,yr=n.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$tone:r})=>r==="ok"?"rgba(31, 122, 84, 0.12)":r==="warn"?"rgba(217, 119, 6, 0.13)":r==="info"?"rgba(29, 78, 216, 0.11)":"rgba(100, 116, 139, 0.13)"};
  color: ${({$tone:r})=>r==="ok"?"#166534":r==="warn"?"#92400E":r==="info"?"#1E40AF":"#475569"};
`,Rr=n.form`
  padding: 16px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Dr=n.div`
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
`,ea=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}],_r={GLOBAL:"Global",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},Va={SCHEDULED_SHUTDOWN:{label:"Desligamento executado",tone:"ok"},USER_DEFERRED:{label:"Adiado pelo usuário",tone:"warn"},CANCELLED_ACTIVE_SESSION:{label:"Cancelado (em uso)",tone:"info"},SKIPPED_PROTECTED:{label:"Poupado (protegido)",tone:"muted"}},Ir={id:null,name:"",scope_type:"GLOBAL",scope_id:"",schedule_mode:"WEEKLY",shutdown_time:"18:30",days_of_week:[1,2,3,4,5],one_time_date:"",action_type:"SHUTDOWN",warning_minutes:5,allow_user_defer:!0,defer_minutes:60,max_defers_per_day:2,respect_unit_24h:!0,is_enabled:!0};function Ua(r,o=""){const $=String(r||"").replace(/[^\d:]/g,""),x=$.replace(/:/g,"").slice(0,4);return x.length>=3?`${x.slice(0,2)}:${x.slice(2)}`:x.length===2&&$.endsWith(":")&&$.length>=String(o).length?`${x}:`:x}function Mr(r){const o=String(r||"").replace(/\D/g,"").slice(0,4);return o.length===4?`${o.slice(0,2)}:${o.slice(2)}`:o.length===3?`0${o[0]}:${o.slice(1)}`:String(r||"").trim()}function ra(r){if(Array.isArray(r)){const x=[...new Set(r.map(Number).filter(N=>N>=1&&N<=7))].sort((N,I)=>N-I);return x.length>0?x:[1,2,3,4,5]}const o=String(r||"").trim();if(!o)return[1,2,3,4,5];const $=[...new Set(o.split(",").map(x=>Number(x.trim())).filter(x=>x>=1&&x<=7))].sort((x,N)=>x-N);return $.length>0?$:[1,2,3,4,5]}function Ya(r){const o=ra(r);return o.join(",")==="1,2,3,4,5"?"Seg–Sex":o.join(",")==="1,2,3,4,5,6,7"?"Todos os dias":o.map($=>{var x;return((x=ea.find(N=>N.id===$))==null?void 0:x.label)||String($)}).join(", ")}function Qa(r){return r.scope_type==="MACHINE"?r.machine_hostname||`Estação #${r.machine_id}`:r.scope_type==="SECTOR"?r.sector_name||`Setor #${r.sector_id}`:r.scope_type==="UNIT"?r.unit_name||`Unidade #${r.unit_id}`:"Toda a rede"}function Xa(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?String(r):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Ja({token:r,currentUser:o,units:$=[],allMachines:x=[],powerSyncNonce:N=0}){const I=(o==null?void 0:o.role)==="ADMIN_N2",[R,D]=p.useState([]),[Y,f]=p.useState([]),[M,ae]=p.useState(!0),[oe,H]=p.useState(!1),[m,B]=p.useState(Ir),[L,W]=p.useState(!1),[y,v]=p.useState(null),[g,u]=p.useState({scope_type:"UNIT",scope_id:"",delay_seconds:60,skip_active_users:!0,respect_unit_24h:!0,reason:"",confirmOpen:!1,busy:!1}),C=p.useMemo(()=>{const s=new Map;for(const _ of x)_.sector_id&&!s.has(Number(_.sector_id))&&s.set(Number(_.sector_id),{id:Number(_.sector_id),name:k(_.sector_name||`Setor #${_.sector_id}`),unitName:k(_.unit_name||"")});return[...s.values()].sort((_,A)=>ta(_.name,A.name))},[x]),K=p.useCallback(async()=>{if(r)try{const s=await z.getPowerSchedules(r);D(Array.isArray(s.schedules)?s.schedules:[]),f(Array.isArray(s.recent_events)?s.recent_events:[])}catch(s){v({err:!0,text:s.message||"Falha ao carregar agendas de desligamento."})}finally{ae(!1)}},[r]);p.useEffect(()=>{K()},[K,N]);function h(){v(null),B({...Ir}),H(!0)}function E(s){v(null);const _=s.scope_type==="UNIT"?s.unit_id:s.scope_type==="SECTOR"?s.sector_id:s.scope_type==="MACHINE"?s.machine_id:"",A=!!s.one_time_date;B({id:s.id,name:s.name||"",scope_type:s.scope_type||"GLOBAL",scope_id:_?String(_):"",schedule_mode:A?"ONE_TIME":"WEEKLY",shutdown_time:s.shutdown_time||"18:30",days_of_week:ra(s.days_of_week),one_time_date:s.one_time_date||"",action_type:s.action_type||"SHUTDOWN",warning_minutes:Number(s.warning_minutes??5),allow_user_defer:!!s.allow_user_defer,defer_minutes:Number(s.defer_minutes??60),max_defers_per_day:Number(s.max_defers_per_day??2),respect_unit_24h:!!s.respect_unit_24h,is_enabled:!!s.is_enabled}),H(!0)}function O(s){B(_=>{const d=_.days_of_week.includes(s)?_.days_of_week.filter(S=>S!==s):[..._.days_of_week,s].sort((S,G)=>S-G);return{..._,days_of_week:d.length>0?d:_.days_of_week}})}async function V(s){if(s.preventDefault(),!I||L)return;const _=Mr(m.shutdown_time);if(!/^([01]\d|2[0-3]):([0-5]\d)$/.test(_)){v({err:!0,text:"Horário inválido. Informe no formato 24 horas entre 00:00 e 23:59 (ex.: 11:20 ou 18:30)."});return}W(!0),v(null);try{const A=m.scope_id?Number(m.scope_id):null,d={name:m.name.trim(),scope_type:m.scope_type,unit_id:m.scope_type==="UNIT"?A:null,sector_id:m.scope_type==="SECTOR"?A:null,machine_id:m.scope_type==="MACHINE"?A:null,shutdown_time:_,days_of_week:m.days_of_week,one_time_date:m.schedule_mode==="ONE_TIME"&&m.one_time_date?m.one_time_date:null,action_type:m.action_type,warning_minutes:Number(m.warning_minutes),allow_user_defer:!!m.allow_user_defer,defer_minutes:Number(m.defer_minutes),max_defers_per_day:Number(m.max_defers_per_day),respect_unit_24h:!!m.respect_unit_24h,is_enabled:!!m.is_enabled};m.id?(await z.updatePowerShutdownSchedule(r,m.id,d),v({err:!1,text:"Agenda de desligamento atualizada e sincronizada com os agentes."})):(await z.createPowerShutdownSchedule(r,d),v({err:!1,text:"Agenda de desligamento criada. Agentes v2.12+ sincronizam automaticamente."})),H(!1),await K()}catch(A){v({err:!0,text:A.message||"Não foi possível salvar a agenda."})}finally{W(!1)}}async function Q(s){if(I){v(null);try{await z.updatePowerShutdownSchedule(r,s.id,{is_enabled:!s.is_enabled}),await K()}catch(_){v({err:!0,text:_.message||"Falha ao alternar status da agenda."})}}}async function F(s){if(I){v(null);try{await z.deletePowerShutdownSchedule(r,s.id),v({err:!1,text:`Agenda "${s.name}" removida com sucesso.`}),await K()}catch(_){v({err:!0,text:_.message||"Falha ao excluir agenda."})}}}async function b(s){var _,A,d,S;if(s.preventDefault(),!(!I||g.busy)){if(v(null),String(g.reason||"").trim().length<3){v({err:!0,text:"Informe um motivo com ao menos 3 caracteres para o desligamento em lote."});return}if(!g.confirmOpen){u(G=>({...G,confirmOpen:!0}));return}u(G=>({...G,busy:!0}));try{const G=g.scope_id?Number(g.scope_id):null,Z=await z.bulkShutdownPower(r,{scope_type:g.scope_type,unit_id:g.scope_type==="UNIT"?G:null,sector_id:g.scope_type==="SECTOR"?G:null,delay_seconds:Number(g.delay_seconds||60),skip_active_users:!!g.skip_active_users,respect_unit_24h:!!g.respect_unit_24h,reason:g.reason.trim()});v({err:!1,text:`Desligamento em lote enviado para ${Z.dispatched_count} estação(ões) online. Poupadas: ${Z.skipped_count} (offline: ${((_=Z.skipped_reasons)==null?void 0:_.offline)||0}, servidor: ${((A=Z.skipped_reasons)==null?void 0:A.server_protected)||0}, 24h: ${((d=Z.skipped_reasons)==null?void 0:d.unit_24h)||0}, em uso: ${((S=Z.skipped_reasons)==null?void 0:S.active_user)||0}).`}),u(se=>({...se,busy:!1,confirmOpen:!1,reason:""}))}catch(G){v({err:!0,text:G.message||"Falha ao executar desligamento em lote."}),u(Z=>({...Z,busy:!1,confirmOpen:!1}))}}}return e.jsxs(Ga,{"data-power-schedules-section":"true",children:[e.jsxs(Ha,{children:[e.jsx(Ce,{size:18,style:{flexShrink:0,marginTop:1}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Proteção automática ativa:"})," unidades marcadas como ",e.jsx("strong",{children:"24 horas (UPA/Hospital)"})," ","e equipamentos com chassi ",e.jsx("strong",{children:"Servidor"})," nunca são desligados automaticamente. Antes de executar, o agente exibe um ",e.jsx("strong",{children:"aviso com contagem regressiva"})," na tela e permite ao profissional clicar em"," ",e.jsx("strong",{children:"“Adiar”"})," caso ainda esteja em atendimento. Precedência:"," ",e.jsx("strong",{children:"Estação > Setor > Unidade > Global"}),"."]})]}),y&&e.jsx(Ka,{$err:y.err,children:y.text}),e.jsxs(gr,{children:[e.jsxs(br,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Zr,{size:16})," Agendas de Desligamento Automático"]}),e.jsx("p",{children:"Programe horários fora do expediente para desligar ou hibernar estações automaticamente e reduzir a conta de luz."})]}),I&&e.jsxs(fr,{type:"button",onClick:h,"data-power-new-btn":"true",children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Nova agenda"})]})]}),oe&&I&&e.jsxs(Rr,{onSubmit:V,"data-power-schedule-form":"true",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("strong",{style:{fontSize:"0.84rem"},children:m.id?"Editar agenda de desligamento":"Criar nova agenda de desligamento"}),e.jsx(er,{type:"button",onClick:()=>H(!1),title:"Fechar formulário",children:e.jsx(ke,{size:13})})]}),e.jsxs(Dr,{children:[e.jsxs("label",{className:"span2",children:["Nome da agenda",e.jsx("input",{type:"text",required:!0,"data-power-input":"name",placeholder:"Ex.: Desligamento Noturno USFs (18:30)",value:m.name,onChange:s=>B({...m,name:s.target.value})})]}),e.jsxs("label",{children:["Horário local (formato 24h)",e.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center"},children:[e.jsx("input",{type:"text",inputMode:"numeric",maxLength:5,required:!0,"data-power-input":"time",placeholder:"18:30",title:"Informe no formato 24 horas (ex.: 11:20 para manhã, 18:30 para noite)",value:m.shutdown_time,onChange:s=>B(_=>({..._,shutdown_time:Ua(s.target.value,_.shutdown_time)})),onBlur:s=>B(_=>({..._,shutdown_time:Mr(s.target.value)})),style:{width:"100%",paddingRight:42,fontVariantNumeric:"tabular-nums"}}),e.jsx("span",{style:{position:"absolute",right:8,fontSize:"0.66rem",fontWeight:700,color:"#64748B",background:"#F1F5F2",borderRadius:4,padding:"2px 5px",pointerEvents:"none"},children:"24h"})]})]}),e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-power-input":"scope_type",value:m.scope_type,onChange:s=>B({...m,scope_type:s.target.value,scope_id:""}),children:[e.jsx("option",{value:"GLOBAL",children:"Global (toda a rede)"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"MACHINE",children:"Estação específica"})]})]}),m.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",_r[m.scope_type],")",e.jsxs("select",{required:!0,"data-power-input":"scope_id",value:m.scope_id,onChange:s=>B({...m,scope_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Selecione..."}),m.scope_type==="UNIT"&&$e($,s=>s.name).map(s=>e.jsxs("option",{value:s.id,children:[k(s.name)," (",k(s.neighborhood||"Ipojuca"),")"]},s.id)),m.scope_type==="SECTOR"&&C.map(s=>e.jsxs("option",{value:s.id,children:[s.name," — ",s.unitName]},s.id)),m.scope_type==="MACHINE"&&$e(x.filter(s=>Number(s.is_revoked||0)!==1),s=>s.hostname).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",k(s.unit_name||""),")"]},s.id))]})]}),e.jsxs("label",{children:["Ação no Windows",e.jsxs("select",{value:m.action_type,onChange:s=>B({...m,action_type:s.target.value}),children:[e.jsx("option",{value:"SHUTDOWN",children:"Desligar (economia total)"}),e.jsx("option",{value:"HIBERNATE",children:"Hibernar (preserva abas)"})]})]}),e.jsxs("label",{children:["Aviso prévio na tela (min)",e.jsx("input",{type:"number",min:1,max:30,value:m.warning_minutes,onChange:s=>B({...m,warning_minutes:Number(s.target.value)})})]}),e.jsxs("label",{children:["Adiamento (min) / Máx. por dia",e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("input",{type:"number",min:15,max:180,disabled:!m.allow_user_defer,value:m.defer_minutes,onChange:s=>B({...m,defer_minutes:Number(s.target.value)}),style:{width:"55%"}}),e.jsx("input",{type:"number",min:0,max:5,disabled:!m.allow_user_defer,value:m.max_defers_per_day,onChange:s=>B({...m,max_defers_per_day:Number(s.target.value)}),style:{width:"45%"}})]})]}),e.jsxs("label",{className:"full",children:["Frequência da programação",e.jsxs(Br,{style:{marginBottom:8},children:[e.jsx("button",{type:"button","data-power-mode":"WEEKLY",className:m.schedule_mode==="WEEKLY"?"active":"",onClick:()=>B({...m,schedule_mode:"WEEKLY",one_time_date:""}),children:"Semanal (recorrente)"}),e.jsx("button",{type:"button","data-power-mode":"ONE_TIME",className:m.schedule_mode==="ONE_TIME"?"active":"",onClick:()=>B({...m,schedule_mode:"ONE_TIME",one_time_date:m.one_time_date||new Date().toISOString().slice(0,10)}),children:"Data única (pontual)"})]}),m.schedule_mode==="ONE_TIME"?e.jsx("input",{type:"date",required:!0,"data-power-input":"one_time_date",min:new Date().toISOString().slice(0,10),value:m.one_time_date,onChange:s=>B({...m,one_time_date:s.target.value}),style:{maxWidth:220}}):e.jsx(Br,{children:ea.map(s=>e.jsx("button",{type:"button",className:m.days_of_week.includes(s.id)?"active":"",onClick:()=>O(s.id),children:s.label},s.id))})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:m.allow_user_defer,onChange:s=>B({...m,allow_user_defer:s.target.checked})}),"Permitir que o profissional clique em “Adiar” na bandeja se estiver em atendimento"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:m.respect_unit_24h,onChange:s=>B({...m,respect_unit_24h:s.target.checked})}),"Poupar automaticamente unidades 24h (UPA / Hospital / Maternidade)"]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:e.jsxs(fr,{type:"submit",disabled:L,"data-power-save-btn":"true",children:[e.jsx(ue,{size:14}),e.jsx("span",{children:L?"Salvando...":m.id?"Salvar alterações":"Criar agenda"})]})})]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Fr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Horário & Dias"}),e.jsx("th",{children:"Aviso & Adiamento"}),e.jsx("th",{style:{textAlign:"right"},children:"PCs Alvo"}),e.jsx("th",{children:"Status"}),I&&e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:M?e.jsx("tr",{children:e.jsx("td",{colSpan:I?7:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Carregando agendas de desligamento..."})}):R.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:I?7:6,style:{textAlign:"center",padding:20,color:"#64748B"},children:["Nenhuma agenda de desligamento cadastrada. ",I?"Clique em “Nova agenda” para programar o desligamento fora do expediente.":""]})}):R.map(s=>e.jsxs("tr",{"data-power-schedule-row":s.id,children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:k(s.name)}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.action_type==="HIBERNATE"?"Hibernar":"Desligar",s.respect_unit_24h?" · Poupa 24h/UPA":""]})]}),e.jsxs("td",{children:[e.jsx(yr,{$tone:"info",children:_r[s.scope_type]||s.scope_type}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#475569",marginTop:2},children:k(Qa(s))})]}),e.jsxs("td",{children:[e.jsx("span",{className:"mono",style:{fontWeight:700,fontSize:"0.84rem"},children:s.shutdown_time}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B"},children:s.one_time_date?`Pontual · ${s.one_time_date.split("-").reverse().join("/")}`:Ya(s.days_of_week)})]}),e.jsxs("td",{style:{fontSize:"0.73rem",color:"#475569"},children:["Aviso ",s.warning_minutes," min",e.jsx("div",{children:s.allow_user_defer?`Adiar ${s.defer_minutes} min (até ${s.max_defers_per_day}×/dia)`:"Sem adiamento"})]}),e.jsx("td",{className:"mono",style:{textAlign:"right",fontWeight:700},children:Number(s.affected_machines_count||0)}),e.jsx("td",{children:e.jsx(yr,{$tone:s.is_enabled?"ok":"muted",children:s.is_enabled?"Ativa":"Pausada"})}),I&&e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:5},children:[e.jsx(er,{type:"button","data-power-toggle":s.id,title:s.is_enabled?"Pausar agenda":"Reativar agenda",onClick:()=>Q(s),children:s.is_enabled?e.jsx(ia,{size:12}):e.jsx(Jr,{size:12})}),e.jsx(er,{type:"button",title:"Editar agenda",onClick:()=>E(s),children:e.jsx(Ge,{size:12})}),e.jsx(er,{type:"button",$danger:!0,title:"Excluir agenda",onClick:()=>F(s),children:e.jsx(ar,{size:12})})]})})]},s.id))})]})})]}),I&&e.jsxs(gr,{"data-power-bulk-card":"true",children:[e.jsx(br,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Ee,{size:16})," Desligamento Imediato em Lote (Ação Pontual · Admin N2)"]}),e.jsx("p",{children:"Desliga agora todas as estações online do escopo escolhido com contagem regressiva na tela, pulando automaticamente Servidores e unidades 24h."})]})}),e.jsxs(Rr,{onSubmit:b,style:{borderBottom:"none"},children:[e.jsxs(Dr,{children:[e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-bulk-power-input":"scope_type",value:g.scope_type,onChange:s=>u({...g,scope_type:s.target.value,scope_id:"",confirmOpen:!1}),children:[e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"GLOBAL",children:"Toda a rede (exceto 24h/Servidores)"})]})]}),g.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",_r[g.scope_type],")",e.jsxs("select",{required:!0,"data-bulk-power-input":"scope_id",value:g.scope_id,onChange:s=>u({...g,scope_id:s.target.value,confirmOpen:!1}),children:[e.jsx("option",{value:"",children:"Selecione..."}),g.scope_type==="UNIT"&&$e($,s=>s.name).map(s=>e.jsxs("option",{value:s.id,children:[k(s.name)," (",k(s.neighborhood||"Ipojuca"),")"]},s.id)),g.scope_type==="SECTOR"&&C.map(s=>e.jsxs("option",{value:s.id,children:[s.name," — ",s.unitName]},s.id))]})]}),e.jsxs("label",{children:["Contagem na tela",e.jsxs("select",{value:g.delay_seconds,onChange:s=>u({...g,delay_seconds:Number(s.target.value),confirmOpen:!1}),children:[e.jsx("option",{value:30,children:"30 segundos"}),e.jsx("option",{value:60,children:"60 segundos"}),e.jsx("option",{value:120,children:"120 segundos"})]})]}),e.jsxs("label",{className:"span2",children:["Motivo do desligamento (obrigatório · Auditoria)",e.jsx("input",{type:"text",required:!0,"data-bulk-power-input":"reason",placeholder:"Ex.: Manutenção elétrica programada na unidade...",value:g.reason,onChange:s=>u({...g,reason:s.target.value,confirmOpen:!1})})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:g.skip_active_users,onChange:s=>u({...g,skip_active_users:s.target.checked,confirmOpen:!1})}),"Poupar estações com usuário usando o computador agora (recomendado)"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:g.respect_unit_24h,onChange:s=>u({...g,respect_unit_24h:s.target.checked,confirmOpen:!1})}),"Poupar unidades 24h (UPA / Hospital / Maternidade) e Servidores"]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[e.jsxs("span",{style:{fontSize:"0.74rem",color:g.confirmOpen?"#991B1B":"#526056",display:"inline-flex",alignItems:"center",gap:6,fontWeight:g.confirmOpen?700:500},children:[e.jsx(qe,{size:14}),g.confirmOpen?"Clique novamente em Confirmar desligamento em lote para enviar a ordem agora.":"Servidores nunca são incluídos no desligamento em lote."]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[g.confirmOpen&&e.jsx(Wa,{type:"button",onClick:()=>u(s=>({...s,confirmOpen:!1})),children:"Cancelar"}),e.jsxs(fr,{type:"submit",disabled:g.busy,"data-bulk-power-submit":"true",style:g.confirmOpen?{background:"#C81E1E",borderColor:"#C81E1E"}:void 0,children:[e.jsx(Ee,{size:14}),e.jsx("span",{children:g.busy?"Enviando...":g.confirmOpen?"Confirmar desligamento em lote":"Desligar estações online"})]})]})]})]})]}),e.jsxs(gr,{children:[e.jsx(br,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(wr,{size:16})," Histórico de Desligamentos & Adiamentos"]}),e.jsx("p",{children:"Registro auditável das execuções automáticas e adiamentos solicitados pelos usuários nas unidades."})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Fr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Usuário / Detalhes"})]})}),e.jsx("tbody",{children:Y.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Nenhum desligamento automático ou adiamento registrado até o momento."})}):Y.slice(0,30).map(s=>{const _=Va[s.event_type]||{label:s.event_type,tone:"muted"};return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",style:{whiteSpace:"nowrap",fontSize:"0.73rem"},children:Xa(s.occurred_at||s.created_at)}),e.jsx("td",{style:{fontWeight:700},children:s.machine_hostname||s.hostname||`PC #${s.machine_id}`}),e.jsx("td",{style:{color:"#64748B"},children:k(s.unit_name||"—")}),e.jsx("td",{children:e.jsx(yr,{$tone:_.tone,children:_.label})}),e.jsx("td",{children:k(s.schedule_name||"—")}),e.jsx("td",{style:{color:"#475569",fontSize:"0.73rem"},children:[s.user_name?`Usuário: ${s.user_name}`:null,s.details].filter(Boolean).join(" · ")||"—"})]},s.id)})})]})})]})]})}const Za=n.div`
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
`,Or=n.button`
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
`,Lr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,qr=n.div`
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
`,eo=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ro=n.div`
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
`,ao=n.div`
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
`,oo=n.div`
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
`,so=n.button`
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
`,to=n.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.25)":"rgba(31,122,84,0.25)"};
`,io=n.table`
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
`,jr={GREEN:0,YELLOW:.01885,RED_1:.04463,RED_2:.07877},no=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}];function lo({token:r,currentUser:o,units:$=[],allMachines:x=[],initialSubTab:N="TARIFF",powerSyncNonce:I=0}){const R=(o==null?void 0:o.role)==="ADMIN_N2",[D,Y]=p.useState(N||"TARIFF");p.useEffect(()=>{N&&Y(N)},[N]);const[f,M]=p.useState({city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500",tariff_flag:"GREEN",flag_surcharge_brl:"0.00000",work_start_hour:7,work_end_hour:17,work_days:[1,2,3,4,5],include_network_devices:!0,co2_kg_per_kwh:"0.0385"}),[ae,oe]=p.useState({}),[H,m]=p.useState(!1),[B,L]=p.useState(null),[W,y]=p.useState(null),v=p.useCallback(async()=>{if(r)try{const h=await z.getEnergySettings(r),E=h.settings||{};M({city_name:E.city_name||"Ipojuca - PE",utility_provider:E.utility_provider||"Neoenergia Pernambuco",kwh_tariff_brl:Number(E.kwh_tariff_brl??1.125).toFixed(5),tariff_flag:E.tariff_flag||"GREEN",flag_surcharge_brl:Number(E.flag_surcharge_brl??0).toFixed(5),work_start_hour:Number(E.work_start_hour??7),work_end_hour:Number(E.work_end_hour??17),work_days:String(E.work_days||"1,2,3,4,5").split(",").map(O=>Number(O.trim())).filter(O=>O>=1&&O<=7),include_network_devices:E.include_network_devices!==!1,co2_kg_per_kwh:Number(E.co2_kg_per_kwh??.0385).toFixed(4)}),oe(h.unit_overrides||{})}catch(h){y({err:!0,text:h.message})}},[r]);p.useEffect(()=>{v()},[v]);const g=Number(f.kwh_tariff_brl||0)+(f.tariff_flag==="CUSTOM"?Number(f.flag_surcharge_brl||0):jr[f.tariff_flag]||0),u=h=>{R&&M(E=>{const V=E.work_days.includes(h)?E.work_days.filter(Q=>Q!==h):[...E.work_days,h].sort((Q,F)=>Q-F);return{...E,work_days:V.length>0?V:[1]}})},C=async h=>{if(h.preventDefault(),!!R){m(!0),y(null);try{await z.updateEnergySettings(r,{city_name:f.city_name,utility_provider:f.utility_provider,kwh_tariff_brl:Number(f.kwh_tariff_brl),tariff_flag:f.tariff_flag,flag_surcharge_brl:f.tariff_flag==="CUSTOM"?Number(f.flag_surcharge_brl):jr[f.tariff_flag]||0,work_start_hour:Number(f.work_start_hour),work_end_hour:Number(f.work_end_hour),work_days:f.work_days.join(","),include_network_devices:f.include_network_devices,co2_kg_per_kwh:Number(f.co2_kg_per_kwh)}),y({err:!1,text:"Tarifa municipal e expediente salvos. Os custos do painel foram recalculados."}),await v()}catch(E){y({err:!0,text:E.message})}finally{m(!1)}}},K=async(h,E)=>{if(R){L(h),y(null);try{const O=ae[h]||{};await z.updateUnitEnergySettings(r,h,{...O,is_24h:E}),y({err:!1,text:`Regime de expediente da unidade atualizado (${E?"24 horas":"horário comercial"}).`}),await v()}catch(O){y({err:!0,text:O.message})}finally{L(null)}}};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},"data-energy-settings":"true",children:[e.jsxs(Za,{children:[e.jsxs(Or,{type:"button","data-energy-settings-tab":"TARIFF",$active:D==="TARIFF",onClick:()=>Y("TARIFF"),children:[e.jsx(Ee,{size:13}),e.jsx("span",{children:"Tarifa & Expediente"})]}),e.jsxs(Or,{type:"button","data-energy-settings-tab":"SHUTDOWN",$active:D==="SHUTDOWN",onClick:()=>Y("SHUTDOWN"),children:[e.jsx(Zr,{size:13}),e.jsx("span",{children:"Desligamento Automático"})]})]}),D==="SHUTDOWN"?e.jsx(Ja,{token:r,currentUser:o,units:$,allMachines:x,powerSyncNonce:I}):e.jsxs(e.Fragment,{children:[e.jsxs(Lr,{children:[e.jsxs(qr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Ee,{size:16})," Tarifa Elétrica & Expediente Padrão"]}),e.jsx("p",{children:"Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente."})]}),e.jsxs("div",{style:{padding:"6px 12px",borderRadius:8,background:"rgba(45,106,79,0.1)",color:"#166534",fontFamily:"monospace",fontWeight:700,fontSize:"0.84rem"},children:["Tarifa efetiva: R$ ",g.toFixed(5)," / kWh"]})]}),e.jsxs(eo,{children:[W&&e.jsx(to,{$err:W.err,children:W.text}),e.jsxs(ao,{children:[e.jsx("strong",{children:"Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):"}),e.jsx("button",{type:"button",disabled:!R,onClick:()=>M(h=>({...h,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500"})),children:"Com impostos (~R$ 1,125/kWh)"}),e.jsx("button",{type:"button",disabled:!R,onClick:()=>M(h=>({...h,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"0.84400"})),children:"Base ANEEL s/ tributos (R$ 0,844/kWh)"})]}),e.jsxs("form",{onSubmit:C,children:[e.jsxs(ro,{children:[e.jsxs("label",{children:["Cidade / Município",e.jsx("input",{disabled:!R,value:f.city_name,onChange:h=>M({...f,city_name:h.target.value})})]}),e.jsxs("label",{children:["Concessionária",e.jsx("input",{disabled:!R,value:f.utility_provider,onChange:h=>M({...f,utility_provider:h.target.value})})]}),e.jsxs("label",{children:["Tarifa base (R$ / kWh)",e.jsx("input",{"data-energy-input":"tariff",type:"number",step:"0.00001",min:"0.05",max:"10",disabled:!R,value:f.kwh_tariff_brl,onChange:h=>M({...f,kwh_tariff_brl:h.target.value})})]}),e.jsxs("label",{children:["Bandeira tarifária ANEEL",e.jsxs("select",{"data-energy-input":"flag",disabled:!R,value:f.tariff_flag,onChange:h=>{const E=h.target.value;M({...f,tariff_flag:E,flag_surcharge_brl:E==="CUSTOM"?f.flag_surcharge_brl:Number(jr[E]||0).toFixed(5)})},children:[e.jsx("option",{value:"GREEN",children:"Verde (+R$ 0,00000 / kWh)"}),e.jsx("option",{value:"YELLOW",children:"Amarela (+R$ 0,01885 / kWh)"}),e.jsx("option",{value:"RED_1",children:"Vermelha Patamar 1 (+R$ 0,04463 / kWh)"}),e.jsx("option",{value:"RED_2",children:"Vermelha Patamar 2 (+R$ 0,07877 / kWh)"}),e.jsx("option",{value:"CUSTOM",children:"Adicional personalizado"})]})]}),f.tariff_flag==="CUSTOM"&&e.jsxs("label",{children:["Adicional de bandeira (R$ / kWh)",e.jsx("input",{type:"number",step:"0.00001",min:"0",max:"2",disabled:!R,value:f.flag_surcharge_brl,onChange:h=>M({...f,flag_surcharge_brl:h.target.value})})]}),e.jsxs("label",{children:["Início do expediente padrão (hora)",e.jsx("input",{type:"number",min:0,max:23,disabled:!R,value:f.work_start_hour,onChange:h=>M({...f,work_start_hour:Number(h.target.value)})})]}),e.jsxs("label",{children:["Fim do expediente padrão (hora)",e.jsx("input",{type:"number",min:1,max:24,disabled:!R,value:f.work_end_hour,onChange:h=>M({...f,work_end_hour:Number(h.target.value)})})]}),e.jsxs("label",{className:"full",children:["Dias úteis padrão",e.jsx(oo,{children:no.map(h=>e.jsx("button",{type:"button",disabled:!R,className:f.work_days.includes(h.id)?"active":"",onClick:()=>u(h.id),children:h.label},h.id))})]}),e.jsxs("label",{children:["Fator de emissão CO₂ (kg / kWh · Brasil SIN)",e.jsx("input",{type:"number",step:"0.0001",min:"0",max:"2",disabled:!R,value:f.co2_kg_per_kwh,onChange:h=>M({...f,co2_kg_per_kwh:h.target.value})})]}),e.jsxs("label",{className:"check-row",style:{alignSelf:"end",paddingBottom:8},children:[e.jsx("input",{type:"checkbox",disabled:!R,checked:f.include_network_devices,onChange:h=>M({...f,include_network_devices:h.target.checked})}),"Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades"]})]}),R&&e.jsx("div",{style:{marginTop:16,display:"flex",justifyContent:"flex-end"},children:e.jsxs(so,{type:"submit",disabled:H,"data-energy-save-btn":"true",children:[e.jsx(ue,{size:14})," ",H?"Salvando...":"Salvar tarifa e expediente"]})})]})]})]}),e.jsxs(Lr,{children:[e.jsx(qr,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Regime de Funcionamento por Unidade (24h × Comercial)"}),e.jsxs("p",{children:["Marque UPAs, maternidades ou unidades de plantão como ",e.jsx("strong",{children:"24 horas"})," para que o turno noturno não seja classificado como desperdício fora do expediente."]})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(io,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{children:"Regime atual"}),e.jsx("th",{style:{textAlign:"right"},children:"Operação 24h"})]})}),e.jsx("tbody",{children:$.map(h=>{const O=!!(ae[h.id]||{}).is_24h;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:k(h.name)}),e.jsx("td",{style:{color:"#64748B"},children:k(h.neighborhood||"Ipojuca")}),e.jsx("td",{children:O?"Plantão 24 horas (7 dias/semana)":`Padrão (${f.work_start_hour}h–${f.work_end_hour}h)`}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,cursor:R?"pointer":"default"},children:[e.jsx("input",{type:"checkbox","data-unit-24h-toggle":h.id,disabled:!R||B===h.id,checked:O,onChange:V=>K(h.id,V.target.checked)}),e.jsx("span",{style:{fontSize:"0.74rem",fontWeight:600},children:"24h"})]})})]},h.id)})})]})})]})]})]})}const Gr={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"},co=n.div`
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
`,po=n.div`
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
`,uo=n.div`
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
`,xo=n.nav`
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
`,mo=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Me=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Oe=n.div`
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
`,vr=n.div`
  padding: 20px;

  @media (max-width: 639px) {
    padding: 14px;
  }
`,ho=n.div`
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
`,go=n.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,de=n.div`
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
`,we=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":"#166534"};
`,bo=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,fo=n.div`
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
`,yo=n.label`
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
`,Hr={cpu_warning_pct:80,cpu_critical_pct:95,ram_warning_pct:85,ram_critical_pct:95,disk_warning_pct:85,disk_critical_pct:95,temp_warning_c:75,temp_critical_c:85,alert_on_spooler_stopped:!0},Le=n.button`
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
`,Wr=n.button`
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
`,Kr=n.div`
  width: 100%;
  overflow-x: auto;
`,Vr=n.table`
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
`,rr=n.span`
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
`,Se=n.button`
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
`,_o=n.div`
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
`,jo=n.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,vo=n.div`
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
`;function wo(r){const o=String(r||"OP").trim().split(/\s+/).filter(Boolean);return o.length===0?"OP":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}function $o({token:r,currentUser:o,units:$=[],allMachines:x=[],agentInfo:N=null,onDownloadAgent:I,onRevokeMachine:R,initialSection:D=null,energyInitialSubTab:Y="TARIFF",policySyncNonce:f=0,remoteSyncNonce:M=0,powerSyncNonce:ae=0,policyTargetMachine:oe=null,onClearPolicyTarget:H=null,healthThresholds:m=null,onHealthThresholdsUpdated:B=null}){var ne,Pe,te;const L=(o==null?void 0:o.role)==="ADMIN_N2",W=(o==null?void 0:o.role)==="DEMO",[y,v]=p.useState(()=>{const t=D||(L?"USERS":"ACCOUNT");return W&&t==="REMOTE"?"ACCOUNT":t});p.useEffect(()=>{D&&v(W&&D==="REMOTE"?"ACCOUNT":D)},[D,W]);const[g,u]=p.useState({current:"",next:"",confirm:""}),[C,K]=p.useState({current:!1,next:!1,confirm:!1}),[h,E]=p.useState(!1),[O,V]=p.useState({type:"",text:""}),[Q,F]=p.useState([]),[b,s]=p.useState(!1),[_,A]=p.useState({type:"",text:""}),[d,S]=p.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[G,Z]=p.useState(""),[se,ye]=p.useState("ALL"),[Ne,xe]=p.useState(null),[ie,l]=p.useState(()=>m||{...Hr}),[j,T]=p.useState({...Hr}),[re,He]=p.useState(!1),[ce,We]=p.useState(!1),[_e,me]=p.useState({type:"",text:""});p.useEffect(()=>{m&&l(m)},[m]),p.useEffect(()=>{if(!r||y!=="ALERTS")return;let t=!1;return He(!0),z.getHealthThresholds(r).then(c=>{t||(c!=null&&c.thresholds&&l(c.thresholds),c!=null&&c.defaults&&T(c.defaults))}).catch(()=>{}).finally(()=>{t||He(!1)}),()=>{t=!0}},[r,y]);async function Ke(t){if(!L)return;const c=[["cpu_warning_pct","cpu_critical_pct","CPU (%)",10,100],["ram_warning_pct","ram_critical_pct","Memória RAM (%)",10,100],["disk_warning_pct","disk_critical_pct","Disco (%)",10,100],["temp_warning_c","temp_critical_c","Temperatura (°C)",40,115]];for(const[P,je,Ue,Ye,Sr]of c){const ze=Number(t[P]),Ae=Number(t[je]);if(!Number.isFinite(ze)||!Number.isFinite(Ae)||ze<Ye||Ae>Sr||ze<Ye||Ae<Ye){me({type:"error",text:`${Ue} deve estar entre ${Ye} e ${Sr}.`});return}if(ze>=Ae){me({type:"error",text:`Em ${Ue}, o nível de Atenção (${ze}) precisa ser menor que o nível Crítico (${Ae}).`});return}}We(!0),me({type:"",text:""});try{const P=await z.updateHealthThresholds(r,t);P!=null&&P.thresholds&&(l(P.thresholds),B==null||B(P.thresholds));const je=Number((P==null?void 0:P.reevaluated_count)||0);me({type:"success",text:je>0?`Limites salvos! ${je} ${je===1?"estação online reavaliada":"estações online reavaliadas"} imediatamente.`:"Limites de criticidade e alertas salvos com sucesso."})}catch(P){me({type:"error",text:(P==null?void 0:P.message)||"Não foi possível salvar os limites de criticidade."})}finally{We(!1)}}const[sr,Ve]=p.useState(!1),U=p.useCallback(async()=>{if(!(!r||!L)){s(!0);try{const t=await z.getUsers(r);F(t.users||[])}catch(t){A({type:"error",text:t.message||"Falha ao carregar usuários."})}finally{s(!1)}}},[r,L]);p.useEffect(()=>{L&&U()},[L,U]);async function tr(t){if(t.preventDefault(),V({type:"",text:""}),g.next.length<8){V({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(g.next!==g.confirm){V({type:"error",text:"A confirmação da nova senha não confere."});return}E(!0);try{const c=await z.changePassword(r,{currentPassword:g.current,newPassword:g.next});u({current:"",next:"",confirm:""}),V({type:"success",text:c.message||"Senha atualizada com sucesso."})}catch(c){V({type:"error",text:c.message||"Não foi possível alterar a senha."})}finally{E(!1)}}function a(){S(t=>({...t,mode:null,target:null,error:"",busy:!1}))}async function i(t){if(t.preventDefault(),S(c=>({...c,error:""})),d.mode==="CREATE"){if(!d.name.trim()||!d.email.trim()){S(c=>({...c,error:"Nome e e-mail são obrigatórios."}));return}if(d.password.length<8){S(c=>({...c,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}S(c=>({...c,busy:!0}));try{await z.createUser(r,{name:d.name.trim(),email:d.email.trim(),role:d.role,password:d.password}),await U(),A({type:"success",text:`Conta ${d.email.trim()} criada com sucesso.`}),a()}catch(c){S(P=>({...P,busy:!1,error:c.message}))}return}if(d.mode==="EDIT"&&d.target){S(c=>({...c,busy:!0}));try{await z.updateUser(r,d.target.id,{name:d.name.trim(),role:d.role,is_active:d.isActive?1:0}),await U(),A({type:"success",text:`Usuário ${d.target.email} atualizado.`}),a()}catch(c){S(P=>({...P,busy:!1,error:c.message}))}return}if(d.mode==="RESET_PW"&&d.target){if(d.password.length<8){S(c=>({...c,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(d.password!==d.confirmPassword){S(c=>({...c,error:"A confirmação da nova senha não confere."}));return}S(c=>({...c,busy:!0}));try{await z.updateUser(r,d.target.id,{password:d.password}),A({type:"success",text:`Senha de ${d.target.email} redefinida com sucesso.`}),a()}catch(c){S(P=>({...P,busy:!1,error:c.message}))}return}if(d.mode==="DELETE"&&d.target){S(c=>({...c,busy:!0}));try{await z.deleteUser(r,d.target.id),await U(),A({type:"success",text:`Conta ${d.target.email} removida do sistema.`}),a()}catch(c){S(P=>({...P,busy:!1,error:c.message}))}}}const w=p.useMemo(()=>{const t=G.trim().toLowerCase();return x.filter(c=>{const P=!!Number(c.is_revoked);return!(se==="REVOKED"&&!P||se==="ACTIVE"&&P||t&&![c.hostname,c.ip_address,c.unit_name,c.sector_name,c.agent_version].map(Ue=>k(String(Ue||"")).toLowerCase()).join(" ").includes(t))})},[x,se,G]),q=x.filter(t=>!!Number(t.is_revoked)).length;async function X(t){if(R){xe(t.id);try{await R(t.id,!Number(t.is_revoked))}finally{xe(null)}}}return e.jsxs(co,{children:[e.jsxs(po,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(uo,{children:[e.jsxs(xo,{"aria-label":"Seções de configurações",children:[e.jsxs(ge,{type:"button",$active:y==="ACCOUNT",onClick:()=>v("ACCOUNT"),children:[e.jsx(kr,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),L&&e.jsxs(e.Fragment,{children:[e.jsxs(ge,{type:"button",$active:y==="USERS",onClick:()=>v("USERS"),children:[e.jsx(na,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(ge,{type:"button",$active:y==="AGENTS",onClick:()=>v("AGENTS"),children:[e.jsx(Ce,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(ge,{type:"button","data-settings-nav":"POLICIES",$active:y==="POLICIES",onClick:()=>v("POLICIES"),children:[e.jsx(or,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),!W&&e.jsxs(ge,{type:"button","data-settings-nav":"REMOTE",$active:y==="REMOTE",onClick:()=>v("REMOTE"),children:[e.jsx(Yr,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]}),e.jsxs(ge,{type:"button","data-settings-nav":"ENERGY",$active:y==="ENERGY",onClick:()=>v("ENERGY"),children:[e.jsx(Ee,{size:15}),e.jsx("span",{children:"Energia e Tarifa"})]}),e.jsxs(ge,{type:"button","data-settings-nav":"ALERTS",$active:y==="ALERTS",onClick:()=>v("ALERTS"),children:[e.jsx(la,{size:15}),e.jsx("span",{children:"Alertas e limites"})]})]}),e.jsxs(mo,{children:[y==="ACCOUNT"&&e.jsxs(Me,{children:[e.jsx(Oe,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(vr,{children:[e.jsxs(ho,{children:[e.jsx("span",{className:"avatar",children:wo(o==null?void 0:o.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:k((o==null?void 0:o.name)||"Operador")}),e.jsxs("span",{className:"email",children:[o==null?void 0:o.email," · ",Gr[o==null?void 0:o.role]||(o==null?void 0:o.role)]})]})]}),(o==null?void 0:o.role)==="DEMO"?e.jsx(we,{$type:"info",style:{marginTop:14},children:"Esta conta utiliza o perfil Teste (Demo) somente visualização e não permite alteração de senha ou download do agente."}):e.jsxs(go,{onSubmit:tr,children:[e.jsxs(de,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:C.current?"text":"password",autoComplete:"current-password",required:!0,value:g.current,onChange:t=>u(c=>({...c,current:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>K(t=>({...t,current:!t.current})),children:C.current?e.jsx(Te,{size:15}):e.jsx(fe,{size:15})})]})]}),e.jsxs(de,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:C.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:g.next,onChange:t=>u(c=>({...c,next:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>K(t=>({...t,next:!t.next})),children:C.next?e.jsx(Te,{size:15}):e.jsx(fe,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(de,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:C.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:g.confirm,onChange:t=>u(c=>({...c,confirm:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>K(t=>({...t,confirm:!t.confirm})),children:C.confirm?e.jsx(Te,{size:15}):e.jsx(fe,{size:15})})]})]}),O.text&&e.jsx(we,{$type:O.type,children:O.text}),e.jsx("div",{children:e.jsx(Le,{type:"submit",disabled:h,children:h?"Salvando...":"Atualizar senha"})})]})]})]}),y==="USERS"&&L&&e.jsxs(Me,{children:[e.jsxs(Oe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Le,{type:"button",onClick:()=>{A({type:"",text:""}),S({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(be,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),_.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(we,{$type:_.type,children:_.text})}),e.jsx(Kr,{children:e.jsxs(Vr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:b?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):Q.map(t=>{const c=Number(t.id)===Number(o==null?void 0:o.id),P=!!Number(t.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[k(t.name),c&&e.jsx(rr,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:t.email}),e.jsx("td",{children:e.jsx(rr,{$bg:t.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":t.role==="TECH_N1"?"rgba(180,83,9,0.10)":t.role==="DEMO"?"rgba(3,105,161,0.10)":"rgba(100,116,139,0.11)",$color:t.role==="ADMIN_N2"?"#2D6A4F":t.role==="TECH_N1"?"#B45309":t.role==="DEMO"?"#0369A1":"#475569",children:Gr[t.role]||t.role})}),e.jsx("td",{children:e.jsx(rr,{$bg:P?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:P?"#2D6A4F":"#64748B",children:P?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(Se,{type:"button",onClick:()=>S({mode:"EDIT",target:t,name:k(t.name),email:t.email,role:t.role,isActive:P,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Ge,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(Se,{type:"button",$accent:!0,onClick:()=>S({mode:"RESET_PW",target:t,name:k(t.name),email:t.email,role:t.role,isActive:P,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(kr,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(Se,{type:"button",$danger:!0,disabled:c,title:c?"Você não pode excluir sua própria conta logada":`Excluir conta ${t.email}`,onClick:()=>S({mode:"DELETE",target:t,name:k(t.name),email:t.email,role:t.role,isActive:P,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(ar,{size:12})})]})})]},t.id)})})]})})]}),y==="AGENTS"&&L&&e.jsxs(e.Fragment,{children:[e.jsxs(Me,{children:[e.jsxs(Oe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(Le,{type:"button",onClick:I,children:[e.jsx(Xr,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(vr,{children:e.jsxs(_o,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(N==null?void 0:N.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:N!=null&&N.size_bytes?`${(N.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:N!=null&&N.sha256?`${N.sha256.slice(0,20)}...`:"—"}),(N==null?void 0:N.sha256)&&e.jsx(Se,{type:"button",onClick:()=>{var t;(t=navigator.clipboard)==null||t.writeText(N.sha256).catch(()=>{}),Ve(!0),setTimeout(()=>Ve(!1),1400)},children:sr?e.jsx(ue,{size:12}):e.jsx(Qr,{size:12})})]})]})]})})]}),e.jsxs(Me,{children:[e.jsxs(Oe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:q===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${q} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(da,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:G,onChange:t=>Z(t.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:se,onChange:t=>ye(t.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",x.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",q,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",x.length-q,")"]})]})]})]}),e.jsx(Kr,{children:e.jsxs(Vr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:w.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):w.map(t=>{const c=!!Number(t.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.hostname}),e.jsxs("td",{children:[k(t.unit_name||"—")," ·"," ",k(t.sector_name||"—")]}),e.jsx("td",{className:"mono",children:t.agent_version||"—"}),e.jsx("td",{children:e.jsx(rr,{$bg:c?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:c?"#C81E1E":"#2D6A4F",children:c?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(Se,{type:"button",$danger:!c,$accent:c,disabled:Ne===t.id,onClick:()=>X(t),children:[c?e.jsx(Ce,{size:12}):e.jsx(or,{size:12}),e.jsx("span",{children:c?"Reativar acesso":"Revogar agente"})]})})]},t.id)})})]})})]})]}),y==="POLICIES"&&e.jsx(Aa,{token:r,isAdmin:L,units:$,allMachines:x,policySyncNonce:f,presetMachine:oe,onClearPresetMachine:H}),y==="REMOTE"&&!W&&e.jsx(qa,{token:r,currentUser:o,remoteSyncNonce:M}),y==="ENERGY"&&e.jsx(lo,{token:r,currentUser:o,units:$,allMachines:x,initialSubTab:Y,powerSyncNonce:ae}),y==="ALERTS"&&e.jsxs(Me,{"data-settings-alerts-panel":"true",children:[e.jsx(Oe,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Alertas e limites de criticidade"}),e.jsxs("p",{children:["Defina a partir de qual percentual de uso (ou temperatura) as estações entram em"," ",e.jsx("strong",{children:"Atenção"})," e ",e.jsx("strong",{children:"Crítico"})," no painel e no Mapa 3D."]})]})}),e.jsxs(vr,{children:[!L&&e.jsx(we,{$type:"error",style:{marginBottom:14},children:"Modo somente leitura: apenas administradores (Admin N2) podem alterar os limites globais."}),_e.text&&e.jsx(we,{$type:_e.type,"data-thresholds-notice":_e.type,style:{marginBottom:14},children:_e.text}),e.jsxs("form",{onSubmit:t=>{t.preventDefault(),Ke(ie)},style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsx(bo,{children:[{title:"Processador (CPU %)",sub:"Uso sustentado do processador na coleta",warnKey:"cpu_warning_pct",critKey:"cpu_critical_pct",min:10,max:100},{title:"Memória RAM (%)",sub:"Percentual de memória física ocupada",warnKey:"ram_warning_pct",critKey:"ram_critical_pct",min:10,max:100},{title:"Armazenamento / Disco (%)",sub:"Ocupação da unidade principal do sistema",warnKey:"disk_warning_pct",critKey:"disk_critical_pct",min:10,max:100},{title:"Temperatura da CPU (°C)",sub:"Quando o sensor térmico está disponível na estação",warnKey:"temp_warning_c",critKey:"temp_critical_c",min:40,max:115}].map(t=>e.jsxs(fo,{children:[e.jsxs("div",{className:"tm-info",children:[e.jsx("span",{className:"tm-title",children:t.title}),e.jsx("span",{className:"tm-sub",children:t.sub})]}),e.jsxs("div",{className:"tm-input-box",children:[e.jsxs("span",{className:"tm-label",children:[e.jsx("span",{className:"tm-dot",style:{background:"#B45309"}}),"Atenção a partir de"]}),e.jsx("input",{type:"number",min:t.min,max:t.max,disabled:!L||ce||re,"data-threshold-input":t.warnKey,"aria-label":`${t.title} — Atenção`,value:ie[t.warnKey],onChange:c=>l(P=>({...P,[t.warnKey]:c.target.value===""?"":Number(c.target.value)}))})]}),e.jsxs("div",{className:"tm-input-box",children:[e.jsxs("span",{className:"tm-label",children:[e.jsx("span",{className:"tm-dot",style:{background:"#C81E1E"}}),"Crítico a partir de"]}),e.jsx("input",{type:"number",min:t.min,max:t.max,disabled:!L||ce||re,"data-threshold-input":t.critKey,"aria-label":`${t.title} — Crítico`,value:ie[t.critKey],onChange:c=>l(P=>({...P,[t.critKey]:c.target.value===""?"":Number(c.target.value)}))})]})]},t.warnKey))}),e.jsxs(yo,{children:[e.jsx("input",{type:"checkbox",disabled:!L||ce||re,checked:!!ie.alert_on_spooler_stopped,onChange:t=>l(c=>({...c,alert_on_spooler_stopped:t.target.checked}))}),e.jsxs("span",{children:["Sinalizar estação em ",e.jsx("strong",{children:"Atenção"})," quando o serviço de Spooler de Impressão estiver parado"]})]}),L&&e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,flexWrap:"wrap",paddingTop:6},children:[e.jsx(Wr,{type:"button",disabled:ce||re,onClick:()=>{l({...j}),Ke({...j})},children:"Restaurar padrões"}),e.jsx(Le,{type:"submit","data-save-thresholds-btn":"true",disabled:ce||re,children:ce?"Salvando e reavaliando...":"Salvar limites"})]})]})]})]})]})]}),d.mode&&e.jsx(jo,{onClick:()=>!d.busy&&a(),children:e.jsxs(vo,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[d.mode==="CREATE"&&"Novo operador",d.mode==="EDIT"&&`Editar ${(ne=d.target)==null?void 0:ne.email}`,d.mode==="RESET_PW"&&`Redefinir senha — ${(Pe=d.target)==null?void 0:Pe.email}`,d.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(Se,{type:"button",onClick:a,"aria-label":"Fechar",children:e.jsx(ke,{size:13})})]}),e.jsxs("form",{onSubmit:i,style:{display:"flex",flexDirection:"column",gap:13},children:[(d.mode==="CREATE"||d.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(de,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:d.name,onChange:t=>S(c=>({...c,name:t.target.value}))})]}),d.mode==="CREATE"&&e.jsxs(de,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:d.email,onChange:t=>S(c=>({...c,email:t.target.value}))})]}),e.jsxs(de,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:d.role,onChange:t=>S(c=>({...c,role:t.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"}),e.jsx("option",{value:"DEMO",children:"Teste / Demonstração (somente visualização, sem download do agente)"})]})]}),d.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:d.isActive,onChange:t=>S(c=>({...c,isActive:t.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),d.mode==="CREATE"&&e.jsxs(de,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:d.showPassword?"text":"password",required:!0,minLength:8,value:d.password,onChange:t=>S(c=>({...c,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>S(t=>({...t,showPassword:!t.showPassword})),children:d.showPassword?e.jsx(Te,{size:15}):e.jsx(fe,{size:15})})]})]})]}),d.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(de,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:d.showPassword?"text":"password",required:!0,minLength:8,value:d.password,onChange:t=>S(c=>({...c,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>S(t=>({...t,showPassword:!t.showPassword})),children:d.showPassword?e.jsx(Te,{size:15}):e.jsx(fe,{size:15})})]})]}),e.jsxs(de,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:d.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:d.confirmPassword,onChange:t=>S(c=>({...c,confirmPassword:t.target.value}))})]})]}),d.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(te=d.target)==null?void 0:te.email}),"? Essa operação é registrada na trilha de auditoria."]}),d.error&&e.jsx(we,{$type:"error",children:d.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Wr,{type:"button",disabled:d.busy,onClick:a,children:"Cancelar"}),e.jsx(Le,{type:"submit",$danger:d.mode==="DELETE",disabled:d.busy,children:d.busy?"Processando...":d.mode==="CREATE"?"Criar conta":d.mode==="EDIT"?"Salvar alterações":d.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{$o as SettingsView};
