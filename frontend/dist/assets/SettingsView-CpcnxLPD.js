import{r as p,A as T,f as S,B as ze,j as e,H as ra,L as Se,ab as Ae,l as We,o as ca,aa as Ve,u as pa,ac as tr,a6 as ir,U as ge,m as $r,T as $e,ai as ke,h as n,aj as aa,ak as ua,a9 as oa,a1 as sa,ah as ta,n as Te,C as xa,I as ia,al as ma,_ as ha,am as zr,an as ga,ad as ba,ao as Be,ap as fa,E as ya}from"./index-3J4qNXwf.js";import{R as ja}from"./RemoteRecordingPlayerModal-DMwyM6W9.js";const _a={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},Ar={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},va=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,wa=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Xe=n.div`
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
`,Sa=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,ka=n.div`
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
`,$a=n.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Ca=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,Ea=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Na=n.button`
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
`,je=n.button`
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
`,ee=n.button`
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
`,Ie=n.div`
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
`,Pa=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,za=n.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:r,theme:o})=>r?"#F8F9F7":o.colors.bgSurface};
  opacity: ${({$paused:r})=>r?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Aa=n.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ta=n.div`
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
`,Oe=n.span`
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
`,lr=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Me=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:r})=>r==="allow"?"rgba(45, 106, 79, 0.10)":r==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:r})=>r==="allow"?"#1F513B":r==="app"?"#9A3412":"#991B1B"};
`,dr=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Fa=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:r})=>r.colors.textMuted};
`,Ra=n.div`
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
`,Je=n.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,er=n.div`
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
`,Le=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,oe=n.div`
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
`,cr=n.div`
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
`,Da=n.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:r,$tone:o,theme:k})=>r?o==="app"?"#B45309":k.colors.brandPrimary:k.colors.borderSubtle};
  background: ${({$active:r,$tone:o,theme:k})=>r?o==="app"?"rgba(180, 83, 9, 0.12)":k.colors.brandPrimarySubtle:"#FFFFFF"};
  color: ${({$active:r,$tone:o,theme:k})=>r?o==="app"?"#9A3412":k.colors.brandPrimary:k.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
  }
