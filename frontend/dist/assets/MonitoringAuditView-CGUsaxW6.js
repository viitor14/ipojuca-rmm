import{r as n,z as ue,f as m,j as e,X as pe,C as he,A as V,L as me,e as d}from"./index-BeuzfyDD.js";const xe=d.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:t})=>t.colors.textPrimary};
`,ge=d.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  h1 {
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  p {
    font-size: 0.82rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-top: 3px;
  }
`,Y=d.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({theme:t})=>t.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
  }
`,be=d.div`
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,q=d.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:a})=>t?a.colors.textPrimary:a.colors.textSecondary};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:"transparent"};
    border-radius: 2px 2px 0 0;
  }

  .t-badge {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:t})=>t?"rgba(45, 106, 79, 0.12)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textSecondary};
  }
`,Ee=d.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,L=d.div`
  padding: 14px 18px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  .k-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$color:t})=>t};
  }

  .k-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.1;
  }
`,J=d.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  .search-box {
    position: relative;
    flex: 1;
    min-width: 240px;
    display: flex;
    align-items: center;
    color: ${({theme:t})=>t.colors.textMuted};
  }

  .search-ico {
    position: absolute;
    left: 10px;
    pointer-events: none;
    display: inline-flex;
  }

  input,
  select {
    height: 34px;
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    border-radius: ${({theme:t})=>t.radius.sm};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.78rem;
    padding: 0 10px;

    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.1);
    }
  }

  input {
    width: 100%;
    padding-left: 32px;
  }
`,fe=d.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 3px;
`,_e=d.button`
  height: 26px;
  padding: 0 10px;
  border-radius: 5px;
  border: none;
  background: ${({$active:t,theme:a})=>t?a.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:t,theme:a})=>t?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;

  &:hover {
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,Q=d.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,X=d.div`
  width: 100%;
  overflow-x: auto;
`,Z=d.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.79rem;

  thead th {
    text-align: left;
    padding: 10px 14px;
    font-size: 0.69rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: ${({theme:t})=>t.colors.textSecondary};
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 11px 14px;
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
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.73rem;
  }

  .sub {
    font-size: 0.71rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-top: 2px;
  }
`,U=d.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({$bg:t})=>t};
  color: ${({$color:t})=>t};
`,Ae=d.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({theme:t})=>t.colors.brandPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: ${({theme:t})=>t.colors.brandPrimarySubtle};
    border-color: rgba(45, 106, 79, 0.3);
  }
