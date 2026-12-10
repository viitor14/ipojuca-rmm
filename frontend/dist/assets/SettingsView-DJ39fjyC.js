import{r as c,A as R,f as j,j as e,E as Pr,J as le,a2 as Se,l as Ae,o as Ir,a1 as we,u as Lr,aa as qe,a3 as He,Q as te,m as tr,P as me,ab as de,h as i,ac as zr,ad as Mr,a0 as Ar,Z as Tr,n as Ge,I as Fr,ae as Or,af as qr,ag as lr,ah as Hr,ai as ge,B as Gr}from"./index-tJAj784W.js";const Wr={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},dr={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},Vr=i.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ur=i.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Te=i.div`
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
`,Kr=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Yr=i.div`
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
`,Qr=i.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Xr=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,Jr=i.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Zr=i.button`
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
`,ne=i.button`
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
`,be=i.div`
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
`,es=i.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,rs=i.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:r,theme:a})=>r?"#F8F9F7":a.colors.bgSurface};
  opacity: ${({$paused:r})=>r?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ss=i.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,as=i.div`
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
`,fe=i.span`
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
`,Ue=i.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,ye=i.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:r})=>r==="allow"?"rgba(45, 106, 79, 0.10)":r==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:r})=>r==="allow"?"#1F513B":r==="app"?"#9A3412":"#991B1B"};
`,Ke=i.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,os=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:r})=>r.colors.textMuted};
`,ts=i.div`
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
`,Fe=i.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Re=i.div`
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
`,je=i.div`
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
`,Ye=i.div`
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
`,is=i.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:r,$tone:a,theme:S})=>r?a==="app"?"#B45309":S.colors.brandPrimary:S.colors.borderSubtle};
  background: ${({$active:r,$tone:a,theme:S})=>r?a==="app"?"rgba(180, 83, 9, 0.12)":S.colors.brandPrimarySubtle:"#FFFFFF"};
  color: ${({$active:r,$tone:a,theme:S})=>r?a==="app"?"#9A3412":S.colors.brandPrimary:S.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
  }
