import{r as u,A as P,f as v,j as e,E as Or,J as ge,a6 as ke,l as Ke,o as Qr,a5 as Le,u as Xr,a7 as er,a3 as rr,Q as ce,m as br,P as Se,af as be,h as l,ag as Gr,ah as Jr,a4 as Hr,_ as Wr,ae as Vr,n as ar,I as Kr,ai as Zr,aj as yr,ak as ea,a9 as ra,al as Pe,B as aa}from"./index-DQyNihb8.js";import{R as sa}from"./RemoteRecordingPlayerModal-Du7TUHTJ.js";const oa={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},jr={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},ta=l.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ia=l.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ue=l.div`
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
    color: ${({$tone:r,theme:s})=>r||s.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,na=l.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,la=l.div`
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
`,da=l.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ca=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,pa=l.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,ua=l.button`
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.borderSubtle};
  background: ${({$active:r,theme:s})=>r?s.colors.brandPrimarySubtle:s.colors.bgSurface};
  color: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
    color: ${({theme:r})=>r.colors.textPrimary};
  }
`,me=l.button`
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
`,Y=l.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 7px;
  border: 1px solid ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.28)":s.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,theme:s})=>r?"#C81E1E":s.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.06)":s.colors.bgSurfaceHover};
    color: ${({$danger:r,theme:s})=>r?"#B91C1C":s.colors.textPrimary};
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,ze=l.div`
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.78rem;
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({$type:r})=>r==="error"?"rgba(200, 30, 30, 0.08)":r==="success"?"rgba(45, 106, 79, 0.10)":"rgba(15, 23, 42, 0.04)"};
  color: ${({$type:r,theme:s})=>r==="error"?"#B91C1C":r==="success"?"#1F513B":s.colors.textSecondary};
  border: 1px solid
    ${({$type:r,theme:s})=>r==="error"?"rgba(200, 30, 30, 0.22)":r==="success"?"rgba(45, 106, 79, 0.22)":s.colors.borderSubtle};
`,xa=l.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ma=l.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:r,theme:s})=>r?"#F8F9F7":s.colors.bgSurface};
  opacity: ${({$paused:r})=>r?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ha=l.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ga=l.div`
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
`,Ae=l.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$bg:r})=>r||"rgba(15, 23, 42, 0.06)"};
  color: ${({$color:r,theme:s})=>r||s.colors.textPrimary};
  white-space: nowrap;
`,or=l.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Fe=l.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:r})=>r==="allow"?"rgba(45, 106, 79, 0.10)":r==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:r})=>r==="allow"?"#1F513B":r==="app"?"#9A3412":"#991B1B"};
`,tr=l.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,ba=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:r})=>r.colors.textMuted};
`,fa=l.div`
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
`,Ye=l.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Qe=l.div`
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
`,Te=l.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,X=l.div`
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
`,ir=l.div`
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
`,ya=l.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:r,$tone:s,theme:k})=>r?s==="app"?"#B45309":k.colors.brandPrimary:k.colors.borderSubtle};
  background: ${({$active:r,$tone:s,theme:k})=>r?s==="app"?"rgba(180, 83, 9, 0.12)":k.colors.brandPrimarySubtle:"#FFFFFF"};
  color: ${({$active:r,$tone:s,theme:k})=>r?s==="app"?"#9A3412":k.colors.brandPrimary:k.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:r})=>r?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:r})=>r.colors.borderStrong};
  }
