import{r as l,A as ye,X as Jt,a4 as tr,Y as $s,B as gt,j as e,ad as cs,n as zt,f as _,a1 as Bt,K as sr,I as rr,H as hs,l as ar,m as or,E as as,P as Ft,h as m,ae as Bs,a0 as os,af as ir,J as nr,C as Ms,ab as is,ag as ns,a5 as ps,T as De,R as lr,a2 as dr,a3 as cr,ah as hr}from"./index-B0NAY5KE.js";import{c as pr,f as ws}from"./energyInsights-CQrwq_yZ.js";import{R as mr}from"./RemoteRecordingPlayerModal-uSpAwPVx.js";const ur=m.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,xr=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,gr=m.div`
  display: inline-flex;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 9px;
  padding: 3px;
  gap: 3px;
  max-width: 100%;

  button {
    border: none;
    background: transparent;
    color: ${({theme:t})=>t.colors.textSecondary};
    font-size: 0.78rem;
    font-weight: 600;
    padding: 7px 12px;
    border-radius: 6px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: background 140ms ease, color 140ms ease;

    &.active {
      background: ${({theme:t})=>t.colors.bgSurface};
      color: ${({theme:t})=>t.colors.brandPrimary};
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
      font-weight: 700;
    }
  }

  @media (max-width: 639px) {
    width: 100%;
    button {
      flex: 1;
      justify-content: center;
      padding: 7px 8px;
      font-size: 0.73rem;
    }
  }
`,fr=m.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  select {
    height: 34px;
    padding: 0 10px;
    border-radius: ${({theme:t})=>t.radius.sm};
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.77rem;
  }

  @media (max-width: 639px) {
    width: 100%;
    select {
      flex: 1 1 100%;
    }
  }
`,Zt=m.div`
  display: inline-flex;
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  border-radius: ${({theme:t})=>t.radius.sm};
  overflow: hidden;
  background: ${({theme:t})=>t.colors.bgSurface};

  button {
    height: 32px;
    padding: 0 10px;
    border: none;
    border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    background: transparent;
    color: ${({theme:t})=>t.colors.textSecondary};
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;

    &:last-child {
      border-right: none;
    }

    &.active {
      background: ${({theme:t})=>t.colors.brandPrimarySubtle};
      color: ${({theme:t})=>t.colors.brandPrimary};
      font-weight: 700;
    }
  }