`,Qe=i.label`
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
`,ns=i.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,cr=i.button`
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
`,ls=i.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,ds=i.article`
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
`,Xe=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,Je=i.span`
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
`,cs=i.div`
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
`,ps=i.div`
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
`,_e=i.button`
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
`;function pr(r=null){return r?{mode:"CREATE",id:null,name:`Política — ${r.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(r.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function oe(r){return String(r||"").split(/[\n,;]+/).map(a=>a.trim()).filter(Boolean)}function xs({token:r,isAdmin:a,units:S=[],allMachines:b=[],policySyncNonce:_=0,presetMachine:I=null,onClearPresetMachine:P=null}){const[A,G]=c.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[g,T]=c.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[J,Z]=c.useState(!1),[M,u]=c.useState("POLICIES"),[$,q]=c.useState("ALL"),[B,f]=c.useState({type:"",text:""}),[C,X]=c.useState(null),[d,N]=c.useState(null),[k,m]=c.useState(null),[w,z]=c.useState(null),[D,o]=c.useState(!1),[x,F]=c.useState(null),[l,v]=c.useState(null),[V,ee]=c.useState(null),h=c.useCallback(async()=>{if(r){Z(!0);try{const[s,t]=await Promise.all([R.getPolicyCatalog(r),R.getPolicies(r)]);s&&G(s),t&&T(t)}catch(s){f({type:"error",text:s.message||"Falha ao carregar políticas de bloqueio."})}finally{Z(!1)}}},[r]);c.useEffect(()=>{h()},[h,_]),c.useEffect(()=>{I&&a&&(N(pr(I)),P&&P())},[I,a,P]);const E=c.useMemo(()=>{const s=[];for(const t of S||[])for(const y of t.sectors||[])s.push({id:y.id,name:j(y.name),unitName:j(t.name),floorLevel:Number(y.floor_level||1)});return s},[S]),L=c.useMemo(()=>{const s=new Map;for(const t of A.categories||[])s.set(t.key,t.label);return s},[A.categories]),he=c.useMemo(()=>{const s=g.policies||[];return $==="ALL"?s:s.filter(t=>t.scope_type===$)},[g.policies,$]);function ke(){f({type:"",text:""}),m(null),N(pr())}function $e(s){f({type:"",text:""}),m(null),N({mode:"EDIT",id:s.id,name:s.name||"",description:s.description||"",scope_type:s.scope_type||"GLOBAL",scope_id:s.scope_id?String(s.scope_id):"",is_enabled:Number(s.is_enabled)===1,block_categories:Array.isArray(s.block_categories)?[...s.block_categories]:[],blocked_domains_text:(s.blocked_domains||[]).join(`
`),allowed_domains_text:(s.allowed_domains||[]).join(`
`),blocked_apps_text:(s.blocked_apps||[]).join(`
`),allowed_apps_text:(s.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(s.enforce_browser_policies??1)===1,enforce_hosts_file:Number(s.enforce_hosts_file??1)===1,enforce_process_guard:Number(s.enforce_process_guard??1)===1,busy:!1,error:""})}function ie(){N(s=>{if(!s)return s;const t=(A.categories||[]).map(y=>y.key);return{...s,block_categories:t}})}function We(){N(s=>s&&{...s,block_categories:[]})}function re(){f({type:"",text:""}),F({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function Ce(s){f({type:"",text:""}),F({mode:"EDIT",key:s.key,label:s.label||"",description:s.description||"",domains:Array.isArray(s.domains)?[...s.domains]:[],addInput:"",is_system:!!s.is_system,busy:!1,error:""})}function Ee(){F(s=>{if(!s)return s;const t=oe(s.addInput).map(O=>O.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),y=[...new Set([...s.domains,...t.filter(Boolean)])].sort();return{...s,domains:y,addInput:"",error:""}})}function ce(s){F(t=>t&&{...t,domains:t.domains.filter(y=>y!==s)})}async function Ve(s){var O,Q,pe,nr;if(s.preventDefault(),!x||!a)return;const t=oe(x.addInput),y=[...new Set([...x.domains,...t])];F(ae=>({...ae,busy:!0,error:""}));try{const ae={label:x.label.trim(),description:x.description.trim(),domains:y},W=x.mode==="EDIT"?await R.updatePolicyCategory(r,x.key,ae):await R.createPolicyCategory(r,ae);W!=null&&W.catalog&&G(W.catalog),W!=null&&W.overview&&T(W.overview),f({type:"success",text:x.mode==="EDIT"?`Categoria "${ae.label}" atualizada (${((Q=(O=W==null?void 0:W.category)==null?void 0:O.domains)==null?void 0:Q.length)||y.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${ae.label}" criada com ${((nr=(pe=W==null?void 0:W.category)==null?void 0:pe.domains)==null?void 0:nr.length)||y.length} sites.`}),F(null)}catch(ae){F(W=>({...W,busy:!1,error:ae.message||"Erro ao salvar categoria."}))}}async function Ne(s){if(a){ee(s.key),f({type:"",text:""});try{const t=await R.resetPolicyCategory(r,s.key);t!=null&&t.catalog&&G(t.catalog),t!=null&&t.overview&&T(t.overview),f({type:"success",text:`Categoria "${s.label}" restaurada para os sites padrão de fábrica.`})}catch(t){f({type:"error",text:t.message||"Falha ao restaurar categoria."})}finally{ee(null)}}}async function Pe(){if(!(!l||!a)){ee(l.key);try{const s=await R.deletePolicyCategory(r,l.key);s!=null&&s.catalog&&G(s.catalog),s!=null&&s.overview&&T(s.overview),f({type:"success",text:`Categoria personalizada "${l.label}" excluída.`}),v(null)}catch(s){f({type:"error",text:s.message||"Não foi possível excluir a categoria."}),v(null)}finally{ee(null)}}}function ze(s){N(t=>{if(!t)return t;const y=t.block_categories.includes(s);return{...t,block_categories:y?t.block_categories.filter(O=>O!==s):[...t.block_categories,s]}})}function n(s){N(t=>{if(!t)return t;const y=oe(t.blocked_apps_text).map(pe=>pe.toLowerCase()),O=s.toLowerCase(),Q=y.includes(O)?y.filter(pe=>pe!==O):[...y,O];return{...t,blocked_apps_text:Q.join(`
`)}})}async function p(s){if(a){X(s.id),f({type:"",text:""});try{const t=Number(s.is_enabled)!==1,y=await R.updatePolicy(r,s.id,{is_enabled:t});y!=null&&y.overview&&T(y.overview),f({type:"success",text:t?`Política "${s.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${s.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(t){f({type:"error",text:t.message||"Falha ao alternar status da política."})}finally{X(null)}}}async function H(s){if(s.preventDefault(),!d||!a)return;N(y=>({...y,busy:!0,error:""}));const t={name:d.name.trim(),description:d.description.trim()||null,scope_type:d.scope_type,scope_id:d.scope_type==="GLOBAL"?null:Number(d.scope_id||0),is_enabled:d.is_enabled,block_categories:d.block_categories,blocked_domains:oe(d.blocked_domains_text),allowed_domains:oe(d.allowed_domains_text),blocked_apps:oe(d.blocked_apps_text),allowed_apps:oe(d.allowed_apps_text),enforce_browser_policies:d.enforce_browser_policies,enforce_hosts_file:d.enforce_hosts_file,enforce_process_guard:d.enforce_process_guard};try{const y=d.mode==="EDIT"&&d.id?await R.updatePolicy(r,d.id,t):await R.createPolicy(r,t);y!=null&&y.overview?T(y.overview):await h(),f({type:"success",text:d.mode==="EDIT"?`Política "${t.name}" atualizada e enfileirada para sincronização.`:`Política "${t.name}" criada. Os agentes Windows aplicarão automaticamente.`}),N(null)}catch(y){N(O=>({...O,busy:!1,error:y.message||"Erro ao salvar política."}))}}async function ir(){if(!(!w||!a)){o(!0);try{const s=await R.deletePolicy(r,w.id);s!=null&&s.overview?T(s.overview):await h(),f({type:"success",text:`Política "${w.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),z(null)}catch(s){f({type:"error",text:s.message||"Erro ao excluir política."})}finally{o(!1)}}}const Y=g.summary||{},Dr=c.useMemo(()=>new Set(oe(d==null?void 0:d.blocked_apps_text).map(s=>s.toLowerCase())),[d==null?void 0:d.blocked_apps_text]);return e.jsxs(Vr,{"data-policies-section":"true",children:[e.jsxs(Ur,{children:[e.jsxs(Te,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:Y.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",Y.total_policies??0," cadastradas"]})]}),e.jsxs(Te,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:Y.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",Y.protected_machines??0," com regras ativas"]})]}),e.jsxs(Te,{$tone:(Y.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:Y.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Te,{$tone:(Y.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:Y.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(Kr,{children:[e.jsxs(Yr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(Ke,{children:[e.jsxs(U,{type:"button",onClick:h,disabled:J,children:[e.jsx(Pr,{size:13}),e.jsx("span",{children:"Atualizar"})]}),a&&M==="POLICIES"&&e.jsxs(ne,{type:"button","data-new-policy-btn":"true",onClick:ke,children:[e.jsx(le,{size:14}),e.jsx("span",{children:"Nova política"})]}),a&&M==="CATEGORIES"&&e.jsxs(ne,{type:"button","data-new-category-btn":"true",onClick:re,children:[e.jsx(le,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(ns,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(cr,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":M==="POLICIES",$active:M==="POLICIES",onClick:()=>u("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(fe,{children:(g.policies||[]).length})]}),e.jsxs(cr,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":M==="CATEGORIES",$active:M==="CATEGORIES",onClick:()=>u("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(fe,{children:(A.categories||[]).length})]})]}),e.jsxs(Qr,{children:[!a&&e.jsxs(be,{$type:"info","data-policies-readonly":"true",children:[e.jsx(Se,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(Y.error_machines??0)>0&&e.jsxs(be,{$type:"error",children:[e.jsx(Ae,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[Y.error_machines," ",Y.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),B.text&&e.jsxs(be,{$type:B.type,children:[B.type==="error"?e.jsx(Ae,{size:15}):e.jsx(Ir,{size:15}),e.jsx("span",{children:B.text})]}),M==="CATEGORIES"?e.jsx(ls,{"data-categories-view":"true",children:(A.categories||[]).map(s=>e.jsxs(ds,{"data-category-card":s.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:j(s.label)}),e.jsx(fe,{$bg:s.is_system?s.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:s.is_system?s.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:s.is_system?s.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),s.description&&e.jsx("p",{className:"cat-desc",children:j(s.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(s.domains||[]).length})," ",(s.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",s.policies_using_count??0," ",(s.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),a&&e.jsxs(Ke,{children:[e.jsxs(U,{type:"button","data-category-edit":s.key,onClick:()=>Ce(s),children:[e.jsx(we,{size:13}),e.jsx("span",{children:"Editar sites"})]}),s.is_system&&s.is_customized&&e.jsxs(U,{type:"button","data-category-reset":s.key,disabled:V===s.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>Ne(s),children:[e.jsx(Lr,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!s.is_system&&e.jsx(U,{type:"button",$danger:!0,"data-category-delete":s.key,disabled:V===s.key,onClick:()=>v(s),children:e.jsx(qe,{size:13})})]})]}),e.jsx(Xe,{children:(s.domains||[]).map(t=>e.jsx(Je,{children:t},`${s.key}-${t}`))})]},s.key))}):e.jsxs(e.Fragment,{children:[e.jsx(Xr,{children:e.jsx(Jr,{children:[{key:"ALL",label:`Todas (${(g.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(s=>e.jsx(Zr,{type:"button",$active:$===s.key,onClick:()=>q(s.key),children:s.label},s.key))})}),he.length===0?e.jsxs(ts,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),a&&e.jsxs(ne,{type:"button",onClick:ke,children:[e.jsx(le,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(es,{children:he.map(s=>{const t=Number(s.is_enabled)===1,y=dr[s.scope_type]||dr.GLOBAL;return e.jsxs(rs,{$paused:!t,"data-policy-card":s.id,children:[e.jsxs(ss,{children:[e.jsxs(as,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:j(s.name)}),e.jsx(fe,{$bg:y.bg,$color:y.color,children:Wr[s.scope_type]||s.scope_type}),e.jsx(fe,{$bg:t?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:t?"#1F513B":"#4B5563",children:t?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:j(s.scope_label)}),s.scope_sublabel?` · ${j(s.scope_sublabel)}`:""]}),s.description&&e.jsx("span",{className:"p-desc",children:j(s.description)})]}),a&&e.jsxs(Ke,{children:[e.jsx(U,{type:"button","data-policy-toggle":s.id,disabled:C===s.id,onClick:()=>p(s),children:e.jsx("span",{children:t?"Pausar":"Ativar"})}),e.jsxs(U,{type:"button","data-policy-edit":s.id,onClick:()=>$e(s),children:[e.jsx(we,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(U,{type:"button",$danger:!0,"data-policy-delete":s.id,onClick:()=>z(s),children:[e.jsx(qe,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(Ue,{children:[(s.block_categories||[]).map(O=>e.jsxs(ye,{children:[e.jsx(He,{size:11}),e.jsx("span",{children:L.get(O)||O})]},`cat-${O}`)),(s.blocked_domains||[]).length>0&&e.jsx(ye,{children:e.jsxs("span",{children:["+",s.blocked_domains.length," ",s.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(s.blocked_apps||[]).length>0&&e.jsx(ye,{$tone:"app",children:e.jsxs("span",{children:[s.blocked_apps.length," ",s.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",s.blocked_apps.slice(0,3).join(", "),s.blocked_apps.length>3?"…":"",")"]})}),(s.allowed_domains||[]).length>0&&e.jsxs(ye,{$tone:"allow",children:[e.jsx(te,{size:11}),e.jsxs("span",{children:["Libera ",s.allowed_domains.join(", ")]})]}),(s.allowed_apps||[]).length>0&&e.jsxs(ye,{$tone:"allow",children:[e.jsx(te,{size:11}),e.jsxs("span",{children:["Libera apps: ",s.allowed_apps.join(", ")]})]})]}),e.jsxs(os,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(s.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(s.enforce_hosts_file)?"Arquivo hosts":null,Number(s.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(tr,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:s.synced_machines_count??0})," de"," ",e.jsx("strong",{children:s.affected_machines_count??0})," estações sincronizadas"]})]})]},s.id)})})]})]})]}),d&&e.jsx(Fe,{onClick:()=>!d.busy&&N(null),children:e.jsxs(Re,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:d.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(U,{type:"button",onClick:()=>!d.busy&&N(null),children:e.jsx(me,{size:14})})]}),e.jsxs("form",{onSubmit:H,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[d.error&&e.jsxs(be,{$type:"error",children:[e.jsx(Ae,{size:15}),e.jsx("span",{children:d.error})]}),e.jsxs(je,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:d.name,onChange:s=>N(t=>({...t,name:s.target.value}))})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:d.description,onChange:s=>N(t=>({...t,description:s.target.value}))})]})]}),e.jsxs(je,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:d.scope_type,onChange:s=>N(t=>({...t,scope_type:s.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),d.scope_type!=="GLOBAL"&&e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:d.scope_type==="UNIT"?"Selecione a unidade":d.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:d.scope_id,onChange:s=>N(t=>({...t,scope_id:s.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),d.scope_type==="UNIT"&&S.map(s=>e.jsxs("option",{value:s.id,children:[j(s.name)," (",s.code,")"]},s.id)),d.scope_type==="SECTOR"&&E.map(s=>e.jsxs("option",{value:s.id,children:[s.unitName," · ",s.name]},s.id)),d.scope_type==="MACHINE"&&b.map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",j(s.unit_name||"")," ·"," ",j(s.sector_name||""),")"]},s.id))]})]})]}),e.jsxs(Ye,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(K,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(_e,{type:"button","data-select-all-cats":"true",onClick:d.block_categories.length===(A.categories||[]).length&&(A.categories||[]).length>0?We:ie,children:d.block_categories.length===(A.categories||[]).length&&(A.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),d.block_categories.length>0&&e.jsxs(_e,{type:"button","data-preview-selected-cats":"true",onClick:()=>m(s=>s==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(de,{size:12}),e.jsx("span",{children:k==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((A.categories||[]).filter(s=>d.block_categories.includes(s.key)).flatMap(s=>s.domains||[])).size})`})]})]})]}),e.jsx(Ue,{children:(A.categories||[]).map(s=>{const t=d.block_categories.includes(s.key),y=k===s.key;return e.jsxs(cs,{$active:t,$inspected:y,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":s.key,title:s.description,onClick:()=>ze(s.key),children:[t?e.jsx(te,{size:12}):e.jsx(He,{size:12}),e.jsxs("span",{children:[j(s.label)," (",(s.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":s.key,title:`Ver os ${(s.domains||[]).length} sites dentro de ${j(s.label)}`,"aria-label":`Ver sites de ${j(s.label)}`,onClick:()=>m(O=>O===s.key?null:s.key),children:e.jsx(de,{size:12})})]},s.key)})}),k&&(()=>{const s=k==="__SELECTED__",t=s?null:(A.categories||[]).find(Q=>Q.key===k),y=s?[...new Set((A.categories||[]).filter(Q=>d.block_categories.includes(Q.key)).flatMap(Q=>Q.domains||[]))].sort():(t==null?void 0:t.domains)||[],O=s?`Sites incluídos nas ${d.block_categories.length} categoria(s) selecionadas (${y.length})`:`${j((t==null?void 0:t.label)||"")} — ${y.length} sites incluídos`;return!s&&!t?null:e.jsxs(ps,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:O}),e.jsxs("div",{className:"ip-actions",children:[a&&t&&e.jsxs(_e,{type:"button",onClick:()=>Ce(t),children:[e.jsx(we,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(_e,{type:"button",onClick:()=>m(null),children:"Fechar"})]})]}),e.jsx(Xe,{children:y.map(Q=>e.jsx(Je,{children:Q},`prev-${Q}`))})]})})()]}),e.jsxs(je,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:d.blocked_domains_text,onChange:s=>N(t=>({...t,blocked_domains_text:s.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:d.allowed_domains_text,onChange:s=>N(t=>({...t,allowed_domains_text:s.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(Ye,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(K,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(Ue,{children:(A.suggested_apps||[]).map(s=>{const t=Dr.has(s.exe.toLowerCase());return e.jsxs(is,{type:"button","data-app-chip":s.exe,$active:t,$tone:"app",onClick:()=>n(s.exe),children:[t?e.jsx(te,{size:12}):e.jsx(le,{size:12}),e.jsx("span",{children:s.label})]},s.exe)})})]}),e.jsxs(je,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:d.blocked_apps_text,onChange:s=>N(t=>({...t,blocked_apps_text:s.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:d.allowed_apps_text,onChange:s=>N(t=>({...t,allowed_apps_text:s.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(Ye,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(Qe,{children:[e.jsx("input",{type:"checkbox",checked:d.enforce_browser_policies,onChange:s=>N(t=>({...t,enforce_browser_policies:s.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(Qe,{children:[e.jsx("input",{type:"checkbox",checked:d.enforce_hosts_file,onChange:s=>N(t=>({...t,enforce_hosts_file:s.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(Qe,{children:[e.jsx("input",{type:"checkbox",checked:d.enforce_process_guard,onChange:s=>N(t=>({...t,enforce_process_guard:s.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",disabled:d.busy,onClick:()=>N(null),children:"Cancelar"}),e.jsx(ne,{type:"submit","data-policy-save-btn":"true",disabled:d.busy,children:d.busy?"Salvando…":d.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),x&&e.jsx(Fe,{style:{zIndex:980},onClick:()=>!x.busy&&F(null),children:e.jsxs(Re,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:x.mode==="EDIT"?`Editar categoria — ${j(x.label)}`:"Nova categoria de sites"}),e.jsx(U,{type:"button",onClick:()=>!x.busy&&F(null),children:e.jsx(me,{size:14})})]}),e.jsxs("form",{onSubmit:Ve,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[x.error&&e.jsxs(be,{$type:"error",children:[e.jsx(Ae,{size:15}),e.jsx("span",{children:x.error})]}),e.jsxs(je,{children:[e.jsxs(K,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:x.label,onChange:s=>F(t=>({...t,label:s.target.value}))})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:x.description,onChange:s=>F(t=>({...t,description:s.target.value}))})]})]}),e.jsxs(K,{children:[e.jsxs("label",{children:["Sites nesta categoria (",x.domains.length,") — clique no × para remover"]}),x.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(Xe,{children:x.domains.map(s=>e.jsxs(Je,{children:[e.jsx("span",{children:s}),e.jsx("button",{type:"button","data-remove-cat-domain":s,"aria-label":`Remover ${s}`,onClick:()=>ce(s),children:"×"})]},`ed-${s}`))})]}),e.jsxs(K,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:x.addInput,onChange:s=>F(t=>({...t,addInput:s.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(_e,{type:"button","data-cat-add-btn":"true",onClick:Ee,children:[e.jsx(le,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",disabled:x.busy,onClick:()=>F(null),children:"Cancelar"}),e.jsx(ne,{type:"submit","data-category-save-btn":"true",disabled:x.busy,children:x.busy?"Salvando…":"Salvar categoria"})]})]})]})}),l&&e.jsx(Fe,{onClick:()=>!V&&v(null),children:e.jsxs(Re,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(U,{type:"button",onClick:()=>!V&&v(null),children:e.jsx(me,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:j(l.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",disabled:!!V,onClick:()=>v(null),children:"Cancelar"}),e.jsx(ne,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!V,onClick:Pe,children:"Excluir categoria"})]})]})}),w&&e.jsx(Fe,{onClick:()=>!D&&z(null),children:e.jsxs(Re,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(U,{type:"button",onClick:()=>!D&&z(null),children:e.jsx(me,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:j(w.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(U,{type:"button",disabled:D,onClick:()=>z(null),children:"Cancelar"}),e.jsx(ne,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:D,onClick:ir,children:D?"Excluindo…":"Excluir política"})]})]})})]})}const us=i.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ms=i.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Be=i.div`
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
`,Ze=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,er=i.div`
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
`,xr=i.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,hs=i.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,ve=i.div`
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
`,rr=i.label`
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
`,gs=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,ur=i.button`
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
`,mr=i.button`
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
`,hr=i.button`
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
`,gr=i.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":r==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":r==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":r==="info"?"#334155":"#166534"};
`,bs=i.div`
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
`,fs=i.ol`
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
`,ys=i.div`
  width: 100%;
  overflow-x: auto;
`,js=i.table`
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
`,_s=i.span`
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
`;function vs(r){if(!r)return"—";const a=new Date(r);return Number.isNaN(a.getTime())?"—":a.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function ws(r){if(r==null)return"Em andamento";const a=Math.max(0,Number(r));if(a<60)return`${a}s`;const S=Math.floor(a/60),b=a%60;return S<60?b>0?`${S}m ${b}s`:`${S}m`:`${Math.floor(S/60)}h ${S%60}m`}function Ss({token:r,currentUser:a,remoteSyncNonce:S=0}){const b=(a==null?void 0:a.role)==="ADMIN_N2",_=(a==null?void 0:a.role)==="ADMIN_N2"||(a==null?void 0:a.role)==="TECH_N1",[I,P]=c.useState(!0),[A,G]=c.useState(!1),[g,T]=c.useState(!1),[J,Z]=c.useState(null),[M,u]=c.useState(!1),[$,q]=c.useState(!1),[B,f]=c.useState({type:"",text:""}),[C,X]=c.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[d,N]=c.useState([]),[k,m]=c.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0}),w=c.useRef(!1),z=c.useRef(0),D=c.useCallback(h=>{w.current=!0,m(h)},[]),o=c.useCallback((h,{forceForm:E=!1}={})=>{if(h){if(E||!w.current){const L=h.config||{};m({is_enabled:!!Number(L.is_enabled),server_host:L.server_host||"",relay_host:L.relay_host||L.server_host||"",public_key:L.public_key||"",client_download_url:L.client_download_url||"",client_sha256:L.client_sha256||"",auto_install_client:!!Number(L.auto_install_client),rotate_password_after_session:L.rotate_password_after_session!==void 0?!!Number(L.rotate_password_after_session):!0}),E&&(w.current=!1)}h.summary&&X(h.summary),Array.isArray(h.recent_sessions)&&N(h.recent_sessions)}},[]),x=c.useCallback(async({forceForm:h=!1}={})=>{if(!r)return;const E=++z.current;P(!0);try{const L=await R.getRemoteConfig(r);if(E!==z.current)return;o(L,{forceForm:h})}catch(L){E===z.current&&f({type:"error",text:L.message})}finally{E===z.current&&P(!1)}},[r,o]);c.useEffect(()=>{x()},[x,S]);async function F(h){if(h.preventDefault(),!b)return;const E=++z.current;G(!0),f({type:"",text:""});try{const L=await R.updateRemoteConfig(r,{is_enabled:k.is_enabled,server_host:k.server_host.trim(),relay_host:(k.relay_host||k.server_host).trim(),public_key:k.public_key.trim(),client_download_url:k.client_download_url.trim(),client_sha256:k.client_sha256.trim(),auto_install_client:k.auto_install_client,rotate_password_after_session:k.rotate_password_after_session,default_access_mode:"UNATTENDED"});E>=z.current&&o(L,{forceForm:!0}),f({type:"ok",text:k.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(L){f({type:"error",text:L.message})}finally{G(!1)}}async function l(){if(_){T(!0),f({type:"",text:""});try{await R.downloadTechnicianSetupScript(r),f({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(h){f({type:"error",text:h.message})}finally{T(!1)}}}async function v(h){if(!(!_||!h)){Z(h);try{await R.endRemoteSession(r,h),await x(),f({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(E){f({type:"error",text:E.message})}finally{Z(null)}}}const V=!!(k.server_host.trim()&&k.public_key.trim()),ee="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return e.jsxs(us,{"data-remote-settings-section":"true",children:[e.jsxs(ms,{children:[e.jsxs(Be,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[C.ready_machines," / ",C.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(Be,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:C.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(Be,{$tone:C.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:C.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(Be,{$tone:C.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[C.pending_machines," / ",C.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),B.text&&e.jsx(gr,{$type:B.type,role:"status","data-remote-feedback":B.type,children:B.text}),e.jsxs(Ze,{children:[e.jsxs(er,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(zr,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs(mr,{type:"button",onClick:()=>u(h=>!h),children:[e.jsx(Mr,{size:13}),e.jsx("span",{children:M?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs(mr,{type:"button",onClick:()=>x({forceForm:!0}),disabled:I,children:[e.jsx(Pr,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(xr,{children:[!b&&e.jsx(gr,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),M&&e.jsxs(bs,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(hr,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var h;(h=navigator.clipboard)==null||h.writeText(ee).catch(()=>{}),q(!0),setTimeout(()=>q(!1),1600)},children:[$?e.jsx(te,{size:12}):e.jsx(Ar,{size:12}),e.jsx("span",{children:$?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:ee})]}),e.jsxs("form",{onSubmit:F,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(rr,{$checked:k.is_enabled,$disabled:!b,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:k.is_enabled,disabled:!b,onChange:h=>D(E=>({...E,is_enabled:h.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(hs,{children:[e.jsxs(ve,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!b,value:k.server_host,onChange:h=>D(E=>({...E,server_host:h.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(ve,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!b,value:k.relay_host,onChange:h=>D(E=>({...E,relay_host:h.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(ve,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!b,value:k.public_key,onChange:h=>D(E=>({...E,public_key:h.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(ve,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!b,value:k.client_download_url,onChange:h=>D(E=>({...E,client_download_url:h.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(ve,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!b,value:k.client_sha256,onChange:h=>D(E=>({...E,client_sha256:h.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(rr,{$checked:k.rotate_password_after_session,$disabled:!b,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:k.rotate_password_after_session,disabled:!b,onChange:h=>D(E=>({...E,rotate_password_after_session:h.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(rr,{$checked:k.auto_install_client,$disabled:!b,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:k.auto_install_client,disabled:!b,onChange:h=>D(E=>({...E,auto_install_client:h.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),b&&e.jsxs(gs,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Se,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(ur,{type:"submit",disabled:A,"data-remote-save-btn":"true",children:A?"Salvando...":"Salvar configuração"})]})]})]})]}),_&&e.jsxs(Ze,{"data-remote-tech-setup-card":"true",children:[e.jsxs(er,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(ur,{type:"button",disabled:!V||g,onClick:l,"data-remote-download-script-btn":"true",title:V?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(Tr,{size:14}),e.jsx("span",{children:g?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(xr,{children:e.jsxs(fs,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(Ze,{"data-remote-sessions-card":"true",children:[e.jsxs(er,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(tr,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[d.length," registro(s) recente(s)"]})]}),e.jsx(ys,{children:e.jsxs(js,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),_&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:d.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:_?7:6,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):d.map(h=>{const E=h.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:j(h.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[j(h.unit_name||""),h.sector_name?` · ${j(h.sector_name)}`:""]})]}),e.jsx("td",{children:j(h.user_name||"Operador")}),e.jsx("td",{children:h.reason?j(h.reason):"—"}),e.jsx("td",{className:"mono",children:vs(h.started_at)}),e.jsx("td",{className:"mono",children:ws(h.duration_seconds)}),e.jsx("td",{children:e.jsx(_s,{$bg:E?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:E?"#1D4ED8":"#1F513B",children:E?"Ativa":"Encerrada"})}),_&&e.jsx("td",{children:E?e.jsxs(hr,{type:"button",$danger:!0,disabled:J===h.session_uuid,onClick:()=>v(h.session_uuid),children:[e.jsx(Ge,{size:12}),e.jsx("span",{children:J===h.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},h.session_uuid||h.id)})})]})})]})]})}const ks=i.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,$s=i.div`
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
`,br=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,fr=i.div`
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
`,yr=i.button`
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
`,De=i.button`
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
`,Cs=i.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,jr=i.table`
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
`,Es=i.form`
  padding: 16px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ns=i.div`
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
`,Ps=i.div`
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
`,Rr=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}],_r={GLOBAL:"Global",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},zs={SCHEDULED_SHUTDOWN:{label:"Desligamento executado",tone:"ok"},USER_DEFERRED:{label:"Adiado pelo usuário",tone:"warn"},CANCELLED_ACTIVE_SESSION:{label:"Cancelado (em uso)",tone:"info"},SKIPPED_PROTECTED:{label:"Poupado (protegido)",tone:"muted"}},vr={id:null,name:"",scope_type:"GLOBAL",scope_id:"",shutdown_time:"18:30",days_of_week:[1,2,3,4,5],action_type:"SHUTDOWN",warning_minutes:5,allow_user_defer:!0,defer_minutes:60,max_defers_per_day:2,respect_unit_24h:!0,is_enabled:!0};function Br(r){if(Array.isArray(r)){const b=[...new Set(r.map(Number).filter(_=>_>=1&&_<=7))].sort((_,I)=>_-I);return b.length>0?b:[1,2,3,4,5]}const a=String(r||"").trim();if(!a)return[1,2,3,4,5];const S=[...new Set(a.split(",").map(b=>Number(b.trim())).filter(b=>b>=1&&b<=7))].sort((b,_)=>b-_);return S.length>0?S:[1,2,3,4,5]}function As(r){const a=Br(r);return a.join(",")==="1,2,3,4,5"?"Seg–Sex":a.join(",")==="1,2,3,4,5,6,7"?"Todos os dias":a.map(S=>{var b;return((b=Rr.find(_=>_.id===S))==null?void 0:b.label)||String(S)}).join(", ")}function Ts(r){return r.scope_type==="MACHINE"?r.machine_hostname||`Estação #${r.machine_id}`:r.scope_type==="SECTOR"?r.sector_name||`Setor #${r.sector_id}`:r.scope_type==="UNIT"?r.unit_name||`Unidade #${r.unit_id}`:"Toda a rede"}function Fs(r){if(!r)return"—";const a=new Date(r);return Number.isNaN(a.getTime())?String(r):a.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Rs({token:r,currentUser:a,units:S=[],allMachines:b=[],powerSyncNonce:_=0}){const I=(a==null?void 0:a.role)==="ADMIN_N2",[P,A]=c.useState([]),[G,g]=c.useState([]),[T,J]=c.useState(!0),[Z,M]=c.useState(!1),[u,$]=c.useState(vr),[q,B]=c.useState(!1),[f,C]=c.useState(null),X=c.useMemo(()=>{const o=new Map;for(const x of b)x.sector_id&&!o.has(Number(x.sector_id))&&o.set(Number(x.sector_id),{id:Number(x.sector_id),name:j(x.sector_name||`Setor #${x.sector_id}`),unitName:j(x.unit_name||"")});return[...o.values()].sort((x,F)=>x.name.localeCompare(F.name,"pt-BR"))},[b]),d=c.useCallback(async()=>{if(r)try{const o=await R.getPowerSchedules(r);A(Array.isArray(o.schedules)?o.schedules:[]),g(Array.isArray(o.recent_events)?o.recent_events:[])}catch(o){C({err:!0,text:o.message||"Falha ao carregar agendas de desligamento."})}finally{J(!1)}},[r]);c.useEffect(()=>{d()},[d,_]);function N(){C(null),$({...vr}),M(!0)}function k(o){C(null);const x=o.scope_type==="UNIT"?o.unit_id:o.scope_type==="SECTOR"?o.sector_id:o.scope_type==="MACHINE"?o.machine_id:"";$({id:o.id,name:o.name||"",scope_type:o.scope_type||"GLOBAL",scope_id:x?String(x):"",shutdown_time:o.shutdown_time||"18:30",days_of_week:Br(o.days_of_week),action_type:o.action_type||"SHUTDOWN",warning_minutes:Number(o.warning_minutes??5),allow_user_defer:!!o.allow_user_defer,defer_minutes:Number(o.defer_minutes??60),max_defers_per_day:Number(o.max_defers_per_day??2),respect_unit_24h:!!o.respect_unit_24h,is_enabled:!!o.is_enabled}),M(!0)}function m(o){$(x=>{const l=x.days_of_week.includes(o)?x.days_of_week.filter(v=>v!==o):[...x.days_of_week,o].sort((v,V)=>v-V);return{...x,days_of_week:l.length>0?l:x.days_of_week}})}async function w(o){if(o.preventDefault(),!(!I||q)){B(!0),C(null);try{const x=u.scope_id?Number(u.scope_id):null,F={name:u.name.trim(),scope_type:u.scope_type,unit_id:u.scope_type==="UNIT"?x:null,sector_id:u.scope_type==="SECTOR"?x:null,machine_id:u.scope_type==="MACHINE"?x:null,shutdown_time:u.shutdown_time,days_of_week:u.days_of_week,action_type:u.action_type,warning_minutes:Number(u.warning_minutes),allow_user_defer:!!u.allow_user_defer,defer_minutes:Number(u.defer_minutes),max_defers_per_day:Number(u.max_defers_per_day),respect_unit_24h:!!u.respect_unit_24h,is_enabled:!!u.is_enabled};u.id?(await R.updatePowerShutdownSchedule(r,u.id,F),C({err:!1,text:"Agenda de desligamento atualizada e sincronizada com os agentes."})):(await R.createPowerShutdownSchedule(r,F),C({err:!1,text:"Agenda de desligamento criada. Agentes v2.12+ sincronizam automaticamente."})),M(!1),await d()}catch(x){C({err:!0,text:x.message||"Não foi possível salvar a agenda."})}finally{B(!1)}}}async function z(o){if(I){C(null);try{await R.updatePowerShutdownSchedule(r,o.id,{is_enabled:!o.is_enabled}),await d()}catch(x){C({err:!0,text:x.message||"Falha ao alternar status da agenda."})}}}async function D(o){if(I){C(null);try{await R.deletePowerShutdownSchedule(r,o.id),C({err:!1,text:`Agenda "${o.name}" removida com sucesso.`}),await d()}catch(x){C({err:!0,text:x.message||"Falha ao excluir agenda."})}}}return e.jsxs(ks,{"data-power-schedules-section":"true",children:[e.jsxs($s,{children:[e.jsx(Se,{size:18,style:{flexShrink:0,marginTop:1}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Proteção automática ativa:"})," unidades marcadas como ",e.jsx("strong",{children:"24 horas (UPA/Hospital)"})," ","e equipamentos com chassi ",e.jsx("strong",{children:"Servidor"})," nunca são desligados automaticamente. Antes de executar, o agente exibe um ",e.jsx("strong",{children:"aviso com contagem regressiva"})," na tela e permite ao profissional clicar em"," ",e.jsx("strong",{children:"“Adiar”"})," caso ainda esteja em atendimento. Precedência:"," ",e.jsx("strong",{children:"Estação > Setor > Unidade > Global"}),"."]})]}),f&&e.jsx(Cs,{$err:f.err,children:f.text}),e.jsxs(br,{children:[e.jsxs(fr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Fr,{size:16})," Agendas de Desligamento Automático"]}),e.jsx("p",{children:"Programe horários fora do expediente para desligar ou hibernar estações automaticamente e reduzir a conta de luz."})]}),I&&e.jsxs(yr,{type:"button",onClick:N,"data-power-new-btn":"true",children:[e.jsx(le,{size:14}),e.jsx("span",{children:"Nova agenda"})]})]}),Z&&I&&e.jsxs(Es,{onSubmit:w,"data-power-schedule-form":"true",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("strong",{style:{fontSize:"0.84rem"},children:u.id?"Editar agenda de desligamento":"Criar nova agenda de desligamento"}),e.jsx(De,{type:"button",onClick:()=>M(!1),title:"Fechar formulário",children:e.jsx(me,{size:13})})]}),e.jsxs(Ns,{children:[e.jsxs("label",{className:"span2",children:["Nome da agenda",e.jsx("input",{type:"text",required:!0,"data-power-input":"name",placeholder:"Ex.: Desligamento Noturno USFs (18:30)",value:u.name,onChange:o=>$({...u,name:o.target.value})})]}),e.jsxs("label",{children:["Horário local (HH:MM)",e.jsx("input",{type:"time",required:!0,"data-power-input":"time",value:u.shutdown_time,onChange:o=>$({...u,shutdown_time:o.target.value})})]}),e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-power-input":"scope_type",value:u.scope_type,onChange:o=>$({...u,scope_type:o.target.value,scope_id:""}),children:[e.jsx("option",{value:"GLOBAL",children:"Global (toda a rede)"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"MACHINE",children:"Estação específica"})]})]}),u.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",_r[u.scope_type],")",e.jsxs("select",{required:!0,"data-power-input":"scope_id",value:u.scope_id,onChange:o=>$({...u,scope_id:o.target.value}),children:[e.jsx("option",{value:"",children:"Selecione..."}),u.scope_type==="UNIT"&&S.map(o=>e.jsxs("option",{value:o.id,children:[j(o.name)," (",j(o.neighborhood||"Ipojuca"),")"]},o.id)),u.scope_type==="SECTOR"&&X.map(o=>e.jsxs("option",{value:o.id,children:[o.name," — ",o.unitName]},o.id)),u.scope_type==="MACHINE"&&b.filter(o=>Number(o.is_revoked||0)!==1).map(o=>e.jsxs("option",{value:o.id,children:[o.hostname," (",j(o.unit_name||""),")"]},o.id))]})]}),e.jsxs("label",{children:["Ação no Windows",e.jsxs("select",{value:u.action_type,onChange:o=>$({...u,action_type:o.target.value}),children:[e.jsx("option",{value:"SHUTDOWN",children:"Desligar (economia total)"}),e.jsx("option",{value:"HIBERNATE",children:"Hibernar (preserva abas)"})]})]}),e.jsxs("label",{children:["Aviso prévio na tela (min)",e.jsx("input",{type:"number",min:1,max:30,value:u.warning_minutes,onChange:o=>$({...u,warning_minutes:Number(o.target.value)})})]}),e.jsxs("label",{children:["Adiamento (min) / Máx. por dia",e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("input",{type:"number",min:15,max:180,disabled:!u.allow_user_defer,value:u.defer_minutes,onChange:o=>$({...u,defer_minutes:Number(o.target.value)}),style:{width:"55%"}}),e.jsx("input",{type:"number",min:0,max:5,disabled:!u.allow_user_defer,value:u.max_defers_per_day,onChange:o=>$({...u,max_defers_per_day:Number(o.target.value)}),style:{width:"45%"}})]})]}),e.jsxs("label",{className:"full",children:["Dias da semana",e.jsx(Ps,{children:Rr.map(o=>e.jsx("button",{type:"button",className:u.days_of_week.includes(o.id)?"active":"",onClick:()=>m(o.id),children:o.label},o.id))})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:u.allow_user_defer,onChange:o=>$({...u,allow_user_defer:o.target.checked})}),"Permitir que o profissional clique em “Adiar” na bandeja se estiver em atendimento"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:u.respect_unit_24h,onChange:o=>$({...u,respect_unit_24h:o.target.checked})}),"Poupar automaticamente unidades 24h (UPA / Hospital / Maternidade)"]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:e.jsxs(yr,{type:"submit",disabled:q,"data-power-save-btn":"true",children:[e.jsx(te,{size:14}),e.jsx("span",{children:q?"Salvando...":u.id?"Salvar alterações":"Criar agenda"})]})})]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(jr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Horário & Dias"}),e.jsx("th",{children:"Aviso & Adiamento"}),e.jsx("th",{style:{textAlign:"right"},children:"PCs Alvo"}),e.jsx("th",{children:"Status"}),I&&e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:T?e.jsx("tr",{children:e.jsx("td",{colSpan:I?7:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Carregando agendas de desligamento..."})}):P.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:I?7:6,style:{textAlign:"center",padding:20,color:"#64748B"},children:["Nenhuma agenda de desligamento cadastrada. ",I?"Clique em “Nova agenda” para programar o desligamento fora do expediente.":""]})}):P.map(o=>e.jsxs("tr",{"data-power-schedule-row":o.id,children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:j(o.name)}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[o.action_type==="HIBERNATE"?"Hibernar":"Desligar",o.respect_unit_24h?" · Poupa 24h/UPA":""]})]}),e.jsxs("td",{children:[e.jsx(sr,{$tone:"info",children:_r[o.scope_type]||o.scope_type}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#475569",marginTop:2},children:j(Ts(o))})]}),e.jsxs("td",{children:[e.jsx("span",{className:"mono",style:{fontWeight:700,fontSize:"0.84rem"},children:o.shutdown_time}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B"},children:As(o.days_of_week)})]}),e.jsxs("td",{style:{fontSize:"0.73rem",color:"#475569"},children:["Aviso ",o.warning_minutes," min",e.jsx("div",{children:o.allow_user_defer?`Adiar ${o.defer_minutes} min (até ${o.max_defers_per_day}×/dia)`:"Sem adiamento"})]}),e.jsx("td",{className:"mono",style:{textAlign:"right",fontWeight:700},children:Number(o.affected_machines_count||0)}),e.jsx("td",{children:e.jsx(sr,{$tone:o.is_enabled?"ok":"muted",children:o.is_enabled?"Ativa":"Pausada"})}),I&&e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:5},children:[e.jsx(De,{type:"button","data-power-toggle":o.id,title:o.is_enabled?"Pausar agenda":"Reativar agenda",onClick:()=>z(o),children:o.is_enabled?e.jsx(Or,{size:12}):e.jsx(qr,{size:12})}),e.jsx(De,{type:"button",title:"Editar agenda",onClick:()=>k(o),children:e.jsx(we,{size:12})}),e.jsx(De,{type:"button",$danger:!0,title:"Excluir agenda",onClick:()=>D(o),children:e.jsx(qe,{size:12})})]})})]},o.id))})]})})]}),e.jsxs(br,{children:[e.jsx(fr,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(tr,{size:16})," Histórico de Desligamentos & Adiamentos"]}),e.jsx("p",{children:"Registro auditável das execuções automáticas e adiamentos solicitados pelos usuários nas unidades."})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(jr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Usuário / Detalhes"})]})}),e.jsx("tbody",{children:G.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Nenhum desligamento automático ou adiamento registrado até o momento."})}):G.slice(0,30).map(o=>{const x=zs[o.event_type]||{label:o.event_type,tone:"muted"};return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",style:{whiteSpace:"nowrap",fontSize:"0.73rem"},children:Fs(o.occurred_at||o.created_at)}),e.jsx("td",{style:{fontWeight:700},children:o.machine_hostname||o.hostname||`PC #${o.machine_id}`}),e.jsx("td",{style:{color:"#64748B"},children:j(o.unit_name||"—")}),e.jsx("td",{children:e.jsx(sr,{$tone:x.tone,children:x.label})}),e.jsx("td",{children:j(o.schedule_name||"—")}),e.jsx("td",{style:{color:"#475569",fontSize:"0.73rem"},children:[o.user_name?`Usuário: ${o.user_name}`:null,o.details].filter(Boolean).join(" · ")||"—"})]},o.id)})})]})})]})]})}const Bs=i.div`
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
`,wr=i.button`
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
`,Sr=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,kr=i.div`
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
`,Ds=i.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Is=i.div`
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
`,Ls=i.div`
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
`,Ms=i.div`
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
`,Os=i.button`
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
`,qs=i.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.25)":"rgba(31,122,84,0.25)"};
`,Hs=i.table`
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
`,ar={GREEN:0,YELLOW:.01885,RED_1:.04463,RED_2:.07877},Gs=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}];function Ws({token:r,currentUser:a,units:S=[],allMachines:b=[],initialSubTab:_="TARIFF",powerSyncNonce:I=0}){const P=(a==null?void 0:a.role)==="ADMIN_N2",[A,G]=c.useState(_||"TARIFF");c.useEffect(()=>{_&&G(_)},[_]);const[g,T]=c.useState({city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500",tariff_flag:"GREEN",flag_surcharge_brl:"0.00000",work_start_hour:7,work_end_hour:17,work_days:[1,2,3,4,5],include_network_devices:!0,co2_kg_per_kwh:"0.0385"}),[J,Z]=c.useState({}),[M,u]=c.useState(!1),[$,q]=c.useState(null),[B,f]=c.useState(null),C=c.useCallback(async()=>{if(r)try{const m=await R.getEnergySettings(r),w=m.settings||{};T({city_name:w.city_name||"Ipojuca - PE",utility_provider:w.utility_provider||"Neoenergia Pernambuco",kwh_tariff_brl:Number(w.kwh_tariff_brl??1.125).toFixed(5),tariff_flag:w.tariff_flag||"GREEN",flag_surcharge_brl:Number(w.flag_surcharge_brl??0).toFixed(5),work_start_hour:Number(w.work_start_hour??7),work_end_hour:Number(w.work_end_hour??17),work_days:String(w.work_days||"1,2,3,4,5").split(",").map(z=>Number(z.trim())).filter(z=>z>=1&&z<=7),include_network_devices:w.include_network_devices!==!1,co2_kg_per_kwh:Number(w.co2_kg_per_kwh??.0385).toFixed(4)}),Z(m.unit_overrides||{})}catch(m){f({err:!0,text:m.message})}},[r]);c.useEffect(()=>{C()},[C]);const X=Number(g.kwh_tariff_brl||0)+(g.tariff_flag==="CUSTOM"?Number(g.flag_surcharge_brl||0):ar[g.tariff_flag]||0),d=m=>{P&&T(w=>{const D=w.work_days.includes(m)?w.work_days.filter(o=>o!==m):[...w.work_days,m].sort((o,x)=>o-x);return{...w,work_days:D.length>0?D:[1]}})},N=async m=>{if(m.preventDefault(),!!P){u(!0),f(null);try{await R.updateEnergySettings(r,{city_name:g.city_name,utility_provider:g.utility_provider,kwh_tariff_brl:Number(g.kwh_tariff_brl),tariff_flag:g.tariff_flag,flag_surcharge_brl:g.tariff_flag==="CUSTOM"?Number(g.flag_surcharge_brl):ar[g.tariff_flag]||0,work_start_hour:Number(g.work_start_hour),work_end_hour:Number(g.work_end_hour),work_days:g.work_days.join(","),include_network_devices:g.include_network_devices,co2_kg_per_kwh:Number(g.co2_kg_per_kwh)}),f({err:!1,text:"Tarifa municipal e expediente salvos. Os custos do painel foram recalculados."}),await C()}catch(w){f({err:!0,text:w.message})}finally{u(!1)}}},k=async(m,w)=>{if(P){q(m),f(null);try{const z=J[m]||{};await R.updateUnitEnergySettings(r,m,{...z,is_24h:w}),f({err:!1,text:`Regime de expediente da unidade atualizado (${w?"24 horas":"horário comercial"}).`}),await C()}catch(z){f({err:!0,text:z.message})}finally{q(null)}}};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},"data-energy-settings":"true",children:[e.jsxs(Bs,{children:[e.jsxs(wr,{type:"button","data-energy-settings-tab":"TARIFF",$active:A==="TARIFF",onClick:()=>G("TARIFF"),children:[e.jsx(Ge,{size:13}),e.jsx("span",{children:"Tarifa & Expediente"})]}),e.jsxs(wr,{type:"button","data-energy-settings-tab":"SHUTDOWN",$active:A==="SHUTDOWN",onClick:()=>G("SHUTDOWN"),children:[e.jsx(Fr,{size:13}),e.jsx("span",{children:"Desligamento Automático"})]})]}),A==="SHUTDOWN"?e.jsx(Rs,{token:r,currentUser:a,units:S,allMachines:b,powerSyncNonce:I}):e.jsxs(e.Fragment,{children:[e.jsxs(Sr,{children:[e.jsxs(kr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Ge,{size:16})," Tarifa Elétrica & Expediente Padrão"]}),e.jsx("p",{children:"Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente."})]}),e.jsxs("div",{style:{padding:"6px 12px",borderRadius:8,background:"rgba(45,106,79,0.1)",color:"#166534",fontFamily:"monospace",fontWeight:700,fontSize:"0.84rem"},children:["Tarifa efetiva: R$ ",X.toFixed(5)," / kWh"]})]}),e.jsxs(Ds,{children:[B&&e.jsx(qs,{$err:B.err,children:B.text}),e.jsxs(Ls,{children:[e.jsx("strong",{children:"Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):"}),e.jsx("button",{type:"button",disabled:!P,onClick:()=>T(m=>({...m,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500"})),children:"Com impostos (~R$ 1,125/kWh)"}),e.jsx("button",{type:"button",disabled:!P,onClick:()=>T(m=>({...m,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"0.84400"})),children:"Base ANEEL s/ tributos (R$ 0,844/kWh)"})]}),e.jsxs("form",{onSubmit:N,children:[e.jsxs(Is,{children:[e.jsxs("label",{children:["Cidade / Município",e.jsx("input",{disabled:!P,value:g.city_name,onChange:m=>T({...g,city_name:m.target.value})})]}),e.jsxs("label",{children:["Concessionária",e.jsx("input",{disabled:!P,value:g.utility_provider,onChange:m=>T({...g,utility_provider:m.target.value})})]}),e.jsxs("label",{children:["Tarifa base (R$ / kWh)",e.jsx("input",{"data-energy-input":"tariff",type:"number",step:"0.00001",min:"0.05",max:"10",disabled:!P,value:g.kwh_tariff_brl,onChange:m=>T({...g,kwh_tariff_brl:m.target.value})})]}),e.jsxs("label",{children:["Bandeira tarifária ANEEL",e.jsxs("select",{"data-energy-input":"flag",disabled:!P,value:g.tariff_flag,onChange:m=>{const w=m.target.value;T({...g,tariff_flag:w,flag_surcharge_brl:w==="CUSTOM"?g.flag_surcharge_brl:Number(ar[w]||0).toFixed(5)})},children:[e.jsx("option",{value:"GREEN",children:"Verde (+R$ 0,00000 / kWh)"}),e.jsx("option",{value:"YELLOW",children:"Amarela (+R$ 0,01885 / kWh)"}),e.jsx("option",{value:"RED_1",children:"Vermelha Patamar 1 (+R$ 0,04463 / kWh)"}),e.jsx("option",{value:"RED_2",children:"Vermelha Patamar 2 (+R$ 0,07877 / kWh)"}),e.jsx("option",{value:"CUSTOM",children:"Adicional personalizado"})]})]}),g.tariff_flag==="CUSTOM"&&e.jsxs("label",{children:["Adicional de bandeira (R$ / kWh)",e.jsx("input",{type:"number",step:"0.00001",min:"0",max:"2",disabled:!P,value:g.flag_surcharge_brl,onChange:m=>T({...g,flag_surcharge_brl:m.target.value})})]}),e.jsxs("label",{children:["Início do expediente padrão (hora)",e.jsx("input",{type:"number",min:0,max:23,disabled:!P,value:g.work_start_hour,onChange:m=>T({...g,work_start_hour:Number(m.target.value)})})]}),e.jsxs("label",{children:["Fim do expediente padrão (hora)",e.jsx("input",{type:"number",min:1,max:24,disabled:!P,value:g.work_end_hour,onChange:m=>T({...g,work_end_hour:Number(m.target.value)})})]}),e.jsxs("label",{className:"full",children:["Dias úteis padrão",e.jsx(Ms,{children:Gs.map(m=>e.jsx("button",{type:"button",disabled:!P,className:g.work_days.includes(m.id)?"active":"",onClick:()=>d(m.id),children:m.label},m.id))})]}),e.jsxs("label",{children:["Fator de emissão CO₂ (kg / kWh · Brasil SIN)",e.jsx("input",{type:"number",step:"0.0001",min:"0",max:"2",disabled:!P,value:g.co2_kg_per_kwh,onChange:m=>T({...g,co2_kg_per_kwh:m.target.value})})]}),e.jsxs("label",{className:"check-row",style:{alignSelf:"end",paddingBottom:8},children:[e.jsx("input",{type:"checkbox",disabled:!P,checked:g.include_network_devices,onChange:m=>T({...g,include_network_devices:m.target.checked})}),"Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades"]})]}),P&&e.jsx("div",{style:{marginTop:16,display:"flex",justifyContent:"flex-end"},children:e.jsxs(Os,{type:"submit",disabled:M,"data-energy-save-btn":"true",children:[e.jsx(te,{size:14})," ",M?"Salvando...":"Salvar tarifa e expediente"]})})]})]})]}),e.jsxs(Sr,{children:[e.jsx(kr,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Regime de Funcionamento por Unidade (24h × Comercial)"}),e.jsxs("p",{children:["Marque UPAs, maternidades ou unidades de plantão como ",e.jsx("strong",{children:"24 horas"})," para que o turno noturno não seja classificado como desperdício fora do expediente."]})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Hs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{children:"Regime atual"}),e.jsx("th",{style:{textAlign:"right"},children:"Operação 24h"})]})}),e.jsx("tbody",{children:S.map(m=>{const z=!!(J[m.id]||{}).is_24h;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:j(m.name)}),e.jsx("td",{style:{color:"#64748B"},children:j(m.neighborhood||"Ipojuca")}),e.jsx("td",{children:z?"Plantão 24 horas (7 dias/semana)":`Padrão (${g.work_start_hour}h–${g.work_end_hour}h)`}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,cursor:P?"pointer":"default"},children:[e.jsx("input",{type:"checkbox","data-unit-24h-toggle":m.id,disabled:!P||$===m.id,checked:z,onChange:D=>k(m.id,D.target.checked)}),e.jsx("span",{style:{fontSize:"0.74rem",fontWeight:600},children:"24h"})]})})]},m.id)})})]})})]})]})]})}const $r={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"},Vs=i.div`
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
`,Us=i.div`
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
`,Ks=i.div`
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
`,Ys=i.nav`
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
`,xe=i.button`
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
`,Qs=i.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Ie=i.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Le=i.div`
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
`,Cr=i.div`
  padding: 20px;

  @media (max-width: 639px) {
    padding: 14px;
  }
`,Xs=i.div`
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
`,Js=i.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,se=i.div`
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
`,or=i.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":"#166534"};
`,Me=i.button`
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
`,Zs=i.button`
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
`,Er=i.div`
  width: 100%;
  overflow-x: auto;
`,Nr=i.table`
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
`,Oe=i.span`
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
`,ue=i.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,$accent:a,theme:S})=>r?S.colors.status.CRITICAL:a?S.colors.brandPrimary:S.colors.textSecondary};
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
`,ea=i.div`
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
`,ra=i.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,sa=i.div`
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
`;function aa(r){const a=String(r||"OP").trim().split(/\s+/).filter(Boolean);return a.length===0?"OP":a.length===1?a[0].slice(0,2).toUpperCase():`${a[0][0]}${a[a.length-1][0]}`.toUpperCase()}function ta({token:r,currentUser:a,units:S=[],allMachines:b=[],agentInfo:_=null,onDownloadAgent:I,onRevokeMachine:P,initialSection:A=null,energyInitialSubTab:G="TARIFF",policySyncNonce:g=0,remoteSyncNonce:T=0,powerSyncNonce:J=0,policyTargetMachine:Z=null,onClearPolicyTarget:M=null}){var Ne,Pe,ze;const u=(a==null?void 0:a.role)==="ADMIN_N2",[$,q]=c.useState(A||(u?"USERS":"ACCOUNT"));c.useEffect(()=>{A&&q(A)},[A]);const[B,f]=c.useState({current:"",next:"",confirm:""}),[C,X]=c.useState({current:!1,next:!1,confirm:!1}),[d,N]=c.useState(!1),[k,m]=c.useState({type:"",text:""}),[w,z]=c.useState([]),[D,o]=c.useState(!1),[x,F]=c.useState({type:"",text:""}),[l,v]=c.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[V,ee]=c.useState(""),[h,E]=c.useState("ALL"),[L,he]=c.useState(null),[ke,$e]=c.useState(!1),ie=c.useCallback(async()=>{if(!(!r||!u)){o(!0);try{const n=await R.getUsers(r);z(n.users||[])}catch(n){F({type:"error",text:n.message||"Falha ao carregar usuários."})}finally{o(!1)}}},[r,u]);c.useEffect(()=>{u&&ie()},[u,ie]);async function We(n){if(n.preventDefault(),m({type:"",text:""}),B.next.length<8){m({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(B.next!==B.confirm){m({type:"error",text:"A confirmação da nova senha não confere."});return}N(!0);try{const p=await R.changePassword(r,{currentPassword:B.current,newPassword:B.next});f({current:"",next:"",confirm:""}),m({type:"success",text:p.message||"Senha atualizada com sucesso."})}catch(p){m({type:"error",text:p.message||"Não foi possível alterar a senha."})}finally{N(!1)}}function re(){v(n=>({...n,mode:null,target:null,error:"",busy:!1}))}async function Ce(n){if(n.preventDefault(),v(p=>({...p,error:""})),l.mode==="CREATE"){if(!l.name.trim()||!l.email.trim()){v(p=>({...p,error:"Nome e e-mail são obrigatórios."}));return}if(l.password.length<8){v(p=>({...p,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}v(p=>({...p,busy:!0}));try{await R.createUser(r,{name:l.name.trim(),email:l.email.trim(),role:l.role,password:l.password}),await ie(),F({type:"success",text:`Conta ${l.email.trim()} criada com sucesso.`}),re()}catch(p){v(H=>({...H,busy:!1,error:p.message}))}return}if(l.mode==="EDIT"&&l.target){v(p=>({...p,busy:!0}));try{await R.updateUser(r,l.target.id,{name:l.name.trim(),role:l.role,is_active:l.isActive?1:0}),await ie(),F({type:"success",text:`Usuário ${l.target.email} atualizado.`}),re()}catch(p){v(H=>({...H,busy:!1,error:p.message}))}return}if(l.mode==="RESET_PW"&&l.target){if(l.password.length<8){v(p=>({...p,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(l.password!==l.confirmPassword){v(p=>({...p,error:"A confirmação da nova senha não confere."}));return}v(p=>({...p,busy:!0}));try{await R.updateUser(r,l.target.id,{password:l.password}),F({type:"success",text:`Senha de ${l.target.email} redefinida com sucesso.`}),re()}catch(p){v(H=>({...H,busy:!1,error:p.message}))}return}if(l.mode==="DELETE"&&l.target){v(p=>({...p,busy:!0}));try{await R.deleteUser(r,l.target.id),await ie(),F({type:"success",text:`Conta ${l.target.email} removida do sistema.`}),re()}catch(p){v(H=>({...H,busy:!1,error:p.message}))}}}const Ee=c.useMemo(()=>{const n=V.trim().toLowerCase();return b.filter(p=>{const H=!!Number(p.is_revoked);return!(h==="REVOKED"&&!H||h==="ACTIVE"&&H||n&&![p.hostname,p.ip_address,p.unit_name,p.sector_name,p.agent_version].map(Y=>j(String(Y||"")).toLowerCase()).join(" ").includes(n))})},[b,h,V]),ce=b.filter(n=>!!Number(n.is_revoked)).length;async function Ve(n){if(P){he(n.id);try{await P(n.id,!Number(n.is_revoked))}finally{he(null)}}}return e.jsxs(Vs,{children:[e.jsxs(Us,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(Ks,{children:[e.jsxs(Ys,{"aria-label":"Seções de configurações",children:[e.jsxs(xe,{type:"button",$active:$==="ACCOUNT",onClick:()=>q("ACCOUNT"),children:[e.jsx(lr,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),u&&e.jsxs(e.Fragment,{children:[e.jsxs(xe,{type:"button",$active:$==="USERS",onClick:()=>q("USERS"),children:[e.jsx(Hr,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(xe,{type:"button",$active:$==="AGENTS",onClick:()=>q("AGENTS"),children:[e.jsx(Se,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(xe,{type:"button","data-settings-nav":"POLICIES",$active:$==="POLICIES",onClick:()=>q("POLICIES"),children:[e.jsx(He,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),e.jsxs(xe,{type:"button","data-settings-nav":"REMOTE",$active:$==="REMOTE",onClick:()=>q("REMOTE"),children:[e.jsx(zr,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]}),e.jsxs(xe,{type:"button","data-settings-nav":"ENERGY",$active:$==="ENERGY",onClick:()=>q("ENERGY"),children:[e.jsx(Ge,{size:15}),e.jsx("span",{children:"Energia e Tarifa"})]})]}),e.jsxs(Qs,{children:[$==="ACCOUNT"&&e.jsxs(Ie,{children:[e.jsx(Le,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(Cr,{children:[e.jsxs(Xs,{children:[e.jsx("span",{className:"avatar",children:aa(a==null?void 0:a.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:j((a==null?void 0:a.name)||"Operador")}),e.jsxs("span",{className:"email",children:[a==null?void 0:a.email," · ",$r[a==null?void 0:a.role]||(a==null?void 0:a.role)]})]})]}),e.jsxs(Js,{onSubmit:We,children:[e.jsxs(se,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:C.current?"text":"password",autoComplete:"current-password",required:!0,value:B.current,onChange:n=>f(p=>({...p,current:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>X(n=>({...n,current:!n.current})),children:C.current?e.jsx(ge,{size:15}):e.jsx(de,{size:15})})]})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:C.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:B.next,onChange:n=>f(p=>({...p,next:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>X(n=>({...n,next:!n.next})),children:C.next?e.jsx(ge,{size:15}):e.jsx(de,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:C.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:B.confirm,onChange:n=>f(p=>({...p,confirm:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>X(n=>({...n,confirm:!n.confirm})),children:C.confirm?e.jsx(ge,{size:15}):e.jsx(de,{size:15})})]})]}),k.text&&e.jsx(or,{$type:k.type,children:k.text}),e.jsx("div",{children:e.jsx(Me,{type:"submit",disabled:d,children:d?"Salvando...":"Atualizar senha"})})]})]})]}),$==="USERS"&&u&&e.jsxs(Ie,{children:[e.jsxs(Le,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Me,{type:"button",onClick:()=>{F({type:"",text:""}),v({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(le,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),x.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(or,{$type:x.type,children:x.text})}),e.jsx(Er,{children:e.jsxs(Nr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:D?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):w.map(n=>{const p=Number(n.id)===Number(a==null?void 0:a.id),H=!!Number(n.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[j(n.name),p&&e.jsx(Oe,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:n.email}),e.jsx("td",{children:e.jsx(Oe,{$bg:n.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":n.role==="TECH_N1"?"rgba(180,83,9,0.10)":"rgba(100,116,139,0.11)",$color:n.role==="ADMIN_N2"?"#2D6A4F":n.role==="TECH_N1"?"#B45309":"#475569",children:$r[n.role]||n.role})}),e.jsx("td",{children:e.jsx(Oe,{$bg:H?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:H?"#2D6A4F":"#64748B",children:H?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(ue,{type:"button",onClick:()=>v({mode:"EDIT",target:n,name:j(n.name),email:n.email,role:n.role,isActive:H,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(we,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(ue,{type:"button",$accent:!0,onClick:()=>v({mode:"RESET_PW",target:n,name:j(n.name),email:n.email,role:n.role,isActive:H,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(lr,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(ue,{type:"button",$danger:!0,disabled:p,title:p?"Você não pode excluir sua própria conta logada":`Excluir conta ${n.email}`,onClick:()=>v({mode:"DELETE",target:n,name:j(n.name),email:n.email,role:n.role,isActive:H,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(qe,{size:12})})]})})]},n.id)})})]})})]}),$==="AGENTS"&&u&&e.jsxs(e.Fragment,{children:[e.jsxs(Ie,{children:[e.jsxs(Le,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(Me,{type:"button",onClick:I,children:[e.jsx(Tr,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(Cr,{children:e.jsxs(ea,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(_==null?void 0:_.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:_!=null&&_.size_bytes?`${(_.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:_!=null&&_.sha256?`${_.sha256.slice(0,20)}...`:"—"}),(_==null?void 0:_.sha256)&&e.jsx(ue,{type:"button",onClick:()=>{var n;(n=navigator.clipboard)==null||n.writeText(_.sha256).catch(()=>{}),$e(!0),setTimeout(()=>$e(!1),1400)},children:ke?e.jsx(te,{size:12}):e.jsx(Ar,{size:12})})]})]})]})})]}),e.jsxs(Ie,{children:[e.jsxs(Le,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:ce===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${ce} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(Gr,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:V,onChange:n=>ee(n.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:h,onChange:n=>E(n.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",b.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",ce,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",b.length-ce,")"]})]})]})]}),e.jsx(Er,{children:e.jsxs(Nr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:Ee.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):Ee.map(n=>{const p=!!Number(n.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.hostname}),e.jsxs("td",{children:[j(n.unit_name||"—")," ·"," ",j(n.sector_name||"—")]}),e.jsx("td",{className:"mono",children:n.agent_version||"—"}),e.jsx("td",{children:e.jsx(Oe,{$bg:p?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:p?"#C81E1E":"#2D6A4F",children:p?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(ue,{type:"button",$danger:!p,$accent:p,disabled:L===n.id,onClick:()=>Ve(n),children:[p?e.jsx(Se,{size:12}):e.jsx(He,{size:12}),e.jsx("span",{children:p?"Reativar acesso":"Revogar agente"})]})})]},n.id)})})]})})]})]}),$==="POLICIES"&&e.jsx(xs,{token:r,isAdmin:u,units:S,allMachines:b,policySyncNonce:g,presetMachine:Z,onClearPresetMachine:M}),$==="REMOTE"&&e.jsx(Ss,{token:r,currentUser:a,remoteSyncNonce:T}),$==="ENERGY"&&e.jsx(Ws,{token:r,currentUser:a,units:S,allMachines:b,initialSubTab:G,powerSyncNonce:J})]})]}),l.mode&&e.jsx(ra,{onClick:()=>!l.busy&&re(),children:e.jsxs(sa,{onClick:n=>n.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[l.mode==="CREATE"&&"Novo operador",l.mode==="EDIT"&&`Editar ${(Ne=l.target)==null?void 0:Ne.email}`,l.mode==="RESET_PW"&&`Redefinir senha — ${(Pe=l.target)==null?void 0:Pe.email}`,l.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(ue,{type:"button",onClick:re,"aria-label":"Fechar",children:e.jsx(me,{size:13})})]}),e.jsxs("form",{onSubmit:Ce,style:{display:"flex",flexDirection:"column",gap:13},children:[(l.mode==="CREATE"||l.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:l.name,onChange:n=>v(p=>({...p,name:n.target.value}))})]}),l.mode==="CREATE"&&e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:l.email,onChange:n=>v(p=>({...p,email:n.target.value}))})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:l.role,onChange:n=>v(p=>({...p,role:n.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"})]})]}),l.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:l.isActive,onChange:n=>v(p=>({...p,isActive:n.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),l.mode==="CREATE"&&e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:l.showPassword?"text":"password",required:!0,minLength:8,value:l.password,onChange:n=>v(p=>({...p,password:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>v(n=>({...n,showPassword:!n.showPassword})),children:l.showPassword?e.jsx(ge,{size:15}):e.jsx(de,{size:15})})]})]})]}),l.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:l.showPassword?"text":"password",required:!0,minLength:8,value:l.password,onChange:n=>v(p=>({...p,password:n.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>v(n=>({...n,showPassword:!n.showPassword})),children:l.showPassword?e.jsx(ge,{size:15}):e.jsx(de,{size:15})})]})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:l.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:l.confirmPassword,onChange:n=>v(p=>({...p,confirmPassword:n.target.value}))})]})]}),l.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(ze=l.target)==null?void 0:ze.email}),"? Essa operação é registrada na trilha de auditoria."]}),l.error&&e.jsx(or,{$type:"error",children:l.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Zs,{type:"button",disabled:l.busy,onClick:re,children:"Cancelar"}),e.jsx(Me,{type:"submit",$danger:l.mode==="DELETE",disabled:l.busy,children:l.busy?"Processando...":l.mode==="CREATE"?"Criar conta":l.mode==="EDIT"?"Salvar alterações":l.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{ta as SettingsView};