`,w=d.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`;function P(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?"—":a.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const F={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa marcada como atendida",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware"};function ee(t){let a=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(a)&&(a=`'${a}`),`"${a.replace(/"/g,'""')}"`}function te(t=""){const a=String(t).toUpperCase();return a.startsWith("SECURITY_")||a.includes("FAILED")||a.includes("REVOKED")||a.includes("CONFLICT")||a.includes("ERROR")?{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:a.startsWith("REMOTE_TASK")||a.startsWith("AGENT_OTA")||a==="MANUAL_TELEMETRY_REFRESH"||a.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:a.startsWith("USER_")||a.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function z(t){if(!t)return"—";let a=t;if(typeof t=="string")try{a=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof a!="object"||a===null)return String(a);if(a.task_title&&a.output_summary)return`${a.task_title} (${a.status||"OK"}): ${String(a.output_summary).slice(0,160)}`;if(a.task_title&&a.task_code)return`${a.task_title} (${a.task_code}) · ${a.task_id||""}`.replace(/\s*·\s*$/,"");const h=Object.entries(a).filter(([,p])=>p!=null&&p!=="").slice(0,5).map(([p,g])=>{const f=typeof g=="object"?JSON.stringify(g):String(g);return`${p}: ${f}`});return h.length>0?h.join(" · "):"—"}function je({token:t,units:a=[],allMachines:h=[],alerts:p=[],networkAlerts:g=[],currentUser:f,latestAuditEvent:_=null,onOpenMachineInMap:R,onRefreshFleet:I}){const u=(f==null?void 0:f.role)==="ADMIN_N2",[b,B]=n.useState("ALERTS"),[D,re]=n.useState(""),[T,ae]=n.useState("ALL"),[j,ie]=n.useState("ALL"),[y,se]=n.useState("ALL"),[N,G]=n.useState([]),[oe,M]=n.useState(!1),[H,K]=n.useState(""),[$,ne]=n.useState(""),[v,de]=n.useState("ALL"),E=n.useCallback(async({silent:r=!1}={})=>{if(!(!t||!u)){r||M(!0),K("");try{const i=await ue.getAuditLogs(t);G(i.logs||[])}catch(i){K((i==null?void 0:i.message)||"Não foi possível carregar a trilha de auditoria.")}finally{r||M(!1)}}},[t,u]);n.useEffect(()=>{u&&E()},[u,E]),n.useEffect(()=>{if(!u||b!=="AUDIT")return;E({silent:N.length>0});const r=setInterval(()=>{E({silent:!0})},1e4);return()=>clearInterval(r)},[u,b,E]),n.useEffect(()=>{!u||!_||!_.id||G(r=>r.some(i=>Number(i.id)===Number(_.id))?r:[_,...r].slice(0,250))},[u,_]);const C=n.useMemo(()=>{const r=Date.now(),i=h.map(s=>{const l=s.health_status==="OFFLINE",x=s.last_seen_at?Math.max(0,Math.floor((r-new Date(s.last_seen_at).getTime())/1e3)):0,c=Math.max(0,Math.floor(Number(s.idle_seconds||0))),O=l?x:c;return O<86400||p.some(k=>Number(k.machine_id)===Number(s.id)&&k.metric_name==="INACTIVITY_24H"&&k.status!=="RESOLVED")?null:{id:`live-inact-${s.id}`,machine_id:s.id,unit_id:s.unit_id,hostname:s.hostname,unit_name:s.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:l?`Estação sem comunicação há mais de 24h (${Math.floor(O/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(O/3600)}h).`,created_at:s.last_seen_at||new Date().toISOString()}}).filter(Boolean),o=(g||[]).map(s=>({id:`net-${s.id}`,machine_id:null,network_device_id:s.device_id,unit_id:s.unit_id,hostname:`${s.device_name||"Ativo de Rede"} (${s.device_ip||"LAN"})`,unit_name:s.unit_name||"",severity:s.severity==="OFFLINE"?"CRITICAL":s.severity||"WARNING",metric_name:s.alert_type||"NETWORK_DEVICE",status:s.status||"OPEN",message:s.message,created_at:s.opened_at||new Date().toISOString(),external_ticket_id:s.external_ticket_id||null,is_network_device:!0}));return[...i,...o,...p]},[h,p,g]),A=n.useMemo(()=>{let r=0,i=0,o=0,s=0;for(const l of C)l.status==="RESOLVED"?s+=1:(r+=1,l.severity==="CRITICAL"&&(i+=1),l.metric_name==="INACTIVITY_24H"&&(o+=1));return{open:r,critical:i,inactivity:o,resolved:s}},[C]),W=n.useMemo(()=>{const r=D.trim().toLowerCase();return C.filter(i=>{if(T!=="ALL"&&i.severity!==T||j==="OPEN"&&i.status==="RESOLVED"||j==="RESOLVED"&&i.status!=="RESOLVED")return!1;if(y!=="ALL"){const o=h.find(l=>Number(l.id)===Number(i.machine_id)),s=i.unit_id||(o==null?void 0:o.unit_id);if(Number(s)!==Number(y))return!1}return!(r&&![i.hostname,i.unit_name,i.message,i.metric_name,i.status].map(s=>m(String(s||"")).toLowerCase()).join(" ").includes(r))})},[C,T,j,y,D,h]),S=n.useMemo(()=>{const r=$.trim().toLowerCase();return N.filter(i=>{const o=te(i.action_type);return!(v!=="ALL"&&o.category!==v||r&&![i.action_type,F[i.action_type]||"",i.user_name,i.user_email,i.machine_hostname,i.ip_address,z(i.details_json)].map(l=>m(String(l||"")).toLowerCase()).join(" ").includes(r))})},[N,v,$]);function le(){const r=["Data/Hora","Evento","Codigo","Operador","Email","Estacao","IP","Detalhes"],i=S.map(c=>[P(c.created_at),F[c.action_type]||c.action_type,c.action_type,m(c.user_name||"Sistema / Agente"),c.user_email||"",c.machine_hostname||"",c.ip_address||"",z(c.details_json)]),o=[r.map(ee).join(";"),...i.map(c=>c.map(ee).join(";"))],s=new Blob([`\uFEFF${o.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),l=window.URL.createObjectURL(s),x=document.createElement("a");x.href=l,x.download=`pulso-rmm-auditoria-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(x),x.click(),x.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)}function ce(r){const i=h.find(o=>Number(o.id)===Number(r.machine_id));i&&(R==null||R(i))}return e.jsxs(xe,{children:[e.jsxs(ge,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[b==="AUDIT"&&u&&e.jsxs(Y,{type:"button",onClick:le,disabled:S.length===0,title:"Exportar trilha de auditoria filtrada em CSV",children:[e.jsx(pe,{size:14}),e.jsxs("span",{children:["Exportar CSV (",S.length,")"]})]}),e.jsxs(Y,{type:"button",onClick:()=>{I==null||I(),u&&E()},children:[e.jsx(he,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(be,{children:[e.jsxs(q,{type:"button",$active:b==="ALERTS",onClick:()=>B("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),e.jsx("span",{className:"t-badge",children:A.open})]}),u&&e.jsxs(q,{type:"button",$active:b==="AUDIT",onClick:()=>B("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),e.jsx("span",{className:"t-badge",children:N.length})]})]}),b==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Ee,{children:[e.jsxs(L,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:A.open})]}),e.jsxs(L,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:A.critical})]}),e.jsxs(L,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:A.inactivity})]}),e.jsxs(L,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:A.resolved})]})]}),e.jsxs(J,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(V,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:D,onChange:r=>re(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:T,onChange:r=>ae(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:j,onChange:r=>ie(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:y,onChange:r=>se(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),a.map(r=>e.jsx("option",{value:String(r.id),children:m(r.name)},r.id))]})]}),e.jsx(Q,{children:e.jsx(X,{children:W.length===0?e.jsx(w,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(Z,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:W.map(r=>{const i=r.severity==="CRITICAL",o=r.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(U,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:m(r.hostname||`PC #${r.machine_id}`)}),e.jsx("div",{className:"sub",children:m(r.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:m(r.message)}),e.jsxs("div",{className:"sub mono",children:[r.metric_name||"TELEMETRY",r.external_ticket_id?` · Chamado #${r.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(U,{$bg:o?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:o?"#2D6A4F":"#B45309",children:o?"Resolvido":r.metric_name==="INACTIVITY_24H"?"Inativo >24h":r.status||"Aberto"})}),e.jsx("td",{className:"mono",children:P(r.triggered_at||r.created_at)}),e.jsx("td",{children:r.machine_id?e.jsxs(Ae,{type:"button",onClick:()=>ce(r),title:"Abrir estação afetada no mapa",children:[e.jsx(me,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},r.id||r.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(J,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(V,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP ou detalhes...",value:$,onChange:r=>ne(r.target.value)})]}),e.jsx(fe,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"SECURITY",label:"Segurança"},{key:"TASKS",label:"Tarefas remotas"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(r=>e.jsx(_e,{type:"button",$active:v===r.key,onClick:()=>de(r.key),children:r.label},r.key))})]}),H&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:H}),e.jsx(Q,{children:e.jsx(X,{children:oe?e.jsx(w,{children:"Carregando trilha de auditoria..."}):S.length===0?e.jsx(w,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(Z,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:S.map(r=>{const i=te(r.action_type),o=F[r.action_type];return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:P(r.created_at)}),e.jsxs("td",{children:[e.jsx(U,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:o||r.action_type})}),o&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:r.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:m(r.user_name||"Sistema / Agente")}),r.user_email&&e.jsx("div",{className:"sub",children:r.user_email})]}),e.jsx("td",{className:"mono",children:r.machine_hostname||"—"}),e.jsx("td",{className:"mono",children:r.ip_address||"—"}),e.jsx("td",{style:{maxWidth:"340px",fontSize:"0.74rem",color:"#5B655F"},children:z(r.details_json)})]},r.id)})})]})})})]})]})}export{je as MonitoringAuditView};