`,nr=l.label`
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
`,ja=l.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,_r=l.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 11px 12px;
  font-size: 0.8rem;
  font-weight: ${({$active:r})=>r?700:600};
  color: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.textSecondary};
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
    background: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:"transparent"};
  }

  &:hover {
    color: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.textPrimary};
  }
`,_a=l.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,va=l.article`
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
`,lr=l.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,dr=l.span`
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
`,wa=l.div`
  display: inline-flex;
  align-items: stretch;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid
    ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.borderSubtle};
  background: ${({$active:r,theme:s})=>r?s.colors.brandPrimarySubtle:"#FFFFFF"};

  .cat-main-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: none;
    background: transparent;
    color: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.textSecondary};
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
      ${({$active:r,theme:s})=>r?"rgba(45, 106, 79, 0.25)":s.colors.borderSubtle};
    background: ${({$inspected:r})=>r?"rgba(45, 106, 79, 0.16)":"transparent"};
    color: ${({$inspected:r,theme:s})=>r?s.colors.brandPrimary:s.colors.textMuted};
    cursor: pointer;
    &:hover {
      background: rgba(45, 106, 79, 0.12);
      color: ${({theme:r})=>r.colors.brandPrimary};
    }
  }
`,Sa=l.div`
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
`,Re=l.button`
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
`;function vr(r=null){return r?{mode:"CREATE",id:null,name:`Política — ${r.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(r.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function de(r){return String(r||"").split(/[\n,;]+/).map(s=>s.trim()).filter(Boolean)}function ka({token:r,isAdmin:s,units:k=[],allMachines:m=[],policySyncNonce:w=0,presetMachine:L=null,onClearPresetMachine:A=null}){const[F,V]=u.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[b,T]=u.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[ee,re]=u.useState(!1),[G,g]=u.useState("POLICIES"),[B,D]=u.useState("ALL"),[z,f]=u.useState({type:"",text:""}),[_,U]=u.useState(null),[x,E]=u.useState(null),[O,h]=u.useState(null),[S,R]=u.useState(null),[H,o]=u.useState(!1),[n,I]=u.useState(null),[W,M]=u.useState(null),[p,$]=u.useState(null),Q=u.useCallback(async()=>{if(r){re(!0);try{const[a,i]=await Promise.all([P.getPolicyCatalog(r),P.getPolicies(r)]);a&&V(a),i&&T(i)}catch(a){f({type:"error",text:a.message||"Falha ao carregar políticas de bloqueio."})}finally{re(!1)}}},[r]);u.useEffect(()=>{Q()},[Q,w]),u.useEffect(()=>{L&&s&&(E(vr(L)),A&&A())},[L,s,A]);const $e=u.useMemo(()=>{const a=[];for(const i of k||[])for(const j of i.sectors||[])a.push({id:j.id,name:v(j.name),unitName:v(i.name),floorLevel:Number(j.floor_level||1)});return a},[k]),ne=u.useMemo(()=>{const a=new Map;for(const i of F.categories||[])a.set(i.key,i.label);return a},[F.categories]),fe=u.useMemo(()=>{const a=b.policies||[];return B==="ALL"?a:a.filter(i=>i.scope_type===B)},[b.policies,B]);function ye(){f({type:"",text:""}),h(null),E(vr())}function pe(a){f({type:"",text:""}),h(null),E({mode:"EDIT",id:a.id,name:a.name||"",description:a.description||"",scope_type:a.scope_type||"GLOBAL",scope_id:a.scope_id?String(a.scope_id):"",is_enabled:Number(a.is_enabled)===1,block_categories:Array.isArray(a.block_categories)?[...a.block_categories]:[],blocked_domains_text:(a.blocked_domains||[]).join(`
`),allowed_domains_text:(a.allowed_domains||[]).join(`
`),blocked_apps_text:(a.blocked_apps||[]).join(`
`),allowed_apps_text:(a.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(a.enforce_browser_policies??1)===1,enforce_hosts_file:Number(a.enforce_hosts_file??1)===1,enforce_process_guard:Number(a.enforce_process_guard??1)===1,busy:!1,error:""})}function ae(){E(a=>{if(!a)return a;const i=(F.categories||[]).map(j=>j.key);return{...a,block_categories:i}})}function c(){E(a=>a&&{...a,block_categories:[]})}function y(){f({type:"",text:""}),I({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function N(a){f({type:"",text:""}),I({mode:"EDIT",key:a.key,label:a.label||"",description:a.description||"",domains:Array.isArray(a.domains)?[...a.domains]:[],addInput:"",is_system:!!a.is_system,busy:!1,error:""})}function J(){I(a=>{if(!a)return a;const i=de(a.addInput).map(q=>q.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),j=[...new Set([...a.domains,...i.filter(Boolean)])].sort();return{...a,domains:j,addInput:"",error:""}})}function qe(a){I(i=>i&&{...i,domains:i.domains.filter(j=>j!==a)})}async function le(a){var q,K,oe,Ce;if(a.preventDefault(),!n||!s)return;const i=de(n.addInput),j=[...new Set([...n.domains,...i])];I(t=>({...t,busy:!0,error:""}));try{const t={label:n.label.trim(),description:n.description.trim(),domains:j},d=n.mode==="EDIT"?await P.updatePolicyCategory(r,n.key,t):await P.createPolicyCategory(r,t);d!=null&&d.catalog&&V(d.catalog),d!=null&&d.overview&&T(d.overview),f({type:"success",text:n.mode==="EDIT"?`Categoria "${t.label}" atualizada (${((K=(q=d==null?void 0:d.category)==null?void 0:q.domains)==null?void 0:K.length)||j.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${t.label}" criada com ${((Ce=(oe=d==null?void 0:d.category)==null?void 0:oe.domains)==null?void 0:Ce.length)||j.length} sites.`}),I(null)}catch(t){I(d=>({...d,busy:!1,error:t.message||"Erro ao salvar categoria."}))}}async function Oe(a){if(s){$(a.key),f({type:"",text:""});try{const i=await P.resetPolicyCategory(r,a.key);i!=null&&i.catalog&&V(i.catalog),i!=null&&i.overview&&T(i.overview),f({type:"success",text:`Categoria "${a.label}" restaurada para os sites padrão de fábrica.`})}catch(i){f({type:"error",text:i.message||"Falha ao restaurar categoria."})}finally{$(null)}}}async function je(){if(!(!W||!s)){$(W.key);try{const a=await P.deletePolicyCategory(r,W.key);a!=null&&a.catalog&&V(a.catalog),a!=null&&a.overview&&T(a.overview),f({type:"success",text:`Categoria personalizada "${W.label}" excluída.`}),M(null)}catch(a){f({type:"error",text:a.message||"Não foi possível excluir a categoria."}),M(null)}finally{$(null)}}}function ue(a){E(i=>{if(!i)return i;const j=i.block_categories.includes(a);return{...i,block_categories:j?i.block_categories.filter(q=>q!==a):[...i.block_categories,a]}})}function Ge(a){E(i=>{if(!i)return i;const j=de(i.blocked_apps_text).map(oe=>oe.toLowerCase()),q=a.toLowerCase(),K=j.includes(q)?j.filter(oe=>oe!==q):[...j,q];return{...i,blocked_apps_text:K.join(`
`)}})}async function sr(a){if(s){U(a.id),f({type:"",text:""});try{const i=Number(a.is_enabled)!==1,j=await P.updatePolicy(r,a.id,{is_enabled:i});j!=null&&j.overview&&T(j.overview),f({type:"success",text:i?`Política "${a.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${a.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(i){f({type:"error",text:i.message||"Falha ao alternar status da política."})}finally{U(null)}}}async function He(a){if(a.preventDefault(),!x||!s)return;E(j=>({...j,busy:!0,error:""}));const i={name:x.name.trim(),description:x.description.trim()||null,scope_type:x.scope_type,scope_id:x.scope_type==="GLOBAL"?null:Number(x.scope_id||0),is_enabled:x.is_enabled,block_categories:x.block_categories,blocked_domains:de(x.blocked_domains_text),allowed_domains:de(x.allowed_domains_text),blocked_apps:de(x.blocked_apps_text),allowed_apps:de(x.allowed_apps_text),enforce_browser_policies:x.enforce_browser_policies,enforce_hosts_file:x.enforce_hosts_file,enforce_process_guard:x.enforce_process_guard};try{const j=x.mode==="EDIT"&&x.id?await P.updatePolicy(r,x.id,i):await P.createPolicy(r,i);j!=null&&j.overview?T(j.overview):await Q(),f({type:"success",text:x.mode==="EDIT"?`Política "${i.name}" atualizada e enfileirada para sincronização.`:`Política "${i.name}" criada. Os agentes Windows aplicarão automaticamente.`}),E(null)}catch(j){E(q=>({...q,busy:!1,error:j.message||"Erro ao salvar política."}))}}async function xe(){if(!(!S||!s)){o(!0);try{const a=await P.deletePolicy(r,S.id);a!=null&&a.overview?T(a.overview):await Q(),f({type:"success",text:`Política "${S.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),R(null)}catch(a){f({type:"error",text:a.message||"Erro ao excluir política."})}finally{o(!1)}}}const Z=b.summary||{},se=u.useMemo(()=>new Set(de(x==null?void 0:x.blocked_apps_text).map(a=>a.toLowerCase())),[x==null?void 0:x.blocked_apps_text]);return e.jsxs(ta,{"data-policies-section":"true",children:[e.jsxs(ia,{children:[e.jsxs(Ue,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:Z.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",Z.total_policies??0," cadastradas"]})]}),e.jsxs(Ue,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:Z.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",Z.protected_machines??0," com regras ativas"]})]}),e.jsxs(Ue,{$tone:(Z.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:Z.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Ue,{$tone:(Z.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:Z.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(na,{children:[e.jsxs(la,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(tr,{children:[e.jsxs(Y,{type:"button",onClick:Q,disabled:ee,children:[e.jsx(Or,{size:13}),e.jsx("span",{children:"Atualizar"})]}),s&&G==="POLICIES"&&e.jsxs(me,{type:"button","data-new-policy-btn":"true",onClick:ye,children:[e.jsx(ge,{size:14}),e.jsx("span",{children:"Nova política"})]}),s&&G==="CATEGORIES"&&e.jsxs(me,{type:"button","data-new-category-btn":"true",onClick:y,children:[e.jsx(ge,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(ja,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(_r,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":G==="POLICIES",$active:G==="POLICIES",onClick:()=>g("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(Ae,{children:(b.policies||[]).length})]}),e.jsxs(_r,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":G==="CATEGORIES",$active:G==="CATEGORIES",onClick:()=>g("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(Ae,{children:(F.categories||[]).length})]})]}),e.jsxs(da,{children:[!s&&e.jsxs(ze,{$type:"info","data-policies-readonly":"true",children:[e.jsx(ke,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(Z.error_machines??0)>0&&e.jsxs(ze,{$type:"error",children:[e.jsx(Ke,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[Z.error_machines," ",Z.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),z.text&&e.jsxs(ze,{$type:z.type,children:[z.type==="error"?e.jsx(Ke,{size:15}):e.jsx(Qr,{size:15}),e.jsx("span",{children:z.text})]}),G==="CATEGORIES"?e.jsx(_a,{"data-categories-view":"true",children:(F.categories||[]).map(a=>e.jsxs(va,{"data-category-card":a.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:v(a.label)}),e.jsx(Ae,{$bg:a.is_system?a.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:a.is_system?a.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:a.is_system?a.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),a.description&&e.jsx("p",{className:"cat-desc",children:v(a.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(a.domains||[]).length})," ",(a.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",a.policies_using_count??0," ",(a.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),s&&e.jsxs(tr,{children:[e.jsxs(Y,{type:"button","data-category-edit":a.key,onClick:()=>N(a),children:[e.jsx(Le,{size:13}),e.jsx("span",{children:"Editar sites"})]}),a.is_system&&a.is_customized&&e.jsxs(Y,{type:"button","data-category-reset":a.key,disabled:p===a.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>Oe(a),children:[e.jsx(Xr,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!a.is_system&&e.jsx(Y,{type:"button",$danger:!0,"data-category-delete":a.key,disabled:p===a.key,onClick:()=>M(a),children:e.jsx(er,{size:13})})]})]}),e.jsx(lr,{children:(a.domains||[]).map(i=>e.jsx(dr,{children:i},`${a.key}-${i}`))})]},a.key))}):e.jsxs(e.Fragment,{children:[e.jsx(ca,{children:e.jsx(pa,{children:[{key:"ALL",label:`Todas (${(b.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(a=>e.jsx(ua,{type:"button",$active:B===a.key,onClick:()=>D(a.key),children:a.label},a.key))})}),fe.length===0?e.jsxs(fa,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),s&&e.jsxs(me,{type:"button",onClick:ye,children:[e.jsx(ge,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(xa,{children:fe.map(a=>{const i=Number(a.is_enabled)===1,j=jr[a.scope_type]||jr.GLOBAL;return e.jsxs(ma,{$paused:!i,"data-policy-card":a.id,children:[e.jsxs(ha,{children:[e.jsxs(ga,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:v(a.name)}),e.jsx(Ae,{$bg:j.bg,$color:j.color,children:oa[a.scope_type]||a.scope_type}),e.jsx(Ae,{$bg:i?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:i?"#1F513B":"#4B5563",children:i?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:v(a.scope_label)}),a.scope_sublabel?` · ${v(a.scope_sublabel)}`:""]}),a.description&&e.jsx("span",{className:"p-desc",children:v(a.description)})]}),s&&e.jsxs(tr,{children:[e.jsx(Y,{type:"button","data-policy-toggle":a.id,disabled:_===a.id,onClick:()=>sr(a),children:e.jsx("span",{children:i?"Pausar":"Ativar"})}),e.jsxs(Y,{type:"button","data-policy-edit":a.id,onClick:()=>pe(a),children:[e.jsx(Le,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(Y,{type:"button",$danger:!0,"data-policy-delete":a.id,onClick:()=>R(a),children:[e.jsx(er,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(or,{children:[(a.block_categories||[]).map(q=>e.jsxs(Fe,{children:[e.jsx(rr,{size:11}),e.jsx("span",{children:ne.get(q)||q})]},`cat-${q}`)),(a.blocked_domains||[]).length>0&&e.jsx(Fe,{children:e.jsxs("span",{children:["+",a.blocked_domains.length," ",a.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(a.blocked_apps||[]).length>0&&e.jsx(Fe,{$tone:"app",children:e.jsxs("span",{children:[a.blocked_apps.length," ",a.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",a.blocked_apps.slice(0,3).join(", "),a.blocked_apps.length>3?"…":"",")"]})}),(a.allowed_domains||[]).length>0&&e.jsxs(Fe,{$tone:"allow",children:[e.jsx(ce,{size:11}),e.jsxs("span",{children:["Libera ",a.allowed_domains.join(", ")]})]}),(a.allowed_apps||[]).length>0&&e.jsxs(Fe,{$tone:"allow",children:[e.jsx(ce,{size:11}),e.jsxs("span",{children:["Libera apps: ",a.allowed_apps.join(", ")]})]})]}),e.jsxs(ba,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(a.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(a.enforce_hosts_file)?"Arquivo hosts":null,Number(a.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(br,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:a.synced_machines_count??0})," de"," ",e.jsx("strong",{children:a.affected_machines_count??0})," estações sincronizadas"]})]})]},a.id)})})]})]})]}),x&&e.jsx(Ye,{onClick:()=>!x.busy&&E(null),children:e.jsxs(Qe,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:x.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(Y,{type:"button",onClick:()=>!x.busy&&E(null),children:e.jsx(Se,{size:14})})]}),e.jsxs("form",{onSubmit:He,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[x.error&&e.jsxs(ze,{$type:"error",children:[e.jsx(Ke,{size:15}),e.jsx("span",{children:x.error})]}),e.jsxs(Te,{children:[e.jsxs(X,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:x.name,onChange:a=>E(i=>({...i,name:a.target.value}))})]}),e.jsxs(X,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:x.description,onChange:a=>E(i=>({...i,description:a.target.value}))})]})]}),e.jsxs(Te,{children:[e.jsxs(X,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:x.scope_type,onChange:a=>E(i=>({...i,scope_type:a.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),x.scope_type!=="GLOBAL"&&e.jsxs(X,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:x.scope_type==="UNIT"?"Selecione a unidade":x.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:x.scope_id,onChange:a=>E(i=>({...i,scope_id:a.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),x.scope_type==="UNIT"&&k.map(a=>e.jsxs("option",{value:a.id,children:[v(a.name)," (",a.code,")"]},a.id)),x.scope_type==="SECTOR"&&$e.map(a=>e.jsxs("option",{value:a.id,children:[a.unitName," · ",a.name]},a.id)),x.scope_type==="MACHINE"&&m.map(a=>e.jsxs("option",{value:a.id,children:[a.hostname," (",v(a.unit_name||"")," ·"," ",v(a.sector_name||""),")"]},a.id))]})]})]}),e.jsxs(ir,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(X,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(Re,{type:"button","data-select-all-cats":"true",onClick:x.block_categories.length===(F.categories||[]).length&&(F.categories||[]).length>0?c:ae,children:x.block_categories.length===(F.categories||[]).length&&(F.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),x.block_categories.length>0&&e.jsxs(Re,{type:"button","data-preview-selected-cats":"true",onClick:()=>h(a=>a==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(be,{size:12}),e.jsx("span",{children:O==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((F.categories||[]).filter(a=>x.block_categories.includes(a.key)).flatMap(a=>a.domains||[])).size})`})]})]})]}),e.jsx(or,{children:(F.categories||[]).map(a=>{const i=x.block_categories.includes(a.key),j=O===a.key;return e.jsxs(wa,{$active:i,$inspected:j,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":a.key,title:a.description,onClick:()=>ue(a.key),children:[i?e.jsx(ce,{size:12}):e.jsx(rr,{size:12}),e.jsxs("span",{children:[v(a.label)," (",(a.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":a.key,title:`Ver os ${(a.domains||[]).length} sites dentro de ${v(a.label)}`,"aria-label":`Ver sites de ${v(a.label)}`,onClick:()=>h(q=>q===a.key?null:a.key),children:e.jsx(be,{size:12})})]},a.key)})}),O&&(()=>{const a=O==="__SELECTED__",i=a?null:(F.categories||[]).find(K=>K.key===O),j=a?[...new Set((F.categories||[]).filter(K=>x.block_categories.includes(K.key)).flatMap(K=>K.domains||[]))].sort():(i==null?void 0:i.domains)||[],q=a?`Sites incluídos nas ${x.block_categories.length} categoria(s) selecionadas (${j.length})`:`${v((i==null?void 0:i.label)||"")} — ${j.length} sites incluídos`;return!a&&!i?null:e.jsxs(Sa,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:q}),e.jsxs("div",{className:"ip-actions",children:[s&&i&&e.jsxs(Re,{type:"button",onClick:()=>N(i),children:[e.jsx(Le,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(Re,{type:"button",onClick:()=>h(null),children:"Fechar"})]})]}),e.jsx(lr,{children:j.map(K=>e.jsx(dr,{children:K},`prev-${K}`))})]})})()]}),e.jsxs(Te,{children:[e.jsxs(X,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:x.blocked_domains_text,onChange:a=>E(i=>({...i,blocked_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(X,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:x.allowed_domains_text,onChange:a=>E(i=>({...i,allowed_domains_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(ir,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(X,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(or,{children:(F.suggested_apps||[]).map(a=>{const i=se.has(a.exe.toLowerCase());return e.jsxs(ya,{type:"button","data-app-chip":a.exe,$active:i,$tone:"app",onClick:()=>Ge(a.exe),children:[i?e.jsx(ce,{size:12}):e.jsx(ge,{size:12}),e.jsx("span",{children:a.label})]},a.exe)})})]}),e.jsxs(Te,{children:[e.jsxs(X,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:x.blocked_apps_text,onChange:a=>E(i=>({...i,blocked_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(X,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:x.allowed_apps_text,onChange:a=>E(i=>({...i,allowed_apps_text:a.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(ir,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(nr,{children:[e.jsx("input",{type:"checkbox",checked:x.enforce_browser_policies,onChange:a=>E(i=>({...i,enforce_browser_policies:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(nr,{children:[e.jsx("input",{type:"checkbox",checked:x.enforce_hosts_file,onChange:a=>E(i=>({...i,enforce_hosts_file:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(nr,{children:[e.jsx("input",{type:"checkbox",checked:x.enforce_process_guard,onChange:a=>E(i=>({...i,enforce_process_guard:a.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Y,{type:"button",disabled:x.busy,onClick:()=>E(null),children:"Cancelar"}),e.jsx(me,{type:"submit","data-policy-save-btn":"true",disabled:x.busy,children:x.busy?"Salvando…":x.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),n&&e.jsx(Ye,{style:{zIndex:980},onClick:()=>!n.busy&&I(null),children:e.jsxs(Qe,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:n.mode==="EDIT"?`Editar categoria — ${v(n.label)}`:"Nova categoria de sites"}),e.jsx(Y,{type:"button",onClick:()=>!n.busy&&I(null),children:e.jsx(Se,{size:14})})]}),e.jsxs("form",{onSubmit:le,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[n.error&&e.jsxs(ze,{$type:"error",children:[e.jsx(Ke,{size:15}),e.jsx("span",{children:n.error})]}),e.jsxs(Te,{children:[e.jsxs(X,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:n.label,onChange:a=>I(i=>({...i,label:a.target.value}))})]}),e.jsxs(X,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:n.description,onChange:a=>I(i=>({...i,description:a.target.value}))})]})]}),e.jsxs(X,{children:[e.jsxs("label",{children:["Sites nesta categoria (",n.domains.length,") — clique no × para remover"]}),n.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(lr,{children:n.domains.map(a=>e.jsxs(dr,{children:[e.jsx("span",{children:a}),e.jsx("button",{type:"button","data-remove-cat-domain":a,"aria-label":`Remover ${a}`,onClick:()=>qe(a),children:"×"})]},`ed-${a}`))})]}),e.jsxs(X,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:n.addInput,onChange:a=>I(i=>({...i,addInput:a.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(Re,{type:"button","data-cat-add-btn":"true",onClick:J,children:[e.jsx(ge,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Y,{type:"button",disabled:n.busy,onClick:()=>I(null),children:"Cancelar"}),e.jsx(me,{type:"submit","data-category-save-btn":"true",disabled:n.busy,children:n.busy?"Salvando…":"Salvar categoria"})]})]})]})}),W&&e.jsx(Ye,{onClick:()=>!p&&M(null),children:e.jsxs(Qe,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(Y,{type:"button",onClick:()=>!p&&M(null),children:e.jsx(Se,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:v(W.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Y,{type:"button",disabled:!!p,onClick:()=>M(null),children:"Cancelar"}),e.jsx(me,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!p,onClick:je,children:"Excluir categoria"})]})]})}),S&&e.jsx(Ye,{onClick:()=>!H&&R(null),children:e.jsxs(Qe,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(Y,{type:"button",onClick:()=>!H&&R(null),children:e.jsx(Se,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:v(S.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Y,{type:"button",disabled:H,onClick:()=>R(null),children:"Cancelar"}),e.jsx(me,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:H,onClick:xe,children:H?"Excluindo…":"Excluir política"})]})]})})]})}const $a=l.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ca=l.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Xe=l.div`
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
    color: ${({$tone:r,theme:s})=>r||s.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:r})=>r.colors.textMuted};
  }
`,cr=l.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,pr=l.div`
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
`,wr=l.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Sr=l.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,te=l.div`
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
    font-family: ${({$mono:r,theme:s})=>r?s.fonts.mono:"inherit"};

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
`,ve=l.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid ${({$checked:r,theme:s})=>r?"rgba(45, 106, 79, 0.35)":s.colors.borderSubtle};
  background: ${({$checked:r,theme:s})=>r?"rgba(45, 106, 79, 0.05)":s.colors.bgSurfaceSubtle};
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
`,Ea=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,kr=l.button`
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
`,$r=l.button`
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
`,ur=l.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.35)":s.colors.borderStrong};
  background: ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.06)":s.colors.bgSurface};
  color: ${({$danger:r,theme:s})=>r?"#B91C1C":s.colors.textPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.12)":s.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Cr=l.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":r==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":r==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":r==="info"?"#334155":"#166534"};
`,Na=l.div`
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
`,Pa=l.ol`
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
`,za=l.div`
  width: 100%;
  overflow-x: auto;
`,Aa=l.table`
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
`,xr=l.span`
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
`;function Fa(r){if(!r)return"—";const s=new Date(r);return Number.isNaN(s.getTime())?"—":s.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function Ta(r){if(r==null)return"Em andamento";const s=Math.max(0,Number(r));if(s<60)return`${s}s`;const k=Math.floor(s/60),m=s%60;return k<60?m>0?`${k}m ${m}s`:`${k}m`:`${Math.floor(k/60)}h ${k%60}m`}function Ra({token:r,currentUser:s,remoteSyncNonce:k=0}){const m=(s==null?void 0:s.role)==="ADMIN_N2",w=(s==null?void 0:s.role)==="ADMIN_N2"||(s==null?void 0:s.role)==="TECH_N1",[L,A]=u.useState(!0),[F,V]=u.useState(!1),[b,T]=u.useState(!1),[ee,re]=u.useState(null),[G,g]=u.useState(!1),[B,D]=u.useState(!1),[z,f]=u.useState({type:"",text:""}),[_,U]=u.useState(null),[x,E]=u.useState(null),[O,h]=u.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[S,R]=u.useState([]),[H,o]=u.useState(!1),[n,I]=u.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0,recording_enabled:!0,recording_fps:8,recording_quality:55,recording_max_width:1280,recording_retention_days:30,recording_max_storage_mb:5120,recording_show_banner:!0,require_session_reason:!0}),W=u.useRef(!1),M=u.useRef(0),p=u.useCallback(c=>{W.current=!0,I(c)},[]),$=u.useCallback((c,{forceForm:y=!1}={})=>{if(c){if(y||!W.current){const N=c.config||{},J=Number(N.recording_fps||8);I({is_enabled:!!Number(N.is_enabled),server_host:N.server_host||"",relay_host:N.relay_host||N.server_host||"",public_key:N.public_key||"",client_download_url:N.client_download_url||"",client_sha256:N.client_sha256||"",auto_install_client:!!Number(N.auto_install_client),rotate_password_after_session:N.rotate_password_after_session!==void 0?!!Number(N.rotate_password_after_session):!0,recording_enabled:N.recording_enabled!==void 0?!!Number(N.recording_enabled):!0,recording_fps:[1,2,5,8].includes(J)?J:8,recording_quality:Number(N.recording_quality||55),recording_max_width:[960,1280,1920].includes(Number(N.recording_max_width))?Number(N.recording_max_width):1280,recording_retention_days:Number(N.recording_retention_days||30),recording_max_storage_mb:Number(N.recording_max_storage_mb||5120),recording_show_banner:N.recording_show_banner!==void 0?!!Number(N.recording_show_banner):!0,require_session_reason:N.require_session_reason!==void 0?!!Number(N.require_session_reason):!0}),y&&(W.current=!1)}c.summary&&h(c.summary),Array.isArray(c.recent_sessions)&&R(c.recent_sessions)}},[]),Q=u.useCallback(async({forceForm:c=!1}={})=>{if(!r)return;const y=++M.current;A(!0);try{const[N,J]=await Promise.all([P.getRemoteConfig(r),m?P.getRemoteRecordingStorage(r).catch(()=>null):Promise.resolve(null)]);if(y!==M.current)return;$(N,{forceForm:c}),J&&U(J)}catch(N){y===M.current&&f({type:"error",text:N.message})}finally{y===M.current&&A(!1)}},[r,m,$]);u.useEffect(()=>{Q()},[Q,k]);async function $e(c){if(c.preventDefault(),!m)return;const y=++M.current;V(!0),f({type:"",text:""});try{const N=await P.updateRemoteConfig(r,{is_enabled:n.is_enabled,server_host:n.server_host.trim(),relay_host:(n.relay_host||n.server_host).trim(),public_key:n.public_key.trim(),client_download_url:n.client_download_url.trim(),client_sha256:n.client_sha256.trim(),auto_install_client:n.auto_install_client,rotate_password_after_session:n.rotate_password_after_session,recording_enabled:n.recording_enabled,recording_fps:Number(n.recording_fps||8),recording_quality:Number(n.recording_quality||55),recording_max_width:Number(n.recording_max_width||1280),recording_retention_days:Number(n.recording_retention_days||30),recording_max_storage_mb:Number(n.recording_max_storage_mb||5120),recording_show_banner:n.recording_show_banner,require_session_reason:n.require_session_reason,default_access_mode:"UNATTENDED"});y>=M.current&&($(N,{forceForm:!0}),m&&P.getRemoteRecordingStorage(r).then(U).catch(()=>{})),f({type:"ok",text:n.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(N){f({type:"error",text:N.message})}finally{V(!1)}}async function ne(){if(!(!m||H)){o(!0),f({type:"",text:""});try{const c=await P.recompressRemoteRecordings(r,{limit:15});f({type:"ok",text:`Compactação MP4 H.264 iniciada em segundo plano para ${(c==null?void 0:c.pending_frames_count)||0} gravação(ões) (${Number((c==null?void 0:c.pending_frames_mb)||0).toFixed(1)} MB em quadros brutos). O espaço será liberado automaticamente ao concluir.`}),setTimeout(()=>{m&&P.getRemoteRecordingStorage(r).then(U).catch(()=>{})},4e3)}catch(c){f({type:"error",text:c.message})}finally{o(!1)}}}async function fe(){if(w){T(!0),f({type:"",text:""});try{await P.downloadTechnicianSetupScript(r),f({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(c){f({type:"error",text:c.message})}finally{T(!1)}}}async function ye(c){if(!(!w||!c)){re(c);try{await P.endRemoteSession(r,c),await Q(),f({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(y){f({type:"error",text:y.message})}finally{re(null)}}}const pe=!!(n.server_host.trim()&&n.public_key.trim()),ae="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return e.jsxs($a,{"data-remote-settings-section":"true",children:[e.jsxs(Ca,{children:[e.jsxs(Xe,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[O.ready_machines," / ",O.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(Xe,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:O.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(Xe,{$tone:O.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:O.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(Xe,{$tone:O.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[O.pending_machines," / ",O.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),z.text&&e.jsx(Cr,{$type:z.type,role:"status","data-remote-feedback":z.type,children:z.text}),e.jsxs(cr,{children:[e.jsxs(pr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Gr,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs($r,{type:"button",onClick:()=>g(c=>!c),children:[e.jsx(Jr,{size:13}),e.jsx("span",{children:G?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs($r,{type:"button",onClick:()=>Q({forceForm:!0}),disabled:L,children:[e.jsx(Or,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(wr,{children:[!m&&e.jsx(Cr,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),G&&e.jsxs(Na,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(ur,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var c;(c=navigator.clipboard)==null||c.writeText(ae).catch(()=>{}),D(!0),setTimeout(()=>D(!1),1600)},children:[B?e.jsx(ce,{size:12}):e.jsx(Hr,{size:12}),e.jsx("span",{children:B?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:ae})]}),e.jsxs("form",{onSubmit:$e,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(ve,{$checked:n.is_enabled,$disabled:!m,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:n.is_enabled,disabled:!m,onChange:c=>p(y=>({...y,is_enabled:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(Sr,{children:[e.jsxs(te,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!m,value:n.server_host,onChange:c=>p(y=>({...y,server_host:c.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(te,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!m,value:n.relay_host,onChange:c=>p(y=>({...y,relay_host:c.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(te,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!m,value:n.public_key,onChange:c=>p(y=>({...y,public_key:c.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(te,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!m,value:n.client_download_url,onChange:c=>p(y=>({...y,client_download_url:c.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(te,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!m,value:n.client_sha256,onChange:c=>p(y=>({...y,client_sha256:c.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(ve,{$checked:n.rotate_password_after_session,$disabled:!m,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:n.rotate_password_after_session,disabled:!m,onChange:c=>p(y=>({...y,rotate_password_after_session:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(ve,{$checked:n.auto_install_client,$disabled:!m,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:n.auto_install_client,disabled:!m,onChange:c=>p(y=>({...y,auto_install_client:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),e.jsxs("div",{"data-remote-recording-config":"true",style:{border:"1px solid rgba(15, 118, 110, 0.24)",background:"rgba(15, 118, 110, 0.03)",borderRadius:10,padding:"14px 16px",display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 320px",minWidth:0},children:[e.jsxs("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"#0F172A",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ke,{size:15}),e.jsx("span",{children:"Gravação Auditável de Sessões (PAM / LGPD)"})]}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#5B655F",marginTop:2},children:"Vídeo MP4 H.264 fluido com cursor real + linha do tempo de janelas (zero keylogger), cifrado em AES-256-GCM na VPS com selo SHA-256."})]}),m&&_&&e.jsxs("div",{"data-remote-recording-storage":"true",style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,minWidth:190},children:[e.jsxs("div",{style:{fontSize:"0.71rem",fontWeight:700,color:"#0F766E",fontFamily:"monospace"},children:[_.used_mb.toFixed(1)," MB / ",(_.quota_mb/1024).toFixed(1)," GB (",_.usage_pct,"%)"]}),e.jsx("div",{style:{width:190,height:6,borderRadius:999,background:"#E2E8F0",overflow:"hidden"},children:e.jsx("div",{style:{width:`${Math.min(100,Math.max(0,Number(_.usage_pct||0)))}%`,height:"100%",background:_.usage_pct>85?"#DC2626":"#0F766E",transition:"width 0.3s ease"}})}),e.jsxs("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:[_.active_recordings_count," gravação(ões) ativa(s) · retenção ",_.retention_days,"d",_.ffmpeg_available?` · FFmpeg${_.ffmpeg_version?` v${_.ffmpeg_version}`:""} ativo`:" · FFmpeg ausente"]}),Number(_.uncompacted_frames_count||0)>0&&_.ffmpeg_available&&e.jsx("button",{type:"button","data-remote-recompress-btn":"true",disabled:H,onClick:ne,style:{marginTop:2,height:24,padding:"0 9px",borderRadius:6,border:"1px solid rgba(15, 118, 110, 0.35)",background:"#FFFFFF",color:"#0F766E",fontSize:"0.68rem",fontWeight:700,cursor:H?"wait":"pointer"},children:H?"Iniciando compactação...":`Compactar ${_.uncompacted_frames_count} para MP4 (${Number(_.uncompacted_frames_mb||0).toFixed(1)} MB)`}),Number(_.transcode_queue_size||0)>0&&e.jsxs("div",{style:{fontSize:"0.66rem",color:"#0F766E",fontWeight:600},children:["Compactando ",_.transcode_queue_size," vídeo(s) em MP4..."]})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(ve,{$checked:n.recording_enabled,$disabled:!m,children:[e.jsx("input",{id:"remote-recording-enabled-toggle",type:"checkbox",checked:n.recording_enabled,disabled:!m,onChange:c=>p(y=>({...y,recording_enabled:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Gravar tela automaticamente ao acessar"}),e.jsx("span",{className:"tg-desc",children:"Inicia gravação fluida criptografada assim que qualquer sessão remota abre (agentes v2.14.0+ em MP4 H.264)."})]})]}),e.jsxs(ve,{$checked:n.recording_show_banner,$disabled:!m||!n.recording_enabled,children:[e.jsx("input",{id:"remote-recording-banner-toggle",type:"checkbox",checked:n.recording_show_banner,disabled:!m||!n.recording_enabled,onChange:c=>p(y=>({...y,recording_show_banner:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exibir banner de transparência LGPD na estação"}),e.jsx("span",{className:"tg-desc",children:"Aviso discreto no topo da tela informando ao usuário que o suporte está gravado para auditoria."})]})]}),e.jsxs(ve,{$checked:n.require_session_reason,$disabled:!m,children:[e.jsx("input",{id:"remote-require-reason-toggle","data-remote-require-reason-toggle":"true",type:"checkbox",checked:n.require_session_reason,disabled:!m,onChange:c=>p(y=>({...y,require_session_reason:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Exigir motivo / nº do chamado antes de conectar"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): impede abrir acesso remoto sem justificativa mínima de 5 caracteres."})]})]})]}),e.jsxs(Sr,{children:[e.jsxs(te,{children:[e.jsx("label",{htmlFor:"remote-recording-fps",children:"Fluidez da gravação (MP4 H.264)"}),e.jsxs("select",{id:"remote-recording-fps",disabled:!m||!n.recording_enabled,value:n.recording_fps,onChange:c=>p(y=>({...y,recording_fps:Number(c.target.value)})),children:[e.jsx("option",{value:8,children:"8 FPS (Ultra-fluido — padrão, ~5 MB / 10 min em MP4)"}),e.jsx("option",{value:5,children:"5 FPS (Fluido econômico — ~3 MB / 10 min em MP4)"}),e.jsx("option",{value:2,children:"2 FPS (Ultra-econômico — ~1,5 MB / 10 min em MP4)"}),Number(n.recording_fps)===1&&e.jsx("option",{value:1,children:"1 FPS (Legado econômico)"})]})]}),e.jsxs(te,{children:[e.jsx("label",{htmlFor:"remote-recording-width",children:"Resolução máxima"}),e.jsxs("select",{id:"remote-recording-width",disabled:!m||!n.recording_enabled,value:n.recording_max_width,onChange:c=>p(y=>({...y,recording_max_width:Number(c.target.value)})),children:[e.jsx("option",{value:960,children:"960px (Ultra-econômico)"}),e.jsx("option",{value:1280,children:"1280px HD (Recomendado)"}),e.jsx("option",{value:1920,children:"1920px Full HD"})]})]}),e.jsxs(te,{children:[e.jsx("label",{htmlFor:"remote-recording-retention",children:"Retenção automática na VPS"}),e.jsxs("select",{id:"remote-recording-retention",disabled:!m,value:n.recording_retention_days,onChange:c=>p(y=>({...y,recording_retention_days:Number(c.target.value)})),children:[e.jsx("option",{value:7,children:"7 dias"}),e.jsx("option",{value:15,children:"15 dias"}),e.jsx("option",{value:30,children:"30 dias (Padrão econômico)"}),e.jsx("option",{value:60,children:"60 dias"}),e.jsx("option",{value:90,children:"90 dias"}),e.jsx("option",{value:180,children:"180 dias (Auditoria estendida)"}),e.jsx("option",{value:365,children:"365 dias"})]})]}),e.jsxs(te,{children:[e.jsx("label",{htmlFor:"remote-recording-quota",children:"Limite máximo de disco (expurgo FIFO)"}),e.jsxs("select",{id:"remote-recording-quota",disabled:!m,value:n.recording_max_storage_mb,onChange:c=>p(y=>({...y,recording_max_storage_mb:Number(c.target.value)})),children:[e.jsx("option",{value:1024,children:"1 GB"}),e.jsx("option",{value:2048,children:"2 GB"}),e.jsx("option",{value:5120,children:"5 GB (Padrão VPS)"}),e.jsx("option",{value:10240,children:"10 GB"}),e.jsx("option",{value:20480,children:"20 GB"}),e.jsx("option",{value:51200,children:"50 GB"})]})]})]})]}),m&&e.jsxs(Ea,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ke,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(kr,{type:"submit",disabled:F,"data-remote-save-btn":"true",children:F?"Salvando...":"Salvar configuração"})]})]})]})]}),w&&e.jsxs(cr,{"data-remote-tech-setup-card":"true",children:[e.jsxs(pr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(kr,{type:"button",disabled:!pe||b,onClick:fe,"data-remote-download-script-btn":"true",title:pe?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(Wr,{size:14}),e.jsx("span",{children:b?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(wr,{children:e.jsxs(Pa,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(cr,{"data-remote-sessions-card":"true",children:[e.jsxs(pr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(br,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[S.length," registro(s) recente(s)"]})]}),e.jsx(za,{children:e.jsxs(Aa,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),m&&e.jsx("th",{children:"Gravação"}),w&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:S.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6+(m?1:0)+(w?1:0),style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):S.map(c=>{const y=c.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:v(c.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[v(c.unit_name||""),c.sector_name?` · ${v(c.sector_name)}`:""]})]}),e.jsx("td",{children:v(c.user_name||"Operador")}),e.jsx("td",{children:c.reason?v(c.reason):"—"}),e.jsx("td",{className:"mono",children:Fa(c.started_at)}),e.jsx("td",{className:"mono",children:Ta(c.duration_seconds)}),e.jsx("td",{children:e.jsx(xr,{$bg:y?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:y?"#1D4ED8":"#1F513B",children:y?"Ativa":"Encerrada"})}),m&&e.jsx("td",{children:c.has_recording?e.jsxs(ur,{type:"button","data-settings-watch-recording":c.session_uuid,onClick:()=>E(c.session_uuid),title:c.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado (AES-256-GCM)":`Assistir gravação criptografada (${c.recording_frame_count||0} quadros)`,children:[e.jsx(Vr,{size:11}),e.jsx("span",{children:c.recording_media_format==="MP4"?"Assistir (MP4)":`Assistir (${c.recording_frame_count||0}q)`})]}):c.recording_status==="RECORDING"?e.jsx(xr,{$bg:"rgba(220, 38, 38, 0.10)",$color:"#B91C1C",children:"● Gravando"}):c.recording_status==="EXPIRED_PURGED"?e.jsx(xr,{$bg:"rgba(100, 116, 139, 0.12)",$color:"#475569",children:"Expurgada"}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})}),w&&e.jsx("td",{children:y?e.jsxs(ur,{type:"button",$danger:!0,disabled:ee===c.session_uuid,onClick:()=>ye(c.session_uuid),children:[e.jsx(ar,{size:12}),e.jsx("span",{children:ee===c.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},c.session_uuid||c.id)})})]})})]}),m&&x&&e.jsx(sa,{token:r,sessionUuid:x,onClose:()=>E(null)})]})}const Ba=l.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Da=l.div`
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
`,Er=l.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Nr=l.div`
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
`,Pr=l.button`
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
`,Je=l.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid ${({theme:r})=>r.colors.borderStrong};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,theme:s})=>r?"#B91C1C":s.colors.textPrimary};
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.09)":s.colors.bgSurfaceHover};
  }
`,Ia=l.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,zr=l.table`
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
`,mr=l.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$tone:r})=>r==="ok"?"rgba(31, 122, 84, 0.12)":r==="warn"?"rgba(217, 119, 6, 0.13)":r==="info"?"rgba(29, 78, 216, 0.11)":"rgba(100, 116, 139, 0.13)"};
  color: ${({$tone:r})=>r==="ok"?"#166534":r==="warn"?"#92400E":r==="info"?"#1E40AF":"#475569"};
`,Ma=l.form`
  padding: 16px 18px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 12px;
`,La=l.div`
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
`,qa=l.div`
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
`,Ur=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}],Ar={GLOBAL:"Global",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},Oa={SCHEDULED_SHUTDOWN:{label:"Desligamento executado",tone:"ok"},USER_DEFERRED:{label:"Adiado pelo usuário",tone:"warn"},CANCELLED_ACTIVE_SESSION:{label:"Cancelado (em uso)",tone:"info"},SKIPPED_PROTECTED:{label:"Poupado (protegido)",tone:"muted"}},Fr={id:null,name:"",scope_type:"GLOBAL",scope_id:"",shutdown_time:"18:30",days_of_week:[1,2,3,4,5],action_type:"SHUTDOWN",warning_minutes:5,allow_user_defer:!0,defer_minutes:60,max_defers_per_day:2,respect_unit_24h:!0,is_enabled:!0};function Yr(r){if(Array.isArray(r)){const m=[...new Set(r.map(Number).filter(w=>w>=1&&w<=7))].sort((w,L)=>w-L);return m.length>0?m:[1,2,3,4,5]}const s=String(r||"").trim();if(!s)return[1,2,3,4,5];const k=[...new Set(s.split(",").map(m=>Number(m.trim())).filter(m=>m>=1&&m<=7))].sort((m,w)=>m-w);return k.length>0?k:[1,2,3,4,5]}function Ga(r){const s=Yr(r);return s.join(",")==="1,2,3,4,5"?"Seg–Sex":s.join(",")==="1,2,3,4,5,6,7"?"Todos os dias":s.map(k=>{var m;return((m=Ur.find(w=>w.id===k))==null?void 0:m.label)||String(k)}).join(", ")}function Ha(r){return r.scope_type==="MACHINE"?r.machine_hostname||`Estação #${r.machine_id}`:r.scope_type==="SECTOR"?r.sector_name||`Setor #${r.sector_id}`:r.scope_type==="UNIT"?r.unit_name||`Unidade #${r.unit_id}`:"Toda a rede"}function Wa(r){if(!r)return"—";const s=new Date(r);return Number.isNaN(s.getTime())?String(r):s.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function Va({token:r,currentUser:s,units:k=[],allMachines:m=[],powerSyncNonce:w=0}){const L=(s==null?void 0:s.role)==="ADMIN_N2",[A,F]=u.useState([]),[V,b]=u.useState([]),[T,ee]=u.useState(!0),[re,G]=u.useState(!1),[g,B]=u.useState(Fr),[D,z]=u.useState(!1),[f,_]=u.useState(null),U=u.useMemo(()=>{const o=new Map;for(const n of m)n.sector_id&&!o.has(Number(n.sector_id))&&o.set(Number(n.sector_id),{id:Number(n.sector_id),name:v(n.sector_name||`Setor #${n.sector_id}`),unitName:v(n.unit_name||"")});return[...o.values()].sort((n,I)=>n.name.localeCompare(I.name,"pt-BR"))},[m]),x=u.useCallback(async()=>{if(r)try{const o=await P.getPowerSchedules(r);F(Array.isArray(o.schedules)?o.schedules:[]),b(Array.isArray(o.recent_events)?o.recent_events:[])}catch(o){_({err:!0,text:o.message||"Falha ao carregar agendas de desligamento."})}finally{ee(!1)}},[r]);u.useEffect(()=>{x()},[x,w]);function E(){_(null),B({...Fr}),G(!0)}function O(o){_(null);const n=o.scope_type==="UNIT"?o.unit_id:o.scope_type==="SECTOR"?o.sector_id:o.scope_type==="MACHINE"?o.machine_id:"";B({id:o.id,name:o.name||"",scope_type:o.scope_type||"GLOBAL",scope_id:n?String(n):"",shutdown_time:o.shutdown_time||"18:30",days_of_week:Yr(o.days_of_week),action_type:o.action_type||"SHUTDOWN",warning_minutes:Number(o.warning_minutes??5),allow_user_defer:!!o.allow_user_defer,defer_minutes:Number(o.defer_minutes??60),max_defers_per_day:Number(o.max_defers_per_day??2),respect_unit_24h:!!o.respect_unit_24h,is_enabled:!!o.is_enabled}),G(!0)}function h(o){B(n=>{const W=n.days_of_week.includes(o)?n.days_of_week.filter(M=>M!==o):[...n.days_of_week,o].sort((M,p)=>M-p);return{...n,days_of_week:W.length>0?W:n.days_of_week}})}async function S(o){if(o.preventDefault(),!(!L||D)){z(!0),_(null);try{const n=g.scope_id?Number(g.scope_id):null,I={name:g.name.trim(),scope_type:g.scope_type,unit_id:g.scope_type==="UNIT"?n:null,sector_id:g.scope_type==="SECTOR"?n:null,machine_id:g.scope_type==="MACHINE"?n:null,shutdown_time:g.shutdown_time,days_of_week:g.days_of_week,action_type:g.action_type,warning_minutes:Number(g.warning_minutes),allow_user_defer:!!g.allow_user_defer,defer_minutes:Number(g.defer_minutes),max_defers_per_day:Number(g.max_defers_per_day),respect_unit_24h:!!g.respect_unit_24h,is_enabled:!!g.is_enabled};g.id?(await P.updatePowerShutdownSchedule(r,g.id,I),_({err:!1,text:"Agenda de desligamento atualizada e sincronizada com os agentes."})):(await P.createPowerShutdownSchedule(r,I),_({err:!1,text:"Agenda de desligamento criada. Agentes v2.12+ sincronizam automaticamente."})),G(!1),await x()}catch(n){_({err:!0,text:n.message||"Não foi possível salvar a agenda."})}finally{z(!1)}}}async function R(o){if(L){_(null);try{await P.updatePowerShutdownSchedule(r,o.id,{is_enabled:!o.is_enabled}),await x()}catch(n){_({err:!0,text:n.message||"Falha ao alternar status da agenda."})}}}async function H(o){if(L){_(null);try{await P.deletePowerShutdownSchedule(r,o.id),_({err:!1,text:`Agenda "${o.name}" removida com sucesso.`}),await x()}catch(n){_({err:!0,text:n.message||"Falha ao excluir agenda."})}}}return e.jsxs(Ba,{"data-power-schedules-section":"true",children:[e.jsxs(Da,{children:[e.jsx(ke,{size:18,style:{flexShrink:0,marginTop:1}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Proteção automática ativa:"})," unidades marcadas como ",e.jsx("strong",{children:"24 horas (UPA/Hospital)"})," ","e equipamentos com chassi ",e.jsx("strong",{children:"Servidor"})," nunca são desligados automaticamente. Antes de executar, o agente exibe um ",e.jsx("strong",{children:"aviso com contagem regressiva"})," na tela e permite ao profissional clicar em"," ",e.jsx("strong",{children:"“Adiar”"})," caso ainda esteja em atendimento. Precedência:"," ",e.jsx("strong",{children:"Estação > Setor > Unidade > Global"}),"."]})]}),f&&e.jsx(Ia,{$err:f.err,children:f.text}),e.jsxs(Er,{children:[e.jsxs(Nr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(Kr,{size:16})," Agendas de Desligamento Automático"]}),e.jsx("p",{children:"Programe horários fora do expediente para desligar ou hibernar estações automaticamente e reduzir a conta de luz."})]}),L&&e.jsxs(Pr,{type:"button",onClick:E,"data-power-new-btn":"true",children:[e.jsx(ge,{size:14}),e.jsx("span",{children:"Nova agenda"})]})]}),re&&L&&e.jsxs(Ma,{onSubmit:S,"data-power-schedule-form":"true",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("strong",{style:{fontSize:"0.84rem"},children:g.id?"Editar agenda de desligamento":"Criar nova agenda de desligamento"}),e.jsx(Je,{type:"button",onClick:()=>G(!1),title:"Fechar formulário",children:e.jsx(Se,{size:13})})]}),e.jsxs(La,{children:[e.jsxs("label",{className:"span2",children:["Nome da agenda",e.jsx("input",{type:"text",required:!0,"data-power-input":"name",placeholder:"Ex.: Desligamento Noturno USFs (18:30)",value:g.name,onChange:o=>B({...g,name:o.target.value})})]}),e.jsxs("label",{children:["Horário local (HH:MM)",e.jsx("input",{type:"time",required:!0,"data-power-input":"time",value:g.shutdown_time,onChange:o=>B({...g,shutdown_time:o.target.value})})]}),e.jsxs("label",{children:["Escopo",e.jsxs("select",{"data-power-input":"scope_type",value:g.scope_type,onChange:o=>B({...g,scope_type:o.target.value,scope_id:""}),children:[e.jsx("option",{value:"GLOBAL",children:"Global (toda a rede)"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor específico"}),e.jsx("option",{value:"MACHINE",children:"Estação específica"})]})]}),g.scope_type!=="GLOBAL"&&e.jsxs("label",{className:"span2",children:["Alvo (",Ar[g.scope_type],")",e.jsxs("select",{required:!0,"data-power-input":"scope_id",value:g.scope_id,onChange:o=>B({...g,scope_id:o.target.value}),children:[e.jsx("option",{value:"",children:"Selecione..."}),g.scope_type==="UNIT"&&k.map(o=>e.jsxs("option",{value:o.id,children:[v(o.name)," (",v(o.neighborhood||"Ipojuca"),")"]},o.id)),g.scope_type==="SECTOR"&&U.map(o=>e.jsxs("option",{value:o.id,children:[o.name," — ",o.unitName]},o.id)),g.scope_type==="MACHINE"&&m.filter(o=>Number(o.is_revoked||0)!==1).map(o=>e.jsxs("option",{value:o.id,children:[o.hostname," (",v(o.unit_name||""),")"]},o.id))]})]}),e.jsxs("label",{children:["Ação no Windows",e.jsxs("select",{value:g.action_type,onChange:o=>B({...g,action_type:o.target.value}),children:[e.jsx("option",{value:"SHUTDOWN",children:"Desligar (economia total)"}),e.jsx("option",{value:"HIBERNATE",children:"Hibernar (preserva abas)"})]})]}),e.jsxs("label",{children:["Aviso prévio na tela (min)",e.jsx("input",{type:"number",min:1,max:30,value:g.warning_minutes,onChange:o=>B({...g,warning_minutes:Number(o.target.value)})})]}),e.jsxs("label",{children:["Adiamento (min) / Máx. por dia",e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("input",{type:"number",min:15,max:180,disabled:!g.allow_user_defer,value:g.defer_minutes,onChange:o=>B({...g,defer_minutes:Number(o.target.value)}),style:{width:"55%"}}),e.jsx("input",{type:"number",min:0,max:5,disabled:!g.allow_user_defer,value:g.max_defers_per_day,onChange:o=>B({...g,max_defers_per_day:Number(o.target.value)}),style:{width:"45%"}})]})]}),e.jsxs("label",{className:"full",children:["Dias da semana",e.jsx(qa,{children:Ur.map(o=>e.jsx("button",{type:"button",className:g.days_of_week.includes(o.id)?"active":"",onClick:()=>h(o.id),children:o.label},o.id))})]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:g.allow_user_defer,onChange:o=>B({...g,allow_user_defer:o.target.checked})}),"Permitir que o profissional clique em “Adiar” na bandeja se estiver em atendimento"]}),e.jsxs("label",{className:"check-line full",children:[e.jsx("input",{type:"checkbox",checked:g.respect_unit_24h,onChange:o=>B({...g,respect_unit_24h:o.target.checked})}),"Poupar automaticamente unidades 24h (UPA / Hospital / Maternidade)"]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:e.jsxs(Pr,{type:"submit",disabled:D,"data-power-save-btn":"true",children:[e.jsx(ce,{size:14}),e.jsx("span",{children:D?"Salvando...":g.id?"Salvar alterações":"Criar agenda"})]})})]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(zr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Escopo"}),e.jsx("th",{children:"Horário & Dias"}),e.jsx("th",{children:"Aviso & Adiamento"}),e.jsx("th",{style:{textAlign:"right"},children:"PCs Alvo"}),e.jsx("th",{children:"Status"}),L&&e.jsx("th",{style:{textAlign:"right"},children:"Ações"})]})}),e.jsx("tbody",{children:T?e.jsx("tr",{children:e.jsx("td",{colSpan:L?7:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Carregando agendas de desligamento..."})}):A.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:L?7:6,style:{textAlign:"center",padding:20,color:"#64748B"},children:["Nenhuma agenda de desligamento cadastrada. ",L?"Clique em “Nova agenda” para programar o desligamento fora do expediente.":""]})}):A.map(o=>e.jsxs("tr",{"data-power-schedule-row":o.id,children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:v(o.name)}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[o.action_type==="HIBERNATE"?"Hibernar":"Desligar",o.respect_unit_24h?" · Poupa 24h/UPA":""]})]}),e.jsxs("td",{children:[e.jsx(mr,{$tone:"info",children:Ar[o.scope_type]||o.scope_type}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#475569",marginTop:2},children:v(Ha(o))})]}),e.jsxs("td",{children:[e.jsx("span",{className:"mono",style:{fontWeight:700,fontSize:"0.84rem"},children:o.shutdown_time}),e.jsx("div",{style:{fontSize:"0.71rem",color:"#64748B"},children:Ga(o.days_of_week)})]}),e.jsxs("td",{style:{fontSize:"0.73rem",color:"#475569"},children:["Aviso ",o.warning_minutes," min",e.jsx("div",{children:o.allow_user_defer?`Adiar ${o.defer_minutes} min (até ${o.max_defers_per_day}×/dia)`:"Sem adiamento"})]}),e.jsx("td",{className:"mono",style:{textAlign:"right",fontWeight:700},children:Number(o.affected_machines_count||0)}),e.jsx("td",{children:e.jsx(mr,{$tone:o.is_enabled?"ok":"muted",children:o.is_enabled?"Ativa":"Pausada"})}),L&&e.jsx("td",{style:{textAlign:"right",whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",gap:5},children:[e.jsx(Je,{type:"button","data-power-toggle":o.id,title:o.is_enabled?"Pausar agenda":"Reativar agenda",onClick:()=>R(o),children:o.is_enabled?e.jsx(Zr,{size:12}):e.jsx(Vr,{size:12})}),e.jsx(Je,{type:"button",title:"Editar agenda",onClick:()=>O(o),children:e.jsx(Le,{size:12})}),e.jsx(Je,{type:"button",$danger:!0,title:"Excluir agenda",onClick:()=>H(o),children:e.jsx(er,{size:12})})]})})]},o.id))})]})})]}),e.jsxs(Er,{children:[e.jsx(Nr,{children:e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(br,{size:16})," Histórico de Desligamentos & Adiamentos"]}),e.jsx("p",{children:"Registro auditável das execuções automáticas e adiamentos solicitados pelos usuários nas unidades."})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(zr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Agenda"}),e.jsx("th",{children:"Usuário / Detalhes"})]})}),e.jsx("tbody",{children:V.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",padding:18,color:"#64748B"},children:"Nenhum desligamento automático ou adiamento registrado até o momento."})}):V.slice(0,30).map(o=>{const n=Oa[o.event_type]||{label:o.event_type,tone:"muted"};return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",style:{whiteSpace:"nowrap",fontSize:"0.73rem"},children:Wa(o.occurred_at||o.created_at)}),e.jsx("td",{style:{fontWeight:700},children:o.machine_hostname||o.hostname||`PC #${o.machine_id}`}),e.jsx("td",{style:{color:"#64748B"},children:v(o.unit_name||"—")}),e.jsx("td",{children:e.jsx(mr,{$tone:n.tone,children:n.label})}),e.jsx("td",{children:v(o.schedule_name||"—")}),e.jsx("td",{style:{color:"#475569",fontSize:"0.73rem"},children:[o.user_name?`Usuário: ${o.user_name}`:null,o.details].filter(Boolean).join(" · ")||"—"})]},o.id)})})]})})]})]})}const Ka=l.div`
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
`,Tr=l.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 14px;
  border-radius: 6px;
  border: none;
  background: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:"transparent"};
  color: ${({$active:r,theme:s})=>r?"#FFFFFF":s.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({$active:r,theme:s})=>r?"#FFFFFF":s.colors.textPrimary};
  }
`,Rr=l.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Br=l.div`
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
`,Ua=l.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ya=l.div`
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
`,Qa=l.div`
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
`,Xa=l.div`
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
`,Ja=l.button`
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
`,Za=l.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.25)":"rgba(31,122,84,0.25)"};
`,es=l.table`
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
`,hr={GREEN:0,YELLOW:.01885,RED_1:.04463,RED_2:.07877},rs=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}];function as({token:r,currentUser:s,units:k=[],allMachines:m=[],initialSubTab:w="TARIFF",powerSyncNonce:L=0}){const A=(s==null?void 0:s.role)==="ADMIN_N2",[F,V]=u.useState(w||"TARIFF");u.useEffect(()=>{w&&V(w)},[w]);const[b,T]=u.useState({city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500",tariff_flag:"GREEN",flag_surcharge_brl:"0.00000",work_start_hour:7,work_end_hour:17,work_days:[1,2,3,4,5],include_network_devices:!0,co2_kg_per_kwh:"0.0385"}),[ee,re]=u.useState({}),[G,g]=u.useState(!1),[B,D]=u.useState(null),[z,f]=u.useState(null),_=u.useCallback(async()=>{if(r)try{const h=await P.getEnergySettings(r),S=h.settings||{};T({city_name:S.city_name||"Ipojuca - PE",utility_provider:S.utility_provider||"Neoenergia Pernambuco",kwh_tariff_brl:Number(S.kwh_tariff_brl??1.125).toFixed(5),tariff_flag:S.tariff_flag||"GREEN",flag_surcharge_brl:Number(S.flag_surcharge_brl??0).toFixed(5),work_start_hour:Number(S.work_start_hour??7),work_end_hour:Number(S.work_end_hour??17),work_days:String(S.work_days||"1,2,3,4,5").split(",").map(R=>Number(R.trim())).filter(R=>R>=1&&R<=7),include_network_devices:S.include_network_devices!==!1,co2_kg_per_kwh:Number(S.co2_kg_per_kwh??.0385).toFixed(4)}),re(h.unit_overrides||{})}catch(h){f({err:!0,text:h.message})}},[r]);u.useEffect(()=>{_()},[_]);const U=Number(b.kwh_tariff_brl||0)+(b.tariff_flag==="CUSTOM"?Number(b.flag_surcharge_brl||0):hr[b.tariff_flag]||0),x=h=>{A&&T(S=>{const H=S.work_days.includes(h)?S.work_days.filter(o=>o!==h):[...S.work_days,h].sort((o,n)=>o-n);return{...S,work_days:H.length>0?H:[1]}})},E=async h=>{if(h.preventDefault(),!!A){g(!0),f(null);try{await P.updateEnergySettings(r,{city_name:b.city_name,utility_provider:b.utility_provider,kwh_tariff_brl:Number(b.kwh_tariff_brl),tariff_flag:b.tariff_flag,flag_surcharge_brl:b.tariff_flag==="CUSTOM"?Number(b.flag_surcharge_brl):hr[b.tariff_flag]||0,work_start_hour:Number(b.work_start_hour),work_end_hour:Number(b.work_end_hour),work_days:b.work_days.join(","),include_network_devices:b.include_network_devices,co2_kg_per_kwh:Number(b.co2_kg_per_kwh)}),f({err:!1,text:"Tarifa municipal e expediente salvos. Os custos do painel foram recalculados."}),await _()}catch(S){f({err:!0,text:S.message})}finally{g(!1)}}},O=async(h,S)=>{if(A){D(h),f(null);try{const R=ee[h]||{};await P.updateUnitEnergySettings(r,h,{...R,is_24h:S}),f({err:!1,text:`Regime de expediente da unidade atualizado (${S?"24 horas":"horário comercial"}).`}),await _()}catch(R){f({err:!0,text:R.message})}finally{D(null)}}};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},"data-energy-settings":"true",children:[e.jsxs(Ka,{children:[e.jsxs(Tr,{type:"button","data-energy-settings-tab":"TARIFF",$active:F==="TARIFF",onClick:()=>V("TARIFF"),children:[e.jsx(ar,{size:13}),e.jsx("span",{children:"Tarifa & Expediente"})]}),e.jsxs(Tr,{type:"button","data-energy-settings-tab":"SHUTDOWN",$active:F==="SHUTDOWN",onClick:()=>V("SHUTDOWN"),children:[e.jsx(Kr,{size:13}),e.jsx("span",{children:"Desligamento Automático"})]})]}),F==="SHUTDOWN"?e.jsx(Va,{token:r,currentUser:s,units:k,allMachines:m,powerSyncNonce:L}):e.jsxs(e.Fragment,{children:[e.jsxs(Rr,{children:[e.jsxs(Br,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(ar,{size:16})," Tarifa Elétrica & Expediente Padrão"]}),e.jsx("p",{children:"Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente."})]}),e.jsxs("div",{style:{padding:"6px 12px",borderRadius:8,background:"rgba(45,106,79,0.1)",color:"#166534",fontFamily:"monospace",fontWeight:700,fontSize:"0.84rem"},children:["Tarifa efetiva: R$ ",U.toFixed(5)," / kWh"]})]}),e.jsxs(Ua,{children:[z&&e.jsx(Za,{$err:z.err,children:z.text}),e.jsxs(Qa,{children:[e.jsx("strong",{children:"Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):"}),e.jsx("button",{type:"button",disabled:!A,onClick:()=>T(h=>({...h,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500"})),children:"Com impostos (~R$ 1,125/kWh)"}),e.jsx("button",{type:"button",disabled:!A,onClick:()=>T(h=>({...h,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"0.84400"})),children:"Base ANEEL s/ tributos (R$ 0,844/kWh)"})]}),e.jsxs("form",{onSubmit:E,children:[e.jsxs(Ya,{children:[e.jsxs("label",{children:["Cidade / Município",e.jsx("input",{disabled:!A,value:b.city_name,onChange:h=>T({...b,city_name:h.target.value})})]}),e.jsxs("label",{children:["Concessionária",e.jsx("input",{disabled:!A,value:b.utility_provider,onChange:h=>T({...b,utility_provider:h.target.value})})]}),e.jsxs("label",{children:["Tarifa base (R$ / kWh)",e.jsx("input",{"data-energy-input":"tariff",type:"number",step:"0.00001",min:"0.05",max:"10",disabled:!A,value:b.kwh_tariff_brl,onChange:h=>T({...b,kwh_tariff_brl:h.target.value})})]}),e.jsxs("label",{children:["Bandeira tarifária ANEEL",e.jsxs("select",{"data-energy-input":"flag",disabled:!A,value:b.tariff_flag,onChange:h=>{const S=h.target.value;T({...b,tariff_flag:S,flag_surcharge_brl:S==="CUSTOM"?b.flag_surcharge_brl:Number(hr[S]||0).toFixed(5)})},children:[e.jsx("option",{value:"GREEN",children:"Verde (+R$ 0,00000 / kWh)"}),e.jsx("option",{value:"YELLOW",children:"Amarela (+R$ 0,01885 / kWh)"}),e.jsx("option",{value:"RED_1",children:"Vermelha Patamar 1 (+R$ 0,04463 / kWh)"}),e.jsx("option",{value:"RED_2",children:"Vermelha Patamar 2 (+R$ 0,07877 / kWh)"}),e.jsx("option",{value:"CUSTOM",children:"Adicional personalizado"})]})]}),b.tariff_flag==="CUSTOM"&&e.jsxs("label",{children:["Adicional de bandeira (R$ / kWh)",e.jsx("input",{type:"number",step:"0.00001",min:"0",max:"2",disabled:!A,value:b.flag_surcharge_brl,onChange:h=>T({...b,flag_surcharge_brl:h.target.value})})]}),e.jsxs("label",{children:["Início do expediente padrão (hora)",e.jsx("input",{type:"number",min:0,max:23,disabled:!A,value:b.work_start_hour,onChange:h=>T({...b,work_start_hour:Number(h.target.value)})})]}),e.jsxs("label",{children:["Fim do expediente padrão (hora)",e.jsx("input",{type:"number",min:1,max:24,disabled:!A,value:b.work_end_hour,onChange:h=>T({...b,work_end_hour:Number(h.target.value)})})]}),e.jsxs("label",{className:"full",children:["Dias úteis padrão",e.jsx(Xa,{children:rs.map(h=>e.jsx("button",{type:"button",disabled:!A,className:b.work_days.includes(h.id)?"active":"",onClick:()=>x(h.id),children:h.label},h.id))})]}),e.jsxs("label",{children:["Fator de emissão CO₂ (kg / kWh · Brasil SIN)",e.jsx("input",{type:"number",step:"0.0001",min:"0",max:"2",disabled:!A,value:b.co2_kg_per_kwh,onChange:h=>T({...b,co2_kg_per_kwh:h.target.value})})]}),e.jsxs("label",{className:"check-row",style:{alignSelf:"end",paddingBottom:8},children:[e.jsx("input",{type:"checkbox",disabled:!A,checked:b.include_network_devices,onChange:h=>T({...b,include_network_devices:h.target.checked})}),"Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades"]})]}),A&&e.jsx("div",{style:{marginTop:16,display:"flex",justifyContent:"flex-end"},children:e.jsxs(Ja,{type:"submit",disabled:G,"data-energy-save-btn":"true",children:[e.jsx(ce,{size:14})," ",G?"Salvando...":"Salvar tarifa e expediente"]})})]})]})]}),e.jsxs(Rr,{children:[e.jsx(Br,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Regime de Funcionamento por Unidade (24h × Comercial)"}),e.jsxs("p",{children:["Marque UPAs, maternidades ou unidades de plantão como ",e.jsx("strong",{children:"24 horas"})," para que o turno noturno não seja classificado como desperdício fora do expediente."]})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(es,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{children:"Regime atual"}),e.jsx("th",{style:{textAlign:"right"},children:"Operação 24h"})]})}),e.jsx("tbody",{children:k.map(h=>{const R=!!(ee[h.id]||{}).is_24h;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:v(h.name)}),e.jsx("td",{style:{color:"#64748B"},children:v(h.neighborhood||"Ipojuca")}),e.jsx("td",{children:R?"Plantão 24 horas (7 dias/semana)":`Padrão (${b.work_start_hour}h–${b.work_end_hour}h)`}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,cursor:A?"pointer":"default"},children:[e.jsx("input",{type:"checkbox","data-unit-24h-toggle":h.id,disabled:!A||B===h.id,checked:R,onChange:H=>O(h.id,H.target.checked)}),e.jsx("span",{style:{fontSize:"0.74rem",fontWeight:600},children:"24h"})]})})]},h.id)})})]})})]})]})]})}const Dr={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"},ss=l.div`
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
`,os=l.div`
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
`,ts=l.div`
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
`,is=l.nav`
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
`,he=l.button`
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 9px 11px;
  border-radius: 7px;
  border: none;
  background: ${({$active:r,theme:s})=>r?s.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.textSecondary};
  font-size: 0.8rem;
  font-weight: ${({$active:r})=>r?700:500};
  text-align: left;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${({$active:r,theme:s})=>r?"rgba(45, 106, 79, 0.14)":s.colors.bgSurfaceHover};
    color: ${({$active:r,theme:s})=>r?s.colors.brandPrimary:s.colors.textPrimary};
  }

  @media (max-width: 900px) {
    width: auto;
    white-space: nowrap;
    flex-shrink: 0;
    padding: 8px 12px;
    font-size: 0.77rem;
  }
`,ns=l.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Be=l.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,De=l.div`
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
`,gr=l.div`
  padding: 20px;

  @media (max-width: 639px) {
    padding: 14px;
  }
`,ls=l.div`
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
`,ds=l.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ie=l.div`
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
`,Ie=l.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":"#166534"};
`,cs=l.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ps=l.div`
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
`,us=l.label`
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
`,Ir={cpu_warning_pct:80,cpu_critical_pct:95,ram_warning_pct:85,ram_critical_pct:95,disk_warning_pct:85,disk_critical_pct:95,temp_warning_c:75,temp_critical_c:85,alert_on_spooler_stopped:!0},Me=l.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 7px;
  border: none;
  background: ${({$danger:r,theme:s})=>r?s.colors.status.CRITICAL:s.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:s})=>r?"#A61717":s.colors.brandPrimaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Mr=l.button`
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
`,Lr=l.div`
  width: 100%;
  overflow-x: auto;
`,qr=l.table`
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
`,Ze=l.span`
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
`,we=l.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  background: ${({theme:r})=>r.colors.bgSurface};
  color: ${({$danger:r,$accent:s,theme:k})=>r?k.colors.status.CRITICAL:s?k.colors.brandPrimary:k.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.08)":s.colors.bgSurfaceHover};
    border-color: ${({$danger:r,theme:s})=>r?"rgba(200, 30, 30, 0.35)":s.colors.borderStrong};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,xs=l.div`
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
`,ms=l.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,hs=l.div`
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
`;function gs(r){const s=String(r||"OP").trim().split(/\s+/).filter(Boolean);return s.length===0?"OP":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}function ys({token:r,currentUser:s,units:k=[],allMachines:m=[],agentInfo:w=null,onDownloadAgent:L,onRevokeMachine:A,initialSection:F=null,energyInitialSubTab:V="TARIFF",policySyncNonce:b=0,remoteSyncNonce:T=0,powerSyncNonce:ee=0,policyTargetMachine:re=null,onClearPolicyTarget:G=null,healthThresholds:g=null,onHealthThresholdsUpdated:B=null}){var K,oe,Ce;const D=(s==null?void 0:s.role)==="ADMIN_N2",[z,f]=u.useState(F||(D?"USERS":"ACCOUNT"));u.useEffect(()=>{F&&f(F)},[F]);const[_,U]=u.useState({current:"",next:"",confirm:""}),[x,E]=u.useState({current:!1,next:!1,confirm:!1}),[O,h]=u.useState(!1),[S,R]=u.useState({type:"",text:""}),[H,o]=u.useState([]),[n,I]=u.useState(!1),[W,M]=u.useState({type:"",text:""}),[p,$]=u.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[Q,$e]=u.useState(""),[ne,fe]=u.useState("ALL"),[ye,pe]=u.useState(null),[ae,c]=u.useState(()=>g||{...Ir}),[y,N]=u.useState({...Ir}),[J,qe]=u.useState(!1),[le,Oe]=u.useState(!1),[je,ue]=u.useState({type:"",text:""});u.useEffect(()=>{g&&c(g)},[g]),u.useEffect(()=>{if(!r||z!=="ALERTS")return;let t=!1;return qe(!0),P.getHealthThresholds(r).then(d=>{t||(d!=null&&d.thresholds&&c(d.thresholds),d!=null&&d.defaults&&N(d.defaults))}).catch(()=>{}).finally(()=>{t||qe(!1)}),()=>{t=!0}},[r,z]);async function Ge(t){if(!D)return;const d=[["cpu_warning_pct","cpu_critical_pct","CPU (%)",10,100],["ram_warning_pct","ram_critical_pct","Memória RAM (%)",10,100],["disk_warning_pct","disk_critical_pct","Disco (%)",10,100],["temp_warning_c","temp_critical_c","Temperatura (°C)",40,115]];for(const[C,_e,We,Ve,fr]of d){const Ee=Number(t[C]),Ne=Number(t[_e]);if(!Number.isFinite(Ee)||!Number.isFinite(Ne)||Ee<Ve||Ne>fr||Ee<Ve||Ne<Ve){ue({type:"error",text:`${We} deve estar entre ${Ve} e ${fr}.`});return}if(Ee>=Ne){ue({type:"error",text:`Em ${We}, o nível de Atenção (${Ee}) precisa ser menor que o nível Crítico (${Ne}).`});return}}Oe(!0),ue({type:"",text:""});try{const C=await P.updateHealthThresholds(r,t);C!=null&&C.thresholds&&(c(C.thresholds),B==null||B(C.thresholds));const _e=Number((C==null?void 0:C.reevaluated_count)||0);ue({type:"success",text:_e>0?`Limites salvos! ${_e} ${_e===1?"estação online reavaliada":"estações online reavaliadas"} imediatamente.`:"Limites de criticidade e alertas salvos com sucesso."})}catch(C){ue({type:"error",text:(C==null?void 0:C.message)||"Não foi possível salvar os limites de criticidade."})}finally{Oe(!1)}}const[sr,He]=u.useState(!1),xe=u.useCallback(async()=>{if(!(!r||!D)){I(!0);try{const t=await P.getUsers(r);o(t.users||[])}catch(t){M({type:"error",text:t.message||"Falha ao carregar usuários."})}finally{I(!1)}}},[r,D]);u.useEffect(()=>{D&&xe()},[D,xe]);async function Z(t){if(t.preventDefault(),R({type:"",text:""}),_.next.length<8){R({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(_.next!==_.confirm){R({type:"error",text:"A confirmação da nova senha não confere."});return}h(!0);try{const d=await P.changePassword(r,{currentPassword:_.current,newPassword:_.next});U({current:"",next:"",confirm:""}),R({type:"success",text:d.message||"Senha atualizada com sucesso."})}catch(d){R({type:"error",text:d.message||"Não foi possível alterar a senha."})}finally{h(!1)}}function se(){$(t=>({...t,mode:null,target:null,error:"",busy:!1}))}async function a(t){if(t.preventDefault(),$(d=>({...d,error:""})),p.mode==="CREATE"){if(!p.name.trim()||!p.email.trim()){$(d=>({...d,error:"Nome e e-mail são obrigatórios."}));return}if(p.password.length<8){$(d=>({...d,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}$(d=>({...d,busy:!0}));try{await P.createUser(r,{name:p.name.trim(),email:p.email.trim(),role:p.role,password:p.password}),await xe(),M({type:"success",text:`Conta ${p.email.trim()} criada com sucesso.`}),se()}catch(d){$(C=>({...C,busy:!1,error:d.message}))}return}if(p.mode==="EDIT"&&p.target){$(d=>({...d,busy:!0}));try{await P.updateUser(r,p.target.id,{name:p.name.trim(),role:p.role,is_active:p.isActive?1:0}),await xe(),M({type:"success",text:`Usuário ${p.target.email} atualizado.`}),se()}catch(d){$(C=>({...C,busy:!1,error:d.message}))}return}if(p.mode==="RESET_PW"&&p.target){if(p.password.length<8){$(d=>({...d,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(p.password!==p.confirmPassword){$(d=>({...d,error:"A confirmação da nova senha não confere."}));return}$(d=>({...d,busy:!0}));try{await P.updateUser(r,p.target.id,{password:p.password}),M({type:"success",text:`Senha de ${p.target.email} redefinida com sucesso.`}),se()}catch(d){$(C=>({...C,busy:!1,error:d.message}))}return}if(p.mode==="DELETE"&&p.target){$(d=>({...d,busy:!0}));try{await P.deleteUser(r,p.target.id),await xe(),M({type:"success",text:`Conta ${p.target.email} removida do sistema.`}),se()}catch(d){$(C=>({...C,busy:!1,error:d.message}))}}}const i=u.useMemo(()=>{const t=Q.trim().toLowerCase();return m.filter(d=>{const C=!!Number(d.is_revoked);return!(ne==="REVOKED"&&!C||ne==="ACTIVE"&&C||t&&![d.hostname,d.ip_address,d.unit_name,d.sector_name,d.agent_version].map(We=>v(String(We||"")).toLowerCase()).join(" ").includes(t))})},[m,ne,Q]),j=m.filter(t=>!!Number(t.is_revoked)).length;async function q(t){if(A){pe(t.id);try{await A(t.id,!Number(t.is_revoked))}finally{pe(null)}}}return e.jsxs(ss,{children:[e.jsxs(os,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(ts,{children:[e.jsxs(is,{"aria-label":"Seções de configurações",children:[e.jsxs(he,{type:"button",$active:z==="ACCOUNT",onClick:()=>f("ACCOUNT"),children:[e.jsx(yr,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),D&&e.jsxs(e.Fragment,{children:[e.jsxs(he,{type:"button",$active:z==="USERS",onClick:()=>f("USERS"),children:[e.jsx(ea,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(he,{type:"button",$active:z==="AGENTS",onClick:()=>f("AGENTS"),children:[e.jsx(ke,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(he,{type:"button","data-settings-nav":"POLICIES",$active:z==="POLICIES",onClick:()=>f("POLICIES"),children:[e.jsx(rr,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),e.jsxs(he,{type:"button","data-settings-nav":"REMOTE",$active:z==="REMOTE",onClick:()=>f("REMOTE"),children:[e.jsx(Gr,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]}),e.jsxs(he,{type:"button","data-settings-nav":"ENERGY",$active:z==="ENERGY",onClick:()=>f("ENERGY"),children:[e.jsx(ar,{size:15}),e.jsx("span",{children:"Energia e Tarifa"})]}),e.jsxs(he,{type:"button","data-settings-nav":"ALERTS",$active:z==="ALERTS",onClick:()=>f("ALERTS"),children:[e.jsx(ra,{size:15}),e.jsx("span",{children:"Alertas e limites"})]})]}),e.jsxs(ns,{children:[z==="ACCOUNT"&&e.jsxs(Be,{children:[e.jsx(De,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(gr,{children:[e.jsxs(ls,{children:[e.jsx("span",{className:"avatar",children:gs(s==null?void 0:s.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:v((s==null?void 0:s.name)||"Operador")}),e.jsxs("span",{className:"email",children:[s==null?void 0:s.email," · ",Dr[s==null?void 0:s.role]||(s==null?void 0:s.role)]})]})]}),e.jsxs(ds,{onSubmit:Z,children:[e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:x.current?"text":"password",autoComplete:"current-password",required:!0,value:_.current,onChange:t=>U(d=>({...d,current:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>E(t=>({...t,current:!t.current})),children:x.current?e.jsx(Pe,{size:15}):e.jsx(be,{size:15})})]})]}),e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:x.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:_.next,onChange:t=>U(d=>({...d,next:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>E(t=>({...t,next:!t.next})),children:x.next?e.jsx(Pe,{size:15}):e.jsx(be,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:x.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:_.confirm,onChange:t=>U(d=>({...d,confirm:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>E(t=>({...t,confirm:!t.confirm})),children:x.confirm?e.jsx(Pe,{size:15}):e.jsx(be,{size:15})})]})]}),S.text&&e.jsx(Ie,{$type:S.type,children:S.text}),e.jsx("div",{children:e.jsx(Me,{type:"submit",disabled:O,children:O?"Salvando...":"Atualizar senha"})})]})]})]}),z==="USERS"&&D&&e.jsxs(Be,{children:[e.jsxs(De,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Me,{type:"button",onClick:()=>{M({type:"",text:""}),$({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(ge,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),W.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(Ie,{$type:W.type,children:W.text})}),e.jsx(Lr,{children:e.jsxs(qr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:n?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):H.map(t=>{const d=Number(t.id)===Number(s==null?void 0:s.id),C=!!Number(t.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[v(t.name),d&&e.jsx(Ze,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:t.email}),e.jsx("td",{children:e.jsx(Ze,{$bg:t.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":t.role==="TECH_N1"?"rgba(180,83,9,0.10)":"rgba(100,116,139,0.11)",$color:t.role==="ADMIN_N2"?"#2D6A4F":t.role==="TECH_N1"?"#B45309":"#475569",children:Dr[t.role]||t.role})}),e.jsx("td",{children:e.jsx(Ze,{$bg:C?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:C?"#2D6A4F":"#64748B",children:C?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(we,{type:"button",onClick:()=>$({mode:"EDIT",target:t,name:v(t.name),email:t.email,role:t.role,isActive:C,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Le,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(we,{type:"button",$accent:!0,onClick:()=>$({mode:"RESET_PW",target:t,name:v(t.name),email:t.email,role:t.role,isActive:C,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(yr,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(we,{type:"button",$danger:!0,disabled:d,title:d?"Você não pode excluir sua própria conta logada":`Excluir conta ${t.email}`,onClick:()=>$({mode:"DELETE",target:t,name:v(t.name),email:t.email,role:t.role,isActive:C,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(er,{size:12})})]})})]},t.id)})})]})})]}),z==="AGENTS"&&D&&e.jsxs(e.Fragment,{children:[e.jsxs(Be,{children:[e.jsxs(De,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(Me,{type:"button",onClick:L,children:[e.jsx(Wr,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(gr,{children:e.jsxs(xs,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(w==null?void 0:w.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:w!=null&&w.size_bytes?`${(w.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:w!=null&&w.sha256?`${w.sha256.slice(0,20)}...`:"—"}),(w==null?void 0:w.sha256)&&e.jsx(we,{type:"button",onClick:()=>{var t;(t=navigator.clipboard)==null||t.writeText(w.sha256).catch(()=>{}),He(!0),setTimeout(()=>He(!1),1400)},children:sr?e.jsx(ce,{size:12}):e.jsx(Hr,{size:12})})]})]})]})})]}),e.jsxs(Be,{children:[e.jsxs(De,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:j===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${j} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(aa,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:Q,onChange:t=>$e(t.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:ne,onChange:t=>fe(t.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",m.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",j,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",m.length-j,")"]})]})]})]}),e.jsx(Lr,{children:e.jsxs(qr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:i.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):i.map(t=>{const d=!!Number(t.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.hostname}),e.jsxs("td",{children:[v(t.unit_name||"—")," ·"," ",v(t.sector_name||"—")]}),e.jsx("td",{className:"mono",children:t.agent_version||"—"}),e.jsx("td",{children:e.jsx(Ze,{$bg:d?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:d?"#C81E1E":"#2D6A4F",children:d?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(we,{type:"button",$danger:!d,$accent:d,disabled:ye===t.id,onClick:()=>q(t),children:[d?e.jsx(ke,{size:12}):e.jsx(rr,{size:12}),e.jsx("span",{children:d?"Reativar acesso":"Revogar agente"})]})})]},t.id)})})]})})]})]}),z==="POLICIES"&&e.jsx(ka,{token:r,isAdmin:D,units:k,allMachines:m,policySyncNonce:b,presetMachine:re,onClearPresetMachine:G}),z==="REMOTE"&&e.jsx(Ra,{token:r,currentUser:s,remoteSyncNonce:T}),z==="ENERGY"&&e.jsx(as,{token:r,currentUser:s,units:k,allMachines:m,initialSubTab:V,powerSyncNonce:ee}),z==="ALERTS"&&e.jsxs(Be,{"data-settings-alerts-panel":"true",children:[e.jsx(De,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Alertas e limites de criticidade"}),e.jsxs("p",{children:["Defina a partir de qual percentual de uso (ou temperatura) as estações entram em"," ",e.jsx("strong",{children:"Atenção"})," e ",e.jsx("strong",{children:"Crítico"})," no painel e no Mapa 3D."]})]})}),e.jsxs(gr,{children:[!D&&e.jsx(Ie,{$type:"error",style:{marginBottom:14},children:"Modo somente leitura: apenas administradores (Admin N2) podem alterar os limites globais."}),je.text&&e.jsx(Ie,{$type:je.type,"data-thresholds-notice":je.type,style:{marginBottom:14},children:je.text}),e.jsxs("form",{onSubmit:t=>{t.preventDefault(),Ge(ae)},style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsx(cs,{children:[{title:"Processador (CPU %)",sub:"Uso sustentado do processador na coleta",warnKey:"cpu_warning_pct",critKey:"cpu_critical_pct",min:10,max:100},{title:"Memória RAM (%)",sub:"Percentual de memória física ocupada",warnKey:"ram_warning_pct",critKey:"ram_critical_pct",min:10,max:100},{title:"Armazenamento / Disco (%)",sub:"Ocupação da unidade principal do sistema",warnKey:"disk_warning_pct",critKey:"disk_critical_pct",min:10,max:100},{title:"Temperatura da CPU (°C)",sub:"Quando o sensor térmico está disponível na estação",warnKey:"temp_warning_c",critKey:"temp_critical_c",min:40,max:115}].map(t=>e.jsxs(ps,{children:[e.jsxs("div",{className:"tm-info",children:[e.jsx("span",{className:"tm-title",children:t.title}),e.jsx("span",{className:"tm-sub",children:t.sub})]}),e.jsxs("div",{className:"tm-input-box",children:[e.jsxs("span",{className:"tm-label",children:[e.jsx("span",{className:"tm-dot",style:{background:"#B45309"}}),"Atenção a partir de"]}),e.jsx("input",{type:"number",min:t.min,max:t.max,disabled:!D||le||J,"data-threshold-input":t.warnKey,"aria-label":`${t.title} — Atenção`,value:ae[t.warnKey],onChange:d=>c(C=>({...C,[t.warnKey]:d.target.value===""?"":Number(d.target.value)}))})]}),e.jsxs("div",{className:"tm-input-box",children:[e.jsxs("span",{className:"tm-label",children:[e.jsx("span",{className:"tm-dot",style:{background:"#C81E1E"}}),"Crítico a partir de"]}),e.jsx("input",{type:"number",min:t.min,max:t.max,disabled:!D||le||J,"data-threshold-input":t.critKey,"aria-label":`${t.title} — Crítico`,value:ae[t.critKey],onChange:d=>c(C=>({...C,[t.critKey]:d.target.value===""?"":Number(d.target.value)}))})]})]},t.warnKey))}),e.jsxs(us,{children:[e.jsx("input",{type:"checkbox",disabled:!D||le||J,checked:!!ae.alert_on_spooler_stopped,onChange:t=>c(d=>({...d,alert_on_spooler_stopped:t.target.checked}))}),e.jsxs("span",{children:["Sinalizar estação em ",e.jsx("strong",{children:"Atenção"})," quando o serviço de Spooler de Impressão estiver parado"]})]}),D&&e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,flexWrap:"wrap",paddingTop:6},children:[e.jsx(Mr,{type:"button",disabled:le||J,onClick:()=>{c({...y}),Ge({...y})},children:"Restaurar padrões"}),e.jsx(Me,{type:"submit","data-save-thresholds-btn":"true",disabled:le||J,children:le?"Salvando e reavaliando...":"Salvar limites"})]})]})]})]})]})]}),p.mode&&e.jsx(ms,{onClick:()=>!p.busy&&se(),children:e.jsxs(hs,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[p.mode==="CREATE"&&"Novo operador",p.mode==="EDIT"&&`Editar ${(K=p.target)==null?void 0:K.email}`,p.mode==="RESET_PW"&&`Redefinir senha — ${(oe=p.target)==null?void 0:oe.email}`,p.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(we,{type:"button",onClick:se,"aria-label":"Fechar",children:e.jsx(Se,{size:13})})]}),e.jsxs("form",{onSubmit:a,style:{display:"flex",flexDirection:"column",gap:13},children:[(p.mode==="CREATE"||p.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:p.name,onChange:t=>$(d=>({...d,name:t.target.value}))})]}),p.mode==="CREATE"&&e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:p.email,onChange:t=>$(d=>({...d,email:t.target.value}))})]}),e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:p.role,onChange:t=>$(d=>({...d,role:t.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"})]})]}),p.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:p.isActive,onChange:t=>$(d=>({...d,isActive:t.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),p.mode==="CREATE"&&e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:p.showPassword?"text":"password",required:!0,minLength:8,value:p.password,onChange:t=>$(d=>({...d,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>$(t=>({...t,showPassword:!t.showPassword})),children:p.showPassword?e.jsx(Pe,{size:15}):e.jsx(be,{size:15})})]})]})]}),p.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:p.showPassword?"text":"password",required:!0,minLength:8,value:p.password,onChange:t=>$(d=>({...d,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>$(t=>({...t,showPassword:!t.showPassword})),children:p.showPassword?e.jsx(Pe,{size:15}):e.jsx(be,{size:15})})]})]}),e.jsxs(ie,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:p.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:p.confirmPassword,onChange:t=>$(d=>({...d,confirmPassword:t.target.value}))})]})]}),p.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(Ce=p.target)==null?void 0:Ce.email}),"? Essa operação é registrada na trilha de auditoria."]}),p.error&&e.jsx(Ie,{$type:"error",children:p.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Mr,{type:"button",disabled:p.busy,onClick:se,children:"Cancelar"}),e.jsx(Me,{type:"submit",$danger:p.mode==="DELETE",disabled:p.busy,children:p.busy?"Processando...":p.mode==="CREATE"?"Criar conta":p.mode==="EDIT"?"Salvar alterações":p.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{ys as SettingsView};
