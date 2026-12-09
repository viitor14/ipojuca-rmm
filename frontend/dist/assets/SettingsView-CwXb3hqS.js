import{r as u,z as $,f as v,j as e,C as yr,H as ue,a0 as Ie,k as Ce,n as $r,$ as Be,t as Cr,a7 as er,a1 as De,P as de,l as jr,O as ve,a8 as le,e as n,a9 as _r,aa as Er,_ as vr,X as wr,m as rr,ab as ar,ac as Nr,ad as he,A as Pr}from"./index-HIT0mVEq.js";const zr={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},tr={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},Ar=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Tr=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ee=n.div`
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
`,Rr=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Fr=n.div`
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
`,Br=n.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Ir=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,Dr=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Lr=n.button`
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
`,ne=n.button`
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
`,D=n.button`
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
`,ge=n.div`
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
`,Mr=n.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Or=n.article`
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:r,theme:o})=>r?"#F8F9F7":o.colors.bgSurface};
  opacity: ${({$paused:r})=>r?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,qr=n.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Gr=n.div`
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
`,be=n.span`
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
`,Ge=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,fe=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:r})=>r==="allow"?"rgba(45, 106, 79, 0.10)":r==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:r})=>r==="allow"?"#1F513B":r==="app"?"#9A3412":"#991B1B"};
`,We=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Wr=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:r})=>r.colors.textMuted};
`,Hr=n.div`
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
`,ye=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,O=n.div`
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
`,He=n.div`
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
`,Vr=n.button`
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
`,Ve=n.label`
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
`,Kr=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  padding: 0 20px;
  background: #fbfcfa;
`,ir=n.button`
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
`,Yr=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,Qr=n.article`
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
`,Ke=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-height: 148px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 8px;
  background: #f8f9f7;
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,Ye=n.span`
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
`,Ur=n.div`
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
`,Xr=n.div`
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
`,je=n.button`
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
`;function nr(r=null){return r?{mode:"CREATE",id:null,name:`Política — ${r.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(r.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function te(r){return String(r||"").split(/[\n,;]+/).map(o=>o.trim()).filter(Boolean)}function Jr({token:r,isAdmin:o,units:k=[],allMachines:m=[],policySyncNonce:c=0,presetMachine:E=null,onClearPresetMachine:H=null}){const[S,V]=u.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[q,L]=u.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[Z,P]=u.useState(!1),[w,F]=u.useState("POLICIES"),[A,Q]=u.useState("ALL"),[T,j]=u.useState({type:"",text:""}),[p,_]=u.useState(null),[l,b]=u.useState(null),[y,K]=u.useState(null),[U,I]=u.useState(null),[R,G]=u.useState(!1),[i,h]=u.useState(null),[Y,J]=u.useState(null),[M,ee]=u.useState(null),x=u.useCallback(async()=>{if(r){P(!0);try{const[s,a]=await Promise.all([$.getPolicyCatalog(r),$.getPolicies(r)]);s&&V(s),a&&L(a)}catch(s){j({type:"error",text:s.message||"Falha ao carregar políticas de bloqueio."})}finally{P(!1)}}},[r]);u.useEffect(()=>{x()},[x,c]),u.useEffect(()=>{E&&o&&(b(nr(E)),H&&H())},[E,o,H]);const f=u.useMemo(()=>{const s=[];for(const a of k||[])for(const g of a.sectors||[])s.push({id:g.id,name:v(g.name),unitName:v(a.name),floorLevel:Number(g.floor_level||1)});return s},[k]),C=u.useMemo(()=>{const s=new Map;for(const a of S.categories||[])s.set(a.key,a.label);return s},[S.categories]),me=u.useMemo(()=>{const s=q.policies||[];return A==="ALL"?s:s.filter(a=>a.scope_type===A)},[q.policies,A]);function oe(){j({type:"",text:""}),K(null),b(nr())}function Le(s){j({type:"",text:""}),K(null),b({mode:"EDIT",id:s.id,name:s.name||"",description:s.description||"",scope_type:s.scope_type||"GLOBAL",scope_id:s.scope_id?String(s.scope_id):"",is_enabled:Number(s.is_enabled)===1,block_categories:Array.isArray(s.block_categories)?[...s.block_categories]:[],blocked_domains_text:(s.blocked_domains||[]).join(`
`),allowed_domains_text:(s.allowed_domains||[]).join(`
`),blocked_apps_text:(s.blocked_apps||[]).join(`
`),allowed_apps_text:(s.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(s.enforce_browser_policies??1)===1,enforce_hosts_file:Number(s.enforce_hosts_file??1)===1,enforce_process_guard:Number(s.enforce_process_guard??1)===1,busy:!1,error:""})}function re(){b(s=>{if(!s)return s;const a=(S.categories||[]).map(g=>g.key);return{...s,block_categories:a}})}function Me(){b(s=>s&&{...s,block_categories:[]})}function we(){j({type:"",text:""}),h({mode:"CREATE",key:"",label:"",description:"",domains:[],addInput:"",is_system:!1,busy:!1,error:""})}function ie(s){j({type:"",text:""}),h({mode:"EDIT",key:s.key,label:s.label||"",description:s.description||"",domains:Array.isArray(s.domains)?[...s.domains]:[],addInput:"",is_system:!!s.is_system,busy:!1,error:""})}function Oe(){h(s=>{if(!s)return s;const a=te(s.addInput).map(N=>N.toLowerCase().replace(/^https?:\/\//,"").replace(/^\*\./,"").split("/")[0].replace(/^www\./,"").trim()),g=[...new Set([...s.domains,...a.filter(Boolean)])].sort();return{...s,domains:g,addInput:"",error:""}})}function ke(s){h(a=>a&&{...a,domains:a.domains.filter(g=>g!==s)})}async function Se(s){var N,W,ce,or;if(s.preventDefault(),!i||!o)return;const a=te(i.addInput),g=[...new Set([...i.domains,...a])];h(ae=>({...ae,busy:!0,error:""}));try{const ae={label:i.label.trim(),description:i.description.trim(),domains:g},B=i.mode==="EDIT"?await $.updatePolicyCategory(r,i.key,ae):await $.createPolicyCategory(r,ae);B!=null&&B.catalog&&V(B.catalog),B!=null&&B.overview&&L(B.overview),j({type:"success",text:i.mode==="EDIT"?`Categoria "${ae.label}" atualizada (${((W=(N=B==null?void 0:B.category)==null?void 0:N.domains)==null?void 0:W.length)||g.length} sites). Estações vinculadas sincronizam automaticamente.`:`Categoria "${ae.label}" criada com ${((or=(ce=B==null?void 0:B.category)==null?void 0:ce.domains)==null?void 0:or.length)||g.length} sites.`}),h(null)}catch(ae){h(B=>({...B,busy:!1,error:ae.message||"Erro ao salvar categoria."}))}}async function $e(s){if(o){ee(s.key),j({type:"",text:""});try{const a=await $.resetPolicyCategory(r,s.key);a!=null&&a.catalog&&V(a.catalog),a!=null&&a.overview&&L(a.overview),j({type:"success",text:`Categoria "${s.label}" restaurada para os sites padrão de fábrica.`})}catch(a){j({type:"error",text:a.message||"Falha ao restaurar categoria."})}finally{ee(null)}}}async function t(){if(!(!Y||!o)){ee(Y.key);try{const s=await $.deletePolicyCategory(r,Y.key);s!=null&&s.catalog&&V(s.catalog),s!=null&&s.overview&&L(s.overview),j({type:"success",text:`Categoria personalizada "${Y.label}" excluída.`}),J(null)}catch(s){j({type:"error",text:s.message||"Não foi possível excluir a categoria."}),J(null)}finally{ee(null)}}}function d(s){b(a=>{if(!a)return a;const g=a.block_categories.includes(s);return{...a,block_categories:g?a.block_categories.filter(N=>N!==s):[...a.block_categories,s]}})}function z(s){b(a=>{if(!a)return a;const g=te(a.blocked_apps_text).map(ce=>ce.toLowerCase()),N=s.toLowerCase(),W=g.includes(N)?g.filter(ce=>ce!==N):[...g,N];return{...a,blocked_apps_text:W.join(`
`)}})}async function sr(s){if(o){_(s.id),j({type:"",text:""});try{const a=Number(s.is_enabled)!==1,g=await $.updatePolicy(r,s.id,{is_enabled:a});g!=null&&g.overview&&L(g.overview),j({type:"success",text:a?`Política "${s.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${s.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(a){j({type:"error",text:a.message||"Falha ao alternar status da política."})}finally{_(null)}}}async function qe(s){if(s.preventDefault(),!l||!o)return;b(g=>({...g,busy:!0,error:""}));const a={name:l.name.trim(),description:l.description.trim()||null,scope_type:l.scope_type,scope_id:l.scope_type==="GLOBAL"?null:Number(l.scope_id||0),is_enabled:l.is_enabled,block_categories:l.block_categories,blocked_domains:te(l.blocked_domains_text),allowed_domains:te(l.allowed_domains_text),blocked_apps:te(l.blocked_apps_text),allowed_apps:te(l.allowed_apps_text),enforce_browser_policies:l.enforce_browser_policies,enforce_hosts_file:l.enforce_hosts_file,enforce_process_guard:l.enforce_process_guard};try{const g=l.mode==="EDIT"&&l.id?await $.updatePolicy(r,l.id,a):await $.createPolicy(r,a);g!=null&&g.overview?L(g.overview):await x(),j({type:"success",text:l.mode==="EDIT"?`Política "${a.name}" atualizada e enfileirada para sincronização.`:`Política "${a.name}" criada. Os agentes Windows aplicarão automaticamente.`}),b(null)}catch(g){b(N=>({...N,busy:!1,error:g.message||"Erro ao salvar política."}))}}async function kr(){if(!(!U||!o)){G(!0);try{const s=await $.deletePolicy(r,U.id);s!=null&&s.overview?L(s.overview):await x(),j({type:"success",text:`Política "${U.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),I(null)}catch(s){j({type:"error",text:s.message||"Erro ao excluir política."})}finally{G(!1)}}}const X=q.summary||{},Sr=u.useMemo(()=>new Set(te(l==null?void 0:l.blocked_apps_text).map(s=>s.toLowerCase())),[l==null?void 0:l.blocked_apps_text]);return e.jsxs(Ar,{"data-policies-section":"true",children:[e.jsxs(Tr,{children:[e.jsxs(Ee,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:X.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",X.total_policies??0," cadastradas"]})]}),e.jsxs(Ee,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:X.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",X.protected_machines??0," com regras ativas"]})]}),e.jsxs(Ee,{$tone:(X.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:X.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(Ee,{$tone:(X.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:X.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(Rr,{children:[e.jsxs(Fr,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(We,{children:[e.jsxs(D,{type:"button",onClick:x,disabled:Z,children:[e.jsx(yr,{size:13}),e.jsx("span",{children:"Atualizar"})]}),o&&w==="POLICIES"&&e.jsxs(ne,{type:"button","data-new-policy-btn":"true",onClick:oe,children:[e.jsx(ue,{size:14}),e.jsx("span",{children:"Nova política"})]}),o&&w==="CATEGORIES"&&e.jsxs(ne,{type:"button","data-new-category-btn":"true",onClick:we,children:[e.jsx(ue,{size:14}),e.jsx("span",{children:"Nova categoria"})]})]})]}),e.jsxs(Kr,{role:"tablist","aria-label":"Visões de bloqueios",children:[e.jsxs(ir,{type:"button",role:"tab","data-policies-tab":"POLICIES","aria-selected":w==="POLICIES",$active:w==="POLICIES",onClick:()=>F("POLICIES"),children:[e.jsx("span",{children:"Políticas"}),e.jsx(be,{children:(q.policies||[]).length})]}),e.jsxs(ir,{type:"button",role:"tab","data-policies-tab":"CATEGORIES","aria-selected":w==="CATEGORIES",$active:w==="CATEGORIES",onClick:()=>F("CATEGORIES"),children:[e.jsx("span",{children:"Categorias de sites"}),e.jsx(be,{children:(S.categories||[]).length})]})]}),e.jsxs(Br,{children:[!o&&e.jsxs(ge,{$type:"info","data-policies-readonly":"true",children:[e.jsx(Ie,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas e categorias de bloqueio."]})]}),(X.error_machines??0)>0&&e.jsxs(ge,{$type:"error",children:[e.jsx(Ce,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[X.error_machines," ",X.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),T.text&&e.jsxs(ge,{$type:T.type,children:[T.type==="error"?e.jsx(Ce,{size:15}):e.jsx($r,{size:15}),e.jsx("span",{children:T.text})]}),w==="CATEGORIES"?e.jsx(Yr,{"data-categories-view":"true",children:(S.categories||[]).map(s=>e.jsxs(Qr,{"data-category-card":s.key,children:[e.jsxs("div",{className:"cat-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"cat-title-row",children:[e.jsx("h3",{children:v(s.label)}),e.jsx(be,{$bg:s.is_system?s.is_customized?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)":"rgba(37, 99, 235, 0.10)",$color:s.is_system?s.is_customized?"#B45309":"#1F513B":"#1D4ED8",children:s.is_system?s.is_customized?"Padrão (editada)":"Padrão":"Personalizada"})]}),s.description&&e.jsx("p",{className:"cat-desc",children:v(s.description)}),e.jsxs("p",{className:"cat-meta",children:[e.jsx("strong",{children:(s.domains||[]).length})," ",(s.domains||[]).length===1?"site incluído":"sites incluídos"," ·"," ",s.policies_using_count??0," ",(s.policies_using_count??0)===1?"política usando":"políticas usando"]})]}),o&&e.jsxs(We,{children:[e.jsxs(D,{type:"button","data-category-edit":s.key,onClick:()=>ie(s),children:[e.jsx(Be,{size:13}),e.jsx("span",{children:"Editar sites"})]}),s.is_system&&s.is_customized&&e.jsxs(D,{type:"button","data-category-reset":s.key,disabled:M===s.key,title:"Restaurar lista de sites padrão de fábrica",onClick:()=>$e(s),children:[e.jsx(Cr,{size:13}),e.jsx("span",{children:"Restaurar"})]}),!s.is_system&&e.jsx(D,{type:"button",$danger:!0,"data-category-delete":s.key,disabled:M===s.key,onClick:()=>J(s),children:e.jsx(er,{size:13})})]})]}),e.jsx(Ke,{children:(s.domains||[]).map(a=>e.jsx(Ye,{children:a},`${s.key}-${a}`))})]},s.key))}):e.jsxs(e.Fragment,{children:[e.jsx(Ir,{children:e.jsx(Dr,{children:[{key:"ALL",label:`Todas (${(q.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(s=>e.jsx(Lr,{type:"button",$active:A===s.key,onClick:()=>Q(s.key),children:s.label},s.key))})}),me.length===0?e.jsxs(Hr,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),o&&e.jsxs(ne,{type:"button",onClick:oe,children:[e.jsx(ue,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(Mr,{children:me.map(s=>{const a=Number(s.is_enabled)===1,g=tr[s.scope_type]||tr.GLOBAL;return e.jsxs(Or,{$paused:!a,"data-policy-card":s.id,children:[e.jsxs(qr,{children:[e.jsxs(Gr,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:v(s.name)}),e.jsx(be,{$bg:g.bg,$color:g.color,children:zr[s.scope_type]||s.scope_type}),e.jsx(be,{$bg:a?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:a?"#1F513B":"#4B5563",children:a?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:v(s.scope_label)}),s.scope_sublabel?` · ${v(s.scope_sublabel)}`:""]}),s.description&&e.jsx("span",{className:"p-desc",children:v(s.description)})]}),o&&e.jsxs(We,{children:[e.jsx(D,{type:"button","data-policy-toggle":s.id,disabled:p===s.id,onClick:()=>sr(s),children:e.jsx("span",{children:a?"Pausar":"Ativar"})}),e.jsxs(D,{type:"button","data-policy-edit":s.id,onClick:()=>Le(s),children:[e.jsx(Be,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(D,{type:"button",$danger:!0,"data-policy-delete":s.id,onClick:()=>I(s),children:[e.jsx(er,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(Ge,{children:[(s.block_categories||[]).map(N=>e.jsxs(fe,{children:[e.jsx(De,{size:11}),e.jsx("span",{children:C.get(N)||N})]},`cat-${N}`)),(s.blocked_domains||[]).length>0&&e.jsx(fe,{children:e.jsxs("span",{children:["+",s.blocked_domains.length," ",s.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(s.blocked_apps||[]).length>0&&e.jsx(fe,{$tone:"app",children:e.jsxs("span",{children:[s.blocked_apps.length," ",s.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",s.blocked_apps.slice(0,3).join(", "),s.blocked_apps.length>3?"…":"",")"]})}),(s.allowed_domains||[]).length>0&&e.jsxs(fe,{$tone:"allow",children:[e.jsx(de,{size:11}),e.jsxs("span",{children:["Libera ",s.allowed_domains.join(", ")]})]}),(s.allowed_apps||[]).length>0&&e.jsxs(fe,{$tone:"allow",children:[e.jsx(de,{size:11}),e.jsxs("span",{children:["Libera apps: ",s.allowed_apps.join(", ")]})]})]}),e.jsxs(Wr,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(s.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(s.enforce_hosts_file)?"Arquivo hosts":null,Number(s.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(jr,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:s.synced_machines_count??0})," de"," ",e.jsx("strong",{children:s.affected_machines_count??0})," estações sincronizadas"]})]})]},s.id)})})]})]})]}),l&&e.jsx(Ne,{onClick:()=>!l.busy&&b(null),children:e.jsxs(Pe,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:l.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(D,{type:"button",onClick:()=>!l.busy&&b(null),children:e.jsx(ve,{size:14})})]}),e.jsxs("form",{onSubmit:qe,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[l.error&&e.jsxs(ge,{$type:"error",children:[e.jsx(Ce,{size:15}),e.jsx("span",{children:l.error})]}),e.jsxs(ye,{children:[e.jsxs(O,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:l.name,onChange:s=>b(a=>({...a,name:s.target.value}))})]}),e.jsxs(O,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:l.description,onChange:s=>b(a=>({...a,description:s.target.value}))})]})]}),e.jsxs(ye,{children:[e.jsxs(O,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:l.scope_type,onChange:s=>b(a=>({...a,scope_type:s.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),l.scope_type!=="GLOBAL"&&e.jsxs(O,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:l.scope_type==="UNIT"?"Selecione a unidade":l.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:l.scope_id,onChange:s=>b(a=>({...a,scope_id:s.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),l.scope_type==="UNIT"&&k.map(s=>e.jsxs("option",{value:s.id,children:[v(s.name)," (",s.code,")"]},s.id)),l.scope_type==="SECTOR"&&f.map(s=>e.jsxs("option",{value:s.id,children:[s.unitName," · ",s.name]},s.id)),l.scope_type==="MACHINE"&&m.map(s=>e.jsxs("option",{value:s.id,children:[s.hostname," (",v(s.unit_name||"")," ·"," ",v(s.sector_name||""),")"]},s.id))]})]})]}),e.jsxs(He,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(O,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"},children:[e.jsx("label",{style:{margin:0},children:"Categorias prontas (1 clique)"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx(je,{type:"button","data-select-all-cats":"true",onClick:l.block_categories.length===(S.categories||[]).length&&(S.categories||[]).length>0?Me:re,children:l.block_categories.length===(S.categories||[]).length&&(S.categories||[]).length>0?"Limpar seleção":"Selecionar todas"}),l.block_categories.length>0&&e.jsxs(je,{type:"button","data-preview-selected-cats":"true",onClick:()=>K(s=>s==="__SELECTED__"?null:"__SELECTED__"),children:[e.jsx(le,{size:12}),e.jsx("span",{children:y==="__SELECTED__"?"Ocultar sites":`Ver sites selecionados (${new Set((S.categories||[]).filter(s=>l.block_categories.includes(s.key)).flatMap(s=>s.domains||[])).size})`})]})]})]}),e.jsx(Ge,{children:(S.categories||[]).map(s=>{const a=l.block_categories.includes(s.key),g=y===s.key;return e.jsxs(Ur,{$active:a,$inspected:g,children:[e.jsxs("button",{type:"button",className:"cat-main-btn","data-cat-chip":s.key,title:s.description,onClick:()=>d(s.key),children:[a?e.jsx(de,{size:12}):e.jsx(De,{size:12}),e.jsxs("span",{children:[v(s.label)," (",(s.domains||[]).length,")"]})]}),e.jsx("button",{type:"button",className:"cat-eye-btn","data-inspect-cat":s.key,title:`Ver os ${(s.domains||[]).length} sites dentro de ${v(s.label)}`,"aria-label":`Ver sites de ${v(s.label)}`,onClick:()=>K(N=>N===s.key?null:s.key),children:e.jsx(le,{size:12})})]},s.key)})}),y&&(()=>{const s=y==="__SELECTED__",a=s?null:(S.categories||[]).find(W=>W.key===y),g=s?[...new Set((S.categories||[]).filter(W=>l.block_categories.includes(W.key)).flatMap(W=>W.domains||[]))].sort():(a==null?void 0:a.domains)||[],N=s?`Sites incluídos nas ${l.block_categories.length} categoria(s) selecionadas (${g.length})`:`${v((a==null?void 0:a.label)||"")} — ${g.length} sites incluídos`;return!s&&!a?null:e.jsxs(Xr,{"data-inline-cat-preview":"true",children:[e.jsxs("div",{className:"ip-head",children:[e.jsx("strong",{children:N}),e.jsxs("div",{className:"ip-actions",children:[o&&a&&e.jsxs(je,{type:"button",onClick:()=>ie(a),children:[e.jsx(Be,{size:11}),e.jsx("span",{children:"Editar esta categoria"})]}),e.jsx(je,{type:"button",onClick:()=>K(null),children:"Fechar"})]})]}),e.jsx(Ke,{children:g.map(W=>e.jsx(Ye,{children:W},`prev-${W}`))})]})})()]}),e.jsxs(ye,{children:[e.jsxs(O,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:l.blocked_domains_text,onChange:s=>b(a=>({...a,blocked_domains_text:s.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(O,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:l.allowed_domains_text,onChange:s=>b(a=>({...a,allowed_domains_text:s.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(He,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(O,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(Ge,{children:(S.suggested_apps||[]).map(s=>{const a=Sr.has(s.exe.toLowerCase());return e.jsxs(Vr,{type:"button","data-app-chip":s.exe,$active:a,$tone:"app",onClick:()=>z(s.exe),children:[a?e.jsx(de,{size:12}):e.jsx(ue,{size:12}),e.jsx("span",{children:s.label})]},s.exe)})})]}),e.jsxs(ye,{children:[e.jsxs(O,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:l.blocked_apps_text,onChange:s=>b(a=>({...a,blocked_apps_text:s.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(O,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:l.allowed_apps_text,onChange:s=>b(a=>({...a,allowed_apps_text:s.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(He,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(Ve,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_browser_policies,onChange:s=>b(a=>({...a,enforce_browser_policies:s.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(Ve,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_hosts_file,onChange:s=>b(a=>({...a,enforce_hosts_file:s.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(Ve,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_process_guard,onChange:s=>b(a=>({...a,enforce_process_guard:s.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(D,{type:"button",disabled:l.busy,onClick:()=>b(null),children:"Cancelar"}),e.jsx(ne,{type:"submit","data-policy-save-btn":"true",disabled:l.busy,children:l.busy?"Salvando…":l.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),i&&e.jsx(Ne,{style:{zIndex:980},onClick:()=>!i.busy&&h(null),children:e.jsxs(Pe,{style:{width:"min(620px, 100%)"},"data-category-modal":"true",role:"dialog","aria-modal":"true",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:i.mode==="EDIT"?`Editar categoria — ${v(i.label)}`:"Nova categoria de sites"}),e.jsx(D,{type:"button",onClick:()=>!i.busy&&h(null),children:e.jsx(ve,{size:14})})]}),e.jsxs("form",{onSubmit:Se,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[i.error&&e.jsxs(ge,{$type:"error",children:[e.jsx(Ce,{size:15}),e.jsx("span",{children:i.error})]}),e.jsxs(ye,{children:[e.jsxs(O,{children:[e.jsx("label",{htmlFor:"cat-label",children:"Nome da categoria"}),e.jsx("input",{id:"cat-label",type:"text",required:!0,maxLength:80,placeholder:"Ex.: Compras Online",value:i.label,onChange:s=>h(a=>({...a,label:s.target.value}))})]}),e.jsxs(O,{children:[e.jsx("label",{htmlFor:"cat-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"cat-desc",type:"text",maxLength:255,placeholder:"Ex.: Marketplaces e lojas virtuais",value:i.description,onChange:s=>h(a=>({...a,description:s.target.value}))})]})]}),e.jsxs(O,{children:[e.jsxs("label",{children:["Sites nesta categoria (",i.domains.length,") — clique no × para remover"]}),i.domains.length===0?e.jsx("span",{className:"hint",children:"Nenhum domínio adicionado ainda. Informe os domínios abaixo."}):e.jsx(Ke,{children:i.domains.map(s=>e.jsxs(Ye,{children:[e.jsx("span",{children:s}),e.jsx("button",{type:"button","data-remove-cat-domain":s,"aria-label":`Remover ${s}`,onClick:()=>ke(s),children:"×"})]},`ed-${s}`))})]}),e.jsxs(O,{children:[e.jsx("label",{htmlFor:"cat-add-domains",children:"Adicionar novos sites"}),e.jsx("textarea",{id:"cat-add-domains",placeholder:`mercadolivre.com.br
shopee.com.br, shein.com`,value:i.addInput,onChange:s=>h(a=>({...a,addInput:s.target.value}))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[e.jsx("span",{className:"hint",children:"Um por linha ou vírgula (também entram automaticamente ao salvar)."}),e.jsxs(je,{type:"button","data-cat-add-btn":"true",onClick:Oe,children:[e.jsx(ue,{size:11}),e.jsx("span",{children:"Incluir na lista"})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(D,{type:"button",disabled:i.busy,onClick:()=>h(null),children:"Cancelar"}),e.jsx(ne,{type:"submit","data-category-save-btn":"true",disabled:i.busy,children:i.busy?"Salvando…":"Salvar categoria"})]})]})]})}),Y&&e.jsx(Ne,{onClick:()=>!M&&J(null),children:e.jsxs(Pe,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir categoria personalizada"}),e.jsx(D,{type:"button",onClick:()=>!M&&J(null),children:e.jsx(ve,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a categoria"," ",e.jsx("strong",{children:v(Y.label)}),"? Ela só poderá ser removida se não estiver vinculada a nenhuma política."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(D,{type:"button",disabled:!!M,onClick:()=>J(null),children:"Cancelar"}),e.jsx(ne,{type:"button","data-category-confirm-delete":"true",style:{background:"#C81E1E"},disabled:!!M,onClick:t,children:"Excluir categoria"})]})]})}),U&&e.jsx(Ne,{onClick:()=>!R&&I(null),children:e.jsxs(Pe,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(D,{type:"button",onClick:()=>!R&&I(null),children:e.jsx(ve,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:v(U.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(D,{type:"button",disabled:R,onClick:()=>I(null),children:"Cancelar"}),e.jsx(ne,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:R,onClick:kr,children:R?"Excluindo…":"Excluir política"})]})]})})]})}const Zr=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,es=n.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ze=n.div`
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
`,Qe=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Ue=n.div`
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
`,lr=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,rs=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,_e=n.div`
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
`,Xe=n.label`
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
`,ss=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({theme:r})=>r.colors.borderSubtle};
`,dr=n.button`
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
`,cr=n.button`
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
`,pr=n.button`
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
`,xr=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":r==="info"?"#F8FAFC":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":r==="info"?"#CBD5E1":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":r==="info"?"#334155":"#166534"};
`,os=n.div`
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
`,as=n.ol`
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
`,ts=n.div`
  width: 100%;
  overflow-x: auto;
`,is=n.table`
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
`,ns=n.span`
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
`;function ls(r){if(!r)return"—";const o=new Date(r);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}function ds(r){if(r==null)return"Em andamento";const o=Math.max(0,Number(r));if(o<60)return`${o}s`;const k=Math.floor(o/60),m=o%60;return k<60?m>0?`${k}m ${m}s`:`${k}m`:`${Math.floor(k/60)}h ${k%60}m`}function cs({token:r,currentUser:o,remoteSyncNonce:k=0}){const m=(o==null?void 0:o.role)==="ADMIN_N2",c=(o==null?void 0:o.role)==="ADMIN_N2"||(o==null?void 0:o.role)==="TECH_N1",[E,H]=u.useState(!0),[S,V]=u.useState(!1),[q,L]=u.useState(!1),[Z,P]=u.useState(null),[w,F]=u.useState(!1),[A,Q]=u.useState(!1),[T,j]=u.useState({type:"",text:""}),[p,_]=u.useState({total_machines:0,ready_machines:0,installed_machines:0,pending_machines:0,error_machines:0,active_sessions:0}),[l,b]=u.useState([]),[y,K]=u.useState({is_enabled:!1,server_host:"",relay_host:"",public_key:"",client_download_url:"",client_sha256:"",auto_install_client:!1,rotate_password_after_session:!0}),U=u.useRef(!1),I=u.useRef(0),R=u.useCallback(x=>{U.current=!0,K(x)},[]),G=u.useCallback((x,{forceForm:f=!1}={})=>{if(x){if(f||!U.current){const C=x.config||{};K({is_enabled:!!Number(C.is_enabled),server_host:C.server_host||"",relay_host:C.relay_host||C.server_host||"",public_key:C.public_key||"",client_download_url:C.client_download_url||"",client_sha256:C.client_sha256||"",auto_install_client:!!Number(C.auto_install_client),rotate_password_after_session:C.rotate_password_after_session!==void 0?!!Number(C.rotate_password_after_session):!0}),f&&(U.current=!1)}x.summary&&_(x.summary),Array.isArray(x.recent_sessions)&&b(x.recent_sessions)}},[]),i=u.useCallback(async({forceForm:x=!1}={})=>{if(!r)return;const f=++I.current;H(!0);try{const C=await $.getRemoteConfig(r);if(f!==I.current)return;G(C,{forceForm:x})}catch(C){f===I.current&&j({type:"error",text:C.message})}finally{f===I.current&&H(!1)}},[r,G]);u.useEffect(()=>{i()},[i,k]);async function h(x){if(x.preventDefault(),!m)return;const f=++I.current;V(!0),j({type:"",text:""});try{const C=await $.updateRemoteConfig(r,{is_enabled:y.is_enabled,server_host:y.server_host.trim(),relay_host:(y.relay_host||y.server_host).trim(),public_key:y.public_key.trim(),client_download_url:y.client_download_url.trim(),client_sha256:y.client_sha256.trim(),auto_install_client:y.auto_install_client,rotate_password_after_session:y.rotate_password_after_session,default_access_mode:"UNATTENDED"});f>=I.current&&G(C,{forceForm:!0}),j({type:"ok",text:y.is_enabled?"Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.":"Configuração de Acesso Remoto salva (modo desativado)."})}catch(C){j({type:"error",text:C.message})}finally{V(!1)}}async function Y(){if(c){L(!0),j({type:"",text:""});try{await $.downloadTechnicianSetupScript(r),j({type:"ok",text:"Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique."})}catch(x){j({type:"error",text:x.message})}finally{L(!1)}}}async function J(x){if(!(!c||!x)){P(x);try{await $.endRemoteSession(r,x),await i(),j({type:"ok",text:"Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação."})}catch(f){j({type:"error",text:f.message})}finally{P(null)}}}const M=!!(y.server_host.trim()&&y.public_key.trim()),ee="cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh";return e.jsxs(Zr,{"data-remote-settings-section":"true",children:[e.jsxs(es,{children:[e.jsxs(ze,{$tone:"#1F513B",children:[e.jsx("span",{className:"kpi-label",children:"Estações prontas (1 clique)"}),e.jsxs("span",{className:"kpi-val","data-remote-kpi-ready":"true",children:[p.ready_machines," / ",p.total_machines]}),e.jsx("span",{className:"kpi-sub",children:"RustDesk + cofre AES-256-GCM"})]}),e.jsxs(ze,{children:[e.jsx("span",{className:"kpi-label",children:"RustDesk instalado"}),e.jsx("span",{className:"kpi-val",children:p.installed_machines}),e.jsx("span",{className:"kpi-sub",children:"Detectado pelo agente v2.9.0+"})]}),e.jsxs(ze,{$tone:p.active_sessions>0?"#1D4ED8":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Sessões ativas agora"}),e.jsx("span",{className:"kpi-val",children:p.active_sessions}),e.jsx("span",{className:"kpi-sub",children:"Auditadas em tempo real"})]}),e.jsxs(ze,{$tone:p.error_machines>0?"#B91C1C":"#B45309",children:[e.jsx("span",{className:"kpi-label",children:"Aguardando / Erros"}),e.jsxs("span",{className:"kpi-val",children:[p.pending_machines," / ",p.error_machines]}),e.jsx("span",{className:"kpi-sub",children:"Pendentes de sync · Falhas"})]})]}),T.text&&e.jsx(xr,{$type:T.type,role:"status","data-remote-feedback":T.type,children:T.text}),e.jsxs(Qe,{children:[e.jsxs(Ue,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(_r,{size:16}),e.jsx("span",{children:"Servidor RustDesk Self-Hosted (Prefeitura)"})]}),e.jsx("p",{children:"Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs(cr,{type:"button",onClick:()=>F(x=>!x),children:[e.jsx(Er,{size:13}),e.jsx("span",{children:w?"Ocultar guia da VPS":"Como subir na VPS"})]}),e.jsxs(cr,{type:"button",onClick:()=>i({forceForm:!0}),disabled:E,children:[e.jsx(yr,{size:13}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(lr,{children:[!m&&e.jsx(xr,{$type:"info",children:"Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519."}),w&&e.jsxs(os,{children:[e.jsxs("div",{className:"code-top",children:[e.jsx("span",{children:"Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):"}),e.jsxs(pr,{type:"button",style:{background:"#232c27",color:"#e6efe9",borderColor:"#37473e"},onClick:()=>{var x;(x=navigator.clipboard)==null||x.writeText(ee).catch(()=>{}),Q(!0),setTimeout(()=>Q(!1),1600)},children:[A?e.jsx(de,{size:12}):e.jsx(vr,{size:12}),e.jsx("span",{children:A?"Copiado":"Copiar"})]})]}),e.jsx("pre",{children:ee})]}),e.jsxs("form",{onSubmit:h,style:{display:"flex",flexDirection:"column",gap:14},children:[e.jsxs(Xe,{$checked:y.is_enabled,$disabled:!m,children:[e.jsx("input",{id:"remote-enabled-toggle",type:"checkbox",checked:y.is_enabled,disabled:!m,onChange:x=>R(f=>({...f,is_enabled:x.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Ativar acesso remoto desassistido (1 clique)"}),e.jsx("span",{className:"tg-desc",children:"Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM."})]})]}),e.jsxs(rs,{children:[e.jsxs(_e,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-server-host",children:"Servidor ID (hbbs — IP ou domínio da VPS)"}),e.jsx("input",{id:"remote-server-host",type:"text",placeholder:"31.97.86.253",disabled:!m,value:y.server_host,onChange:x=>R(f=>({...f,server_host:x.target.value}))}),e.jsx("span",{className:"hint",children:"Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://)."})]}),e.jsxs(_e,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-relay-host",children:"Servidor Relay (hbbr — opcional)"}),e.jsx("input",{id:"remote-relay-host",type:"text",placeholder:"Mesmo IP do servidor ID",disabled:!m,value:y.relay_host,onChange:x=>R(f=>({...f,relay_host:x.target.value}))}),e.jsx("span",{className:"hint",children:"Se vazio, usa automaticamente o mesmo endereço do Servidor ID."})]}),e.jsxs(_e,{$full:!0,$mono:!0,children:[e.jsx("label",{htmlFor:"remote-public-key",children:"Chave Pública Ed25519 (id_ed25519.pub)"}),e.jsx("input",{id:"remote-public-key",type:"text",placeholder:"Cole aqui a chave pública exibida por setup_rustdesk_vps.sh",disabled:!m,value:y.public_key,onChange:x=>R(f=>({...f,public_key:x.target.value}))}),e.jsx("span",{className:"hint",children:"Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay."})]}),e.jsxs(_e,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-url",children:"URL do instalador RustDesk .exe (opcional)"}),e.jsx("input",{id:"remote-client-url",type:"url",placeholder:"https://github.com/rustdesk/rustdesk/releases/download/...",disabled:!m,value:y.client_download_url,onChange:x=>R(f=>({...f,client_download_url:x.target.value}))}),e.jsx("span",{className:"hint",children:"Necessário somente se desejar instalação automática nas estações."})]}),e.jsxs(_e,{$mono:!0,children:[e.jsx("label",{htmlFor:"remote-client-sha",children:"SHA-256 do instalador RustDesk (opcional)"}),e.jsx("input",{id:"remote-client-sha",type:"text",placeholder:"64 caracteres hexadecimais (verificação de integridade)",disabled:!m,value:y.client_sha256,onChange:x=>R(f=>({...f,client_sha256:x.target.value}))}),e.jsx("span",{className:"hint",children:"Se preenchido, o agente rejeita o instalador caso o hash divirja."})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:10},children:[e.jsxs(Xe,{$checked:y.rotate_password_after_session,$disabled:!m,children:[e.jsx("input",{id:"remote-rotate-toggle",type:"checkbox",checked:y.rotate_password_after_session,disabled:!m,onChange:x=>R(f=>({...f,rotate_password_after_session:x.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Rotacionar senha após cada sessão"}),e.jsx("span",{className:"tg-desc",children:"Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres."})]})]}),e.jsxs(Xe,{$checked:y.auto_install_client,$disabled:!m,children:[e.jsx("input",{id:"remote-autoinstall-toggle",type:"checkbox",checked:y.auto_install_client,disabled:!m,onChange:x=>R(f=>({...f,auto_install_client:x.target.checked}))}),e.jsxs("span",{className:"tg-copy",children:[e.jsx("span",{className:"tg-title",children:"Instalar RustDesk automaticamente"}),e.jsx("span",{className:"tg-desc",children:"Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install."})]})]})]}),m&&e.jsxs(ss,{children:[e.jsxs("span",{style:{fontSize:"0.73rem",color:"#5B655F",display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(Ie,{size:14}),e.jsx("span",{children:"Todas as senhas individuais são cifradas com AES-256-GCM no backend."})]}),e.jsx(dr,{type:"submit",disabled:S,"data-remote-save-btn":"true",children:S?"Salvando...":"Salvar configuração"})]})]})]})]}),c&&e.jsxs(Qe,{"data-remote-tech-setup-card":"true",children:[e.jsxs(Ue,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Configurar PC do Técnico (1 clique)"}),e.jsx("p",{children:"Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha."})]}),e.jsxs(dr,{type:"button",disabled:!M||q,onClick:Y,"data-remote-download-script-btn":"true",title:M?"Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://":"Configure primeiro o Servidor ID e a Chave Pública acima",children:[e.jsx(wr,{size:14}),e.jsx("span",{children:q?"Baixando...":"Baixar pulso-remote-setup.cmd"})]})]}),e.jsx(lr,{children:e.jsxs(as,{children:[e.jsxs("li",{children:["Tenha o aplicativo ",e.jsx("strong",{children:"RustDesk"})," instalado no seu computador de suporte."]}),e.jsxs("li",{children:["Em PCs que já possuem o agente ",e.jsx("strong",{children:"Pulso RMM v2.9.1+"}),", o protocolo ",e.jsx("code",{children:"pulso-remote://"})," é registrado automaticamente. Em PCs sem o agente, basta baixar e dar ",e.jsx("strong",{children:"2 cliques"})," em ",e.jsx("strong",{children:"pulso-remote-setup.cmd"})," (sem UAC)."]}),e.jsxs("li",{children:["No mapa 3D ou inventário, abra qualquer estação pronta e clique em ",e.jsx("strong",{children:"Acesso Remoto"})," na aba ",e.jsx("strong",{children:"Ações"})," para conectar imediatamente."]})]})})]}),e.jsxs(Qe,{"data-remote-sessions-card":"true",children:[e.jsxs(Ue,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(jr,{size:15}),e.jsx("span",{children:"Histórico de sessões remotas (Auditoria)"})]}),e.jsx("p",{children:"Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD."})]}),e.jsxs("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#5B655F"},children:[l.length," registro(s) recente(s)"]})]}),e.jsx(ts,{children:e.jsxs(is,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Operador TI"}),e.jsx("th",{children:"Motivo / Chamado"}),e.jsx("th",{children:"Início"}),e.jsx("th",{children:"Duração"}),e.jsx("th",{children:"Status"}),c&&e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:l.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:c?7:6,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma sessão remota registrada ainda."})}):l.map(x=>{const f=x.status==="ACTIVE";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:v(x.hostname||"Estação")}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[v(x.unit_name||""),x.sector_name?` · ${v(x.sector_name)}`:""]})]}),e.jsx("td",{children:v(x.user_name||"Operador")}),e.jsx("td",{children:x.reason?v(x.reason):"—"}),e.jsx("td",{className:"mono",children:ls(x.started_at)}),e.jsx("td",{className:"mono",children:ds(x.duration_seconds)}),e.jsx("td",{children:e.jsx(ns,{$bg:f?"rgba(37, 99, 235, 0.12)":"rgba(45, 106, 79, 0.10)",$color:f?"#1D4ED8":"#1F513B",children:f?"Ativa":"Encerrada"})}),c&&e.jsx("td",{children:f?e.jsxs(pr,{type:"button",$danger:!0,disabled:Z===x.session_uuid,onClick:()=>J(x.session_uuid),children:[e.jsx(rr,{size:12}),e.jsx("span",{children:Z===x.session_uuid?"Encerrando...":"Encerrar"})]}):e.jsx("span",{style:{fontSize:"0.72rem",color:"#94A3B8"},children:"—"})})]},x.session_uuid||x.id)})})]})})]})]})}const ur=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,mr=n.div`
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
`,ps=n.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,xs=n.div`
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
`,us=n.div`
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
`,ms=n.div`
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
`,hs=n.button`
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
`,gs=n.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({$err:r})=>r?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.1)"};
  color: ${({$err:r})=>r?"#991B1B":"#166534"};
  border: 1px solid ${({$err:r})=>r?"rgba(200,30,30,0.25)":"rgba(31,122,84,0.25)"};
`,bs=n.table`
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
`,Je={GREEN:0,YELLOW:.01885,RED_1:.04463,RED_2:.07877},fs=[{id:1,label:"Seg"},{id:2,label:"Ter"},{id:3,label:"Qua"},{id:4,label:"Qui"},{id:5,label:"Sex"},{id:6,label:"Sáb"},{id:7,label:"Dom"}];function ys({token:r,currentUser:o,units:k=[]}){const m=(o==null?void 0:o.role)==="ADMIN_N2",[c,E]=u.useState({city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500",tariff_flag:"GREEN",flag_surcharge_brl:"0.00000",work_start_hour:7,work_end_hour:17,work_days:[1,2,3,4,5],include_network_devices:!0,co2_kg_per_kwh:"0.0385"}),[H,S]=u.useState({}),[V,q]=u.useState(!1),[L,Z]=u.useState(null),[P,w]=u.useState(null),F=u.useCallback(async()=>{if(r)try{const p=await $.getEnergySettings(r),_=p.settings||{};E({city_name:_.city_name||"Ipojuca - PE",utility_provider:_.utility_provider||"Neoenergia Pernambuco",kwh_tariff_brl:Number(_.kwh_tariff_brl??1.125).toFixed(5),tariff_flag:_.tariff_flag||"GREEN",flag_surcharge_brl:Number(_.flag_surcharge_brl??0).toFixed(5),work_start_hour:Number(_.work_start_hour??7),work_end_hour:Number(_.work_end_hour??17),work_days:String(_.work_days||"1,2,3,4,5").split(",").map(l=>Number(l.trim())).filter(l=>l>=1&&l<=7),include_network_devices:_.include_network_devices!==!1,co2_kg_per_kwh:Number(_.co2_kg_per_kwh??.0385).toFixed(4)}),S(p.unit_overrides||{})}catch(p){w({err:!0,text:p.message})}},[r]);u.useEffect(()=>{F()},[F]);const A=Number(c.kwh_tariff_brl||0)+(c.tariff_flag==="CUSTOM"?Number(c.flag_surcharge_brl||0):Je[c.tariff_flag]||0),Q=p=>{m&&E(_=>{const b=_.work_days.includes(p)?_.work_days.filter(y=>y!==p):[..._.work_days,p].sort((y,K)=>y-K);return{..._,work_days:b.length>0?b:[1]}})},T=async p=>{if(p.preventDefault(),!!m){q(!0),w(null);try{await $.updateEnergySettings(r,{city_name:c.city_name,utility_provider:c.utility_provider,kwh_tariff_brl:Number(c.kwh_tariff_brl),tariff_flag:c.tariff_flag,flag_surcharge_brl:c.tariff_flag==="CUSTOM"?Number(c.flag_surcharge_brl):Je[c.tariff_flag]||0,work_start_hour:Number(c.work_start_hour),work_end_hour:Number(c.work_end_hour),work_days:c.work_days.join(","),include_network_devices:c.include_network_devices,co2_kg_per_kwh:Number(c.co2_kg_per_kwh)}),w({err:!1,text:"Tarifa municipal e expediente salvos. Os custos do painel foram recalculados."}),await F()}catch(_){w({err:!0,text:_.message})}finally{q(!1)}}},j=async(p,_)=>{if(m){Z(p),w(null);try{const l=H[p]||{};await $.updateUnitEnergySettings(r,p,{...l,is_24h:_}),w({err:!1,text:`Regime de expediente da unidade atualizado (${_?"24 horas":"horário comercial"}).`}),await F()}catch(l){w({err:!0,text:l.message})}finally{Z(null)}}};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},"data-energy-settings":"true",children:[e.jsxs(ur,{children:[e.jsxs(mr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[e.jsx(rr,{size:16})," Tarifa Elétrica & Expediente Padrão"]}),e.jsx("p",{children:"Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente."})]}),e.jsxs("div",{style:{padding:"6px 12px",borderRadius:8,background:"rgba(45,106,79,0.1)",color:"#166534",fontFamily:"monospace",fontWeight:700,fontSize:"0.84rem"},children:["Tarifa efetiva: R$ ",A.toFixed(5)," / kWh"]})]}),e.jsxs(ps,{children:[P&&e.jsx(gs,{$err:P.err,children:P.text}),e.jsxs(us,{children:[e.jsx("strong",{children:"Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):"}),e.jsx("button",{type:"button",disabled:!m,onClick:()=>E(p=>({...p,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"1.12500"})),children:"Com impostos (~R$ 1,125/kWh)"}),e.jsx("button",{type:"button",disabled:!m,onClick:()=>E(p=>({...p,city_name:"Ipojuca - PE",utility_provider:"Neoenergia Pernambuco",kwh_tariff_brl:"0.84400"})),children:"Base ANEEL s/ tributos (R$ 0,844/kWh)"})]}),e.jsxs("form",{onSubmit:T,children:[e.jsxs(xs,{children:[e.jsxs("label",{children:["Cidade / Município",e.jsx("input",{disabled:!m,value:c.city_name,onChange:p=>E({...c,city_name:p.target.value})})]}),e.jsxs("label",{children:["Concessionária",e.jsx("input",{disabled:!m,value:c.utility_provider,onChange:p=>E({...c,utility_provider:p.target.value})})]}),e.jsxs("label",{children:["Tarifa base (R$ / kWh)",e.jsx("input",{"data-energy-input":"tariff",type:"number",step:"0.00001",min:"0.05",max:"10",disabled:!m,value:c.kwh_tariff_brl,onChange:p=>E({...c,kwh_tariff_brl:p.target.value})})]}),e.jsxs("label",{children:["Bandeira tarifária ANEEL",e.jsxs("select",{"data-energy-input":"flag",disabled:!m,value:c.tariff_flag,onChange:p=>{const _=p.target.value;E({...c,tariff_flag:_,flag_surcharge_brl:_==="CUSTOM"?c.flag_surcharge_brl:Number(Je[_]||0).toFixed(5)})},children:[e.jsx("option",{value:"GREEN",children:"Verde (+R$ 0,00000 / kWh)"}),e.jsx("option",{value:"YELLOW",children:"Amarela (+R$ 0,01885 / kWh)"}),e.jsx("option",{value:"RED_1",children:"Vermelha Patamar 1 (+R$ 0,04463 / kWh)"}),e.jsx("option",{value:"RED_2",children:"Vermelha Patamar 2 (+R$ 0,07877 / kWh)"}),e.jsx("option",{value:"CUSTOM",children:"Adicional personalizado"})]})]}),c.tariff_flag==="CUSTOM"&&e.jsxs("label",{children:["Adicional de bandeira (R$ / kWh)",e.jsx("input",{type:"number",step:"0.00001",min:"0",max:"2",disabled:!m,value:c.flag_surcharge_brl,onChange:p=>E({...c,flag_surcharge_brl:p.target.value})})]}),e.jsxs("label",{children:["Início do expediente padrão (hora)",e.jsx("input",{type:"number",min:0,max:23,disabled:!m,value:c.work_start_hour,onChange:p=>E({...c,work_start_hour:Number(p.target.value)})})]}),e.jsxs("label",{children:["Fim do expediente padrão (hora)",e.jsx("input",{type:"number",min:1,max:24,disabled:!m,value:c.work_end_hour,onChange:p=>E({...c,work_end_hour:Number(p.target.value)})})]}),e.jsxs("label",{className:"full",children:["Dias úteis padrão",e.jsx(ms,{children:fs.map(p=>e.jsx("button",{type:"button",disabled:!m,className:c.work_days.includes(p.id)?"active":"",onClick:()=>Q(p.id),children:p.label},p.id))})]}),e.jsxs("label",{children:["Fator de emissão CO₂ (kg / kWh · Brasil SIN)",e.jsx("input",{type:"number",step:"0.0001",min:"0",max:"2",disabled:!m,value:c.co2_kg_per_kwh,onChange:p=>E({...c,co2_kg_per_kwh:p.target.value})})]}),e.jsxs("label",{className:"check-row",style:{alignSelf:"end",paddingBottom:8},children:[e.jsx("input",{type:"checkbox",disabled:!m,checked:c.include_network_devices,onChange:p=>E({...c,include_network_devices:p.target.checked})}),"Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades"]})]}),m&&e.jsx("div",{style:{marginTop:16,display:"flex",justifyContent:"flex-end"},children:e.jsxs(hs,{type:"submit",disabled:V,"data-energy-save-btn":"true",children:[e.jsx(de,{size:14})," ",V?"Salvando...":"Salvar tarifa e expediente"]})})]})]})]}),e.jsxs(ur,{children:[e.jsx(mr,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Regime de Funcionamento por Unidade (24h × Comercial)"}),e.jsxs("p",{children:["Marque UPAs, maternidades ou unidades de plantão como ",e.jsx("strong",{children:"24 horas"})," para que o turno noturno não seja classificado como desperdício fora do expediente."]})]})}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs(bs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{children:"Regime atual"}),e.jsx("th",{style:{textAlign:"right"},children:"Operação 24h"})]})}),e.jsx("tbody",{children:k.map(p=>{const l=!!(H[p.id]||{}).is_24h;return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:v(p.name)}),e.jsx("td",{style:{color:"#64748B"},children:v(p.neighborhood||"Ipojuca")}),e.jsx("td",{children:l?"Plantão 24 horas (7 dias/semana)":`Padrão (${c.work_start_hour}h–${c.work_end_hour}h)`}),e.jsx("td",{style:{textAlign:"right"},children:e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,cursor:m?"pointer":"default"},children:[e.jsx("input",{type:"checkbox","data-unit-24h-toggle":p.id,disabled:!m||L===p.id,checked:l,onChange:b=>j(p.id,b.target.checked)}),e.jsx("span",{style:{fontSize:"0.74rem",fontWeight:600},children:"24h"})]})})]},p.id)})})]})})]})]})}const hr={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"},js=n.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: ${({theme:r})=>r.colors.textPrimary};
`,_s=n.div`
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
`,vs=n.div`
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: 22px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,ws=n.nav`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
`,pe=n.button`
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
`,ks=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,Ae=n.section`
  background: ${({theme:r})=>r.colors.bgSurface};
  border: 1px solid ${({theme:r})=>r.colors.borderSubtle};
  border-radius: ${({theme:r})=>r.radius.lg};
  overflow: hidden;
`,Te=n.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({theme:r})=>r.colors.borderSubtle};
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
    color: ${({theme:r})=>r.colors.textSecondary};
    margin-top: 2px;
  }
`,gr=n.div`
  padding: 20px;
`,Ss=n.div`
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
`,$s=n.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,se=n.div`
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
`,Ze=n.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:r})=>r==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:r})=>r==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:r})=>r==="error"?"#991B1B":"#166534"};
`,Re=n.button`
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
`,Cs=n.button`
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
`,br=n.div`
  width: 100%;
  overflow-x: auto;
`,fr=n.table`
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
`,Fe=n.span`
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
`,xe=n.button`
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
`,Es=n.div`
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
`,Ns=n.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Ps=n.div`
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
`;function zs(r){const o=String(r||"OP").trim().split(/\s+/).filter(Boolean);return o.length===0?"OP":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}function Ts({token:r,currentUser:o,units:k=[],allMachines:m=[],agentInfo:c=null,onDownloadAgent:E,onRevokeMachine:H,initialSection:S=null,policySyncNonce:V=0,remoteSyncNonce:q=0,policyTargetMachine:L=null,onClearPolicyTarget:Z=null}){var ke,Se,$e;const P=(o==null?void 0:o.role)==="ADMIN_N2",[w,F]=u.useState(S||(P?"USERS":"ACCOUNT"));u.useEffect(()=>{S&&F(S)},[S]);const[A,Q]=u.useState({current:"",next:"",confirm:""}),[T,j]=u.useState({current:!1,next:!1,confirm:!1}),[p,_]=u.useState(!1),[l,b]=u.useState({type:"",text:""}),[y,K]=u.useState([]),[U,I]=u.useState(!1),[R,G]=u.useState({type:"",text:""}),[i,h]=u.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[Y,J]=u.useState(""),[M,ee]=u.useState("ALL"),[x,f]=u.useState(null),[C,me]=u.useState(!1),oe=u.useCallback(async()=>{if(!(!r||!P)){I(!0);try{const t=await $.getUsers(r);K(t.users||[])}catch(t){G({type:"error",text:t.message||"Falha ao carregar usuários."})}finally{I(!1)}}},[r,P]);u.useEffect(()=>{P&&oe()},[P,oe]);async function Le(t){if(t.preventDefault(),b({type:"",text:""}),A.next.length<8){b({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if(A.next!==A.confirm){b({type:"error",text:"A confirmação da nova senha não confere."});return}_(!0);try{const d=await $.changePassword(r,{currentPassword:A.current,newPassword:A.next});Q({current:"",next:"",confirm:""}),b({type:"success",text:d.message||"Senha atualizada com sucesso."})}catch(d){b({type:"error",text:d.message||"Não foi possível alterar a senha."})}finally{_(!1)}}function re(){h(t=>({...t,mode:null,target:null,error:"",busy:!1}))}async function Me(t){if(t.preventDefault(),h(d=>({...d,error:""})),i.mode==="CREATE"){if(!i.name.trim()||!i.email.trim()){h(d=>({...d,error:"Nome e e-mail são obrigatórios."}));return}if(i.password.length<8){h(d=>({...d,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}h(d=>({...d,busy:!0}));try{await $.createUser(r,{name:i.name.trim(),email:i.email.trim(),role:i.role,password:i.password}),await oe(),G({type:"success",text:`Conta ${i.email.trim()} criada com sucesso.`}),re()}catch(d){h(z=>({...z,busy:!1,error:d.message}))}return}if(i.mode==="EDIT"&&i.target){h(d=>({...d,busy:!0}));try{await $.updateUser(r,i.target.id,{name:i.name.trim(),role:i.role,is_active:i.isActive?1:0}),await oe(),G({type:"success",text:`Usuário ${i.target.email} atualizado.`}),re()}catch(d){h(z=>({...z,busy:!1,error:d.message}))}return}if(i.mode==="RESET_PW"&&i.target){if(i.password.length<8){h(d=>({...d,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(i.password!==i.confirmPassword){h(d=>({...d,error:"A confirmação da nova senha não confere."}));return}h(d=>({...d,busy:!0}));try{await $.updateUser(r,i.target.id,{password:i.password}),G({type:"success",text:`Senha de ${i.target.email} redefinida com sucesso.`}),re()}catch(d){h(z=>({...z,busy:!1,error:d.message}))}return}if(i.mode==="DELETE"&&i.target){h(d=>({...d,busy:!0}));try{await $.deleteUser(r,i.target.id),await oe(),G({type:"success",text:`Conta ${i.target.email} removida do sistema.`}),re()}catch(d){h(z=>({...z,busy:!1,error:d.message}))}}}const we=u.useMemo(()=>{const t=Y.trim().toLowerCase();return m.filter(d=>{const z=!!Number(d.is_revoked);return!(M==="REVOKED"&&!z||M==="ACTIVE"&&z||t&&![d.hostname,d.ip_address,d.unit_name,d.sector_name,d.agent_version].map(qe=>v(String(qe||"")).toLowerCase()).join(" ").includes(t))})},[m,M,Y]),ie=m.filter(t=>!!Number(t.is_revoked)).length;async function Oe(t){if(H){f(t.id);try{await H(t.id,!Number(t.is_revoked))}finally{f(null)}}}return e.jsxs(js,{children:[e.jsxs(_s,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(vs,{children:[e.jsxs(ws,{"aria-label":"Seções de configurações",children:[e.jsxs(pe,{type:"button",$active:w==="ACCOUNT",onClick:()=>F("ACCOUNT"),children:[e.jsx(ar,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),P&&e.jsxs(e.Fragment,{children:[e.jsxs(pe,{type:"button",$active:w==="USERS",onClick:()=>F("USERS"),children:[e.jsx(Nr,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(pe,{type:"button",$active:w==="AGENTS",onClick:()=>F("AGENTS"),children:[e.jsx(Ie,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(pe,{type:"button","data-settings-nav":"POLICIES",$active:w==="POLICIES",onClick:()=>F("POLICIES"),children:[e.jsx(De,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]}),e.jsxs(pe,{type:"button","data-settings-nav":"REMOTE",$active:w==="REMOTE",onClick:()=>F("REMOTE"),children:[e.jsx(_r,{size:15}),e.jsx("span",{children:"Acesso Remoto"})]}),e.jsxs(pe,{type:"button","data-settings-nav":"ENERGY",$active:w==="ENERGY",onClick:()=>F("ENERGY"),children:[e.jsx(rr,{size:15}),e.jsx("span",{children:"Energia e Tarifa"})]})]}),e.jsxs(ks,{children:[w==="ACCOUNT"&&e.jsxs(Ae,{children:[e.jsx(Te,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(gr,{children:[e.jsxs(Ss,{children:[e.jsx("span",{className:"avatar",children:zs(o==null?void 0:o.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:v((o==null?void 0:o.name)||"Operador")}),e.jsxs("span",{className:"email",children:[o==null?void 0:o.email," · ",hr[o==null?void 0:o.role]||(o==null?void 0:o.role)]})]})]}),e.jsxs($s,{onSubmit:Le,children:[e.jsxs(se,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:T.current?"text":"password",autoComplete:"current-password",required:!0,value:A.current,onChange:t=>Q(d=>({...d,current:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>j(t=>({...t,current:!t.current})),children:T.current?e.jsx(he,{size:15}):e.jsx(le,{size:15})})]})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:T.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:A.next,onChange:t=>Q(d=>({...d,next:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>j(t=>({...t,next:!t.next})),children:T.next?e.jsx(he,{size:15}):e.jsx(le,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:T.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:A.confirm,onChange:t=>Q(d=>({...d,confirm:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>j(t=>({...t,confirm:!t.confirm})),children:T.confirm?e.jsx(he,{size:15}):e.jsx(le,{size:15})})]})]}),l.text&&e.jsx(Ze,{$type:l.type,children:l.text}),e.jsx("div",{children:e.jsx(Re,{type:"submit",disabled:p,children:p?"Salvando...":"Atualizar senha"})})]})]})]}),w==="USERS"&&P&&e.jsxs(Ae,{children:[e.jsxs(Te,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(Re,{type:"button",onClick:()=>{G({type:"",text:""}),h({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(ue,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),R.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(Ze,{$type:R.type,children:R.text})}),e.jsx(br,{children:e.jsxs(fr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:U?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):y.map(t=>{const d=Number(t.id)===Number(o==null?void 0:o.id),z=!!Number(t.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[v(t.name),d&&e.jsx(Fe,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:t.email}),e.jsx("td",{children:e.jsx(Fe,{$bg:t.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":t.role==="TECH_N1"?"rgba(180,83,9,0.10)":"rgba(100,116,139,0.11)",$color:t.role==="ADMIN_N2"?"#2D6A4F":t.role==="TECH_N1"?"#B45309":"#475569",children:hr[t.role]||t.role})}),e.jsx("td",{children:e.jsx(Fe,{$bg:z?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:z?"#2D6A4F":"#64748B",children:z?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(xe,{type:"button",onClick:()=>h({mode:"EDIT",target:t,name:v(t.name),email:t.email,role:t.role,isActive:z,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Be,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(xe,{type:"button",$accent:!0,onClick:()=>h({mode:"RESET_PW",target:t,name:v(t.name),email:t.email,role:t.role,isActive:z,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(ar,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(xe,{type:"button",$danger:!0,disabled:d,title:d?"Você não pode excluir sua própria conta logada":`Excluir conta ${t.email}`,onClick:()=>h({mode:"DELETE",target:t,name:v(t.name),email:t.email,role:t.role,isActive:z,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(er,{size:12})})]})})]},t.id)})})]})})]}),w==="AGENTS"&&P&&e.jsxs(e.Fragment,{children:[e.jsxs(Ae,{children:[e.jsxs(Te,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(Re,{type:"button",onClick:E,children:[e.jsx(wr,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(gr,{children:e.jsxs(Es,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(c==null?void 0:c.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:c!=null&&c.size_bytes?`${(c.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:c!=null&&c.sha256?`${c.sha256.slice(0,20)}...`:"—"}),(c==null?void 0:c.sha256)&&e.jsx(xe,{type:"button",onClick:()=>{var t;(t=navigator.clipboard)==null||t.writeText(c.sha256).catch(()=>{}),me(!0),setTimeout(()=>me(!1),1400)},children:C?e.jsx(de,{size:12}):e.jsx(vr,{size:12})})]})]})]})})]}),e.jsxs(Ae,{children:[e.jsxs(Te,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:ie===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${ie} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(Pr,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:Y,onChange:t=>J(t.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:M,onChange:t=>ee(t.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",m.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",ie,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",m.length-ie,")"]})]})]})]}),e.jsx(br,{children:e.jsxs(fr,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:we.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):we.map(t=>{const d=!!Number(t.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.hostname}),e.jsxs("td",{children:[v(t.unit_name||"—")," ·"," ",v(t.sector_name||"—")]}),e.jsx("td",{className:"mono",children:t.agent_version||"—"}),e.jsx("td",{children:e.jsx(Fe,{$bg:d?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:d?"#C81E1E":"#2D6A4F",children:d?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(xe,{type:"button",$danger:!d,$accent:d,disabled:x===t.id,onClick:()=>Oe(t),children:[d?e.jsx(Ie,{size:12}):e.jsx(De,{size:12}),e.jsx("span",{children:d?"Reativar acesso":"Revogar agente"})]})})]},t.id)})})]})})]})]}),w==="POLICIES"&&e.jsx(Jr,{token:r,isAdmin:P,units:k,allMachines:m,policySyncNonce:V,presetMachine:L,onClearPresetMachine:Z}),w==="REMOTE"&&e.jsx(cs,{token:r,currentUser:o,remoteSyncNonce:q}),w==="ENERGY"&&e.jsx(ys,{token:r,currentUser:o,units:k})]})]}),i.mode&&e.jsx(Ns,{onClick:()=>!i.busy&&re(),children:e.jsxs(Ps,{onClick:t=>t.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[i.mode==="CREATE"&&"Novo operador",i.mode==="EDIT"&&`Editar ${(ke=i.target)==null?void 0:ke.email}`,i.mode==="RESET_PW"&&`Redefinir senha — ${(Se=i.target)==null?void 0:Se.email}`,i.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(xe,{type:"button",onClick:re,"aria-label":"Fechar",children:e.jsx(ve,{size:13})})]}),e.jsxs("form",{onSubmit:Me,style:{display:"flex",flexDirection:"column",gap:13},children:[(i.mode==="CREATE"||i.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:i.name,onChange:t=>h(d=>({...d,name:t.target.value}))})]}),i.mode==="CREATE"&&e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:i.email,onChange:t=>h(d=>({...d,email:t.target.value}))})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:i.role,onChange:t=>h(d=>({...d,role:t.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"})]})]}),i.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:i.isActive,onChange:t=>h(d=>({...d,isActive:t.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),i.mode==="CREATE"&&e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:i.showPassword?"text":"password",required:!0,minLength:8,value:i.password,onChange:t=>h(d=>({...d,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>h(t=>({...t,showPassword:!t.showPassword})),children:i.showPassword?e.jsx(he,{size:15}):e.jsx(le,{size:15})})]})]})]}),i.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:i.showPassword?"text":"password",required:!0,minLength:8,value:i.password,onChange:t=>h(d=>({...d,password:t.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>h(t=>({...t,showPassword:!t.showPassword})),children:i.showPassword?e.jsx(he,{size:15}):e.jsx(le,{size:15})})]})]}),e.jsxs(se,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:i.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:i.confirmPassword,onChange:t=>h(d=>({...d,confirmPassword:t.target.value}))})]})]}),i.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:($e=i.target)==null?void 0:$e.email}),"? Essa operação é registrada na trilha de auditoria."]}),i.error&&e.jsx(Ze,{$type:"error",children:i.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(Cs,{type:"button",disabled:i.busy,onClick:re,children:"Cancelar"}),e.jsx(Re,{type:"submit",$danger:i.mode==="DELETE",disabled:i.busy,children:i.busy?"Processando...":i.mode==="CREATE"?"Criar conta":i.mode==="EDIT"?"Salvar alterações":i.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{Ts as SettingsView};