`,pr=n.label`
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
`,Ba=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,Tr=n.button`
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
`,Ia=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,Oa=n.article`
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
`,ur=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,xr=n.span`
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
`,Ma=n.div`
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
`,La=n.div`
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
`,qe=n.button`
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
`;function Fr(r=null){return r?{mode:"CREATE",id:null,name:`Política — ${r.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(r.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function he(r){return String(r||"").split(/[\n,;]+/).map(o=>o.trim()).filter(Boolean)}function qa({token:r,isAdmin:o,units:k=[],allMachines:x=[],policySyncNonce:C=0,presetMachine:O=null,onClearPresetMachine:R=null}){const[L,V]=p.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[j,M]=p.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[se,te]=p.useState(!1),[K,h]=p.useState("POLICIES"),[D,X]=p.useState("ALL"),[B,E]=p.useState({type:"",text:""}),[y,g]=p.useState(null),[c,P]=p.useState(null),[H,m]=p.useState(null),[N,q]=p.useState(null),[Y,U]=p.useState(!1),[F,b]=p.useState(null),[s,_]=p.useState(null),[I,z]=p.useState(null),u=p.useCallback(async()=>{if(r){te(!0);try{const[a,i]=await Promise.all([T.getPolicyCatalog(r),T.getPolicies(r)]);a&&V(a),i&&M(i)}catch(a){E({type:"error",text:a.message||"Falha ao carregar políticas de bloqueio."})}finally{te(!1)}}},[r]);p.useEffect(()=>{u()},[u,C]),p.useEffect(()=>{O&&o&&(P(Fr(O)),R&&R())},[O,o,R]);const v=p.useMemo(()=>{const a=[];for(const i of k||[])for(const w of i.sectors||[])a.push({id:w.id,name:S(w.name),unitName:S(i.name),floorLevel:Number(w.floor_level||1)});return ze(a,i=>`${i.unitName} ${i.name}`)},[k]),Z=p.useMemo(()=>{const a=new Map;for(const i of L.categories||[])a.set(i.key,i.label);return a},[L.categories]),ue=p.useMemo(()=>{const a=j.policies||[];return D==="ALL"?a:a.filter(i=>i.scope_type===D)},[j.policies,D]);function de(){E({type:"",text:""}),m(null),P(Fr())}function Fe(a){E({type:"",text:""}),m(null),P({mode:"EDIT",id:a.id,name:a.name||"",description:a.description||"",scope_type:a.scope_type||"GLOBAL",scope_id:a.scope_id?String(a.scope_id):"",is_enabled:Number(a.is_enabled)===1,block_categories:Array.isArray(a.block_categories)?[...a.block_categories]:[],blocked_domains_text:(a.blocked_domains||[]).join(`
`),allowed_domains_text:(a.allowed_domains||[]).join(`
`),blocked_apps_text:(a.blocked_apps||[]).join(`
`),allowed_apps_text:(a.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(a.enforce_browser_policies??1)===1,enforce_hosts_file:Number(a.enforce_hosts_file??1)===1,enforce_process_guard:Number(a.enforce_process_guard??1)===1,busy:!1,error:""})}function Ce(){P(a=>{if(!a)return a;const i=(L.categories||[]).map(w=>w.key);return{...a,block_categories:i}})}function be(){P(a=>a&&{...a,block_categories:[]})}function d(){E({type:"",text:""}),b({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function f(a){E({type:"",text:""}),b({mode:"EDIT",key:a.key,label:a.label||"",description:a.description||"",domains:Array.isArray(a.domains)?[...a.domains]:[],addInput:"",is_system:!!a.is_system,busy:!1,error:""})}function A(){b(a=>{if(!a)return a;const i=he(a.addInput).map(G=>G.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),w=[...new Set([...a.domains,...i.filter(Boolean)])].sort();return{...a,domains:w,addInput:"",error:""}})}function ce(a){b(i=>i&&{...i,domains:i.domains.filter(w=>w!==a)})}async function fe(a){var G,J,ae,Qe;if(a.preventDefault(),!F||!o)return;const i=he(F.addInput),w=[...new Set([...F.domains,...i])];b(ie=>({...ie,busy:!0,error:""}));try{const ie={label:F.label.trim(),description:F.description.trim(),domains:w},W=F.mode==="EDIT"?await T.updatePolicyCategory(r,F.key,ie):await T.createPolicyCategory(r,ie);W!=null&&W.catalog&&V(W.catalog),W!=null&&W.overview&&M(W.overview),E({type:"success",text:F.mode==="EDIT"?`Categoria "${ie.label}" atualizada (${((J=(G=W==null?void 0:W.category)==null?void 0:G.domains)==null?void 0:J.length)||w.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${ie.label}" criada com ${((Qe=(ae=W==null?void 0:W.category)==null?void 0:ae.domains)==null?void 0:Qe.length)||w.length} sites.`}),b(null)}catch(ie){b(W=>({...W,busy:!1,error:ie.message||"Erro ao salvar categoria."}))}}async function Ke(a){if(o){z(a.key),E({type:"",text:""});try{const i=await T.resetPolicyCategory(r,a.key);i!=null&&i.catalog&&V(i.catalog),i!=null&&i.overview&&M(i.overview),E({type:"success",text:`Categoria "${a.label}" restaurada para os sites padrão de fábrica.`})}catch(i){E({type:"error",text:i.message||"Falha ao restaurar categoria."})}finally{z(null)}}}async function xe(){if(!(!s||!o)){z(s.key);try{const a=await T.deletePolicyCategory(r,s.key);a!=null&&a.catalog&&V(a.catalog),a!=null&&a.overview&&M(a.overview),E({type:"success",text:`Categoria personalizada "${s.label}" excluída.`}),_(null)}catch(a){E({type:"error",text:a.message||"Não foi possível excluir a categoria."}),_(null)}finally{z(null)}}}function Ue(a){P(i=>{if(!i)return i;const w=i.block_categories.includes(a);return{...i,block_categories:w?i.block_categories.filter(G=>G!==a):[...i.block_categories,a]}})}function Ee(a){P(i=>{if(!i)return i;const w=he(i.blocked_apps_text).map(ae=>ae.toLowerCase()),G=a.toLowerCase(),J=w.includes(G)?w.filter(ae=>ae!==G):[...w,G];return{...i,blocked_apps_text:J.join(`
`)}})}async function ye(a){if(o){g(a.id),E({type:"",text:""});try{const i=Number(a.is_enabled)!==1,w=await T.updatePolicy(r,a.id,{is_enabled:i});w!=null&&w.overview&&M(w.overview),E({type:"success",text:i?`Política "${a.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${a.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(i){E({type:"error",text:i.message||"Falha ao alternar status da política."})}finally{g(null)}}}async function Ye(a){if(a.preventDefault(),!c||!o)return;P(w=>({...w,busy:!0,error:""}));const i={name:c.name.trim(),description:c.description.trim()||null,scope_type:c.scope_type,scope_id:c.scope_type==="GLOBAL"?null:Number(c.scope_id||0),is_enabled:c.is_enabled,block_categories:c.block_categories,blocked_domains:he(c.blocked_domains_text),allowed_domains:he(c.allowed_domains_text),blocked_apps:he(c.blocked_apps_text),allowed_apps:he(c.allowed_apps_text),enforce_browser_policies:c.enforce_browser_policies,enforce_hosts_file:c.enforce_hosts_file,enforce_process_guard:c.enforce_process_guard};try{const w=c.mode==="EDIT"&&c.id?await T.updatePolicy(r,c.id,i):await T.createPolicy(r,i);w!=null&&w.overview?M(w.overview):await u(),E({type:"success",text:c.mode==="EDIT"?`Política "${i.name}" atualizada e enfileirada para sincronização.`:`Política "${i.name}" criada. Os agentes Windows aplicarão automaticamente.`}),P(null)}catch(w){P(G=>({...G,busy:!1,error:w.message||"Erro ao salvar política."}))}}async function nr(){if(!(!N||!o)){U(!0);try{const a=await T.deletePolicy(r,N.id);a!=null&&a.overview?M(a.overview):await u(),E({type:"success",text:`Política "${N.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),q(null)}catch(a){E({type:"error",text:a.message||"Erro ao excluir política."})}finally{U(!1)}}}const re=j.summary||{},Q=p.useMemo(()=>new Set(he(c==null?void 0:c.blocked_apps_text).map(a=>a.toLowerCase())),[c==null?void 0:c.blocked_apps_text]);return e.jsxs(va,{"data-policies-section":"true",children:[e.jsxs(wa,{children:[e.jsxs(Xe,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:re.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",re.total_policies??0," cadastradas"]})]}),e.jsxs(Xe,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:re.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",re.protected_machines??0," com regras ativas"]})]}),e.jsxs(Xe,{$tone:(re.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:re.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Xe,{$tone:(re.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:re.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(Sa,{children:[e.jsxs(ka,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(dr,{children:[e.jsxs(ee,{type:"button",onClick:u,disabled:se,children:[e.jsx(ra,{size:13}),e.jsx("span",{children:"Atualizar"})]}),o&&K==="POLICIES"&&e.jsxs(je,{type:"button","data-new-policy-btn":"true",onClick:de,children:[e.jsx(Se,{size:14}),e.jsx("span",{children:"Nova política"})]}),o&&K==="CATEGORIES"&&e.jsxs(je,{type:"button","data-new-category-btn":"true",onClick:d,children:[e.jsx(Se,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(Ba,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(Tr,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":K==="POLICIES",$active:K==="POLICIES",onClick:()=>h("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(Oe,{children:(j.policies||[]).length})]}),e.jsxs(Tr,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":K==="CATEGORIES",$active:K==="CATEGORIES",onClick:()=>h("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(Oe,{children:(L.categories||[]).length})]})]}),e.jsxs($a,{children:[!o&&e.jsxs(Ie,{$type:"info","data-policies-readonly":"true",children:[e.jsx(Ae,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(re.error_machines??0)>0&&e.jsxs(Ie,{$type:"error",children:[e.jsx(We,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[re.error_machines," ",re.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),B.text&&e.jsxs(Ie,{$type:B.type,children:[B.type==="error"?e.jsx(We,{size:15}):e.jsx(ca,{size:15}),e.jsx("span",{children:B.text})]}),K==="CATEGORIES"?e.jsx(Ia,{"data-categories-view":"true",children:(L.categories||[]).map(a=>e.jsxs(Oa,{"data-category-card":a.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:S(a.label)}),e.jsx(Oe,{$bg:a.is_system?a.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:a.is_system?a.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:a.is_system?a.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),a.description&&e.jsx("p",{className:"cat-desc",children:S(a.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(a.domains||[]).length})," ",(a.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",a.policies_using_count??0," ",(a.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),o&&e.jsxs(dr,{children:[e.jsxs(ee,{type:"button","data-category-edit":a.key,onClick:()=>f(a),children:[e.jsx(Ve,{size:13}),e.jsx("span",{children:"Editar sites"})]}),a.is_system&&a.is_customized&&e.jsxs(ee,{type:"button","data-category-reset":a.key,disabled:I===a.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>Ke(a),children:[e.jsx(pa,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!a.is_system&&e.jsx(ee,{type:"button",$danger:!0,"data-category-delete":a.key,disabled:I===a.key,onClick:()=>_(a),children:e.jsx(tr,{size:13})})]})]}),e.jsx(ur,{children:(a.domains||[]).map(i=>e.jsx(xr,{children:i},`${a.key}-${i}`))})]},a.key))}):e.jsxs(e.Fragment,{children:[e.jsx(Ca,{children:e.jsx(Ea,{children:[{key:"ALL",label:`Todas (${(j.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(a=>e.jsx(Na,{type:"button",$active:D===a.key,onClick:()=>X(a.key),children:a.label},a.key))})}),ue.length===0?e.jsxs(Ra,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),o&&e.jsxs(je,{type:"button",onClick:de,children:[e.jsx(Se,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(Pa,{children:ue.map(a=>{const i=Number(a.is_enabled)===1,w=Ar[a.scope_type]||Ar.GLOBAL;return e.jsxs(za,{$paused:!i,"data-policy-card":a.id,children:[e.jsxs(Aa,{children:[e.jsxs(Ta,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:S(a.name)}),e.jsx(Oe,{$bg:w.bg,$color:w.color,children:_a[a.scope_type]||a.scope_type}),e.jsx(Oe,{$bg:i?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:i?"#1F513B":"#4B5563",children:i?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:S(a.scope_label)}),a.scope_sublabel?` · ${S(a.scope_sublabel)}`:""]}),a.description&&e.jsx("span",{className:"p-desc",children:S(a.description)})]}),o&&e.jsxs(dr,{children:[e.jsx(ee,{type:"button","data-policy-toggle":a.id,disabled:y===a.id,onClick:()=>ye(a),children:e.jsx("span",{children:i?"Pausar":"Ativar"})}),e.jsxs(ee,{type:"button","data-policy-edit":a.id,onClick:()=>Fe(a),children:[e.jsx(Ve,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(ee,{type:"button",$danger:!0,"data-policy-delete":a.id,onClick:()=>q(a),children:[e.jsx(tr,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(lr,{children:[(a.block_categories||[]).map(G=>e.jsxs(Me,{children:[e.jsx(ir,{size:11}),e.jsx("span",{children:Z.get(G)||G})]},`cat-${G}`)),(a.blocked_domains||[]).length>0&&e.jsx(Me,{children:e.jsxs("span",{children:["+",a.blocked_domains.length," ",a.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(a.blocked_apps||[]).length>0&&e.jsx(Me,{$tone:"app",children:e.jsxs("span",{children:[a.blocked_apps.length," ",a.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",a.blocked_apps.slice(0,3).join(", "),a.blocked_apps.length>3?"…":"",")"]})}),(a.allowed_domains||[]).length>0&&e.jsxs(Me,{$tone:"allow",children:[e.jsx(ge,{size:11}),e.jsxs("span",{children:["Libera ",a.allowed_domains.join(", ")]})]}),(a.allowed_apps||[]).length>0&&e.jsxs(Me,{$tone:"allow",children:[e.jsx(ge,{size:11}),e.jsxs("span",{children:["Libera apps: ",a.allowed_apps.join(", ")]})]})]}),e.jsxs(Fa,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(a.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(a.enforce_hosts_file)?"Arquivo hosts":null,Number(a.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx($r,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:a.synced_machines_count??0})," de"," ",e.jsx("strong",{children:a.affected_machines_count??0})," estações sincronizadas"]})]})]},a.id)})})]})]})]}),c&&e.jsx(Je,{onClick:()=>!c.busy&&P(null),children:e.jsxs(er,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:c.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(ee,{type:"button",onClick:()=>!c.busy&&P(null),children:e.jsx($e,{size:14})})]}),e.jsxs("form",{onSubmit:Ye,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[c.error&&e.jsxs(Ie,{$type:"error",children:[e.jsx(We,{size:15}),e.jsx("span",{children:c.error})]}),e.jsxs(Le,{children:[e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:c.name,onChange:a=>P(i=>({...i,name:a.target.value}))})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:c.description,onChange:a=>P(i=>({...i,description:a.target.value}))})]})]}),e.jsxs(Le,{children:[e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:c.scope_type,onChange:a=>P(i=>({...i,scope_type:a.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),c.scope_type!=="GLOBAL"&&e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:c.scope_type==="UNIT"?"Selecione a unidade":c.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:c.scope_id,onChange:a=>P(i=>({...i,scope_id:a.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),c.scope_type==="UNIT"&&ze(k,a=>a.name).map(a=>e.jsxs("option",{value:a.id,children:[S(a.name)," (",a.code,")"]},a.id)),c.scope_type==="SECTOR"&&v.map(a=>e.jsxs("option",{value:a.id,children:[a.unitName," · ",a.name]},a.id)),c.scope_type==="MACHINE"&&ze(x,a=>a.hostname).map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",S(a.unit_name||"")," ·"," ",S(a.sector_name||""),")"]},a.id))]})]})]}),e.jsxs(cr,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(oe,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(qe,{type:"button","data-select-all-cats":"true",onClick:c.block_categories.length===(L.categories||[]).length&&(L.categories||[]).length>0?be:Ce,children:c.block_categories.length===(L.categories||[]).length&&(L.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),c.block_categories.length>0&&e.jsxs(qe,{type:"button","data-preview-selected-cats":"true",onClick:()=>m(a=>a==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(ke,{size:12}),e.jsx("span",{children:H==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((L.categories||[]).filter(a=>c.block_categories.includes(a.key)).flatMap(a=>a.domains||[])).size})`})]})]})]}),e.jsx(lr,{children:(L.categories||[]).map(a=>{const i=c.block_categories.includes(a.key),w=H===a.key;return e.jsxs(Ma,{$active:i,$inspected:w,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":a.key,title:a.description,onClick:()=>Ue(a.key),children:[i?e.jsx(ge,{size:12}):e.jsx(ir,{size:12}),e.jsxs("span",{children:[S(a.label)," (",(a.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":a.key,title:`Ver os ${(a.domains||[]).length} sites dentro de ${S(a.label)}`,"aria-label":`Ver sites de ${S(a.label)}`,onClick:()=>m(G=>G===a.key?null:a.key),children:e.jsx(ke,{size:12})})]},a.key)})}),H&&(()=>{const a=H==="__SELECTED__",i=a?null:(L.categories||[]).find(J=>J.key===H),w=a?[...new Set((L.categories||[]).filter(J=>c.block_categories.includes(J.key)).flatMap(J=>J.domains||[]))].sort():(i==null?void 0:i.domains)||[],G=a?`Sites incluídos nas ${c.block_categories.length} categoria(s) selecionadas (${w.length})`:`${S((i==null?void 0:i.label)||"")} — ${w.length} sites incluídos`;return!a&&!i?null:e.jsxs(La,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:G}),e.jsxs("div",{className:"ip-actions",children:[o&&i&&e.jsxs(qe,{type:"button",onClick:()=>f(i),children:[e.jsx(Ve,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(qe,{type:"button",onClick:()=>m(null),children:"Fechar"})]})]}),e.jsx(ur,{children:w.map(J=>e.jsx(xr,{children:J},`prev-${J}`))})]})})()]}),e.jsxs(Le,{children:[e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:c.blocked_domains_text,onChange:a=>P(i=>({...i,blocked_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:c.allowed_domains_text,onChange:a=>P(i=>({...i,allowed_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(cr,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(oe,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(lr,{children:(L.suggested_apps||[]).map(a=>{const i=Q.has(a.exe.toLowerCase());return e.jsxs(Da,{type:"button","data-app-chip":a.exe,$active:i,$tone:"app",onClick:()=>Ee(a.exe),children:[i?e.jsx(ge,{size:12}):e.jsx(Se,{size:12}),e.jsx("span",{children:a.label})]},a.exe)})})]}),e.jsxs(Le,{children:[e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:c.blocked_apps_text,onChange:a=>P(i=>({...i,blocked_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:c.allowed_apps_text,onChange:a=>P(i=>({...i,allowed_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(cr,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(pr,{children:[e.jsx("input",{type:"checkbox",checked:c.enforce_browser_policies,onChange:a=>P(i=>({...i,enforce_browser_policies:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(pr,{children:[e.jsx("input",{type:"checkbox",checked:c.enforce_hosts_file,onChange:a=>P(i=>({...i,enforce_hosts_file:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(pr,{children:[e.jsx("input",{type:"checkbox",checked:c.enforce_process_guard,onChange:a=>P(i=>({...i,enforce_process_guard:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ee,{type:"button",disabled:c.busy,onClick:()=>P(null),children:"Cancelar"}),e.jsx(je,{type:"submit","data-policy-save-btn":"true",disabled:c.busy,children:c.busy?"Salvando…":c.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),F&&e.jsx(Je,{style:{zIndex:980},onClick:()=>!F.busy&&b(null),children:e.jsxs(er,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:F.mode==="EDIT"?`Editar categoria — ${S(F.label)}`:"Nova categoria de sites"}),e.jsx(ee,{type:"button",onClick:()=>!F.busy&&b(null),children:e.jsx($e,{size:14})})]}),e.jsxs("form",{onSubmit:fe,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[F.error&&e.jsxs(Ie,{$type:"error",children:[e.jsx(We,{size:15}),e.jsx("span",{children:F.error})]}),e.jsxs(Le,{children:[e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:F.label,onChange:a=>b(i=>({...i,label:a.target.value}))})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:F.description,onChange:a=>b(i=>({...i,description:a.target.value}))})]})]}),e.jsxs(oe,{children:[e.jsxs("label",{children:["Sites nesta categoria (",F.domains.length,") — clique no × para remover"]}),F.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(ur,{children:F.domains.map(a=>e.jsxs(xr,{children:[e.jsx("span",{children:a}),e.jsx("button",{type:"button","data-remove-cat-domain":a,"aria-label":`Remover ${a}`,onClick:()=>ce(a),children:"×"})]},`ed-${a}`))})]}),e.jsxs(oe,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:F.addInput,onChange:a=>b(i=>({...i,addInput:a.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(qe,{type:"button","data-cat-add-btn":"true",onClick:A,children:[e.jsx(Se,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ee,{type:"button",disabled:F.busy,onClick:()=>b(null),children:"Cancelar"}),e.jsx(je,{type:"submit","data-category-save-btn":"true",disabled:F.busy,children:F.busy?"Salvando…":"Salvar categoria"})]})]})]})}),s&&e.jsx(Je,{onClick:()=>!I&&_(null),children:e.jsxs(er,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(ee,{type:"button",onClick:()=>!I&&_(null),children:e.jsx($e,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:S(s.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ee,{type:"button",disabled:!!I,onClick:()=>_(null),children:"Cancelar"}),e.jsx(je,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!I,onClick:xe,children:"Excluir categoria"})]})]})}),N&&e.jsx(Je,{onClick:()=>!Y&&q(null),children:e.jsxs(er,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(ee,{type:"button",onClick:()=>!Y&&q(null),children:e.jsx($e,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:S(N.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ee,{type:"button",disabled:Y,onClick:()=>q(null),children:"Cancelar"}),e.jsx(je,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:Y,onClick:nr,children:Y?"Excluindo…":"Excluir política"})]})]})})]})}const Ga=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ha=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,rr=n.div`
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
`,mr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,hr=n.div`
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
`,Rr=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Dr=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,pe=n.div`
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
`,Ne=n.label`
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
`,Wa=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,Br=n.button`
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
`,Ir=n.button`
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
`,gr=n.button`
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
`,Or=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":r==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":r==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":r==="info"?"#334155":"#166534"};
`,Va=n.div`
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
`,Ka=n.ol`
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
`,Ua=n.div`
  width: 100%;
  overflow-x: auto;
`,Ya=n.table`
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
`,br=n.span`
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
`;function Qa(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function Za(r){if(r==null)return"Em andamento";const o=Math.max(0,Number(r));if(o<60)return`${o}s`;const k=Math.floor(o/60),x=o%60;return k<60?x>0?`${k}m ${x}s`:`${k}m`:`${Math.floor(k/60)}h ${k%60}m`}function Xa({token:r,currentUser:o,remoteSyncNonce:k=0}){const x=(o==null?void 0:o.role)==="ADMIN_N2",C=(o==null?void 0:o.role)==="DEMO",O=(o==null?void 0:o.role)==="ADMIN_N2"||(o==null?void 0:o.role)==="TECH_N1",[R,L]=p.useState(!0),[V,j]=p.useState(!1),[M,se]=p.useState(!1),[te,K]=p.useState(null),[h,D]=p.useState(!1),[X,B]=p.useState(!1),[E,y]=p.useState({type:"",text:""}),[g,c]=p.useState(null),[P,H]=p.useState(null),[m,N]=p.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[q,Y]=p.useState([]),[U,F]=p.useState(!1),[b,s]=p.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0,recording_enabled:!0,recording_fps:8,recording_quality:55,recording_max_width:1280,recording_retention_days:30,recording_max_storage_mb:5120,recording_show_banner:!0,require_session_reason:!0}),_=p.useRef(!1),I=p.useRef(0),z=p.useCallback(d=>{_.current=!0,s(d)},[]),u=p.useCallback((d,{forceForm:f=!1}={})=>{if(d){if(f||!_.current){const A=d.config||{},ce=Number(A.recording_fps||8);s({is_enabled:!!Number(A.is_enabled),server_host:A.server_host||"",relay_host:A.relay_host||A.server_host||"",public_key:A.public_key||"",client_download_url:A.client_download_url||"",client_sha256:A.client_sha256||"",auto_install_client:!!Number(A.auto_install_client),rotate_password_after_session:A.rotate_password_after_session!==void 0?!!Number(A.rotate_password_after_session):!0,recording_enabled:A.recording_enabled!==void 0?!!Number(A.recording_enabled):!0,recording_fps:[1,2,5,8].includes(ce)?ce:8,recording_quality:Number(A.recording_quality||55),recording_max_width:[960,1280,1920].includes(Number(A.recording_max_width))?Number(A.recording_max_width):1280,recording_retention_days:Number(A.recording_retention_days||30),recording_max_storage_mb:Number(A.recording_max_storage_mb||5120),recording_show_banner:A.recording_show_banner!==void 0?!!Number(A.recording_show_banner):!0,require_session_reason:A.require_session_reason!==void 0?!!Number(A.require_session_reason):!0}),f&&(_.current=!1)}d.summary&&N(d.summary),Array.isArray(d.recent_sessions)&&Y(d.recent_sessions)}},[]),v=p.useCallback(async({forceForm:d=!1}={})=>{if(!r||C){L(!1);return}const f=++I.current;L(!0);try{const[A,ce]=await Promise.all([T.getRemoteConfig(r),x?T.getRemoteRecordingStorage(r).catch(()=>null):Promise.resolve(null)]);if(f!==I.current)return;u(A,{forceForm:d}),ce&&c(ce)}catch(A){f===I.current&&y({type:"error",text:A.message})}finally{f===I.current&&L(!1)}},[r,x,u]);p.useEffect(()=>{v()},[v,k]);async function Z(d){if(d.preventDefault(),!x)return;const f=++I.current;j(!0),y({type:"",text:""});try{const A=await T.updateRemoteConfig(r,{is_enabled:b.is_enabled,server_host:b.server_host.trim(),relay_host:(b.relay_host||b.server_host).trim(),public_key:b.public_key.trim(),client_download_url:b.client_download_url.trim(),client_sha256:b.client_sha256.trim(),auto_install_client:b.auto_install_client,rotate_password_after_session:b.rotate_password_after_session,recording_enabled:b.recording_enabled,recording_fps:Number(b.recording_fps||8),recording_quality:Number(b.recording_quality||55),recording_max_width:Number(b.recording_max_width||1280),recording_retention_days:Number(b.recording_retention_days||30),recording_max_storage_mb:Number(b.recording_max_storage_mb||5120),recording_show_banner:b.recording_show_banner,require_session_reason:b.require_session_reason,default_access_mode:"UNATTENDED"});f>=I.current&&(u(A,{forceForm:!0}),x&&T.getRemoteRecordingStorage(r).then(c).catch(()=>{})),y({type:"ok",text:b.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(A){y({type:"error",text:A.message})}finally{j(!1)}}async function ue(){if(!(!x||U)){F(!0),y({type:"",text:""});try{const d=await T.recompressRemoteRecordings(r,{limit:15});y({type:"ok",text:`Compactação MP4 H.264 iniciada em segundo plano para ${(d==null?void 0:d.pending_frames_count)||0} gravação(ões) (${Number((d==null?void 0:d.pending_frames_mb)||0).toFixed(1)} MB em quadros brutos). O espaço será liberado automaticamente ao concluir.`}),setTimeout(()=>{x&&T.getRemoteRecordingStorage(r).then(c).catch(()=>{})},4e3)}catch(d){y({type:"error",text:d.message})}finally{F(!1)}}}async function de(){if(O){se(!0),y({type:"",text:""});try{await T.downloadTechnicianSetupScript(r),y({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(d){y({type:"error",text:d.message})}finally{se(!1)}}}async function Fe(d){if(!(!O||!d)){K(d);try{await T.endRemoteSession(r,d),await v(),y({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(f){y({type:"error",text:f.message})}finally{K(null)}}}const Ce=!!(b.server_host.trim()&&b.public_key.trim()),be="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return C?null:e.jsxs(Ga,{"data-remote-settings-section":"true",children:[e.jsxs(Ha,{children:[e.jsxs(rr,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[m.ready_machines," / ",m.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(rr,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:m.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(rr,{$tone:m.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:m.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(rr,{$tone:m.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[m.pending_machines," / ",m.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),E.text&&e.jsx(Or,{$type:E.type,role:"status","data-remote-feedback":E.type,children:E.text}),e.jsxs(mr,{children:[e.jsxs(hr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(aa,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[x&&e.jsxs(Ir,{type:"button",onClick:()=>D(d=>!d),children:[e.jsx(ua,{size:13}),e.jsx("span",{children:h?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs(Ir,{type:"button",onClick:()=>v({forceForm:!0}),disabled:R,children:[e.jsx(ra,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(Rr,{children:[!x&&e.jsx(Or,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),x&&h&&e.jsxs(Va,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(gr,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var d;(d=navigator.clipboard)==null||d.writeText(be).catch(()=>{}),B(!0),setTimeout(()=>B(!1),1600)},children:[X?e.jsx(ge,{size:12}):e.jsx(oa,{size:12}),e.jsx("span",{children:X?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:be})]}),e.jsxs("form",{onSubmit:Z,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(Ne,{$checked:b.is_enabled,$disabled:!x,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:b.is_enabled,disabled:!x,onChange:d=>z(f=>({...f,is_enabled:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(Dr,{children:[e.jsxs(pe,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!x,value:b.server_host,onChange:d=>z(f=>({...f,server_host:d.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(pe,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!x,value:b.relay_host,onChange:d=>z(f=>({...f,relay_host:d.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(pe,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!x,value:b.public_key,onChange:d=>z(f=>({...f,public_key:d.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(pe,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!x,value:b.client_download_url,onChange:d=>z(f=>({...f,client_download_url:d.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(pe,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!x,value:b.client_sha256,onChange:d=>z(f=>({...f,client_sha256:d.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(Ne,{$checked:b.rotate_password_after_session,$disabled:!x,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:b.rotate_password_after_session,disabled:!x,onChange:d=>z(f=>({...f,rotate_password_after_session:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(Ne,{$checked:b.auto_install_client,$disabled:!x,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:b.auto_install_client,disabled:!x,onChange:d=>z(f=>({...f,auto_install_client:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),e.jsxs("div",{"data-remote-recording-config":"true",style:{border:"1px solid rgba(15, 118, 110, 0.24)",background:"rgba(15, 118, 110, 0.03)",borderRadius:10,padding:"14px 16px",display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 320px",minWidth:0},children:[e.jsxs("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"#0F172A",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Ae,{size:15}),e.jsx("span",{children:"Gravação Auditável de Sessões (PAM / LGPD)"})]}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#5B655F",marginTop:2},children:"Vídeo MP4 H.264 fluido com cursor real + linha do tempo de janelas (zero keylogger), cifrado em AES-256-GCM na VPS com selo SHA-256."})]}),x&&g&&e.jsxs("div",{"data-remote-recording-storage":"true",style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,minWidth:190},children:[e.jsxs("div",{style:{fontSize:"0.71rem",fontWeight:700,color:"#0F766E",fontFamily:"monospace"},children:[g.used_mb.toFixed(1)," MB / ",(g.quota_mb/1024).toFixed(1)," GB (",g.usage_pct,"%)"]}),e.jsx("div",{style:{width:190,height:6,borderRadius:999,background:"#E2E8F0",overflow:"hidden"},children:e.jsx("div",{style:{width:`${Math.min(100,Math.max(0,Number(g.usage_pct||0)))}%`,height:"100%",background:g.usage_pct>85?"#DC2626":"#0F766E",transition:"width 0.3s ease"}})}),e.jsxs("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:[g.active_recordings_count," gravação(ões) ativa(s) · retenção ",g.retention_days,"d",g.ffmpeg_available?` · FFmpeg${g.ffmpeg_version?` v${g.ffmpeg_version}`:""} ativo`:" · FFmpeg ausente"]}),Number(g.uncompacted_frames_count||0)>0&&g.ffmpeg_available&&e.jsx("button",{type:"button","data-remote-recompress-btn":"true",disabled:U,onClick:ue,style:{marginTop:2,height:24,padding:"0 9px",borderRadius:6,border:"1px solid rgba(15, 118, 110, 0.35)",background:"#FFFFFF",color:"#0F766E",fontSize:"0.68rem",fontWeight:700,cursor:U?"wait":"pointer"},children:U?"Iniciando compactação...":`Compactar ${g.uncompacted_frames_count} para MP4 (${Number(g.uncompacted_frames_mb||0).toFixed(1)} MB)`}),Number(g.transcode_queue_size||0)>0&&e.jsxs("div",{style:{fontSize:"0.66rem",color:"#0F766E",fontWeight:600},children:["Compactando ",g.transcode_queue_size," vídeo(s) em MP4..."]})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(Ne,{$checked:b.recording_enabled,$disabled:!x,children:[e.jsx("input",{id:"remote-recording-enabled-toggle",type:"checkbox",checked:b.recording_enabled,disabled:!x,onChange:d=>z(f=>({...f,recording_enabled:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Gravar tela automaticamente ao acessar"}),e.jsx("span",{className:"tg-desc",children:"Inicia gravação fluida criptografada assim que qualquer sessão remota abre (agentes v2.14.0+ em MP4 H.264)."})]})]}),e.jsxs(Ne,{$checked:b.recording_show_banner,$disabled:!x||!b.recording_enabled,children:[e.jsx("input",{id:"remote-recording-banner-toggle",type:"checkbox",checked:b.recording_show_banner,disabled:!x||!b.recording_enabled,onChange:d=>z(f=>({...f,recording_show_banner:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exibir banner de transparência LGPD na estação"}),e.jsx("span",{className:"tg-desc",children:"Aviso discreto no topo da tela informando ao usuário que o suporte está gravado para auditoria."})]})]}),e.jsxs(Ne,{$checked:b.require_session_reason,$disabled:!x,children:[e.jsx("input",{id:"remote-require-reason-toggle","data-remote-require-reason-toggle":"true",type:"checkbox",checked:b.require_session_reason,disabled:!x,onChange:d=>z(f=>({...f,require_session_reason:d.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exigir motivo / nº do chamado antes de conectar"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): impede abrir acesso remoto sem justificativa mínima de 5 caracteres."})]})]})]}),e.jsxs(Dr,{children:[e.jsxs(pe,{children:[e.jsx("label",{htmlFor:"remote-recording-fps",children:"Fluidez da gravação (MP4 H.264)"}),e.jsxs("select",{id:"remote-recording-fps",disabled:!x||!b.recording_enabled,value:b.recording_fps,onChange:d=>z(f=>({...f,recording_fps:Number(d.target.value)})),children:[e.jsx("option",{value:8,children:"8 FPS (Ultra-fluido — padrão, ~5 MB / 10 min em MP4)"}),e.jsx("option",{value:5,children:"5 FPS (Fluido econômico — ~3 MB / 10 min em MP4)"}),e.jsx("option",{value:2,children:"2 FPS (Ultra-econômico — ~1,5 MB / 10 min em MP4)"}),Number(b.recording_fps)===1&&e.jsx("option",{value:1,children:"1 FPS (Legado econômico)"})]})]}),e.jsxs(pe,{children:[e.jsx("label",{htmlFor:"remote-recording-width",children:"Resolução máxima"}),e.jsxs("select",{id:"remote-recording-width",disabled:!x||!b.recording_enabled,value:b.recording_max_width,onChange:d=>z(f=>({...f,recording_max_width:Number(d.target.value)})),children:[e.jsx("option",{value:960,children:"960px (Ultra-econômico)"}),e.jsx("option",{value:1280,children:"1280px HD (Recomendado)"}),e.jsx("option",{value:1920,children:"1920px Full HD"})]})]}),e.jsxs(pe,{children:[e.jsx("label",{htmlFor:"remote-recording-retention",children:"Retenção automática na VPS"}),e.jsxs("select",{id:"remote-recording-retention",disabled:!x,value:b.recording_retention_days,onChange:d=>z(f=>({...f,recording_retention_days:Number(d.target.value)})),children:[e.jsx("option",{value:7,children:"7 dias"}),e.jsx("option",{value:15,children:"15 dias"}),e.jsx("option",{value:30,children:"30 dias (Padrão econômico)"}),e.jsx("option",{value:60,children:"60 dias"}),e.jsx("option",{value:90,children:"90 dias"}),e.jsx("option",{value:180,children:"180 dias (Auditoria estendida)"}),e.jsx("option",{value:365,children:"365 dias"})]})]}),e.jsxs(pe,{children:[e.jsx("label",{htmlFor:"remote-recording-quota",children:"Limite máximo de disco (expurgo FIFO)"}),e.jsxs("select",{id:"remote-recording-quota",disabled:!x,value:b.recording_max_storage_mb,onChange:d=>z(f=>({...f,recording_max_storage_mb:Number(d.target.value)})),children:[e.jsx("option",{value:1024,children:"1 GB"}),e.jsx("option",{value:2048,children:"2 GB"}),e.jsx("option",{value:5120,children:"5 GB (Padrão VPS)"}),e.jsx("option",{value:10240,children:"10 GB"}),e.jsx("option",{value:20480,children:"20 GB"}),e.jsx("option",{value:51200,children:"50 GB"})]})]})]})]}),x&&e.jsxs(Wa,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Ae,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(Br,{type:"submit",disabled:V,"data-remote-save-btn":"true",children:V?"Salvando...":"Salvar configuração"})]})]})]})]}),O&&e.jsxs(mr,{"data-remote-tech-setup-card":"true",children:[e.jsxs(hr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(Br,{type:"button",disabled:!Ce||M,onClick:de,"data-remote-download-script-btn":"true",title:Ce?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(sa,{size:14}),e.jsx("span",{children:M?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(Rr,{children:e.jsxs(Ka,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(mr,{"data-remote-sessions-card":"true",children:[e.jsxs(hr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx($r,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[q.length," registro(s) recente(s)"]})]}),e.jsx(Ua,{children:e.jsxs(Ya,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),x&&e.jsx("th",{children:"Gravação"}),O&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:q.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6+(x?1:0)+(O?1:0),style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):q.map(d=>{const f=d.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:S(d.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[S(d.unit_name||""),d.sector_name?` · ${S(d.sector_name)}`:""]})]}),e.jsx("td",{children:S(d.user_name||"Operador")}),e.jsx("td",{children:d.reason?S(d.reason):"—"}),e.jsx("td",{className:"mono",children:Qa(d.started_at)}),e.jsx("td",{className:"mono",children:Za(d.duration_seconds)}),e.jsx("td",{children:e.jsx(br,{$bg:f?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:f?"#1D4ED8":"#1F513B",children:f?"Ativa":"Encerrada"})}),x&&e.jsx("td",{children:d.has_recording?e.jsxs(gr,{type:"button","data-settings-watch-recording":d.session_uuid,onClick:()=>H(d.session_uuid),title:d.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado (AES-256-GCM)":`Assistir gravação criptografada (${d.recording_frame_count||0} quadros)`,children:[e.jsx(ta,{size:11}),e.jsx("span",{children:d.recording_media_format==="MP4"?"Assistir (MP4)":`Assistir (${d.recording_frame_count||0}q)`})]}):d.recording_status==="RECORDING"?e.jsx(br,{$bg:"rgba(220, 38, 38, 0.10)",$color:"#B91C1C",children:"● Gravando"}):d.recording_status==="EXPIRED_PURGED"?e.jsx(br,{$bg:"rgba(100, 116, 139, 0.12)",$color:"#475569",children:"Expurgada"}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})}),O&&e.jsx("td",{children:f?e.jsxs(gr,{type:"button",$danger:!0,disabled:te===d.session_uuid,onClick:()=>Fe(d.session_uuid),children:[e.jsx(Te,{size:12}),e.jsx("span",{children:te===d.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},d.session_uuid||d.id)})})]})})]}),x&&P&&e.jsx(ja,{token:r,sessionUuid:P,onClose:()=>H(null)})]})}const Ja=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,eo=n.div`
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
`,fr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,yr=n.div`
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
`,jr=n.button`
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
`,ro=n.button`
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
`,ar=n.button`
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
`,ao=n.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Mr=n.table`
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
`,_r=n.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$tone:r})=>r==="ok"?"rgba(31, 122, 84, 0.12)":r==="warn"?"rgba(217, 119, 6, 0.13)":r==="info"?"rgba(29, 78, 216, 0.11)":"rgba(100, 116, 139, 0.13)"};
  color: ${({$tone:r})=>r==="ok"?"#166534":r==="warn"?"#92400E":r==="info"?"#1E40AF":"#475569"};
`,Lr=n.form`
  padding: 16px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 12px;
`,qr=n.div`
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
`,Gr=n.div`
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
`,na=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}],vr={GLOBAL:"Global",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},oo={SCHEDULED_SHUTDOWN:{label:"Desligamento executado",tone:"ok"},USER_DEFERRED:{label:"Adiado pelo usuário",tone:"warn"},CANCELLED_ACTIVE_SESSION:{label:"Cancelado (em uso)",tone:"info"},SKIPPED_PROTECTED:{label:"Poupado (protegido)",tone:"muted"}},Hr={id:null,name:"",scope_type:"GLOBAL",scope_id:"",schedule_mode:"WEEKLY",shutdown_time:"18:30",days_of_week:[1,2,3,4,5],one_time_date:"",action_type:"SHUTDOWN",warning_minutes:5,allow_user_defer:!0,defer_minutes:60,max_defers_per_day:2,respect_unit_24h:!0,is_enabled:!0};function so(r,o=""){const k=String(r||"").replace(/[^\d:]/g,""),x=k.replace(/:/g,"").slice(0,4);return x.length>=3?`${x.slice(0,2)}:${x.slice(2)}`:x.length===2&&k.endsWith(":")&&k.length>=String(o).length?`${x}:`:x}function Wr(r){const o=String(r||"").replace(/\D/g,"").slice(0,4);return o.length===4?`${o.slice(0,2)}:${o.slice(2)}`:o.length===3?`0${o[0]}:${o.slice(1)}`:String(r||"").trim()}function la(r){if(Array.isArray(r)){const x=[...new Set(r.map(Number).filter(C=>C>=1&&C<=7))].sort((C,O)=>C-O);return x.length>0?x:[1,2,3,4,5]}const o=String(r||"").trim();if(!o)return[1,2,3,4,5];const k=[...new Set(o.split(",").map(x=>Number(x.trim())).filter(x=>x>=1&&x<=7))].sort((x,C)=>x-C);return k.length>0?k:[1,2,3,4,5]}function to(r){const o=la(r);return o.join(",")==="1,2,3,4,5"?"Seg–Sex":o.join(",")==="1,2,3,4,5,6,7"?"Todos os dias":o.map(k=>{var x;return((x=na.find(C=>C.id===k))==null?void 0:x.label)||String(k)}).join(", ")}function io(r){return r.scope_type==="MACHINE"?r.machine_hostname||`Estação #${r.machine_id}`:r.scope_type==="SECTOR"?r.sector_name||`Setor #${r.sector_id}`:r.scope_type==="UNIT"?r.unit_name||`Unidade #${r.unit_id}`:"Toda a rede"}function no(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?String(r):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function lo({token:r,currentUser:o,units:k=[],allMachines:x=[],powerSyncNonce:C=0}){const O=(o==null?void 0:o.role)==="ADMIN_N2",[R,L]=p.useState([]),[V,j]=p.useState([]),[M,se]=p.useState(!0),[te,K]=p.useState(!1),[h,D]=p.useState(Hr),[X,B]=p.useState(!1),[E,y]=p.useState(null),[g,c]=p.useState({scope_type:"UNIT",scope_id:"",delay_seconds:60,skip_active_users:!0,respect_unit_24h:!0,reason:"",confirmOpen:!1,busy:!1}),P=p.useMemo(()=>{const s=new Map;for(const _ of x)_.sector_id&&!s.has(Number(_.sector_id))&&s.set(Number(_.sector_id),{id:Number(_.sector_id),name:S(_.sector_name||`Setor #${_.sector_id}`),unitName:S(_.unit_name||"")});return[...s.values()].sort((_,I)=>xa(_.name,I.name))},[x]),H=p.useCallback(async()=>{if(r)try{const s=await T.getPowerSchedules(r);L(Array.isArray(s.schedules)?s.schedules:[]),j(Array.isArray(s.recent_events)?s.recent_events:[])}catch(s){y({err:!0,text:s.message||"Falha ao carregar agendas de desligamento."})}finally{se(!1)}},[r]);p.useEffect(()=>{H()},[H,C]);function m(){y(null),D({...Hr}),K(!0)}function N(s){y(null);const _=s.scope_type==="UNIT"?s.unit_id:s.scope_type==="SECTOR"?s.sector_id:s.scope_type==="MACHINE"?s.machine_id:"",I=!!s.one_time_date;D({id:s.id,name:s.name||"",scope_type:s.scope_type||"GLOBAL",scope_id:_?String(_):"",schedule_mode:I?"ONE_TIME":"WEEKLY",shutdown_time:s.shutdown_time||"18:30",days_of_week:la(s.days_of_week),one_time_date:s.one_time_date||"",action_type:s.action_type||"SHUTDOWN",warning_minutes:Number(s.warning_minutes??5),allow_user_defer:!!s.allow_user_defer,defer_minutes:Number(s.defer_minutes??60),max_defers_per_day:Number(s.max_defers_per_day??2),respect_unit_24h:!!s.respect_unit_24h,is_enabled:!!s.is_enabled}),K(!0)}function q(s){D(_=>{const z=_.days_of_week.includes(s)?_.days_of_week.filter(u=>u!==s):[..._.days_of_week,s].sort((u,v)=>u-v);return{..._,days_of_week:z.length>0?z:_.days_of_week}})}async function Y(s){if(s.preventDefault(),!O||X)return;const _=Wr(h.shutdown_time);if(!/^([01]\d|2[0-3]):([0-5]\d)$/.test(_)){y({err:!0,text:"Horário inválido. Informe no formato 24 horas entre 00:00 e 23:59 (ex.: 11:20 ou 18:30)."});return}B(!0),y(null);try{const I=h.scope_id?Number(h.scope_id):null,z={name:h.name.trim(),scope_type:h.scope_type,unit_id:h.scope_type==="UNIT"?I:null,sector_id:h.scope_type==="SECTOR"?I:null,machine_id:h.scope_type==="MACHINE"?I:null,shutdown_time:_,days_of_week:h.days_of_week,one_time_date:h.schedule_mode==="ONE_TIME"&&h.one_time_date?h.one_time_date:null,action_type:h.action_type,warning_minutes:Number(h.warning_minutes),allow_user_defer:!!h.allow_user_defer,defer_minutes:Number(h.defer_minutes),max_defers_per_day:Number(h.max_defers_per_day),respect_unit_24h:!!h.respect_unit_24h,is_enabled:!!h.is_enabled};h.id?(await T.updatePowerShutdownSchedule(r,h.id,z),y({err:!1,text:"Agenda de desligamento atualizada e sincronizada com os agentes."})):(await T.createPowerShutdownSchedule(r,z),y({err:!1,text:"Agenda de desligamento criada. Agentes v2.12+ sincronizam automaticamente."})),K(!1),await H()}catch(I){y({err:!0,text:I.message||"Não foi possível salvar a agenda."})}finally{B(!1)}}async function U(s){if(O){y(null);try{await T.updatePowerShutdownSchedule(r,s.id,{is_enabled:!s.is_enabled}),await H()}catch(_){y({err:!0,text:_.message||"Falha ao alternar status da agenda."})}}}async function F(s){if(O){y(null);try{await T.deletePowerShutdownSchedule(r,s.id),y({err:!1,text:`Agenda "${s.name}" removida com sucesso.`}),await H()}catch(_){y({err:!0,text:_.message||"Falha ao excluir agenda."})}}}async function b(s){var _,I,z,u;if(s.preventDefault(),!(!O||g.busy)){if(y(null),String(g.reason||"").trim().length<3){y({err:!0,text:"Informe um motivo com ao menos 3 caracteres para o desligamento em lote."});return}if(!g.confirmOpen){c(v=>({...v,confirmOpen:!0}));return}c(v=>({...v,busy:!0}));try{const v=g.scope_id?Number(g.scope_id):null,Z=await T.bulkShutdownPower(r,{scope_type:g.scope_type,unit_id:g.scope_type==="UNIT"?v:null,sector_id:g.scope_type==="SECTOR"?v:null,delay_seconds:Number(g.delay_seconds||60),skip_active_users:!!g.skip_active_users,respect_unit_24h:!!g.respect_unit_24h,reason:g.reason.trim()});y({err:!1,text:`Desligamento em lote enviado para ${Z.dispatched_count} estação(ões) online. Poupadas: ${Z.skipped_count} (offline: ${((_=Z.skipped_reasons)==null?void 0:_.offline)||0}, servidor: ${((I=Z.skipped_reasons)==null?void 0:I.server_protected)||0}, 24h: ${((z=Z.skipped_reasons)==null?void 0:z.unit_24h)||0}, em uso: ${((u=Z.skipped_reasons)==null?void 0:u.active_user)||0}).`}),c(ue=>({...ue,busy:!1,confirmOpen:!1,reason:""}))}catch(v){y({err:!0,text:v.message||"Falha ao executar desligamento em lote."}),c(Z=>({...Z,busy:!1,confirmOpen:!1}))}}}return e.jsxs(Ja,{"data-power-schedules-section":"true",children:[e.jsxs(eo,{children:[e.jsx(Ae,{size:18,style:{flexShrink:0,marginTop:1}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Proteção automática ativa:"})," unidades marcadas como ",e.jsx("strong",{children:"24 horas (UPA/Hospital)"})," ","e equipamentos com chassi ",e.jsx("strong",{children:"Servidor"})," nunca são desligados automaticamente. Antes de executar, o agente exibe um ",e.jsx("strong",{children:"aviso com contagem regressiva"})," na tela e permite ao profissional clicar em"," ",e.jsx("strong",{children:"“Adiar”"})," caso ainda esteja em atendimento. Precedência:"," ",e.jsx("strong",{children:"Estação > Setor > Unidade > Global"}),"."]})]}),E&&e.jsx(ao,{$err:E.err,children:E.text}),e.jsxs(fr,{children:[e.jsxs(yr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(ia,{size:16})," Agendas de Desligamento Automático"]}),e.jsx("p",{children:"Programe horários fora do expediente para desligar ou hibernar estações automaticamente e reduzir a conta de luz."})]}),O&&e.jsxs(jr,{type:"button",onClick:m,"data-power-new-btn":"true",children:[e.jsx(Se,{size:14}),e.jsx("span",{children:"Nova agenda"})]})]}),te&&O&&e.jsxs(Lr,{onSubmit:Y,"data-power-schedule-form":"true",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("strong",{style:{fontSize:"0.84rem"},children:h.id?"Editar agenda de desligamento":"Criar nova agenda de desligamento"}),e.jsx(ar,{type:"button",onClick:()=>K(!1),title:"Fechar formulário",children:e.jsx($e,{size:13})})]}),e.jsxs(qr,{children:[e.jsxs("label",{className:"span2",children:["Nome da agenda",e.jsx("input",{type:"text",required:!0,"data-power-input":"name",placeholder:"Ex.: Desligamento Noturno USFs (18:30)",value:h.name,onChange:s=>D({...h,name:s.target.value})})]}),e.jsxs("label",{children:["Horário local (formato 24h)",e.jsxs("div",{style:{position:"relative",display:"flex",alignItems:"center"},children:[e.jsx("input",{type:"text",inputMode:"numeric",maxLength:5,required:!0,"data-power-input":"time",placeholder:"18:30",title:"Informe no formato 24 horas (ex.: 11:20 para manhã, 18:30 para noite)",value:h.shutdown_time,onChange:s=>D(_=>({..._,shutdown_time:so(s.target.value,_.shutdown_time)})),onBlur:s=>D(_=>({..._,shutdown_time:Wr(s.target.value)})),style:{width:"100%",paddingRight:42,fontVariantNumeric:"tabular-nums"}}),e.jsx("span",{style:{position:"absolute",right:8,fontSize:"0.66rem",fontWeight:700,color:"#64748B",background:"#F1F5F2",borderRadius:4,padding:"2px 5px",pointerEvents:"none"},children:"24h"})]})]}),e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-power-input":"scope_type",value:h.scope_type,onChange:s=>D({...h,scope_type:s.target.value,scope_id:""}),children:[e.jsx("option",{value:"GLOBAL",children:"Global (toda a rede)"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"MACHINE",children:"Estação específica"})]})]}),h.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",vr[h.scope_type],")",e.jsxs("select",{required:!0,"data-power-input":"scope_id",value:h.scope_id,onChange:s=>D({...h,scope_id:s.target.value}),children:[e.jsx("option",{value:"",children:"Selecione..."}),h.scope_type==="UNIT"&&ze(k,s=>s.name).map(s=>e.jsxs("option",{value:s.id,children:[S(s.name)," (",S(s.neighborhood||"Ipojuca"),")"]},s.id)),h.scope_type==="SECTOR"&&P.map(s=>e.jsxs("option",{value:s.id,children:[s.name," — ",s.unitName]},s.id)),h.scope_type==="MACHINE"&&ze(x.filter(s=>Number(s.is_revoked||0)!==1),s=>s.hostname).map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",S(s.unit_name||""),")"]},s.id))]})]}),e.jsxs("label",{children:["Ação no Windows",e.jsxs("select",{value:h.action_type,onChange:s=>D({...h,action_type:s.target.value}),children:[e.jsx("option",{value:"SHUTDOWN",children:"Desligar (economia total)"}),e.jsx("option",{value:"HIBERNATE",children:"Hibernar (preserva abas)"})]})]}),e.jsxs("label",{children:["Aviso prévio na tela (min)",e.jsx("input",{type:"number",min:1,max:30,value:h.warning_minutes,onChange:s=>D({...h,warning_minutes:Number(s.target.value)})})]}),e.jsxs("label",{children:["Adiamento (min) / Máx. por dia",e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("input",{type:"number",min:15,max:180,disabled:!h.allow_user_defer,value:h.defer_minutes,onChange:s=>D({...h,defer_minutes:Number(s.target.value)}),style:{width:"55%"}}),e.jsx("input",{type:"number",min:0,max:5,disabled:!h.allow_user_defer,value:h.max_defers_per_day,onChange:s=>D({...h,max_defers_per_day:Number(s.target.value)}),style:{width:"45%"}})]})]}),e.jsxs("label",{className:"full",children:["Frequência da programação",e.jsxs(Gr,{style:{marginBottom:8},children:[e.jsx("button",{type:"button","data-power-mode":"WEEKLY",className:h.schedule_mode==="WEEKLY"?"active":"",onClick:()=>D({...h,schedule_mode:"WEEKLY",one_time_date:""}),children:"Semanal (recorrente)"}),e.jsx("button",{type:"button","data-power-mode":"ONE_TIME",className:h.schedule_mode==="ONE_TIME"?"active":"",onClick:()=>D({...h,schedule_mode:"ONE_TIME",one_time_date:h.one_time_date||new Date().toISOString().slice(0,10)}),children:"Data única (pontual)"})]}),h.schedule_mode==="ONE_TIME"?e.jsx("input",{type:"date",required:!0,"data-power-input":"one_time_date",min:new Date().toISOString().slice(0,10),value:h.one_time_date,onChange:s=>D({...h,one_time_date:s.target.value}),style:{maxWidth:220}}):e.jsx(Gr,{children:na.map(s=>e.jsx("button",{type:"button",className:h.days_of_week.includes(s.id)?"active":"",onClick:()=>q(s.id),children:s.label},s.id))})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:h.allow_user_defer,onChange:s=>D({...h,allow_user_defer:s.target.checked})}),"Permitir que o profissional clique em “Adiar” na bandeja se estiver em atendimento"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:h.respect_unit_24h,onChange:s=>D({...h,respect_unit_24h:s.target.checked})}),"Poupar automaticamente unidades 24h (UPA / Hospital / Maternidade)"]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:e.jsxs(jr,{type:"submit",disabled:X,"data-power-save-btn":"true",children:[e.jsx(ge,{size:14}),e.jsx("span",{children:X?"Salvando...":h.id?"Salvar alterações":"Criar agenda"})]})})]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Mr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Horário & Dias"}),e.jsx("th",{children:"Aviso & Adiamento"}),e.jsx("th",{style:{textAlign:"right"},children:"PCs Alvo"}),e.jsx("th",{children:"Status"}),O&&e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:M?e.jsx("tr",{children:e.jsx("td",{colSpan:O?7:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Carregando agendas de desligamento..."})}):R.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:O?7:6,style:{textAlign:"center",padding:20,color:"#64748B"},children:["Nenhuma agenda de desligamento cadastrada. ",O?"Clique em “Nova agenda” para programar o desligamento fora do expediente.":""]})}):R.map(s=>e.jsxs("tr",{"data-power-schedule-row":s.id,children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:S(s.name)}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.action_type==="HIBERNATE"?"Hibernar":"Desligar",s.respect_unit_24h?" · Poupa 24h/UPA":""]})]}),e.jsxs("td",{children:[e.jsx(_r,{$tone:"info",children:vr[s.scope_type]||s.scope_type}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#475569",marginTop:2},children:S(io(s))})]}),e.jsxs("td",{children:[e.jsx("span",{className:"mono",style:{fontWeight:700,fontSize:"0.84rem"},children:s.shutdown_time}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B"},children:s.one_time_date?`Pontual · ${s.one_time_date.split("-").reverse().join("/")}`:to(s.days_of_week)})]}),e.jsxs("td",{style:{fontSize:"0.73rem",color:"#475569"},children:["Aviso ",s.warning_minutes," min",e.jsx("div",{children:s.allow_user_defer?`Adiar ${s.defer_minutes} min (até ${s.max_defers_per_day}×/dia)`:"Sem adiamento"})]}),e.jsx("td",{className:"mono",style:{textAlign:"right",fontWeight:700},children:Number(s.affected_machines_count||0)}),e.jsx("td",{children:e.jsx(_r,{$tone:s.is_enabled?"ok":"muted",children:s.is_enabled?"Ativa":"Pausada"})}),O&&e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:5},children:[e.jsx(ar,{type:"button","data-power-toggle":s.id,title:s.is_enabled?"Pausar agenda":"Reativar agenda",onClick:()=>U(s),children:s.is_enabled?e.jsx(ma,{size:12}):e.jsx(ta,{size:12})}),e.jsx(ar,{type:"button",title:"Editar agenda",onClick:()=>N(s),children:e.jsx(Ve,{size:12})}),e.jsx(ar,{type:"button",$danger:!0,title:"Excluir agenda",onClick:()=>F(s),children:e.jsx(tr,{size:12})})]})})]},s.id))})]})})]}),O&&e.jsxs(fr,{"data-power-bulk-card":"true",children:[e.jsx(yr,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Te,{size:16})," Desligamento Imediato em Lote (Ação Pontual · Admin N2)"]}),e.jsx("p",{children:"Desliga agora todas as estações online do escopo escolhido com contagem regressiva na tela, pulando automaticamente Servidores e unidades 24h."})]})}),e.jsxs(Lr,{onSubmit:b,style:{borderBottom:"none"},children:[e.jsxs(qr,{children:[e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-bulk-power-input":"scope_type",value:g.scope_type,onChange:s=>c({...g,scope_type:s.target.value,scope_id:"",confirmOpen:!1}),children:[e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"GLOBAL",children:"Toda a rede (exceto 24h/Servidores)"})]})]}),g.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",vr[g.scope_type],")",e.jsxs("select",{required:!0,"data-bulk-power-input":"scope_id",value:g.scope_id,onChange:s=>c({...g,scope_id:s.target.value,confirmOpen:!1}),children:[e.jsx("option",{value:"",children:"Selecione..."}),g.scope_type==="UNIT"&&ze(k,s=>s.name).map(s=>e.jsxs("option",{value:s.id,children:[S(s.name)," (",S(s.neighborhood||"Ipojuca"),")"]},s.id)),g.scope_type==="SECTOR"&&P.map(s=>e.jsxs("option",{value:s.id,children:[s.name," — ",s.unitName]},s.id))]})]}),e.jsxs("label",{children:["Contagem na tela",e.jsxs("select",{value:g.delay_seconds,onChange:s=>c({...g,delay_seconds:Number(s.target.value),confirmOpen:!1}),children:[e.jsx("option",{value:30,children:"30 segundos"}),e.jsx("option",{value:60,children:"60 segundos"}),e.jsx("option",{value:120,children:"120 segundos"})]})]}),e.jsxs("label",{className:"span2",children:["Motivo do desligamento (obrigatório · Auditoria)",e.jsx("input",{type:"text",required:!0,"data-bulk-power-input":"reason",placeholder:"Ex.: Manutenção elétrica programada na unidade...",value:g.reason,onChange:s=>c({...g,reason:s.target.value,confirmOpen:!1})})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:g.skip_active_users,onChange:s=>c({...g,skip_active_users:s.target.checked,confirmOpen:!1})}),"Poupar estações com usuário usando o computador agora (recomendado)"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:g.respect_unit_24h,onChange:s=>c({...g,respect_unit_24h:s.target.checked,confirmOpen:!1})}),"Poupar unidades 24h (UPA / Hospital / Maternidade) e Servidores"]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[e.jsxs("span",{style:{fontSize:"0.74rem",color:g.confirmOpen?"#991B1B":"#526056",display:"inline-flex",alignItems:"center",gap:6,fontWeight:g.confirmOpen?700:500},children:[e.jsx(We,{size:14}),g.confirmOpen?"Clique novamente em Confirmar desligamento em lote para enviar a ordem agora.":"Servidores nunca são incluídos no desligamento em lote."]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[g.confirmOpen&&e.jsx(ro,{type:"button",onClick:()=>c(s=>({...s,confirmOpen:!1})),children:"Cancelar"}),e.jsxs(jr,{type:"submit",disabled:g.busy,"data-bulk-power-submit":"true",style:g.confirmOpen?{background:"#C81E1E",borderColor:"#C81E1E"}:void 0,children:[e.jsx(Te,{size:14}),e.jsx("span",{children:g.busy?"Enviando...":g.confirmOpen?"Confirmar desligamento em lote":"Desligar estações online"})]})]})]})]})]}),e.jsxs(fr,{children:[e.jsx(yr,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx($r,{size:16})," Histórico de Desligamentos & Adiamentos"]}),e.jsx("p",{children:"Registro auditável das execuções automáticas e adiamentos solicitados pelos usuários nas unidades."})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(Mr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Usuário / Detalhes"})]})}),e.jsx("tbody",{children:V.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Nenhum desligamento automático ou adiamento registrado até o momento."})}):V.slice(0,30).map(s=>{const _=oo[s.event_type]||{label:s.event_type,tone:"muted"};return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",style:{whiteSpace:"nowrap",fontSize:"0.73rem"},children:no(s.occurred_at||s.created_at)}),e.jsx("td",{style:{fontWeight:700},children:s.machine_hostname||s.hostname||`PC #${s.machine_id}`}),e.jsx("td",{style:{color:"#64748B"},children:S(s.unit_name||"—")}),e.jsx("td",{children:e.jsx(_r,{$tone:_.tone,children:_.label})}),e.jsx("td",{children:S(s.schedule_name||"—")}),e.jsx("td",{style:{color:"#475569",fontSize:"0.73rem"},children:[s.user_name?`Usuário: ${s.user_name}`:null,s.details].filter(Boolean).join(" · ")||"—"})]},s.id)})})]})})]})]})}const co=n.div`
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
`,Vr=n.button`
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
`,Kr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Ur=n.div`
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
`,po=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,uo=n.div`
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
`,xo=n.div`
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
`,mo=n.div`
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
`,ho=n.button`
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
`,go=n.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.25)":"rgba(31,122,84,0.25)"};
`,bo=n.table`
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
`,wr={GREEN:0,YELLOW:.01885,RED_1:.04463,RED_2:.07877},fo=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}];function yo({token:r,currentUser:o,units:k=[],allMachines:x=[],initialSubTab:C="TARIFF",powerSyncNonce:O=0}){const R=(o==null?void 0:o.role)==="ADMIN_N2",[L,V]=p.useState(C||"TARIFF");p.useEffect(()=>{C&&V(C)},[C]);const[j,M]=p.useState({city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500",tariff_flag:"GREEN",flag_surcharge_brl:"0.00000",work_start_hour:7,work_end_hour:17,work_days:[1,2,3,4,5],include_network_devices:!0,co2_kg_per_kwh:"0.0385"}),[se,te]=p.useState({}),[K,h]=p.useState(!1),[D,X]=p.useState(null),[B,E]=p.useState(null),y=p.useCallback(async()=>{if(r)try{const m=await T.getEnergySettings(r),N=m.settings||{};M({city_name:N.city_name||"Ipojuca - PE",utility_provider:N.utility_provider||"Neoenergia Pernambuco",kwh_tariff_brl:Number(N.kwh_tariff_brl??1.125).toFixed(5),tariff_flag:N.tariff_flag||"GREEN",flag_surcharge_brl:Number(N.flag_surcharge_brl??0).toFixed(5),work_start_hour:Number(N.work_start_hour??7),work_end_hour:Number(N.work_end_hour??17),work_days:String(N.work_days||"1,2,3,4,5").split(",").map(q=>Number(q.trim())).filter(q=>q>=1&&q<=7),include_network_devices:N.include_network_devices!==!1,co2_kg_per_kwh:Number(N.co2_kg_per_kwh??.0385).toFixed(4)}),te(m.unit_overrides||{})}catch(m){E({err:!0,text:m.message})}},[r]);p.useEffect(()=>{y()},[y]);const g=Number(j.kwh_tariff_brl||0)+(j.tariff_flag==="CUSTOM"?Number(j.flag_surcharge_brl||0):wr[j.tariff_flag]||0),c=m=>{R&&M(N=>{const Y=N.work_days.includes(m)?N.work_days.filter(U=>U!==m):[...N.work_days,m].sort((U,F)=>U-F);return{...N,work_days:Y.length>0?Y:[1]}})},P=async m=>{if(m.preventDefault(),!!R){h(!0),E(null);try{await T.updateEnergySettings(r,{city_name:j.city_name,utility_provider:j.utility_provider,kwh_tariff_brl:Number(j.kwh_tariff_brl),tariff_flag:j.tariff_flag,flag_surcharge_brl:j.tariff_flag==="CUSTOM"?Number(j.flag_surcharge_brl):wr[j.tariff_flag]||0,work_start_hour:Number(j.work_start_hour),work_end_hour:Number(j.work_end_hour),work_days:j.work_days.join(","),include_network_devices:j.include_network_devices,co2_kg_per_kwh:Number(j.co2_kg_per_kwh)}),E({err:!1,text:"Tarifa municipal e expediente salvos. Os custos do painel foram recalculados."}),await y()}catch(N){E({err:!0,text:N.message})}finally{h(!1)}}},H=async(m,N)=>{if(R){X(m),E(null);try{const q=se[m]||{};await T.updateUnitEnergySettings(r,m,{...q,is_24h:N}),E({err:!1,text:`Regime de expediente da unidade atualizado (${N?"24 horas":"horário comercial"}).`}),await y()}catch(q){E({err:!0,text:q.message})}finally{X(null)}}};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},"data-energy-settings":"true",children:[e.jsxs(co,{children:[e.jsxs(Vr,{type:"button","data-energy-settings-tab":"TARIFF",$active:L==="TARIFF",onClick:()=>V("TARIFF"),children:[e.jsx(Te,{size:13}),e.jsx("span",{children:"Tarifa & Expediente"})]}),e.jsxs(Vr,{type:"button","data-energy-settings-tab":"SHUTDOWN",$active:L==="SHUTDOWN",onClick:()=>V("SHUTDOWN"),children:[e.jsx(ia,{size:13}),e.jsx("span",{children:"Desligamento Automático"})]})]}),L==="SHUTDOWN"?e.jsx(lo,{token:r,currentUser:o,units:k,allMachines:x,powerSyncNonce:O}):e.jsxs(e.Fragment,{children:[e.jsxs(Kr,{children:[e.jsxs(Ur,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Te,{size:16})," Tarifa Elétrica & Expediente Padrão"]}),e.jsx("p",{children:"Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente."})]}),e.jsxs("div",{style:{padding:"6px 12px",borderRadius:8,background:"rgba(45,106,79,0.1)",color:"#166534",fontFamily:"monospace",fontWeight:700,fontSize:"0.84rem"},children:["Tarifa efetiva: R$ ",g.toFixed(5)," / kWh"]})]}),e.jsxs(po,{children:[B&&e.jsx(go,{$err:B.err,children:B.text}),e.jsxs(xo,{children:[e.jsx("strong",{children:"Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):"}),e.jsx("button",{type:"button",disabled:!R,onClick:()=>M(m=>({...m,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500"})),children:"Com impostos (~R$ 1,125/kWh)"}),e.jsx("button",{type:"button",disabled:!R,onClick:()=>M(m=>({...m,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"0.84400"})),children:"Base ANEEL s/ tributos (R$ 0,844/kWh)"})]}),e.jsxs("form",{onSubmit:P,children:[e.jsxs(uo,{children:[e.jsxs("label",{children:["Cidade / Município",e.jsx("input",{disabled:!R,value:j.city_name,onChange:m=>M({...j,city_name:m.target.value})})]}),e.jsxs("label",{children:["Concessionária",e.jsx("input",{disabled:!R,value:j.utility_provider,onChange:m=>M({...j,utility_provider:m.target.value})})]}),e.jsxs("label",{children:["Tarifa base (R$ / kWh)",e.jsx("input",{"data-energy-input":"tariff",type:"number",step:"0.00001",min:"0.05",max:"10",disabled:!R,value:j.kwh_tariff_brl,onChange:m=>M({...j,kwh_tariff_brl:m.target.value})})]}),e.jsxs("label",{children:["Bandeira tarifária ANEEL",e.jsxs("select",{"data-energy-input":"flag",disabled:!R,value:j.tariff_flag,onChange:m=>{const N=m.target.value;M({...j,tariff_flag:N,flag_surcharge_brl:N==="CUSTOM"?j.flag_surcharge_brl:Number(wr[N]||0).toFixed(5)})},children:[e.jsx("option",{value:"GREEN",children:"Verde (+R$ 0,00000 / kWh)"}),e.jsx("option",{value:"YELLOW",children:"Amarela (+R$ 0,01885 / kWh)"}),e.jsx("option",{value:"RED_1",children:"Vermelha Patamar 1 (+R$ 0,04463 / kWh)"}),e.jsx("option",{value:"RED_2",children:"Vermelha Patamar 2 (+R$ 0,07877 / kWh)"}),e.jsx("option",{value:"CUSTOM",children:"Adicional personalizado"})]})]}),j.tariff_flag==="CUSTOM"&&e.jsxs("label",{children:["Adicional de bandeira (R$ / kWh)",e.jsx("input",{type:"number",step:"0.00001",min:"0",max:"2",disabled:!R,value:j.flag_surcharge_brl,onChange:m=>M({...j,flag_surcharge_brl:m.target.value})})]}),e.jsxs("label",{children:["Início do expediente padrão (hora)",e.jsx("input",{type:"number",min:0,max:23,disabled:!R,value:j.work_start_hour,onChange:m=>M({...j,work_start_hour:Number(m.target.value)})})]}),e.jsxs("label",{children:["Fim do expediente padrão (hora)",e.jsx("input",{type:"number",min:1,max:24,disabled:!R,value:j.work_end_hour,onChange:m=>M({...j,work_end_hour:Number(m.target.value)})})]}),e.jsxs("label",{className:"full",children:["Dias úteis padrão",e.jsx(mo,{children:fo.map(m=>e.jsx("button",{type:"button",disabled:!R,className:j.work_days.includes(m.id)?"active":"",onClick:()=>c(m.id),children:m.label},m.id))})]}),e.jsxs("label",{children:["Fator de emissão CO₂ (kg / kWh · Brasil SIN)",e.jsx("input",{type:"number",step:"0.0001",min:"0",max:"2",disabled:!R,value:j.co2_kg_per_kwh,onChange:m=>M({...j,co2_kg_per_kwh:m.target.value})})]}),e.jsxs("label",{className:"check-row",style:{alignSelf:"end",paddingBottom:8},children:[e.jsx("input",{type:"checkbox",disabled:!R,checked:j.include_network_devices,onChange:m=>M({...j,include_network_devices:m.target.checked})}),"Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades"]})]}),R&&e.jsx("div",{style:{marginTop:16,display:"flex",justifyContent:"flex-end"},children:e.jsxs(ho,{type:"submit",disabled:K,"data-energy-save-btn":"true",children:[e.jsx(ge,{size:14})," ",K?"Salvando...":"Salvar tarifa e expediente"]})})]})]})]}),e.jsxs(Kr,{children:[e.jsx(Ur,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Regime de Funcionamento por Unidade (24h × Comercial)"}),e.jsxs("p",{children:["Marque UPAs, maternidades ou unidades de plantão como ",e.jsx("strong",{children:"24 horas"})," para que o turno noturno não seja classificado como desperdício fora do expediente."]})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(bo,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{children:"Regime atual"}),e.jsx("th",{style:{textAlign:"right"},children:"Operação 24h"})]})}),e.jsx("tbody",{children:k.map(m=>{const q=!!(se[m.id]||{}).is_24h;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:S(m.name)}),e.jsx("td",{style:{color:"#64748B"},children:S(m.neighborhood||"Ipojuca")}),e.jsx("td",{children:q?"Plantão 24 horas (7 dias/semana)":`Padrão (${j.work_start_hour}h–${j.work_end_hour}h)`}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,cursor:R?"pointer":"default"},children:[e.jsx("input",{type:"checkbox","data-unit-24h-toggle":m.id,disabled:!R||D===m.id,checked:q,onChange:Y=>H(m.id,Y.target.checked)}),e.jsx("span",{style:{fontSize:"0.74rem",fontWeight:600},children:"24h"})]})})]},m.id)})})]})})]})]})]})}const Yr={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"},jo=n.div`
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
`,_o=n.div`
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
`,vo=n.div`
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
`,wo=n.nav`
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
`,Sr=n.div`
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({theme:r})=>r.colors.textMuted};
  padding: 10px 11px 4px;

  &:first-child {
    padding-top: 4px;
  }

  @media (max-width: 900px) {
    display: none;
  }
`,So=n.span`
  margin-left: auto;
  font-family: ${({theme:r})=>r.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.67rem;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(180, 83, 9, 0.12);
  color: #b45309;
`,_e=n.button`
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
`,ko=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Ge=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,He=n.div`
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
`,kr=n.div`
  padding: 20px;

  @media (max-width: 639px) {
    padding: 14px;
  }
`,$o=n.div`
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
`,Co=n.form`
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
`,ve=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":"#166534"};
`,Eo=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,No=n.div`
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
`,Po=n.label`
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
`,Qr={cpu_warning_pct:80,cpu_critical_pct:95,ram_warning_pct:85,ram_critical_pct:95,disk_warning_pct:85,disk_critical_pct:95,temp_warning_c:75,temp_critical_c:85,alert_on_spooler_stopped:!0},Pe=n.button`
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
`,or=n.button`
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
`,Zr=n.div`
  width: 100%;
  overflow-x: auto;
`,Xr=n.table`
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
`,sr=n.span`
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
`,we=n.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,$accent:o,theme:k})=>r?k.colors.status.CRITICAL:o?k.colors.brandPrimary:k.colors.textSecondary};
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
`,zo=n.div`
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
`,Jr=n.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,ea=n.div`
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
`;function Ao(r){const o=String(r||"OP").trim().split(/\s+/).filter(Boolean);return o.length===0?"OP":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}function Ro({token:r,currentUser:o,units:k=[],allMachines:x=[],agentInfo:C=null,onDownloadAgent:O,onUpdateAllAgents:R=null,onRevokeMachine:L,initialSection:V=null,energyInitialSubTab:j="TARIFF",policySyncNonce:M=0,remoteSyncNonce:se=0,powerSyncNonce:te=0,policyTargetMachine:K=null,onClearPolicyTarget:h=null,healthThresholds:D=null,onHealthThresholdsUpdated:X=null}){var Cr,Er,Nr;const B=(o==null?void 0:o.role)==="ADMIN_N2",E=(o==null?void 0:o.role)==="DEMO",[y,g]=p.useState(()=>{const t=V||(B?"USERS":"ACCOUNT");return E&&t==="REMOTE"?"ACCOUNT":t});p.useEffect(()=>{V&&g(E&&V==="REMOTE"?"ACCOUNT":V)},[V,E]);const[c,P]=p.useState({current:"",next:"",confirm:""}),[H,m]=p.useState({current:!1,next:!1,confirm:!1}),[N,q]=p.useState(!1),[Y,U]=p.useState({type:"",text:""}),[F,b]=p.useState([]),[s,_]=p.useState(!1),[I,z]=p.useState({type:"",text:""}),[u,v]=p.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[Z,ue]=p.useState(""),[de,Fe]=p.useState("ALL"),[Ce,be]=p.useState(null),[d,f]=p.useState(()=>D||{...Qr}),[A,ce]=p.useState({...Qr}),[fe,Ke]=p.useState(!1),[xe,Ue]=p.useState(!1),[Ee,ye]=p.useState({type:"",text:""});p.useEffect(()=>{D&&f(D)},[D]),p.useEffect(()=>{if(!r||y!=="ALERTS")return;let t=!1;return Ke(!0),T.getHealthThresholds(r).then(l=>{t||(l!=null&&l.thresholds&&f(l.thresholds),l!=null&&l.defaults&&ce(l.defaults))}).catch(()=>{}).finally(()=>{t||Ke(!1)}),()=>{t=!0}},[r,y]);async function Ye(t){if(!B)return;const l=[["cpu_warning_pct","cpu_critical_pct","CPU (%)",10,100],["ram_warning_pct","ram_critical_pct","Memória RAM (%)",10,100],["disk_warning_pct","disk_critical_pct","Disco (%)",10,100],["temp_warning_c","temp_critical_c","Temperatura (°C)",40,115]];for(const[$,me,ne,Ze,Pr]of l){const Re=Number(t[$]),De=Number(t[me]);if(!Number.isFinite(Re)||!Number.isFinite(De)||Re<Ze||De>Pr||Re<Ze||De<Ze){ye({type:"error",text:`${ne} deve estar entre ${Ze} e ${Pr}.`});return}if(Re>=De){ye({type:"error",text:`Em ${ne}, o nível de Atenção (${Re}) precisa ser menor que o nível Crítico (${De}).`});return}}Ue(!0),ye({type:"",text:""});try{const $=await T.updateHealthThresholds(r,t);$!=null&&$.thresholds&&(f($.thresholds),X==null||X($.thresholds));const me=Number(($==null?void 0:$.reevaluated_count)||0);ye({type:"success",text:me>0?`Limites salvos! ${me} ${me===1?"estação online reavaliada":"estações online reavaliadas"} imediatamente.`:"Limites de criticidade e alertas salvos com sucesso."})}catch($){ye({type:"error",text:($==null?void 0:$.message)||"Não foi possível salvar os limites de criticidade."})}finally{Ue(!1)}}const[nr,re]=p.useState(!1),[Q,a]=p.useState({open:!1,confirmText:"",busy:!1,type:"",msg:""}),i=p.useMemo(()=>{const t=(C==null?void 0:C.latest_version)||"2.22.0-native-exe",l=x.filter(ne=>!Number(ne.is_revoked)),$=l.filter(ne=>ne.health_status!=="OFFLINE"),me=l.filter(ne=>ne.agent_version&&ha(ne.agent_version,t));return{latestVer:t,activeCount:l.length,onlineCount:$.length,outdatedCount:me.length}},[x,C]);async function w(t){if(t.preventDefault(),!(!R||Q.confirmText.trim().toUpperCase()!=="ATUALIZAR")){a(l=>({...l,busy:!0,type:"",msg:""}));try{const l=await R();a($=>({...$,busy:!1,type:"success",msg:(l==null?void 0:l.message)||"Ordem de atualização OTA enviada para as estações cadastradas."}))}catch(l){a($=>({...$,busy:!1,type:"error",msg:(l==null?void 0:l.message)||"Falha ao enviar ordem de atualização global."}))}}}const G=p.useCallback(async()=>{if(!(!r||!B)){_(!0);try{const t=await T.getUsers(r);b(t.users||[])}catch(t){z({type:"error",text:t.message||"Falha ao carregar usuários."})}finally{_(!1)}}},[r,B]);p.useEffect(()=>{B&&G()},[B,G]);async function J(t){if(t.preventDefault(),U({type:"",text:""}),c.next.length<8){U({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(c.next!==c.confirm){U({type:"error",text:"A confirmação da nova senha não confere."});return}q(!0);try{const l=await T.changePassword(r,{currentPassword:c.current,newPassword:c.next});P({current:"",next:"",confirm:""}),U({type:"success",text:l.message||"Senha atualizada com sucesso."})}catch(l){U({type:"error",text:l.message||"Não foi possível alterar a senha."})}finally{q(!1)}}function ae(){v(t=>({...t,mode:null,target:null,error:"",busy:!1}))}async function Qe(t){if(t.preventDefault(),v(l=>({...l,error:""})),u.mode==="CREATE"){if(!u.name.trim()||!u.email.trim()){v(l=>({...l,error:"Nome e e-mail são obrigatórios."}));return}if(u.password.length<8){v(l=>({...l,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}v(l=>({...l,busy:!0}));try{await T.createUser(r,{name:u.name.trim(),email:u.email.trim(),role:u.role,password:u.password}),await G(),z({type:"success",text:`Conta ${u.email.trim()} criada com sucesso.`}),ae()}catch(l){v($=>({...$,busy:!1,error:l.message}))}return}if(u.mode==="EDIT"&&u.target){v(l=>({...l,busy:!0}));try{await T.updateUser(r,u.target.id,{name:u.name.trim(),role:u.role,is_active:u.isActive?1:0}),await G(),z({type:"success",text:`Usuário ${u.target.email} atualizado.`}),ae()}catch(l){v($=>({...$,busy:!1,error:l.message}))}return}if(u.mode==="RESET_PW"&&u.target){if(u.password.length<8){v(l=>({...l,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(u.password!==u.confirmPassword){v(l=>({...l,error:"A confirmação da nova senha não confere."}));return}v(l=>({...l,busy:!0}));try{await T.updateUser(r,u.target.id,{password:u.password}),z({type:"success",text:`Senha de ${u.target.email} redefinida com sucesso.`}),ae()}catch(l){v($=>({...$,busy:!1,error:l.message}))}return}if(u.mode==="DELETE"&&u.target){v(l=>({...l,busy:!0}));try{await T.deleteUser(r,u.target.id),await G(),z({type:"success",text:`Conta ${u.target.email} removida do sistema.`}),ae()}catch(l){v($=>({...$,busy:!1,error:l.message}))}}}const ie=p.useMemo(()=>{const t=Z.trim().toLowerCase();return x.filter(l=>{const $=!!Number(l.is_revoked);return!(de==="REVOKED"&&!$||de==="ACTIVE"&&$||t&&![l.hostname,l.ip_address,l.unit_name,l.sector_name,l.agent_version].map(ne=>S(String(ne||"")).toLowerCase()).join(" ").includes(t))})},[x,de,Z]),W=x.filter(t=>!!Number(t.is_revoked)).length;async function da(t){if(L){be(t.id);try{await L(t.id,!Number(t.is_revoked))}finally{be(null)}}}return e.jsxs(jo,{children:[e.jsxs(_o,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(vo,{children:[e.jsxs(wo,{"aria-label":"Seções de configurações",children:[e.jsx(Sr,{children:"Conta e acesso"}),e.jsxs(_e,{type:"button",$active:y==="ACCOUNT",onClick:()=>g("ACCOUNT"),children:[e.jsx(zr,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),B&&e.jsxs(_e,{type:"button",$active:y==="USERS",onClick:()=>g("USERS"),children:[e.jsx(ga,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsx(Sr,{children:"Frota e segurança"}),B&&e.jsxs(_e,{type:"button",$active:y==="AGENTS",onClick:()=>g("AGENTS"),children:[e.jsx(Ae,{size:15}),e.jsx("span",{children:"Agentes e segurança"}),i.outdatedCount>0&&e.jsx(So,{title:"Agentes desatualizados",children:i.outdatedCount})]}),e.jsxs(_e,{type:"button","data-settings-nav":"POLICIES",$active:y==="POLICIES",onClick:()=>g("POLICIES"),children:[e.jsx(ir,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),!E&&e.jsxs(_e,{type:"button","data-settings-nav":"REMOTE",$active:y==="REMOTE",onClick:()=>g("REMOTE"),children:[e.jsx(aa,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]}),e.jsx(Sr,{children:"Operação e limites"}),e.jsxs(_e,{type:"button","data-settings-nav":"ENERGY",$active:y==="ENERGY",onClick:()=>g("ENERGY"),children:[e.jsx(Te,{size:15}),e.jsx("span",{children:"Energia e Tarifa"})]}),e.jsxs(_e,{type:"button","data-settings-nav":"ALERTS",$active:y==="ALERTS",onClick:()=>g("ALERTS"),children:[e.jsx(ba,{size:15}),e.jsx("span",{children:"Alertas e limites"})]})]}),e.jsxs(ko,{children:[y==="ACCOUNT"&&e.jsxs(Ge,{children:[e.jsx(He,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(kr,{children:[e.jsxs($o,{children:[e.jsx("span",{className:"avatar",children:Ao(o==null?void 0:o.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:S((o==null?void 0:o.name)||"Operador")}),e.jsxs("span",{className:"email",children:[o==null?void 0:o.email," · ",Yr[o==null?void 0:o.role]||(o==null?void 0:o.role)]})]})]}),(o==null?void 0:o.role)==="DEMO"?e.jsx(ve,{$type:"info",style:{marginTop:14},children:"Esta conta utiliza o perfil Teste (Demo) somente visualização e não permite alteração de senha ou download do agente."}):e.jsxs(Co,{onSubmit:J,children:[e.jsxs(le,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:H.current?"text":"password",autoComplete:"current-password",required:!0,value:c.current,onChange:t=>P(l=>({...l,current:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>m(t=>({...t,current:!t.current})),children:H.current?e.jsx(Be,{size:15}):e.jsx(ke,{size:15})})]})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:H.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:c.next,onChange:t=>P(l=>({...l,next:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>m(t=>({...t,next:!t.next})),children:H.next?e.jsx(Be,{size:15}):e.jsx(ke,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:H.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:c.confirm,onChange:t=>P(l=>({...l,confirm:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>m(t=>({...t,confirm:!t.confirm})),children:H.confirm?e.jsx(Be,{size:15}):e.jsx(ke,{size:15})})]})]}),Y.text&&e.jsx(ve,{$type:Y.type,children:Y.text}),e.jsx("div",{children:e.jsx(Pe,{type:"submit",disabled:N,children:N?"Salvando...":"Atualizar senha"})})]})]})]}),y==="USERS"&&B&&e.jsxs(Ge,{children:[e.jsxs(He,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Pe,{type:"button",onClick:()=>{z({type:"",text:""}),v({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(Se,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),I.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(ve,{$type:I.type,children:I.text})}),e.jsx(Zr,{children:e.jsxs(Xr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:s?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):F.map(t=>{const l=Number(t.id)===Number(o==null?void 0:o.id),$=!!Number(t.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[S(t.name),l&&e.jsx(sr,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:t.email}),e.jsx("td",{children:e.jsx(sr,{$bg:t.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":t.role==="TECH_N1"?"rgba(180,83,9,0.10)":t.role==="DEMO"?"rgba(3,105,161,0.10)":"rgba(100,116,139,0.11)",$color:t.role==="ADMIN_N2"?"#2D6A4F":t.role==="TECH_N1"?"#B45309":t.role==="DEMO"?"#0369A1":"#475569",children:Yr[t.role]||t.role})}),e.jsx("td",{children:e.jsx(sr,{$bg:$?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:$?"#2D6A4F":"#64748B",children:$?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(we,{type:"button",onClick:()=>v({mode:"EDIT",target:t,name:S(t.name),email:t.email,role:t.role,isActive:$,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Ve,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(we,{type:"button",$accent:!0,onClick:()=>v({mode:"RESET_PW",target:t,name:S(t.name),email:t.email,role:t.role,isActive:$,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(zr,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(we,{type:"button",$danger:!0,disabled:l,title:l?"Você não pode excluir sua própria conta logada":`Excluir conta ${t.email}`,onClick:()=>v({mode:"DELETE",target:t,name:S(t.name),email:t.email,role:t.role,isActive:$,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(tr,{size:12})})]})})]},t.id)})})]})})]}),y==="AGENTS"&&B&&e.jsxs(e.Fragment,{children:[e.jsxs(Ge,{children:[e.jsxs(He,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,flexWrap:"wrap"},children:[R&&e.jsxs(or,{type:"button","data-settings-ota-all-btn":"true",onClick:()=>a({open:!0,confirmText:"",busy:!1,type:"",msg:""}),children:[e.jsx(fa,{size:14}),e.jsxs("span",{children:["Atualizar todos (OTA)",i.outdatedCount>0?` · ${i.outdatedCount}`:""]})]}),e.jsxs(Pe,{type:"button",onClick:O,children:[e.jsx(sa,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]})]}),e.jsx(kr,{children:e.jsxs(zo,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(C==null?void 0:C.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:C!=null&&C.size_bytes?`${(C.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:C!=null&&C.sha256?`${C.sha256.slice(0,20)}...`:"—"}),(C==null?void 0:C.sha256)&&e.jsx(we,{type:"button",onClick:()=>{var t;(t=navigator.clipboard)==null||t.writeText(C.sha256).catch(()=>{}),re(!0),setTimeout(()=>re(!1),1400)},children:nr?e.jsx(ge,{size:12}):e.jsx(oa,{size:12})})]})]})]})})]}),e.jsxs(Ge,{children:[e.jsxs(He,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:W===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${W} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(ya,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:Z,onChange:t=>ue(t.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:de,onChange:t=>Fe(t.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",x.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",W,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",x.length-W,")"]})]})]})]}),e.jsx(Zr,{children:e.jsxs(Xr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:ie.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):ie.map(t=>{const l=!!Number(t.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.hostname}),e.jsxs("td",{children:[S(t.unit_name||"—")," ·"," ",S(t.sector_name||"—")]}),e.jsx("td",{className:"mono",children:t.agent_version||"—"}),e.jsx("td",{children:e.jsx(sr,{$bg:l?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:l?"#C81E1E":"#2D6A4F",children:l?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(we,{type:"button",$danger:!l,$accent:l,disabled:Ce===t.id,onClick:()=>da(t),children:[l?e.jsx(Ae,{size:12}):e.jsx(ir,{size:12}),e.jsx("span",{children:l?"Reativar acesso":"Revogar agente"})]})})]},t.id)})})]})})]})]}),y==="POLICIES"&&e.jsx(qa,{token:r,isAdmin:B,units:k,allMachines:x,policySyncNonce:M,presetMachine:K,onClearPresetMachine:h}),y==="REMOTE"&&!E&&e.jsx(Xa,{token:r,currentUser:o,remoteSyncNonce:se}),y==="ENERGY"&&e.jsx(yo,{token:r,currentUser:o,units:k,allMachines:x,initialSubTab:j,powerSyncNonce:te}),y==="ALERTS"&&e.jsxs(Ge,{"data-settings-alerts-panel":"true",children:[e.jsx(He,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Alertas e limites de criticidade"}),e.jsxs("p",{children:["Defina a partir de qual percentual de uso (ou temperatura) as estações entram em"," ",e.jsx("strong",{children:"Atenção"})," e ",e.jsx("strong",{children:"Crítico"})," no painel e no Mapa 3D."]})]})}),e.jsxs(kr,{children:[!B&&e.jsx(ve,{$type:"error",style:{marginBottom:14},children:"Modo somente leitura: apenas administradores (Admin N2) podem alterar os limites globais."}),Ee.text&&e.jsx(ve,{$type:Ee.type,"data-thresholds-notice":Ee.type,style:{marginBottom:14},children:Ee.text}),e.jsxs("form",{onSubmit:t=>{t.preventDefault(),Ye(d)},style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsx(Eo,{children:[{title:"Processador (CPU %)",sub:"Uso sustentado do processador na coleta",warnKey:"cpu_warning_pct",critKey:"cpu_critical_pct",min:10,max:100},{title:"Memória RAM (%)",sub:"Percentual de memória física ocupada",warnKey:"ram_warning_pct",critKey:"ram_critical_pct",min:10,max:100},{title:"Armazenamento / Disco (%)",sub:"Ocupação da unidade principal do sistema",warnKey:"disk_warning_pct",critKey:"disk_critical_pct",min:10,max:100},{title:"Temperatura da CPU (°C)",sub:"Quando o sensor térmico está disponível na estação",warnKey:"temp_warning_c",critKey:"temp_critical_c",min:40,max:115}].map(t=>e.jsxs(No,{children:[e.jsxs("div",{className:"tm-info",children:[e.jsx("span",{className:"tm-title",children:t.title}),e.jsx("span",{className:"tm-sub",children:t.sub})]}),e.jsxs("div",{className:"tm-input-box",children:[e.jsxs("span",{className:"tm-label",children:[e.jsx("span",{className:"tm-dot",style:{background:"#B45309"}}),"Atenção a partir de"]}),e.jsx("input",{type:"number",min:t.min,max:t.max,disabled:!B||xe||fe,"data-threshold-input":t.warnKey,"aria-label":`${t.title} — Atenção`,value:d[t.warnKey],onChange:l=>f($=>({...$,[t.warnKey]:l.target.value===""?"":Number(l.target.value)}))})]}),e.jsxs("div",{className:"tm-input-box",children:[e.jsxs("span",{className:"tm-label",children:[e.jsx("span",{className:"tm-dot",style:{background:"#C81E1E"}}),"Crítico a partir de"]}),e.jsx("input",{type:"number",min:t.min,max:t.max,disabled:!B||xe||fe,"data-threshold-input":t.critKey,"aria-label":`${t.title} — Crítico`,value:d[t.critKey],onChange:l=>f($=>({...$,[t.critKey]:l.target.value===""?"":Number(l.target.value)}))})]})]},t.warnKey))}),e.jsxs(Po,{children:[e.jsx("input",{type:"checkbox",disabled:!B||xe||fe,checked:!!d.alert_on_spooler_stopped,onChange:t=>f(l=>({...l,alert_on_spooler_stopped:t.target.checked}))}),e.jsxs("span",{children:["Sinalizar estação em ",e.jsx("strong",{children:"Atenção"})," quando o serviço de Spooler de Impressão estiver parado"]})]}),B&&e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,flexWrap:"wrap",paddingTop:6},children:[e.jsx(or,{type:"button",disabled:xe||fe,onClick:()=>{f({...A}),Ye({...A})},children:"Restaurar padrões"}),e.jsx(Pe,{type:"submit","data-save-thresholds-btn":"true",disabled:xe||fe,children:xe?"Salvando e reavaliando...":"Salvar limites"})]})]})]})]})]})]}),Q.open&&e.jsx(Jr,{onClick:()=>!Q.busy&&a({open:!1,confirmText:"",busy:!1,type:"",msg:""}),children:e.jsxs(ea,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Atualização global de agentes (OTA)"}),e.jsx(we,{type:"button",disabled:Q.busy,onClick:()=>a({open:!1,confirmText:"",busy:!1,type:"",msg:""}),"aria-label":"Fechar",children:e.jsx($e,{size:13})})]}),e.jsxs("p",{style:{fontSize:"0.81rem",color:"#475569",lineHeight:1.5,margin:0},children:["Esta ação enviará uma ordem silenciosa com validação obrigatória SHA-256 para"," ",e.jsxs("strong",{children:[i.activeCount," estação(ões)"]})," ativa(s) (",i.onlineCount," ","online · ",e.jsx("strong",{children:i.outdatedCount})," desatualizada(s)), visando a versão"," ",e.jsxs("strong",{children:["v",String(i.latestVer).replace(/-native-exe$/i,"")]}),"."]}),e.jsxs("form",{onSubmit:w,style:{display:"flex",flexDirection:"column",gap:12},children:[!Q.type&&e.jsxs(le,{children:[e.jsxs("label",{htmlFor:"ota-confirm-input",children:["Digite ",e.jsx("strong",{children:"ATUALIZAR"})," para confirmar o envio em massa"]}),e.jsx("input",{id:"ota-confirm-input",type:"text",autoFocus:!0,placeholder:"ATUALIZAR",style:{paddingRight:11,fontFamily:"monospace",fontWeight:700},value:Q.confirmText,onChange:t=>a(l=>({...l,confirmText:t.target.value}))})]}),Q.msg&&e.jsx(ve,{$type:Q.type==="error"?"error":"success",children:Q.msg}),e.jsxs("div",{className:"m-foot",children:[e.jsx(or,{type:"button",disabled:Q.busy,onClick:()=>a({open:!1,confirmText:"",busy:!1,type:"",msg:""}),children:Q.msg?"Fechar":"Cancelar"}),!Q.msg&&e.jsx(Pe,{type:"submit",disabled:Q.busy||Q.confirmText.trim().toUpperCase()!=="ATUALIZAR",children:Q.busy?"Enviando...":"Confirmar envio OTA"})]})]})]})}),u.mode&&e.jsx(Jr,{onClick:()=>!u.busy&&ae(),children:e.jsxs(ea,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[u.mode==="CREATE"&&"Novo operador",u.mode==="EDIT"&&`Editar ${(Cr=u.target)==null?void 0:Cr.email}`,u.mode==="RESET_PW"&&`Redefinir senha — ${(Er=u.target)==null?void 0:Er.email}`,u.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(we,{type:"button",onClick:ae,"aria-label":"Fechar",children:e.jsx($e,{size:13})})]}),e.jsxs("form",{onSubmit:Qe,style:{display:"flex",flexDirection:"column",gap:13},children:[(u.mode==="CREATE"||u.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:u.name,onChange:t=>v(l=>({...l,name:t.target.value}))})]}),u.mode==="CREATE"&&e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:u.email,onChange:t=>v(l=>({...l,email:t.target.value}))})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:u.role,onChange:t=>v(l=>({...l,role:t.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"}),e.jsx("option",{value:"DEMO",children:"Teste / Demonstração (somente visualização, sem download do agente)"})]})]}),u.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:u.isActive,onChange:t=>v(l=>({...l,isActive:t.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),u.mode==="CREATE"&&e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:u.showPassword?"text":"password",required:!0,minLength:8,value:u.password,onChange:t=>v(l=>({...l,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>v(t=>({...t,showPassword:!t.showPassword})),children:u.showPassword?e.jsx(Be,{size:15}):e.jsx(ke,{size:15})})]})]})]}),u.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:u.showPassword?"text":"password",required:!0,minLength:8,value:u.password,onChange:t=>v(l=>({...l,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>v(t=>({...t,showPassword:!t.showPassword})),children:u.showPassword?e.jsx(Be,{size:15}):e.jsx(ke,{size:15})})]})]}),e.jsxs(le,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:u.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:u.confirmPassword,onChange:t=>v(l=>({...l,confirmPassword:t.target.value}))})]})]}),u.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(Nr=u.target)==null?void 0:Nr.email}),"? Essa operação é registrada na trilha de auditoria."]}),u.error&&e.jsx(ve,{$type:"error",children:u.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(or,{type:"button",disabled:u.busy,onClick:ae,children:"Cancelar"}),e.jsx(Pe,{type:"submit",$danger:u.mode==="DELETE",disabled:u.busy,children:u.busy?"Processando...":u.mode==="CREATE"?"Criar conta":u.mode==="EDIT"?"Salvar alterações":u.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{Ro as SettingsView};