`,$t=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({theme:t})=>t.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
  }
`,ks=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ke=m.div`
  padding: 14px 16px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 960px) {
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

    &:nth-child(2n) {
      border-right: none;
    }

    &:last-child:nth-child(odd) {
      grid-column: 1 / -1;
      border-right: none;
      border-bottom: none;
    }

    &:nth-last-child(2):nth-child(odd) {
      border-bottom: none;
    }
  }

  .k-label {
    font-size: 0.71rem;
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
    background: ${({$dot:t})=>t||"#1E2420"};
  }

  .k-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .k-sub {
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textMuted};
    line-height: 1.3;
  }
`,wt=m.div`
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid ${({$tone:t})=>t==="warn"?"rgba(217,119,6,0.28)":"rgba(45,106,79,0.24)"};
  background: ${({$tone:t})=>t==="warn"?"rgba(217,119,6,0.08)":"rgba(45,106,79,0.07)"};
  color: ${({$tone:t})=>t==="warn"?"#92400E":"#166534"};
  font-size: 0.78rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  line-height: 1.4;
`,br=m.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,nt=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,kt=m.div`
  padding: 13px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  h3 {
    margin: 0;
    font-size: 0.86rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .sub {
    font-size: 0.72rem;
    color: ${({theme:t})=>t.colors.textMuted};
  }
`,es=m.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,_r=m.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .bars {
    display: flex;
    align-items: flex-end;
    gap: 5px;
    height: 150px;
    padding: 8px 4px 2px;
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .col {
    flex: 1;
    min-width: 14px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    gap: 1px;
  }

  .seg-after {
    width: 100%;
    max-width: 24px;
    background: #d97706;
    border-radius: 3px 3px 0 0;
  }

  .seg-work {
    width: 100%;
    max-width: 24px;
    background: #2d6a4f;
    border-radius: 2px 2px 0 0;
  }

  .labels {
    display: flex;
    gap: 5px;
    padding: 0 4px;
  }

  .lbl {
    flex: 1;
    text-align: center;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.64rem;
    color: ${({theme:t})=>t.colors.textMuted};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .legend {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 0.71rem;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    margin-right: 5px;
  }
`,ts=m.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    font-size: 0.77rem;
  }

  .u-name {
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .u-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    white-space: nowrap;
  }

  .track {
    height: 7px;
    border-radius: 999px;
    background: #e7ebe8;
    overflow: hidden;
    display: flex;
  }

  .fill-work {
    height: 100%;
    background: #2d6a4f;
  }

  .fill-after {
    height: 100%;
    background: #d97706;
  }

  .meta {
    font-size: 0.69rem;
    color: ${({theme:t})=>t.colors.textMuted};
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }
`,Ls=m.div`
  overflow-x: auto;
`,Rs=m.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.78rem;

  thead th {
    text-align: left;
    padding: 10px 13px;
    font-size: 0.69rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${({theme:t})=>t.colors.textMuted};
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    white-space: nowrap;
  }

  tbody tr {
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    transition: background 120ms ease;

    &.clickable {
      cursor: pointer;
    }

    &:hover {
      background: ${({theme:t})=>t.colors.bgSurfaceHover};
    }

    &:last-child {
      border-bottom: none;
    }
  }

  tbody td {
    padding: 10px 13px;
    vertical-align: middle;
  }

  .num {
    text-align: right;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
`,lt=m.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.67rem;
  font-weight: 700;
  background: ${({$bg:t})=>t||"rgba(100,116,139,0.12)"};
  color: ${({$fg:t})=>t||"#475569"};
  white-space: nowrap;
`,jr=m.div`
  position: relative;
  min-width: 220px;

  .ico {
    position: absolute;
    left: 9px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({theme:t})=>t.colors.textMuted};
    display: inline-flex;
  }

  input {
    width: 100%;
    height: 31px;
    padding: 0 10px 0 28px;
    border-radius: 6px;
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.76rem;
  }
`,yr={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Er={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Sr={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function w(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function H(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function Te(t){const i=Number(t||0);return i>=1e3?`${H(i/1e3,2)} kW`:`${H(i,0)} W`}function Nr(t){let i=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(i)&&(i=`'${i}`),`"${i.replace(/"/g,'""')}"`}function vr(t){return t.asset_type==="MACHINE"?e.jsx(Bs,{size:14}):t.device_type==="PRINTER"?e.jsx(os,{size:14}):t.device_type==="SWITCH"?e.jsx(ir,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(nr,{size:14}):t.device_type==="UPS"?e.jsx(zt,{size:14}):e.jsx(cs,{size:14})}function Ar({token:t,units:i=[],currentUser:a,energySyncNonce:D=0,onOpenMachineInMap:T,onOpenEnergySettings:p,onOpenPowerSchedules:j}){var Pe,_e,Ue,ve,st,G,We;const[f,oe]=l.useState("REAL"),[k,Q]=l.useState(30),[J,te]=l.useState("ALL"),[Y,y]=l.useState("ALL"),[Se,be]=l.useState("UNIT"),[he,$]=l.useState("ALL"),[pe,B]=l.useState(""),[z,ce]=l.useState("COST"),[R,x]=l.useState(null),[ie,se]=l.useState(null),[ne,Z]=l.useState(!0),[O,M]=l.useState(""),V=(a==null?void 0:a.role)==="ADMIN_N2",K=(a==null?void 0:a.role)==="DEMO",Le=l.useCallback(async()=>{if(t){M("");try{const r=Y!=="ALL"?Number(Y):null,u=[ye.getEnergyOverview(t,{days:k,unitId:r,assetScope:he})];k!==30&&u.push(ye.getEnergyOverview(t,{days:30,unitId:r,assetScope:he}));const[E,N]=await Promise.all(u);x(E),se(k===30?E:N||null)}catch(r){M(r.message||"Falha ao carregar telemetria de energia.")}finally{Z(!1)}}},[t,k,Y,he]);l.useEffect(()=>{Le()},[Le,D]);const Me=l.useMemo(()=>{const r=new Map;for(const u of i){const E=Jt(u);r.has(E)||r.set(E,tr(E))}return[...r.entries()].sort((u,E)=>u[0]===$s?1:E[0]===$s?-1:u[1].localeCompare(E[1],"pt-BR",{sensitivity:"base"})).map(([u,E])=>({key:u,label:E}))},[i]),ze=l.useMemo(()=>{const r=J==="ALL"?i:i.filter(u=>Jt(u)===J);return gt(r,u=>u.name)},[i,J]),g=l.useMemo(()=>pr(k===30?R:ie,R,{neighborhoodFilter:J,unitFilter:Y}),[k,R,ie,J,Y]),U=(R==null?void 0:R.real_consumption)||{},W=(R==null?void 0:R.installed_capacity)||{},re=(R==null?void 0:R.settings)||{},d=(R==null?void 0:R.by_unit)||[],S=l.useMemo(()=>J==="ALL"?d:d.filter(r=>Jt({neighborhood:r.neighborhood})===J),[d,J]),me=l.useMemo(()=>new Set(S.map(r=>Number(r.unit_id))),[S]),le=(g==null?void 0:g.byLocality)||[],Re=(R==null?void 0:R.time_series)||[],et=l.useMemo(()=>{var E,N;if(Y!=="ALL"){const L=S.find(ge=>Number(ge.unit_id)===Number(Y));if(L!=null&&L.is_24h)return"regime 24h";if(((E=L==null?void 0:L.schedule)==null?void 0:E.work_start_hour)!==void 0&&((N=L==null?void 0:L.schedule)==null?void 0:N.work_end_hour)!==void 0)return`${L.schedule.work_start_hour}h–${L.schedule.work_end_hour}h`}const r=re.work_start_hour??7,u=re.work_end_hour??17;return`${r}h–${u}h padrão`},[Y,S,re.work_start_hour,re.work_end_hour]),Ne=l.useMemo(()=>{const r=[...S];return f==="INSTALLED"?r.sort((u,E)=>E.installed_month_brl-u.installed_month_brl||E.installed_watts-u.installed_watts):r.sort((u,E)=>E.period_cost_brl-u.period_cost_brl||E.live_watts-u.live_watts)},[S,f]),qe=l.useMemo(()=>{const r=[...(R==null?void 0:R.top_consumers)||[]].filter(N=>J==="ALL"||me.has(Number(N.unit_id))),u=pe.trim().toLowerCase(),E=u?r.filter(N=>[N.name,N.subtitle,N.unit_name,N.sector_name,N.cpu_model,N.inferred_chassis].map(L=>String(L||"").toLowerCase()).join(" ").includes(u)):r;return f==="INSTALLED"?E.sort((N,L)=>z==="WATTS"?L.installed_watts-N.installed_watts:L.installed_month_brl-N.installed_month_brl||L.installed_watts-N.installed_watts):E.sort((N,L)=>z==="WATTS"?L.live_watts-N.live_watts||L.period_cost_brl-N.period_cost_brl:L.period_cost_brl-N.period_cost_brl||L.live_watts-N.live_watts)},[R,pe,z,f,J,me]),ft=()=>{if(!R)return;const r=f==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${k}d (kWh)`,`Custo ${k}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],u=Ne.map(v=>{var Oe,de,He,ue;return f==="INSTALLED"?[_(v.unit_name),_(v.neighborhood),v.is_24h?"24h":`${(Oe=v.schedule)==null?void 0:Oe.work_start_hour}h-${(de=v.schedule)==null?void 0:de.work_end_hour}h`,v.total_machines,v.total_network_devices,v.installed_watts,v.installed_hour_kwh,v.installed_hour_brl,v.installed_day_kwh,v.installed_day_brl,v.installed_month_kwh,v.installed_month_brl]:[_(v.unit_name),_(v.neighborhood),v.is_24h?"24h":`${(He=v.schedule)==null?void 0:He.work_start_hour}h-${(ue=v.schedule)==null?void 0:ue.work_end_hour}h`,`${v.online_machines}/${v.total_machines}`,v.live_watts,v.period_kwh,v.period_cost_brl,v.after_hours_kwh,v.after_hours_cost_brl]}),E="\uFEFF"+[r,...u].map(v=>v.map(Nr).join(";")).join(`\r
`),N=new Blob([E],{type:"text/csv;charset=utf-8;"}),L=URL.createObjectURL(N),ge=document.createElement("a");ge.href=L,ge.download=`pulso-energia-${f.toLowerCase()}-${k}d.csv`,ge.click(),URL.revokeObjectURL(L)},bt=Math.max(.01,...Re.map(r=>Number(r.total_kwh||0))),tt=Math.max(.01,...Ne.map(r=>f==="INSTALLED"?Number(r.installed_month_brl||0):Number(r.period_cost_brl||0)||Number(r.live_watts||0)));return e.jsxs(ur,{"data-energy-view":"true",children:[e.jsxs(xr,{children:[e.jsxs(gr,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:f==="REAL"?"active":"",onClick:()=>oe("REAL"),title:"Soma kWh real apenas enquanto cada equipamento permanece ligado (ONLINE)",children:[e.jsx(cs,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:f==="INSTALLED"?"active":"",onClick:()=>oe("INSTALLED"),title:"Estima orçamento de energia considerando toda a frota cadastrada (mesmo desligados)",children:[e.jsx(zt,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(fr,{children:[f==="REAL"&&e.jsx(Zt,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(r=>e.jsx("button",{type:"button",className:k===r.d?"active":"",onClick:()=>Q(r.d),children:r.label},r.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por localidade",value:J,onChange:r=>{te(r.target.value),y("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todas as localidades (",Me.length,")"]}),Me.map(r=>e.jsx("option",{value:r.key,children:r.label},r.key))]}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:Y,onChange:r=>y(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ze.length,")"]}),ze.map(r=>e.jsx("option",{value:String(r.id),children:_(r.name)},r.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:he,onChange:r=>$(r.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),!K&&e.jsxs($t,{type:"button",onClick:ft,disabled:!R,children:[e.jsx(Bt,{size:13})," CSV"]}),V&&p&&e.jsxs($t,{type:"button",onClick:p,"data-energy-open-settings":"true",children:[e.jsx(sr,{size:13})," Tarifa (",w(re.effective_tariff_brl||1.125,3),"/kWh)"]}),V&&j&&e.jsxs($t,{type:"button",onClick:j,"data-energy-open-shutdown":"true",children:[e.jsx(rr,{size:13})," Desligamento auto"]}),e.jsx($t,{type:"button",onClick:Le,title:"Atualizar dados de energia",children:e.jsx(hs,{size:13})})]})]}),O&&e.jsx(wt,{$tone:"warn",children:e.jsx("span",{children:O})}),ne&&!R?e.jsx(nt,{children:e.jsx(es,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[f==="REAL"&&g&&e.jsxs("div",{"data-energy-quick-summary":"true",style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:12},children:[e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #2D6A4F",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Gastando agora (Online)"}),e.jsxs("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:[w(g.liveCostPerHourBrl),"/hora"]}),e.jsxs("span",{style:{fontSize:"0.72rem",color:"#526058"},children:[e.jsx("strong",{children:g.onlineAssets})," ativos ligados · ",ws(g.liveWatts)," agora"]})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #D97706",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Ontem (dentro vs fora do expediente)"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:g.yesterday.hasData?w(g.yesterday.totalBrl):"Sem registro"}),g.yesterday.hasData&&e.jsxs("div",{"aria-hidden":"true",style:{height:6,borderRadius:999,background:"rgba(30,36,32,0.08)",overflow:"hidden",display:"flex"},children:[e.jsx("div",{style:{width:`${g.yesterday.totalKwh>0?g.yesterday.workKwh/g.yesterday.totalKwh*100:100}%`,background:"#2D6A4F"}}),e.jsx("div",{style:{width:`${g.yesterday.totalKwh>0?g.yesterday.afterHoursKwh/g.yesterday.totalKwh*100:0}%`,background:"#D97706"}})]}),e.jsx("span",{style:{fontSize:"0.72rem",color:"#526058"},children:g.yesterday.hasData?e.jsxs(e.Fragment,{children:["Expediente: ",e.jsx("strong",{children:w(g.yesterday.workBrl)})," · Fora:"," ",e.jsx("strong",{style:{color:"#B45309"},children:w(g.yesterday.afterHoursBrl)})]}):"Aguardando fechamento diário desta seleção"})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #0F766E",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Últimos 7 dias vs semana passada"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:w(g.thisWeek7d.totalBrl)}),e.jsx("span",{style:{fontSize:"0.72rem",color:"#526058"},children:g.lastWeek7d.hasData?e.jsxs(e.Fragment,{children:["Semana passada: ",e.jsx("strong",{children:w(g.lastWeek7d.totalBrl)}),g.weekDeltaPct!==null&&e.jsxs("strong",{style:{marginLeft:6,color:g.weekDeltaPct<=0?"#2D6A4F":"#B45309"},children:["(",g.weekDeltaPct>0?`+${g.weekDeltaPct}%`:`${g.weekDeltaPct}%`,")"]})]}):"Sem 14 dias completos de histórico ainda"})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #64748B",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Equipamentos desligados (Off)"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:w(g.offlineHistoricalCostBrl)}),e.jsxs("span",{style:{fontSize:"0.72rem",color:"#526058"},children:["Gasto deles em ",k===1?"24h":`${k}d`," · ",e.jsx("strong",{children:g.offlineAssets})," off agora (poupam ~",w(g.offlineSavedPerHourBrl),"/h)"]})]})]}),f==="REAL"?e.jsxs(ks,{"data-energy-kpis":"REAL",children:[e.jsxs(ke,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Total no período (",k===1?"24h":`${k}d`,")"]}),e.jsx("span",{className:"k-val",children:w(g?g.periodCostBrl:U.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[H(g?g.periodKwh:U.period_kwh,2)," kWh · Projeção ~",w(g?g.projectedMonthCostBrl:U.projected_month_cost_brl),"/mês"]})]}),e.jsxs(ke,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Dentro do expediente"]}),e.jsx("span",{className:"k-val",children:w(g?g.workCostBrl:Math.max(0,Number(U.period_cost_brl||0)-Number(U.after_hours_cost_brl||0)))}),e.jsxs("span",{className:"k-sub",children:[H(g?g.workKwh:Math.max(0,Number(U.period_kwh||0)-Number(U.after_hours_kwh||0)),2)," kWh · ",et]})]}),e.jsxs(ke,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:w(g?g.afterHoursCostBrl:U.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[H(g?g.afterHoursKwh:U.after_hours_kwh,2)," kWh (",H(g?g.afterHoursPct:U.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(ke,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência online agora"]}),e.jsx("span",{className:"k-val",children:Te(g?g.liveWatts:U.live_watts)}),e.jsx("span",{className:"k-sub",children:g?`${g.onlineMachines}/${g.totalMachines} PCs · ${g.onlineNet}/${g.totalNet} rede`:`${U.online_assets_count||0} ativo(s) ligado(s)`})]}),e.jsxs(ke,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Tarifa & CO₂"]}),e.jsxs("span",{className:"k-val",children:[H((g?g.periodKwh:Number(U.period_kwh||0))*Number(re.co2_kg_per_kwh||.0385),2)," kg"]}),e.jsxs("span",{className:"k-sub",children:[re.city_name||"Ipojuca - PE"," · ",w(re.effective_tariff_brl||1.125,3),"/kWh"]})]})]}):e.jsxs(ks,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(ke,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:Te(W.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[W.total_assets||0," equipamento(s) (",W.machines_count||0," PCs · ",W.network_devices_count||0," rede)"]})]}),e.jsxs(ke,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:w((Pe=W.per_hour)==null?void 0:Pe.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[H((_e=W.per_hour)==null?void 0:_e.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(ke,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:w((Ue=W.per_day)==null?void 0:Ue.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[H((ve=W.per_day)==null?void 0:ve.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(ke,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:w((st=W.per_month)==null?void 0:st.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[H((G=W.per_month)==null?void 0:G.kwh,1)," kWh/mês · ",re.utility_provider||"Neoenergia PE"]})]}),e.jsxs(ke,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[H((We=W.per_month)==null?void 0:We.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),f==="REAL"?U.after_hours_cost_brl>0?e.jsxs(wt,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(ar,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",et,"), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[w(U.estimated_monthly_savings_brl),"/mês"]})," (",H(U.after_hours_kwh*(k===30?1:30/k),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(wt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(or,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(wt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(br,{children:[e.jsxs(nt,{children:[e.jsx(kt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:f==="REAL"?`Curva de consumo real (${k===1?"últimas 24h":`últimos ${k} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:f==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(es,{children:f==="REAL"?Re.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(_r,{children:[e.jsx("div",{className:"bars",children:Re.slice(-24).map(r=>{const u=Math.max(4,Math.round(r.total_kwh/bt*100)),E=r.total_kwh>0?r.after_hours_kwh/r.total_kwh*u:0,N=Math.max(0,u-E);return e.jsxs("div",{className:"col",title:`${r.label}: ${H(r.total_kwh,3)} kWh (${w(r.cost_brl)}) · Expediente: ${H(r.work_kwh,3)} kWh · Fora: ${H(r.after_hours_kwh,3)} kWh`,children:[E>.5&&e.jsx("div",{className:"seg-after",style:{height:`${E}%`}}),N>.5&&e.jsx("div",{className:"seg-work",style:{height:`${N}%`}})]},r.key)})}),e.jsx("div",{className:"labels",children:Re.slice(-24).map((r,u,E)=>e.jsx("span",{className:"lbl",children:E.length<=12||u%2===0?r.label:""},r.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):Ne.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:Ne.slice(0,8).map(r=>{const u=Math.max(4,Math.round(r.installed_month_brl/tt*100));return e.jsxs(ts,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[_(r.unit_name),r.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[w(r.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${u}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[r.total_machines," PC(s) · ",r.total_network_devices," rede · ",Te(r.installed_watts)]}),e.jsxs("span",{children:[w(r.installed_hour_brl,3),"/h · ",w(r.installed_day_brl),"/dia"]})]})]},r.unit_id)})})})]}),e.jsxs(nt,{children:[e.jsxs(kt,{children:[e.jsxs("div",{children:[e.jsx("h3",{children:Se==="LOCALITY"?"Consumo por localidade (bairro)":f==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Clique em um item para filtrar · Tarifa: ",w(re.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(Zt,{children:[e.jsx("button",{type:"button",className:Se==="UNIT"?"active":"",onClick:()=>be("UNIT"),children:"Unidades"}),e.jsx("button",{type:"button",className:Se==="LOCALITY"?"active":"",onClick:()=>be("LOCALITY"),children:"Localidades"})]})]}),e.jsx(es,{children:Se==="LOCALITY"?le.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma localidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:(()=>{const r=Math.max(.01,...le.map(u=>f==="INSTALLED"?u.installedMonthBrl:u.periodCostBrl||u.liveWatts));return le.slice(0,8).map(u=>{const E=f==="INSTALLED"?u.installedMonthBrl:u.periodCostBrl>0?u.periodCostBrl:u.liveWatts,N=Math.max(3,Math.round(E/r*100)),L=f==="REAL"&&u.periodKwh>0?u.afterHoursKwh/u.periodKwh:0,ge=Math.max(0,N*(1-L)),v=Math.max(0,N*L);return e.jsxs(ts,{onClick:()=>{te(J===u.key?"ALL":u.key),y("ALL")},style:{cursor:"pointer"},title:`Clique para filtrar pela localidade ${u.label}`,children:[e.jsxs("div",{className:"top",children:[e.jsx("span",{className:"u-name",children:u.label}),e.jsx("span",{className:"u-val",children:f==="INSTALLED"?`${w(u.installedMonthBrl)}/mês`:`${w(u.periodCostBrl)} · ${w(u.liveCostPerHourBrl)}/h`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${ge}%`}}),v>.5&&e.jsx("div",{className:"fill-after",style:{width:`${v}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[u.unitsCount," unidade(s) · ",u.onlineAssets,"/",u.totalAssets," ligados (",ws(u.liveWatts),")"]}),e.jsxs("span",{children:["Fora exp.: ",w(u.afterHoursCostBrl)]})]})]},u.key)})})()}):Ne.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:Ne.slice(0,7).map(r=>{const u=f==="INSTALLED"?r.installed_month_brl:r.period_cost_brl>0?r.period_cost_brl:r.live_watts,E=Math.max(3,Math.round(u/tt*100)),N=f==="REAL"&&r.period_kwh>0?r.after_hours_kwh/r.period_kwh:0,L=Math.max(0,E*(1-N)),ge=Math.max(0,E*N),v=f==="INSTALLED"?r.top_installed_consumer:r.top_consumer,Oe=Number(r.live_watts||0)/1e3*Number(r.effective_tariff_brl||re.effective_tariff_brl||1.125);return e.jsxs(ts,{onClick:()=>y(de=>String(de)===String(r.unit_id)?"ALL":String(r.unit_id)),style:{cursor:"pointer"},title:`Clique para filtrar por ${_(r.unit_name)}`,children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[_(r.unit_name),r.is_24h&&e.jsx(lt,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:f==="INSTALLED"?`${H(r.installed_month_kwh,1)} kWh/mês`:r.period_cost_brl>0?`${w(r.period_cost_brl)} · ${w(Oe)}/h`:`${w(Oe)}/h (${Te(r.live_watts)})`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${L}%`}}),ge>.5&&e.jsx("div",{className:"fill-after",style:{width:`${ge}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[_(r.neighborhood)," ·"," ",f==="INSTALLED"?`${r.total_machines} PC(s) + ${r.total_network_devices} rede`:`${r.online_machines}/${r.total_machines} PCs ligados · ${Te(r.live_watts)}`]}),e.jsx("span",{children:v?`Maior: ${v.name}`:"Sem equipamentos"})]})]},r.unit_id)})})})]})]}),e.jsxs(nt,{"data-energy-units-table":"true",children:[e.jsx(kt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:f==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${k===1?"24h":`${k} dias`} + potência atual ligada`})]})}),e.jsx(Ls,{children:e.jsxs(Rs,{children:[e.jsx("thead",{children:f==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",k===1?"24h":`${k}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",k===1?"24h":`${k}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:Ne.map(r=>{var E,N,L;const u=f==="INSTALLED"?r.top_installed_consumer:r.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:_(r.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:_(r.neighborhood)})]}),f==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:r.total_machines})," PC(s) · ",e.jsx("strong",{children:r.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(lt,{$bg:r.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:r.is_24h?"#1D4ED8":"#166534",children:r.is_24h?"24h · 30d/mês":`${(E=r.schedule)==null?void 0:E.work_start_hour}h–${(N=r.schedule)==null?void 0:N.work_end_hour}h (${(L=r.schedule)==null?void 0:L.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Te(r.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:w(r.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[H(r.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:w(r.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[H(r.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:w(r.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[H(r.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:r.online_machines}),"/",r.total_machines," PCs ·"," ",e.jsx("strong",{children:r.online_network_devices}),"/",r.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Te(r.live_watts)})}),e.jsxs("td",{className:"num",children:[H(r.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(r.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:r.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:w(r.after_hours_cost_brl)}),r.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[H(r.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:u?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[u.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",Te(f==="INSTALLED"?u.installed_watts:u.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},r.unit_id)})})]})})]}),e.jsxs(nt,{"data-energy-consumers-table":"true",children:[e.jsxs(kt,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",qe.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(jr,{children:[e.jsx("span",{className:"ico",children:e.jsx(as,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:pe,onChange:r=>B(r.target.value)})]}),e.jsxs(Zt,{children:[e.jsx("button",{type:"button",className:z==="COST"?"active":"",onClick:()=>ce("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:z==="WATTS"?"active":"",onClick:()=>ce("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Ls,{children:qe.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(Rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:f==="INSTALLED"?"Potência típica":"Potência agora"}),f==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",k===1?"24h":`${k}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",k===1?"24h":`${k}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:qe.slice(0,40).map(r=>{const u=r.asset_type==="MACHINE"&&T,E=r.power_plan==="HIGH_PERFORMANCE"||r.power_plan==="ULTIMATE";return e.jsxs("tr",{className:u?"clickable":"",onClick:()=>{u&&T(r.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:r.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:r.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:vr(r)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:r.name}),e.jsx(lt,{$bg:r.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:r.is_online?"#166534":"#475569",children:r.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[r.subtitle||"—",r.cpu_tdp_watts?` · TDP ${r.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:_(r.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:r.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Ft,{size:10})," ",_(r.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(lt,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:yr[r.inferred_chassis]||r.inferred_chassis}),E&&e.jsx(lt,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Sr[r.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Er[r.estimation_source]||r.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Te(f==="INSTALLED"?r.installed_watts:r.live_watts)})}),f==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:w(r.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:w(r.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:w(r.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[H(r.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[H(r.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[H(r.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(r.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:r.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:w(r.after_hours_cost_brl)})})]})]},`${r.asset_type}-${r.asset_id}`)})})]})})]})]})]})}const $r=m.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,wr=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (max-width: 639px) {
    padding: 12px;
  }
`,kr=m.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Lr=m.div`
  display: flex;
  align-items: flex-end;
  gap: 10px;
  flex-wrap: wrap;

  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 0.71rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  select,
  input[type='date'] {
    height: 34px;
    border-radius: 6px;
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.78rem;
    padding: 0 10px;
    min-width: 148px;
  }

  @media (max-width: 639px) {
    width: 100%;
    label {
      flex: 1 1 calc(50% - 5px);
      min-width: 130px;
    }
    select,
    input[type='date'] {
      min-width: 0;
      width: 100%;
    }
  }
`,Rr=m.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  @media (max-width: 639px) {
    width: 100%;
    button {
      flex: 1;
      justify-content: center;
    }
  }
`,Cr=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 6px;
  border: 1px solid ${({theme:t})=>t.colors.brandPrimary};
  background: ${({theme:t})=>t.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    opacity: 0.92;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,Cs=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border-radius: 6px;
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({theme:t})=>t.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,Dr=m.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  .sec-title {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-right: 4px;
  }
`,Tr=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,theme:i})=>t?i.colors.brandPrimary:i.colors.borderStrong};
  background: ${({$active:t})=>t?"rgba(45, 106, 79, 0.11)":"transparent"};
  color: ${({$active:t,theme:i})=>t?i.colors.brandPrimary:i.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;
`,Ir=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-left: 4px solid ${({theme:t})=>t.colors.brandPrimary};
  border-radius: ${({theme:t})=>t.radius.lg};
  padding: 15px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.77rem;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .meta-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-size: 0.74rem;
    color: ${({theme:t})=>t.colors.textSecondary};

    strong {
      color: ${({theme:t})=>t.colors.textPrimary};
    }
  }
`,Pr=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Lt=m.div`
  padding: 14px 16px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 900px) {
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

    &:nth-child(2n) {
      border-right: none;
    }

    &:nth-last-child(-n + 2) {
      border-bottom: none;
    }
  }

  .k-label {
    font-size: 0.71rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$dot:t})=>t||"#2D6A4F"};
  }

  .k-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.42rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.72rem;
    color: ${({theme:t})=>t.colors.textMuted};
  }
`,dt=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Rt=m.div`
  padding: 13px 18px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  h3 {
    margin: 0;
    font-size: 0.88rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .tag {
    font-size: 0.7rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 999px;
    background: rgba(45, 106, 79, 0.11);
    color: #166534;
  }
`,ct=m.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Ds=m.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,Be=m.div`
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 3px;

  span.ms-lbl {
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  strong.ms-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.05rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  span.ms-hint {
    font-size: 0.69rem;
    color: ${({theme:t})=>t.colors.textMuted};
  }
`,Or=m.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,ht=m.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 8px;
`,pt=m.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.77rem;

  thead th {
    text-align: left;
    padding: 9px 11px;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: ${({theme:t})=>t.colors.textSecondary};
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 8px 11px;
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .num {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    text-align: right;
    white-space: nowrap;
  }
`,Fr=m.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,Br=m.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Mr=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function X(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function Ee(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function Mt(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function zs(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function C(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const zr={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function Us(t){return t.asset_type==="MACHINE"?ps(t.inferred_chassis||t.chassis_type||"DESKTOP"):zr[String(t.device_type||"").toUpperCase()]||"Rede"}function Ur(t,i){var B,z,ce,R;const a=new Set(i),D=t.sla||{},T=t.energy||{},p=t.printing||{},j=t.inventory_support||{},f=j.chassis_breakdown||{},k=(t.by_unit_consolidated||[]).map(x=>`<tr>
        <td><strong>${C(_(x.unit_name))}</strong></td>
        <td>${C(_(x.neighborhood))}</td>
        <td class="num">${x.online_machines}/${x.total_machines}</td>
        <td class="num">${x.desktops_count||0}D · ${x.laptops_count||0}NB${x.other_chassis_count?` · ${x.other_chassis_count}O`:""}</td>
        <td class="num">${x.online_network_devices}/${x.total_network_devices}</td>
        <td class="num">${Ee(x.availability_pct,1)}%</td>
        <td class="num">${C(X(x.energy_real_brl))}</td>
        <td class="num">${C(X(x.energy_installed_month_brl))}</td>
        <td class="num">${Number(x.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${x.open_alerts}</td>
      </tr>`).join(""),Q=a.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${Ee(D.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${f.desktops||0} Desk · ${f.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${D.online_network_devices||0} / ${D.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${D.open_alerts||0} / ${D.inactive_24h_count||0}</strong></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Unidade</th><th>Bairro</th><th class="num">PCs</th><th class="num">Desk/Note</th><th class="num">Rede</th><th class="num">Disp.</th>
              <th class="num">Energia Real</th><th class="num">Frota / Mês</th><th class="num">Páginas</th><th class="num">Alertas</th>
            </tr>
          </thead>
          <tbody>${k||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",J=(T.top_consumers||[]).slice(0,12).map(x=>`<tr>
        <td><strong>${C(_(x.name))}</strong></td>
        <td>${C(_(x.unit_name))}</td>
        <td>${C(Us(x))}</td>
        <td class="num">${Math.round(Number(x.live_watts||0))} W</td>
        <td class="num">${Ee(x.period_kwh,2)} kWh</td>
        <td class="num">${C(X(x.period_cost_brl))}</td>
      </tr>`).join(""),te=a.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${C(T.city_name||"Ipojuca - PE")} · ${C(T.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${Ee(T.real_kwh,2)} kWh (${C(X(T.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${C(X(T.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${C(X(T.installed_day_brl))} / ${C(X(T.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${C(X(T.effective_tariff_brl,3))}/kWh · ${Ee(T.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${J||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",Y=!!p.has_cost_configured,y=x=>x!=null?Number(x).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"—",Se=(p.by_printer||[]).slice(0,15).map(x=>{const ie=Number(x.snmp_color_pages_period||0)>0?`${Number(x.snmp_pages_period||0).toLocaleString("pt-BR")} <small style="color:#64748B">(P&amp;B ${Number(x.snmp_mono_pages_period||0).toLocaleString("pt-BR")} / Cor ${Number(x.snmp_color_pages_period||0).toLocaleString("pt-BR")})</small>`:Number(x.snmp_pages_period||0).toLocaleString("pt-BR");return`<tr>
          <td><strong>${C(_(x.name))}</strong>${x.is_color_printer?' <small style="color:#1D4ED8">[Cor]</small>':""}</td>
          <td>${C(_(x.unit_name))}</td>
          <td>${C(x.address)}</td>
          <td class="num">${x.min_toner_pct!==null&&x.min_toner_pct!==void 0?`${x.min_toner_pct}%`:"—"}</td>
          <td class="num">${x.jobs_count}</td>
          <td class="num">${Number(x.pages_total||0).toLocaleString("pt-BR")}</td>
          <td class="num"><strong>${ie}</strong></td>
          ${Y?`<td class="num">${x.cost_configured?C(y(x.estimated_cost_brl)):"—"}</td>`:""}
        </tr>`}).join(""),be=(p.by_user||[]).slice(0,15).map(x=>`<tr>
        <td><strong>${C(x.user_name)}</strong></td>
        <td>${C((x.machines||[]).join(", ")||"—")}</td>
        <td class="num">${x.jobs_count}</td>
        <td class="num"><strong>${Number(x.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),he=a.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Auditado (Agentes)</span><strong>${Number(p.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${Number(p.total_snmp_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(p.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          ${Y?`<div class="kpi"><span>Custo Estimado</span><strong>${C(y(p.total_estimated_cost_brl))}</strong></div>`:`<div class="kpi"><span>Usuários Auditados / Falhas</span><strong>${p.unique_users||0} / ${p.total_errors||0}</strong></div>`}
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th>${Y?'<th class="num">Custo (R$)</th>':""}</tr></thead>
          <tbody>${Se||`<tr><td colspan="${Y?8:7}">Sem impressões auditadas no período.</td></tr>`}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${be||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",$=(j.critical_machines||[]).slice(0,20).map(x=>`<tr>
        <td><strong>${C(x.hostname)}</strong></td>
        <td>${C(x.chassis_label||ps(x.chassis_type))}</td>
        <td>${C(_(x.unit_name))}</td>
        <td class="num">${x.ram_gb} GB</td>
        <td class="num">${x.disk_usage_pct}%</td>
        <td>${C((x.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),pe=a.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${f.desktops||0} Desktops · ${f.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${j.remote_sessions_count||0} / ${j.remote_tasks_count||0} / ${j.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${j.auto_shutdowns_count||0} / ${j.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${j.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${$||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
        </table>
      </section>`:"";return`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Relatório Executivo — Pulso RMM Ipojuca</title>
  <style>
    @page { size: A4; margin: 13mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", Arial, sans-serif; color: #1E2420; margin: 0; font-size: 11px; line-height: 1.4; }
    header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 3px solid #2D6A4F; padding-bottom: 10px; margin-bottom: 14px; }
    header h1 { margin: 0; font-size: 17px; color: #1B4332; }
    header .sub { font-size: 11px; color: #526158; margin-top: 2px; }
    header .meta { text-align: right; font-size: 10px; color: #475569; }
    .block { margin-bottom: 16px; page-break-inside: avoid; }
    h2 { font-size: 13px; color: #1B4332; border-left: 3px solid #2D6A4F; padding-left: 8px; margin: 0 0 8px; }
    h3 { font-size: 11px; color: #334155; margin: 10px 0 5px; }
    .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 10px; }
    .kpi { border: 1px solid #D8E2DC; background: #F7FAF8; border-radius: 5px; padding: 7px 9px; }
    .kpi span { display: block; font-size: 9px; text-transform: uppercase; color: #526158; font-weight: 700; }
    .kpi strong { display: block; font-size: 13px; color: #1E2420; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; margin-top: 4px; font-size: 10px; }
    th { background: #2D6A4F; color: #FFFFFF; text-align: left; padding: 5px 7px; font-weight: 700; }
    td { border-bottom: 1px solid #E2E8F0; padding: 5px 7px; }
    tr:nth-child(even) td { background: #FAFBF9; }
    .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
    footer { margin-top: 18px; border-top: 1px solid #CBD5E1; padding-top: 8px; font-size: 9px; color: #64748B; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Pulso RMM · Relatório Executivo de TI &amp; Saúde</h1>
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${C(_((B=t.filters)==null?void 0:B.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${C((z=t.period)==null?void 0:z.label)} (${C(Mt((ce=t.period)==null?void 0:ce.start_iso))} a ${C(Mt((R=t.period)==null?void 0:R.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${C(zs(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${C(t.generated_by)}</div>
    </div>
  </header>
  ${Q}
  ${te}
  ${he}
  ${pe}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function Wr({token:t,units:i=[]}){var Me,ze,g,U,W,re;const[a,D]=l.useState("30D"),[T,p]=l.useState(""),[j,f]=l.useState(""),[oe,k]=l.useState("ALL"),[Q,J]=l.useState("ALL"),[te,Y]=l.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[y,Se]=l.useState(null),[be,he]=l.useState(!0),[$,pe]=l.useState(!1),[B,z]=l.useState(null),ce=l.useMemo(()=>{const d=new Set;for(const S of i)S.neighborhood&&d.add(_(S.neighborhood));return[...d].sort(Ms)},[i]),R=l.useMemo(()=>{const d=oe==="ALL"?i:i.filter(S=>_(S.neighborhood||"").toLowerCase()===oe.toLowerCase());return gt(d,S=>S.name)},[i,oe]),x=l.useCallback(async()=>{if(t){he(!0),z(null);try{const d=await ye.getExecutiveReport(t,{preset:a,startDate:a==="CUSTOM"?T:null,endDate:a==="CUSTOM"?j:null,unitId:Q,neighborhood:oe});Se(d)}catch(d){z({err:!0,text:d.message||"Falha ao consolidar relatório executivo."})}finally{he(!1)}}},[t,a,T,j,Q,oe]);l.useEffect(()=>{a==="CUSTOM"&&(!T||!j)||x()},[x,a,T,j]);function ie(d){Y(S=>S.includes(d)?S.length===1?S:S.filter(me=>me!==d):[...S,d])}async function se(){if(!(!t||$)){pe(!0),z(null);try{const{blob:d,filename:S}=await ye.downloadExecutiveReportXlsx(t,{preset:a,startDate:a==="CUSTOM"?T:null,endDate:a==="CUSTOM"?j:null,unitId:Q,neighborhood:oe,sections:te}),me=window.URL.createObjectURL(d),le=document.createElement("a");le.href=me,le.download=S,document.body.appendChild(le),le.click(),le.remove(),setTimeout(()=>window.URL.revokeObjectURL(me),5e3),z({err:!1,text:`Planilha Excel (${S}) gerada e registrada na trilha de auditoria.`})}catch(d){z({err:!0,text:d.message||"Falha ao exportar Excel (.xlsx)."})}finally{pe(!1)}}}async function ne(){var me,le;if(!y)return;z(null);try{await ye.auditExecutiveReportExport(t,{format:"PDF",preset:((me=y.period)==null?void 0:me.preset)||a,scope:((le=y.filters)==null?void 0:le.scope_label)||"Rede completa",sections:te})}catch{}const d=Ur(y,te),S=window.open("","_blank","width=960,height=760");if(!S){z({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}S.document.open(),S.document.write(d),S.document.close(),S.focus(),setTimeout(()=>{try{S.print()}catch{}},350),z({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const Z=(y==null?void 0:y.sla)||{},O=(y==null?void 0:y.energy)||{},M=(y==null?void 0:y.printing)||{},V=(y==null?void 0:y.inventory_support)||{},K=V.chassis_breakdown||{},Le=(y==null?void 0:y.by_unit_consolidated)||[];return e.jsxs($r,{"data-executive-reports":"true",children:[e.jsxs(wr,{children:[e.jsxs(kr,{children:[e.jsxs(Lr,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:a,onChange:d=>D(d.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),a==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:T,onChange:d=>p(d.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:j,onChange:d=>f(d.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:oe,onChange:d=>{k(d.target.value),J("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),ce.map(d=>e.jsx("option",{value:d,children:d},d))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:Q,onChange:d=>J(d.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",R.length,")"]}),R.map(d=>e.jsx("option",{value:d.id,children:_(d.name)},d.id))]})]})]}),e.jsxs(Rr,{children:[e.jsx(Cs,{type:"button",onClick:x,disabled:be,title:"Recarregar relatório",children:e.jsx(hs,{size:14})}),e.jsxs(Cs,{type:"button","data-report-export":"PDF",disabled:!y||be,onClick:ne,children:[e.jsx(os,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(Cr,{type:"button","data-report-export":"XLSX",disabled:!y||be||$,onClick:se,children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:$?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Dr,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),Mr.map(d=>{const S=te.includes(d.key);return e.jsxs(Tr,{type:"button","data-report-section":d.key,$active:S,onClick:()=>ie(d.key),children:[e.jsx("span",{children:S?"✓":"+"}),e.jsx("span",{children:d.label})]},d.key)})]})]}),B&&e.jsx(Br,{$err:B.err,children:B.text}),be&&!y?e.jsx(dt,{children:e.jsx(ct,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):y?e.jsxs(e.Fragment,{children:[e.jsxs(Ir,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",_((Me=y.filters)==null?void 0:Me.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(ze=y.period)==null?void 0:ze.label})," (",Mt((g=y.period)==null?void 0:g.start_iso)," a"," ",Mt((U=y.period)==null?void 0:U.end_iso),") · ",((W=y.filters)==null?void 0:W.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:_(y.generated_by)})]}),e.jsx("span",{children:zs(y.generated_at)})]})]}),e.jsxs(Pr,{children:[e.jsxs(Lt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[Ee(Z.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[K.desktops||0," Desk · ",K.laptops||0," Note · ",Z.online_network_devices||0,"/",Z.total_network_devices||0," Rede"]})]}),e.jsxs(Lt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:X(O.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[Ee(O.real_kwh,1)," kWh · Frota: ",X(O.installed_month_brl),"/mês"]})]}),e.jsxs(Lt,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(M.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[M.total_jobs||0," trabalho(s) · ",M.unique_users||0," usuário(s)"]})]}),e.jsxs(Lt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(V.remote_sessions_count||0)+(V.remote_tasks_count||0)+(V.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[V.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),te.includes("SLA")&&e.jsxs(dt,{"data-report-preview":"SLA",children:[e.jsxs(Rt,{children:[e.jsxs("h3",{children:[e.jsx(cs,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[Z.open_alerts||0," alerta(s) aberto(s) · ",Z.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(ct,{children:e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:Le.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):Le.map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:_(d.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:_(d.neighborhood)}),e.jsxs("td",{className:"num",children:[d.online_machines,"/",d.total_machines]}),e.jsxs("td",{className:"num",children:[d.desktops_count||0,"D · ",d.laptops_count||0,"NB",d.other_chassis_count?` · ${d.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[d.online_network_devices,"/",d.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:d.availability_pct>=90?"#166534":"#B45309"},children:[Ee(d.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:X(d.energy_real_brl)}),e.jsx("td",{className:"num",children:X(d.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(d.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:d.open_alerts})]},d.unit_id))})]})})})]}),te.includes("ENERGY")&&e.jsxs(dt,{"data-report-preview":"ENERGY",children:[e.jsxs(Rt,{children:[e.jsxs("h3",{children:[e.jsx(zt,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[_(O.city_name)," · ",X(O.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(ct,{children:[e.jsxs(Ds,{children:[e.jsxs(Be,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(O.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(Be,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(re=y.period)==null?void 0:re.label,")"]}),e.jsx("strong",{className:"ms-val",children:X(O.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[Ee(O.real_kwh,2)," kWh · ",Ee(O.co2_kg,2)," kg CO₂"]})]}),e.jsxs(Be,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:X(O.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",X(O.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(Be,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[X(O.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[X(O.installed_hour_brl),"/h · ",X(O.installed_day_brl),"/dia"]})]})]}),(O.top_consumers||[]).length>0&&e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:O.top_consumers.slice(0,10).map((d,S)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:_(d.name)}),e.jsx("td",{style:{color:"#64748B"},children:_(d.unit_name)}),e.jsx("td",{children:Us(d)}),e.jsxs("td",{className:"num",children:[Math.round(Number(d.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:Ee(d.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:X(d.period_cost_brl)})]},`${d.asset_type}-${d.id||S}`))})]})})]})]}),te.includes("PRINTING")&&e.jsxs(dt,{"data-report-preview":"PRINTING",children:[e.jsxs(Rt,{children:[e.jsxs("h3",{children:[e.jsx(os,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(is,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(ct,{children:e.jsxs(Or,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("span",{children:["Ranking por Impressora (",(M.by_printer||[]).length,")"]}),M.has_cost_configured&&e.jsxs("span",{style:{color:"#2D6A4F",fontVariantNumeric:"tabular-nums"},children:["Total estimado: ",Number(M.total_estimated_cost_brl||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})]})]}),e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Agentes"}),e.jsx("th",{className:"num",children:"Real (SNMP)"}),M.has_cost_configured&&e.jsx("th",{className:"num",children:"Custo (R$)"})]})}),e.jsx("tbody",{children:(M.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:M.has_cost_configured?6:5,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):M.by_printer.slice(0,10).map((d,S)=>e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:700},children:[_(d.name),d.is_color_printer&&e.jsx("span",{style:{marginLeft:5,fontSize:"0.6rem",color:"#1D4ED8",fontWeight:700},children:"Cor"})]}),e.jsx("td",{style:{color:"#64748B"},children:_(d.unit_name)}),e.jsx("td",{className:"num",children:d.min_toner_pct!==null&&d.min_toner_pct!==void 0?`${d.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",children:Number(d.pages_total||0).toLocaleString("pt-BR")}),e.jsxs("td",{className:"num",style:{fontWeight:700},children:[Number(d.snmp_pages_period||0).toLocaleString("pt-BR"),Number(d.snmp_color_pages_period||0)>0&&e.jsxs("div",{style:{fontSize:"0.62rem",fontWeight:500,color:"#64748B"},children:["P&B ",Number(d.snmp_mono_pages_period||0).toLocaleString("pt-BR")," · Cor ",Number(d.snmp_color_pages_period||0).toLocaleString("pt-BR")]})]}),M.has_cost_configured&&e.jsx("td",{className:"num",style:{fontWeight:700,color:"#2D6A4F"},children:d.cost_configured?Number(d.estimated_cost_brl||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"—"})]},`${d.device_id||d.name}-${S}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(M.by_user||[]).length,")"]}),e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(M.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):M.by_user.slice(0,10).map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:d.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(d.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:d.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(d.pages_total||0).toLocaleString("pt-BR")})]},d.user_name))})]})})]})]})})]}),te.includes("INVENTORY")&&e.jsxs(dt,{"data-report-preview":"INVENTORY",children:[e.jsxs(Rt,{children:[e.jsxs("h3",{children:[e.jsx(Bs,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(ns,{size:11,style:{verticalAlign:"middle",marginRight:4}}),K.desktops||0," Desktop(s) · ",K.laptops||0," Notebook(s)",(K.mini_pcs||0)+(K.all_in_ones||0)+(K.servers||0)>0?` · ${(K.mini_pcs||0)+(K.all_in_ones||0)+(K.servers||0)} outro(s)`:""]})]}),e.jsxs(ct,{children:[e.jsxs(Ds,{children:[e.jsxs(Be,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[K.desktops||0," / ",K.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",V.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(Be,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:V.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(Be,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[V.remote_tasks_count||0," / ",V.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(Be,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[V.auto_shutdowns_count||0," / ",V.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(V.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(V.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):V.critical_machines.slice(0,15).map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:d.hostname}),e.jsx("td",{children:d.chassis_label||ps(d.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:_(d.unit_name)}),e.jsxs("td",{className:"num",children:[d.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[d.disk_usage_pct,"%"]}),e.jsx("td",{children:(d.hardware_flags||[]).map(S=>e.jsx(Fr,{$tone:S.includes("Disco")||S.includes("Temperatura")?"crit":"warn",children:S},S))})]},d.id))})]})})]})]})]}):null]})}const Hr=m.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:t})=>t.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 16px 20px 32px;
    gap: 14px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 28px;
    gap: 12px;
  }
`,Gr=m.div`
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
`,Ke=m.button`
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
`,Vr=m.div`
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 639px) {
    gap: 14px;
  }
`,Ct=m.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:i})=>t?i.colors.textPrimary:i.colors.textSecondary};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
  flex-shrink: 0;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: ${({$active:t,theme:i})=>t?i.colors.brandPrimary:"transparent"};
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
    color: ${({$active:t,theme:i})=>t?i.colors.brandPrimary:i.colors.textSecondary};
  }
`,Yr=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;m.div`
  padding: 14px 18px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 820px) {
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

    &:nth-child(2n) {
      border-right: none;
    }

    &:nth-last-child(-n + 2) {
      border-bottom: none;
    }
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
`;const Dt=m.button`
  padding: 14px 18px;
  border: none;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({$active:t,theme:i})=>t?"rgba(45, 106, 79, 0.08)":i.colors.bgSurface};
  box-shadow: ${({$active:t,theme:i})=>t?`inset 0 -2px 0 ${i.colors.brandPrimary}`:"none"};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
  cursor: pointer;
  color: inherit;
  font-family: inherit;
  transition: background 140ms ease, box-shadow 140ms ease;

  &:last-child {
    border-right: none;
  }

  &:hover {
    background: ${({$active:t,theme:i})=>t?"rgba(45, 106, 79, 0.11)":i.colors.bgSurfaceSubtle};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: -2px;
  }

  @media (max-width: 820px) {
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

    &:nth-child(2n) {
      border-right: none;
    }

    &:nth-last-child(-n + 2) {
      border-bottom: none;
    }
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
`,Kr=m.div`
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  gap: 2px;

  button {
    height: 28px;
    padding: 0 10px;
    border: none;
    border-radius: 5px;
    background: transparent;
    color: ${({theme:t})=>t.colors.textSecondary};
    font-family: ${({theme:t})=>t.fonts.sans};
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 140ms ease, color 140ms ease;

    &[data-active='true'] {
      background: ${({theme:t})=>t.colors.bgSurface};
      color: ${({theme:t})=>t.colors.textPrimary};
      box-shadow: 0 1px 2px rgba(20, 26, 22, 0.08);
    }

    &:hover:not([data-active='true']) {
      color: ${({theme:t})=>t.colors.textPrimary};
    }
  }
`,qr=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.74rem;
  color: ${({theme:t})=>t.colors.textSecondary};

  .afs-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .afs-right {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-variant-numeric: tabular-nums;
  }

  .afs-clear {
    border: none;
    background: transparent;
    padding: 0;
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.brandPrimary};
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
`,mt=m.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({theme:t})=>t.colors.textPrimary};
  font-size: 0.71rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: ${({theme:t})=>t.colors.brandPrimary};
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  }
`,Xr=m.div`
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  .ag-row {
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr) 120px 150px;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    background: ${({theme:t})=>t.colors.bgSurface};
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    border-radius: ${({theme:t})=>t.radius.sm};
    font-size: 0.76rem;

    @media (max-width: 820px) {
      grid-template-columns: 1fr;
      gap: 4px;
    }
  }

  .ag-msg {
    font-weight: 500;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .ag-metric {
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-top: 1px;
  }

  .ag-time {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.71rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    text-align: right;
    white-space: nowrap;

    @media (max-width: 820px) {
      text-align: left;
    }
  }
`,Qr={CPU_USAGE_PCT:"Uso de CPU",CPU:"Uso de CPU",RAM_USAGE_PCT:"Uso de RAM",RAM:"Uso de RAM",DISK_USAGE_PCT:"Uso de Disco",DISK:"Uso de Disco",TEMPERATURE_C:"Temperatura",TEMP:"Temperatura",INACTIVITY_24H:"Inatividade >24h",OFFLINE:"Offline",OFFLINE_24H:"Offline >24h",SPOOLER_DOWN:"Spooler parado",PRINTER_TONER:"Toner / Suprimento",PRINTER_ERROR:"Erro de impressora",NETWORK_DEVICE:"Ativo de rede",HARDWARE_CHANGE:"Alteração de hardware",TELEMETRY:"Telemetria"};function ut(t){const i=String(t||"").trim().toUpperCase();return i?Qr[i]||i.replace(/_/g," "):"Telemetria"}const Ts=m.div`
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

  @media (max-width: 639px) {
    .search-box {
      min-width: 100%;
    }
    select {
      flex: 1 1 calc(50% - 4px);
      min-width: 130px;
    }
  }
`,Jr=m.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 3px;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
`,Zr=m.button`
  height: 26px;
  padding: 0 10px;
  border-radius: 5px;
  border: none;
  background: ${({$active:t,theme:i})=>t?i.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:t,theme:i})=>t?i.colors.brandPrimary:i.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;

  &:hover {
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,ea=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid rgba(45, 106, 79, 0.28);
  background: rgba(45, 106, 79, 0.06);

  .amb-info {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    min-width: 0;
    font-size: 0.78rem;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .amb-ico {
    color: ${({theme:t})=>t.colors.brandPrimary};
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  .amb-host {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-weight: 700;
    color: ${({theme:t})=>t.colors.brandPrimary};
  }

  .amb-meta {
    font-size: 0.73rem;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .amb-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
`,ta=m.button`
  border: none;
  background: transparent;
  padding: 0;
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: inherit;
  font-weight: 700;
  color: ${({$muted:t,theme:i})=>t?i.colors.textSecondary:i.colors.brandPrimary};
  cursor: pointer;
  text-align: left;

  &:hover {
    color: ${({theme:t})=>t.colors.brandPrimaryHover||t.colors.brandPrimary};
    text-decoration: underline;
  }
`,sa=m.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`,ra=m.button`
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 7px;
  border-radius: 999px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  color: ${({theme:t})=>t.colors.textSecondary};
  font-family: ${({theme:t})=>t.fonts.sans};
  font-size: 0.65rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({theme:t})=>t.colors.brandPrimary};
    background: rgba(45, 106, 79, 0.08);
    color: ${({theme:t})=>t.colors.brandPrimary};
  }
`,aa=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid rgba(180, 83, 9, 0.28);
  background: rgba(180, 83, 9, 0.08);
  color: #92400e;
  font-size: 0.78rem;
  font-weight: 600;
`,oa=m.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  .date-grp {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  input[type='date'] {
    height: 32px;
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    border-radius: ${({theme:t})=>t.radius.sm};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.75rem;
    font-family: ${({theme:t})=>t.fonts.mono};
    padding: 0 8px;

    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.brandPrimary};
    }
  }
`,ia=m.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,na=m.button`
  height: 26px;
  padding: 0 8px;
  border-radius: 5px;
  border: none;
  background: ${({$active:t,theme:i})=>t?i.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:t,theme:i})=>t?i.colors.brandPrimary:i.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;

  &:hover {
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,Is=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid ${({$valid:t})=>t?"#BBF7D0":"#FECACA"};
  background: ${({$valid:t})=>t?"#F0FDF4":"#FEF2F2"};
  color: ${({$valid:t})=>t?"#166534":"#991B1B"};
  font-size: 0.77rem;
  font-weight: 600;

  .cb-meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.7rem;
    font-weight: 600;
  }
`,Ps=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Os=m.div`
  width: 100%;
  overflow-x: auto;
`,ss=m.table`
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
`,Ie=m.span`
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
`,fe=m.button`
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
`,la=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};

  .aat-info {
    font-size: 0.76rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    strong {
      color: ${({theme:t})=>t.colors.textPrimary};
    }
  }

  .aat-btns {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
`,da=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 9px 14px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid rgba(100, 116, 139, 0.28);
  background: rgba(248, 250, 252, 0.96);
  color: #334155;
  font-size: 0.76rem;

  .nib-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
`,ca=m.div`
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,ha=m.div`
  width: min(470px, 100%);
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22);
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  h3 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  p {
    margin: 0;
    font-size: 0.8rem;
    line-height: 1.48;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .cm-note {
    padding: 9px 11px;
    border-radius: 7px;
    border: 1px solid rgba(180, 83, 9, 0.26);
    background: rgba(180, 83, 9, 0.08);
    color: #92400e;
    font-size: 0.74rem;
    line-height: 1.42;
  }

  .cm-foot {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  }
`,rs=m.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,pa=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  font-size: 0.74rem;
  color: ${({theme:t})=>t.colors.textSecondary};

  .footer-meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .cat-count {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,ma=m.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,Fs=m.div`
  margin-top: 2px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,ua=m.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function xt(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?"—":i.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const Tt={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_REMOVED_TO_REVOKED:"Estação movida para Revogados",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário",PRINT_QUEUE_ENTRY_DISMISSED:"Erro de fila de impressão excluído"};function ls(t){if(!t)return"—";const i=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return i?i==="::1"?"127.0.0.1":i:"—"}function ds(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const i=JSON.parse(t);return i&&typeof i=="object"?i:{}}catch{return{}}return{}}function It(t,i){const a=ds(t==null?void 0:t.details_json),D=[t==null?void 0:t.machine_ip,a==null?void 0:a.machine_ip,t!=null&&t.machine_id?i==null?void 0:i.get(Number(t.machine_id)):null];for(const T of D){const p=ls(T);if(p&&p!=="—"&&p!=="0.0.0.0"&&p!=="127.0.0.1")return p}return null}function xa(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function ga(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":xa(t)?"Rede interna":"NAT / Internet"}function fa(t){const i=Math.max(0,Math.round(Number(t||0)));if(i<60)return`${i}s`;const a=Math.floor(i/60),D=i%60;return a<60?`${a}m ${D}s`:`${Math.floor(a/60)}h ${a%60}m`}function Pt(t=""){const i=String(t).toUpperCase();return i.startsWith("REMOTE_SESSION")||i.startsWith("REMOTE_RECORDING")||i==="REMOTE_PASSWORD_ROTATED"||i==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:i.startsWith("SECURITY_")||i.startsWith("AUDIT_")||i.startsWith("ENDPOINT_POLICY")||i.startsWith("ENDPOINT_CATEGORY")||i.includes("FAILED")||i.includes("REVOKED")||i.includes("CONFLICT")||i.includes("ERROR")?i==="AUDIT_CHAIN_VERIFIED"||i==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:i.startsWith("REMOTE_TASK")||i.startsWith("AGENT_OTA")||i.startsWith("AGENT_POWER")||i==="MANUAL_TELEMETRY_REFRESH"||i.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:i.startsWith("USER_")||i.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function Ot(t,i=""){if(!t)return"—";let a=t;if(typeof t=="string")try{a=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof a!="object"||a===null)return String(a);const D=String(i||"").toUpperCase();if(D==="REMOTE_SESSION_STARTED"){const p=[];return a.rustdesk_id&&p.push(`RustDesk ID ${a.rustdesk_id}`),a.reason?p.push(`Motivo: ${a.reason}`):p.push("Acesso remoto desassistido"),(a.unit_name||a.sector_name)&&p.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),a.session_uuid&&p.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),p.join(" · ")}if(D==="REMOTE_SESSION_ENDED"){const p=[];return a.duration_seconds!==void 0&&a.duration_seconds!==null&&p.push(`Duração: ${fa(a.duration_seconds)}`),a.ended_by==="RUSTDESK_CLOSED"?p.push("Encerrado ao fechar RustDesk"):a.ended_by==="DASHBOARD_OPERATOR"&&p.push("Encerrado pelo painel"),a.password_rotation_requested&&p.push("Rotação de senha solicitada"),(a.unit_name||a.sector_name)&&p.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),p.join(" · ")||"Sessão remota encerrada"}if(D==="REMOTE_PASSWORD_ROTATED"){const p=[];return p.push(a.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),a.rustdesk_id&&p.push(`RustDesk ID ${a.rustdesk_id}`),(a.unit_name||a.sector_name)&&p.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),(Number(a.unattended_ready)===1||a.unattended_ready===!0)&&p.push("Acesso desassistido pronto"),p.join(" · ")}if(D==="REMOTE_CONFIG_UPDATED"){const p=[];return a.server_host&&p.push(`Servidor ${a.server_host}`),a.default_access_mode&&p.push(`Modo: ${a.default_access_mode==="UNATTENDED"?"Desassistido":a.default_access_mode}`),a.recording_enabled!==void 0&&p.push(Number(a.recording_enabled)||a.recording_enabled===!0?`Gravação ativa (${a.recording_retention_days||30}d)`:"Gravação desativada"),p.push(Number(a.is_enabled)||a.is_enabled===!0?"Acesso ativo":"Acesso desativado"),p.join(" · ")}if(D==="REMOTE_RECORDING_VIEWED"){const p=["Reprodução auditada no player"];return a.session_operator_name&&p.push(`Sessão de ${a.session_operator_name}`),a.frame_count&&p.push(`${a.frame_count} quadro(s)`),a.session_uuid&&p.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),p.join(" · ")}if(D==="REMOTE_RECORDING_EXPORTED"){const p=[`Exportação ${String(a.format||"webm").toUpperCase()}`];return a.frame_count&&p.push(`${a.frame_count} quadro(s)`),a.session_uuid&&p.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),p.join(" · ")}if(D==="REMOTE_RECORDING_VERIFIED"){const j=[a.valid===!0||Number(a.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return a.total_frames&&j.push(`${a.verified_frames||0}/${a.total_frames} quadros`),a.session_uuid&&j.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),j.join(" · ")}if(D==="SECURITY_RECORDING_POLICY_WEAKENED")return a.summary?`Alerta anti-sabotagem: ${a.summary}`:Array.isArray(a.changes)&&a.changes.length>0?`Alerta anti-sabotagem: ${a.changes.map(p=>`${p.label||p.field}: ${p.before} → ${p.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(D==="AUDIT_CHAIN_VERIFIED"){const j=a.valid===!0||Number(a.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${a.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${a.first_broken_id||"?"}`;return a.chain_head_hash?`${j} · Selo ${String(a.chain_head_hash).slice(0,14)}…`:j}if(D==="AUDIT_LOG_EXPORTED"){const j=[`Exportação forense ${String(a.format||"csv").toUpperCase()}`,`${a.row_count||0} registro(s)`];return a.export_sha256&&j.push(`SHA-256 ${String(a.export_sha256).slice(0,14)}…`),j.join(" · ")}if(D==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const p=Number(a.pending_frames_count||0),j=Number(a.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${p} vídeo(s) pendente(s) (${j} MB em quadros brutos)`}if(D==="REMOTE_RECORDING_PURGED")return`${a.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${a.session_uuid?` · Sessão ${String(a.session_uuid).slice(0,8)}`:""}`;if(a.task_title&&a.output_summary)return`${a.task_title} (${a.status||"OK"}): ${String(a.output_summary).slice(0,160)}`;if(a.task_title&&a.task_code)return`${a.task_title} (${a.task_code}) · ${a.task_id||""}`.replace(/\s*·\s*$/,"");const T=Object.entries(a).filter(([,p])=>p!=null&&p!=="").slice(0,5).map(([p,j])=>{const f=typeof j=="object"?JSON.stringify(j):String(j);return`${p}: ${f}`});return T.length>0?T.join(" · "):"—"}function ya({token:t,units:i=[],allMachines:a=[],alerts:D=[],networkAlerts:T=[],currentUser:p,latestAuditEvent:j=null,auditTargetRequest:f=null,onConsumeAuditTarget:oe=null,initialTab:k=null,onConsumeInitialTab:Q=null,energySyncNonce:J=0,unseenAlertsCount:te=0,onMarkAlertsSeen:Y,onOpenMachineInMap:y,onOpenEnergySettings:Se,onOpenPowerSchedules:be,onRefreshFleet:he}){var As;const $=(p==null?void 0:p.role)==="ADMIN_N2",pe=(p==null?void 0:p.role)==="DEMO",[B,z]=l.useState(()=>$&&(f!=null&&f.machineId)?"AUDIT":"ALERTS"),[ce,R]=l.useState(""),[x,ie]=l.useState("ALL"),[se,ne]=l.useState("ALL"),[Z,O]=l.useState("ALL"),[M,V]=l.useState("ALL"),[K,Le]=l.useState(()=>{try{return window.localStorage.getItem("pulso_alerts_view_mode")||"GROUPED"}catch{return"GROUPED"}}),[Me,ze]=l.useState({});l.useEffect(()=>{try{window.localStorage.setItem("pulso_alerts_view_mode",K)}catch{}},[K]),l.useEffect(()=>{if(k){if(k==="REPORTS"&&pe){Q==null||Q();return}if(k==="AUDIT"&&!$){Q==null||Q();return}z(k),Q==null||Q()}},[k,pe,$,Q]);const[g,U]=l.useState([]),[W,re]=l.useState(0),[d,S]=l.useState(!1),[me,le]=l.useState(null),[Re,et]=l.useState(0),[Ne,qe]=l.useState(!1),[ft,bt]=l.useState(!1),[tt,Pe]=l.useState(""),[_e,Ue]=l.useState(""),[ve,st]=l.useState(""),[G,We]=l.useState("ALL"),[r,u]=l.useState(()=>$&&(f!=null&&f.machineId)?String(f.machineId):"ALL"),[E,N]=l.useState(()=>$&&(f!=null&&f.machineId)?f:null),[L,ge]=l.useState([]),[v,Oe]=l.useState("ALL"),[de,He]=l.useState(""),[ue,_t]=l.useState(""),[Ws,jt]=l.useState("ALL"),[Ut,ms]=l.useState(!1),[Ae,yt]=l.useState(null),[Xe,us]=l.useState(!1),[xs,Et]=l.useState(""),[Hs,St]=l.useState(!1),[Wt,gs]=l.useState(!1),[fs,Qe]=l.useState(""),[bs,rt]=l.useState([]),[_s,js]=l.useState(null),Ge=1e4,ys=Math.max(W,g.length),Ht=Math.min(ys,Ge),Nt=l.useRef(0),at=l.useRef(new Set),Gt=l.useRef(null),Es=100,ot=l.useCallback(s=>{if(!s||s==="ALL")return{userId:null,actorEmail:""};if(s.startsWith("id:")){const o=Number(s.slice(3));return{userId:Number.isFinite(o)&&o>0?o:null,actorEmail:""}}return s.startsWith("email:")?{userId:null,actorEmail:s.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),Gs=l.useCallback(s=>{if(jt(s),s==="ALL"){He(""),_t("");return}const o=new Date,n=A=>`${A.getFullYear()}-${String(A.getMonth()+1).padStart(2,"0")}-${String(A.getDate()).padStart(2,"0")}`,c=n(o),b=new Date(o);s==="7D"?b.setDate(b.getDate()-6):s==="30D"&&b.setDate(b.getDate()-29),He(n(b)),_t(c)},[]),Vt=l.useCallback(async()=>{if(!(!t||!$))try{const s=await ye.getAuditActors(t);Array.isArray(s==null?void 0:s.actors)&&ge(gt(s.actors,o=>o.name))}catch{}},[t,$]);l.useEffect(()=>{$&&Vt()},[$,Vt]),l.useEffect(()=>{!$||!(f!=null&&f.machineId)||(z("AUDIT"),u(String(f.machineId)),N(f),Oe("ALL"),He(""),_t(""),jt("ALL"),We("ALL"),Ue(""),st(""),oe==null||oe())},[$,f,oe]);const Vs=l.useMemo(()=>{const s=new Map;for(const n of i||[])n!=null&&n.id&&s.set(Number(n.id),_(n.name||`Unidade #${n.id}`));const o=new Map;for(const n of a||[]){if(!(n!=null&&n.id))continue;const c=s.get(Number(n.unit_id))||_(n.unit_name||"Sem unidade");o.has(c)||o.set(c,[]),o.get(c).push(n)}return Array.from(o.entries()).sort(([n],[c])=>Ms(n,c)).map(([n,c])=>({unitName:n,machines:gt(c,b=>b.hostname||"")}))},[i,a]),ae=l.useMemo(()=>{if(r==="ALL")return null;const s=Number(r),o=(a||[]).find(n=>Number(n.id)===s);return o||(E&&Number(E.machineId)===s?{id:s,hostname:E.hostname||`Estação #${s}`,ip_address:E.ipAddress||"",unit_name:E.unitName||"",sector_name:E.sectorName||""}:{id:s,hostname:`Estação #${s}`,ip_address:"",unit_name:"",sector_name:""})},[r,a,E]),Yt=l.useMemo(()=>r==="ALL"?null:(a||[]).find(s=>Number(s.id)===Number(r)&&!Number(s.is_revoked))||null,[r,a]),Ys=!!(ae&&Number(ae.is_revoked)),Kt=l.useCallback((s,o)=>{const n=a||[];let c=s!=null&&s.machine_id&&n.find(I=>Number(I.id)===Number(s.machine_id))||null;if(!c&&o&&o!=="—"){const I=String(o).trim().toLowerCase();c=n.find(h=>!Number(h.is_revoked)&&String(h.hostname||"").trim().toLowerCase()===I)||n.find(h=>String(h.hostname||"").trim().toLowerCase()===I)||null}const b=!!(c&&Number(c.is_revoked));return{machine:c,isActive:!!(c&&!b),isRevoked:b}},[a]),Ks=l.useCallback((s,o)=>{var n;Qe(""),s!=null&&s.machine_id?(u(String(s.machine_id)),N({machineId:Number(s.machine_id),hostname:o&&o!=="—"?o:`Estação #${s.machine_id}`})):o&&o!=="—"&&(u("ALL"),N(null),Ue(o)),(n=Gt.current)==null||n.scrollIntoView({behavior:"smooth",block:"nearest"})},[]),qs=l.useCallback((s,o)=>{var I;const{machine:n,isActive:c,isRevoked:b}=Kt(s,o);if(c&&y){Qe(""),y(n);return}const A=_(o||`Estação #${(s==null?void 0:s.machine_id)||""}`);Qe(b?`A estação ${A} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`:`A estação ${A} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`),s!=null&&s.machine_id?(u(String(s.machine_id)),N({machineId:Number(s.machine_id),hostname:A})):o&&o!=="—"&&(u("ALL"),N(null),Ue(o)),(I=Gt.current)==null||I.scrollIntoView({behavior:"smooth",block:"nearest"})},[Kt,y]);l.useEffect(()=>{const s=setTimeout(()=>{st(_e.trim())},220);return()=>clearTimeout(s)},[_e]);const Je=l.useMemo(()=>{const s=new Map;for(const o of a||[])o!=null&&o.id&&(o!=null&&o.ip_address)&&s.set(Number(o.id),o.ip_address);return s},[a]),Ve=p!=null&&p.id?`rmm.lastSeenAuditId.${p.id}`:"rmm.lastSeenAuditId.anon",[$e,vt]=l.useState(()=>{try{const s=window.localStorage.getItem(Ve),o=Number(s);return Number.isFinite(o)&&o>0?o:null}catch{return null}});l.useEffect(()=>{try{const s=window.localStorage.getItem(Ve),o=Number(s);vt(Number.isFinite(o)&&o>0?o:null),rt([])}catch{vt(null),rt([])}},[Ve]);const Ce=l.useMemo(()=>{const s=g.reduce((o,n)=>Math.max(o,Number(n.id||0)),0);return Math.max(s,Number(Re||0))},[g,Re]);l.useEffect(()=>{if(!(!$||Ce<=0)&&$e===null){vt(Ce),rt([]);try{window.localStorage.setItem(Ve,String(Ce))}catch{}}},[$,Ce,$e,Ve]),l.useEffect(()=>{if(!(!$||B!=="AUDIT"||Ce<=0)&&(rt([]),$e===null||Ce>$e)){vt(Ce);try{window.localStorage.setItem(Ve,String(Ce))}catch{}}},[$,B,Ce,$e,Ve]);const Ss=l.useMemo(()=>{if(!$||B==="AUDIT"||$e===null)return 0;const s=new Set;for(const o of bs)Number(o)>$e&&s.add(Number(o));if(G==="ALL"&&!ve&&r==="ALL")for(const o of g){const n=Number(o.id||0);n>$e&&s.add(n)}return s.size>0?s.size:Re>$e?1:0},[$,B,$e,bs,g,G,ve,r,Re]);l.useEffect(()=>{B==="ALERTS"&&te>0&&Y&&Y()},[B,te,Y]);const we=l.useCallback(async({silent:s=!1,append:o=!1,offset:n=0}={})=>{if(!t||!$)return;const c=++Nt.current;o?bt(!0):s||qe(!0),Pe("");try{const b=r!=="ALL"?Number(r):null,{userId:A,actorEmail:I}=ot(v),h=await ye.getAuditLogs(t,{category:G,q:ve,machineId:Number.isFinite(b)&&b>0?b:null,userId:A,actorEmail:I,dateFrom:de,dateTo:ue,limit:Es,offset:n});if(c!==Nt.current)return;const P=Array.isArray(h==null?void 0:h.logs)?h.logs:[],q=typeof(h==null?void 0:h.total)=="number"?h.total:P.length;o?U(F=>{const ee=new Set(F.map(Fe=>Number(Fe.id))),xe=[...F,...P.filter(Fe=>!ee.has(Number(Fe.id)))];return S(xe.length<q),xe}):s&&n===0?U(F=>{const ee=new Set(P.map(Qt=>Number(Qt.id))),xe=F.filter(Qt=>!ee.has(Number(Qt.id))),Fe=[...P,...xe];return S(Fe.length<q),Fe}):(U(P),S(!!((h==null?void 0:h.has_more)??P.length<q))),re(q),h!=null&&h.category_counts&&le(h.category_counts);const Ye=Number((h==null?void 0:h.latest_global_id)||0);Ye>0&&et(F=>Math.max(F,Ye))}catch(b){c===Nt.current&&Pe((b==null?void 0:b.message)||"Não foi possível carregar a trilha de auditoria.")}finally{c===Nt.current&&(o?bt(!1):s||qe(!1))}},[t,$,G,ve,r,v,de,ue,ot]);l.useEffect(()=>{$&&we({silent:!1,append:!1,offset:0})},[$,we]),l.useEffect(()=>{if(!$||B!=="AUDIT")return;const s=setInterval(()=>{we({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(s)},[$,B,we]),l.useEffect(()=>{if(!$||!j||!j.id)return;const s=Number(j.id);if(!s)return;et(F=>Math.max(F,s));const o=r!=="ALL"?Number(r):null,{userId:n,actorEmail:c}=ot(v),b=new Date(j.created_at||Date.now()),A=Number.isNaN(b.getTime())?"":`${b.getFullYear()}-${String(b.getMonth()+1).padStart(2,"0")}-${String(b.getDate()).padStart(2,"0")}`,I=(!o||Number(j.machine_id)===o)&&(!n||Number(j.user_id)===n)&&(!c||String(j.user_email||j.actor_email||"").toLowerCase()===c)&&(!de||A&&A>=de)&&(!ue||A&&A<=ue);if(!at.current.has(s)){if(at.current.add(s),at.current.size>500){const F=at.current.values().next().value;at.current.delete(F)}if(B!=="AUDIT"&&rt(F=>F.includes(s)?F:[...F,s]),I){const F=Pt(j.action_type).category;le(ee=>{if(!ee)return ee;const xe={...ee,ALL:Number(ee.ALL||0)+1};return F==="REMOTE"?(xe.REMOTE=Number(ee.REMOTE||0)+1,xe.TASKS=Number(ee.TASKS||0)+1):xe[F]!==void 0&&(xe[F]=Number(ee[F]||0)+1),xe})}}if(!I)return;const P=Pt(j.action_type);if(!(G==="ALL"||(G==="TASKS"?P.category==="TASKS"||P.category==="REMOTE":P.category===G)))return;const Ye=ve.toLowerCase();if(Ye){const F=It(j,Je),ee=typeof j.details_json=="string"?j.details_json:JSON.stringify(j.details_json||{});if(![j.action_type,Tt[j.action_type]||"",j.user_name,j.user_email,j.machine_hostname,F,j.ip_address,Ot(j.details_json,j.action_type),ee].map(Fe=>_(String(Fe||"")).toLowerCase()).join(" ").includes(Ye))return}U(F=>F.some(ee=>Number(ee.id)===s)?F:(re(ee=>ee+1),[j,...F]))},[$,j,B,G,ve,r,v,de,ue,ot,Je]);const Ns=l.useMemo(()=>{const s=Date.now(),o=a.map(c=>{const b=c.health_status==="OFFLINE",A=c.last_seen_at?Math.max(0,Math.floor((s-new Date(c.last_seen_at).getTime())/1e3)):0,I=Math.max(0,Math.floor(Number(c.idle_seconds||0))),h=b?A:I;return h<86400||D.some(q=>Number(q.machine_id)===Number(c.id)&&q.metric_name==="INACTIVITY_24H"&&q.status!=="RESOLVED")?null:{id:`live-inact-${c.id}`,machine_id:c.id,unit_id:c.unit_id,hostname:c.hostname,unit_name:c.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:b?`Estação sem comunicação há mais de 24h (${Math.floor(h/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(h/3600)}h).`,created_at:c.last_seen_at||new Date().toISOString()}}).filter(Boolean),n=(T||[]).map(c=>({id:`net-${c.id}`,machine_id:null,network_device_id:c.device_id,unit_id:c.unit_id,hostname:`${c.device_name||"Ativo de Rede"} (${c.device_ip||"LAN"})`,unit_name:c.unit_name||"",severity:c.severity==="OFFLINE"?"CRITICAL":c.severity||"WARNING",metric_name:c.alert_type||"NETWORK_DEVICE",status:c.status||"OPEN",message:c.message,created_at:c.opened_at||new Date().toISOString(),external_ticket_id:c.external_ticket_id||null,is_network_device:!0}));return[...o,...n,...D]},[a,D,T]),it=l.useMemo(()=>{const s=ce.trim().toLowerCase();return Ns.filter(o=>{if(M!=="ALL"){const n=a.find(b=>Number(b.id)===Number(o.machine_id)),c=o.unit_id||(n==null?void 0:n.unit_id);if(Number(c)!==Number(M))return!1}return!(s&&![o.hostname,o.unit_name,o.message,o.metric_name,ut(o.metric_name),o.status].map(c=>_(String(c||"")).toLowerCase()).join(" ").includes(s))})},[Ns,M,ce,a]),At=l.useMemo(()=>{let s=0,o=0,n=0,c=0;for(const b of it)b.status==="RESOLVED"?c+=1:(s+=1,b.severity==="CRITICAL"&&(o+=1),b.metric_name==="INACTIVITY_24H"&&(n+=1));return{open:s,critical:o,inactivity:n,resolved:c,total:it.length}},[it]),Ze=l.useMemo(()=>it.filter(s=>!(x!=="ALL"&&s.severity!==x||se==="OPEN"&&s.status==="RESOLVED"||se==="RESOLVED"&&s.status!=="RESOLVED"||Z==="INACTIVITY_24H"&&s.metric_name!=="INACTIVITY_24H")),[it,x,se,Z]),qt=l.useMemo(()=>{const s=new Map;for(const n of Ze){const c=n.machine_id?`m:${Number(n.machine_id)}`:n.network_device_id?`nd:${Number(n.network_device_id)}`:`h:${String(n.hostname||n.id)}`;s.has(c)||s.set(c,{key:c,machine_id:n.machine_id||null,is_network_device:!!n.is_network_device,hostname:n.hostname||`PC #${n.machine_id}`,unit_name:n.unit_name||"",items:[],openCount:0,criticalCount:0,latestAt:0,topSeverity:"WARNING",latestItem:n});const b=s.get(c);b.items.push(n);const A=Date.parse(n.triggered_at||n.created_at||"")||0;A>=b.latestAt&&(b.latestAt=A,b.latestItem=n),n.status!=="RESOLVED"?(b.openCount+=1,n.severity==="CRITICAL"&&(b.criticalCount+=1,b.topSeverity="CRITICAL")):b.openCount===0&&n.severity==="CRITICAL"&&(b.topSeverity="CRITICAL")}return[...s.values()].map(n=>({...n,items:[...n.items].sort((c,b)=>(Date.parse(b.triggered_at||b.created_at||"")||0)-(Date.parse(c.triggered_at||c.created_at||"")||0))})).sort((n,c)=>c.criticalCount>0!=n.criticalCount>0?c.criticalCount>0?1:-1:c.openCount>0!=n.openCount>0?c.openCount>0?1:-1:c.latestAt-n.latestAt)},[Ze]),Xs=!!ce.trim()||x!=="ALL"||se!=="ALL"||M!=="ALL"||Z!=="ALL",Qs=()=>{R(""),ie("ALL"),ne("ALL"),V("ALL"),O("ALL")},Xt=l.useMemo(()=>g.filter(s=>s.action_type==="AGENT_AUTH_FAILED").length,[g]),je=l.useMemo(()=>{const s=_e.trim().toLowerCase(),o=r!=="ALL"?Number(r):null;return g.filter(n=>{if(Wt&&G==="ALL"&&n.action_type==="AGENT_AUTH_FAILED"||o&&Number(n.machine_id)!==o)return!1;const c=Pt(n.action_type);if(G!=="ALL"){if(G==="TASKS"){if(c.category!=="TASKS"&&c.category!=="REMOTE")return!1}else if(c.category!==G)return!1}if(s){const b=It(n,Je),A=typeof n.details_json=="string"?n.details_json:JSON.stringify(n.details_json||{});if(![n.action_type,Tt[n.action_type]||"",n.user_name,n.user_email,n.machine_hostname,b,n.ip_address,Ot(n.details_json,n.action_type),A].map(h=>_(String(h||"")).toLowerCase()).join(" ").includes(s))return!1}return!0})},[g,G,_e,r,Je,Wt]);async function Js(){if(!(!t||!$||Ut)){ms(!0),Pe("");try{const s=await ye.verifyAuditChain(t);yt((s==null?void 0:s.verification)||null),we({silent:!0,append:!1,offset:0})}catch(s){yt({valid:!1,broken_reason:(s==null?void 0:s.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{ms(!1)}}}async function Zs(){if(!(!t||!$||Xe)){us(!0),Pe(""),Et("");try{const s=r!=="ALL"?Number(r):null,{userId:o,actorEmail:n}=ot(v),{blob:c,filename:b,sha256:A}=await ye.exportAuditLogsCsv(t,{category:G,q:ve,machineId:Number.isFinite(s)&&s>0?s:null,userId:o,actorEmail:n,dateFrom:de,dateTo:ue}),I=window.URL.createObjectURL(c),h=document.createElement("a");h.href=I,h.download=b,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>window.URL.revokeObjectURL(I),4e3),Et(A?`CSV forense baixado e auditado · SHA-256: ${A.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>Et(""),7e3),we({silent:!0,append:!1,offset:0})}catch(s){Pe((s==null?void 0:s.message)||"Falha ao exportar CSV forense.")}finally{us(!1)}}}async function er(){if(!t||!$||je.length===0)return;const s=h=>String(h??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let o=Ae;if(!o)try{const h=await ye.verifyAuditChain(t);o=(h==null?void 0:h.verification)||null,o&&yt(o)}catch{}const n=[];if(ae&&n.push(`Estação: ${_(ae.hostname)}`),v!=="ALL"){const h=L.find(P=>P.key===v);h&&n.push(`Operador: ${_(h.name)}`)}(de||ue)&&n.push(`Período: ${de||"Início"} até ${ue||"Hoje"}`),G!=="ALL"&&n.push(`Categoria: ${G}`),_e.trim()&&n.push(`Busca: "${_e.trim()}"`);const c=je.map(h=>{const P=ds(h.details_json),q=It(h,Je),Ye=h.machine_hostname||(P==null?void 0:P.hostname)||"—",F=_(h.user_name||h.actor_name||(P==null?void 0:P.operator_name)||"Sistema / Agente"),ee=Tt[h.action_type]||h.action_type,xe=_(Ot(h.details_json,h.action_type));return`<tr>
          <td class="mono">${s(xt(h.created_at))}</td>
          <td><strong>${s(ee)}</strong><div class="sub">${s(h.action_type)}</div></td>
          <td>${s(F)}${h.user_email?`<div class="sub">${s(h.user_email)}</div>`:""}</td>
          <td class="mono">${s(Ye)}${q?`<div class="sub">LAN ${s(q)}</div>`:""}</td>
          <td class="mono">${s(ls(h.ip_address))}</td>
          <td>${s(xe)}</td>
        </tr>`}).join(""),b=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8" />
      <title>Relatório Forense de Auditoria — Pulso RMM</title>
      <style>
        body { font-family: Segoe UI, Arial, sans-serif; color: #1e2420; margin: 24px; font-size: 11px; }
        h1 { font-size: 16px; margin: 0 0 4px; color: #1f513b; }
        .meta { color: #5b655f; margin-bottom: 12px; line-height: 1.5; }
        .seal { padding: 8px 12px; border: 1px solid #bbf7d0; background: #f0fdf4; color: #166534; border-radius: 6px; margin-bottom: 14px; font-family: Consolas, monospace; font-size: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #d5dcd7; padding: 6px 8px; text-align: left; vertical-align: top; }
        th { background: #f4f5f2; font-size: 10px; text-transform: uppercase; }
        .mono { font-family: Consolas, monospace; font-size: 10px; white-space: nowrap; }
        .sub { color: #64748b; font-size: 9.5px; margin-top: 2px; }
        @media print { body { margin: 10mm; } }
      </style></head><body>
      <h1>Pulso RMM — Relatório Forense de Trilha de Auditoria</h1>
      <div class="meta">
        <div><strong>Emitido em:</strong> ${s(new Date().toLocaleString("pt-BR"))} · <strong>Por:</strong> ${s((p==null?void 0:p.name)||(p==null?void 0:p.email)||"Admin N2")}</div>
        <div><strong>Filtros aplicados:</strong> ${s(n.length?n.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${je.length} de ${Math.max(W,je.length)}</div>
      </div>
      <div class="seal">
        Cadeia Criptográfica HMAC-SHA-256: ${o?o.valid?"ÍNTEGRA":"ALERTA DE QUEBRA":"N/A"}
        ${o!=null&&o.total_checked?` · ${o.total_checked} registros selados verificados`:""}
        ${o!=null&&o.chain_head_hash?` · Head SHA-256: ${s(o.chain_head_hash)}`:""}
      </div>
      <table>
        <thead><tr><th>Data / Hora</th><th>Evento</th><th>Operador</th><th>Estação / LAN</th><th>Origem (WAN)</th><th>Detalhes</th></tr></thead>
        <tbody>${c}</tbody>
      </table>
      </body></html>`,A=window.open("","_blank","width=1100,height=780");A&&(A.document.open(),A.document.write(b),A.document.close(),setTimeout(()=>{try{A.focus(),A.print()}catch{}},250));const I=r!=="ALL"?Number(r):null;await ye.auditReportPrint(t,{machine_id:Number.isFinite(I)&&I>0?I:null,row_count:je.length,chain_head_hash:(o==null?void 0:o.chain_head_hash)||null,filters:{category:G,machine_id:I,actor:v,date_from:de||null,date_to:ue||null,q:_e.trim()||null}}).catch(()=>{}),we({silent:!0,append:!1,offset:0})}function vs(s){const o=a.find(n=>Number(n.id)===Number(s.machine_id));o&&(y==null||y(o))}return e.jsxs(Hr,{children:[e.jsxs(Gr,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsx("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:e.jsxs(Ke,{type:"button",onClick:()=>{he==null||he(),$&&(we(),Vt())},children:[e.jsx(hs,{size:14}),e.jsx("span",{children:"Atualizar"})]})})]}),e.jsxs(Vr,{children:[e.jsxs(Ct,{type:"button","data-monitoring-tab":"ALERTS",$active:B==="ALERTS",onClick:()=>z("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),te>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:te})]}),e.jsxs(Ct,{type:"button","data-monitoring-tab":"ENERGY",$active:B==="ENERGY",onClick:()=>z("ENERGY"),children:[e.jsx(zt,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),!pe&&e.jsxs(Ct,{type:"button","data-monitoring-tab":"REPORTS",$active:B==="REPORTS",onClick:()=>z("REPORTS"),children:[e.jsx(ns,{size:13}),e.jsx("span",{children:"Relatórios"})]}),$&&e.jsxs(Ct,{type:"button","data-monitoring-tab":"AUDIT",$active:B==="AUDIT",onClick:()=>z("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),Ss>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:Ss})]})]}),B==="REPORTS"&&!pe?e.jsx(Wr,{token:t,units:i}):B==="ENERGY"?e.jsx(Ar,{token:t,units:i,currentUser:p,energySyncNonce:J,onOpenMachineInMap:s=>{const o=a.find(n=>Number(n.id)===Number(s));o&&y&&y(o)},onOpenEnergySettings:Se,onOpenPowerSchedules:be}):B==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Ts,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(as,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:ce,onChange:s=>R(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:x,onChange:s=>ie(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:se,onChange:s=>ne(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:M,onChange:s=>V(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),gt(i,s=>s.name).map(s=>e.jsx("option",{value:String(s.id),children:_(s.name)},s.id))]}),e.jsxs(Kr,{role:"group","aria-label":"Modo de visualização dos alertas",children:[e.jsx("button",{type:"button","data-active":K==="GROUPED",onClick:()=>Le("GROUPED"),children:"Agrupados"}),e.jsx("button",{type:"button","data-active":K==="LIST",onClick:()=>Le("LIST"),children:"Lista"})]})]}),Xs&&e.jsxs(qr,{"aria-label":"Filtros ativos de alertas",children:[e.jsxs("div",{className:"afs-left",children:[M!=="ALL"&&e.jsxs(mt,{type:"button",onClick:()=>V("ALL"),title:"Remover filtro de unidade",children:[e.jsxs("span",{children:["Unidade:"," ",_(((As=i.find(s=>String(s.id)===String(M)))==null?void 0:As.name)||M)]}),e.jsx(De,{size:11})]}),x!=="ALL"&&e.jsxs(mt,{type:"button",onClick:()=>ie("ALL"),title:"Remover filtro de severidade",children:[e.jsxs("span",{children:["Severidade: ",x==="CRITICAL"?"Crítico":"Atenção"]}),e.jsx(De,{size:11})]}),se!=="ALL"&&e.jsxs(mt,{type:"button",onClick:()=>ne("ALL"),title:"Remover filtro de situação",children:[e.jsxs("span",{children:["Situação: ",se==="OPEN"?"Abertos":"Resolvidos"]}),e.jsx(De,{size:11})]}),Z!=="ALL"&&e.jsxs(mt,{type:"button",onClick:()=>O("ALL"),title:"Remover filtro de métrica",children:[e.jsxs("span",{children:["Métrica: ",ut(Z)]}),e.jsx(De,{size:11})]}),ce.trim()&&e.jsxs(mt,{type:"button",onClick:()=>R(""),title:"Limpar busca",children:[e.jsxs("span",{children:["Busca: “",ce.trim(),"”"]}),e.jsx(De,{size:11})]})]}),e.jsxs("div",{className:"afs-right",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("strong",{children:Ze.length})," ",Ze.length===1?"alerta":"alertas"," em"," ",e.jsx("strong",{children:qt.length})," ",qt.length===1?"estação":"estações"]}),e.jsx("button",{type:"button",className:"afs-clear",onClick:Qs,children:"Limpar filtros"})]})]}),e.jsxs(Yr,{"aria-label":"Resumo operacional de alertas",children:[e.jsxs(Dt,{type:"button",$color:"#B45309",$active:se==="OPEN"&&x==="ALL"&&Z==="ALL",onClick:()=>{se==="OPEN"&&x==="ALL"&&Z==="ALL"?ne("ALL"):(ne("OPEN"),ie("ALL"),O("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:At.open})]}),e.jsxs(Dt,{type:"button",$color:"#C81E1E",$active:se==="OPEN"&&x==="CRITICAL"&&Z==="ALL",onClick:()=>{se==="OPEN"&&x==="CRITICAL"&&Z==="ALL"?(ne("ALL"),ie("ALL")):(ne("OPEN"),ie("CRITICAL"),O("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:At.critical})]}),e.jsxs(Dt,{type:"button",$color:"#B45309",$active:Z==="INACTIVITY_24H",onClick:()=>{Z==="INACTIVITY_24H"?(O("ALL"),ne("ALL")):(ne("OPEN"),ie("ALL"),O("INACTIVITY_24H"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:At.inactivity})]}),e.jsxs(Dt,{type:"button",$color:"#2D6A4F",$active:se==="RESOLVED",onClick:()=>{se==="RESOLVED"?ne("ALL"):(ne("RESOLVED"),ie("ALL"),O("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:At.resolved})]})]}),e.jsx(Ps,{children:e.jsx(Os,{children:Ze.length===0?e.jsx(rs,{children:"Nenhum alerta encontrado para os filtros selecionados."}):K==="GROUPED"?e.jsxs(ss,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência mais recente"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:qt.map(s=>{const o=s.topSeverity==="CRITICAL",n=s.openCount===0,c=s.latestItem,b=!!Me[s.key],A=s.items.length>1,I=()=>ze(h=>({...h,[s.key]:!h[s.key]}));return e.jsxs(lr.Fragment,{children:[e.jsxs("tr",{"data-alert-group-row":s.key,style:{cursor:A?"pointer":"default"},onClick:A?I:void 0,children:[e.jsx("td",{children:e.jsx(Ie,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:_(s.hostname)}),e.jsx("div",{className:"sub",children:_(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:_(c.message)}),e.jsxs("div",{className:"sub",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:ut(c.metric_name)}),c.external_ticket_id&&e.jsxs("span",{children:["· Chamado #",c.external_ticket_id]}),A&&e.jsxs(Ie,{$bg:"rgba(30, 36, 32, 0.07)",$color:"#334155",style:{fontSize:"0.67rem",padding:"1px 6px"},children:["+",s.items.length-1," ",s.items.length-1===1?"ocorrência":"ocorrências"]})]})]}),e.jsx("td",{children:e.jsx(Ie,{$bg:n?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:n?"#2D6A4F":"#B45309",children:n?"Resolvido":s.openCount>1?`${s.openCount} abertos`:c.metric_name==="INACTIVITY_24H"?"Inativo >24h":c.status||"Aberto"})}),e.jsx("td",{className:"mono",children:xt(c.triggered_at||c.created_at)}),e.jsx("td",{onClick:h=>h.stopPropagation(),children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[A&&e.jsxs(fe,{type:"button",onClick:I,title:b?"Recolher ocorrências":"Expandir todas as ocorrências desta estação",children:[b?e.jsx(dr,{size:12}):e.jsx(cr,{size:12}),e.jsxs("span",{children:["Detalhes (",s.items.length,")"]})]}),s.machine_id?e.jsxs(fe,{type:"button",onClick:()=>vs(c),title:"Abrir estação afetada no mapa",children:[e.jsx(Ft,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):A?null:"—"]})})]}),A&&b&&e.jsx("tr",{"data-alert-group-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsx(Xr,{children:s.items.map(h=>{const P=h.severity==="CRITICAL",q=h.status==="RESOLVED";return e.jsxs("div",{className:"ag-row",children:[e.jsx("div",{children:e.jsx(Ie,{$bg:P?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:P?"#C81E1E":"#B45309",children:P?"Crítico":"Atenção"})}),e.jsxs("div",{children:[e.jsx("div",{className:"ag-msg",children:_(h.message)}),e.jsxs("div",{className:"ag-metric",children:[ut(h.metric_name),h.external_ticket_id?` · Chamado #${h.external_ticket_id}`:""]})]}),e.jsx("div",{children:e.jsx(Ie,{$bg:q?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:q?"#2D6A4F":"#B45309",children:q?"Resolvido":h.metric_name==="INACTIVITY_24H"?"Inativo >24h":h.status||"Aberto"})}),e.jsx("div",{className:"ag-time",children:xt(h.triggered_at||h.created_at)})]},h.id||h.incident_key)})})})})]},s.key)})})]}):e.jsxs(ss,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:Ze.map(s=>{const o=s.severity==="CRITICAL",n=s.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(Ie,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:_(s.hostname||`PC #${s.machine_id}`)}),e.jsx("div",{className:"sub",children:_(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:_(s.message)}),e.jsxs("div",{className:"sub",children:[ut(s.metric_name),s.external_ticket_id?` · Chamado #${s.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(Ie,{$bg:n?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:n?"#2D6A4F":"#B45309",children:n?"Resolvido":s.metric_name==="INACTIVITY_24H"?"Inativo >24h":s.status||"Aberto"})}),e.jsx("td",{className:"mono",children:xt(s.triggered_at||s.created_at)}),e.jsx("td",{children:s.machine_id?e.jsxs(fe,{type:"button",onClick:()=>vs(s),title:"Abrir estação afetada no mapa",children:[e.jsx(Ft,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},s.id||s.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[$&&e.jsxs(la,{children:[e.jsxs("span",{className:"aat-info",children:["Trilha imutável (HMAC-SHA-256) ·"," ",e.jsx("strong",{children:ys.toLocaleString("pt-BR")})," registro(s) no filtro atual",W>Ge?` (CSV limitado aos ${Ge.toLocaleString("pt-BR")} mais recentes)`:""]}),e.jsxs("div",{className:"aat-btns",children:[e.jsxs(Ke,{type:"button","data-audit-verify-chain-btn":"true",onClick:Js,disabled:Ut,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(is,{size:14}),e.jsx("span",{children:Ut?"Verificando...":"Verificar integridade"})]}),e.jsxs(Ke,{type:"button","data-audit-print-report-btn":"true",onClick:er,disabled:je.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(ns,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(Ke,{type:"button","data-audit-export-csv-btn":"true",onClick:()=>St(!0),disabled:Ht===0||Xe,title:W>Ge?`Exportar os ${Ge.toLocaleString("pt-BR")} registros mais recentes (limite do servidor) com selo SHA-256`:"Exportar CSV do servidor com selo SHA-256 (auditado)",children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:Xe?"Exportando...":`Exportar CSV (${Ht.toLocaleString("pt-BR")})`})]})]})]}),e.jsxs(Ts,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(as,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:_e,onChange:s=>Ue(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:r,onChange:s=>{const o=s.target.value;u(o),o==="ALL"&&N(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",a.length,")"]}),r!=="ALL"&&!Yt&&ae&&e.jsxs("option",{value:r,children:[_(ae.hostname),ae.ip_address?` · ${ae.ip_address}`:""]}),Vs.map(s=>e.jsx("optgroup",{label:s.unitName,children:s.machines.map(o=>e.jsxs("option",{value:String(o.id),children:[_(o.hostname),o.ip_address?` · ${o.ip_address}`:"",o.sector_name?` (${_(o.sector_name)})`:""]},o.id))},s.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:v,onChange:s=>Oe(s.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",L.length,")"]}),L.map(s=>e.jsxs("option",{value:s.key,children:[_(s.name),s.is_deleted?" (conta removida)":""]},s.key))]})]}),e.jsxs(oa,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:de,onChange:s=>{He(s.target.value),jt("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:ue,onChange:s=>{_t(s.target.value),jt("CUSTOM")}})]}),e.jsx(ia,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(s=>e.jsx(na,{type:"button","data-audit-date-preset":s.key,$active:Ws===s.key,onClick:()=>Gs(s.key),children:s.label},s.key))}),e.jsx(Jr,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(s=>{const o=me?Number(me[s.key]||0):null;return e.jsxs(Zr,{type:"button","data-audit-category":s.key,$active:G===s.key,onClick:()=>{s.key==="SECURITY"&&gs(!1),We(s.key)},children:[e.jsx("span",{children:s.label}),o!==null&&e.jsxs(ma,{children:[" (",o,")"]})]},s.key)})})]}),Ae&&e.jsxs(Is,{$valid:!!Ae.valid,"data-audit-chain-result":String(!!Ae.valid),children:[e.jsxs("span",{children:[Ae.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",Ae.broken_reason,Ae.legacy_unsealed_count>0?` · ${Ae.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[Ae.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String(Ae.chain_head_hash).slice(0,16),"…"]}),e.jsx(fe,{type:"button",onClick:()=>yt(null),title:"Ocultar aviso",children:e.jsx(De,{size:11})})]})]}),xs&&e.jsxs(Is,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",xs]}),e.jsx(fe,{type:"button",onClick:()=>Et(""),children:e.jsx(De,{size:11})})]}),e.jsxs("div",{ref:Gt,style:{display:"flex",flexDirection:"column",gap:10},children:[fs&&e.jsxs(aa,{"data-audit-host-notice":"true",role:"status",children:[e.jsx("span",{children:fs}),e.jsx(fe,{type:"button",onClick:()=>Qe(""),"aria-label":"Fechar aviso",children:e.jsx(De,{size:11})})]}),ae&&e.jsxs(ea,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(is,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:_(ae.hostname)}),Ys&&e.jsx(Ie,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogada"}),ae.ip_address&&e.jsxs(Fs,{children:["LAN ",ae.ip_address]}),(ae.unit_name||ae.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",_(ae.unit_name||""),ae.sector_name?` · ${_(ae.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[Yt&&y&&e.jsxs(fe,{type:"button","data-audit-open-in-map":"true",onClick:()=>y(Yt),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(Ft,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(fe,{type:"button","data-audit-clear-machine":"true",onClick:()=>{u("ALL"),N(null),Qe("")},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(De,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]})]}),tt&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:tt}),G==="ALL"&&g.length>0&&(Xt>=10||Xt*2>=g.length)&&e.jsxs(da,{role:"status",children:[e.jsxs("span",{children:[e.jsx("strong",{children:Xt})," de ",g.length," registros carregados são falhas de autenticação de agente (",e.jsx("code",{children:"AGENT_AUTH_FAILED"}),")."]}),e.jsxs("div",{className:"nib-actions",children:[e.jsx(fe,{type:"button",onClick:()=>gs(s=>!s),children:Wt?"Mostrar falhas de agente":"Ocultar nesta página"}),e.jsx(fe,{type:"button",onClick:()=>We("TASKS"),children:"Ver Tarefas"}),e.jsx(fe,{type:"button",onClick:()=>We("USERS"),children:"Ver Usuários"})]})]}),e.jsxs(Ps,{children:[e.jsx(Os,{children:Ne?e.jsx(rs,{children:"Carregando trilha de auditoria..."}):je.length===0?e.jsx(rs,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(ss,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:je.map(s=>{const o=Pt(s.action_type),n=Tt[s.action_type],c=ds(s.details_json),b=It(s,Je),A=ls(s.ip_address),I=ga(A),h=s.machine_hostname||(c==null?void 0:c.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":s.id,children:[e.jsx("td",{className:"mono",children:xt(s.created_at)}),e.jsxs("td",{children:[e.jsx(Ie,{$bg:o.bg,$color:o.color,children:e.jsx("span",{children:n||s.action_type})}),n&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:s.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:_(s.user_name||(c==null?void 0:c.operator_name)||"Sistema / Agente")}),s.user_email&&e.jsx("div",{className:"sub",children:s.user_email})]}),e.jsx("td",{children:(()=>{const P=Kt(s,h),q=h!=="—";return e.jsxs(e.Fragment,{children:[q?e.jsx(ta,{type:"button",$muted:!P.isActive,"data-audit-open-host":s.machine_id||h,title:P.isActive?`Abrir ${h} no Mapa 3D`:P.isRevoked?`${h} está em Revogados — ver logs`:`${h} não está mais cadastrada — ver histórico`,onClick:()=>qs(s,h),children:e.jsx("span",{children:h})}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:h}),(b||q)&&e.jsxs(sa,{children:[b&&e.jsxs(Fs,{"data-audit-lan-ip":b,title:"IP local (LAN) da estação monitorada",style:{marginTop:0},children:["LAN ",b]}),q&&e.jsx(ra,{type:"button","data-audit-filter-host":s.machine_id||h,title:`Filtrar trilha somente por ${h}`,onClick:()=>Ks(s,h),children:"Filtrar"})]})]})})()}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":A,children:A}),I&&e.jsx(ua,{children:I})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:_(Ot(s.details_json,s.action_type))}),$&&(s.action_type==="REMOTE_SESSION_STARTED"||s.action_type==="REMOTE_SESSION_ENDED")&&s.has_recording&&s.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(fe,{type:"button","data-audit-watch-recording":s.recording_session_uuid,onClick:()=>js(s.recording_session_uuid),title:s.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${s.recording_frame_count||0} quadros)`,children:[e.jsx(hr,{size:11}),e.jsx("span",{children:s.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${s.recording_frame_count||0}q)`})]})}),$&&s.action_type==="REMOTE_SESSION_ENDED"&&s.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},s.id)})})]})}),!Ne&&(je.length>0||W>0)&&e.jsxs(pa,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:je.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(W,je.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),d&&e.jsx(Ke,{type:"button","data-audit-load-more":"true",disabled:ft,onClick:()=>we({silent:!1,append:!0,offset:g.length}),children:e.jsx("span",{children:ft?"Carregando...":`Carregar mais (+${Math.min(Es,Math.max(1,W-g.length))})`})})]})]})]}),Hs&&e.jsx(ca,{onClick:()=>!Xe&&St(!1),children:e.jsxs(ha,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsx("h3",{children:"Confirmar exportação forense (CSV)"}),e.jsxs("p",{children:["Você está prestes a exportar"," ",e.jsxs("strong",{children:[Ht.toLocaleString("pt-BR")," registro(s)"]}),W>Ge?` (de ${W.toLocaleString("pt-BR")} no total — o servidor limita o CSV aos ${Ge.toLocaleString("pt-BR")} eventos mais recentes).`:" da trilha de auditoria filtrada."]}),e.jsxs("div",{className:"cm-note",children:[e.jsx("strong",{children:"Aviso LGPD & Auditoria:"})," o arquivo contém endereços IP (LAN/WAN), identificadores de estação e e-mails de operadores. Esta exportação será selada com SHA-256 e registrada automaticamente na própria trilha de auditoria."]}),e.jsxs("div",{className:"cm-foot",children:[e.jsx(Ke,{type:"button",disabled:Xe,onClick:()=>St(!1),children:"Cancelar"}),e.jsxs(Ke,{type:"button",style:{background:"#2D6A4F",borderColor:"#2D6A4F",color:"#FFFFFF"},disabled:Xe,onClick:async()=>{St(!1),await Zs()},children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:"Confirmar e baixar CSV"})]})]})]})}),$&&_s&&e.jsx(mr,{token:t,sessionUuid:_s,onClose:()=>{js(null),we({silent:!0,append:!1,offset:0})}})]})}export{ya as MonitoringAuditView};
