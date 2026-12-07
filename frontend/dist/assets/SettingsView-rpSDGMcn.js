import{r as p,V as v,f as u,j as e,C as He,Y as xe,Q as _e,h as fe,l as We,P as qe,Z as De,T as me,K as Z,i as Ve,U as Se,g as d,_ as Ee,$ as Ke,a0 as J,a1 as Q,E as Ue,L as Je,J as Qe}from"./index-BTgTaktJ.js";const Ye={GLOBAL:"Global · Toda a rede",UNIT:"Unidade",SECTOR:"Setor",MACHINE:"Estação"},Ne={GLOBAL:{bg:"rgba(45, 106, 79, 0.12)",color:"#1F513B"},UNIT:{bg:"rgba(37, 99, 235, 0.10)",color:"#1D4ED8"},SECTOR:{bg:"rgba(180, 83, 9, 0.10)",color:"#B45309"},MACHINE:{bg:"rgba(107, 114, 128, 0.12)",color:"#374151"}},Ze=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Xe=d.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,re=d.div`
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
    color: ${({$tone:s,theme:a})=>s||a.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,es=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,ss=d.div`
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
`,os=d.div`
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,rs=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,as=d.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,ts=d.button`
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:s,theme:a})=>s?a.colors.brandPrimary:a.colors.borderSubtle};
  background: ${({$active:s,theme:a})=>s?a.colors.brandPrimarySubtle:a.colors.bgSurface};
  color: ${({$active:s,theme:a})=>s?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:s})=>s.colors.borderStrong};
    color: ${({theme:s})=>s.colors.textPrimary};
  }
`,ae=d.button`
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
`,B=d.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 7px;
  border: 1px solid ${({$danger:s,theme:a})=>s?"rgba(200, 30, 30, 0.28)":a.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({$danger:s,theme:a})=>s?"#C81E1E":a.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:s,theme:a})=>s?"rgba(200, 30, 30, 0.06)":a.colors.bgSurfaceHover};
    color: ${({$danger:s,theme:a})=>s?"#B91C1C":a.colors.textPrimary};
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,te=d.div`
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.78rem;
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({$type:s})=>s==="error"?"rgba(200, 30, 30, 0.08)":s==="success"?"rgba(45, 106, 79, 0.10)":"rgba(15, 23, 42, 0.04)"};
  color: ${({$type:s,theme:a})=>s==="error"?"#B91C1C":s==="success"?"#1F513B":a.colors.textSecondary};
  border: 1px solid
    ${({$type:s,theme:a})=>s==="error"?"rgba(200, 30, 30, 0.22)":s==="success"?"rgba(45, 106, 79, 0.22)":a.colors.borderSubtle};
`,is=d.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ns=d.article`
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 10px;
  padding: 14px 16px;
  background: ${({$paused:s,theme:a})=>s?"#F8F9F7":a.colors.bgSurface};
  opacity: ${({$paused:s})=>s?.78:1};
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ls=d.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ds=d.div`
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
`,Pe=d.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({$bg:s})=>s||"rgba(15, 23, 42, 0.06)"};
  color: ${({$color:s,theme:a})=>s||a.colors.textPrimary};
  white-space: nowrap;
`,je=d.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Y=d.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.71rem;
  font-weight: 600;
  background: ${({$tone:s})=>s==="allow"?"rgba(45, 106, 79, 0.10)":s==="app"?"rgba(180, 83, 9, 0.10)":"rgba(200, 30, 30, 0.08)"};
  color: ${({$tone:s})=>s==="allow"?"#1F513B":s==="app"?"#9A3412":"#991B1B"};
