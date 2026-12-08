import{r as p,z as k,f,j as e,C as hs,H as pe,a0 as Re,k as $e,n as _s,$ as Ie,t as ws,a3 as Ue,a1 as De,P as xe,l as gs,O as _e,a4 as ne,e as n,a5 as bs,a6 as Ss,_ as fs,X as js,m as Cs,a7 as os,a8 as ks,a9 as me,A as $s}from"./index-CRfbrZyY.js";const Es={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},rs={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},Ns=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ps=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ee=n.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  padding: 13px 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;

  .kpi-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:s})=>s.colors.textSecondary};
  }
  .kpi-val {
    font-size: 1.32rem;
    font-weight: 700;
    font-family: ${({theme:s})=>s.fonts.mono};
    letter-spacing: -0.02em;
    color: ${({$tone:s,theme:r})=>s||r.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,zs=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,As=n.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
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
    color: ${({theme:s})=>s.colors.textSecondary};
    margin-top: 2px;
  }
`,Ts=n.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Fs=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,Bs=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Is=n.button`
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.borderSubtle};
  background: ${({$active:s,theme:r})=>s?r.colors.brandPrimarySubtle:r.colors.bgSurface};
  color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:s})=>s.colors.borderStrong};
    color: ${({theme:s})=>s.colors.textPrimary};
  }
`,ie=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: ${({theme:s})=>s.colors.brandPrimary};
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
`,F=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 7px;
  border: 1px solid ${({$danger:s,theme:r})=>s?"rgba(200, 30, 30, 0.28)":r.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({$danger:s,theme:r})=>s?"#C81E1E":r.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:s,theme:r})=>s?"rgba(200, 30, 30, 0.06)":r.colors.bgSurfaceHover};
    color: ${({$danger:s,theme:r})=>s?"#B91C1C":r.colors.textPrimary};
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,he=n.div`
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.78rem;
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({$type:s})=>s==="error"?"rgba(200, 30, 30, 0.08)":s==="success"?"rgba(45, 106, 79, 0.10)":"rgba(15, 23, 42, 0.04)"};
  color: ${({$type:s,theme:r})=>s==="error"?"#B91C1C":s==="success"?"#1F513B":r.colors.textSecondary};
  border: 1px solid
    ${({$type:s,theme:r})=>s==="error"?"rgba(200, 30, 30, 0.22)":s==="success"?"rgba(45, 106, 79, 0.22)":r.colors.borderSubtle};
`,Rs=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ds=n.article`
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:s,theme:r})=>s?"#F8F9F7":r.colors.bgSurface};
  opacity: ${({$paused:s})=>s?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ls=n.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ms=n.div`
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
    color: ${({theme:s})=>s.colors.textPrimary};
  }
  .p-desc {
    font-size: 0.76rem;
    color: ${({theme:s})=>s.colors.textSecondary};
  }
  .p-target {
    font-size: 0.74rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,ge=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$bg:s})=>s||"rgba(15, 23, 42, 0.06)"};
  color: ${({$color:s,theme:r})=>s||r.colors.textPrimary};
  white-space: nowrap;
`,Ge=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,be=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:s})=>s==="allow"?"rgba(45, 106, 79, 0.10)":s==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:s})=>s==="allow"?"#1F513B":s==="app"?"#9A3412":"#991B1B"};
`,He=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,qs=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:s})=>s.colors.textMuted};
`,Os=n.div`
  padding: 28px 20px;
  text-align: center;
  border: 1px dashed ${({theme:s})=>s.colors.borderStrong};
  border-radius: 10px;
  color: ${({theme:s})=>s.colors.textSecondary};

  h3 {
    font-size: 0.9rem;
    font-weight: 700;
    color: ${({theme:s})=>s.colors.textPrimary};
    margin-bottom: 4px;
  }
  p {
    font-size: 0.78rem;
    max-width: 480px;
    margin: 0 auto 14px;
    line-height: 1.45;
  }
`,Ne=n.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Pe=n.div`
  width: min(760px, 100%);
  max-height: calc(100vh - 40px);
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 12px;
  box-shadow: 0 22px 50px rgba(15, 23, 20, 0.22);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .m-head {
    padding: 15px 20px;
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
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
    border-top: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    background: #f8f9f7;
  }
`,fe=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,I=n.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 0.74rem;
    font-weight: 700;
    color: ${({theme:s})=>s.colors.textPrimary};
  }
  .hint {
    font-size: 0.7rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
  input,
  select,
  textarea {
    width: 100%;
    padding: 8px 10px;
    border-radius: 7px;
    border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    background: #ffffff;
    color: ${({theme:s})=>s.colors.textPrimary};
    font-size: 0.8rem;
    font-family: inherit;
  }
  textarea {
    min-height: 70px;
    resize: vertical;
    font-family: ${({theme:s})=>s.fonts.mono};
    font-size: 0.75rem;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: ${({theme:s})=>s.colors.brandPrimary};
  }
`,We=n.div`
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 9px;
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: #fbfcfa;

  .sec-title {
    font-size: 0.79rem;
    font-weight: 700;
    color: ${({theme:s})=>s.colors.textPrimary};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
`,Gs=n.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:s,$tone:r,theme:y})=>s?r==="app"?"#B45309":y.colors.brandPrimary:y.colors.borderSubtle};
  background: ${({$active:s,$tone:r,theme:y})=>s?r==="app"?"rgba(180, 83, 9, 0.12)":y.colors.brandPrimarySubtle:"#FFFFFF"};
  color: ${({$active:s,$tone:r,theme:y})=>s?r==="app"?"#9A3412":y.colors.brandPrimary:y.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:s})=>s.colors.borderStrong};
  }
`,Ve=n.label`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.76rem;
  color: ${({theme:s})=>s.colors.textPrimary};
  cursor: pointer;

  input {
    margin-top: 2px;
    accent-color: #2d6a4f;
  }
  span.sub {
    display: block;
    font-size: 0.7rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,Hs=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,as=n.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 11px 12px;
  font-size: 0.8rem;
  font-weight: ${({$active:s})=>s?700:600};
  color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textSecondary};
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
    background: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:"transparent"};
  }

  &:hover {
    color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textPrimary};
  }
`,Ws=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,Vs=n.article`
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({theme:s})=>s.colors.bgSurface};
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
    color: ${({theme:s})=>s.colors.textPrimary};
  }
  .cat-desc {
    font-size: 0.74rem;
    color: ${({theme:s})=>s.colors.textSecondary};
    margin-top: 2px;
  }
  .cat-meta {
    font-size: 0.7rem;
    color: ${({theme:s})=>s.colors.textMuted};
    margin-top: 2px;
  }
`,Ke=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
`,Je=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 5px;
  background: #ffffff;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  font-family: ${({theme:s})=>s.fonts.mono};
  font-size: 0.69rem;
  color: ${({theme:s})=>s.colors.textPrimary};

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
`,Ks=n.div`
  display: inline-flex;
  align-items: stretch;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid
    ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.borderSubtle};
  background: ${({$active:s,theme:r})=>s?r.colors.brandPrimarySubtle:"#FFFFFF"};

  .cat-main-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: none;
    background: transparent;
    color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textSecondary};
    font-size: 0.74rem;
    font-weight: ${({$active:s})=>s?700:500};
    cursor: pointer;
  }
  .cat-eye-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 7px;
    border: none;
    border-left: 1px solid
      ${({$active:s,theme:r})=>s?"rgba(45, 106, 79, 0.25)":r.colors.borderSubtle};
    background: ${({$inspected:s})=>s?"rgba(45, 106, 79, 0.16)":"transparent"};
    color: ${({$inspected:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textMuted};
    cursor: pointer;
    &:hover {
      background: rgba(45, 106, 79, 0.12);
      color: ${({theme:s})=>s.colors.brandPrimary};
    }
  }
`,Js=n.div`
  margin-top: 6px;
  padding: 10px 12px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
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
    color: ${({theme:s})=>s.colors.textPrimary};
  }
  .ip-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
