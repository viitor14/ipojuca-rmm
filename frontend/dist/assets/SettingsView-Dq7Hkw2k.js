import{r as x,V as _,f as m,j as e,C as ns,Y as ne,Q as Ve,h as Se,l as ls,P as Ie,t as ds,Z as Ke,T as Fe,K as he,i as cs,U as ge,_ as X,g as d,$ as Qe,a0 as ps,a1 as de,E as xs,L as us,J as ms}from"./index-C2gjww-U.js";const hs={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},Ye={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},gs=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,bs=d.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ke=d.div`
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
`,fs=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,ys=d.div`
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
`,js=d.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,vs=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,ws=d.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,_s=d.button`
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
`,Z=d.button`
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
`,C=d.button`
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
`,ce=d.div`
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
`,Cs=d.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ss=d.article`
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:s,theme:r})=>s?"#F8F9F7":r.colors.bgSurface};
  opacity: ${({$paused:s})=>s?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ks=d.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,$s=d.div`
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
`,pe=d.span`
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
`,De=d.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,xe=d.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:s})=>s==="allow"?"rgba(45, 106, 79, 0.10)":s==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:s})=>s==="allow"?"#1F513B":s==="app"?"#9A3412":"#991B1B"};
`,Oe=d.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Es=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:s})=>s.colors.textMuted};
`,Ns=d.div`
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
`,$e=d.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Ee=d.div`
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
`,ue=d.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,S=d.div`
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
`,Me=d.div`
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
`,Ps=d.button`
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
`,qe=d.label`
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
`,zs=d.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,Ze=d.button`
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
`,Ts=d.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,As=d.article`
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
`,Ge=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
`,He=d.span`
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
`,Is=d.div`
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
`,Fs=d.div`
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
`,me=d.button`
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
`;function Xe(s=null){return s?{mode:"CREATE",id:null,name:`Política — ${s.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(s.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function U(s){return String(s||"").split(/[\n,;]+/).map(r=>r.trim()).filter(Boolean)}function Ls({token:s,isAdmin:r,units:y=[],allMachines:D=[],policySyncNonce:j=0,presetMachine:le=null,onClearPresetMachine:ee=null}){const[b,se]=x.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[J,I]=x.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[N,P]=x.useState(!1),[k,z]=x.useState("POLICIES"),[F,O]=x.useState("ALL"),[M,h]=x.useState({type:"",text:""}),[be,oe]=x.useState(null),[l,u]=x.useState(null),[Q,Y]=x.useState(null),[q,L]=x.useState(null),[E,n]=x.useState(!1),[c,v]=x.useState(null),[G,T]=x.useState(null),[H,re]=x.useState(null),W=x.useCallback(async()=>{if(s){P(!0);try{const[o,a]=await Promise.all([_.getPolicyCatalog(s),_.getPolicies(s)]);o&&se(o),a&&I(a)}catch(o){h({type:"error",text:o.message||"Falha ao carregar políticas de bloqueio."})}finally{P(!1)}}},[s]);x.useEffect(()=>{W()},[W,j]),x.useEffect(()=>{le&&r&&(u(Xe(le)),ee&&ee())},[le,r,ee]);const Le=x.useMemo(()=>{const o=[];for(const a of y||[])for(const p of a.sectors||[])o.push({id:p.id,name:m(p.name),unitName:m(a.name),floorLevel:Number(p.floor_level||1)});return o},[y]),fe=x.useMemo(()=>{const o=new Map;for(const a of b.categories||[])o.set(a.key,a.label);return o},[b.categories]),V=x.useMemo(()=>{const o=J.policies||[];return F==="ALL"?o:o.filter(a=>a.scope_type===F)},[J.policies,F]);function ye(){h({type:"",text:""}),Y(null),u(Xe())}function B(o){h({type:"",text:""}),Y(null),u({mode:"EDIT",id:o.id,name:o.name||"",description:o.description||"",scope_type:o.scope_type||"GLOBAL",scope_id:o.scope_id?String(o.scope_id):"",is_enabled:Number(o.is_enabled)===1,block_categories:Array.isArray(o.block_categories)?[...o.block_categories]:[],blocked_domains_text:(o.blocked_domains||[]).join(`
`),allowed_domains_text:(o.allowed_domains||[]).join(`
`),blocked_apps_text:(o.blocked_apps||[]).join(`
`),allowed_apps_text:(o.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(o.enforce_browser_policies??1)===1,enforce_hosts_file:Number(o.enforce_hosts_file??1)===1,enforce_process_guard:Number(o.enforce_process_guard??1)===1,busy:!1,error:""})}function Be(){u(o=>{if(!o)return o;const a=(b.categories||[]).map(p=>p.key);return{...o,block_categories:a}})}function je(){u(o=>o&&{...o,block_categories:[]})}function ae(){h({type:"",text:""}),v({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function ve(o){h({type:"",text:""}),v({mode:"EDIT",key:o.key,label:o.label||"",description:o.description||"",domains:Array.isArray(o.domains)?[...o.domains]:[],addInput:"",is_system:!!o.is_system,busy:!1,error:""})}function we(){v(o=>{if(!o)return o;const a=U(o.addInput).map(g=>g.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),p=[...new Set([...o.domains,...a.filter(Boolean)])].sort();return{...o,domains:p,addInput:"",error:""}})}function _e(o){v(a=>a&&{...a,domains:a.domains.filter(p=>p!==o)})}async function Ce(o){var g,$,te,Je;if(o.preventDefault(),!c||!r)return;const a=U(c.addInput),p=[...new Set([...c.domains,...a])];v(K=>({...K,busy:!0,error:""}));try{const K={label:c.label.trim(),description:c.description.trim(),domains:p},w=c.mode==="EDIT"?await _.updatePolicyCategory(s,c.key,K):await _.createPolicyCategory(s,K);w!=null&&w.catalog&&se(w.catalog),w!=null&&w.overview&&I(w.overview),h({type:"success",text:c.mode==="EDIT"?`Categoria "${K.label}" atualizada (${(($=(g=w==null?void 0:w.category)==null?void 0:g.domains)==null?void 0:$.length)||p.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${K.label}" criada com ${((Je=(te=w==null?void 0:w.category)==null?void 0:te.domains)==null?void 0:Je.length)||p.length} sites.`}),v(null)}catch(K){v(w=>({...w,busy:!1,error:K.message||"Erro ao salvar categoria."}))}}async function t(o){if(r){re(o.key),h({type:"",text:""});try{const a=await _.resetPolicyCategory(s,o.key);a!=null&&a.catalog&&se(a.catalog),a!=null&&a.overview&&I(a.overview),h({type:"success",text:`Categoria "${o.label}" restaurada para os sites padrão de fábrica.`})}catch(a){h({type:"error",text:a.message||"Falha ao restaurar categoria."})}finally{re(null)}}}async function i(){if(!(!G||!r)){re(G.key);try{const o=await _.deletePolicyCategory(s,G.key);o!=null&&o.catalog&&se(o.catalog),o!=null&&o.overview&&I(o.overview),h({type:"success",text:`Categoria personalizada "${G.label}" excluída.`}),T(null)}catch(o){h({type:"error",text:o.message||"Não foi possível excluir a categoria."}),T(null)}finally{re(null)}}}function f(o){u(a=>{if(!a)return a;const p=a.block_categories.includes(o);return{...a,block_categories:p?a.block_categories.filter(g=>g!==o):[...a.block_categories,o]}})}function Ue(o){u(a=>{if(!a)return a;const p=U(a.blocked_apps_text).map(te=>te.toLowerCase()),g=o.toLowerCase(),$=p.includes(g)?p.filter(te=>te!==g):[...p,g];return{...a,blocked_apps_text:$.join(`
`)}})}async function Re(o){if(r){oe(o.id),h({type:"",text:""});try{const a=Number(o.is_enabled)!==1,p=await _.updatePolicy(s,o.id,{is_enabled:a});p!=null&&p.overview&&I(p.overview),h({type:"success",text:a?`Política "${o.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${o.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(a){h({type:"error",text:a.message||"Falha ao alternar status da política."})}finally{oe(null)}}}async function as(o){if(o.preventDefault(),!l||!r)return;u(p=>({...p,busy:!0,error:""}));const a={name:l.name.trim(),description:l.description.trim()||null,scope_type:l.scope_type,scope_id:l.scope_type==="GLOBAL"?null:Number(l.scope_id||0),is_enabled:l.is_enabled,block_categories:l.block_categories,blocked_domains:U(l.blocked_domains_text),allowed_domains:U(l.allowed_domains_text),blocked_apps:U(l.blocked_apps_text),allowed_apps:U(l.allowed_apps_text),enforce_browser_policies:l.enforce_browser_policies,enforce_hosts_file:l.enforce_hosts_file,enforce_process_guard:l.enforce_process_guard};try{const p=l.mode==="EDIT"&&l.id?await _.updatePolicy(s,l.id,a):await _.createPolicy(s,a);p!=null&&p.overview?I(p.overview):await W(),h({type:"success",text:l.mode==="EDIT"?`Política "${a.name}" atualizada e enfileirada para sincronização.`:`Política "${a.name}" criada. Os agentes Windows aplicarão automaticamente.`}),u(null)}catch(p){u(g=>({...g,busy:!1,error:p.message||"Erro ao salvar política."}))}}async function ts(){if(!(!q||!r)){n(!0);try{const o=await _.deletePolicy(s,q.id);o!=null&&o.overview?I(o.overview):await W(),h({type:"success",text:`Política "${q.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),L(null)}catch(o){h({type:"error",text:o.message||"Erro ao excluir política."})}finally{n(!1)}}}const A=J.summary||{},is=x.useMemo(()=>new Set(U(l==null?void 0:l.blocked_apps_text).map(o=>o.toLowerCase())),[l==null?void 0:l.blocked_apps_text]);return e.jsxs(gs,{"data-policies-section":"true",children:[e.jsxs(bs,{children:[e.jsxs(ke,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:A.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",A.total_policies??0," cadastradas"]})]}),e.jsxs(ke,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:A.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",A.protected_machines??0," com regras ativas"]})]}),e.jsxs(ke,{$tone:(A.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:A.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(ke,{$tone:(A.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:A.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(fs,{children:[e.jsxs(ys,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(Oe,{children:[e.jsxs(C,{type:"button",onClick:W,disabled:N,children:[e.jsx(ns,{size:13}),e.jsx("span",{children:"Atualizar"})]}),r&&k==="POLICIES"&&e.jsxs(Z,{type:"button","data-new-policy-btn":"true",onClick:ye,children:[e.jsx(ne,{size:14}),e.jsx("span",{children:"Nova política"})]}),r&&k==="CATEGORIES"&&e.jsxs(Z,{type:"button","data-new-category-btn":"true",onClick:ae,children:[e.jsx(ne,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(zs,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(Ze,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":k==="POLICIES",$active:k==="POLICIES",onClick:()=>z("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(pe,{children:(J.policies||[]).length})]}),e.jsxs(Ze,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":k==="CATEGORIES",$active:k==="CATEGORIES",onClick:()=>z("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(pe,{children:(b.categories||[]).length})]})]}),e.jsxs(js,{children:[!r&&e.jsxs(ce,{$type:"info","data-policies-readonly":"true",children:[e.jsx(Ve,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(A.error_machines??0)>0&&e.jsxs(ce,{$type:"error",children:[e.jsx(Se,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[A.error_machines," ",A.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),M.text&&e.jsxs(ce,{$type:M.type,children:[M.type==="error"?e.jsx(Se,{size:15}):e.jsx(ls,{size:15}),e.jsx("span",{children:M.text})]}),k==="CATEGORIES"?e.jsx(Ts,{"data-categories-view":"true",children:(b.categories||[]).map(o=>e.jsxs(As,{"data-category-card":o.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:m(o.label)}),e.jsx(pe,{$bg:o.is_system?o.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:o.is_system?o.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:o.is_system?o.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),o.description&&e.jsx("p",{className:"cat-desc",children:m(o.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(o.domains||[]).length})," ",(o.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",o.policies_using_count??0," ",(o.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),r&&e.jsxs(Oe,{children:[e.jsxs(C,{type:"button","data-category-edit":o.key,onClick:()=>ve(o),children:[e.jsx(Ie,{size:13}),e.jsx("span",{children:"Editar sites"})]}),o.is_system&&o.is_customized&&e.jsxs(C,{type:"button","data-category-reset":o.key,disabled:H===o.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>t(o),children:[e.jsx(ds,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!o.is_system&&e.jsx(C,{type:"button",$danger:!0,"data-category-delete":o.key,disabled:H===o.key,onClick:()=>T(o),children:e.jsx(Ke,{size:13})})]})]}),e.jsx(Ge,{children:(o.domains||[]).map(a=>e.jsx(He,{children:a},`${o.key}-${a}`))})]},o.key))}):e.jsxs(e.Fragment,{children:[e.jsx(vs,{children:e.jsx(ws,{children:[{key:"ALL",label:`Todas (${(J.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(o=>e.jsx(_s,{type:"button",$active:F===o.key,onClick:()=>O(o.key),children:o.label},o.key))})}),V.length===0?e.jsxs(Ns,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),r&&e.jsxs(Z,{type:"button",onClick:ye,children:[e.jsx(ne,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(Cs,{children:V.map(o=>{const a=Number(o.is_enabled)===1,p=Ye[o.scope_type]||Ye.GLOBAL;return e.jsxs(Ss,{$paused:!a,"data-policy-card":o.id,children:[e.jsxs(ks,{children:[e.jsxs($s,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:m(o.name)}),e.jsx(pe,{$bg:p.bg,$color:p.color,children:hs[o.scope_type]||o.scope_type}),e.jsx(pe,{$bg:a?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:a?"#1F513B":"#4B5563",children:a?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:m(o.scope_label)}),o.scope_sublabel?` · ${m(o.scope_sublabel)}`:""]}),o.description&&e.jsx("span",{className:"p-desc",children:m(o.description)})]}),r&&e.jsxs(Oe,{children:[e.jsx(C,{type:"button","data-policy-toggle":o.id,disabled:be===o.id,onClick:()=>Re(o),children:e.jsx("span",{children:a?"Pausar":"Ativar"})}),e.jsxs(C,{type:"button","data-policy-edit":o.id,onClick:()=>B(o),children:[e.jsx(Ie,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(C,{type:"button",$danger:!0,"data-policy-delete":o.id,onClick:()=>L(o),children:[e.jsx(Ke,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(De,{children:[(o.block_categories||[]).map(g=>e.jsxs(xe,{children:[e.jsx(Fe,{size:11}),e.jsx("span",{children:fe.get(g)||g})]},`cat-${g}`)),(o.blocked_domains||[]).length>0&&e.jsx(xe,{children:e.jsxs("span",{children:["+",o.blocked_domains.length," ",o.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(o.blocked_apps||[]).length>0&&e.jsx(xe,{$tone:"app",children:e.jsxs("span",{children:[o.blocked_apps.length," ",o.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",o.blocked_apps.slice(0,3).join(", "),o.blocked_apps.length>3?"…":"",")"]})}),(o.allowed_domains||[]).length>0&&e.jsxs(xe,{$tone:"allow",children:[e.jsx(he,{size:11}),e.jsxs("span",{children:["Libera ",o.allowed_domains.join(", ")]})]}),(o.allowed_apps||[]).length>0&&e.jsxs(xe,{$tone:"allow",children:[e.jsx(he,{size:11}),e.jsxs("span",{children:["Libera apps: ",o.allowed_apps.join(", ")]})]})]}),e.jsxs(Es,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(o.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(o.enforce_hosts_file)?"Arquivo hosts":null,Number(o.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(cs,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:o.synced_machines_count??0})," de"," ",e.jsx("strong",{children:o.affected_machines_count??0})," estações sincronizadas"]})]})]},o.id)})})]})]})]}),l&&e.jsx($e,{onClick:()=>!l.busy&&u(null),children:e.jsxs(Ee,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:l.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(C,{type:"button",onClick:()=>!l.busy&&u(null),children:e.jsx(ge,{size:14})})]}),e.jsxs("form",{onSubmit:as,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[l.error&&e.jsxs(ce,{$type:"error",children:[e.jsx(Se,{size:15}),e.jsx("span",{children:l.error})]}),e.jsxs(ue,{children:[e.jsxs(S,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:l.name,onChange:o=>u(a=>({...a,name:o.target.value}))})]}),e.jsxs(S,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:l.description,onChange:o=>u(a=>({...a,description:o.target.value}))})]})]}),e.jsxs(ue,{children:[e.jsxs(S,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:l.scope_type,onChange:o=>u(a=>({...a,scope_type:o.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),l.scope_type!=="GLOBAL"&&e.jsxs(S,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:l.scope_type==="UNIT"?"Selecione a unidade":l.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:l.scope_id,onChange:o=>u(a=>({...a,scope_id:o.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),l.scope_type==="UNIT"&&y.map(o=>e.jsxs("option",{value:o.id,children:[m(o.name)," (",o.code,")"]},o.id)),l.scope_type==="SECTOR"&&Le.map(o=>e.jsxs("option",{value:o.id,children:[o.unitName," · ",o.name]},o.id)),l.scope_type==="MACHINE"&&D.map(o=>e.jsxs("option",{value:o.id,children:[o.hostname," (",m(o.unit_name||"")," ·"," ",m(o.sector_name||""),")"]},o.id))]})]})]}),e.jsxs(Me,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(S,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(me,{type:"button","data-select-all-cats":"true",onClick:l.block_categories.length===(b.categories||[]).length&&(b.categories||[]).length>0?je:Be,children:l.block_categories.length===(b.categories||[]).length&&(b.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),l.block_categories.length>0&&e.jsxs(me,{type:"button","data-preview-selected-cats":"true",onClick:()=>Y(o=>o==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(X,{size:12}),e.jsx("span",{children:Q==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((b.categories||[]).filter(o=>l.block_categories.includes(o.key)).flatMap(o=>o.domains||[])).size})`})]})]})]}),e.jsx(De,{children:(b.categories||[]).map(o=>{const a=l.block_categories.includes(o.key),p=Q===o.key;return e.jsxs(Is,{$active:a,$inspected:p,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":o.key,title:o.description,onClick:()=>f(o.key),children:[a?e.jsx(he,{size:12}):e.jsx(Fe,{size:12}),e.jsxs("span",{children:[m(o.label)," (",(o.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":o.key,title:`Ver os ${(o.domains||[]).length} sites dentro de ${m(o.label)}`,"aria-label":`Ver sites de ${m(o.label)}`,onClick:()=>Y(g=>g===o.key?null:o.key),children:e.jsx(X,{size:12})})]},o.key)})}),Q&&(()=>{const o=Q==="__SELECTED__",a=o?null:(b.categories||[]).find($=>$.key===Q),p=o?[...new Set((b.categories||[]).filter($=>l.block_categories.includes($.key)).flatMap($=>$.domains||[]))].sort():(a==null?void 0:a.domains)||[],g=o?`Sites incluídos nas ${l.block_categories.length} categoria(s) selecionadas (${p.length})`:`${m((a==null?void 0:a.label)||"")} — ${p.length} sites incluídos`;return!o&&!a?null:e.jsxs(Fs,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:g}),e.jsxs("div",{className:"ip-actions",children:[r&&a&&e.jsxs(me,{type:"button",onClick:()=>ve(a),children:[e.jsx(Ie,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(me,{type:"button",onClick:()=>Y(null),children:"Fechar"})]})]}),e.jsx(Ge,{children:p.map($=>e.jsx(He,{children:$},`prev-${$}`))})]})})()]}),e.jsxs(ue,{children:[e.jsxs(S,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:l.blocked_domains_text,onChange:o=>u(a=>({...a,blocked_domains_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(S,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:l.allowed_domains_text,onChange:o=>u(a=>({...a,allowed_domains_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(Me,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(S,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(De,{children:(b.suggested_apps||[]).map(o=>{const a=is.has(o.exe.toLowerCase());return e.jsxs(Ps,{type:"button","data-app-chip":o.exe,$active:a,$tone:"app",onClick:()=>Ue(o.exe),children:[a?e.jsx(he,{size:12}):e.jsx(ne,{size:12}),e.jsx("span",{children:o.label})]},o.exe)})})]}),e.jsxs(ue,{children:[e.jsxs(S,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:l.blocked_apps_text,onChange:o=>u(a=>({...a,blocked_apps_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(S,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:l.allowed_apps_text,onChange:o=>u(a=>({...a,allowed_apps_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(Me,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(qe,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_browser_policies,onChange:o=>u(a=>({...a,enforce_browser_policies:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(qe,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_hosts_file,onChange:o=>u(a=>({...a,enforce_hosts_file:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(qe,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_process_guard,onChange:o=>u(a=>({...a,enforce_process_guard:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(C,{type:"button",disabled:l.busy,onClick:()=>u(null),children:"Cancelar"}),e.jsx(Z,{type:"submit","data-policy-save-btn":"true",disabled:l.busy,children:l.busy?"Salvando…":l.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),c&&e.jsx($e,{style:{zIndex:980},onClick:()=>!c.busy&&v(null),children:e.jsxs(Ee,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:c.mode==="EDIT"?`Editar categoria — ${m(c.label)}`:"Nova categoria de sites"}),e.jsx(C,{type:"button",onClick:()=>!c.busy&&v(null),children:e.jsx(ge,{size:14})})]}),e.jsxs("form",{onSubmit:Ce,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[c.error&&e.jsxs(ce,{$type:"error",children:[e.jsx(Se,{size:15}),e.jsx("span",{children:c.error})]}),e.jsxs(ue,{children:[e.jsxs(S,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:c.label,onChange:o=>v(a=>({...a,label:o.target.value}))})]}),e.jsxs(S,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:c.description,onChange:o=>v(a=>({...a,description:o.target.value}))})]})]}),e.jsxs(S,{children:[e.jsxs("label",{children:["Sites nesta categoria (",c.domains.length,") — clique no × para remover"]}),c.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(Ge,{children:c.domains.map(o=>e.jsxs(He,{children:[e.jsx("span",{children:o}),e.jsx("button",{type:"button","data-remove-cat-domain":o,"aria-label":`Remover ${o}`,onClick:()=>_e(o),children:"×"})]},`ed-${o}`))})]}),e.jsxs(S,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:c.addInput,onChange:o=>v(a=>({...a,addInput:o.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(me,{type:"button","data-cat-add-btn":"true",onClick:we,children:[e.jsx(ne,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(C,{type:"button",disabled:c.busy,onClick:()=>v(null),children:"Cancelar"}),e.jsx(Z,{type:"submit","data-category-save-btn":"true",disabled:c.busy,children:c.busy?"Salvando…":"Salvar categoria"})]})]})]})}),G&&e.jsx($e,{onClick:()=>!H&&T(null),children:e.jsxs(Ee,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(C,{type:"button",onClick:()=>!H&&T(null),children:e.jsx(ge,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:m(G.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(C,{type:"button",disabled:!!H,onClick:()=>T(null),children:"Cancelar"}),e.jsx(Z,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!H,onClick:i,children:"Excluir categoria"})]})]})}),q&&e.jsx($e,{onClick:()=>!E&&L(null),children:e.jsxs(Ee,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(C,{type:"button",onClick:()=>!E&&L(null),children:e.jsx(ge,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:m(q.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(C,{type:"button",disabled:E,onClick:()=>L(null),children:"Cancelar"}),e.jsx(Z,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:E,onClick:ts,children:E?"Excluindo…":"Excluir política"})]})]})})]})}const es={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"},Bs=d.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: ${({theme:s})=>s.colors.textPrimary};
`,Rs=d.div`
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
`,Ds=d.div`
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: 22px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,Os=d.nav`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
`,Ne=d.button`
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
`,Ms=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Pe=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,ze=d.div`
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
`,ss=d.div`
  padding: 20px;
`,qs=d.div`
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
`,Gs=d.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,R=d.div`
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
`,We=d.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:s})=>s==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:s})=>s==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:s})=>s==="error"?"#991B1B":"#166534"};
`,Te=d.button`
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
`,Hs=d.button`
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
`,os=d.div`
  width: 100%;
  overflow-x: auto;
`,rs=d.table`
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
`,Ae=d.span`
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
`,ie=d.button`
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
`,Ws=d.div`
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
`,Vs=d.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Ks=d.div`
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
`;function Us(s){const r=String(s||"OP").trim().split(/\s+/).filter(Boolean);return r.length===0?"OP":r.length===1?r[0].slice(0,2).toUpperCase():`${r[0][0]}${r[r.length-1][0]}`.toUpperCase()}function Qs({token:s,currentUser:r,units:y=[],allMachines:D=[],agentInfo:j=null,onDownloadAgent:le,onRevokeMachine:ee,initialSection:b=null,policySyncNonce:se=0,policyTargetMachine:J=null,onClearPolicyTarget:I=null}){var we,_e,Ce;const N=(r==null?void 0:r.role)==="ADMIN_N2",[P,k]=x.useState(b||(N?"USERS":"ACCOUNT"));x.useEffect(()=>{b&&k(b)},[b]);const[z,F]=x.useState({current:"",next:"",confirm:""}),[O,M]=x.useState({current:!1,next:!1,confirm:!1}),[h,be]=x.useState(!1),[oe,l]=x.useState({type:"",text:""}),[u,Q]=x.useState([]),[Y,q]=x.useState(!1),[L,E]=x.useState({type:"",text:""}),[n,c]=x.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[v,G]=x.useState(""),[T,H]=x.useState("ALL"),[re,W]=x.useState(null),[Le,fe]=x.useState(!1),V=x.useCallback(async()=>{if(!(!s||!N)){q(!0);try{const t=await _.getUsers(s);Q(t.users||[])}catch(t){E({type:"error",text:t.message||"Falha ao carregar usuários."})}finally{q(!1)}}},[s,N]);x.useEffect(()=>{N&&V()},[N,V]);async function ye(t){if(t.preventDefault(),l({type:"",text:""}),z.next.length<8){l({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(z.next!==z.confirm){l({type:"error",text:"A confirmação da nova senha não confere."});return}be(!0);try{const i=await _.changePassword(s,{currentPassword:z.current,newPassword:z.next});F({current:"",next:"",confirm:""}),l({type:"success",text:i.message||"Senha atualizada com sucesso."})}catch(i){l({type:"error",text:i.message||"Não foi possível alterar a senha."})}finally{be(!1)}}function B(){c(t=>({...t,mode:null,target:null,error:"",busy:!1}))}async function Be(t){if(t.preventDefault(),c(i=>({...i,error:""})),n.mode==="CREATE"){if(!n.name.trim()||!n.email.trim()){c(i=>({...i,error:"Nome e e-mail são obrigatórios."}));return}if(n.password.length<8){c(i=>({...i,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}c(i=>({...i,busy:!0}));try{await _.createUser(s,{name:n.name.trim(),email:n.email.trim(),role:n.role,password:n.password}),await V(),E({type:"success",text:`Conta ${n.email.trim()} criada com sucesso.`}),B()}catch(i){c(f=>({...f,busy:!1,error:i.message}))}return}if(n.mode==="EDIT"&&n.target){c(i=>({...i,busy:!0}));try{await _.updateUser(s,n.target.id,{name:n.name.trim(),role:n.role,is_active:n.isActive?1:0}),await V(),E({type:"success",text:`Usuário ${n.target.email} atualizado.`}),B()}catch(i){c(f=>({...f,busy:!1,error:i.message}))}return}if(n.mode==="RESET_PW"&&n.target){if(n.password.length<8){c(i=>({...i,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(n.password!==n.confirmPassword){c(i=>({...i,error:"A confirmação da nova senha não confere."}));return}c(i=>({...i,busy:!0}));try{await _.updateUser(s,n.target.id,{password:n.password}),E({type:"success",text:`Senha de ${n.target.email} redefinida com sucesso.`}),B()}catch(i){c(f=>({...f,busy:!1,error:i.message}))}return}if(n.mode==="DELETE"&&n.target){c(i=>({...i,busy:!0}));try{await _.deleteUser(s,n.target.id),await V(),E({type:"success",text:`Conta ${n.target.email} removida do sistema.`}),B()}catch(i){c(f=>({...f,busy:!1,error:i.message}))}}}const je=x.useMemo(()=>{const t=v.trim().toLowerCase();return D.filter(i=>{const f=!!Number(i.is_revoked);return!(T==="REVOKED"&&!f||T==="ACTIVE"&&f||t&&![i.hostname,i.ip_address,i.unit_name,i.sector_name,i.agent_version].map(Re=>m(String(Re||"")).toLowerCase()).join(" ").includes(t))})},[D,T,v]),ae=D.filter(t=>!!Number(t.is_revoked)).length;async function ve(t){if(ee){W(t.id);try{await ee(t.id,!Number(t.is_revoked))}finally{W(null)}}}return e.jsxs(Bs,{children:[e.jsxs(Rs,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(Ds,{children:[e.jsxs(Os,{"aria-label":"Seções de configurações",children:[e.jsxs(Ne,{type:"button",$active:P==="ACCOUNT",onClick:()=>k("ACCOUNT"),children:[e.jsx(Qe,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),N&&e.jsxs(e.Fragment,{children:[e.jsxs(Ne,{type:"button",$active:P==="USERS",onClick:()=>k("USERS"),children:[e.jsx(ps,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(Ne,{type:"button",$active:P==="AGENTS",onClick:()=>k("AGENTS"),children:[e.jsx(Ve,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(Ne,{type:"button","data-settings-nav":"POLICIES",$active:P==="POLICIES",onClick:()=>k("POLICIES"),children:[e.jsx(Fe,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]})]}),e.jsxs(Ms,{children:[P==="ACCOUNT"&&e.jsxs(Pe,{children:[e.jsx(ze,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(ss,{children:[e.jsxs(qs,{children:[e.jsx("span",{className:"avatar",children:Us(r==null?void 0:r.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:m((r==null?void 0:r.name)||"Operador")}),e.jsxs("span",{className:"email",children:[r==null?void 0:r.email," · ",es[r==null?void 0:r.role]||(r==null?void 0:r.role)]})]})]}),e.jsxs(Gs,{onSubmit:ye,children:[e.jsxs(R,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:O.current?"text":"password",autoComplete:"current-password",required:!0,value:z.current,onChange:t=>F(i=>({...i,current:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>M(t=>({...t,current:!t.current})),children:O.current?e.jsx(de,{size:15}):e.jsx(X,{size:15})})]})]}),e.jsxs(R,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:O.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:z.next,onChange:t=>F(i=>({...i,next:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>M(t=>({...t,next:!t.next})),children:O.next?e.jsx(de,{size:15}):e.jsx(X,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(R,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:O.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:z.confirm,onChange:t=>F(i=>({...i,confirm:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>M(t=>({...t,confirm:!t.confirm})),children:O.confirm?e.jsx(de,{size:15}):e.jsx(X,{size:15})})]})]}),oe.text&&e.jsx(We,{$type:oe.type,children:oe.text}),e.jsx("div",{children:e.jsx(Te,{type:"submit",disabled:h,children:h?"Salvando...":"Atualizar senha"})})]})]})]}),P==="USERS"&&N&&e.jsxs(Pe,{children:[e.jsxs(ze,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Te,{type:"button",onClick:()=>{E({type:"",text:""}),c({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(ne,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),L.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(We,{$type:L.type,children:L.text})}),e.jsx(os,{children:e.jsxs(rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:Y?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):u.map(t=>{const i=Number(t.id)===Number(r==null?void 0:r.id),f=!!Number(t.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[m(t.name),i&&e.jsx(Ae,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:t.email}),e.jsx("td",{children:e.jsx(Ae,{$bg:t.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":t.role==="TECH_N1"?"rgba(180,83,9,0.10)":"rgba(100,116,139,0.11)",$color:t.role==="ADMIN_N2"?"#2D6A4F":t.role==="TECH_N1"?"#B45309":"#475569",children:es[t.role]||t.role})}),e.jsx("td",{children:e.jsx(Ae,{$bg:f?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:f?"#2D6A4F":"#64748B",children:f?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(ie,{type:"button",onClick:()=>c({mode:"EDIT",target:t,name:m(t.name),email:t.email,role:t.role,isActive:f,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Ie,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(ie,{type:"button",$accent:!0,onClick:()=>c({mode:"RESET_PW",target:t,name:m(t.name),email:t.email,role:t.role,isActive:f,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Qe,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(ie,{type:"button",$danger:!0,disabled:i,title:i?"Você não pode excluir sua própria conta logada":`Excluir conta ${t.email}`,onClick:()=>c({mode:"DELETE",target:t,name:m(t.name),email:t.email,role:t.role,isActive:f,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(Ke,{size:12})})]})})]},t.id)})})]})})]}),P==="AGENTS"&&N&&e.jsxs(e.Fragment,{children:[e.jsxs(Pe,{children:[e.jsxs(ze,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(Te,{type:"button",onClick:le,children:[e.jsx(xs,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(ss,{children:e.jsxs(Ws,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(j==null?void 0:j.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:j!=null&&j.size_bytes?`${(j.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:j!=null&&j.sha256?`${j.sha256.slice(0,20)}...`:"—"}),(j==null?void 0:j.sha256)&&e.jsx(ie,{type:"button",onClick:()=>{var t;(t=navigator.clipboard)==null||t.writeText(j.sha256).catch(()=>{}),fe(!0),setTimeout(()=>fe(!1),1400)},children:Le?e.jsx(he,{size:12}):e.jsx(us,{size:12})})]})]})]})})]}),e.jsxs(Pe,{children:[e.jsxs(ze,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:ae===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${ae} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(ms,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:v,onChange:t=>G(t.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:T,onChange:t=>H(t.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",D.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",ae,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",D.length-ae,")"]})]})]})]}),e.jsx(os,{children:e.jsxs(rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:je.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):je.map(t=>{const i=!!Number(t.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.hostname}),e.jsxs("td",{children:[m(t.unit_name||"—")," ·"," ",m(t.sector_name||"—")]}),e.jsx("td",{className:"mono",children:t.agent_version||"—"}),e.jsx("td",{children:e.jsx(Ae,{$bg:i?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:i?"#C81E1E":"#2D6A4F",children:i?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(ie,{type:"button",$danger:!i,$accent:i,disabled:re===t.id,onClick:()=>ve(t),children:[i?e.jsx(Ve,{size:12}):e.jsx(Fe,{size:12}),e.jsx("span",{children:i?"Reativar acesso":"Revogar agente"})]})})]},t.id)})})]})})]})]}),P==="POLICIES"&&e.jsx(Ls,{token:s,isAdmin:N,units:y,allMachines:D,policySyncNonce:se,presetMachine:J,onClearPresetMachine:I})]})]}),n.mode&&e.jsx(Vs,{onClick:()=>!n.busy&&B(),children:e.jsxs(Ks,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[n.mode==="CREATE"&&"Novo operador",n.mode==="EDIT"&&`Editar ${(we=n.target)==null?void 0:we.email}`,n.mode==="RESET_PW"&&`Redefinir senha — ${(_e=n.target)==null?void 0:_e.email}`,n.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(ie,{type:"button",onClick:B,"aria-label":"Fechar",children:e.jsx(ge,{size:13})})]}),e.jsxs("form",{onSubmit:Be,style:{display:"flex",flexDirection:"column",gap:13},children:[(n.mode==="CREATE"||n.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(R,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:n.name,onChange:t=>c(i=>({...i,name:t.target.value}))})]}),n.mode==="CREATE"&&e.jsxs(R,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:n.email,onChange:t=>c(i=>({...i,email:t.target.value}))})]}),e.jsxs(R,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:n.role,onChange:t=>c(i=>({...i,role:t.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"})]})]}),n.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:n.isActive,onChange:t=>c(i=>({...i,isActive:t.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),n.mode==="CREATE"&&e.jsxs(R,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:n.showPassword?"text":"password",required:!0,minLength:8,value:n.password,onChange:t=>c(i=>({...i,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>c(t=>({...t,showPassword:!t.showPassword})),children:n.showPassword?e.jsx(de,{size:15}):e.jsx(X,{size:15})})]})]})]}),n.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(R,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:n.showPassword?"text":"password",required:!0,minLength:8,value:n.password,onChange:t=>c(i=>({...i,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>c(t=>({...t,showPassword:!t.showPassword})),children:n.showPassword?e.jsx(de,{size:15}):e.jsx(X,{size:15})})]})]}),e.jsxs(R,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:n.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:n.confirmPassword,onChange:t=>c(i=>({...i,confirmPassword:t.target.value}))})]})]}),n.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(Ce=n.target)==null?void 0:Ce.email}),"? Essa operação é registrada na trilha de auditoria."]}),n.error&&e.jsx(We,{$type:"error",children:n.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Hs,{type:"button",disabled:n.busy,onClick:B,children:"Cancelar"}),e.jsx(Te,{type:"submit",$danger:n.mode==="DELETE",disabled:n.busy,children:n.busy?"Processando...":n.mode==="CREATE"?"Criar conta":n.mode==="EDIT"?"Salvar alterações":n.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{Qs as SettingsView};