`,ze=d.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,cs=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  font-size: 0.72rem;
  color: ${({theme:s})=>s.colors.textMuted};
`,ps=d.div`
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
`,Ae=d.div`
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(17, 24, 20, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Te=d.div`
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
`,ie=d.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,k=d.div`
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
`,ye=d.div`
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
`,Fe=d.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:s,$tone:a,theme:h})=>s?a==="app"?"#B45309":h.colors.brandPrimary:h.colors.borderSubtle};
  background: ${({$active:s,$tone:a,theme:h})=>s?a==="app"?"rgba(180, 83, 9, 0.12)":h.colors.brandPrimarySubtle:"#FFFFFF"};
  color: ${({$active:s,$tone:a,theme:h})=>s?a==="app"?"#9A3412":h.colors.brandPrimary:h.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;

  &:hover {
    border-color: ${({theme:s})=>s.colors.borderStrong};
  }
`,ve=d.label`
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
`;function Be(s=null){return s?{mode:"CREATE",id:null,name:`Política — ${s.hostname}`,description:"",scope_type:"MACHINE",scope_id:String(s.id),is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}:{mode:"CREATE",id:null,name:"",description:"",scope_type:"GLOBAL",scope_id:"",is_enabled:!0,block_categories:[],blocked_domains_text:"",allowed_domains_text:"",blocked_apps_text:"",allowed_apps_text:"",enforce_browser_policies:!0,enforce_hosts_file:!0,enforce_process_guard:!0,busy:!1,error:""}}function O(s){return String(s||"").split(/[\n,;]+/).map(a=>a.trim()).filter(Boolean)}function xs({token:s,isAdmin:a,units:h=[],allMachines:z=[],policySyncNonce:g=0,presetMachine:H=null,onClearPresetMachine:I=null}){const[E,ue]=p.useState({categories:[],suggested_apps:[],protected_system_apps:[]}),[M,q]=p.useState({summary:{total_policies:0,active_policies:0,total_machines:0,protected_machines:0,synced_machines:0,pending_machines:0,error_machines:0,total_blocked_events:0},policies:[]}),[w,_]=p.useState(!1),[C,$]=p.useState("ALL"),[N,f]=p.useState({type:"",text:""}),[W,V]=p.useState(null),[l,m]=p.useState(null),[S,L]=p.useState(null),[R,X]=p.useState(!1),A=p.useCallback(async()=>{if(s){_(!0);try{const[o,i]=await Promise.all([v.getPolicyCatalog(s),v.getPolicies(s)]);o&&ue(o),i&&q(i)}catch(o){f({type:"error",text:o.message||"Falha ao carregar políticas de bloqueio."})}finally{_(!1)}}},[s]);p.useEffect(()=>{A()},[A,g]),p.useEffect(()=>{H&&a&&(m(Be(H)),I&&I())},[H,a,I]);const K=p.useMemo(()=>{const o=[];for(const i of h||[])for(const c of i.sectors||[])o.push({id:c.id,name:u(c.name),unitName:u(i.name),floorLevel:Number(c.floor_level||1)});return o},[h]),T=p.useMemo(()=>{const o=new Map;for(const i of E.categories||[])o.set(i.key,i.label);return o},[E.categories]),t=p.useMemo(()=>{const o=M.policies||[];return C==="ALL"?o:o.filter(i=>i.scope_type===C)},[M.policies,C]);function x(){f({type:"",text:""}),m(Be())}function U(o){f({type:"",text:""}),m({mode:"EDIT",id:o.id,name:o.name||"",description:o.description||"",scope_type:o.scope_type||"GLOBAL",scope_id:o.scope_id?String(o.scope_id):"",is_enabled:Number(o.is_enabled)===1,block_categories:Array.isArray(o.block_categories)?[...o.block_categories]:[],blocked_domains_text:(o.blocked_domains||[]).join(`
`),allowed_domains_text:(o.allowed_domains||[]).join(`
`),blocked_apps_text:(o.blocked_apps||[]).join(`
`),allowed_apps_text:(o.allowed_apps||[]).join(`
`),enforce_browser_policies:Number(o.enforce_browser_policies??1)===1,enforce_hosts_file:Number(o.enforce_hosts_file??1)===1,enforce_process_guard:Number(o.enforce_process_guard??1)===1,busy:!1,error:""})}function he(o){m(i=>{if(!i)return i;const c=i.block_categories.includes(o);return{...i,block_categories:c?i.block_categories.filter(y=>y!==o):[...i.block_categories,o]}})}function D(o){m(i=>{if(!i)return i;const c=O(i.blocked_apps_text).map(F=>F.toLowerCase()),y=o.toLowerCase(),oe=c.includes(y)?c.filter(F=>F!==y):[...c,y];return{...i,blocked_apps_text:oe.join(`
`)}})}async function ge(o){if(a){V(o.id),f({type:"",text:""});try{const i=Number(o.is_enabled)!==1,c=await v.updatePolicy(s,o.id,{is_enabled:i});c!=null&&c.overview&&q(c.overview),f({type:"success",text:i?`Política "${o.name}" ativada. Os agentes sincronizam automaticamente no próximo polling.`:`Política "${o.name}" pausada. Os bloqueios exclusivos desta regra serão revertidos nos PCs.`})}catch(i){f({type:"error",text:i.message||"Falha ao alternar status da política."})}finally{V(null)}}}async function be(o){if(o.preventDefault(),!l||!a)return;m(c=>({...c,busy:!0,error:""}));const i={name:l.name.trim(),description:l.description.trim()||null,scope_type:l.scope_type,scope_id:l.scope_type==="GLOBAL"?null:Number(l.scope_id||0),is_enabled:l.is_enabled,block_categories:l.block_categories,blocked_domains:O(l.blocked_domains_text),allowed_domains:O(l.allowed_domains_text),blocked_apps:O(l.blocked_apps_text),allowed_apps:O(l.allowed_apps_text),enforce_browser_policies:l.enforce_browser_policies,enforce_hosts_file:l.enforce_hosts_file,enforce_process_guard:l.enforce_process_guard};try{const c=l.mode==="EDIT"&&l.id?await v.updatePolicy(s,l.id,i):await v.createPolicy(s,i);c!=null&&c.overview?q(c.overview):await A(),f({type:"success",text:l.mode==="EDIT"?`Política "${i.name}" atualizada e enfileirada para sincronização.`:`Política "${i.name}" criada. Os agentes Windows aplicarão automaticamente.`}),m(null)}catch(c){m(y=>({...y,busy:!1,error:c.message||"Erro ao salvar política."}))}}async function ee(){if(!(!S||!a)){X(!0);try{const o=await v.deletePolicy(s,S.id);o!=null&&o.overview?q(o.overview):await A(),f({type:"success",text:`Política "${S.name}" removida. Os PCs afetados desfarão automaticamente os bloqueios dessa regra.`}),L(null)}catch(o){f({type:"error",text:o.message||"Erro ao excluir política."})}finally{X(!1)}}}const j=M.summary||{},se=p.useMemo(()=>new Set(O(l==null?void 0:l.blocked_apps_text).map(o=>o.toLowerCase())),[l==null?void 0:l.blocked_apps_text]);return e.jsxs(Ze,{"data-policies-section":"true",children:[e.jsxs(Xe,{children:[e.jsxs(re,{children:[e.jsx("span",{className:"kpi-label",children:"Políticas ativas"}),e.jsx("span",{className:"kpi-val",children:j.active_policies??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",j.total_policies??0," cadastradas"]})]}),e.jsxs(re,{$tone:"#2D6A4F",children:[e.jsx("span",{className:"kpi-label",children:"Estações sincronizadas"}),e.jsx("span",{className:"kpi-val",children:j.synced_machines??0}),e.jsxs("span",{className:"kpi-sub",children:["de ",j.protected_machines??0," com regras ativas"]})]}),e.jsxs(re,{$tone:(j.pending_machines??0)>0?"#B45309":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Aguardando agente"}),e.jsx("span",{className:"kpi-val",children:j.pending_machines??0}),e.jsx("span",{className:"kpi-sub",children:"aplicam no próximo contato"})]}),e.jsxs(re,{$tone:(j.total_blocked_events??0)>0?"#B91C1C":void 0,children:[e.jsx("span",{className:"kpi-label",children:"Tentativas bloqueadas"}),e.jsx("span",{className:"kpi-val",children:j.total_blocked_events??0}),e.jsx("span",{className:"kpi-sub",children:"apps encerrados pelo agente"})]})]}),e.jsxs(es,{children:[e.jsxs(ss,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Bloqueio de sites e programas"}),e.jsx("p",{children:"Regras hierárquicas (Global → Unidade → Setor → Estação) aplicadas nativamente pelo PulsoRMMService (Chrome, Edge, Firefox, hosts e guarda de processos)."})]}),e.jsxs(ze,{children:[e.jsxs(B,{type:"button",onClick:A,disabled:w,children:[e.jsx(He,{size:13}),e.jsx("span",{children:"Atualizar"})]}),a&&e.jsxs(ae,{type:"button","data-new-policy-btn":"true",onClick:x,children:[e.jsx(xe,{size:14}),e.jsx("span",{children:"Nova política"})]})]})]}),e.jsxs(os,{children:[!a&&e.jsxs(te,{$type:"info","data-policies-readonly":"true",children:[e.jsx(_e,{size:15}),e.jsxs("span",{children:["Visualização somente leitura. Apenas contas ",e.jsx("strong",{children:"Admin N2"})," podem criar, editar ou remover políticas de bloqueio."]})]}),(j.error_machines??0)>0&&e.jsxs(te,{$type:"error",children:[e.jsx(fe,{size:15}),e.jsxs("span",{children:[e.jsxs("strong",{children:[j.error_machines," ",j.error_machines===1?"estação reportou erro":"estações reportaram erro"]})," ","ao aplicar bloqueios (geralmente agente em modo usuário legado sem o serviço"," ",e.jsx("code",{children:"PulsoRMMService"}),"). Abra a estação no Mapa → aba ",e.jsx("strong",{children:"Ações"})," ","para ver o detalhe e execute ",e.jsx("code",{children:"IpojucaRMM-Setup.exe"})," como Administrador."]})]}),N.text&&e.jsxs(te,{$type:N.type,children:[N.type==="error"?e.jsx(fe,{size:15}):e.jsx(We,{size:15}),e.jsx("span",{children:N.text})]}),e.jsx(rs,{children:e.jsx(as,{children:[{key:"ALL",label:`Todas (${(M.policies||[]).length})`},{key:"GLOBAL",label:"Global"},{key:"UNIT",label:"Unidade"},{key:"SECTOR",label:"Setor"},{key:"MACHINE",label:"Estação"}].map(o=>e.jsx(ts,{type:"button",$active:C===o.key,onClick:()=>$(o.key),children:o.label},o.key))})}),t.length===0?e.jsxs(ps,{children:[e.jsx("h3",{children:"Nenhuma política de bloqueio configurada neste filtro"}),e.jsx("p",{children:"Crie uma política global ou específica por unidade/setor para bloquear redes sociais, casas de apostas, streaming ou executáveis indesejados — com exceções liberadas onde a equipe precisar."}),a&&e.jsxs(ae,{type:"button",onClick:x,children:[e.jsx(xe,{size:14}),e.jsx("span",{children:"Criar primeira política"})]})]}):e.jsx(is,{children:t.map(o=>{const i=Number(o.is_enabled)===1,c=Ne[o.scope_type]||Ne.GLOBAL;return e.jsxs(ns,{$paused:!i,"data-policy-card":o.id,children:[e.jsxs(ls,{children:[e.jsxs(ds,{children:[e.jsxs("div",{className:"p-title-row",children:[e.jsx("h3",{children:u(o.name)}),e.jsx(Pe,{$bg:c.bg,$color:c.color,children:Ye[o.scope_type]||o.scope_type}),e.jsx(Pe,{$bg:i?"rgba(45, 106, 79, 0.12)":"rgba(107, 114, 128, 0.14)",$color:i?"#1F513B":"#4B5563",children:i?"Ativa":"Pausada"})]}),e.jsxs("span",{className:"p-target",children:["Alvo: ",e.jsx("strong",{children:u(o.scope_label)}),o.scope_sublabel?` · ${u(o.scope_sublabel)}`:""]}),o.description&&e.jsx("span",{className:"p-desc",children:u(o.description)})]}),a&&e.jsxs(ze,{children:[e.jsx(B,{type:"button","data-policy-toggle":o.id,disabled:W===o.id,onClick:()=>ge(o),children:e.jsx("span",{children:i?"Pausar":"Ativar"})}),e.jsxs(B,{type:"button","data-policy-edit":o.id,onClick:()=>U(o),children:[e.jsx(qe,{size:13}),e.jsx("span",{children:"Editar"})]}),e.jsxs(B,{type:"button",$danger:!0,"data-policy-delete":o.id,onClick:()=>L(o),children:[e.jsx(De,{size:13}),e.jsx("span",{children:"Excluir"})]})]})]}),e.jsxs(je,{children:[(o.block_categories||[]).map(y=>e.jsxs(Y,{children:[e.jsx(me,{size:11}),e.jsx("span",{children:T.get(y)||y})]},`cat-${y}`)),(o.blocked_domains||[]).length>0&&e.jsx(Y,{children:e.jsxs("span",{children:["+",o.blocked_domains.length," ",o.blocked_domains.length===1?"site personalizado":"sites personalizados"]})}),(o.blocked_apps||[]).length>0&&e.jsx(Y,{$tone:"app",children:e.jsxs("span",{children:[o.blocked_apps.length," ",o.blocked_apps.length===1?"programa bloqueado":"programas bloqueados"," (",o.blocked_apps.slice(0,3).join(", "),o.blocked_apps.length>3?"…":"",")"]})}),(o.allowed_domains||[]).length>0&&e.jsxs(Y,{$tone:"allow",children:[e.jsx(Z,{size:11}),e.jsxs("span",{children:["Libera ",o.allowed_domains.join(", ")]})]}),(o.allowed_apps||[]).length>0&&e.jsxs(Y,{$tone:"allow",children:[e.jsx(Z,{size:11}),e.jsxs("span",{children:["Libera apps: ",o.allowed_apps.join(", ")]})]})]}),e.jsxs(cs,{children:[e.jsxs("span",{children:["Camadas:"," ",[Number(o.enforce_browser_policies)?"Navegadores (HKLM)":null,Number(o.enforce_hosts_file)?"Arquivo hosts":null,Number(o.enforce_process_guard)?"Guarda de processos":null].filter(Boolean).join(" · ")||"Apenas exceção"]}),e.jsxs("span",{children:[e.jsx(Ve,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),"Conformidade: ",e.jsx("strong",{children:o.synced_machines_count??0})," de"," ",e.jsx("strong",{children:o.affected_machines_count??0})," estações sincronizadas"]})]})]},o.id)})})]})]}),l&&e.jsx(Ae,{onClick:()=>!l.busy&&m(null),children:e.jsxs(Te,{"data-policy-modal":"true",role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:l.mode==="EDIT"?"Editar política de bloqueio":"Nova política de bloqueio"}),e.jsx(B,{type:"button",onClick:()=>!l.busy&&m(null),children:e.jsx(Se,{size:14})})]}),e.jsxs("form",{onSubmit:be,style:{display:"flex",flexDirection:"column",minHeight:0,flex:1},children:[e.jsxs("div",{className:"m-body",children:[l.error&&e.jsxs(te,{$type:"error",children:[e.jsx(fe,{size:15}),e.jsx("span",{children:l.error})]}),e.jsxs(ie,{children:[e.jsxs(k,{children:[e.jsx("label",{htmlFor:"pol-name",children:"Nome da política"}),e.jsx("input",{id:"pol-name",type:"text",required:!0,maxLength:120,placeholder:"Ex.: Padrão Rede — Redes Sociais e Jogos",value:l.name,onChange:o=>m(i=>({...i,name:o.target.value}))})]}),e.jsxs(k,{children:[e.jsx("label",{htmlFor:"pol-desc",children:"Descrição (opcional)"}),e.jsx("input",{id:"pol-desc",type:"text",maxLength:255,placeholder:"Motivo operacional ou setor abrangido",value:l.description,onChange:o=>m(i=>({...i,description:o.target.value}))})]})]}),e.jsxs(ie,{children:[e.jsxs(k,{children:[e.jsx("label",{htmlFor:"pol-scope-type",children:"Escopo de aplicação"}),e.jsxs("select",{id:"pol-scope-type",value:l.scope_type,onChange:o=>m(i=>({...i,scope_type:o.target.value,scope_id:""})),children:[e.jsx("option",{value:"GLOBAL",children:"Global — Todos os computadores da rede"}),e.jsx("option",{value:"UNIT",children:"Unidade específica"}),e.jsx("option",{value:"SECTOR",children:"Setor / Sala específica"}),e.jsx("option",{value:"MACHINE",children:"Computador específico"})]})]}),l.scope_type!=="GLOBAL"&&e.jsxs(k,{children:[e.jsx("label",{htmlFor:"pol-scope-id",children:l.scope_type==="UNIT"?"Selecione a unidade":l.scope_type==="SECTOR"?"Selecione o setor":"Selecione o computador"}),e.jsxs("select",{id:"pol-scope-id",required:!0,value:l.scope_id,onChange:o=>m(i=>({...i,scope_id:o.target.value})),children:[e.jsx("option",{value:"",children:"Escolha…"}),l.scope_type==="UNIT"&&h.map(o=>e.jsxs("option",{value:o.id,children:[u(o.name)," (",o.code,")"]},o.id)),l.scope_type==="SECTOR"&&K.map(o=>e.jsxs("option",{value:o.id,children:[o.unitName," · ",o.name]},o.id)),l.scope_type==="MACHINE"&&z.map(o=>e.jsxs("option",{value:o.id,children:[o.hostname," (",u(o.unit_name||"")," ·"," ",u(o.sector_name||""),")"]},o.id))]})]})]}),e.jsxs(ye,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de sites (Web)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#5B655F",fontWeight:500},children:"Exceções em escopo menor sempre vencem bloqueios globais"})]}),e.jsxs(k,{children:[e.jsx("label",{children:"Categorias prontas (1 clique)"}),e.jsx(je,{children:(E.categories||[]).map(o=>{const i=l.block_categories.includes(o.key);return e.jsxs(Fe,{type:"button","data-cat-chip":o.key,$active:i,title:o.description,onClick:()=>he(o.key),children:[i?e.jsx(Z,{size:12}):e.jsx(me,{size:12}),e.jsxs("span",{children:[o.label," (",o.domains.length,")"]})]},o.key)})})]}),e.jsxs(ie,{children:[e.jsxs(k,{children:[e.jsx("label",{htmlFor:"pol-blocked-domains",children:"Domínios bloqueados personalizados"}),e.jsx("textarea",{id:"pol-blocked-domains",placeholder:`tiktok.com
bet365.com`,value:l.blocked_domains_text,onChange:o=>m(i=>({...i,blocked_domains_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Um por linha ou separados por vírgula."})]}),e.jsxs(k,{children:[e.jsx("label",{htmlFor:"pol-allowed-domains",children:"Exceções liberadas (Allowlist)"}),e.jsx("textarea",{id:"pol-allowed-domains",placeholder:`youtube.com
web.whatsapp.com`,value:l.allowed_domains_text,onChange:o=>m(i=>({...i,allowed_domains_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Libera estes domínios mesmo se bloqueados em política global/unidade."})]})]})]}),e.jsxs(ye,{children:[e.jsxs("div",{className:"sec-title",children:[e.jsx("span",{children:"Bloqueio de programas (Windows .exe)"}),e.jsx("span",{style:{fontSize:"0.7rem",color:"#1F513B",fontWeight:600},children:"Processos críticos do Windows e Pulso RMM são sempre protegidos"})]}),e.jsxs(k,{children:[e.jsx("label",{children:"Atalhos rápidos de aplicativos"}),e.jsx(je,{children:(E.suggested_apps||[]).map(o=>{const i=se.has(o.exe.toLowerCase());return e.jsxs(Fe,{type:"button","data-app-chip":o.exe,$active:i,$tone:"app",onClick:()=>D(o.exe),children:[i?e.jsx(Z,{size:12}):e.jsx(xe,{size:12}),e.jsx("span",{children:o.label})]},o.exe)})})]}),e.jsxs(ie,{children:[e.jsxs(k,{children:[e.jsx("label",{htmlFor:"pol-blocked-apps",children:"Executáveis bloqueados"}),e.jsx("textarea",{id:"pol-blocked-apps",placeholder:`steam.exe
discord.exe`,value:l.blocked_apps_text,onChange:o=>m(i=>({...i,blocked_apps_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"O agente verifica o nome do processo e o OriginalFilename (anti-renomeação)."})]}),e.jsxs(k,{children:[e.jsx("label",{htmlFor:"pol-allowed-apps",children:"Exceções de programas liberados"}),e.jsx("textarea",{id:"pol-allowed-apps",placeholder:"whatsapp.exe",value:l.allowed_apps_text,onChange:o=>m(i=>({...i,allowed_apps_text:o.target.value}))}),e.jsx("span",{className:"hint",children:"Libera o programa neste escopo específico."})]})]})]}),e.jsxs(ye,{children:[e.jsx("div",{className:"sec-title",children:e.jsx("span",{children:"Camadas de aplicação no agente Windows (v2.8.0+)"})}),e.jsxs(ve,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_browser_policies,onChange:o=>m(i=>({...i,enforce_browser_policies:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Políticas nativas de Chrome, Edge e Firefox (HKLM)"}),e.jsx("span",{className:"sub",children:"Bloqueia mesmo com DNS-over-HTTPS ativado e impede desativação sem admin."})]})]}),e.jsxs(ve,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_hosts_file,onChange:o=>m(i=>({...i,enforce_hosts_file:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloco gerenciado no arquivo hosts do Windows"}),e.jsx("span",{className:"sub",children:"Cobre aplicativos fora do navegador preservando entradas manuais existentes."})]})]}),e.jsxs(ve,{children:[e.jsx("input",{type:"checkbox",checked:l.enforce_process_guard,onChange:o=>m(i=>({...i,enforce_process_guard:o.target.checked}))}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bloqueio ativo de processos + aviso transparente na bandeja"}),e.jsx("span",{className:"sub",children:"Encerra aplicativos bloqueados automaticamente e notifica o usuário (LGPD)."})]})]})]})]}),e.jsxs("div",{className:"m-foot",children:[e.jsx(B,{type:"button",disabled:l.busy,onClick:()=>m(null),children:"Cancelar"}),e.jsx(ae,{type:"submit","data-policy-save-btn":"true",disabled:l.busy,children:l.busy?"Salvando…":l.mode==="EDIT"?"Salvar alterações":"Criar e aplicar"})]})]})]})}),S&&e.jsx(Ae,{onClick:()=>!R&&L(null),children:e.jsxs(Te,{style:{width:"min(440px, 100%)"},role:"dialog","aria-modal":"true",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"m-head",children:[e.jsx("h3",{children:"Excluir política de bloqueio"}),e.jsx(B,{type:"button",onClick:()=>!R&&L(null),children:e.jsx(Se,{size:14})})]}),e.jsx("div",{className:"m-body",children:e.jsxs("p",{style:{fontSize:"0.82rem",lineHeight:1.5},children:["Deseja excluir a política ",e.jsx("strong",{children:u(S.name)}),"? Os computadores Windows afetados removerão automaticamente os bloqueios exclusivos desta regra no próximo polling."]})}),e.jsxs("div",{className:"m-foot",children:[e.jsx(B,{type:"button",disabled:R,onClick:()=>L(null),children:"Cancelar"}),e.jsx(ae,{type:"button","data-policy-confirm-delete":"true",style:{background:"#C81E1E"},disabled:R,onClick:ee,children:R?"Excluindo…":"Excluir política"})]})]})})]})}const Le={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"},ms=d.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: ${({theme:s})=>s.colors.textPrimary};
`,us=d.div`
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
`,hs=d.div`
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: 22px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,gs=d.nav`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
`,ne=d.button`
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 9px 11px;
  border-radius: 7px;
  border: none;
  background: ${({$active:s,theme:a})=>s?a.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:s,theme:a})=>s?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.8rem;
  font-weight: ${({$active:s})=>s?700:500};
  text-align: left;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${({$active:s,theme:a})=>s?"rgba(45, 106, 79, 0.14)":a.colors.bgSurfaceHover};
    color: ${({$active:s,theme:a})=>s?a.colors.brandPrimary:a.colors.textPrimary};
  }
`,bs=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`,le=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,de=d.div`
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
`,Re=d.div`
  padding: 20px;
`,fs=d.div`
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
`,js=d.form`
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,P=d.div`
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
`,we=d.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({$type:s})=>s==="error"?"#FEF2F2":"#F0FDF4"};
  border: 1px solid ${({$type:s})=>s==="error"?"#FECACA":"#BBF7D0"};
  color: ${({$type:s})=>s==="error"?"#991B1B":"#166534"};
`,ce=d.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 7px;
  border: none;
  background: ${({$danger:s,theme:a})=>s?a.colors.status.CRITICAL:a.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$danger:s,theme:a})=>s?"#A61717":a.colors.brandPrimaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,ys=d.button`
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
`,Ie=d.div`
  width: 100%;
  overflow-x: auto;
`,Me=d.table`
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
`,pe=d.span`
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
`,G=d.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({$danger:s,$accent:a,theme:h})=>s?h.colors.status.CRITICAL:a?h.colors.brandPrimary:h.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:s,theme:a})=>s?"rgba(200, 30, 30, 0.08)":a.colors.bgSurfaceHover};
    border-color: ${({$danger:s,theme:a})=>s?"rgba(200, 30, 30, 0.35)":a.colors.borderStrong};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,vs=d.div`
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
`,ws=d.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,_s=d.div`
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
`;function Ss(s){const a=String(s||"OP").trim().split(/\s+/).filter(Boolean);return a.length===0?"OP":a.length===1?a[0].slice(0,2).toUpperCase():`${a[0][0]}${a[a.length-1][0]}`.toUpperCase()}function ks({token:s,currentUser:a,units:h=[],allMachines:z=[],agentInfo:g=null,onDownloadAgent:H,onRevokeMachine:I,initialSection:E=null,policySyncNonce:ue=0,policyTargetMachine:M=null,onClearPolicyTarget:q=null}){var Ce,$e,ke;const w=(a==null?void 0:a.role)==="ADMIN_N2",[_,C]=p.useState(E||(w?"USERS":"ACCOUNT"));p.useEffect(()=>{E&&C(E)},[E]);const[$,N]=p.useState({current:"",next:"",confirm:""}),[f,W]=p.useState({current:!1,next:!1,confirm:!1}),[V,l]=p.useState(!1),[m,S]=p.useState({type:"",text:""}),[L,R]=p.useState([]),[X,A]=p.useState(!1),[K,T]=p.useState({type:"",text:""}),[t,x]=p.useState({mode:null,target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),[U,he]=p.useState(""),[D,ge]=p.useState("ALL"),[be,ee]=p.useState(null),[j,se]=p.useState(!1),o=p.useCallback(async()=>{if(!(!s||!w)){A(!0);try{const r=await v.getUsers(s);R(r.users||[])}catch(r){T({type:"error",text:r.message||"Falha ao carregar usuários."})}finally{A(!1)}}},[s,w]);p.useEffect(()=>{w&&o()},[w,o]);async function i(r){if(r.preventDefault(),S({type:"",text:""}),$.next.length<8){S({type:"error",text:"A nova senha deve ter no mínimo 8 caracteres."});return}if($.next!==$.confirm){S({type:"error",text:"A confirmação da nova senha não confere."});return}l(!0);try{const n=await v.changePassword(s,{currentPassword:$.current,newPassword:$.next});N({current:"",next:"",confirm:""}),S({type:"success",text:n.message||"Senha atualizada com sucesso."})}catch(n){S({type:"error",text:n.message||"Não foi possível alterar a senha."})}finally{l(!1)}}function c(){x(r=>({...r,mode:null,target:null,error:"",busy:!1}))}async function y(r){if(r.preventDefault(),x(n=>({...n,error:""})),t.mode==="CREATE"){if(!t.name.trim()||!t.email.trim()){x(n=>({...n,error:"Nome e e-mail são obrigatórios."}));return}if(t.password.length<8){x(n=>({...n,error:"A senha inicial deve ter no mínimo 8 caracteres."}));return}x(n=>({...n,busy:!0}));try{await v.createUser(s,{name:t.name.trim(),email:t.email.trim(),role:t.role,password:t.password}),await o(),T({type:"success",text:`Conta ${t.email.trim()} criada com sucesso.`}),c()}catch(n){x(b=>({...b,busy:!1,error:n.message}))}return}if(t.mode==="EDIT"&&t.target){x(n=>({...n,busy:!0}));try{await v.updateUser(s,t.target.id,{name:t.name.trim(),role:t.role,is_active:t.isActive?1:0}),await o(),T({type:"success",text:`Usuário ${t.target.email} atualizado.`}),c()}catch(n){x(b=>({...b,busy:!1,error:n.message}))}return}if(t.mode==="RESET_PW"&&t.target){if(t.password.length<8){x(n=>({...n,error:"A nova senha deve ter no mínimo 8 caracteres."}));return}if(t.password!==t.confirmPassword){x(n=>({...n,error:"A confirmação da nova senha não confere."}));return}x(n=>({...n,busy:!0}));try{await v.updateUser(s,t.target.id,{password:t.password}),T({type:"success",text:`Senha de ${t.target.email} redefinida com sucesso.`}),c()}catch(n){x(b=>({...b,busy:!1,error:n.message}))}return}if(t.mode==="DELETE"&&t.target){x(n=>({...n,busy:!0}));try{await v.deleteUser(s,t.target.id),await o(),T({type:"success",text:`Conta ${t.target.email} removida do sistema.`}),c()}catch(n){x(b=>({...b,busy:!1,error:n.message}))}}}const oe=p.useMemo(()=>{const r=U.trim().toLowerCase();return z.filter(n=>{const b=!!Number(n.is_revoked);return!(D==="REVOKED"&&!b||D==="ACTIVE"&&b||r&&![n.hostname,n.ip_address,n.unit_name,n.sector_name,n.agent_version].map(Ge=>u(String(Ge||"")).toLowerCase()).join(" ").includes(r))})},[z,D,U]),F=z.filter(r=>!!Number(r.is_revoked)).length;async function Oe(r){if(I){ee(r.id);try{await I(r.id,!Number(r.is_revoked))}finally{ee(null)}}}return e.jsxs(ms,{children:[e.jsxs(us,{children:[e.jsx("h1",{children:"Configurações e acesso"}),e.jsx("p",{children:"Gerencie sua senha, contas da equipe de TI e credenciais dos agentes Windows instalados."})]}),e.jsxs(hs,{children:[e.jsxs(gs,{"aria-label":"Seções de configurações",children:[e.jsxs(ne,{type:"button",$active:_==="ACCOUNT",onClick:()=>C("ACCOUNT"),children:[e.jsx(Ee,{size:15}),e.jsx("span",{children:"Minha conta e senha"})]}),w&&e.jsxs(e.Fragment,{children:[e.jsxs(ne,{type:"button",$active:_==="USERS",onClick:()=>C("USERS"),children:[e.jsx(Ke,{size:15}),e.jsx("span",{children:"Usuários e permissões"})]}),e.jsxs(ne,{type:"button",$active:_==="AGENTS",onClick:()=>C("AGENTS"),children:[e.jsx(_e,{size:15}),e.jsx("span",{children:"Agentes e segurança"})]})]}),e.jsxs(ne,{type:"button","data-settings-nav":"POLICIES",$active:_==="POLICIES",onClick:()=>C("POLICIES"),children:[e.jsx(me,{size:15}),e.jsx("span",{children:"Bloqueios (Sites e Apps)"})]})]}),e.jsxs(bs,{children:[_==="ACCOUNT"&&e.jsxs(le,{children:[e.jsx(de,{children:e.jsxs("div",{children:[e.jsx("h2",{children:"Minha conta e senha"}),e.jsx("p",{children:"Altere sua senha de acesso ao painel Pulso RMM com criptografia scrypt."})]})}),e.jsxs(Re,{children:[e.jsxs(fs,{children:[e.jsx("span",{className:"avatar",children:Ss(a==null?void 0:a.name)}),e.jsxs("div",{className:"meta",children:[e.jsx("span",{className:"name",children:u((a==null?void 0:a.name)||"Operador")}),e.jsxs("span",{className:"email",children:[a==null?void 0:a.email," · ",Le[a==null?void 0:a.role]||(a==null?void 0:a.role)]})]})]}),e.jsxs(js,{onSubmit:i,children:[e.jsxs(P,{children:[e.jsx("label",{htmlFor:"pw-current",children:"Senha atual"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-current",type:f.current?"text":"password",autoComplete:"current-password",required:!0,value:$.current,onChange:r=>N(n=>({...n,current:r.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar senha atual",onClick:()=>W(r=>({...r,current:!r.current})),children:f.current?e.jsx(J,{size:15}):e.jsx(Q,{size:15})})]})]}),e.jsxs(P,{children:[e.jsx("label",{htmlFor:"pw-next",children:"Nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-next",type:f.next?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:$.next,onChange:r=>N(n=>({...n,next:r.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar nova senha",onClick:()=>W(r=>({...r,next:!r.next})),children:f.next?e.jsx(J,{size:15}):e.jsx(Q,{size:15})})]}),e.jsx("span",{className:"hint",children:"Mínimo de 8 caracteres. Recomende combinar letras, números e símbolos."})]}),e.jsxs(P,{children:[e.jsx("label",{htmlFor:"pw-confirm",children:"Confirmar nova senha"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"pw-confirm",type:f.confirm?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:$.confirm,onChange:r=>N(n=>({...n,confirm:r.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn","aria-label":"Mostrar ou ocultar confirmação da senha",onClick:()=>W(r=>({...r,confirm:!r.confirm})),children:f.confirm?e.jsx(J,{size:15}):e.jsx(Q,{size:15})})]})]}),m.text&&e.jsx(we,{$type:m.type,children:m.text}),e.jsx("div",{children:e.jsx(ce,{type:"submit",disabled:V,children:V?"Salvando...":"Atualizar senha"})})]})]})]}),_==="USERS"&&w&&e.jsxs(le,{children:[e.jsxs(de,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Usuários e permissões"}),e.jsx("p",{children:"Crie operadores, redefina senhas das contas iniciais ou remova acessos que não utiliza."})]}),e.jsxs(ce,{type:"button",onClick:()=>{T({type:"",text:""}),x({mode:"CREATE",target:null,name:"",email:"",role:"TECH_N1",isActive:!0,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""})},children:[e.jsx(xe,{size:14}),e.jsx("span",{children:"Novo usuário"})]})]}),K.text&&e.jsx("div",{style:{padding:"12px 20px 0"},children:e.jsx(we,{$type:K.type,children:K.text})}),e.jsx(Ie,{children:e.jsxs(Me,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"E-mail"}),e.jsx("th",{children:"Perfil"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Ações"})]})}),e.jsx("tbody",{children:X?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"26px",color:"#5B655F"},children:"Carregando operadores..."})}):L.map(r=>{const n=Number(r.id)===Number(a==null?void 0:a.id),b=!!Number(r.is_active);return e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:600},children:[u(r.name),n&&e.jsx(pe,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{marginLeft:8},children:"Você"})]}),e.jsx("td",{className:"mono",children:r.email}),e.jsx("td",{children:e.jsx(pe,{$bg:r.role==="ADMIN_N2"?"rgba(45,106,79,0.12)":r.role==="TECH_N1"?"rgba(180,83,9,0.10)":"rgba(100,116,139,0.11)",$color:r.role==="ADMIN_N2"?"#2D6A4F":r.role==="TECH_N1"?"#B45309":"#475569",children:Le[r.role]||r.role})}),e.jsx("td",{children:e.jsx(pe,{$bg:b?"rgba(45,106,79,0.09)":"rgba(100,116,139,0.12)",$color:b?"#2D6A4F":"#64748B",children:b?"Ativo":"Inativo"})}),e.jsx("td",{children:e.jsxs("div",{style:{display:"inline-flex",gap:5,whiteSpace:"nowrap"},children:[e.jsxs(G,{type:"button",onClick:()=>x({mode:"EDIT",target:r,name:u(r.name),email:r.email,role:r.role,isActive:b,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(qe,{size:12}),e.jsx("span",{children:"Editar"})]}),e.jsxs(G,{type:"button",$accent:!0,onClick:()=>x({mode:"RESET_PW",target:r,name:u(r.name),email:r.email,role:r.role,isActive:b,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:[e.jsx(Ee,{size:12}),e.jsx("span",{children:"Redefinir senha"})]}),e.jsx(G,{type:"button",$danger:!0,disabled:n,title:n?"Você não pode excluir sua própria conta logada":`Excluir conta ${r.email}`,onClick:()=>x({mode:"DELETE",target:r,name:u(r.name),email:r.email,role:r.role,isActive:b,password:"",confirmPassword:"",showPassword:!1,busy:!1,error:""}),children:e.jsx(De,{size:12})})]})})]},r.id)})})]})})]}),_==="AGENTS"&&w&&e.jsxs(e.Fragment,{children:[e.jsxs(le,{children:[e.jsxs(de,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Instalador oficial do Agente Windows"}),e.jsx("p",{children:"Instalador corporativo por máquina (Serviço Windows + todos os usuários AD, sem aviso no boot). Suporta modo silencioso via GPO (--silent)."})]}),e.jsxs(ce,{type:"button",onClick:H,children:[e.jsx(Ue,{size:14}),e.jsx("span",{children:"Baixar IpojucaRMM-Setup.exe"})]})]}),e.jsx(Re,{children:e.jsxs(vs,{children:[e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Versão publicada"}),e.jsx("span",{className:"m-val",children:(g==null?void 0:g.latest_version)||"2.7.0-native-exe"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"Tamanho"}),e.jsx("span",{className:"m-val",children:g!=null&&g.size_bytes?`${(g.size_bytes/1024).toFixed(1)} KB`:"—"})]}),e.jsxs("div",{className:"meta-item",children:[e.jsx("span",{className:"m-lbl",children:"SHA-256 oficial"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{className:"m-val",style:{fontSize:"0.72rem"},children:g!=null&&g.sha256?`${g.sha256.slice(0,20)}...`:"—"}),(g==null?void 0:g.sha256)&&e.jsx(G,{type:"button",onClick:()=>{var r;(r=navigator.clipboard)==null||r.writeText(g.sha256).catch(()=>{}),se(!0),setTimeout(()=>se(!1),1400)},children:j?e.jsx(Z,{size:12}):e.jsx(Je,{size:12})})]})]})]})})]}),e.jsxs(le,{children:[e.jsxs(de,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Controle de revogação de estações"}),e.jsx("p",{children:F===0?"Nenhuma estação revogada no momento. Revogue imediatamente qualquer equipamento perdido ou comprometido.":`${F} estação(ões) revogada(s) bloqueada(s) de se comunicar com o servidor.`})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[e.jsxs("div",{style:{position:"relative",display:"inline-flex",alignItems:"center"},children:[e.jsx("span",{style:{position:"absolute",left:9,color:"#7B857F",display:"inline-flex"},children:e.jsx(Qe,{size:13})}),e.jsx("input",{type:"text",placeholder:"Filtrar hostname...",value:U,onChange:r=>he(r.target.value),style:{height:32,padding:"0 10px 0 28px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"}})]}),e.jsxs("select",{"aria-label":"Filtrar estado de revogação",value:D,onChange:r=>ge(r.target.value),style:{height:32,padding:"0 8px",borderRadius:6,border:"1px solid rgba(30,36,32,0.14)",fontSize:"0.76rem"},children:[e.jsxs("option",{value:"ALL",children:["Todas (",z.length,")"]}),e.jsxs("option",{value:"REVOKED",children:["Revogadas (",F,")"]}),e.jsxs("option",{value:"ACTIVE",children:["Autorizadas (",z.length-F,")"]})]})]})]}),e.jsx(Ie,{children:e.jsxs(Me,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Unidade / Setor"}),e.jsx("th",{children:"Versão"}),e.jsx("th",{children:"Credencial"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:oe.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",padding:"24px",color:"#5B655F"},children:"Nenhuma estação encontrada."})}):oe.map(r=>{const n=!!Number(r.is_revoked);return e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:r.hostname}),e.jsxs("td",{children:[u(r.unit_name||"—")," ·"," ",u(r.sector_name||"—")]}),e.jsx("td",{className:"mono",children:r.agent_version||"—"}),e.jsx("td",{children:e.jsx(pe,{$bg:n?"rgba(200,30,30,0.10)":"rgba(45,106,79,0.10)",$color:n?"#C81E1E":"#2D6A4F",children:n?"Revogado":"Autorizado"})}),e.jsx("td",{children:e.jsxs(G,{type:"button",$danger:!n,$accent:n,disabled:be===r.id,onClick:()=>Oe(r),children:[n?e.jsx(_e,{size:12}):e.jsx(me,{size:12}),e.jsx("span",{children:n?"Reativar acesso":"Revogar agente"})]})})]},r.id)})})]})})]})]}),_==="POLICIES"&&e.jsx(xs,{token:s,isAdmin:w,units:h,allMachines:z,policySyncNonce:ue,presetMachine:M,onClearPresetMachine:q})]})]}),t.mode&&e.jsx(ws,{onClick:()=>!t.busy&&c(),children:e.jsxs(_s,{onClick:r=>r.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"m-head",children:[e.jsxs("h3",{children:[t.mode==="CREATE"&&"Novo operador",t.mode==="EDIT"&&`Editar ${(Ce=t.target)==null?void 0:Ce.email}`,t.mode==="RESET_PW"&&`Redefinir senha — ${($e=t.target)==null?void 0:$e.email}`,t.mode==="DELETE"&&"Excluir conta de operador"]}),e.jsx(G,{type:"button",onClick:c,"aria-label":"Fechar",children:e.jsx(Se,{size:13})})]}),e.jsxs("form",{onSubmit:y,style:{display:"flex",flexDirection:"column",gap:13},children:[(t.mode==="CREATE"||t.mode==="EDIT")&&e.jsxs(e.Fragment,{children:[e.jsxs(P,{children:[e.jsx("label",{htmlFor:"um-name",children:"Nome completo"}),e.jsx("input",{id:"um-name",type:"text",required:!0,style:{paddingRight:11},value:t.name,onChange:r=>x(n=>({...n,name:r.target.value}))})]}),t.mode==="CREATE"&&e.jsxs(P,{children:[e.jsx("label",{htmlFor:"um-email",children:"E-mail de acesso"}),e.jsx("input",{id:"um-email",type:"email",required:!0,style:{paddingRight:11},value:t.email,onChange:r=>x(n=>({...n,email:r.target.value}))})]}),e.jsxs(P,{children:[e.jsx("label",{htmlFor:"um-role",children:"Perfil de permissão"}),e.jsxs("select",{id:"um-role",value:t.role,onChange:r=>x(n=>({...n,role:r.target.value})),children:[e.jsx("option",{value:"ADMIN_N2",children:"Admin N2 (acesso completo + usuários + segurança)"}),e.jsx("option",{value:"TECH_N1",children:"Suporte N1 (mapa, ações de diagnóstico e unidades)"}),e.jsx("option",{value:"VIEWER",children:"Gestão (somente visualização e relatórios)"})]})]}),t.mode==="EDIT"&&e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:"0.8rem",fontWeight:600,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:t.isActive,onChange:r=>x(n=>({...n,isActive:r.target.checked}))}),e.jsx("span",{children:"Conta ativa (permitir login no painel)"})]}),t.mode==="CREATE"&&e.jsxs(P,{children:[e.jsx("label",{htmlFor:"um-pw",children:"Senha inicial (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-pw",type:t.showPassword?"text":"password",required:!0,minLength:8,value:t.password,onChange:r=>x(n=>({...n,password:r.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>x(r=>({...r,showPassword:!r.showPassword})),children:t.showPassword?e.jsx(J,{size:15}):e.jsx(Q,{size:15})})]})]})]}),t.mode==="RESET_PW"&&e.jsxs(e.Fragment,{children:[e.jsxs(P,{children:[e.jsx("label",{htmlFor:"um-reset-pw",children:"Nova senha (mínimo 8 caracteres)"}),e.jsxs("div",{className:"input-wrap",children:[e.jsx("input",{id:"um-reset-pw",type:t.showPassword?"text":"password",required:!0,minLength:8,value:t.password,onChange:r=>x(n=>({...n,password:r.target.value}))}),e.jsx("button",{type:"button",className:"eye-btn",onClick:()=>x(r=>({...r,showPassword:!r.showPassword})),children:t.showPassword?e.jsx(J,{size:15}):e.jsx(Q,{size:15})})]})]}),e.jsxs(P,{children:[e.jsx("label",{htmlFor:"um-reset-confirm",children:"Confirmar nova senha"}),e.jsx("input",{id:"um-reset-confirm",type:t.showPassword?"text":"password",required:!0,minLength:8,style:{paddingRight:11},value:t.confirmPassword,onChange:r=>x(n=>({...n,confirmPassword:r.target.value}))})]})]}),t.mode==="DELETE"&&e.jsxs("p",{style:{fontSize:"0.82rem",color:"#5B655F",lineHeight:1.5},children:["Tem certeza que deseja excluir permanentemente a conta"," ",e.jsx("strong",{style:{color:"#1E2420"},children:(ke=t.target)==null?void 0:ke.email}),"? Essa operação é registrada na trilha de auditoria."]}),t.error&&e.jsx(we,{$type:"error",children:t.error}),e.jsxs("div",{className:"m-foot",children:[e.jsx(ys,{type:"button",disabled:t.busy,onClick:c,children:"Cancelar"}),e.jsx(ce,{type:"submit",$danger:t.mode==="DELETE",disabled:t.busy,children:t.busy?"Processando...":t.mode==="CREATE"?"Criar conta":t.mode==="EDIT"?"Salvar alterações":t.mode==="RESET_PW"?"Redefinir senha":"Excluir conta"})]})]})]})})]})}export{ks as SettingsView};