`,je=n.button`
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  background: #ffffff;
  color: ${({theme:s})=>s.colors.brandPrimary};
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;

  &:hover {
    background: ${({theme:s})=>s.colors.brandPrimarySubtle};
  }
`;function ts(s=null){return s?{mode:"CREATE",id:null,name:`Política — ${s.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(s.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function oe(s){return String(s||"").split(/[\n,;]+/).map(r=>r.trim()).filter(Boolean)}function Qs({token:s,isAdmin:r,units:y=[],allMachines:j=[],policySyncNonce:v=0,presetMachine:re=null,onClearPresetMachine:J=null}){const[_,Q]=p.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[W,M]=p.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[le,A]=p.useState(!1),[S,O]=p.useState("POLICIES"),[N,X]=p.useState("ALL"),[P,g]=p.useState({type:"",text:""}),[R,ae]=p.useState(null),[d,h]=p.useState(null),[b,V]=p.useState(null),[G,T]=p.useState(null),[E,D]=p.useState(!1),[i,x]=p.useState(null),[q,K]=p.useState(null),[B,Y]=p.useState(null),c=p.useCallback(async()=>{if(s){A(!0);try{const[o,a]=await Promise.all([k.getPolicyCatalog(s),k.getPolicies(s)]);o&&Q(o),a&&M(a)}catch(o){g({type:"error",text:o.message||"Falha ao carregar políticas de bloqueio."})}finally{A(!1)}}},[s]);p.useEffect(()=>{c()},[c,v]),p.useEffect(()=>{re&&r&&(h(ts(re)),J&&J())},[re,r,J]);const m=p.useMemo(()=>{const o=[];for(const a of y||[])for(const u of a.sectors||[])o.push({id:u.id,name:f(u.name),unitName:f(a.name),floorLevel:Number(u.floor_level||1)});return o},[y]),w=p.useMemo(()=>{const o=new Map;for(const a of _.categories||[])o.set(a.key,a.label);return o},[_.categories]),ue=p.useMemo(()=>{const o=W.policies||[];return N==="ALL"?o:o.filter(a=>a.scope_type===N)},[W.policies,N]);function ee(){g({type:"",text:""}),V(null),h(ts())}function Le(o){g({type:"",text:""}),V(null),h({mode:"EDIT",id:o.id,name:o.name||"",description:o.description||"",scope_type:o.scope_type||"GLOBAL",scope_id:o.scope_id?String(o.scope_id):"",is_enabled:Number(o.is_enabled)===1,block_categories:Array.isArray(o.block_categories)?[...o.block_categories]:[],blocked_domains_text:(o.blocked_domains||[]).join(`
`),allowed_domains_text:(o.allowed_domains||[]).join(`
`),blocked_apps_text:(o.blocked_apps||[]).join(`
`),allowed_apps_text:(o.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(o.enforce_browser_policies??1)===1,enforce_hosts_file:Number(o.enforce_hosts_file??1)===1,enforce_process_guard:Number(o.enforce_process_guard??1)===1,busy:!1,error:""})}function Z(){h(o=>{if(!o)return o;const a=(_.categories||[]).map(u=>u.key);return{...o,block_categories:a}})}function Me(){h(o=>o&&{...o,block_categories:[]})}function we(){g({type:"",text:""}),x({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function te(o){g({type:"",text:""}),x({mode:"EDIT",key:o.key,label:o.label||"",description:o.description||"",domains:Array.isArray(o.domains)?[...o.domains]:[],addInput:"",is_system:!!o.is_system,busy:!1,error:""})}function qe(){x(o=>{if(!o)return o;const a=oe(o.addInput).map(C=>C.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),u=[...new Set([...o.domains,...a.filter(Boolean)])].sort();return{...o,domains:u,addInput:"",error:""}})}function Se(o){x(a=>a&&{...a,domains:a.domains.filter(u=>u!==o)})}async function Ce(o){var C,L,de,ss;if(o.preventDefault(),!i||!r)return;const a=oe(i.addInput),u=[...new Set([...i.domains,...a])];x(se=>({...se,busy:!0,error:""}));try{const se={label:i.label.trim(),description:i.description.trim(),domains:u},z=i.mode==="EDIT"?await k.updatePolicyCategory(s,i.key,se):await k.createPolicyCategory(s,se);z!=null&&z.catalog&&Q(z.catalog),z!=null&&z.overview&&M(z.overview),g({type:"success",text:i.mode==="EDIT"?`Categoria "${se.label}" atualizada (${((L=(C=z==null?void 0:z.category)==null?void 0:C.domains)==null?void 0:L.length)||u.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${se.label}" criada com ${((ss=(de=z==null?void 0:z.category)==null?void 0:de.domains)==null?void 0:ss.length)||u.length} sites.`}),x(null)}catch(se){x(z=>({...z,busy:!1,error:se.message||"Erro ao salvar categoria."}))}}async function ke(o){if(r){Y(o.key),g({type:"",text:""});try{const a=await k.resetPolicyCategory(s,o.key);a!=null&&a.catalog&&Q(a.catalog),a!=null&&a.overview&&M(a.overview),g({type:"success",text:`Categoria "${o.label}" restaurada para os sites padrão de fábrica.`})}catch(a){g({type:"error",text:a.message||"Falha ao restaurar categoria."})}finally{Y(null)}}}async function t(){if(!(!q||!r)){Y(q.key);try{const o=await k.deletePolicyCategory(s,q.key);o!=null&&o.catalog&&Q(o.catalog),o!=null&&o.overview&&M(o.overview),g({type:"success",text:`Categoria personalizada "${q.label}" excluída.`}),K(null)}catch(o){g({type:"error",text:o.message||"Não foi possível excluir a categoria."}),K(null)}finally{Y(null)}}}function l(o){h(a=>{if(!a)return a;const u=a.block_categories.includes(o);return{...a,block_categories:u?a.block_categories.filter(C=>C!==o):[...a.block_categories,o]}})}function $(o){h(a=>{if(!a)return a;const u=oe(a.blocked_apps_text).map(de=>de.toLowerCase()),C=o.toLowerCase(),L=u.includes(C)?u.filter(de=>de!==C):[...u,C];return{...a,blocked_apps_text:L.join(`
`)}})}async function es(o){if(r){ae(o.id),g({type:"",text:""});try{const a=Number(o.is_enabled)!==1,u=await k.updatePolicy(s,o.id,{is_enabled:a});u!=null&&u.overview&&M(u.overview),g({type:"success",text:a?`Política "${o.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${o.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(a){g({type:"error",text:a.message||"Falha ao alternar status da política."})}finally{ae(null)}}}async function Oe(o){if(o.preventDefault(),!d||!r)return;h(u=>({...u,busy:!0,error:""}));const a={name:d.name.trim(),description:d.description.trim()||null,scope_type:d.scope_type,scope_id:d.scope_type==="GLOBAL"?null:Number(d.scope_id||0),is_enabled:d.is_enabled,block_categories:d.block_categories,blocked_domains:oe(d.blocked_domains_text),allowed_domains:oe(d.allowed_domains_text),blocked_apps:oe(d.blocked_apps_text),allowed_apps:oe(d.allowed_apps_text),enforce_browser_policies:d.enforce_browser_policies,enforce_hosts_file:d.enforce_hosts_file,enforce_process_guard:d.enforce_process_guard};try{const u=d.mode==="EDIT"&&d.id?await k.updatePolicy(s,d.id,a):await k.createPolicy(s,a);u!=null&&u.overview?M(u.overview):await c(),g({type:"success",text:d.mode==="EDIT"?`Política "${a.name}" atualizada e enfileirada para sincronização.`:`Política "${a.name}" criada. Os agentes Windows aplicarão automaticamente.`}),h(null)}catch(u){h(C=>({...C,busy:!1,error:u.message||"Erro ao salvar política."}))}}async function ys(){if(!(!G||!r)){D(!0);try{const o=await k.deletePolicy(s,G.id);o!=null&&o.overview?M(o.overview):await c(),g({type:"success",text:`Política "${G.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),T(null)}catch(o){g({type:"error",text:o.message||"Erro ao excluir política."})}finally{D(!1)}}}const H=W.summary||{},vs=p.useMemo(()=>new Set(oe(d==null?void 0:d.blocked_apps_text).map(o=>o.toLowerCase())),[d==null?void 0:d.blocked_apps_text]);return e.jsxs(Ns,{"data-policies-section":"true",children:[e.jsxs(Ps,{children:[e.jsxs(Ee,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:H.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",H.total_policies??0," cadastradas"]})]}),e.jsxs(Ee,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:H.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",H.protected_machines??0," com regras ativas"]})]}),e.jsxs(Ee,{$tone:(H.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:H.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Ee,{$tone:(H.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:H.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(zs,{children:[e.jsxs(As,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(He,{children:[e.jsxs(F,{type:"button",onClick:c,disabled:le,children:[e.jsx(hs,{size:13}),e.jsx("span",{children:"Atualizar"})]}),r&&S==="POLICIES"&&e.jsxs(ie,{type:"button","data-new-policy-btn":"true",onClick:ee,children:[e.jsx(pe,{size:14}),e.jsx("span",{children:"Nova política"})]}),r&&S==="CATEGORIES"&&e.jsxs(ie,{type:"button","data-new-category-btn":"true",onClick:we,children:[e.jsx(pe,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(Hs,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(as,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":S==="POLICIES",$active:S==="POLICIES",onClick:()=>O("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(ge,{children:(W.policies||[]).length})]}),e.jsxs(as,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":S==="CATEGORIES",$active:S==="CATEGORIES",onClick:()=>O("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(ge,{children:(_.categories||[]).length})]})]}),e.jsxs(Ts,{children:[!r&&e.jsxs(he,{$type:"info","data-policies-readonly":"true",children:[e.jsx(Re,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(H.error_machines??0)>0&&e.jsxs(he,{$type:"error",children:[e.jsx($e,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[H.error_machines," ",H.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),P.text&&e.jsxs(he,{$type:P.type,children:[P.type==="error"?e.jsx($e,{size:15}):e.jsx(_s,{size:15}),e.jsx("span",{children:P.text})]}),S==="CATEGORIES"?e.jsx(Ws,{"data-categories-view":"true",children:(_.categories||[]).map(o=>e.jsxs(Vs,{"data-category-card":o.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:f(o.label)}),e.jsx(ge,{$bg:o.is_system?o.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:o.is_system?o.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:o.is_system?o.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),o.description&&e.jsx("p",{className:"cat-desc",children:f(o.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(o.domains||[]).length})," ",(o.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",o.policies_using_count??0," ",(o.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),r&&e.jsxs(He,{children:[e.jsxs(F,{type:"button","data-category-edit":o.key,onClick:()=>te(o),children:[e.jsx(Ie,{size:13}),e.jsx("span",{children:"Editar sites"})]}),o.is_system&&o.is_customized&&e.jsxs(F,{type:"button","data-category-reset":o.key,disabled:B===o.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>ke(o),children:[e.jsx(ws,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!o.is_system&&e.jsx(F,{type:"button",$danger:!0,"data-category-delete":o.key,disabled:B===o.key,onClick:()=>K(o),children:e.jsx(Ue,{size:13})})]})]}),e.jsx(Ke,{children:(o.domains||[]).map(a=>e.jsx(Je,{children:a},`${o.key}-${a}`))})]},o.key))}):e.jsxs(e.Fragment,{children:[e.jsx(Fs,{children:e.jsx(Bs,{children:[{key:"ALL",label:`Todas (${(W.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(o=>e.jsx(Is,{type:"button",$active:N===o.key,onClick:()=>X(o.key),children:o.label},o.key))})}),ue.length===0?e.jsxs(Os,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),r&&e.jsxs(ie,{type:"button",onClick:ee,children:[e.jsx(pe,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(Rs,{children:ue.map(o=>{const a=Number(o.is_enabled)===1,u=rs[o.scope_type]||rs.GLOBAL;return e.jsxs(Ds,{$paused:!a,"data-policy-card":o.id,children:[e.jsxs(Ls,{children:[e.jsxs(Ms,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:f(o.name)}),e.jsx(ge,{$bg:u.bg,$color:u.color,children:Es[o.scope_type]||o.scope_type}),e.jsx(ge,{$bg:a?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:a?"#1F513B":"#4B5563",children:a?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:f(o.scope_label)}),o.scope_sublabel?` · ${f(o.scope_sublabel)}`:""]}),o.description&&e.jsx("span",{className:"p-desc",children:f(o.description)})]}),r&&e.jsxs(He,{children:[e.jsx(F,{type:"button","data-policy-toggle":o.id,disabled:R===o.id,onClick:()=>es(o),children:e.jsx("span",{children:a?"Pausar":"Ativar"})}),e.jsxs(F,{type:"button","data-policy-edit":o.id,onClick:()=>Le(o),children:[e.jsx(Ie,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(F,{type:"button",$danger:!0,"data-policy-delete":o.id,onClick:()=>T(o),children:[e.jsx(Ue,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(Ge,{children:[(o.block_categories||[]).map(C=>e.jsxs(be,{children:[e.jsx(De,{size:11}),e.jsx("span",{children:w.get(C)||C})]},`cat-${C}`)),(o.blocked_domains||[]).length>0&&e.jsx(be,{children:e.jsxs("span",{children:["+",o.blocked_domains.length," ",o.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(o.blocked_apps||[]).length>0&&e.jsx(be,{$tone:"app",children:e.jsxs("span",{children:[o.blocked_apps.length," ",o.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",o.blocked_apps.slice(0,3).join(", "),o.blocked_apps.length>3?"…":"",")"]})}),(o.allowed_domains||[]).length>0&&e.jsxs(be,{$tone:"allow",children:[e.jsx(xe,{size:11}),e.jsxs("span",{children:["Libera ",o.allowed_domains.join(", ")]})]}),(o.allowed_apps||[]).length>0&&e.jsxs(be,{$tone:"allow",children:[e.jsx(xe,{size:11}),e.jsxs("span",{children:["Libera apps: ",o.allowed_apps.join(", ")]})]})]}),e.jsxs(qs,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(o.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(o.enforce_hosts_file)?"Arquivo hosts":null,Number(o.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(gs,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:o.synced_machines_count??0})," de"," ",e.jsx("strong",{children:o.affected_machines_count??0})," estações sincronizadas"]})]})]},o.id)})})]})]})]}),d&&e.jsx(Ne,{onClick:()=>!d.busy&&h(null),children:e.jsxs(Pe,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:d.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(F,{type:"button",onClick:()=>!d.busy&&h(null),children:e.jsx(_e,{size:14})})]}),e.jsxs("form",{onSubmit:Oe,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[d.error&&e.jsxs(he,{$type:"error",children:[e.jsx($e,{size:15}),e.jsx("span",{children:d.error})]}),e.jsxs(fe,{children:[e.jsxs(I,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:d.name,onChange:o=>h(a=>({...a,name:o.target.value}))})]}),e.jsxs(I,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:d.description,onChange:o=>h(a=>({...a,description:o.target.value}))})]})]}),e.jsxs(fe,{children:[e.jsxs(I,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:d.scope_type,onChange:o=>h(a=>({...a,scope_type:o.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),d.scope_type!=="GLOBAL"&&e.jsxs(I,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:d.scope_type==="UNIT"?"Selecione a unidade":d.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:d.scope_id,onChange:o=>h(a=>({...a,scope_id:o.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),d.scope_type==="UNIT"&&y.map(o=>e.jsxs("option",{value:o.id,children:[f(o.name)," (",o.code,")"]},o.id)),d.scope_type==="SECTOR"&&m.map(o=>e.jsxs("option",{value:o.id,children:[o.unitName," · ",o.name]},o.id)),d.scope_type==="MACHINE"&&j.map(o=>e.jsxs("option",{value:o.id,children:[o.hostname," (",f(o.unit_name||"")," ·"," ",f(o.sector_name||""),")"]},o.id))]})]})]}),e.jsxs(We,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(I,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(je,{type:"button","data-select-all-cats":"true",onClick:d.block_categories.length===(_.categories||[]).length&&(_.categories||[]).length>0?Me:Z,children:d.block_categories.length===(_.categories||[]).length&&(_.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),d.block_categories.length>0&&e.jsxs(je,{type:"button","data-preview-selected-cats":"true",onClick:()=>V(o=>o==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(ne,{size:12}),e.jsx("span",{children:b==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((_.categories||[]).filter(o=>d.block_categories.includes(o.key)).flatMap(o=>o.domains||[])).size})`})]})]})]}),e.jsx(Ge,{children:(_.categories||[]).map(o=>{const a=d.block_categories.includes(o.key),u=b===o.key;return e.jsxs(Ks,{$active:a,$inspected:u,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":o.key,title:o.description,onClick:()=>l(o.key),children:[a?e.jsx(xe,{size:12}):e.jsx(De,{size:12}),e.jsxs("span",{children:[f(o.label)," (",(o.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":o.key,title:`Ver os ${(o.domains||[]).length} sites dentro de ${f(o.label)}`,"aria-label":`Ver sites de ${f(o.label)}`,onClick:()=>V(C=>C===o.key?null:o.key),children:e.jsx(ne,{size:12})})]},o.key)})}),b&&(()=>{const o=b==="__SELECTED__",a=o?null:(_.categories||[]).find(L=>L.key===b),u=o?[...new Set((_.categories||[]).filter(L=>d.block_categories.includes(L.key)).flatMap(L=>L.domains||[]))].sort():(a==null?void 0:a.domains)||[],C=o?`Sites incluídos nas ${d.block_categories.length} categoria(s) selecionadas (${u.length})`:`${f((a==null?void 0:a.label)||"")} — ${u.length} sites incluídos`;return!o&&!a?null:e.jsxs(Js,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:C}),e.jsxs("div",{className:"ip-actions",children:[r&&a&&e.jsxs(je,{type:"button",onClick:()=>te(a),children:[e.jsx(Ie,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(je,{type:"button",onClick:()=>V(null),children:"Fechar"})]})]}),e.jsx(Ke,{children:u.map(L=>e.jsx(Je,{children:L},`prev-${L}`))})]})})()]}),e.jsxs(fe,{children:[e.jsxs(I,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:d.blocked_domains_text,onChange:o=>h(a=>({...a,blocked_domains_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(I,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:d.allowed_domains_text,onChange:o=>h(a=>({...a,allowed_domains_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(We,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(I,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(Ge,{children:(_.suggested_apps||[]).map(o=>{const a=vs.has(o.exe.toLowerCase());return e.jsxs(Gs,{type:"button","data-app-chip":o.exe,$active:a,$tone:"app",onClick:()=>$(o.exe),children:[a?e.jsx(xe,{size:12}):e.jsx(pe,{size:12}),e.jsx("span",{children:o.label})]},o.exe)})})]}),e.jsxs(fe,{children:[e.jsxs(I,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:d.blocked_apps_text,onChange:o=>h(a=>({...a,blocked_apps_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(I,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:d.allowed_apps_text,onChange:o=>h(a=>({...a,allowed_apps_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(We,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(Ve,{children:[e.jsx("input",{type:"checkbox",checked:d.enforce_browser_policies,onChange:o=>h(a=>({...a,enforce_browser_policies:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(Ve,{children:[e.jsx("input",{type:"checkbox",checked:d.enforce_hosts_file,onChange:o=>h(a=>({...a,enforce_hosts_file:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(Ve,{children:[e.jsx("input",{type:"checkbox",checked:d.enforce_process_guard,onChange:o=>h(a=>({...a,enforce_process_guard:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(F,{type:"button",disabled:d.busy,onClick:()=>h(null),children:"Cancelar"}),e.jsx(ie,{type:"submit","data-policy-save-btn":"true",disabled:d.busy,children:d.busy?"Salvando…":d.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),i&&e.jsx(Ne,{style:{zIndex:980},onClick:()=>!i.busy&&x(null),children:e.jsxs(Pe,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:i.mode==="EDIT"?`Editar categoria — ${f(i.label)}`:"Nova categoria de sites"}),e.jsx(F,{type:"button",onClick:()=>!i.busy&&x(null),children:e.jsx(_e,{size:14})})]}),e.jsxs("form",{onSubmit:Ce,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[i.error&&e.jsxs(he,{$type:"error",children:[e.jsx($e,{size:15}),e.jsx("span",{children:i.error})]}),e.jsxs(fe,{children:[e.jsxs(I,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:i.label,onChange:o=>x(a=>({...a,label:o.target.value}))})]}),e.jsxs(I,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:i.description,onChange:o=>x(a=>({...a,description:o.target.value}))})]})]}),e.jsxs(I,{children:[e.jsxs("label",{children:["Sites nesta categoria (",i.domains.length,") — clique no × para remover"]}),i.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(Ke,{children:i.domains.map(o=>e.jsxs(Je,{children:[e.jsx("span",{children:o}),e.jsx("button",{type:"button","data-remove-cat-domain":o,"aria-label":`Remover ${o}`,onClick:()=>Se(o),children:"×"})]},`ed-${o}`))})]}),e.jsxs(I,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:i.addInput,onChange:o=>x(a=>({...a,addInput:o.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(je,{type:"button","data-cat-add-btn":"true",onClick:qe,children:[e.jsx(pe,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(F,{type:"button",disabled:i.busy,onClick:()=>x(null),children:"Cancelar"}),e.jsx(ie,{type:"submit","data-category-save-btn":"true",disabled:i.busy,children:i.busy?"Salvando…":"Salvar categoria"})]})]})]})}),q&&e.jsx(Ne,{onClick:()=>!B&&K(null),children:e.jsxs(Pe,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(F,{type:"button",onClick:()=>!B&&K(null),children:e.jsx(_e,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:f(q.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(F,{type:"button",disabled:!!B,onClick:()=>K(null),children:"Cancelar"}),e.jsx(ie,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!B,onClick:t,children:"Excluir categoria"})]})]})}),G&&e.jsx(Ne,{onClick:()=>!E&&T(null),children:e.jsxs(Pe,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(F,{type:"button",onClick:()=>!E&&T(null),children:e.jsx(_e,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:f(G.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(F,{type:"button",disabled:E,onClick:()=>T(null),children:"Cancelar"}),e.jsx(ie,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:E,onClick:ys,children:E?"Excluindo…":"Excluir política"})]})]})})]})}const Xs=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ys=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ze=n.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  padding: 13px 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;

  .kpi-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:s})=>s.colors.textSecondary};
  }
  .kpi-val {
    font-size: 1.32rem;
    font-weight: 700;
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    color: ${({$tone:s,theme:r})=>s||r.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,Qe=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Xe=n.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
    font-size: 0.94rem;
    font-weight: 700;
    color: ${({theme:s})=>s.colors.textPrimary};
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.76rem;
    color: ${({theme:s})=>s.colors.textSecondary};
  }
`,is=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Zs=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,ye=n.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  grid-column: ${({$full:s})=>s?"1 / -1":"auto"};

  label {
    font-size: 0.75rem;
    font-weight: 600;
    color: ${({theme:s})=>s.colors.textPrimary};
  }

  input,
  select {
    width: 100%;
    height: 36px;
    border: 1px solid ${({theme:s})=>s.colors.borderStrong};
    border-radius: 7px;
    background: ${({theme:s})=>s.colors.bgSurface};
    color: ${({theme:s})=>s.colors.textPrimary};
    font-size: 0.8rem;
    padding: 0 11px;
    font-family: ${({$mono:s,theme:r})=>s?r.fonts.mono:"inherit"};

    &:focus {
      outline: none;
      border-color: ${({theme:s})=>s.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }

    &:disabled {
      background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
      color: ${({theme:s})=>s.colors.textSecondary};
      cursor: not-allowed;
    }
  }

  .hint {
    font-size: 0.7rem;
    color: ${({theme:s})=>s.colors.textMuted};
    line-height: 1.4;
  }
`,Ye=n.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid ${({$checked:s,theme:r})=>s?"rgba(45, 106, 79, 0.35)":r.colors.borderSubtle};
  background: ${({$checked:s,theme:r})=>s?"rgba(45, 106, 79, 0.05)":r.colors.bgSurfaceSubtle};
  cursor: ${({$disabled:s})=>s?"not-allowed":"pointer"};
  opacity: ${({$disabled:s})=>s?.72:1};

  input {
    margin-top: 2px;
    width: 15px;
    height: 15px;
    accent-color: ${({theme:s})=>s.colors.brandPrimary};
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
    color: ${({theme:s})=>s.colors.textPrimary};
  }

  .tg-desc {
    font-size: 0.72rem;
    color: ${({theme:s})=>s.colors.textSecondary};
    line-height: 1.4;
  }
`,Us=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:s})=>s.colors.borderSubtle};
`,ns=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 7px;
  border: none;
  background: ${({theme:s})=>s.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({theme:s})=>s.colors.brandPrimaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,ls=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid ${({theme:s})=>s.colors.borderStrong};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({theme:s})=>s.colors.textPrimary};
  font-size: 0.77rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({theme:s})=>s.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,ds=n.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid ${({$danger:s,theme:r})=>s?"rgba(200, 30, 30, 0.35)":r.colors.borderStrong};
  background: ${({$danger:s,theme:r})=>s?"rgba(200, 30, 30, 0.06)":r.colors.bgSurface};
  color: ${({$danger:s,theme:r})=>s?"#B91C1C":r.colors.textPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:s,theme:r})=>s?"rgba(200, 30, 30, 0.12)":r.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,cs=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:s})=>s==="error"?"#FEF2F2":s==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:s})=>s==="error"?"#FECACA":s==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:s})=>s==="error"?"#991B1B":s==="info"?"#334155":"#166534"};
`,eo=n.div`
  background: #141916;
  color: #e6efe9;
  border-radius: 8px;
  padding: 12px 14px;
  font-family: ${({theme:s})=>s.fonts.mono};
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
    font-family: ${({theme:s})=>s.fonts.sans};
  }

  pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-all;
    font-family: inherit;
  }
`,so=n.ol`
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.77rem;
  color: ${({theme:s})=>s.colors.textSecondary};
  line-height: 1.45;

  strong {
    color: ${({theme:s})=>s.colors.textPrimary};
  }
`,oo=n.div`
  width: 100%;
  overflow-x: auto;
`,ro=n.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.77rem;

  th {
    text-align: left;
    font-size: 0.69rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${({theme:s})=>s.colors.textMuted};
    padding: 10px 14px;
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
    white-space: nowrap;
  }

  td {
    padding: 10px 14px;
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    color: ${({theme:s})=>s.colors.textPrimary};
    vertical-align: middle;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .mono {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.73rem;
  }
`,ao=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$bg:s})=>s};
  color: ${({$color:s})=>s};
  white-space: nowrap;
`;function to(s){if(!s)return"—";const r=new Date(s);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function io(s){if(s==null)return"Em andamento";const r=Math.max(0,Number(s));if(r<60)return`${r}s`;const y=Math.floor(r/60),j=r%60;return y<60?j>0?`${y}m ${j}s`:`${y}m`:`${Math.floor(y/60)}h ${y%60}m`}function no({token:s,currentUser:r,remoteSyncNonce:y=0}){const j=(r==null?void 0:r.role)==="ADMIN_N2",v=(r==null?void 0:r.role)==="ADMIN_N2"||(r==null?void 0:r.role)==="TECH_N1",[re,J]=p.useState(!0),[_,Q]=p.useState(!1),[W,M]=p.useState(!1),[le,A]=p.useState(null),[S,O]=p.useState(!1),[N,X]=p.useState(!1),[P,g]=p.useState({type:"",text:""}),[R,ae]=p.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[d,h]=p.useState([]),[b,V]=p.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0}),G=p.useRef(!1),T=p.useRef(0),E=p.useCallback(c=>{G.current=!0,V(c)},[]),D=p.useCallback((c,{forceForm:m=!1}={})=>{if(c){if(m||!G.current){const w=c.config||{};V({is_enabled:!!Number(w.is_enabled),server_host:w.server_host||"",relay_host:w.relay_host||w.server_host||"",public_key:w.public_key||"",client_download_url:w.client_download_url||"",client_sha256:w.client_sha256||"",auto_install_client:!!Number(w.auto_install_client),rotate_password_after_session:w.rotate_password_after_session!==void 0?!!Number(w.rotate_password_after_session):!0}),m&&(G.current=!1)}c.summary&&ae(c.summary),Array.isArray(c.recent_sessions)&&h(c.recent_sessions)}},[]),i=p.useCallback(async({forceForm:c=!1}={})=>{if(!s)return;const m=++T.current;J(!0);try{const w=await k.getRemoteConfig(s);if(m!==T.current)return;D(w,{forceForm:c})}catch(w){m===T.current&&g({type:"error",text:w.message})}finally{m===T.current&&J(!1)}},[s,D]);p.useEffect(()=>{i()},[i,y]);async function x(c){if(c.preventDefault(),!j)return;const m=++T.current;Q(!0),g({type:"",text:""});try{const w=await k.updateRemoteConfig(s,{is_enabled:b.is_enabled,server_host:b.server_host.trim(),relay_host:(b.relay_host||b.server_host).trim(),public_key:b.public_key.trim(),client_download_url:b.client_download_url.trim(),client_sha256:b.client_sha256.trim(),auto_install_client:b.auto_install_client,rotate_password_after_session:b.rotate_password_after_session,default_access_mode:"UNATTENDED"});m>=T.current&&D(w,{forceForm:!0}),g({type:"ok",text:b.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(w){g({type:"error",text:w.message})}finally{Q(!1)}}async function q(){if(v){M(!0),g({type:"",text:""});try{await k.downloadTechnicianSetupScript(s),g({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(c){g({type:"error",text:c.message})}finally{M(!1)}}}async function K(c){if(!(!v||!c)){A(c);try{await k.endRemoteSession(s,c),await i(),g({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(m){g({type:"error",text:m.message})}finally{A(null)}}}const B=!!(b.server_host.trim()&&b.public_key.trim()),Y="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return e.jsxs(Xs,{"data-remote-settings-section":"true",children:[e.jsxs(Ys,{children:[e.jsxs(ze,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[R.ready_machines," / ",R.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(ze,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:R.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(ze,{$tone:R.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:R.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(ze,{$tone:R.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[R.pending_machines," / ",R.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),P.text&&e.jsx(cs,{$type:P.type,role:"status","data-remote-feedback":P.type,children:P.text}),e.jsxs(Qe,{children:[e.jsxs(Xe,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(bs,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs(ls,{type:"button",onClick:()=>O(c=>!c),children:[e.jsx(Ss,{size:13}),e.jsx("span",{children:S?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs(ls,{type:"button",onClick:()=>i({forceForm:!0}),disabled:re,children:[e.jsx(hs,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(is,{children:[!j&&e.jsx(cs,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),S&&e.jsxs(eo,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(ds,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var c;(c=navigator.clipboard)==null||c.writeText(Y).catch(()=>{}),X(!0),setTimeout(()=>X(!1),1600)},children:[N?e.jsx(xe,{size:12}):e.jsx(fs,{size:12}),e.jsx("span",{children:N?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:Y})]}),e.jsxs("form",{onSubmit:x,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(Ye,{$checked:b.is_enabled,$disabled:!j,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:b.is_enabled,disabled:!j,onChange:c=>E(m=>({...m,is_enabled:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(Zs,{children:[e.jsxs(ye,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!j,value:b.server_host,onChange:c=>E(m=>({...m,server_host:c.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(ye,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!j,value:b.relay_host,onChange:c=>E(m=>({...m,relay_host:c.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(ye,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!j,value:b.public_key,onChange:c=>E(m=>({...m,public_key:c.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(ye,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!j,value:b.client_download_url,onChange:c=>E(m=>({...m,client_download_url:c.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(ye,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!j,value:b.client_sha256,onChange:c=>E(m=>({...m,client_sha256:c.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(Ye,{$checked:b.rotate_password_after_session,$disabled:!j,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:b.rotate_password_after_session,disabled:!j,onChange:c=>E(m=>({...m,rotate_password_after_session:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(Ye,{$checked:b.auto_install_client,$disabled:!j,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:b.auto_install_client,disabled:!j,onChange:c=>E(m=>({...m,auto_install_client:c.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),j&&e.jsxs(Us,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Re,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(ns,{type:"submit",disabled:_,"data-remote-save-btn":"true",children:_?"Salvando...":"Salvar configuração"})]})]})]})]}),v&&e.jsxs(Qe,{"data-remote-tech-setup-card":"true",children:[e.jsxs(Xe,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(ns,{type:"button",disabled:!B||W,onClick:q,"data-remote-download-script-btn":"true",title:B?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(js,{size:14}),e.jsx("span",{children:W?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(is,{children:e.jsxs(so,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(Qe,{"data-remote-sessions-card":"true",children:[e.jsxs(Xe,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(gs,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[d.length," registro(s) recente(s)"]})]}),e.jsx(oo,{children:e.jsxs(ro,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),v&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:d.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:v?7:6,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):d.map(c=>{const m=c.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:f(c.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[f(c.unit_name||""),c.sector_name?` · ${f(c.sector_name)}`:""]})]}),e.jsx("td",{children:f(c.user_name||"Operador")}),e.jsx("td",{children:c.reason?f(c.reason):"—"}),e.jsx("td",{className:"mono",children:to(c.started_at)}),e.jsx("td",{className:"mono",children:io(c.duration_seconds)}),e.jsx("td",{children:e.jsx(ao,{$bg:m?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:m?"#1D4ED8":"#1F513B",children:m?"Ativa":"Encerrada"})}),v&&e.jsx("td",{children:m?e.jsxs(ds,{type:"button",$danger:!0,disabled:le===c.session_uuid,onClick:()=>K(c.session_uuid),children:[e.jsx(Cs,{size:12}),e.jsx("span",{children:le===c.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},c.session_uuid||c.id)})})]})})]})]})}const ps={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"},lo=n.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: ${({theme:s})=>s.colors.textPrimary};
`,co=n.div`
  h1 {
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  p {
    font-size: 0.82rem;
    color: ${({theme:s})=>s.colors.textSecondary};
    margin-top: 3px;
  }
`,po=n.div`
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: 22px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,xo=n.nav`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
`,ve=n.button`
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 9px 11px;
  border-radius: 7px;
  border: none;
  background: ${({$active:s,theme:r})=>s?r.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textSecondary};
  font-size: 0.8rem;
  font-weight: ${({$active:s})=>s?700:500};
  text-align: left;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${({$active:s,theme:r})=>s?"rgba(45, 106, 79, 0.14)":r.colors.bgSurfaceHover};
    color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textPrimary};
  }
`,uo=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Ae=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Te=n.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    font-size: 0.94rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  p {
    font-size: 0.76rem;
    color: ${({theme:s})=>s.colors.textSecondary};
    margin-top: 2px;
  }
`,xs=n.div`
  padding: 20px;
`,mo=n.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 18px;
  margin-bottom: 18px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};

  .avatar {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    background: rgba(45, 106, 79, 0.12);
    color: ${({theme:s})=>s.colors.brandPrimary};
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
    font-family: ${({theme:s})=>s.fonts.mono};
    font-size: 0.76rem;
    color: ${({theme:s})=>s.colors.textSecondary};
  }
`,ho=n.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,U=n.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({theme:s})=>s.colors.textPrimary};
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
    border: 1px solid ${({theme:s})=>s.colors.borderStrong};
    border-radius: 7px;
    background: ${({theme:s})=>s.colors.bgSurface};
    color: ${({theme:s})=>s.colors.textPrimary};
    font-size: 0.82rem;
    padding: 0 38px 0 11px;

    &:focus {
      outline: none;
      border-color: ${({theme:s})=>s.colors.brandPrimary};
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
    color: ${({theme:s})=>s.colors.textMuted};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:hover {
      color: ${({theme:s})=>s.colors.textPrimary};
      background: ${({theme:s})=>s.colors.bgSurfaceHover};
    }
  }

  .hint {
    font-size: 0.71rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,Ze=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:s})=>s==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:s})=>s==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:s})=>s==="error"?"#991B1B":"#166534"};
`,Fe=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 7px;
  border: none;
  background: ${({$danger:s,theme:r})=>s?r.colors.status.CRITICAL:r.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:s,theme:r})=>s?"#A61717":r.colors.brandPrimaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,go=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border-radius: 7px;
  border: 1px solid ${({theme:s})=>s.colors.borderStrong};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({theme:s})=>s.colors.textPrimary};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({theme:s})=>s.colors.bgSurfaceHover};
  }
`,us=n.div`
  width: 100%;
  overflow-x: auto;
`,ms=n.table`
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
    color: ${({theme:s})=>s.colors.textSecondary};
    background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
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
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.74rem;
  }
`,Be=n.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  background: ${({$bg:s})=>s};
  color: ${({$color:s})=>s};
  white-space: nowrap;
`,ce=n.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({$danger:s,$accent:r,theme:y})=>s?y.colors.status.CRITICAL:r?y.colors.brandPrimary:y.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:s,theme:r})=>s?"rgba(200, 30, 30, 0.08)":r.colors.bgSurfaceHover};
    border-color: ${({$danger:s,theme:r})=>s?"rgba(200, 30, 30, 0.35)":r.colors.borderStrong};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,bo=n.div`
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
    color: ${({theme:s})=>s.colors.textSecondary};
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .m-val {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-size: 0.8rem;
    font-weight: 600;
    color: ${({theme:s})=>s.colors.textPrimary};
    word-break: break-all;
  }
`,fo=n.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,jo=n.div`
  width: 100%;
  max-width: 450px;
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  box-shadow: ${({theme:s})=>s.shadows.lg};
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
    border-top: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  }
`;function yo(s){const r=String(s||"OP").trim().split(/\s+/).filter(Boolean);return r.length===0?"OP":r.length===1?r[0].slice(0,2).toUpperCase():`${r[0][0]}${r[r.length-1][0]}`.toUpperCase()}function _o({token:s,currentUser:r,units:y=[],allMachines:j=[],agentInfo:v=null,onDownloadAgent:re,onRevokeMachine:J,initialSection:_=null,policySyncNonce:Q=0,remoteSyncNonce:W=0,policyTargetMachine:M=null,onClearPolicyTarget:le=null}){var Se,Ce,ke;const A=(r==null?void 0:r.role)==="ADMIN_N2",[S,O]=p.useState(_||(A?"USERS":"ACCOUNT"));p.useEffect(()=>{_&&O(_)},[_]);const[N,X]=p.useState({current:"",next:"",confirm:""}),[P,g]=p.useState({current:!1,next:!1,confirm:!1}),[R,ae]=p.useState(!1),[d,h]=p.useState({type:"",text:""}),[b,V]=p.useState([]),[G,T]=p.useState(!1),[E,D]=p.useState({type:"",text:""}),[i,x]=p.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[q,K]=p.useState(""),[B,Y]=p.useState("ALL"),[c,m]=p.useState(null),[w,ue]=p.useState(!1),ee=p.useCallback(async()=>{if(!(!s||!A)){T(!0);try{const t=await k.getUsers(s);V(t.users||[])}catch(t){D({type:"error",text:t.message||"Falha ao carregar usuários."})}finally{T(!1)}}},[s,A]);p.useEffect(()=>{A&&ee()},[A,ee]);async function Le(t){if(t.preventDefault(),h({type:"",text:""}),N.next.length<8){h({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(N.next!==N.confirm){h({type:"error",text:"A confirmação da nova senha não confere."});return}ae(!0);try{const l=await k.changePassword(s,{currentPassword:N.current,newPassword:N.next});X({current:"",next:"",confirm:""}),h({type:"success",text:l.message||"Senha atualizada com sucesso."})}catch(l){h({type:"error",text:l.message||"Não foi possível alterar a senha."})}finally{ae(!1)}}function Z(){x(t=>({...t,mode:null,target:null,error:"",busy:!1}))}async function Me(t){if(t.preventDefault(),x(l=>({...l,error:""})),i.mode==="CREATE"){if(!i.name.trim()||!i.email.trim()){x(l=>({...l,error:"Nome e e-mail são obrigatórios."}));return}if(i.password.length<8){x(l=>({...l,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}x(l=>({...l,busy:!0}));try{await k.createUser(s,{name:i.name.trim(),email:i.email.trim(),role:i.role,password:i.password}),await ee(),D({type:"success",text:`Conta ${i.email.trim()} criada com sucesso.`}),Z()}catch(l){x($=>({...$,busy:!1,error:l.message}))}return}if(i.mode==="EDIT"&&i.target){x(l=>({...l,busy:!0}));try{await k.updateUser(s,i.target.id,{name:i.name.trim(),role:i.role,is_active:i.isActive?1:0}),await ee(),D({type:"success",text:`Usuário ${i.target.email} atualizado.`}),Z()}catch(l){x($=>({...$,busy:!1,error:l.message}))}return}if(i.mode==="RESET_PW"&&i.target){if(i.password.length<8){x(l=>({...l,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(i.password!==i.confirmPassword){x(l=>({...l,error:"A confirmação da nova senha não confere."}));return}x(l=>({...l,busy:!0}));try{await k.updateUser(s,i.target.id,{password:i.password}),D({type:"success",text:`Senha de ${i.target.email} redefinida com sucesso.`}),Z()}catch(l){x($=>({...$,busy:!1,error:l.message}))}return}if(i.mode==="DELETE"&&i.target){x(l=>({...l,busy:!0}));try{await k.deleteUser(s,i.target.id),await ee(),D({type:"success",text:`Conta ${i.target.email} removida do sistema.`}),Z()}catch(l){x($=>({...$,busy:!1,error:l.message}))}}}const we=p.useMemo(()=>{const t=q.trim().toLowerCase();return j.filter(l=>{const $=!!Number(l.is_revoked);return!(B==="REVOKED"&&!$||B==="ACTIVE"&&$||t&&![l.hostname,l.ip_address,l.unit_name,l.sector_name,l.agent_version].map(Oe=>f(String(Oe||"")).toLowerCase()).join(" ").includes(t))})},[j,B,q]),te=j.filter(t=>!!Number(t.is_revoked)).length;async function qe(t){if(J){m(t.id);try{await J(t.id,!Number(t.is_revoked))}finally{m(null)}}}return e.jsxs(lo,{children:[e.jsxs(co,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(po,{children:[e.jsxs(xo,{"aria-label":"Seções de configurações",children:[e.jsxs(ve,{type:"button",$active:S==="ACCOUNT",onClick:()=>O("ACCOUNT"),children:[e.jsx(os,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),A&&e.jsxs(e.Fragment,{children:[e.jsxs(ve,{type:"button",$active:S==="USERS",onClick:()=>O("USERS"),children:[e.jsx(ks,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(ve,{type:"button",$active:S==="AGENTS",onClick:()=>O("AGENTS"),children:[e.jsx(Re,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(ve,{type:"button","data-settings-nav":"POLICIES",$active:S==="POLICIES",onClick:()=>O("POLICIES"),children:[e.jsx(De,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),e.jsxs(ve,{type:"button","data-settings-nav":"REMOTE",$active:S==="REMOTE",onClick:()=>O("REMOTE"),children:[e.jsx(bs,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]})]}),e.jsxs(uo,{children:[S==="ACCOUNT"&&e.jsxs(Ae,{children:[e.jsx(Te,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(xs,{children:[e.jsxs(mo,{children:[e.jsx("span",{className:"avatar",children:yo(r==null?void 0:r.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:f((r==null?void 0:r.name)||"Operador")}),e.jsxs("span",{className:"email",children:[r==null?void 0:r.email," · ",ps[r==null?void 0:r.role]||(r==null?void 0:r.role)]})]})]}),e.jsxs(ho,{onSubmit:Le,children:[e.jsxs(U,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:P.current?"text":"password",autoComplete:"current-password",required:!0,value:N.current,onChange:t=>X(l=>({...l,current:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>g(t=>({...t,current:!t.current})),children:P.current?e.jsx(me,{size:15}):e.jsx(ne,{size:15})})]})]}),e.jsxs(U,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:P.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:N.next,onChange:t=>X(l=>({...l,next:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>g(t=>({...t,next:!t.next})),children:P.next?e.jsx(me,{size:15}):e.jsx(ne,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(U,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:P.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:N.confirm,onChange:t=>X(l=>({...l,confirm:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>g(t=>({...t,confirm:!t.confirm})),children:P.confirm?e.jsx(me,{size:15}):e.jsx(ne,{size:15})})]})]}),d.text&&e.jsx(Ze,{$type:d.type,children:d.text}),e.jsx("div",{children:e.jsx(Fe,{type:"submit",disabled:R,children:R?"Salvando...":"Atualizar senha"})})]})]})]}),S==="USERS"&&A&&e.jsxs(Ae,{children:[e.jsxs(Te,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Fe,{type:"button",onClick:()=>{D({type:"",text:""}),x({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(pe,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),E.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(Ze,{$type:E.type,children:E.text})}),e.jsx(us,{children:e.jsxs(ms,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:G?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):b.map(t=>{const l=Number(t.id)===Number(r==null?void 0:r.id),$=!!Number(t.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[f(t.name),l&&e.jsx(Be,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:t.email}),e.jsx("td",{children:e.jsx(Be,{$bg:t.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":t.role==="TECH_N1"?"rgba(180,83,9,0.10)":"rgba(100,116,139,0.11)",$color:t.role==="ADMIN_N2"?"#2D6A4F":t.role==="TECH_N1"?"#B45309":"#475569",children:ps[t.role]||t.role})}),e.jsx("td",{children:e.jsx(Be,{$bg:$?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:$?"#2D6A4F":"#64748B",children:$?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(ce,{type:"button",onClick:()=>x({mode:"EDIT",target:t,name:f(t.name),email:t.email,role:t.role,isActive:$,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Ie,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(ce,{type:"button",$accent:!0,onClick:()=>x({mode:"RESET_PW",target:t,name:f(t.name),email:t.email,role:t.role,isActive:$,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(os,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(ce,{type:"button",$danger:!0,disabled:l,title:l?"Você não pode excluir sua própria conta logada":`Excluir conta ${t.email}`,onClick:()=>x({mode:"DELETE",target:t,name:f(t.name),email:t.email,role:t.role,isActive:$,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(Ue,{size:12})})]})})]},t.id)})})]})})]}),S==="AGENTS"&&A&&e.jsxs(e.Fragment,{children:[e.jsxs(Ae,{children:[e.jsxs(Te,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(Fe,{type:"button",onClick:re,children:[e.jsx(js,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(xs,{children:e.jsxs(bo,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(v==null?void 0:v.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:v!=null&&v.size_bytes?`${(v.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:v!=null&&v.sha256?`${v.sha256.slice(0,20)}...`:"—"}),(v==null?void 0:v.sha256)&&e.jsx(ce,{type:"button",onClick:()=>{var t;(t=navigator.clipboard)==null||t.writeText(v.sha256).catch(()=>{}),ue(!0),setTimeout(()=>ue(!1),1400)},children:w?e.jsx(xe,{size:12}):e.jsx(fs,{size:12})})]})]})]})})]}),e.jsxs(Ae,{children:[e.jsxs(Te,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:te===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${te} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx($s,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:q,onChange:t=>K(t.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:B,onChange:t=>Y(t.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",j.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",te,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",j.length-te,")"]})]})]})]}),e.jsx(us,{children:e.jsxs(ms,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:we.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):we.map(t=>{const l=!!Number(t.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.hostname}),e.jsxs("td",{children:[f(t.unit_name||"—")," ·"," ",f(t.sector_name||"—")]}),e.jsx("td",{className:"mono",children:t.agent_version||"—"}),e.jsx("td",{children:e.jsx(Be,{$bg:l?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:l?"#C81E1E":"#2D6A4F",children:l?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(ce,{type:"button",$danger:!l,$accent:l,disabled:c===t.id,onClick:()=>qe(t),children:[l?e.jsx(Re,{size:12}):e.jsx(De,{size:12}),e.jsx("span",{children:l?"Reativar acesso":"Revogar agente"})]})})]},t.id)})})]})})]})]}),S==="POLICIES"&&e.jsx(Qs,{token:s,isAdmin:A,units:y,allMachines:j,policySyncNonce:Q,presetMachine:M,onClearPresetMachine:le}),S==="REMOTE"&&e.jsx(no,{token:s,currentUser:r,remoteSyncNonce:W})]})]}),i.mode&&e.jsx(fo,{onClick:()=>!i.busy&&Z(),children:e.jsxs(jo,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[i.mode==="CREATE"&&"Novo operador",i.mode==="EDIT"&&`Editar ${(Se=i.target)==null?void 0:Se.email}`,i.mode==="RESET_PW"&&`Redefinir senha — ${(Ce=i.target)==null?void 0:Ce.email}`,i.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(ce,{type:"button",onClick:Z,"aria-label":"Fechar",children:e.jsx(_e,{size:13})})]}),e.jsxs("form",{onSubmit:Me,style:{display:"flex",flexDirection:"column",gap:13},children:[(i.mode==="CREATE"||i.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(U,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:i.name,onChange:t=>x(l=>({...l,name:t.target.value}))})]}),i.mode==="CREATE"&&e.jsxs(U,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:i.email,onChange:t=>x(l=>({...l,email:t.target.value}))})]}),e.jsxs(U,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:i.role,onChange:t=>x(l=>({...l,role:t.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"})]})]}),i.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:i.isActive,onChange:t=>x(l=>({...l,isActive:t.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),i.mode==="CREATE"&&e.jsxs(U,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:i.showPassword?"text":"password",required:!0,minLength:8,value:i.password,onChange:t=>x(l=>({...l,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>x(t=>({...t,showPassword:!t.showPassword})),children:i.showPassword?e.jsx(me,{size:15}):e.jsx(ne,{size:15})})]})]})]}),i.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(U,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:i.showPassword?"text":"password",required:!0,minLength:8,value:i.password,onChange:t=>x(l=>({...l,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>x(t=>({...t,showPassword:!t.showPassword})),children:i.showPassword?e.jsx(me,{size:15}):e.jsx(ne,{size:15})})]})]}),e.jsxs(U,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:i.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:i.confirmPassword,onChange:t=>x(l=>({...l,confirmPassword:t.target.value}))})]})]}),i.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(ke=i.target)==null?void 0:ke.email}),"? Essa operação é registrada na trilha de auditoria."]}),i.error&&e.jsx(Ze,{$type:"error",children:i.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(go,{type:"button",disabled:i.busy,onClick:Z,children:"Cancelar"}),e.jsx(Fe,{type:"submit",$danger:i.mode==="DELETE",disabled:i.busy,children:i.busy?"Processando...":i.mode==="CREATE"?"Criar conta":i.mode==="EDIT"?"Salvar alterações":i.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{_o as SettingsView};
